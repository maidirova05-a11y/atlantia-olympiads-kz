'use strict';
// npm test — scripts/import-results.mjs on a temp-file store: a full re-import never drops other stages by accident.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const SCRIPT = path.resolve(__dirname, '..', 'scripts', 'import-results.mjs');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'atl-import-'));
const storeFile = path.join(dir, 'store.json');
test.after(() => fs.rmSync(dir, { recursive: true, force: true }));

// Minimal .xlsx (stored zip, inline strings) — enough for scripts/lib/xlsx.mjs.
function zip(files) {
  const locals = []; const central = []; let off = 0;
  for (const [name, text] of Object.entries(files)) {
    const n = Buffer.from(name); const data = Buffer.from(text);
    const lh = Buffer.alloc(30); lh.writeUInt32LE(0x04034b50, 0); lh.writeUInt32LE(data.length, 18); lh.writeUInt32LE(data.length, 22); lh.writeUInt16LE(n.length, 26);
    const ch = Buffer.alloc(46); ch.writeUInt32LE(0x02014b50, 0); ch.writeUInt32LE(data.length, 20); ch.writeUInt32LE(data.length, 24); ch.writeUInt16LE(n.length, 28); ch.writeUInt32LE(off, 42);
    locals.push(lh, n, data); central.push(ch, n); off += 30 + n.length + data.length;
  }
  const cd = Buffer.concat(central);
  const end = Buffer.alloc(22); end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(central.length / 2, 8); end.writeUInt16LE(central.length / 2, 10); end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(off, 16);
  return Buffer.concat([...locals, cd, end]);
}
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
function xlsx(name, rows) {
  const cols = 'ABCDEFGH';
  const xml = rows.map((r, i) => `<row r="${i + 1}">${r.map((v, j) => `<c r="${cols[j]}${i + 1}" t="inlineStr"><is><t>${esc(v)}</t></is></c>`).join('')}</row>`).join('');
  const file = path.join(dir, name);
  fs.writeFileSync(file, zip({
    'xl/workbook.xml': '<workbook><sheets><sheet name="R" sheetId="1" r:id="rId1"/></sheets></workbook>',
    'xl/_rels/workbook.xml.rels': '<Relationships><Relationship Id="rId1" Target="worksheets/sheet1.xml"/></Relationships>',
    'xl/worksheets/sheet1.xml': `<worksheet><sheetData>${xml}</sheetData></worksheet>`,
  }));
  return file;
}
const HEAD = ['Код', 'ФИО', 'Балл', 'Почта', 'Предмет', 'Этап'];
const sheetA = xlsx('a.xlsx', [HEAD, ['1', 'Иванов Иван', '40', 'a@example.kz', 'Математика', '17.10.2026, Астана'], ['2', 'Петров Пётр', '60', 'b@example.kz', 'Физика', '17.10.2026, Астана']]);
const sheetB = xlsx('b.xlsx', [HEAD, ['3', 'Сидоров Сидор', '55', 'c@example.kz', 'Химия', '28.11.2026, Астана']]);
const sheetA2 = xlsx('a2.xlsx', [HEAD, ['1', 'Иванов Иван', '45', 'a@example.kz', 'Математика', '17.10.2026, Астана']]);

function run(...args) {
  const env = { ...process.env, RESULTS_DEV_STORE: storeFile };
  for (const k of ['DATABASE_URL', 'UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN', 'KV_REST_API_URL', 'KV_REST_API_TOKEN', 'VERCEL']) delete env[k];
  return spawnSync(process.execPath, [SCRIPT, ...args], { env, encoding: 'utf8' });
}
const stored = () => {
  const db = JSON.parse(fs.readFileSync(storeFile, 'utf8'));
  return { stages: Object.keys(JSON.parse(db['res:stages'].v)).sort(), people: (e) => JSON.parse(db['res:p:' + e]?.v || '[]') };
};

test('import: a new stage without --merge stops and writes nothing; --merge keeps both; --replace really replaces', () => {
  let r = run(sheetA);
  assert.equal(r.status, 0, r.stderr);
  assert.deepEqual(stored().stages, ['17.10.2026, Астана']);

  const before = fs.readFileSync(storeFile, 'utf8');
  r = run(sheetB);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /17\.10\.2026, Астана/);
  assert.equal(fs.readFileSync(storeFile, 'utf8'), before, 'nothing written');

  r = run(sheetB, '--merge');
  assert.equal(r.status, 0, r.stderr);
  assert.deepEqual(stored().stages, ['17.10.2026, Астана', '28.11.2026, Астана']);
  assert.equal(stored().people('a@example.kz').length, 1);

  // A corrected sheet of one stage, merged: the address that is not in it keeps its rows and is named in the output.
  r = run(sheetA2, '--merge');
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /b@example\.kz/);
  assert.equal(stored().people('a@example.kz')[0].score, 45);
  assert.equal(stored().people('b@example.kz').length, 1);

  r = run(sheetA2, '--replace');
  assert.equal(r.status, 0, r.stderr);
  assert.deepEqual(stored().stages, ['17.10.2026, Астана']);
  assert.equal(stored().people('c@example.kz').length, 0);
});

test('import: re-importing the same stage needs no flag', () => {
  const r = run(sheetA);
  assert.equal(r.status, 0, r.stderr);
  assert.deepEqual(stored().stages, ['17.10.2026, Астана']);
  assert.equal(stored().people('b@example.kz').length, 1);
});

test('import: missing e-mails come from the registrations, a repeated participation joins the earlier account', () => {
  fs.rmSync(storeFile, { force: true });
  const H = ['Код', 'ФИО', 'Балл', 'Почта', 'Предмет', 'Класс', 'Этап', 'Телефон родителя'];
  const [d1, d2] = ['17.10.2026, Астана', '12.12.2026, Астана'];
  assert.equal(run(xlsx('s1.xlsx', [H,
    ['1', 'Омаров Али Ержанұлы', '40', 'old@example.kz', 'Математика', '4', d1, ''],
    ['2', 'Ким Анна', '61', 'kim@example.kz', 'Химия', '9', d1, ''],
    ['3', 'Ли Максим Олегович', '30', 'li@example.kz', 'Физика', '8', d1, '']])).status, 0);
  const s2 = xlsx('s2.xlsx', [H,
    ['11', 'Омаров Али Ержанулы', '70', 'new@example.kz', 'Биология', '4', d2, ''], // another address, Russian spelling
    ['12', 'Ким Анна', '50', 'other@example.kz', 'Физика', '5', d2, ''], // namesake in another grade
    ['13', 'Ли Максим Олегович', '55', '', 'Физика', '8', d2, ''], // no address: the earlier account
    ['14', 'Асанова Дана', '45', '', 'Биология', '9–10', d2, ''], // from the registrations
    ['15', 'Нурлан Ерлан', '45', '', 'Биология', '9–10', d2, ''], // name only: must not be applied
    ['16', 'Сон Ян Ильич', '45', 'son@mali.ru', 'Биология', '7', d2, '']]);
  const reg = path.join(dir, 'reg.json');
  fs.writeFileSync(reg, JSON.stringify([
    { name: 'Дана Асанова Маратқызы', email: 'Dana@example.kz', grade: '9 класс', subjects: 'Биология, Химия' },
    { name: 'Нурлан Ерлан', email: 'stranger@example.kz', grade: '9 класс', subjects: 'Математика' }]));
  const before = fs.readFileSync(storeFile, 'utf8');
  const dryRun = run(s2, '--merge', '--registrations', reg, '--dry');
  assert.equal(dryRun.status, 0, dryRun.stderr);
  assert.equal(fs.readFileSync(storeFile, 'utf8'), before, 'dry run writes nothing');
  assert.match(dryRun.stdout, /Нурлан Ерлан → stranger@example\.kz\?/);
  assert.match(dryRun.stdout, /опечатку в почте «son@mali\.ru»/);

  for (let i = 0; i < 2; i++) assert.equal(run(s2, '--merge', '--registrations', reg).status, 0); // repeating changes nothing
  const scores = (e) => stored().people(e).map((p) => `${p.stage.slice(0, 5)}=${p.score}`).sort();
  for (const e of ['old@example.kz', 'new@example.kz']) assert.deepEqual(scores(e), ['12.12=70', '17.10=40']);
  assert.deepEqual(scores('li@example.kz'), ['12.12=55', '17.10=30']);
  assert.deepEqual(scores('kim@example.kz'), ['17.10=61']);
  assert.deepEqual(scores('other@example.kz'), ['12.12=50']);
  assert.deepEqual(scores('dana@example.kz'), ['12.12=45']);
  assert.deepEqual(scores('stranger@example.kz'), []);

  assert.equal(run(s2, '--merge', '--email', 'Нурлан Ерлан=stranger@example.kz').status, 0);
  assert.deepEqual(scores('stranger@example.kz'), ['12.12=45']);
});
