// Страница «Положение о республиканском отборе: робототехника» (/robotics-polozhenie): текст на казахском (KZ) и русском (RU);
// в EN показывается русский текст с пояснением. Переключатель языка меняет текст, меню и подсказку. Ключ хранилища языка общий с основным сайтом.
(function(){
  const UI={
    ru:{back:'На главную',print:'Распечатать',title:'Положение: робототехника',note:'',reg:'Подать анкету команды →',robo:'Робототехника на сайте',offer:'Публичная оферта',dl_ru:'Смотреть «Положение» · русский',dl_kk:'Смотреть «Положение» · казахский',
      n_subj:'Олимпиады',n_offer:'Оферта',n_robo:'Робототехника',n_doc:'Положение',n_res:'Результаты',n_stages:'Этапы',n_format:'Формат',n_prizes:'Призы',n_faq:'Вопросы'},
    kk:{back:'Басты бетке',print:'Басып шығару',title:'Ереже: робототехника',note:'',reg:'Команда сауалнамасын беру →',robo:'Сайттағы робототехника',offer:'Жария оферта',dl_ru:'«Ережені» қарау · орысша',dl_kk:'«Ережені» қарау · қазақша',
      n_subj:'Олимпиадалар',n_offer:'Оферта',n_robo:'Робототехника',n_doc:'Ереже',n_res:'Нәтижелер',n_stages:'Кезеңдер',n_format:'Формат',n_prizes:'Жүлделер',n_faq:'Сұрақтар'},
    en:{back:'Back to home',print:'Print',title:'Regulations: robotics',note:'The regulations are published in Kazakh and Russian. The Russian text is shown below; switch to KZ for the Kazakh text. If you have questions, message us on WhatsApp.',reg:'Submit the team form →',robo:'Robotics on this site',offer:'Public offer',dl_ru:'View the regulations · Russian',dl_kk:'View the regulations · Kazakh',
      n_subj:'Olympiads',n_offer:'Public offer',n_robo:'Robotics',n_doc:'Regulations',n_res:'Results',n_stages:'Stages',n_format:'Format',n_prizes:'Prizes',n_faq:'FAQ'}
  };
  const root=document.documentElement,key=root.dataset.store;
  function set(l){
    if(!UI[l])l='ru';
    const docLang=l==='kk'?'kk':'ru';
    document.querySelectorAll('[data-doc]').forEach(a=>a.hidden=a.dataset.doc!==docLang);
    // exactly one <h1>: the visible article's title
    document.querySelectorAll('[data-doc] .doc-title').forEach(t=>{
      const tag=t.closest('[data-doc]').dataset.doc===docLang?'H1':'H2';
      if(t.tagName===tag)return;
      const n=document.createElement(tag);n.className=t.className;n.textContent=t.textContent;t.replaceWith(n);
    });
    document.querySelectorAll('[data-ui]').forEach(e=>{const v=UI[l][e.dataset.ui];if(e.dataset.ui==='note'){e.textContent=v;e.hidden=!v}else if(v)e.textContent=v});
    document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.lang===l));
    root.lang=l;document.title=UI[l].title+' — Atlantia Science & STEM Olympiads';
    try{localStorage.setItem(key,l)}catch(e){}
  }
  document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>set(b.dataset.lang)));
  const pb=document.getElementById('printBtn');if(pb)pb.addEventListener('click',()=>print());
  let l=new URLSearchParams(location.search).get('lang');
  if(!l){try{l=localStorage.getItem(key)}catch(e){}}
  set(l||'ru');
})();
