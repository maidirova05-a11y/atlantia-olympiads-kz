// Loads olympiad results from the Excel sheet into the results cabinet store.
//
//   DATABASE_URL=postgres://… node scripts/import-results.mjs "Результаты.xlsx"      production (Postgres, table kv)
//   node scripts/import-results.mjs "Результаты.xlsx"                                local .data/dev-store.json
//   … --dry                                    only print the summary, write nothing
//   … --add "ФИО|email|балл|предмет[|класс|школа|город]"   extra participant (repeatable), e.g. a test entry
//   … --fix "почта-из-таблицы=правильная-почта"      correct a mistyped address without editing the sheet (repeatable)
//   … --also "почта-из-таблицы=ещё-одна-почта"      the same participants are also reachable by a second address (e.g. «Почта 2»); the first keeps working, and a code requested for either address is mailed to both (repeatable)
//   … --rename "ФИО из таблицы=ФИО на сертификате"   correct a name (repeatable); the new one is printed on the certificate as is
//   … --stage "28.11.2026, Астана"             one stage for every row (the sheet's own date cells are ignored), e.g. when they
//                                              read «28.11.2026 Только для школы …» or registrants picked another date
//   … --merge                                  add a new stage: results of other stages stay (archive for the admin «Результаты олимпиад»),
//                                              rows of the stages in this sheet replace the earlier import of those stages, no address is removed
//   … --replace                                without --merge: allow the import to remove stages that are stored but not in this sheet
//                                              (otherwise it stops and names them, so a new stage is never loaded over the old ones by mistake)
//
// On the server run it inside the app container: docker compose exec app node scripts/import-results.mjs <file>.
// The sheet that has a «БАЛЛ»/«Результат» column is read (on the «24.10 Результаты» file it is «РЕГИСТРАЦИЯ»);
// columns are found by their header text, so their order may change. The subject («Предмет») picks the
// certificate design: math, physics, chemistry, informatics or biology; a row with another subject is skipped. A certificate is issued ONLY to the address in the «Почта» column (parent e-mail); rows without
// it, without a score or with «Явка» = 0 are skipped and listed. One e-mail may have several children.
// Without --merge re-running replaces the previous import completely (accounts and passwords are kept); if that would remove
// stored stages that are not in this sheet, it stops unless --replace is given.
// --registrations <file.json>   e-mails for rows without one are looked up among the site registrations
//                                (exported by scripts/import-stage.sh); --email "ФИО=почта" sets one by hand.
// With --merge a child who took part before is recognised by name (scripts/lib/match.mjs): the new result goes to the
// earlier account too, and the earlier results are shown at the new address. Unconfirmed matches are only listed.
// Every run records when each of its stages was published (key res:stages) — shown in the admin as «дата публикации».
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { readXlsx } from './lib/xlsx.mjs';
import { sameChild, nameWords } from './lib/match.mjs';

const require = createRequire(import.meta.url);
const store = require('../api/_lib/store.js');
const { normEmail, isEmail } = require('../api/_lib/auth.js');
const { key } = require('../api/_lib/results.js');
const { subjectKey } = require('../api/_lib/subjects.js');

const args = process.argv.slice(2);
const dry = args.includes('--dry');
const merge = args.includes('--merge');
const replace = args.includes('--replace');
const adds = [];
const fixes = new Map();
const renames = new Map();
const alsos = [];
const ccMap = new Map(); // address → other addresses that get the same code letter
let file = '';
let regFile = '';
const byHand = new Map(); // --email: name words → address
let stageArg = '';
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--add') adds.push(args[++i] || '');
  else if (args[i] === '--rename') { const [from, to] = String(args[++i] || '').split('='); if (!from || !to) { console.error('bad --rename, expected "старое=новое"'); process.exit(1); } renames.set(from.replace(/\s+/g, ' ').trim().toLowerCase(), to.replace(/\s+/g, ' ').trim()); }
  else if (args[i] === '--also') { const [from, to] = String(args[++i] || '').split('='); if (!from || !to || !isEmail(normEmail(to))) { console.error('bad --also, expected "почта-из-таблицы=другая-почта"'); process.exit(1); } alsos.push([normEmail(from), normEmail(to)]); }
  else if (args[i] === '--fix') { const [from, to] = String(args[++i] || '').split('='); if (!from || !to) { console.error('bad --fix, expected "старая=новая"'); process.exit(1); } fixes.set(normEmail(from), normEmail(to)); }
  else if (args[i] === '--registrations') regFile = args[++i] || '';
  else if (args[i] === '--email') { const [who, to] = String(args[++i] || '').split('='); if (!who || !isEmail(normEmail(to))) { console.error('bad --email, expected "ФИО=почта"'); process.exit(1); } byHand.set(nameWords(who).sort().join(' '), normEmail(to)); }
  else if (args[i] === '--stage') stageArg = String(args[++i] || '').replace(/\s+/g, ' ').trim();
  else if (args[i] !== '--dry' && args[i] !== '--merge' && args[i] !== '--replace') file = args[i];
}
if (!file) {
  console.error('usage: node scripts/import-results.mjs <file.xlsx> [--dry] [--add "ФИО|email|балл"]');
  process.exit(1);
}

const clean = (s) => String(s ?? '').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2028\u2029]/g, ' ').replace(/\s+/g, ' ').trim();
// "КӨШЕР ДІНМҰХАМЕД" → "Көшер Дінмұхамед"; mixed-case names are left as typed.
const nameCase = (s) =>
  s === s.toUpperCase() && /\p{Lu}{2}/u.test(s)
    ? s.toLowerCase().replace(/(^|[\s\-(])(\p{L})/gu, (m, a, b) => a + b.toUpperCase())
    : s;
const langOf = (s) => (/қазақ|казах|kazakh/i.test(s) ? 'kk' : /англ|english/i.test(s) ? 'en' : 'ru');

const { sheets } = readXlsx(file);
const hasScore = (s) => s.rows[0] && Object.values(s.rows[0]).some((v) => /^\s*(балл|результат)/i.test(String(v ?? '')));
const sheet = sheets.find(hasScore) || sheets[0];
const [header, ...rows] = sheet.rows;
const col = (re) => Object.keys(header).find((k) => re.test(clean(header[k])));
// Bilingual headers of the registration form («Қатысушының ТАӘ … ФИО участника», «Мектеп Школа», «Ата-анасының … почтасы
// Электронная почта родителя») are recognised too; the teacher's e-mail column is never taken.
const C = {
  code: col(/^код/i), name: col(/^фио$/i) || col(/фио участника/i), score: col(/^результат|^балл/i), city: col(/^город/i) || col(/(^|\s)город$/i),
  school: col(/^школа/i) || col(/(^|\s)школа$/i), attended: col(/^явка/i), grade: col(/^класс/i) || col(/(^|\s)класс$/i),
  email: col(/^почта$/i) || col(/почта родителя|ата-анасының.*почта/i), lang: col(/^язык/i) || col(/язык участия/i),
  subject: col(/^предмет/i) || col(/предмет олимпиады/i), phone: col(/^телефон родителя/i),
};
for (const k of ['name', 'score', 'email', 'subject']) if (!C[k]) { console.error(`column not found: ${k} (sheet «${sheet.name}») — подпишите в первой строке столбцы «ФИО», «Балл», «Почта», «Предмет»`); process.exit(1); }

// Stage date/place ("17.10.2026, Астана") sits in an unnamed column; take it per row, else the most common.
const DATE = /^\d{2}\.\d{2}\.\d{4}(,\s*[^,]+)?$/;
if (stageArg && !DATE.test(stageArg)) { console.error(`bad --stage «${stageArg}», expected "ДД.ММ.ГГГГ, Город"`); process.exit(1); }
const stageOf = (r) => stageArg || Object.values(r).map(clean).find((v) => DATE.test(v)) || '';
const counts = {};
for (const r of rows) { const s = stageOf(r); if (s) counts[s] = (counts[s] || 0) + 1; }
const commonStage = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || '';
if (!commonStage) { console.error('в таблице нет даты этапа вида «28.11.2026, Астана» — укажите её: --stage "ДД.ММ.ГГГГ, Город"'); process.exit(1); }
let noStage = 0; // rows without a date cell of their own: they get the most common stage

const byEmail = new Map();
const skipped = [];
const found = []; // what was looked up, for the operator to check
const maybe = [];
const repeats = [];
const db = merge || !dry ? store.get() : null;
if (!db && (merge || !dry)) { console.error('no store: set DATABASE_URL (Postgres) or UPSTASH_REDIS_REST_URL/TOKEN'); process.exit(1); }
const old = db ? JSON.parse((await db.get('res:index')) || '[]') : [];
// Earlier results as [{ email, p }], other stages only: rows of this sheet's own stages are about to be replaced.
const sheetStages = new Set(rows.map((r) => stageOf(r) || commonStage));
const earlier = merge ? (await db.getMany(old.map(key.people))).flatMap((v, i) => (JSON.parse(v || '[]') || []).filter((p) => !sheetStages.has(p.stage)).map((p) => ({ email: old[i], p }))) : [];
const regs = (regFile ? JSON.parse(readFileSync(regFile, 'utf8')) : [])
  .map((g) => ({ ...g, email: normEmail(g.email), subjects: String(g.subjects || '').split(/[,;\n]+/).map(subjectKey).filter(Boolean) }))
  .filter((g) => isEmail(g.email));
const carry = new Map(); // address → earlier results of the same child kept at another address
const TYPO = /@(mali|mial|maill|mai|meil)\.ru$|@(gmial|gmai|gamil|gmal|gmil)\.com$|\.(ry|con|cmo)$/i;
const uniq = (l) => [...new Set(l)];
const put = (email, p) => {
  if (!byEmail.has(email)) byEmail.set(email, []);
  byEmail.get(email).push(p);
};

for (const r of rows) {
  const sheetName = nameCase(clean(r[C.name]));
  const name = renames.get(sheetName.toLowerCase()) || sheetName;
  if (!name || (!r[C.code] && !r[C.score])) continue; // group headers like «Аудит 1 каз», empty rows
  const score = clean(r[C.score]);
  const child = { name, phone: r[C.phone], grade: r[C.grade], subjects: [subjectKey(r[C.subject])].filter(Boolean) };
  const before = earlier.map((e) => ({ ...e, m: sameChild(child, { ...e.p, subjects: [e.p.subject] }) })).filter((e) => e.m);
  let email = byHand.get(nameWords(name).sort().join(' ')) || fixes.get(normEmail(r[C.email])) || normEmail(r[C.email]);
  const typo = TYPO.test(email);
  if (!email || typo) {
    const hits = regs.map((g) => ({ ...g, m: sameChild(child, g) })).filter((g) => g.m);
    const sure = uniq(before.filter((e) => e.m === 'sure').map((e) => e.email));
    const fromReg = uniq(hits.filter((g) => g.m === 'sure').map((g) => g.email));
    // An address that already has an account comes first; several different ones are for a person to choose from.
    const pick = sure.length ? sure[0] : fromReg.length === 1 ? fromReg[0] : '';
    if (pick) { email = pick; found.push(`${name} → ${pick} (${sure.length ? 'прежний аккаунт' : 'регистрация на сайте'})`); }
    else for (const [e, who] of new Map([...before.map((x) => [x.email, x.p]), ...hits.map((x) => [x.email, x])])) maybe.push(`${name} → ${e}? там: ${[who.name, who.grade, who.school].filter(Boolean).join(', ')}`);
  }
  const why = !email ? 'нет почты' : TYPO.test(email) ? `похоже на опечатку в почте «${email}» (исправить: --fix "${email}=верная")` : !isEmail(email) ? `некорректная почта «${clean(r[C.email])}»` : !/^\d+([.,]\d+)?$/.test(score) ? 'нет балла' : !subjectKey(r[C.subject]) ? `неизвестный предмет «${clean(r[C.subject])}»` : C.attended && clean(r[C.attended]) === '0' ? 'неявка' : '';
  if (why) { skipped.push(`${clean(r[C.code]) || '—'} ${name}: ${why}`); continue; }
  const row = {
    code: clean(r[C.code]),
    name,
    score: Number(score.replace(',', '.')),
    grade: clean(r[C.grade]),
    school: clean(r[C.school]),
    city: clean(r[C.city]),
    stage: stageOf(r) || (noStage++, commonStage),
    lang: langOf(clean(r[C.lang])),
    subject: subjectKey(r[C.subject]),
  };
  put(email, row);
  const sure = before.filter((e) => e.m === 'sure' || e.email === email);
  for (const e of uniq(sure.map((x) => x.email)).filter((x) => x !== email)) put(e, { ...row });
  if (sure.length) {
    // Every address of this child shows all the results.
    for (const e of uniq([email, ...sure.map((x) => x.email)])) carry.set(e, [...(carry.get(e) || []), ...sure.map((x) => x.p)]);
    repeats.push(`${name}: ${uniq([...sure.map((x) => `${x.p.stage} — ${x.p.score}`), `${row.stage} — ${row.score}`]).join('; ')} | почта: ${uniq([email, ...sure.map((x) => x.email)]).join(', ')}`);
  }
  for (const e of before.filter((x) => !sure.includes(x))) if (!maybe.some((m) => m.startsWith(`${name} → ${e.email}?`))) maybe.push(`${name} → ${e.email}? там: ${[e.p.name, e.p.grade, e.p.school, e.p.stage].filter(Boolean).join(', ')}`);
}

// --also: the participants of one address are listed under a second one too (the sheet's «Почта 2» is not imported by itself:
// it often holds a teacher's address shared by several children).
for (const [from, to] of alsos) {
  if (!byEmail.has(from)) { console.error(`--also: в таблице нет почты ${from}`); process.exit(1); }
  for (const p of byEmail.get(from)) put(to, { ...p });
  for (const [a, b] of [[from, to], [to, from]]) ccMap.set(a, [...new Set([...(ccMap.get(a) || []), b])]);
}

for (const a of adds) {
  const [name, mail, score, subj, grade = '', school = '', city = ''] = a.split('|').map(clean);
  const email = normEmail(mail);
  if (!name || !isEmail(email) || !/^\d+([.,]\d+)?$/.test(score || '') || !subjectKey(subj)) { console.error(`bad --add «${a}», expected "ФИО|email|балл|предмет"`); process.exit(1); }
  put(email, { code: '', name: nameCase(name), score: Number(score.replace(',', '.')), grade, school, city: city || commonStage.split(',')[1]?.trim() || '', stage: commonStage, lang: 'ru', subject: subjectKey(subj) });
}

const total = [...byEmail.values()].reduce((n, l) => n + l.length, 0);
console.log(`лист «${sheet.name}»: ${total} участников, ${byEmail.size} адресов почты`);
for (const [e, l] of byEmail) if (l.length > 1) console.log(`  несколько детей на одной почте: ${e} — ${l.map((p) => p.name).join(', ')}`);
if (noStage) console.log(`  без своей даты этапа: ${noStage} — записаны в «${commonStage}»; если это не так, укажите --stage "ДД.ММ.ГГГГ, Город"`);
if (Object.keys(counts).length > 1 && !stageArg) console.log(`  в таблице несколько этапов: ${Object.entries(counts).map(([k, n]) => `${k} (${n})`).join('; ')}`);
if (skipped.length) {
  console.log(`пропущено ${skipped.length} (сертификат не выдаётся, пока в таблице нет почты):`);
  for (const s of skipped) console.log('  ' + s);
}
for (const [title, list] of [['почта найдена', found], ['повторное участие, все результаты в одном кабинете', repeats], ['ПРОВЕРЬТЕ — похоже на того же ребёнка, но не подтверждено, НЕ применено (подтвердить: --email "ФИО=почта")', maybe]]) {
  if (list.length) console.log(`${title} (${list.length}):\n` + list.map((s) => '  ' + s).join('\n'));
}
if (dry) {
  console.log('столбцы: ' + Object.entries(C).filter(([, v]) => v).map(([k, v]) => k + '=' + v).join(' '));
  console.log('пример: ' + JSON.stringify([...byEmail.values()][0]?.[0]));
  process.exit(0);
}

const where = { redis: 'Upstash Redis', postgres: 'Postgres (таблица kv)', file: '.data/dev-store.json' }[db.kind] || db.kind;
const stages = [...new Set([...byEmail.values()].flat().map((p) => p.stage))];
const now = new Date().toISOString();
if (!merge && !replace) {
  // A full re-import drops every stage that is not in this sheet (from the cabinet and from the admin): never by accident.
  const lost = Object.keys(JSON.parse((await db.get('res:stages')) || '{}') || {}).filter((s) => !stages.includes(s));
  if (lost.length) {
    console.error(`в ${where} уже есть этапы, которых нет в этой таблице: ${lost.join('; ')}.\n` +
      'Новый этап загружайте с --merge (прежние сохранятся). Чтобы действительно заменить всё и удалить эти этапы, добавьте --replace. Ничего не записано.');
    process.exit(1);
  }
}
// Index first (old ∪ new): an interrupted import never leaves keys the next run does not know about.
await db.set('res:index', JSON.stringify([...new Set([...old, ...byEmail.keys()])]));
if (merge) {
  // New stage on top of the earlier ones: per address, drop the earlier rows of the stages in this sheet
  // (a corrected sheet replaces them) and append the new rows. Nobody is removed; --also links are added.
  let kept = 0;
  for (const [email, list] of byEmail) {
    const prev = (JSON.parse((await db.get(key.people(email))) || '[]') || []).filter((p) => !stages.includes(p.stage));
    const id = (p) => [p.stage, p.code, p.name, p.subject].join('|');
    for (const p of carry.get(email) || []) if (!prev.some((q) => id(q) === id(p))) prev.push(p);
    kept += prev.length;
    await db.set(key.people(email), JSON.stringify([...prev, ...list]));
  }
  for (const [email, to] of ccMap) {
    const prev = JSON.parse((await db.get(key.cc(email))) || '[]') || [];
    await db.set(key.cc(email), JSON.stringify([...new Set([...prev, ...to])]));
  }
  // Addresses that are not in this sheet keep their earlier rows of its stages (e.g. an address corrected with --fix):
  // nothing is removed here, they are only listed so the operator can check them.
  const others = old.filter((e) => !byEmail.has(e));
  const stale = (await db.getMany(others.map(key.people))).flatMap((v, i) => {
    let list; try { list = JSON.parse(v || '[]'); } catch { list = []; }
    return Array.isArray(list) && list.some((p) => p && stages.includes(p.stage)) ? [others[i]] : [];
  });
  if (stale.length) console.log(`  внимание: у ${stale.length} адресов, которых нет в этой таблице, остались прежние результаты этих этапов (не удалены): ${stale.join(', ')}`);
  const meta = JSON.parse((await db.get('res:stages')) || '{}') || {};
  for (const s of stages) meta[s] = { importedAt: now };
  await db.set('res:stages', JSON.stringify(meta));
  console.log(`добавлено в ${where} (этапы: ${stages.join('; ')}); у этих адресов сохранено прежних результатов: ${kept}; всего адресов: ${new Set([...old, ...byEmail.keys()]).size}`);
} else {
  await db.del(...[...new Set([...old, ...byEmail.keys()])].map(key.cc)); // links come only from this run's --also
  for (const [email, list] of byEmail) await db.set(key.people(email), JSON.stringify(list));
  for (const [email, to] of ccMap) await db.set(key.cc(email), JSON.stringify(to));
  const gone = old.filter((e) => !byEmail.has(e));
  // Addresses no longer in the sheet lose their results, account (so sessions) and pending code.
  if (gone.length) await db.del(...gone.flatMap((e) => [key.cc(e), key.people(e), key.acct(e), key.otp(e), key.otpTry(e)]));
  await db.set('res:index', JSON.stringify([...byEmail.keys()]));
  await db.set('res:stages', JSON.stringify(Object.fromEntries(stages.map((s) => [s, { importedAt: now }]))));
  console.log(`записано в ${where}; удалено старых адресов: ${gone.length}`);
}
process.exit(0); // the Postgres pool would otherwise keep the process for its idle timeout
