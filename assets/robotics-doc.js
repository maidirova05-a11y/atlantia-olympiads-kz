// Страница «Положение о республиканском отборе: робототехника» (/robotics-polozhenie): текст документа только на русском,
// переключатель языка меняет меню и подсказку. Ключ хранилища языка общий с основным сайтом.
(function(){
  const UI={
    ru:{back:'На главную',print:'Распечатать',title:'Положение: робототехника',note:'',reg:'Подать анкету команды →',robo:'Робототехника на сайте',offer:'Публичная оферта',
      n_subj:'Предметы',n_robo:'Робототехника',n_doc:'Положение',n_res:'Результаты',n_stages:'Этапы',n_format:'Формат',n_prizes:'Призы',n_faq:'Вопросы'},
    kk:{back:'Басты бетке',print:'Басып шығару',title:'Ереже: робототехника',note:'Ереже қазір тек орыс тілінде жарияланған. Сұрақтар болса, WhatsApp арқылы жазыңыз.',reg:'Команда сауалнамасын беру →',robo:'Сайттағы робототехника',offer:'Жария оферта',
      n_subj:'Пәндер',n_robo:'Робототехника',n_doc:'Ереже',n_res:'Нәтижелер',n_stages:'Кезеңдер',n_format:'Формат',n_prizes:'Жүлделер',n_faq:'Сұрақтар'},
    en:{back:'Back to home',print:'Print',title:'Regulations: robotics',note:'The regulations are currently published in Russian only. If you have questions, message us on WhatsApp.',reg:'Submit the team form →',robo:'Robotics on this site',offer:'Public offer',
      n_subj:'Subjects',n_robo:'Robotics',n_doc:'Regulations',n_res:'Results',n_stages:'Stages',n_format:'Format',n_prizes:'Prizes',n_faq:'FAQ'}
  };
  const root=document.documentElement,key=root.dataset.store;
  function set(l){
    if(!UI[l])l='ru';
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
