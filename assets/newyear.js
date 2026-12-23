// Новогоднее оформление. Скрипт сам проверяет дату и вне сезона ничего не делает.
// Подключён на всех страницах; после правки — node scripts/version-assets.mjs
(() => {
  'use strict';
  // ---------- Общая часть (одинаковая на сайтах Atlantia и Fibonacci) ----------
  // Сезон: 15 декабря – 14 января по времени Астаны (UTC+5), каждый год сам включается и выключается.
  const now = new Date(Date.now() + 5 * 3600e3);
  const [Y, M, D] = [now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()];
  const YEAR = M === 11 && D >= 15 ? Y + 1 : M === 0 && D <= 14 ? Y : 0;
  if (!YEAR) return;

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s) => document.querySelector(s);
  const el = (cls, html = '', tag = 'div') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; };
  const deco = (cls, html, tag) => { const e = el(cls, html, tag); e.setAttribute('aria-hidden', 'true'); return e; };

  // Гирлянда: повторяющийся фон, провод с лампочками и две группы свечения, мигающие по очереди
  function garland(wire, colors) {
    const W = 168, n = 6;
    const url = (b) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="22">${b}</svg>`)}")`;
    const each = (f) => Array.from({ length: n }, (_, i) => { const t = (i + .5) / n; return f(W * t, 2 + 20 * t * (1 - t), colors[i % colors.length], i); }).join('');
    const glow = (odd) => url(each((x, y, c, i) => (i % 2 === odd ? `<circle cx="${x}" cy="${y + 5}" r="7" fill="${c}" opacity=".28"/><ellipse cx="${x}" cy="${y + 5}" rx="2.8" ry="4" fill="${c}"/><circle cx="${x - 1}" cy="${y + 3.8}" r="1" fill="#fff" opacity=".9"/>` : '')));
    const base = url(`<path d="M0 2Q${W / 2} 12 ${W} 2" fill="none" stroke="${wire}" stroke-width="1.2"/>` + each((x, y, c) => `<path d="M${x - 1.6} ${y - .6}h3.2v2h-3.2z" fill="${wire}"/><ellipse cx="${x}" cy="${y + 5}" rx="2.7" ry="3.9" fill="${c}" opacity=".55"/>`));
    const g = deco('ny-garland', '<i></i><i></i><i></i>');
    [base, glow(0), glow(1)].forEach((u, i) => { g.children[i].style.backgroundImage = u; });
    return g;
  }

  // Canvas ёлки: 30 кадров в секунду, вне экрана и в фоновой вкладке не рисуется, при «меньше движения» и без видеоускорения — один
  // неподвижный кадр. setup вызывается заново при смене размера и после сброса видеокарты (браузер тогда забывает масштаб холста).
  function animate(canvas, setup) {
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = 1, raf = 0, last = 0, seen = true, draw = null;
    const paint = (t) => { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw(t); };
    const loop = (t) => { raf = requestAnimationFrame(loop); if (t - last < 29) return; last = t; paint(t); };
    const sync = () => {
      cancelAnimationFrame(raf);
      if (!draw) return;
      if (calm || !hasGpu()) paint(0); else if (seen && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const build = () => {
      dpr = Math.min(devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      draw = w && h ? setup(ctx, w, h) : null;
      sync();
    };
    new ResizeObserver(build).observe(canvas);
    canvas.addEventListener('contextrestored', build);
    new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; sync(); }).observe(canvas);
    document.addEventListener('visibilitychange', sync);
  }

  /** Есть ли у браузера видеоускорение. Без него каждый кадр любого движения рисует процессор. */
  let gpu;
  function hasGpu() {
      if (gpu === undefined) {
          const gl = document.createElement('canvas').getContext('webgl', { failIfMajorPerformanceCaveat: true });
          const info = gl?.getExtension('WEBGL_debug_renderer_info');
      // Без видеокарты Chrome подставляет программную (SwiftShader, llvmpipe, Microsoft Basic Render)
      gpu = Boolean(gl) && !/swiftshader|llvmpipe|software|basic render/i.test(info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '');
          gl?.getExtension('WEBGL_lose_context')?.loseContext();
      }
      return gpu;
  }
  /** Длительность, задержка и шаги анимации, выровненные по общим тактам: все слои меняются в одном кадре, 30 раз в секунду, без видеоускорения — 12. */
  function ticks(ms, delay = 0) {
      const tick = 1000 / (hasGpu() ? 30 : 12), n = Math.max(1, Math.round(ms / tick));
      return { duration: n * tick, delay: Math.round(delay / tick) * tick, easing: `steps(${n})`, iterations: Infinity };
  }
  /**
   * Снегопад внутри box. Каждая снежинка — маленький отдельный слой с готовой траекторией: её двигает видеокарта,
   * страница не перерисовывается и скрипт в кадрах не участвует (холст во весь экран заметно тормозил).
   * Вне экрана — пауза, при «меньше движения» снежинки неподвижны.
   * soft — блоки с текстом: над ними снежинки размыты, чтобы не мешать читать.
   */
  function startSnow(box, { density = 13000, max = 30, color = '#fff', shapes = [], colors = ['#fff'], soft = [] } = {}) {
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const rnd = (a, b) => a + Math.random() * (b - a);
      let w = 0, h = 0, visible = true;
      let runs = [];
      const sync = () => runs.forEach((a) => (visible && !still ? a.play() : a.pause()));
      const build = () => {
          const [nw, nh] = [box.clientWidth, box.clientHeight];
          // Адресная строка телефона чуть меняет высоту при прокрутке: из-за неё снег заново не создаём
          if (!nw || !nh || (nw === w && Math.abs(nh - h) < 120))
              return;
          w = nw;
          h = nh;
          runs.forEach((a) => a.cancel());
          runs = [];
          const at = box.getBoundingClientRect();
          const zones = soft.flatMap((e) => (e ? [e.getBoundingClientRect()] : [])).map((b) => [b.left - at.left - 32, b.top - at.top - 24, b.right - at.left + 24, b.bottom - at.top + 24]);
          /** 0 — снежинка на открытом месте, 1 — целиком над текстом. */
          const under = (x, y) => zones.reduce((m, [l, t, e, b]) => Math.max(m, Math.min(1, Math.max(0, Math.min(x - l, e - x, y - t, b - y) / 24))), 0);
          const nodes = [];
          const drop = (x, v, sway, spin, looks) => {
              const phase = rnd(0, 7), turn = rnd(0, 360), waves = h / 260, steps = zones.length ? 32 : 14, time = (h + 40) / v * 1000, delay = -Math.random() * time;
              for (const { background, size, alpha } of looks) {
                  const e = document.createElement('i');
                  e.style.cssText = `position:absolute;left:0;top:0;width:${size}px;height:${size}px;margin:${-size / 2}px;border-radius:50%;background:${background}`;
                  nodes.push(e);
                  runs.push(e.animate(Array.from({ length: steps + 1 }, (_, i) => {
                      const t = i / steps, px = x + Math.sin(phase + t * waves * 3) * sway, py = -20 + t * (h + 40);
                      return { transform: `translate(${px.toFixed(1)}px,${py.toFixed(1)}px) rotate(${(turn + spin * t * time / 1000).toFixed(1)}deg)`, opacity: alpha(under(px, py)) };
                  }), ticks(time, delay)));
              }
          };
          const n = Math.min(max, Math.round(w * h / density));
          for (let i = 0; i < n; i++) {
              const r = rnd(.9, 3.2) ** 1.05;
              drop(rnd(0, w), 10 + r * 11, r * 5, 0, [{ background: color, size: r * 2, alpha: (k) => (.35 + r / 6) * (1 - .7 * k) }]);
          }
          // Крупные узорные снежинки: медленно кружатся и покачиваются
          const m = shapes.length ? Math.max(9, Math.min(26, Math.round(w * h / 32000))) : 0;
          for (let i = 0; i < m; i++) {
              const r = rnd(6, 14), tint = colors[i % colors.length], { arm, n: arms } = shapes[i % shapes.length];
              const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -12 24 24"><g fill="none" stroke="${tint}" stroke-width="${(12 / r).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round">${Array.from({ length: arms }, (_, j) => `<path d="${arm}" transform="rotate(${j * 360 / arms})"/>`).join('')}</g></svg>`;
              const looks = [{ background: `url("data:image/svg+xml,${encodeURIComponent(svg)}") center/100% 100%`, size: r * 2.4, alpha: (k) => .9 * (1 - k) }];
              if (zones.length)
                  looks.push({ background: `radial-gradient(closest-side,${tint},${tint}00)`, size: r * 3, alpha: (k) => .5 * k });
              drop((i + Math.random()) * w / m, 14 + r * 2, 16, rnd(-23, 23), looks);
          }
          box.replaceChildren(...nodes);
          sync();
      };
      const ro = new ResizeObserver(build);
      ro.observe(box);
      const io = new IntersectionObserver((es) => { visible = es[es.length - 1].isIntersecting; sync(); });
      io.observe(box);
      return () => { ro.disconnect(); io.disconnect(); runs.forEach((a) => a.cancel()); box.replaceChildren(); };
  }
  // shapes: [луч, сколько раз повторить по кругу]
  function snow(host, color, density, shapes, colors) {
    const box = deco('ny-snow');
    host.append(box);
    startSnow(box, { color, density, colors, shapes: shapes.map(([arm, n]) => ({ arm, n })) });
  }

  // Поздравление на языке страницы и выключатель снега (выбор запоминается)
  const TEXT = {
    ru: [`С Новым ${YEAR} годом!`, 'Выключить снег', 'Включить снег'],
    kk: [`Жаңа ${YEAR} жыл құтты болсын!`, 'Қарды өшіру', 'Қарды қосу'],
    en: [`Happy New Year ${YEAR}!`, 'Turn the snow off', 'Turn the snow on'],
  };
  function greeting() {
    const g = el('ny-greet', '<strong></strong><button type="button"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17M9 3.5l3 3 3-3M9 20.5l3-3 3 3M3.2 10.6l4.1-1.1-1.1-4.1M20.8 13.4l-4.1 1.1 1.1 4.1M20.8 10.6l-4.1-1.1 1.1-4.1M3.2 13.4l4.1 1.1-1.1 4.1"/></svg></button>', 'p');
    const root = document.documentElement, b = g.lastChild;
    let on = true;
    try { on = localStorage.getItem('ny-snow') !== 'off'; } catch { /* приватный режим */ }
    const paint = () => {
      const t = TEXT[root.lang] || TEXT[{ kz: 'kk' }[root.lang]] || TEXT.ru;
      g.firstChild.textContent = t[0];
      b.title = t[on ? 1 : 2]; b.setAttribute('aria-label', b.title);
      root.classList.toggle('ny-nosnow', !on);
    };
    b.addEventListener('click', () => { on = !on; try { if (on) localStorage.removeItem('ny-snow'); else localStorage.setItem('ny-snow', 'off'); } catch { /* приватный режим */ } paint(); });
    new MutationObserver(paint).observe(root, { attributes: true, attributeFilter: ['lang'] });
    paint();
    return g;
  }

  // Светящаяся ёлка-конус: точки на поверхности конуса медленно вращаются. pts: [{ y: 0…1, a: угол, c: цвет, r: размер }]
  function lightTree(cls, pts, star) {
    const c = deco('ny-tree ' + cls, '', 'canvas');
    animate(c, (ctx, w, h) => {
      const top = h * .09, H = h * .87, R = w * .44;
      return (t) => {
        const p = pts.map((q) => { const a = q.a + t / 5200; return { q, x: w / 2 + Math.cos(a) * R * q.y, y: top + H * q.y + Math.sin(a) * R * q.y * .13, z: Math.sin(a) }; }).sort((a, b) => a.z - b.z);
        for (const { q, x, y, z } of p) {
          const s = (q.r || 1) * (h / 560) * (2.6 + z), tw = calm ? 1 : .78 + .22 * Math.sin(t / 420 + q.a * 9);
          ctx.fillStyle = q.c;
          if (q.glow) { ctx.globalAlpha = .16 * tw * (z + 1.4) / 2.4; ctx.beginPath(); ctx.arc(x, y, s * 3, 0, 7); ctx.fill(); }
          ctx.globalAlpha = (.3 + .7 * (z + 1) / 2) * tw;
          ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill();
        }
        ctx.globalAlpha = 1; ctx.fillStyle = star; ctx.beginPath();
        for (let i = 0; i < 10; i++) { const r = h * (i % 2 ? .018 : .045), a = i * Math.PI / 5 - Math.PI / 2; ctx.lineTo(w / 2 + Math.cos(a) * r, h * .06 + Math.sin(a) * r); }
        ctx.fill();
      };
    });
    return c;
  }

  const CSS = `
.ny-garland{position:absolute;z-index:-1;inset:0 0 auto;height:22px;overflow:hidden;pointer-events:none}
.ny-garland i{position:absolute;inset:0;background-repeat:repeat-x}
.ny-garland i:nth-child(3){opacity:.15}
.ny-snow{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.ny-nosnow .ny-snow{display:none}
.ny-tree{position:absolute;pointer-events:none}
.ny-greet{display:flex;align-items:center;justify-content:center;gap:4px;margin:0;line-height:1.3}
.ny-greet strong{font-weight:600}
.ny-greet button{display:grid;place-items:center;flex:none;width:40px;height:40px;padding:0;border:0;border-radius:12px;background:none;color:inherit;cursor:pointer}
.ny-greet button svg{width:20px;height:20px}
.ny-nosnow .ny-greet button{opacity:.55}
.ny-b .ny-garland i:nth-child(3){opacity:1}
.ny-b .ny-garland i:nth-child(2),.ny-b .ny-l1,html:not(.ny-b) .ny-l2{opacity:.15}
@media print{.ny-garland,.ny-snow,.ny-tree,.ny-greet,.ny-deco{display:none!important}}`;
  const style = (own) => document.head.append(el('', CSS + own, 'style'));
  // Огни мигают редким переключением класса, а не CSS-анимацией: та перерисовывала бы страницу 60 раз в секунду
  if (!calm) setInterval(() => { if (!document.hidden) document.documentElement.classList.toggle('ny-b'); }, 1800);
  // ---------- /Общая часть ----------

  // Atlantia: эмблема «А» на главной становится ёлкой, на странице олимпиад — ёлка из огней
  style(`
.ny-emb{position:absolute;inset:-12%;width:124%;height:124%;overflow:visible;pointer-events:none}
.ny-firs{position:absolute;z-index:2;bottom:0;height:min(38%,360px);width:auto;pointer-events:none}
.ny-firs.l{left:0}.ny-firs.r{right:0;transform:scaleX(-1)}
.hero>.ny-snow{z-index:3}
.ny-greet{color:#FFD27A;font-size:17px}
.lockup .ny-greet{margin-top:8px}
.lockup .ny-greet+.hero-tag{margin-top:8px}
.o-hero-in .ny-greet{justify-content:flex-start;margin-bottom:-16px}
.ny-tree.sub{right:max(24px,calc(50% - 620px));top:104px;width:300px;height:min(540px,62svh)}
@media (max-width:1180px){.ny-tree.sub{display:none}}
@media (max-width:760px){.ny-firs{height:190px;opacity:.8}}`);

  // Снежинки Atlantia: из наконечников «А» и «микросхема» с контактами
  const FLAKES = [['M0-2V-6.4M-2.7-5.2 0-10 2.7-5.2M0-2 1.73-1', 6], ['M0 0V-7M1.4-8.4A1.4 1.4 0 1 1-1.4-8.4A1.4 1.4 0 1 1 1.4-8.4M0-3.4 2.3-5V-6.6', 6]];
  const TINTS = ['#2FE3D2', '#EAF8FF', '#BFE9FF', '#2FE3D2', '#FFC35C'];

  const header = $('header.hd, header.top, #hdr');
  if (header) header.append(garland('#4F7389', ['#2FE3D2', '#FFC35C', '#BFE9FF']));

  const hero = $('.rb .hero'), orbit = $('#orbit .emblem');
  if (hero && orbit) {
    // Огни на эмблеме: координаты — в системе картинки 524×582, гирлянды висят между ножками «А»
    const wires = [[196, 214, 330, 214, 40], [150, 332, 376, 332, 58], [104, 446, 420, 446, 44]];
    let k = 0;
    const lights = wires.map(([x1, y1, x2, y2, sag], n) => `<path d="M${x1} ${y1}Q262 ${y1 + sag * 2} ${x2} ${y2}" fill="none" stroke="#9fd9ea" stroke-opacity=".7" stroke-width="3"/>` + Array.from({ length: 5 + n * 2 }, (_, i, m = 4 + n * 2) => {
      const t = i / m, x = x1 + (x2 - x1) * t, y = y1 + 4 * sag * t * (1 - t), c = ['#FFC35C', '#2FE3D2', '#fff'][k++ % 3];
      return `<g class="ny-l ny-l${k % 3}" fill="${c}"><circle cx="${x}" cy="${y}" r="20" opacity=".25"/><circle cx="${x}" cy="${y}" r="9"/></g>`;
    }).join('')).join('');
    orbit.append(deco('', `<svg class="ny-emb ny-deco" viewBox="0 0 524 582"><path transform="translate(262 34) scale(2.5)" fill="#FFC35C" d="M0-17 4.6-5.6 16.8-5 7.4 2.8 10.4 14.6 0 8-10.4 14.6-7.4 2.8-16.8-5-4.6-5.6Z"/>${lights}</svg>`));

    const fir = (x, y, h, near) => {
      const tier = ([a, b, w]) => { const t = a * h, l = b * h, m = w * h; return `<path fill="${near ? '#0B3A4C' : '#0A2C40'}" d="M0 ${t}Q${m * .3} ${t + (l - t) * .65} ${m} ${l}Q0 ${l + h * .07} ${-m} ${l}Q${-m * .3} ${t + (l - t) * .65} 0 ${t}Z"/><path fill="#CFEFFA" opacity="${near ? .5 : .2}" d="M0 ${t}Q${-m * .3} ${t + (l - t) * .65} ${-m} ${l}Q${-m * .62} ${l + h * .02} ${-m * .5} ${l - h * .05}Q${-m * .3} ${l - h * .02} ${-m * .22} ${l - h * .12}Q${-m * .02} ${t + (l - t) * .4} 0 ${t}Z"/>`; };
      return `<g transform="translate(${x} ${y - h})">${[[.42, .9, .33], [.2, .64, .26], [0, .4, .18]].map(tier).join('')}</g>`;
    };
    const firs = fir(176, 420, 250, 0) + fir(300, 430, 130, 0) + fir(96, 430, 340, 1) + fir(238, 440, 170, 1) + fir(20, 440, 190, 1);
    for (const side of ['l', 'r']) { const s = deco('', `<svg class="ny-firs ny-deco ${side}" viewBox="0 0 345 440">${firs}</svg>`); hero.append(s.firstChild); }
    snow(hero, '#EAF8FF', 13000, FLAKES, TINTS);
    $('.lockup .word-sub').after(greeting());
  }

  const sub = $('.o-hero');
  if (sub) {
    const colors = ['#2FE3D2', '#BFE9FF', '#FFC35C'];
    const pts = [];
    for (let s = 0; s < 3; s++) for (let i = 3; i < 84; i++) pts.push({ y: (i / 84) ** .8, a: s * 2.094 + (i / 84) ** .8 * 9, c: colors[s], r: s === 2 ? 1.15 : .85, glow: true });
    $('.o-hero-in').before(lightTree('sub', pts, '#FFD27A'));
    snow(sub, '#EAF8FF', 13000, FLAKES, TINTS);
    $('.o-hero-in').prepend(greeting());
  }
})();
