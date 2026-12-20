// Practice problems page (/probnye-zadaniya): PDFs by subject; the files themselves are in Russian
(function(){
  const UI={
    ru:{back:'На главную',title:'Пробные задания',sub:'Примеры заданий республиканского этапа по предметам — для подготовки к олимпиаде. Откройте файл в браузере или скачайте PDF.',note:'',
      s_math:'Математика',s_informatics:'Информатика',s_physics:'Физика',s_chemistry:'Химия',s_biology:'Биология',
      g15:'3–12 классы · K1–K5',g35:'7–12 классы · K3–K5',view:'Смотреть',dl:'Скачать',more:'Ещё материалы для подготовки —',drive:'на Google Диске'},
    kk:{back:'Басты бетке',title:'Сынақ тапсырмалар',sub:'Республикалық кезеңнің пәндер бойынша тапсырма үлгілері — олимпиадаға дайындалуға арналған. Файлды браузерде ашыңыз немесе PDF жүктеп алыңыз.',note:'Тапсырмалар орыс тілінде.',
      s_math:'Математика',s_informatics:'Информатика',s_physics:'Физика',s_chemistry:'Химия',s_biology:'Биология',
      g15:'3–12 сыныптар · K1–K5',g35:'7–12 сыныптар · K3–K5',view:'Қарау',dl:'Жүктеу',more:'Дайындыққа арналған басқа материалдар —',drive:'Google Дискте'},
    en:{back:'Back to home',title:'Practice problems',sub:'Sample problems from the national round, by subject, to help you prepare. Open a file in the browser or download the PDF.',note:'The problems are in Russian.',
      s_math:'Mathematics',s_informatics:'Computer science',s_physics:'Physics',s_chemistry:'Chemistry',s_biology:'Biology',
      g15:'Grades 3–12 · K1–K5',g35:'Grades 7–12 · K3–K5',view:'View',dl:'Download',more:'More preparation materials are',drive:'on Google Drive'}
  };
  const NAV={"ru":{"n_subj":"Олимпиады","n_offer":"Оферта","n_robo":"Робототехника","n_doc":"Положение","n_tasks":"Пробные задания","n_res":"Результаты"},"kk":{"n_subj":"Олимпиадалар","n_offer":"Оферта","n_robo":"Робототехника","n_doc":"Ереже","n_tasks":"Сынақ тапсырмалар","n_res":"Нәтижелер"},"en":{"n_subj":"Olympiads","n_offer":"Public offer","n_robo":"Robotics","n_doc":"Regulations","n_tasks":"Practice problems","n_res":"Results"}};
  for(const k in NAV)Object.assign(UI[k],NAV[k]);
  const TITLE={ru:'Пробные задания 2026–2027',kk:'Сынақ тапсырмалар 2026–2027',en:'Practice problems 2026–2027'};
  const root=document.documentElement,key=root.dataset.store;
  function set(l){
    if(!UI[l])l='ru';
    document.querySelectorAll('[data-ui]').forEach(e=>{const v=UI[l][e.dataset.ui];if(v===undefined)return;e.textContent=v;if(e.dataset.ui==='note')e.hidden=!v});
    document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.lang===l));
    root.lang=l;document.title=TITLE[l]+' — '+document.title.split(' — ').slice(1).join(' — ');
    try{localStorage.setItem(key,l)}catch(e){}
  }
  document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>set(b.dataset.lang)));
  let l=new URLSearchParams(location.search).get('lang');
  if(!l){try{l=localStorage.getItem(key)}catch(e){}}
  set(l||'ru');
})();
