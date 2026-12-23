# Backend standard (api/)

Same layout and rules in atlantia-olympiads-kz and fibonacci-olympiads-kz. Only `api/_lib/site.js` differs
(origin allow-list, default pipeline, deal title, source text). Keep every other file identical in both repos.

## Consultation requests

This site does not receive applications itself. The «Получить консультацию» form and the registration form post straight to the AZ Group API
(`https://www.azgroup.kz/api/leads` and `/api/olympiad`), which stores them in its database on a server in Kazakhstan. AZ Group then sends a copy of each consultation request to Bitrix24.
The old `leads` table (`db/migrations/001_leads.sql`) is no longer written to; export what it holds before dropping it.

## Layout and rules

`api/results/*` are the only endpoints; shared helpers live in `api/_lib` (`ratelimit.js`, `http.js`, `log.js`, per-site `site.js`).
Files starting with `_` are not exposed as routes. Never log names, e-mails or raw IPs; secrets only in env vars.

`npm test` (Node 20+) runs the tests with a mocked `fetch`. Docker: `docker compose up -d --build` (see `compose.yaml`), port `127.0.0.1:3106`;
HTTPS and the public domain come from the reverse proxy.

## Results cabinet (`api/results/*`)

Flow: `/results` → parent enters the e-mail → `request-password` mails a 6-digit code if the address is in the imported
results (the answer is the same 200 for any address, so the page cannot be used to check who took part) → `login`
(login = e-mail) accepts the account password or the code; signing in with the code makes it the account password and
signs out other sessions → HttpOnly, SameSite=Strict cookie scoped to `/api/results` (7 days, HMAC-signed) → `me`
returns the participants for that e-mail → the browser puts each name on the approved certificate design of its subject (`assets/img/certificates/<subject>.jpg`) (canvas → PDF/PNG) → `change-password`
(needs the current one; signs out other sessions) → `logout`.

Protection: codes from the last three letters are accepted (mail apps group identical letters, so parents often type an earlier one); they live 48 h from the latest letter and share 10 tries, then they are deleted; requesting a code never changes the existing
password, so a stranger cannot reset or sign out a parent. Wrong passwords are counted *before* the check (parallel
requests cannot slip past): 10 per e-mail per 30 min, then `locked` — a fresh code from the mail still opens a locked
account. Wrong "current password" in `change-password` counts against the same limit. The one-letter-per-minute slot is
taken atomically (`SET NX EX`), the daily counter before sending. Logs carry an HMAC tag of the e-mail, never the address.
All endpoints follow the rules above (POST only, Origin check = CSRF protection, JSON ≤ 4 KB). Code: `api/_lib/results.js`
(flow), `auth.js` (scrypt hashes, sessions), `store.js` (Upstash Redis REST; Postgres `kv` table when `DATABASE_URL` is set), `mailer.js` (Resend).

Only e-mails from the «Почта» column of the results sheet get access; rows without it are skipped by the import and
listed in its output. One e-mail may have several children. Stored per participant: code, name, score, grade, school,
city, stage date, language — no phones, IIN or teacher data.

| Status | `error` | Meaning |
|---|---|---|
| 400 | `email`, `password`, `current`, `weak` | invalid field / wrong current password / new password < 6 chars or edge spaces |
| 401 | `credentials`, `auth` | wrong e-mail or password / no or expired session |
| 429 | `mail_wait`, `mail_daily`, `locked`, `rate_limited` | 1 letter/min and 5/day per e-mail; 10 wrong passwords per e-mail → 30 min lock (a new code still works); per-address limits |
| 502 / 503 | `mail`, `unavailable` | Resend / store failed |

Env (Vercel → Settings → Environment Variables):

- Upstash Redis: Vercel → Storage → Marketplace → Upstash for Redis → connect to the project; it adds
  `KV_REST_API_URL` / `KV_REST_API_TOKEN` (or `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`; both work).
- `RESEND_API_KEY` (`re_…`) and `MAIL_FROM`, e.g. `Atlantia Olympiads <results@atlantia-olympiads.kz>`; the domain must be
  verified in Resend (DNS records), otherwise letters are rejected.
- `RESULTS_SESSION_SECRET` — random string ≥ 32 chars (`node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`).
  Changing it signs everybody out.

Loading results: `vercel env pull .env.local`, then `npm run import-results -- "Результаты.xlsx"` (add `--dry` to only
check the sheet, `--add "ФИО|email|балл"` for an extra row). Columns are found by header (`Код участника`, `ФИО`,
`Результат`, `Город`, `Школа`, `Явка`, `Класс`, `Почта`, `Язык`); the stage date is the `17.10.2026, Астана` cell.
Re-importing replaces all results; accounts and passwords stay, except for addresses no longer in the sheet: their
results, account and pending code are deleted. If the store holds stages that are not in the sheet, a re-import without
`--merge` stops and names them (nothing is written): load a new stage with `--merge`, or add `--replace` to really drop them. On the own server a new stage is loaded with `bash scripts/import-stage.sh <file.xlsx>` (check only), then the same command with
`--write` (saves a dump of the results first). It exports the site registrations from the AZ Group database (read-only) and runs the import with
`--merge --registrations`: rows without an e-mail get the one from the child's registration; a child who took part before gets all results, each
with its date, in the earlier account (and at the new address, if it differs). Only confirmed matches are applied (`scripts/lib/match.mjs`: full
name with patronymic, or name + phone, or name + grade + subject); the rest are listed and can be confirmed with `--email "ФИО=почта"`.
Without the Upstash env the import writes to
`.data/dev-store.json` for `npm run dev`.

## Tests

`npm test` (Node 20+, no dependencies) runs `test/results.test.js` with a mocked `fetch`, a temp-file store (or Postgres with `TEST_DATABASE_URL`) and a captured mailer; no real Redis or mail is called.

## Own server (Docker + Postgres)

`docker compose up -d --build` (see `compose.yaml`): site + functions via `server/index.cjs` and a Postgres container; port `127.0.0.1:3107`,
HTTPS and the public domain come from the reverse proxy (nginx/Caddy). Everything stays on your server (no Upstash, no Vercel).
`DATABASE_URL` is set by `compose.yaml`; secrets go to `docker.env` (copy `docker.env.example`).

- `server/migrate.cjs` applies `db/migrations/*.sql` in order, once each (`schema_migrations`), before the server starts. Schema changes = a new numbered file.
- **Leads** (`001_leads.sql`): old table, no longer written to (applications go to the AZ Group API). Export what it holds before dropping it.
- **Results cabinet** (`002_kv.sql`, `store.js` → `pgStore`): the same six operations as the Redis store (`get`, `set`, `del`, `setnx`, `incr`, `ttl`) on table `kv(k, v, expires_at)`;
  expired rows count as absent, `setnx`/`incr` are single atomic statements, the `incr` window is fixed from the first hit, `set` clears the TTL — exactly like Redis. Env: `RESULTS_SESSION_SECRET`, `RESEND_API_KEY`, `MAIL_FROM` (the letters are still sent by Resend).
- Loading results into the container: `docker compose cp "Результаты.xlsx" app:/tmp/r.xlsx` then `docker compose exec app node scripts/import-results.mjs /tmp/r.xlsx` (add `--dry` first). It writes to Postgres because `DATABASE_URL` is set. With `azhost`: `cd /opt/apps/<name> && docker compose -p <name> exec app …`.
- Moving data from Upstash Redis: re-run the import from the original results sheet (accounts/passwords are created again by parents via the e-mail code); nothing else needs migrating.
- Personal data (children's names, scores, parents' e-mails) lives only in this database: keep the server in Kazakhstan, restrict access, back it up (`azhost backup`), delete what is no longer needed and describe it in the privacy policy.
- Tests on Postgres: `TEST_DATABASE_URL=postgres://… npm test` (apply `server/migrate.cjs` first) runs the whole results suite and `test/kv-pg.test.js` on the real store.

Subjects and the world final: the import maps the sheet's «Предмет» to `math | physics | chemistry | informatics | biology` (`api/_lib/subjects.js`; any other subject is skipped and listed). The API adds `final` = score **50 or more** (`FINAL_SCORE_MIN`), which the page turns into the congratulation on reaching the world final; changing the threshold needs no re-import. Server import: `docker compose exec app node scripts/import-results.mjs <file.xlsx>` (copy the file into the container first); `--add "ФИО|email|балл|предмет"` adds a test participant. A re-import replaces everything, so repeat or drop `--add`.

Mailing the passwords after an import: `scripts/send-passwords.mjs "<stage, e.g. 21.11.2026, Астана>"` mails every address
of that stage the login (e-mail) and a 6-digit password, which becomes the account password (`resultsLetter` in `mailer.js`,
language of the participant). Parents who set an own password keep it (their letter has no password). `--dry` lists the
recipients, `--test <e-mail>` sends one sample and stores nothing, `--again` re-sends; sent letters are recorded in
`res:sent:<stage>:<email>`, so a re-run after a mail failure writes only to the rest. `scripts/` is part of the Docker image
(it is never served: `server/index.cjs` closes it), so no copying is needed.

## Results export for the AZ Group admin (`api/results/export.js`)
`GET /api/results/export` with `Authorization: Bearer <RESULTS_EXPORT_TOKEN>` returns every imported row
(`email, code, name, score, grade, school, city, stage, lang`, plus `subject` and `final` on Atlantia) and
`stages` — when each stage was imported (`res:stages`, written by every import). Read-only; without
`RESULTS_EXPORT_TOKEN` (≥ 32 chars) it answers 404, a wrong key — 401. Only the AZ Group server calls it (env
`RESULTS_SOURCES`, `RESULTS_EXPORT_TOKEN` there); the admin section «Результаты олимпиад» does search, filters and
paging. Use `--merge` when importing a new stage, otherwise the earlier stages disappear from the cabinet and the admin.
Code: `api/_lib/results-export.js` (same file in both olympiad repos), test: `test/results-export.test.js`.
