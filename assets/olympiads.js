// Страница «Олимпиады» (/olympiads): переключатель языка (KZ/RU/EN, общий ключ с сайтом), меню, плавное появление блоков.
// Русский текст берётся из HTML; здесь — казахский и английский: ключ → [kk, en].
(function(){
  const T={
    "title":["3–11 сыныптарға арналған Atlantia олимпиадалары 2026–2027","Atlantia olympiads 2026–2027 in 5 subjects for grades 3–11"],
    "nav.robo":["Робототехника","Robotics"],"nav.subj":["Олимпиадалар","Olympiads"],"nav.doc":["Ереже","Regulations"],"nav.offer":["Оферта","Public offer"],
    "nav.res":["Нәтижелер","Results"],"nav.faq":["Сұрақтар","FAQ"],"nav.reg":["Тіркелу","Register"],
    "h.eye":["Atlantia Science & STEM Olympiads · 2026–2027","Atlantia Science & STEM Olympiads · 2026–2027"],
    "h.h":["<em>Atlantia</em> олимпиадалары","<em>Atlantia</em> olympiads"],
    "h.p":["Қазақстандағы 3–11(12) сынып оқушыларына арналған халықаралық пәндік олимпиадалар. Республикалық кезең — ел қалаларында күндізгі форматта, үздіктер Түркиядағы немесе Испаниядағы әлемдік финалға шығады.","International subject olympiads for students in grades 3–11(12) in Kazakhstan. The national round is held in person in cities across the country; the best go on to the World Final in Türkiye or Spain."],
    "cta.final":["Әлемдік финалға тіркелу","Register for the World Final"],"cta.doc":["Олимпиадалар туралы ереже","Olympiad regulations"],
    "st.1":["пән","subjects"],"st.2":["сынып, бес санат","grades, five categories"],"st.3":["қатысушы ел","participating countries"],"st.4":["финалға өту шегі","qualifying score for the final"],
    "s.eye":["Пәндер","Subjects"],"s.h":["Бес ғылым — <em>өзіңдікін таңда</em>","Five sciences — <em>choose yours</em>"],
    "s.p":["Бір немесе бірнеше пәнді тапсыруға болады, бірақ бір күнде екіден артық емес. Әр пән бөлек төленеді, ал әр түрлі пәндер бойынша жүлделі орындар бірнеше марапат береді.","You can take one or several subjects, but no more than two on the same day. Each subject is paid separately, and prize places in different subjects bring several awards."],
    "m.n":["Математика","Mathematics"],"p.n":["Физика","Physics"],"i.n":["Информатика","Computer Science"],"c.n":["Химия","Chemistry"],"b.n":["Биология","Biology"],
    "m.d":["Логика, алгебра, геометрия және стандартты емес есептер","Logic, algebra, geometry and non-standard problems"],
    "p.d":["Табиғат заңдары, эксперимент және дәл есептеу","Laws of nature, experiment and precise calculation"],
    "i.d":["Алгоритмдер, логика және есептеуіш ойлау","Algorithms, logic and computational thinking"],
    "c.d":["Заттар, реакциялар және олардың заңдылықтары","Substances, reactions and their patterns"],
    "b.d":["Тірі жүйелер — жасушадан экожүйеге дейін","Living systems — from the cell to the ecosystem"],
    "m.t1":["Логика","Logic"],"m.t2":["Алгебра","Algebra"],"m.t3":["Геометрия","Geometry"],
    "p.t1":["Механика","Mechanics"],"p.t2":["Эксперимент","Experiment"],"p.t3":["Есептеу","Calculation"],
    "i.t1":["Алгоритмдер","Algorithms"],"i.t2":["Логика","Logic"],"i.t3":["Модельдер","Models"],
    "c.t1":["Заттар","Substances"],"c.t2":["Реакциялар","Reactions"],"c.t3":["Есептеулер","Calculations"],
    "b.t1":["Жасуша","Cell"],"b.t2":["Ағза","Organism"],"b.t3":["Экожүйе","Ecosystem"],
    "sr.eye":["Әлемдік финал","World Final"],"sr.h":["Әлемдік финалға дайынсыз ба?","Ready for the World Final?"],
    "sr.p":["Түркия мен Испаниядағы финал бағдарламасы және финалистерді тіркеу","The final programme in Türkiye and Spain and finalist registration"],
    "pa.eye":["Қатысушының жолы","Your path"],"pa.h":["Туған қаладан — <em>әлемдік финалға</em>","From your home city — <em>to the World Final</em>"],
    "pa1.h":["Республикалық кезең","National round"],
    "pa1.p":["Қазақстан қалаларында күндізгі форматта, 2026 жылғы қазан — 2027 жылғы наурыз. Мектеп базасында тек сол мектептің оқушылары үшін өткізуге болады.","In person in cities across Kazakhstan, October 2026 — March 2027. It can also be held at a school — for its own students only."],
    "pa1.t":["2026 жылғы 12 желтоқсан · 2027 жылғы 20 ақпан — Астана","12 December 2026 · 20 February 2027 — Astana"],
    "pa2.h":["Өту шегі","Qualifying score"],
    "pa2.p":["Дұрыс жауаптардың 50% және одан көбі әлемдік финалға жол ашады. Ұпайлар 15 жұмыс күні ішінде жарияланады.","50% or more correct answers open the way to the World Final. Scores are published within 15 working days."],
    "pa2.t":["Нәтижелерді көру →","See the results →"],
    "pa3.h":["Әлемдік финал","World Final"],
    "pa3.p":["Финалистер елді өздері таңдайды. Қазақстандық қатысушылардың сапарын AZ GROUP LLC ұйымдастырады.","Finalists choose the country themselves. AZ GROUP LLC organises the trip for participants from Kazakhstan."],
    "pa3.t":["Түркия немесе Испания","Türkiye or Spain"],
    "tr":["Түркия","Türkiye"],"es":["Испания","Spain"],"jan":["Анталья · 2027 жылғы 16–20 қаңтар","Antalya · 16–20 January 2027"],"may":["Барселона · 2027 жылғы 26–30 мамыр","Barcelona · 26–30 May 2027"],
    "pa.note":["Финалға тек AZ GROUP LLC арқылы қатысуға болады; шығындарды қатысушылар ұйымдастырушылардың бағдарламасы бойынша өздері көтереді.","Participation in the final is only through AZ GROUP LLC; participants cover the costs themselves under the organisers' programme."],
    "f.eye":["Формат","Format"],"f.h":["Олимпиада <em>қалай өтеді</em>","How the <em>olympiad works</em>"],
    "f1":["4–5 жауап нұсқасы бар тапсырма","problems with 4–5 answer options"],"f2":["минут орындауға","minutes to complete"],"f3":["тіл: қазақ, орыс, ағылшын","languages: Kazakh, Russian, English"],
    "f4":["санат: 3–4, 5–6, 7–8, 9–10, 11(12) сынып","categories: grades 3–4, 5–6, 7–8, 9–10, 11(12)"],
    "pr.eye":["Марапаттар","Awards"],
    "pr.p":["Барлық қатысушылар электрондық сертификат алады, жеңімпаздар мен жүлдегерлер — I–III дәрежелі дипломдар мен жүлделер. Салтанатты марапаттау — 2027 жылғы сәуірде Астанада.","All participants receive an electronic certificate; winners and prize-winners receive 1st–3rd degree diplomas and prizes. The award ceremony is in April 2027 in Astana."],
    "p1":["Планшет","Tablet"],"p2":["Велосипед","Bicycle"],"p3":["Смарт білезік","Smart band"],
    "d.eye":["Олимпиадалар құжаттары","Olympiad documents"],"d.h":["Бәрі ресми — <em>бір жерде</em>","Everything official — <em>in one place</em>"],
    "d1.t":["Олимпиадалар туралы ереже","Olympiad regulations"],"d1.s":["Кезеңдер, санаттар, ережелер · 2026–2027","Stages, categories, rules · 2026–2027"],
    "d2.t":["Жария оферта","Public offer"],"d2.s":["Қатысу және төлем шарттары","Terms of participation and payment"],
    "d3.t":["Сынақ тапсырмалар","Practice problems"],"d3.s":["Бес пән бойынша PDF · қарау және жүктеу","PDFs in five subjects · view and download"],
    "d4.t":["Нәтижелер","Results"],"d4.s":["Қатысушылардың ұпайлары мен сертификаттары","Participants' scores and certificates"],
    "fin.h":["<em>Әлемдік финалға</em> жолың осы жерден басталады","Your path to the <em>World Final</em> starts here"],
    "fin.p":["Түркия мен Испаниядағы финал бағдарламасын қарап, тіркеліңіз.","See the final programme in Türkiye and Spain and register."],
    "foot.rep":["Қазақстан Республикасындағы ресми өкіл","Official representative in the Republic of Kazakhstan"],
    "foot.home":["Басты бет","Home"],"foot.privacy":["Құпиялылық саясаты","Privacy policy"],"foot.photo":["Фото: Unsplash","Photos: Unsplash"],
    "a1":["Қалағаныңызша — әр пән бөлек төленеді, бірақ ашық тіркеу аясында бір күнде екі пәннен артық емес.", "As many as you like — each subject is paid separately, but no more than two subjects per day while registration is open."],
    "a10":["Республикалық кезеңде дұрыс жауаптардың кемінде 50%-ын жинау керек. Финалистер елді өздері таңдайды: Түркия (Анталья, 2027 жылғы 16–20 қаңтар) немесе Испания (Барселона, 2027 жылғы 26–30 мамыр). Сапарды AZ GROUP LLC ұйымдастырады, шығындарды қатысушылар өздері төлейді.", "Score at least 50% correct answers in the national round. Finalists choose the country: Turkey (Antalya, 16–20 January 2027) or Spain (Barcelona, 26–30 May 2027). AZ GROUP LLC organises the trip; participants cover the costs themselves."],
    "a11":["Барлық қатысушылар — электрондық сертификат, жеңімпаздар мен жүлдегерлер — I–III дәрежелі дипломдар мен жүлделер: планшет, велосипед, смарт білезік. Салтанатты марапаттау — 2027 жылғы сәуірде Астанада.", "Every participant gets an e-certificate; winners and prize-winners get 1st–3rd degree diplomas and prizes: a tablet, a bicycle, a smart band. The award ceremony is in Astana in April 2027."],
    "a13":["Математика, информатика, физика, химия және биология бойынша сынақ тапсырмалар <a href=\"/probnye-zadaniya\">«Сынақ тапсырмалар»</a> бетінде жарияланған — ол «Құжаттар» бөліміндегі карточкадан да ашылады; қосымша материалдар — <a href=\"https://drive.google.com/drive/folders/1HeBTmT1YEz-f6-stcsBzlkuOF1CLq4Mk?usp=sharing\" target=\"_blank\" rel=\"noopener noreferrer\">Google Дискте</a>. Олимпиада форматы: 4–5 жауап нұсқасы бар 20 тапсырма, 60 минут; тапсырмалар ресми халықаралық олимпиадалардың бағдарламаларына сәйкес келеді.", "Practice problems in mathematics, computer science, physics, chemistry and biology are on the <a href=\"/probnye-zadaniya\">“Practice problems”</a> page, which also opens from the card in the “Documents” section; more materials are on <a href=\"https://drive.google.com/drive/folders/1HeBTmT1YEz-f6-stcsBzlkuOF1CLq4Mk?usp=sharing\" target=\"_blank\" rel=\"noopener noreferrer\">Google Drive</a>. Format: 20 multiple-choice questions with 4–5 options, 60 minutes; the problems follow the syllabi of the official international olympiads."],
    "a14":["Ұпайлар олимпиададан кейін 15 жұмыс күні ішінде atlantia-olympiads.kz сайтында жарияланады, жалпы нәтижелер — 2027 жылғы сәуірде. Барлық қатысушылар электрондық сертификат алады, жеңімпаздар мен жүлдегерлер — I–III дәрежелі дипломдар мен жүлделер. Салтанатты марапаттау — 2027 жылғы сәуірде Астанада; жүлделерді бір ай ішінде алу керек.", "Scores are published on atlantia-olympiads.kz within 15 working days of the olympiad, and the overall results in April 2027. Every participant receives an e-certificate; winners and prize-winners receive 1st–3rd degree diplomas and prizes. The award ceremony is in Astana in April 2027; prizes must be collected within a month."],
    "a15":["Жоқ, республикалық кезең тек күндізгі форматта өтеді — Қазақстан қалаларында немесе мектеп базасында сол мектептің оқушылары үшін, бір күнде екі ағымда.", "No, the national round is held in person only — in cities across Kazakhstan or at a school for its own students, in two sessions on the same day."],
    "a2":["Иә. Ең жоғары ұпай есептеледі; бір пән бойынша тек бір жүлделі орын алуға болады.", "Yes. Your highest score counts; you can win only one prize place per subject."],
    "a3":["Иә — егер әр түрлі пәндер бойынша жүлделі орын алсаңыз.", "Yes — if you win prize places in different subjects."],
    "a4":["Қатысушының таңдауы бойынша: қазақ, орыс немесе ағылшын тілінде.", "Participant’s choice: Kazakh, Russian or English."],
    "a5":["Жоқ. Нәтижелердің толық талдауы берілмейді, апелляция қарастырылмаған.", "No. Detailed breakdowns are not provided and there is no appeal procedure."],
    "a7":["Қазақстандағы мемлекеттік және жеке мектептердің 3–11(12) сынып оқушылары. Қатысушылар бес санатқа бөлінеді: 3–4, 5–6, 7–8, 9–10 және 11(12) сыныптар.", "Students in grades 3–11(12) of public and private schools in Kazakhstan. Participants compete in five categories: grades 3–4, 5–6, 7–8, 9–10 and 11(12)."],
    "a9":["2026 жылғы қазаннан 2027 жылғы наурызға дейін Қазақстан қалаларында күндізгі форматта. Олимпиада мектеп базасында да — тек сол мектептің оқушылары үшін — өтуі мүмкін. Нақты мекенжай қатысушының e-mail-іне келеді.", "In person in cities across Kazakhstan from October 2026 to March 2027. A school may also host it for its own students only. The exact address is emailed to each participant."],
    "faq.eye":["Сұрақтар", "FAQ"],
    "faq.h":["Жиі қойылатын <em>сұрақтар</em>", "Frequently asked <em>questions</em>"],
    "g1112":["11(12) сынып", "Grade 11(12)"],
    "g34":["3–4 сынып", "Grades 3–4"],
    "g56":["5–6 сынып", "Grades 5–6"],
    "g78":["7–8 сынып", "Grades 7–8"],
    "g910":["9–10 сынып", "Grades 9–10"],
    "inf.1":["Басталуына 30 минут қалғанда келіңіз", "Arrive 30 minutes before the start"],
    "inf.2":["30 минутқа дейін кешіксеңіз — тек қалған уақытқа жіберіледі", "Up to 30 minutes late — admitted for the remaining time only"],
    "inf.3":["Жауаптар бланкіде анық әрі толық боялады", "Answers are shaded clearly and fully on the answer sheet"],
    "inf.h":["Маңызды", "Important"],
    "no.1":["Жоба қағаздар, кітаптар мен оқулықтар", "Scratch paper, books and textbooks"],
    "no.2":["Телефондар, планшеттер, калькуляторлар және кез келген гаджеттер", "Phones, tablets, calculators and any gadgets"],
    "no.3":["Тапсырмаларды көшіру және суретке түсіру — дисквалификация", "Copying or photographing problems — disqualification"],
    "no.h":["Тыйым салынады", "Not allowed"],
    "o1.p":["Өкілдігі Барселонада (Испания) орналасқан халықаралық компания.", "An international company with a representative office in Barcelona, Spain."],
    "o1.r":["Ұйымдастырушы", "Organiser"],
    "o2.p":["Қазақстандағы олимпиадалардың үйлестірушісі: республикалық кезеңге жалпы басшылық және әлемдік финалға сапарды ұйымдастыру.", "Coordinator of the olympiads in Kazakhstan: overall management of the national round and organisation of the trip to the World Final."],
    "o2.r":["ҚР-дағы ресми өкіл", "Official representative in Kazakhstan"],
    "o3.p":["Дарынды балалар мен талантты жастарды анықтау және қолдау орталығы.", "Centre for identifying and supporting gifted children and talented youth."],
    "o3.r":["Серіктес ұйымдастырушы", "Co-organiser"],
    "ok.1":["Қара немесе көк түсті шарикті қалам", "A black or blue ballpoint pen"],
    "ok.2":["Мөлдір бөтелкедегі су", "Water in a clear bottle"],
    "ok.h":["Алуға болады", "You may bring"],
    "org.eye":["Ұйымдастырушылар", "Organisers"],
    "org.h":["Олимпиадаларды <em>кім өткізеді</em>", "Who <em>runs the olympiads</em>"],
    "pn1":["Жүлделі орынға қажетті ең төменгі ұпай — әр пән бойынша өз санатыңызда. Жүлделі орындар саны қатысушылар санына байланысты.", "The minimum score for a prize applies per subject within your category. The number of prize places depends on the number of participants."],
    "pn2":["Ұпайлар тең болса, бір сынып төмен оқитын қатысушыға басымдық беріледі.", "In case of a tie, priority goes to the participant in the lower grade."],
    "pn3":["Жүлделер ақшаға айырбасталмайды және бір ай ішінде алынуы тиіс.", "Prizes cannot be exchanged for cash and must be collected within one month."],
    "q1":["Қанша пән тапсыруға болады?", "How many subjects can I take?"],
    "q10":["Әлемдік финалға қалай өтуге болады?", "How do I qualify for the World Final?"],
    "q11":["Қатысушылар мен жеңімпаздар не алады?", "What do participants and winners receive?"],
    "q13":["Олимпиадаға қалай дайындалуға болады және сынақ тапсырмаларды қайдан алуға болады?", "How do I prepare for the olympiad and where can I find practice tasks?"],
    "q14":["Нәтижелер қашан жарияланады және сертификат немесе дипломды қалай алуға болады?", "When are the results published and how do I get my certificate or diploma?"],
    "q15":["Онлайн қатысуға бола ма?", "Can I take part online?"],
    "q2":["Сол пәнді қайта тапсыруға бола ма?", "Can I retake the same subject?"],
    "q3":["Бірнеше жүлде алуға бола ма?", "Can I win several prizes?"],
    "q4":["Олимпиада қай тілде өтеді?", "What language is the olympiad in?"],
    "q5":["Апелляция беруге бола ма?", "Can I appeal my result?"],
    "q7":["Atlantia олимпиадаларына кім қатыса алады?", "Who can take part in the Atlantia olympiads?"],
    "q9":["Республикалық кезең қайда және қашан өтеді?", "Where and when is the national round held?"],
    "th.1":["1-орын", "1st place"],
    "th.2":["2-орын", "2nd place"],
    "th.3":["3-орын", "3rd place"],
    "th.c":["Санат", "Category"],
    "thr.h":["Жүлделі орынға қажетті ең төменгі ұпай", "Minimum score for a prize place"]
  };
  const root=document.documentElement,key=root.dataset.store||'atl-lang';
  root.classList.add('js');
  const RU={};
  document.querySelectorAll('[data-i]').forEach(el=>{RU[el.dataset.i]??=el.innerHTML});
  RU.title=document.title;
  const WA={ru:'Здравствуйте! Хочу получить консультацию по олимпиаде Atlantia.',kk:'Сәлеметсіз бе! Atlantia олимпиадасы бойынша кеңес алғым келеді.',en:'Hello! I would like a consultation about the Atlantia olympiad.'};
  function set(l){
    if(!['ru','kk','en'].includes(l))l='ru';
    const i=l==='kk'?0:1;
    document.querySelectorAll('[data-i]').forEach(el=>{const k=el.dataset.i;el.innerHTML=l==='ru'?RU[k]:(T[k]?T[k][i]:RU[k])});
    document.title=l==='ru'?RU.title:T.title[i];
    root.lang=l;
    document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.lang===l));
    document.querySelectorAll('a[data-wa]').forEach(a=>{a.href='https://wa.me/77717001401?text='+encodeURIComponent(WA[l])});
    try{localStorage.setItem(key,l)}catch(e){}
  }
  document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>set(b.dataset.lang)));
  let l=new URLSearchParams(location.search).get('lang');
  if(!l){try{l=localStorage.getItem(key)}catch(e){}}
  set(l||'ru');

  const hdr=document.getElementById('hdr'),burger=document.getElementById('burger'),links=document.getElementById('links');
  const solid=()=>hdr.classList.toggle('solid',scrollY>40);
  solid();addEventListener('scroll',solid,{passive:true});
  burger.addEventListener('click',()=>{const o=links.classList.toggle('open');burger.classList.toggle('x',o);burger.setAttribute('aria-expanded',o)});
  links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');burger.classList.remove('x');burger.setAttribute('aria-expanded','false')}));

  const els=document.querySelectorAll('[data-r]');
  if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  els.forEach(e=>io.observe(e));
})();
