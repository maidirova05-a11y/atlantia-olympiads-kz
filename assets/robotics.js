// Страница «Робототехника» (/robotics): переключение языка (ключ хранилища общий с основным сайтом).
(function(){
  const UI={
    ru:{title:'Робототехника',back:'На главную',eye:'Atlantia Science & STEM Olympiads · новое направление',h:'Робототехника',
      lead:'Отдельное направление олимпиады для школьников: конструирование и программирование роботов. Регистрация, оферта и оплата — отдельно от предметных олимпиад.',
      s1h:'Республиканский этап',s1p:'Очно в Казахстане. Анкета, оферта, оплата через Kaspi и загрузка чека — на этом сайте.',
      s2h:'Международный этап',s2p:'Для прошедших в финал: отдельная анкета, оферта и оплата организатору в Европе. Чек об оплате загружается здесь же.',
      reg:'Зарегистрироваться',
      how:'Как проходит регистрация',h1:'Выберите этап и заполните анкету участника',h2:'Прочитайте оферту и подтвердите согласие — станет доступна кнопка «Завершить регистрацию»',h3:'Оплатите участие по ссылке',h4:'Загрузите чек — менеджер проверит оплату и подтвердит участие',
      soon:'Категории, возраст участников, даты и стоимость появятся на этой странице в ближайшее время. Вопросы — в WhatsApp.',wa:'Написать в WhatsApp',
      n_subj:'Предметы',n_robo:'Робототехника',n_doc:'Положение',n_res:'Результаты',n_stages:'Этапы',n_format:'Формат',n_prizes:'Призы',n_faq:'Вопросы'},
    kk:{title:'Робототехника',back:'Басты бетке',eye:'Atlantia Science & STEM Olympiads · жаңа бағыт',h:'Робототехника',
      lead:'Оқушыларға арналған олимпиаданың жеке бағыты: роботтарды құрастыру және бағдарламалау. Тіркеу, ұсыныс және төлем — пәндік олимпиадалардан бөлек.',
      s1h:'Республикалық кезең',s1p:'Қазақстанда күндізгі. Сауалнама, ұсыныс, Kaspi арқылы төлем және түбіртекті жүктеу — осы сайтта.',
      s2h:'Халықаралық кезең',s2p:'Финалға өткендерге: жеке сауалнама, ұсыныс және Еуропадағы ұйымдастырушыға төлем. Төлем түбіртегі осында жүктеледі.',
      reg:'Тіркелу',
      how:'Тіркеу қалай өтеді',h1:'Кезеңді таңдап, қатысушы сауалнамасын толтырыңыз',h2:'Ұсыныспен танысып, келісіміңізді растаңыз — «Тіркеуді аяқтау» батырмасы қолжетімді болады',h3:'Сілтеме бойынша қатысуды төлеңіз',h4:'Түбіртекті жүктеңіз — менеджер төлемді тексеріп, қатысуды растайды',
      soon:'Санаттар, қатысушылардың жасы, күндері мен құны осы бетте жақын арада жарияланады. Сұрақтар — WhatsApp арқылы.',wa:'WhatsApp-қа жазу',
      n_subj:'Пәндер',n_robo:'Робототехника',n_doc:'Ереже',n_res:'Нәтижелер',n_stages:'Кезеңдер',n_format:'Формат',n_prizes:'Жүлделер',n_faq:'Сұрақтар'},
    en:{title:'Robotics',back:'Back to home',eye:'Atlantia Science & STEM Olympiads · new track',h:'Robotics',
      lead:'A separate olympiad track for school students: designing and programming robots. Registration, the offer and payment are separate from the subject olympiads.',
      s1h:'National round',s1p:'In person in Kazakhstan. The form, the offer, payment via Kaspi and the receipt upload are all on this site.',
      s2h:'International round',s2p:'For finalists: a separate form, offer and payment to the organiser in Europe. The payment receipt is uploaded here too.',
      reg:'Register',
      how:'How registration works',h1:'Choose the stage and fill in the participant form',h2:'Read the offer and confirm your consent — the “Complete registration” button becomes available',h3:'Pay for participation using the link',h4:'Upload the receipt — a manager will check the payment and confirm your place',
      soon:'Categories, age groups, dates and fees will be published on this page soon. Questions — on WhatsApp.',wa:'Message us on WhatsApp',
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
