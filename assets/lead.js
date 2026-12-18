// Кнопка «Получить консультацию» и форма заявки (→ админка AZ Group, https://www.azgroup.kz/api/leads).
// Самодостаточный модуль: сам добавляет стили, кнопку и окно; язык берёт из <html lang> и следит за его сменой.
(function(){
  const TXT={
    ru:{btn:'Получить консультацию',sub:'оставить заявку',eye:'Консультация',h:'Получить <em>консультацию</em>',
      p:'Оставьте контакты — менеджер перезвонит и ответит на все вопросы о робототехнике и олимпиадах.',name:'Ваше имя',phone:'Телефон',q:'Вопрос (необязательно)',send:'Отправить заявку',
      consent:'Я даю <a href="https://www.azgroup.kz/consent" target="_blank" rel="noopener">согласие на обработку персональных данных</a> (имя и телефон — только для ответа на заявку).',
      wa:'или напишите нам в WhatsApp',okh:'Заявка <em>отправлена</em>',okp:'Спасибо. Менеджер свяжется с вами в ближайшее рабочее время.',close:'Закрыть',
      e_consent:'Отметьте согласие на обработку персональных данных',e_name:'Укажите имя',e_phone:'Укажите номер телефона полностью',
      e_fail:'Не удалось отправить заявку. Попробуйте ещё раз или напишите нам в WhatsApp.',e_rate:'Слишком много попыток. Заявка с этим номером уже отправлена или лимит исчерпан — подождите несколько минут или напишите нам в WhatsApp.'},
    kk:{btn:'Кеңес алу',sub:'өтінім қалдыру',eye:'Кеңес',h:'<em>Кеңес</em> алу',
      p:'Байланыс деректеріңізді қалдырыңыз — менеджер қайта қоңырау шалып, робототехника мен олимпиадалар туралы барлық сұрақтарға жауап береді.',name:'Атыңыз',phone:'Телефон',q:'Сұрақ (міндетті емес)',send:'Өтінім жіберу',
      consent:'Мен <a href="https://www.azgroup.kz/kk/consent" target="_blank" rel="noopener">дербес деректерді өңдеуге келісім</a> беремін (аты мен телефоны — тек өтінімге жауап беру үшін).',
      wa:'немесе WhatsApp-қа жазыңыз',okh:'Өтінім <em>жіберілді</em>',okp:'Рахмет. Менеджер жақын арадағы жұмыс уақытында сізбен байланысады.',close:'Жабу',
      e_consent:'Дербес деректерді өңдеуге келісімді белгілеңіз',e_name:'Атыңызды жазыңыз',e_phone:'Телефон нөмірін толық жазыңыз',
      e_fail:'Өтінім жіберілмеді. Қайталап көріңіз немесе WhatsApp-қа жазыңыз.',e_rate:'Әрекет тым көп. Бұл нөмірден өтінім жіберілді немесе лимит таусылды — бірнеше минут күтіңіз немесе WhatsApp-қа жазыңыз.'},
    en:{btn:'Get a consultation',sub:'leave a request',eye:'Consultation',h:'Get a <em>consultation</em>',
      p:'Leave your contacts — a manager will call you back and answer all your questions about robotics and the olympiads.',name:'Your name',phone:'Phone',q:'Question (optional)',send:'Send request',
      consent:'I give my <a href="https://www.azgroup.kz/en/consent" target="_blank" rel="noopener">consent to the processing of personal data</a> (name and phone are used only to reply to the request).',
      wa:'or message us on WhatsApp',okh:'Request <em>sent</em>',okp:'Thank you. A manager will contact you during working hours shortly.',close:'Close',
      e_consent:'Please tick the personal data consent box',e_name:'Please enter your name',e_phone:'Please enter your full phone number',
      e_fail:'Could not send the request. Please try again or message us on WhatsApp.',e_rate:'Too many attempts. A request for this number was just sent or the limit is reached — please wait a few minutes or message us on WhatsApp.'}
  };
  const root=document.documentElement;
  const t=()=>TXT[root.lang]||TXT.ru;
  const css=`
.lead-fab{position:fixed;right:20px;bottom:20px;z-index:80;display:flex;align-items:center;gap:12px;padding:8px 24px 8px 8px;border:0;border-radius:999px;background:#2FE3D2;color:#01121F;font-family:'Manrope',system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.3);transition:background-color .18s,opacity .4s,transform .4s}
.lead-fab:hover{background:#6CF0E2}
.lead-fab .lf-ic{flex:none;width:46px;height:46px;border-radius:50%;background:rgba(0,0,0,.12);display:grid;place-items:center}
.lead-fab .lf-ic svg{width:24px;height:24px}
.lead-fab .lf-t{display:flex;flex-direction:column;line-height:1.15;text-align:left}
.lead-fab .lf-t b{font-size:15px;font-weight:600}.lead-fab .lf-t small{font-size:12px;font-weight:600;opacity:.8}
.wa-fab{bottom:96px!important}
@media (max-width:680px){.lead-fab{right:12px;bottom:12px;padding:8px}.lead-fab .lf-t{display:none}.lead-fab .lf-ic{width:40px;height:40px}.wa-fab{bottom:76px!important}}
dialog.lead{margin:auto;width:min(460px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;padding:36px 32px 28px;border:1px solid rgba(130,220,255,.14);border-radius:20px;background:#082640;color:#E9F6FC;font-family:'Manrope',system-ui,sans-serif;font-size:16px;line-height:1.6;box-shadow:0 24px 64px rgba(0,0,0,.6)}
dialog.lead::backdrop{background:rgba(2,11,22,.72);backdrop-filter:blur(6px)}
.lead .l-eye{display:inline-flex;align-items:center;gap:10px;font-size:14px;font-weight:500;color:#2FE3D2}
.lead .l-eye::before{content:"";width:8px;height:8px;border-radius:50%;background:#2FE3D2}
.lead h3{margin:12px 0 0;font-family:'Unbounded',system-ui,sans-serif;font-weight:500;font-size:26px;line-height:1.15}
.lead h3 em{font-style:normal;color:#2FE3D2}
.lead .l-p{margin:8px 0 16px;color:#8DA8BC;font-size:15px;line-height:1.5}
.lead form{display:flex;flex-direction:column;gap:16px;margin:0}
.lead label{display:flex;flex-direction:column;gap:8px;font-size:13px;font-weight:600;color:#8DA8BC}
.lead input,.lead textarea{width:100%;box-sizing:border-box;padding:12px 16px;border-radius:12px;border:1px solid rgba(130,220,255,.14);background:rgba(0,0,0,.25);color:#E9F6FC;font:inherit;font-size:16px;resize:vertical}
.lead input:focus,.lead textarea:focus{outline:none;border-color:#2FE3D2}
.lead input[aria-invalid=true]{border-color:#FF7A59}
.lead label.l-consent{flex-direction:row;align-items:flex-start;gap:10px;font-weight:500;line-height:1.45;cursor:pointer}
.lead .l-consent input{width:18px;height:18px;flex:none;margin-top:1px;padding:0}
.lead .l-consent a{color:inherit;text-decoration:underline}
.lead .l-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
.lead .l-err{margin:0;color:#FF7A59;font-size:14px;font-weight:600}
.lead .l-send,.lead .l-close{display:inline-flex;justify-content:center;align-items:center;gap:10px;padding:14px 24px;border:0;border-radius:12px;background:#2FE3D2;color:#01121F;font:600 16px 'Manrope',system-ui,sans-serif;cursor:pointer}
.lead .l-send:hover{background:#6CF0E2}.lead .l-send[disabled]{opacity:.6;cursor:wait}
.lead .l-close{background:rgba(255,255,255,.06);color:#E9F6FC;border:1px solid rgba(130,220,255,.14)}
.lead .l-wa{text-align:center;font-size:14px;font-weight:600;color:#25D366;text-decoration:none}
.lead .l-wa:hover{text-decoration:underline}
.lead .l-x{position:absolute;top:12px;right:14px;width:36px;height:36px;border:0;border-radius:50%;background:none;font-size:26px;line-height:1;color:#8DA8BC;cursor:pointer}
.lead .l-x:hover{color:#E9F6FC;background:rgba(255,255,255,.06)}
.lead .l-ok{display:flex;flex-direction:column;align-items:center;text-align:center}
.lead [hidden]{display:none!important}
.lead .l-ok-ic{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;background:#2FE3D2;color:#01121F;font-size:30px;font-weight:600}
html.hero-top .lead-fab,html.hero-top .wa-fab{opacity:0;pointer-events:none;transform:translateY(24px)}
@media print{.lead-fab{display:none}}`;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  const fab=document.createElement('button');fab.type='button';fab.className='lead-fab';fab.setAttribute('aria-haspopup','dialog');
  fab.innerHTML='<span class="lf-ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12Z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M8.5 10.5h7M8.5 14h4.5"/></svg></span><span class="lf-t"><b data-l="btn"></b><small data-l="sub"></small></span>';
  const dlg=document.createElement('dialog');dlg.className='lead';dlg.setAttribute('aria-labelledby','leadH');
  dlg.innerHTML='<button type="button" class="l-x" data-close aria-label="Close">&times;</button>'+
    '<form class="ym-disable-keys" novalidate><span class="l-eye" data-l="eye"></span><h3 id="leadH" data-l="h"></h3><p class="l-p" data-l="p"></p>'+
    '<label><span data-l="name"></span><input name="name" autocomplete="name" maxlength="100" required></label>'+
    '<label><span data-l="phone"></span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="32" placeholder="+7 (___) ___-__-__" required></label>'+
    '<label><span data-l="q"></span><textarea name="question" rows="3" maxlength="1000"></textarea></label>'+
    '<input class="l-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">'+
    '<label class="l-consent"><input type="checkbox" name="consent"><span data-l="consent"></span></label>'+
    '<p class="l-err" role="alert" hidden></p><button type="submit" class="l-send" data-l="send"></button>'+
    '<a class="l-wa" data-wa href="https://wa.me/77717001401" target="_blank" rel="noopener noreferrer" data-l="wa"></a></form>'+
    '<div class="l-ok" hidden><div class="l-ok-ic" aria-hidden="true">✓</div><h3 data-l="okh"></h3><p class="l-p" data-l="okp"></p><button type="button" class="l-close" data-close data-l="close"></button></div>';
  document.body.append(fab,dlg);
  const form=dlg.querySelector('form'),ok=dlg.querySelector('.l-ok'),err=dlg.querySelector('.l-err'),send=dlg.querySelector('.l-send');
  const paint=()=>dlg.parentNode&&[fab,dlg].forEach(n=>n.querySelectorAll('[data-l]').forEach(e=>{e.innerHTML=t()[e.dataset.l]}));
  paint();new MutationObserver(paint).observe(root,{attributes:true,attributeFilter:['lang']});

  // на телефоне первый экран остаётся чистым: плавающие кнопки появляются после прокрутки
  const top=()=>root.classList.toggle('hero-top',innerWidth<=680&&scrollY<innerHeight*.6);
  top();addEventListener('scroll',top,{passive:true});addEventListener('resize',top);

  const utm={};
  try{
    const q=new URLSearchParams(location.search);
    ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(k=>{const v=q.get(k);if(v)utm[k]=v});
    if(Object.keys(utm).length)sessionStorage.setItem('atl-utm',JSON.stringify(utm));
    else Object.assign(utm,JSON.parse(sessionStorage.getItem('atl-utm')||'{}'));
  }catch(e){}
  const showErr=s=>{err.textContent=s;err.hidden=!s};
  const open=()=>{if(typeof dlg.showModal!=='function'){location.href='https://wa.me/77717001401';return}form.hidden=false;ok.hidden=true;showErr('');dlg.showModal()};
  document.addEventListener('click',e=>{
    if(e.target.closest('.lead-fab,[data-lead]'))open();
    else if(e.target.closest('dialog.lead [data-close]'))dlg.close();
    else if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}
  });
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    const f=form.elements,name=f.name.value.trim(),phone=f.phone.value.trim(),digits=phone.replace(/\D/g,'');
    f.name.setAttribute('aria-invalid',!name);
    f.phone.setAttribute('aria-invalid',digits.length<10||digits.length>15);
    if(!name){showErr(t().e_name);f.name.focus();return}
    if(digits.length<10||digits.length>15){showErr(t().e_phone);f.phone.focus();return}
    if(!f.consent.checked){showErr(t().e_consent);f.consent.focus();return}
    showErr('');send.disabled=true;
    try{
      const r=await fetch('https://www.azgroup.kz/api/leads',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({name:name.slice(0,120),phone:phone.replace(/[^\d+]/g,''),topic:'Консультация — Atlantia',message:f.question.value.trim().slice(0,2000),
          page:location.pathname,lang:root.lang,referrer:document.referrer,pdConsent:true,website:f.website.value,
          utm:{source:utm.utm_source,medium:utm.utm_medium,campaign:utm.utm_campaign,content:utm.utm_content,term:utm.utm_term}})});
      if(!r.ok){const x=new Error('fail');x.status=r.status;throw x}
      form.reset();form.hidden=true;ok.hidden=false;
      if(window.ymGoal)ymGoal('lead_sent');
    }catch(x){showErr(x.status===429?t().e_rate:t().e_fail)}
    finally{send.disabled=false}
  });
})();
