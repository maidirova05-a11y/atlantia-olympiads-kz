// Is this the same child? Used by import-results.mjs to find a missing e-mail among the site registrations and to join a
// repeated participation with the earlier one. A wrong match would show one family's result to another, so only a
// confirmed match ('sure') is applied; a mere name match ('maybe') is printed for a person to check.
const KZ = { ә: 'а', ғ: 'г', қ: 'к', ң: 'н', ө: 'о', ұ: 'у', ү: 'у', һ: 'х', і: 'и', ё: 'е' };
export const nameWords = (s) => [...new Set(String(s ?? '').toLowerCase().replace(/[әғқңөұүһіё]/g, (c) => KZ[c]).split(/[^\p{L}]+/u).filter((w) => w.length > 1))];
const phone10 = (s) => { const d = String(s ?? '').replace(/\D/g, ''); return d.length >= 10 ? d.slice(-10) : ''; };
// «5 класс» → {5}; «Категория 2 (5–6 классы)», «5–6» → {5, 6}. Empty: the grade is not known.
export function grades(s) {
  const t = String(s ?? '');
  const r = /(\d{1,2})\s*[–—-]\s*(\d{1,2})/.exec(t);
  if (r) return Array.from({ length: Math.max(0, r[2] - r[1] + 1) }, (_, i) => +r[1] + i);
  const n = /\d{1,2}/.exec(t);
  return n ? [+n[0]] : [];
}

// a, b: { name, phone?, grade?, subjects?: [keys] } → 'sure' | 'maybe' | ''
export function sameChild(a, b) {
  const [x, y] = [nameWords(a.name), nameWords(b.name)];
  const [small, big] = x.length <= y.length ? [x, y] : [y, x];
  if (small.length < 2 || !small.every((w) => big.includes(w))) return '';
  const [ga, gb] = [grades(a.grade), grades(b.grade)];
  const known = ga.length > 0 && gb.length > 0;
  if (known && !ga.some((g) => gb.includes(g))) return 'maybe'; // namesakes in different grades
  if (small.length >= 3) return 'sure'; // surname, name and patronymic
  if (phone10(a.phone) && phone10(a.phone) === phone10(b.phone)) return 'sure';
  // Surname and name only: the grade and the subject must agree as well.
  return known && (a.subjects || []).some((s) => (b.subjects || []).includes(s)) ? 'sure' : 'maybe';
}
