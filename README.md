# Atlantia Science & STEM Olympiads — Kazakhstan

Landing site: https://atlantia-olympiads.kz

Static site (HTML/CSS/JS, no build step), hosted on Vercel.

- `index.html` — главная = страница «Робототехника» (RU/KZ/EN, язык и анимация в `assets/robotics.js`); старый адрес `/robotics` ведёт сюда (308, `vercel.json` → redirects)
- `olympiads.html` + `assets/olympiads.js` — страница «Олимпиады»: предметы, путь к мировому финалу, формат, правила, баллы призовых мест, документы, организаторы, частые вопросы (JSON-LD событий и FAQPage — здесь)
- `assets/lead.js` — кнопка «Получить консультацию» и форма заявки (→ `https://www.azgroup.kz/api/leads`), подключается на главной и на «Олимпиадах»
- `polozhenie.html` — official regulations (pages in `assets/docs/`, PDFs for download)
- `probnye-zadaniya.html` + `assets/probnye.js` — «Пробные задания» (`/probnye-zadaniya`): карточки предметов (математика, информатика, физика, химия, биология) с кнопками «Смотреть» и «Скачать PDF»; файлы — `assets/probnye/<math|informatics|physics|chemistry|biology>.pdf` (на русском). Ссылка — в меню главной (вместо «Положения») и в карточке «Пробные задания» на `/olympiads`
- `oferta.html` — public offer for the subject olympiad (`/oferta`), `robotics-oferta.html` — public offer for the robotics selection (`/robotics-oferta`); both in Russian and Kazakh (EN shows a note above the Russian text), shared script `assets/oferta.js`
- `register.html` + `assets/register.js` + `assets/reg-config.js` — регистрация на сайте: выбор этапа (республиканский / международный, направление: предметы / робототехника) → анкета → оферта (без галочки кнопка «Завершить регистрацию» неактивна) → оплата (Kaspi AZ GROUP или сайт организатора в Европе) → загрузка чека. Анкеты и чеки уходят в API сайта AZ Group (`https://www.azgroup.kz/api/olympiad/*`, CORS) и проверяются в админке www.azgroup.kz/admin → «Олимпиады: анкеты и чеки». `register.js` одинаковый в atlantia-olympiads-kz и fibonacci-olympiads-kz; поля анкеты, оферты и ссылки на оплату — в `reg-config.js` (сейчас черновик полей; оферты международного этапа и робототехники и ссылка на оплату партнёру ещё не заданы). Секрет загрузки чека хранится только в браузере (localStorage и ссылка `#r=…`). Кнопки «Регистрация на мировой финал» ведут на `/register`.
- **Сертификаты команды (робототехника):** у этапов с `certs:true` в `reg-config.js` анкета содержит обязательный раздел «Сертификаты об участии в соревнованиях» — 1–5 фото или сканов (JPG, PNG, PDF; большие фото сжимаются в браузере до 900 КБ), предпросмотр, замена и удаление, счётчик. Файлы уходят в API AZ Group сразу (`/api/olympiad/team-certificates`), без них «Завершить регистрацию» неактивна. Администратор принимает или отклоняет каждый сертификат в админке, причину отклонения куратор видит на странице регистрации и может загрузить другой файл.
- **Программа мирового финала** (`/register`, `assets/world-final/`): на телефоне — 4 вертикальные страницы `wf-<ru|kk>-N.webp`, на экранах от 900 px — 2 горизонтальные `wf-<ru|kk>-wide-N.webp` (через `<picture><source media>`; лишние страницы скрыты и не загружаются). PDF для скачивания — `atlantia-world-final-<ru|kk>.pdf`.
- **Положение о республиканском отборе по робототехнике** (`/robotics-polozhenie`): текст на странице + подписанные сканы для скачивания `assets/docs/robotics-polozhenie-<ru|kk>.pdf`.
- регистрация на робототехнику — `/register?track=robotics&stage=republic`; документы разделов: олимпиады — `/polozhenie`, `/oferta`; робототехника — `/robotics-polozhenie`, `/robotics-oferta`
- `assets/metrika.js` — Yandex Metrica (set `YM_ID`)
- Форма «Получить консультацию» отправляет заявку прямо в `https://www.azgroup.kz/api/leads` (админка AZ Group на сервере в Казахстане). Копию в Bitrix24 отправляет сам AZ Group; своего приёма заявок у сайта нет.
- `results.html` + `assets/results.js` + `api/results/*` — «Результаты»: родитель получает 6-значный код на почту (только адреса из таблицы результатов, действует 48 ч), входит, видит балл и скачивает сертификат участника (PDF/PNG): утверждённый макет **по предмету** (`assets/img/certificates/<math|physics|chemistry|informatics|biology>.jpg`) и ФИО как в таблице, рисуется в браузере. При балле **50 и выше** показывается поздравление с выходом в мировой финал (порог — `api/_lib/subjects.js`). Загрузка: `docker compose exec app node scripts/import-results.mjs "Результаты.xlsx"` (лист с колонками ФИО, БАЛЛ, Почта, Предмет; `--add "ФИО|email|балл|предмет"` — тестовый участник; повторный импорт заменяет предыдущий, с `--merge` — добавляет новый этап и сохраняет прежние; без `--merge` импорт, который удалил бы другие этапы, останавливается — для полной замены нужен `--replace`). Настройка и env: `docs/BACKEND.md` → «Results cabinet».
- `api/results/export.js` — выгрузка всех результатов для админки AZ Group («Результаты олимпиад»), только по ключу `RESULTS_EXPORT_TOKEN`; новый этап загружайте с `--merge`, иначе прежние этапы пропадут из кабинета и админки. Подробно — `docs/BACKEND.md`.
- `docs/BACKEND.md` — api/ standard (layers, validation, error format, rate limits, env); `npm test` runs the API tests
- `vercel.json` — security headers, caching, redirects

Deploy: `vercel deploy --prod`

## Performance

- **Images**: every local raster on the pages is a `<picture>` — AVIF candidates first, WebP fallback, `srcset`/`sizes` by rendered width (`name-<width>.avif|webp` next to the original; the original `.webp` stays the largest WebP candidate and the `src`). Each picture `img` keeps `width`/`height` plus an inline `aspect-ratio` equal to the original, so a smaller candidate can never change layout. When an image changes, regenerate its variants at the same widths (AVIF ≈ q68, WebP q82) or drop the `<picture>` for it. Regulation scans (`assets/docs`): 640/940/1100 px, only the first page of the visible language loads eagerly (`fetchpriority="high"`), the other language's first page is lazy.
- **Unsplash photos** stay on images.unsplash.com (imgix `auto=format` already serves AVIF/WebP), now with `srcset` (`w=` steps) and `sizes`, so phones fetch 480–800 px instead of 900–1400 px.
- **Fonts** are self-hosted in `assets/fonts` (the exact Google Fonts files and `@font-face`/`unicode-range` rules, inlined in each page's `<head>`; the files the first screen needs are preloaded). The CSP no longer allows fonts.googleapis.com / fonts.gstatic.com.
- **Intro**: plays once per tab session; returning to `/` from a subpage (sessionStorage `atl-intro`) shows the finished hero immediately. A reload still replays it.
- **Caching**: pages load scripts as `/assets/x.js?v=<content hash>` and `vercel.json` serves versioned scripts and `assets/fonts` as immutable for a year (unversioned `.js` URLs stay `must-revalidate`). **After editing any `assets/*.js` run `node scripts/version-assets.mjs`**, otherwise visitors keep the old file.

## SEO

- `index.html` `<head>`: title, description, keywords, Open Graph/Twitter and JSON-LD (`Organization`, `WebSite`, `WebPage`, `EducationEvent` for each stage, `FAQPage`). Subpages carry `BreadcrumbList`.
- Keyword core (`<meta name="keywords">`, ~80 phrases, RU → KK → EN, most important first) comes from the competitor keyword research for AZ GROUP projects (section «atlantia-olympiads-kz»); only phrases backed by facts on the page are used (subjects, grades 3–11(12), season 2026–2027, final in Turkey/Spain, 25 000 ₸). `polozhenie.html` has its own keywords.
- Title ≤ 70 and description ≤ 160 characters. KZ/EN titles are switched by `assets/robotics.js` (home) and `assets/olympiads.js` (`T.title`); on subpages the per-language title lives in `assets/polozhenie.js` / `assets/oferta.js`.
- `FAQPage` must match the visible «Частые вопросы» block — when you change a question in the HTML, change it in the JSON-LD too (and its kk/en translation in `assets/olympiads.js`); the FAQ lives on `/olympiads`. The JSON-LD answer is the plain text of the HTML answer (links stripped). Only add FAQ answers that are already stated on the page or in the regulations.
- Each new season: update the dates in the title, description, `EducationEvent` (`startDate`/`endDate`, price) and FAQ, then bump `<lastmod>` in `sitemap.xml` and re-submit the sitemap in Yandex Webmaster and Google Search Console.
- `robots.txt` tells Yandex to ignore UTM parameters (`Clean-param`), so links from `utm-links.csv` don't create duplicate pages.
- `llms.txt` — short machine-readable summary of the site for AI crawlers (served as a static file by Vercel).
