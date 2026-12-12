'use strict';
// Outgoing mail for the results cabinet. Production: Resend REST API (RESEND_API_KEY + MAIL_FROM).
// Local development without a key: the letter is printed to the console and appended to .data/dev-mail.log.
const fs = require('node:fs');
const path = require('node:path');

const TIMEOUT_MS = 6000;
const SITE = 'https://atlantia-olympiads.kz/results';

const TEXT = {
  ru: {
    subject: 'Пароль для входа в личный кабинет — Atlantia Olympiads',
    hi: 'Здравствуйте!',
    body: 'Вы запросили доступ к результатам олимпиад Atlantia Science & STEM Olympiads.',
    login: 'Логин',
    pass: 'Пароль',
    hint: 'Пароль действует 48 часов. Войдите с ним на странице результатов, затем при желании задайте свой пароль в личном кабинете.',
    btn: 'Открыть результаты',
    ignore: 'Если вы не запрашивали пароль, просто проигнорируйте письмо: ваш текущий пароль продолжит работать.',
  },
  kk: {
    subject: 'Жеке кабинетке кіру құпиясөзі — Atlantia Olympiads',
    hi: 'Сәлеметсіз бе!',
    body: 'Сіз Atlantia Science & STEM Olympiads нәтижелеріне қол жеткізуді сұрадыңыз.',
    login: 'Логин',
    pass: 'Құпиясөз',
    hint: 'Құпиясөз 48 сағат жарамды. Нәтижелер бетінде осы құпиясөзбен кіріңіз, кейін жеке кабинетте өз құпиясөзіңізді қоюға болады.',
    btn: 'Нәтижелерді ашу',
    ignore: 'Егер сіз құпиясөз сұрамаған болсаңыз, бұл хатты елемеңіз: қазіргі құпиясөзіңіз жұмыс істей береді.',
  },
  en: {
    subject: 'Your sign-in password — Atlantia Olympiads',
    hi: 'Hello!',
    body: 'You requested access to the Atlantia Science & STEM Olympiads results.',
    login: 'Login',
    pass: 'Password',
    hint: 'The password is valid for 48 hours. Sign in with it on the results page; you can then set your own password in your account.',
    btn: 'Open results',
    ignore: 'If you did not request a password, just ignore this e-mail: your current password keeps working.',
  },
};

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function passwordLetter(email, password, lang) {
  const t = TEXT[lang] || TEXT.ru;
  // No e-mail in the link: page URLs end up in analytics.
  const url = SITE + '?lang=' + (TEXT[lang] ? lang : 'ru');
  const text = [t.hi, '', t.body, '', `${t.login}: ${email}`, `${t.pass}: ${password}`, '', t.hint, url, '', t.ignore].join('\n');
  const html = `<!doctype html><html><body style="margin:0;background:#F4F2EF;font-family:Arial,Helvetica,sans-serif;color:#0E0E0E">
<div style="max-width:520px;margin:0 auto;padding:32px 20px">
<div style="background:#fff;border:1px solid #E6E1DA;border-radius:16px;padding:28px">
<p style="margin:0 0 6px;font-size:13px;color:#6E6860">Atlantia Science &amp; STEM Olympiads</p>
<p style="margin:0 0 14px;font-size:16px">${esc(t.hi)}</p>
<p style="margin:0 0 18px;font-size:15px;line-height:1.5">${esc(t.body)}</p>
<table style="border-collapse:collapse;margin:0 0 18px;font-size:15px">
<tr><td style="padding:4px 14px 4px 0;color:#6E6860">${esc(t.login)}</td><td style="padding:4px 0;font-weight:bold">${esc(email)}</td></tr>
<tr><td style="padding:4px 14px 4px 0;color:#6E6860">${esc(t.pass)}</td><td style="padding:4px 0;font-weight:bold;font-size:24px;letter-spacing:.2em">${esc(password)}</td></tr>
</table>
<p style="margin:0 0 20px;font-size:14px;line-height:1.5;color:#6E6860">${esc(t.hint)}</p>
<a href="${esc(url)}" style="display:inline-block;background:#082880;color:#fff;text-decoration:none;font-weight:bold;padding:12px 20px;border-radius:10px">${esc(t.btn)}</a>
<p style="margin:22px 0 0;font-size:12px;color:#6E6860">${esc(t.ignore)}</p>
</div></div></body></html>`;
  return { subject: t.subject, text, html };
}

// Letter sent by scripts/send-passwords.mjs once a stage's results are imported: nobody asked for it, so
// it says the results are out and gives the login (e-mail) and a 6-digit password that does not expire.
// password = null → the parent set an own password earlier: it is not replaced, the letter says so.
const NEWS = {
  ru: {
    subject: 'Результаты олимпиады Atlantia — вход в личный кабинет',
    hi: 'Здравствуйте!',
    body: (stage) => `Опубликованы результаты олимпиады Atlantia Science & STEM Olympiads${stage ? ` (${stage})` : ''}. Балл участника и сертификат — в личном кабинете на сайте.`,
    login: 'Логин',
    pass: 'Пароль',
    hint: 'После входа пароль можно сменить в личном кабинете.',
    own: 'Войдите с паролем, который вы задали раньше. Если вы его не помните, нажмите на странице результатов «Получить пароль» — новый придёт на эту почту.',
    btn: 'Открыть результаты',
  },
  kk: {
    subject: 'Atlantia олимпиадасының нәтижелері — жеке кабинетке кіру',
    hi: 'Сәлеметсіз бе!',
    body: (stage) => `Atlantia Science & STEM Olympiads олимпиадасының нәтижелері жарияланды${stage ? ` (${stage})` : ''}. Қатысушының балы мен сертификаты — сайттағы жеке кабинетте.`,
    login: 'Логин',
    pass: 'Құпиясөз',
    hint: 'Кіргеннен кейін құпиясөзді жеке кабинетте өзгертуге болады.',
    own: 'Бұрын өзіңіз қойған құпиясөзбен кіріңіз. Есіңізде болмаса, нәтижелер бетінде «Құпиясөз алу» батырмасын басыңыз — жаңасы осы поштаға келеді.',
    btn: 'Нәтижелерді ашу',
  },
  en: {
    subject: 'Atlantia Olympiad results — sign in to your account',
    hi: 'Hello!',
    body: (stage) => `The results of the Atlantia Science & STEM Olympiads${stage ? ` (${stage})` : ''} are out. The participant's score and certificate are in your account on the website.`,
    login: 'Login',
    pass: 'Password',
    hint: 'You can change the password in your account after signing in.',
    own: 'Sign in with the password you set earlier. If you do not remember it, press «Get password» on the results page and a new one will come to this address.',
    btn: 'Open results',
  },
};

function resultsLetter(email, password, lang, stage = '') {
  const t = NEWS[lang] || NEWS.ru;
  const url = SITE + '?lang=' + (NEWS[lang] ? lang : 'ru');
  const body = t.body(stage);
  const text = [t.hi, '', body, '', `${t.login}: ${email}`, ...(password ? [`${t.pass}: ${password}`, '', t.hint] : ['', t.own]), url].join('\n');
  const passRow = password
    ? `<tr><td style="padding:4px 14px 4px 0;color:#6E6860">${esc(t.pass)}</td><td style="padding:4px 0;font-weight:bold;font-size:24px;letter-spacing:.2em">${esc(password)}</td></tr>`
    : '';
  const html = `<!doctype html><html><body style="margin:0;background:#F4F2EF;font-family:Arial,Helvetica,sans-serif;color:#0E0E0E">
<div style="max-width:520px;margin:0 auto;padding:32px 20px">
<div style="background:#fff;border:1px solid #E6E1DA;border-radius:16px;padding:28px">
<p style="margin:0 0 6px;font-size:13px;color:#6E6860">Atlantia Science &amp; STEM Olympiads</p>
<p style="margin:0 0 14px;font-size:16px">${esc(t.hi)}</p>
<p style="margin:0 0 18px;font-size:15px;line-height:1.5">${esc(body)}</p>
<table style="border-collapse:collapse;margin:0 0 18px;font-size:15px">
<tr><td style="padding:4px 14px 4px 0;color:#6E6860">${esc(t.login)}</td><td style="padding:4px 0;font-weight:bold">${esc(email)}</td></tr>
${passRow}
</table>
<p style="margin:0 0 20px;font-size:14px;line-height:1.5;color:#6E6860">${esc(password ? t.hint : t.own)}</p>
<a href="${esc(url)}" style="display:inline-block;background:#082880;color:#fff;text-decoration:none;font-weight:bold;padding:12px 20px;border-radius:10px">${esc(t.btn)}</a>
</div></div></body></html>`;
  return { subject: t.subject, text, html };
}

async function send(cfg, to, letter) {
  if (cfg.dev) {
    const line = `\n=== ${new Date().toISOString()} → ${to}\n${letter.subject}\n${letter.text}\n`;
    console.log('[dev mail]' + line);
    try {
      const f = path.join(__dirname, '..', '..', '.data', 'dev-mail.log');
      fs.mkdirSync(path.dirname(f), { recursive: true });
      fs.appendFileSync(f, line);
    } catch {}
    return { id: 'dev' };
  }
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + cfg.resendKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: cfg.from, to: [to], subject: letter.subject, text: letter.text, html: letter.html }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok || !data.id) {
    const e = new Error(`mail: ${r.status} ${data.name || ''}`.trim());
    e.mailStatus = r.status;
    throw e;
  }
  return data;
}

module.exports = { passwordLetter, resultsLetter, send };
