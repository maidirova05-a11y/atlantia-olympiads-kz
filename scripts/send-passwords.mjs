// Mails every parent of one stage the login (e-mail) and a 6-digit password for the results cabinet.
// Run after `import-results.mjs --merge`, inside the app container (it needs RESEND_API_KEY, MAIL_FROM, DATABASE_URL):
//
//   docker compose exec app node scripts/send-passwords.mjs "21.11.2026, Астана" --dry        who would get a letter, nothing is sent
//   docker compose exec app node scripts/send-passwords.mjs "21.11.2026, Астана" --test a@b.kz  one sample letter to a@b.kz, nothing stored
//   docker compose exec app node scripts/send-passwords.mjs "21.11.2026, Астана"              send
//   … --again                                   also send to addresses that already got this stage's letter
//
// Recipients: addresses from the import whose participants include this stage. The password becomes the account
// password (it does not expire). A parent who set an own password earlier keeps it: their letter has no password and
// says so. The same letter goes to linked addresses (import --also). Each sent letter is recorded (res:sent:<stage>:<email>),
// so a repeated run (e.g. after a mail failure) only writes to those who have not got it yet.
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const results = require('../api/_lib/results.js');
const auth = require('../api/_lib/auth.js');
const mailer = require('../api/_lib/mailer.js');

const args = process.argv.slice(2);
const dry = args.includes('--dry');
const again = args.includes('--again');
const ti = args.indexOf('--test');
const testTo = ti >= 0 ? auth.normEmail(args[ti + 1]) : '';
const stage = args.find((a, i) => !a.startsWith('--') && !(ti >= 0 && i === ti + 1)) || '';
if (!stage) { console.error('usage: node scripts/send-passwords.mjs "<этап, как в таблице: 21.11.2026, Астана>" [--dry] [--test почта] [--again]'); process.exit(1); }
if (ti >= 0 && !auth.isEmail(testTo)) { console.error('--test: нужна почта'); process.exit(1); }

const cfg = results.config();
if (!cfg.ok) { console.error('не хватает настроек: ' + cfg.invalid.join(', ')); process.exit(1); }
const { db } = cfg;
const read = (s) => { try { return s ? JSON.parse(s) : null; } catch { return null; } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const sentKey = (e) => `res:sent:${stage}:${e}`;

const all = read(await db.get('res:index')) || [];
const list = [];
for (const email of all) {
  const people = (read(await db.get(results.key.people(email))) || []).filter((p) => p.stage === stage);
  if (people.length) list.push({ email, people, lang: people[0].lang || 'ru' });
}
if (!list.length) {
  const known = Object.keys(read(await db.get('res:stages')) || {});
  console.error(`этап «${stage}» не найден. Загруженные этапы: ${known.join('; ') || '—'}`);
  process.exit(1);
}

if (testTo) {
  const p = list[0];
  await mailer.send(cfg.mail, testTo, mailer.resultsLetter(p.email, '123456', p.lang, stage));
  console.log(`образец письма отправлен на ${testTo} (логин в нём — ${p.email}, пароль 123456 ненастоящий; в базе ничего не изменено)`);
  process.exit(0);
}

let sent = 0, own = 0, skipped = 0;
const failed = [];
for (const { email, people, lang } of list) {
  if (!again && (await db.get(sentKey(email)))) { skipped++; continue; }
  const acct = read(await db.get(results.key.acct(email)));
  const custom = Boolean(acct && acct.custom);
  const names = people.map((p) => p.name).join(', ');
  if (dry) { console.log(`  ${email} (${lang}) — ${names}${custom ? ' — свой пароль, без нового' : ''}`); custom ? own++ : sent++; continue; }
  const password = custom ? null : auth.newPassword();
  const letter = mailer.resultsLetter(email, password, lang, stage);
  try {
    await mailer.send(cfg.mail, email, letter);
  } catch (e) {
    failed.push(`${email}: ${String(e?.message || e).slice(0, 120)}`);
    await sleep(700);
    continue;
  }
  for (const to of read(await db.get(results.key.cc(email))) || []) {
    await sleep(700);
    try { await mailer.send(cfg.mail, to, letter); } catch (e) { failed.push(`${to} (копия для ${email}): ${String(e?.message || e).slice(0, 120)}`); }
  }
  // Stored only after the letter left, so the password in the letter is the one that works.
  if (password) {
    const now = new Date().toISOString();
    await db.set(results.key.acct(email), JSON.stringify({ h: await auth.hashPassword(password), v: auth.newVersion(), custom: false, t: now, created: acct?.created || now }));
    await db.del(results.key.otp(email), results.key.otpTry(email), results.key.fail(email));
  }
  await db.set(sentKey(email), new Date().toISOString());
  custom ? own++ : sent++;
  await sleep(700); // Resend: no more than 2 letters per second
}

const verb = dry ? 'будет отправлено' : 'отправлено';
console.log(`этап «${stage}»: адресов ${list.length}; ${verb} с паролем: ${sent}; без нового пароля (свой пароль): ${own}; уже получали письмо, пропущено: ${skipped}`);
if (failed.length) {
  console.log(`не отправлено ${failed.length} (запустите команду ещё раз — уйдут только эти):`);
  for (const f of failed) console.log('  ' + f);
}
if (db.end) await db.end();
process.exit(failed.length ? 2 : 0);
