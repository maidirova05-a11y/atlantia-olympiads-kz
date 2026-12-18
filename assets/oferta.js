// Public offer pages (/oferta — subjects, /robotics-oferta — robotics): language switch shared with the main site (same storage key)
(function(){
  const UI={"kk": {"back": "Басты бетке", "print": "Басып шығару", "title": "Қоғамдық ұсыныс"}, "ru": {"back": "На главную", "print": "Распечатать", "title": "Публичная оферта"}, "en": {"back": "Back to home", "print": "Print", "title": "Public Offer"}};
  const NAV={"ru":{"n_subj":"Олимпиады", "n_offer": "Оферта","n_robo":"Робототехника","n_doc":"Положение","n_res":"Результаты","n_stages":"Этапы","n_format":"Формат","n_prizes":"Призы","n_faq":"Вопросы"},"kk":{"n_subj":"Олимпиадалар", "n_offer": "Оферта","n_robo":"Робототехника","n_doc":"Ереже","n_res":"Нәтижелер","n_stages":"Кезеңдер","n_format":"Формат","n_prizes":"Жүлделер","n_faq":"Сұрақтар"},"en":{"n_subj":"Olympiads", "n_offer": "Public offer","n_robo":"Robotics","n_doc":"Regulations","n_res":"Results","n_stages":"Stages","n_format":"Format","n_prizes":"Prizes","n_faq":"FAQ"}};
  for(const k in NAV)Object.assign(UI[k],NAV[k]);
  const root=document.documentElement,key=root.dataset.store;
  function set(l){
    if(!UI[l])l='ru';
    // The offers are published in Russian and Kazakh only: in English a short note is shown above the Russian text.
    const docLang=l==='en'?'ru':l;
    document.querySelectorAll('[data-doc]').forEach(a=>a.hidden=!(a.dataset.doc===docLang||a.dataset.doc===l));
    // exactly one <h1> on the page: the visible article's title; the hidden ones use <h2> styled the same
    document.querySelectorAll('[data-doc] .doc-title').forEach(t=>{
      const tag=t.closest('[data-doc]').dataset.doc===docLang?'H1':'H2';
      if(t.tagName===tag)return;
      const n=document.createElement(tag);n.className=t.className;n.textContent=t.textContent;t.replaceWith(n);
    });
    document.querySelectorAll('[data-ui]').forEach(e=>e.textContent=UI[l][e.dataset.ui]);
    document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.lang===l));
    root.lang=l;document.title=(root.dataset['t'+l[0].toUpperCase()+l.slice(1)]||UI[l].title)+' — '+document.title.split(' — ').slice(-1)[0];
    try{localStorage.setItem(key,l)}catch(e){}
  }
  document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>set(b.dataset.lang)));
  document.getElementById('printBtn').addEventListener('click',()=>print());
  let l=new URLSearchParams(location.search).get('lang');
  if(!l){try{l=localStorage.getItem(key)}catch(e){}}
  set(l||'ru');
})();
