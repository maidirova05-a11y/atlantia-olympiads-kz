// Страница «Робототехника» (/robotics): переключение языка (ключ хранилища общий с основным сайтом).
(function(){
  const UI={
    ru:{title:'Робототехника',back:'На главную',eye:'Atlantia Science & STEM Olympiads · новое направление',h:'Робототехника',
      lead:'Отдельное направление олимпиады для школьников: конструирование и программирование роботов. Регистрация, оферта и оплата — отдельно от предметных олимпиад.',
      s1h:'Республиканский отбор (онлайн)',s1p:'Анкета команды и подтверждение призового места (1–3 место за последние 2 года). Участие — 15 000 ₸ с команды через Kaspi. Приём анкет — с 1 декабря по 13 января.',reg1:'Подать анкету команды',doc:'Положение об отборе',offer:'Публичная оферта',
      s2h:'Евразийский чемпионат и мировой финал',s2p:'Команды, прошедшие отбор, регистрируются и оплачивают участие сами на официальном сайте олимпиады kz.atlantiaolympiad.com.',
      reg:'Перейти на kz.atlantiaolympiad.com',
      how:'Как подать анкету на отбор',h1:'Прочитайте Положение и выберите категорию (RB01–RB19)',h2:'Оплатите 15 000 ₸ с команды через Kaspi и сохраните чек',h3:'Заполните анкету команды: руководитель, состав, призовые места с сертификатами или дипломами, чек',h4:'Результат Отбора придёт на e-mail руководителя не позднее трёх рабочих дней',
      soon:'Евразийский чемпионат — 16–20 января 2027 года, Анталья (Турция). Мировой финал — 26–30 мая 2027 года, Барселона (Испания). Вопросы — в WhatsApp.',wa:'Написать в WhatsApp',
      n_subj:'Предметы',n_robo:'Робототехника',n_doc:'Положение',n_res:'Результаты',n_stages:'Этапы',n_format:'Формат',n_prizes:'Призы',n_faq:'Вопросы'},
    kk:{title:'Робототехника',back:'Басты бетке',eye:'Atlantia Science & STEM Olympiads · жаңа бағыт',h:'Робототехника',
      lead:'Оқушыларға арналған олимпиаданың жеке бағыты: роботтарды құрастыру және бағдарламалау. Тіркеу, ұсыныс және төлем — пәндік олимпиадалардан бөлек.',
      s1h:'Республикалық іріктеу (онлайн)',s1p:'Команда сауалнамасы және жүлделі орынды растау (соңғы 2 жылдағы 1–3 орын). Қатысу — командадан 15 000 ₸, Kaspi арқылы. Сауалнама қабылдау — 1 желтоқсаннан 13 қаңтарға дейін.',reg1:'Команда сауалнамасын беру',doc:'Іріктеу туралы ереже',offer:'Жария оферта',
      s2h:'Еуразиялық чемпионат және әлемдік финал',s2p:'Іріктеуден өткен командалар олимпиаданың ресми сайтында — kz.atlantiaolympiad.com — өздері тіркеліп, қатысу ақысын төлейді.',
      reg:'kz.atlantiaolympiad.com сайтына өту',
      how:'Іріктеуге сауалнаманы қалай беру керек',h1:'Ережемен танысып, санатты таңдаңыз (RB01–RB19)',h2:'Kaspi арқылы командадан 15 000 ₸ төлеп, түбіртекті сақтаңыз',h3:'Команда сауалнамасын толтырыңыз: жетекші, құрам, сертификаттары немесе дипломдары бар жүлделі орындар, түбіртек',h4:'Іріктеу нәтижесі жетекшінің e-mail-іне үш жұмыс күнінен кешіктірілмей келеді',
      soon:'Еуразиялық чемпионат — 2027 жылғы 16–20 қаңтар, Анталья (Түркия). Әлемдік финал — 2027 жылғы 26–30 мамыр, Барселона (Испания). Сұрақтар — WhatsApp арқылы.',wa:'WhatsApp-қа жазу',
      n_subj:'Пәндер',n_robo:'Робототехника',n_doc:'Ереже',n_res:'Нәтижелер',n_stages:'Кезеңдер',n_format:'Формат',n_prizes:'Жүлделер',n_faq:'Сұрақтар'},
    en:{title:'Robotics',back:'Back to home',eye:'Atlantia Science & STEM Olympiads · new track',h:'Robotics',
      lead:'A separate olympiad track for school students: designing and programming robots. Registration, the offer and payment are separate from the subject olympiads.',
      s1h:'National selection (online)',s1p:'A team form and confirmation of a prize place (1st–3rd place over the last 2 years). Fee: 15,000 ₸ per team via Kaspi. Applications: 1 December – 13 January.',reg1:'Submit the team form',doc:'Selection regulations',offer:'Public offer',
      s2h:'Eurasian Championship and world final',s2p:'Teams that pass the selection register and pay themselves on the official olympiad website kz.atlantiaolympiad.com.',
      reg:'Go to kz.atlantiaolympiad.com',
      how:'How to apply for the selection',h1:'Read the Regulations and choose a category (RB01–RB19)',h2:'Pay 15,000 ₸ per team via Kaspi and keep the receipt',h3:'Fill in the team form: leader, members, prize places with certificates or diplomas, receipt',h4:'The Selection result will be sent to the leader’s e-mail within three working days',
      soon:'Eurasian Championship — 16–20 January 2027, Antalya (Turkey). World final — 26–30 May 2027, Barcelona (Spain). Questions — on WhatsApp.',wa:'Message us on WhatsApp',
      n_subj:'Subjects',n_robo:'Robotics',n_doc:'Regulations',n_res:'Results',n_stages:'Stages',n_format:'Format',n_prizes:'Prizes',n_faq:'FAQ'}
  };
  const root=document.documentElement,key=root.dataset.store;
  function set(l){
    if(!UI[l])l='ru';
    document.querySelectorAll('[data-ui]').forEach(e=>{const v=UI[l][e.dataset.ui];if(v)e.textContent=v});
    document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.lang===l));
    root.lang=l;document.title=UI[l].title+' — Atlantia Science & STEM Olympiads';
    try{localStorage.setItem(key,l)}catch(e){}
  }
  document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>set(b.dataset.lang)));
  let l=new URLSearchParams(location.search).get('lang');
  if(!l){try{l=localStorage.getItem(key)}catch(e){}}
  set(l||'ru');
})();
