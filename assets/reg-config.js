// Настройки регистрации Atlantia (страница /register, логика — assets/register.js, общий с fibonacci-olympiads-kz).
// ⚠ Поля анкеты предметов — ЧЕРНОВИК: окончательный список пришлёт мс Кристи.
// Регистрация на сайте — только на республиканский этап (с 14.12.2026 международный этап убран из выбора).
// Анкета республиканского отбора по робототехнике (ROBOTICS_SELECTION) — по «Анкете заявки Atlantia» и Положению
// (страница /robotics-polozhenie): одна анкета — одна команда в одной категории.
// Как поменять: поля — массивы REPUBLIC / ROBOTICS_* ниже (key — латиницей, label — ru/kk/en;
// type: text | tel | email | date | select | checks | textarea; core: participantName | phone | email — обязательные
// поля, которые админка показывает отдельно). Оферта: offer.url (страница с текстом) и offer.id (версия, сохраняется в заявке);
// у каждого направления своя: предметы — /oferta, робототехника — /robotics-oferta; offer.more — ещё ссылки (Положение).
// Оплата: pay.url (kaspi: true — оплата AZ GROUP через Kaspi; иначе — сайт партнёра; пусто — ссылку пришлёт менеджер).
// certs: true — в анкете обязательный раздел «Сертификаты об участии в соревнованиях» (1–5 фото/сканов, JPG/PNG/PDF);
// если в анкете есть блок type:'group' с cert:true (призовые места), файл прикладывается к каждой записи блока.
// Ещё: {section} — заголовок раздела; type:'group' — повторяемый блок (fields, min/max, size(values) → [мин, макс]);
// type:'receipt' — чек об оплате прямо в анкете; type:'number'; when:{key,value} — поле видно при выбранном значении;
// maxAgeYears у даты; from/until — срок приёма анкет (время Астаны); truth — галочка «сведения достоверны»;
// crossBorder — согласие на передачу данных иностранному организатору; team — текст согласия для руководителя команды;
// steps — свои подписи шагов наверху (4 шт.); name(values) — что показывать в админке вместо ФИО участника; stages[].byTrack — своё название этапа у направления;
// stages[].url (+ note) — этап регистрируется на другом сайте: вместо анкеты пояснение и кнопка-ссылка.
// Сервер AZ Group тоже требует их для робототехники Atlantia (CERTIFICATE_FLOWS в shared/schemas.ts) — менять вместе.
// После правки: node scripts/version-assets.mjs
(function(){
  const t=(ru,kk,en)=>({ru,kk:kk||ru,en:en||ru});
  const SUBJECTS=[t('Математика','Математика','Mathematics'),t('Физика','Физика','Physics'),t('Информатика','Информатика','Computer Science'),t('Химия','Химия','Chemistry'),t('Биология','Биология','Biology')];
  const LANGS=[t('Русский','Орыс тілі','Russian'),t('Казахский','Қазақ тілі','Kazakh'),t('Английский','Ағылшын тілі','English')];

  const name={key:'participant_name',core:'participantName',type:'text',required:true,max:160,auto:'off',label:t('ФИО участника','Қатысушының аты-жөні','Participant’s full name')};
  const birth={key:'birth_date',type:'date',required:true,label:t('Дата рождения участника','Қатысушының туған күні','Participant’s date of birth')};
  // Категория вместо класса: участник выбирает свою возрастную категорию.
  const CATEGORIES_BY_GRADE=[['1','3–4'],['2','5–6'],['3','7–8'],['4','9–10'],['5','11–12']].map(([n,g])=>t('Категория '+n+' ('+g+' классы)',n+'-санат ('+g+' сыныптар)','Category '+n+' (grades '+g+')'));
  const grade={key:'category',type:'select',required:true,options:CATEGORIES_BY_GRADE,label:t('Категория','Санат','Category')};
  // Класс — только из классов выбранной категории («Категория 1 (3–4 классы)» → 3 или 4 класс); поле появляется после выбора категории.
  const classOf=v=>{const m=/\((\d+)–(\d+)/.exec(v.category||'');if(!m)return [];const out=[];for(let g=+m[1];g<=+m[2];g++)out.push(t(g+' класс',g+' сынып','Grade '+g));return out};
  const klass={key:'grade',type:'select',required:true,options:classOf,label:t('Класс','Сынып','Grade')};
  const school={key:'school',type:'text',required:true,max:200,label:t('Школа','Мектеп','School')};
  const city={key:'city',type:'text',required:true,max:80,label:t('Город','Қала','City')};
  const lang={key:'olympiad_lang',type:'select',required:true,options:LANGS,label:t('Язык выполнения заданий','Тапсырмаларды орындау тілі','Language of the tasks')};
  const subjects={key:'subjects',type:'checks',required:true,options:SUBJECTS,wide:true,label:t('Предметы','Пәндер','Subjects'),hint:t('25 000 ₸ за каждый предмет','Әр пән үшін 25 000 ₸','25,000 ₸ per subject')};
  const parent={key:'parent_name',type:'text',required:true,max:160,label:t('ФИО родителя / законного представителя','Ата-ананың / заңды өкілдің аты-жөні','Parent’s / legal guardian’s full name')};
  const phone={key:'phone',core:'phone',type:'tel',required:true,auto:'tel',placeholder:t('+7 (___) ___-__-__'),label:t('Телефон родителя (WhatsApp)','Ата-ананың телефоны (WhatsApp)','Parent’s phone (WhatsApp)')};
  const email={key:'email',core:'email',type:'email',required:true,max:200,auto:'email',label:t('E-mail для результатов и сертификата','Нәтижелер мен сертификатқа арналған e-mail','E-mail for results and the certificate')};
  const comment={key:'comment',type:'textarea',max:1000,label:t('Комментарий (необязательно)','Пікір (міндетті емес)','Comment (optional)')};

  /* ── Республиканский отбор по робототехнике ─────────────────────── */
  const REGIONS=[t('Астана'),t('Алматы'),t('Шымкент'),
    t('Абайская область','Абай облысы','Abai Region'),t('Акмолинская область','Ақмола облысы','Akmola Region'),t('Актюбинская область','Ақтөбе облысы','Aktobe Region'),
    t('Алматинская область','Алматы облысы','Almaty Region'),t('Атырауская область','Атырау облысы','Atyrau Region'),t('Восточно-Казахстанская область','Шығыс Қазақстан облысы','East Kazakhstan Region'),
    t('Жамбылская область','Жамбыл облысы','Zhambyl Region'),t('Жетысуская область','Жетісу облысы','Zhetysu Region'),t('Западно-Казахстанская область','Батыс Қазақстан облысы','West Kazakhstan Region'),
    t('Карагандинская область','Қарағанды облысы','Karaganda Region'),t('Костанайская область','Қостанай облысы','Kostanay Region'),t('Кызылординская область','Қызылорда облысы','Kyzylorda Region'),
    t('Мангистауская область','Маңғыстау облысы','Mangystau Region'),t('Павлодарская область','Павлодар облысы','Pavlodar Region'),t('Северо-Казахстанская область','Солтүстік Қазақстан облысы','North Kazakhstan Region'),
    t('Туркестанская область','Түркістан облысы','Turkistan Region'),t('Улытауская область','Ұлытау облысы','Ulytau Region')];
  const STATUS=[t('Тренер','Жаттықтырушы','Coach'),t('Наставник','Тәлімгер','Mentor'),t('Учитель','Мұғалім','Teacher'),t('Представитель организации','Ұйым өкілі','Organisation representative'),t('Другое','Басқа','Other')];
  // Категории — раздел 5 Положения. Число участников: RB14, RB16–RB19 — 3–5, остальные — 1–5 (RB15 — 1–5 по таблице 3).
  const CATEGORIES=[['RB01','1 kg LEGO Sumo'],['RB02','3 kg LEGO Sumo'],['RB03','LEGO Line Following'],['RB04','Mini Sumo'],['RB05','Line Following (Open)'],
    ['RB06','Maze Navigation'],['RB07','Mega Sumo'],['RB08','mBot Line Following'],['RB09','LEGO TennisBot'],['RB10','FootBot Lego League'],['RB11','FootBot Open League'],
    ['RB12','Remote-Controlled Mini Sumo'],['RB13','RC TennisBot Open League'],['RB14','Rescue Robots'],['RB15','Space Technologies'],['RB16','AI-Powered Green Energy Systems'],
    ['RB17','AI Smart Sorter'],['RB18','AI-Assisted Smart City Delivery'],['RB19','Jedi Mode']].map(([c,n])=>c==='RB19'?t(c+' · '+n+' (управление жестами)',c+' · '+n+' (ым-ишарамен басқару)',c+' · '+n+' (gesture control)'):t(c+' · '+n));
  const teamSize=v=>{const c=String(v.category||'').slice(0,4);return /^RB1[46-9]$/.test(c)?[3,5]:[1,5]};
  const AGE_GROUPS=[t('Детский сад — Little Researchers','Балабақша — Little Researchers','Kindergarten — Little Researchers'),
    t('1–2 классы — Young Researchers','1–2 сыныптар — Young Researchers','Grades 1–2 — Young Researchers'),
    t('3–4 классы — Young Researchers (продвинутый уровень)','3–4 сыныптар — Young Researchers (жоғары деңгей)','Grades 3–4 — Young Researchers (advanced)'),
    t('5–6 классы — Junior Researchers','5–6 сыныптар — Junior Researchers','Grades 5–6 — Junior Researchers'),
    t('7–8 классы — Active Inventors','7–8 сыныптар — Active Inventors','Grades 7–8 — Active Inventors'),
    t('9–10 классы — Innovators','9–10 сыныптар — Innovators','Grades 9–10 — Innovators'),
    t('11–12 классы — Future Architects','11–12 сыныптар — Future Architects','Grades 11–12 — Future Architects')];
  const MEMBER_GRADES=[t('Детский сад','Балабақша','Kindergarten'),...Array.from({length:12},(_,i)=>t((i+1)+' класс',(i+1)+' сынып','Grade '+(i+1)))];
  // Класс участника — в пределах возрастной группы команды (как класс по категории в анкете предметов): индексы в MEMBER_GRADES (0 — детский сад).
  const AGE_GRADES=[[0,0],[1,2],[3,4],[5,6],[7,8],[9,10],[11,12]];
  const memberGrades=v=>{const i=AGE_GROUPS.findIndex(o=>o.ru===v.age_group);return i<0?MEMBER_GRADES:MEMBER_GRADES.slice(AGE_GRADES[i][0],AGE_GRADES[i][1]+1)};
  const PLACES=[t('1 место','1-орын','1st place'),t('2 место','2-орын','2nd place'),t('3 место','3-орын','3rd place')];

  const ROBOTICS_SELECTION=[
    {section:t('1. Руководитель команды','1. Команда жетекшісі','1. Team leader'),intro:t('Анкету подаёт только руководитель команды (п. 7.1 Положения).','Сауалнаманы тек команда жетекшісі береді (Ереженің 7.1-тармағы).','Only the team leader submits the form (clause 7.1 of the Regulations).')},
    {key:'leader_name',type:'text',required:true,max:160,auto:'name',label:t('ФИО руководителя команды','Команда жетекшісінің аты-жөні','Team leader’s full name')},
    {key:'leader_status',type:'select',required:true,options:STATUS,label:t('Статус руководителя','Жетекшінің мәртебесі','Leader’s role')},
    {key:'leader_status_other',type:'text',required:true,max:120,when:{key:'leader_status',value:'Другое'},label:t('Уточните статус','Мәртебені нақтылаңыз','Please specify the role')},
    {key:'phone',core:'phone',type:'tel',required:true,auto:'tel',placeholder:t('+7 7XX XXX XX XX'),label:t('Телефон руководителя','Жетекшінің телефоны','Leader’s phone')},
    {key:'email',core:'email',type:'email',required:true,max:200,auto:'email',label:t('Электронная почта руководителя','Жетекшінің электрондық поштасы','Leader’s e-mail'),hint:t('На этот адрес придёт результат Отбора','Іріктеу нәтижесі осы мекенжайға келеді','The Selection result will be sent to this address')},
    {key:'region',type:'select',options:REGIONS,label:t('Город / регион','Қала / өңір','City / region')},
    {section:t('2. Команда и категория','2. Команда және санат','2. Team and category')},
    {key:'team',type:'text',required:true,max:120,label:t('Название команды','Команда атауы','Team name')},
    {key:'organization',type:'text',required:true,max:200,label:t('Организация (школа, клуб, центр)','Ұйым (мектеп, клуб, орталық)','Organisation (school, club, centre)')},
    {key:'category',type:'select',required:true,wide:true,options:CATEGORIES,label:t('Категория','Санат','Category'),
      hint:t('Одна анкета — одна команда в одной категории. Для другой команды или категории подайте отдельную анкету.','Бір сауалнама — бір санаттағы бір команда. Басқа команда немесе санат үшін бөлек сауалнама беріңіз.','One form — one team in one category. For another team or category, submit a separate form.')},
    {key:'age_group',type:'select',required:true,wide:true,options:AGE_GROUPS,label:t('Возрастная группа команды','Команданың жас тобы','Team age group'),
      hint:t('Класс каждого участника выбирается в пределах этой группы.','Әр қатысушының сыныбы осы топ шегінде таңдалады.','Each participant’s grade is chosen within this group.')},
    {section:t('3. Состав команды','3. Команда құрамы','3. Team members')},
    {key:'members',type:'group',min:1,max:5,size:teamSize,label:t('Участники команды','Команда қатысушылары','Team members'),item:t('Участник','Қатысушы','Participant'),
      count:t('Количество участников'),add:t('Добавить участника','Қатысушы қосу','Add a participant'),
      hint:t('RB14, RB16–RB19 — от 3 до 5 участников; остальные категории — от 1 до 5 (по регламенту категории).','RB14, RB16–RB19 — 3-тен 5-ке дейін қатысушы; басқа санаттар — 1-ден 5-ке дейін (санат регламенті бойынша).','RB14, RB16–RB19 — 3 to 5 participants; other categories — 1 to 5 (according to the category rules).'),
      fields:[{key:'name',type:'text',required:true,max:160,auto:'off',label:t('ФИО участника','Қатысушының аты-жөні','Participant’s full name')},
        {key:'grade',type:'select',required:true,options:memberGrades,label:t('Класс или возрастная группа','Сынып немесе жас тобы','Grade or age group')}]},
    {section:t('4. Подтверждение призового места','4. Жүлделі орынды растау','4. Prize place confirmation'),
      intro:t('Укажите не менее одного призового места (1, 2 или 3), занятого командой или её участниками за последние 2 года, и приложите к каждому сертификат или диплом команды или тренера (п. 7.2–7.4 Положения).',
        'Команда немесе оның қатысушылары соңғы 2 жылда иеленген кемінде бір жүлделі орынды (1, 2 немесе 3) көрсетіп, әрқайсысына команданың немесе жаттықтырушының сертификатын не дипломын тіркеңіз (Ереженің 7.2–7.4-тармақтары).',
        'List at least one prize place (1st, 2nd or 3rd) won by the team or its members over the last 2 years and attach the team’s or the coach’s certificate or diploma for each (clauses 7.2–7.4 of the Regulations).')},
    {key:'prizes',type:'group',min:1,max:5,cert:true,label:t('Призовые места','Жүлделі орындар','Prize places'),item:t('Призовое место','Жүлделі орын','Prize place'),add:t('Добавить ещё призовое место','Тағы бір жүлделі орын қосу','Add another prize place'),
      certHint:t('Скан или чёткое фото: PDF, JPG или PNG. На документе должны быть видны название соревнования, ФИО участника или название команды, занятое место и дата.',
        'Скан немесе анық фото: PDF, JPG немесе PNG. Құжатта жарыстың атауы, қатысушының аты-жөні немесе команда атауы, алған орны және күні көрінуі керек.',
        'A scan or a clear photo: PDF, JPG or PNG. The competition name, the participant’s name or the team name, the place and the date must be visible.'),
      fields:[{key:'competition',type:'text',required:true,max:200,wide:true,label:t('Название соревнования','Жарыстың атауы','Competition name')},
        {key:'organizer',type:'text',max:160,label:t('Организатор соревнования','Жарысты ұйымдастырушы','Competition organiser')},
        {key:'date',type:'date',required:true,maxAgeYears:2,label:t('Дата проведения','Өткізілген күні','Date'),hint:t('Не раньше чем за 2 года до подачи анкеты','Сауалнама берілген күннен 2 жылдан ерте емес','No earlier than 2 years before the application')},
        {key:'venue',type:'text',required:true,max:160,label:t('Место проведения','Өткізілген орны','Venue'),placeholder:t('Город, страна или «онлайн»','Қала, ел немесе «онлайн»','City, country or “online”')},
        {key:'discipline',type:'text',required:true,max:160,label:t('Категория (дисциплина) соревнования','Жарыстың санаты (пәні)','Competition category (discipline)')},
        {key:'place',type:'select',required:true,options:PLACES,label:t('Занятое место','Алған орны','Place')}]},
    {section:t('5. Оплата участия в Отборе','5. Іріктеуге қатысу төлемі','5. Selection fee')},
    {key:'receipt',type:'receipt',required:true,label:t('Чек (квитанция) об оплате участия в Отборе — 15 000 ₸ с команды','Іріктеуге қатысу төлемінің түбіртегі — командадан 15 000 ₸','Payment receipt for the Selection — 15,000 ₸ per team'),
      hint:t('Оплатите участие через Kaspi (кнопка ниже), в комментарии к платежу укажите название команды. Затем прикрепите скриншот или PDF чека — он загрузится вместе с анкетой.',
        'Қатысуды Kaspi арқылы төлеңіз (төмендегі батырма), төлемге пікірде команда атауын көрсетіңіз. Содан кейін түбіртектің скриншотын немесе PDF-ін тіркеңіз — ол сауалнамамен бірге жүктеледі.',
        'Pay via Kaspi (button below) and put the team name in the payment comment. Then attach a screenshot or PDF of the receipt — it will be uploaded together with the form.')},
    {key:'payer',type:'text',required:true,max:160,label:t('ФИО или название плательщика','Төлеушінің аты-жөні немесе атауы','Payer’s name')},
  ];


  /* ── Анкета финалиста мирового финала (по «Анкете регистрации финалистов Atlantia Science Olympiads») ── */
  const latin=t('Заполняется латиницей','Латын әріптерімен толтырылады','Fill in using Latin letters');
  const YN=[t('Да','Иә','Yes'),t('Нет','Жоқ','No')];
  const ROOMS=[t('Двухместное','Екі орындық','Double'),t('Трёхместное','Үш орындық','Triple'),t('Одноместное','Бір орындық','Single')];
  const GRADES=Array.from({length:12},(_,i)=>t(String(i+1),String(i+1),String(i+1)));
  const FIN_CATEGORIES=['3–4','5–6','7–8','9–10','11–12'].map(g=>t(g+' кл',g+' сынып',g+' gr.'));
  const FINALIST=[
    {section:t('1. Участник','1. Қатысушы','1. Participant')},
    {...name,label:t('ФИО участника (латиницей, как в документе)','Қатысушының аты-жөні (латынша, құжаттағыдай)','Participant’s full name (Latin, as in the passport)'),hint:latin},
    {key:'passport',short:t('Паспорт №'),type:'text',required:true,max:30,auto:'off',label:t('Номер паспорта','Төлқұжат нөмірі','Passport number')},
    {key:'passport_exp',short:t('Паспорт до'),type:'date',label:t('Срок действия паспорта','Төлқұжаттың жарамдылық мерзімі','Passport expiry date')},
    {key:'iin',short:t('ИИН'),type:'text',required:true,max:12,digits:12,auto:'off',label:t('ИИН участника (12 цифр)','Қатысушының ЖСН (12 сан)','Participant’s IIN (12 digits)')},
    {key:'gender',short:t('Пол'),type:'select',required:true,options:[t('Мужской','Ер','Male'),t('Женский','Әйел','Female')],label:t('Пол','Жынысы','Gender')},
    {...birth,label:t('Дата рождения','Туған күні','Date of birth')},
    {key:'citizenship',short:t('Гражданство'),type:'text',required:true,max:80,label:t('Гражданство','Азаматтығы','Citizenship')},
    {key:'country',short:t('Страна'),type:'text',required:true,max:80,label:t('Страна','Ел','Country')},
    {...city,short:t('Город')},
    {...school,short:t('Школа')},
    {key:'grade',short:t('Класс'),type:'select',required:true,options:GRADES,label:t('Класс','Сынып','Grade')},
    {section:t('2. Законный представитель','2. Заңды өкіл','2. Legal representative'),intro:latin},
    {key:'parent_name',short:t('Законный представитель'),type:'text',required:true,max:160,auto:'off',label:t('ФИО законного представителя (латиницей, как в документе)','Заңды өкілдің аты-жөні (латынша, құжаттағыдай)','Legal representative’s full name (Latin, as in the passport)')},
    {...phone,label:t('Телефон законного представителя','Заңды өкілдің телефоны','Legal representative’s phone'),placeholder:t('+7 XXX XXX XX XX')},
    {...email,label:t('Email законного представителя','Заңды өкілдің email-ы','Legal representative’s e-mail')},
    {section:t('3. Олимпиада','3. Олимпиада','3. Olympiad')},
    {key:'subject',short:t('Предмет'),type:'select',required:true,options:SUBJECTS,label:t('Предмет сдачи','Тапсыратын пән','Subject')},
    {key:'olympiad_lang',short:t('Язык'),type:'select',required:true,options:[t('Английский','Ағылшын тілі','English'),t('Казахский','Қазақ тілі','Kazakh'),t('Русский','Орыс тілі','Russian')],label:t('Язык сдачи Олимпиады','Олимпиада тапсыру тілі','Language of the Olympiad')},
    {key:'category',short:t('Категория'),type:'select',required:true,options:FIN_CATEGORIES,label:t('Категория','Санат','Category')},
    {section:t('4. Сопровождающие и виза','4. Ілесіп жүретіндер және виза','4. Escorts and visa')},
    {key:'escorts',short:t('Сопровождающие'),type:'select',required:true,options:YN,wide:true,label:t('Поедут ли с участником свои сопровождающие (например, родитель или учитель)?','Қатысушымен бірге өз ілесіп жүретіндері (мысалы, ата-ана немесе мұғалім) барады ма?','Will escorts (e.g. a parent or teacher) travel with the participant?')},
    {key:'escorts_list',type:'group',min:1,max:30,when:{key:'escorts',value:'Да'},label:t('Сопровождающие','Ілесіп жүретіндер','Escorts'),item:t('Сопровождающий','Ілесіп жүретін адам','Escort'),
      count:t('Количество сопровождающих','Ілесіп жүретіндер саны','Number of escorts'),add:t('Добавить сопровождающего','Ілесіп жүретін адамды қосу','Add an escort'),
      hint:t('ФИО и номер паспорта — латиницей, как в паспорте','Аты-жөні мен төлқұжат нөмірі — латынша, төлқұжаттағыдай','Name and passport number — Latin letters, as in the passport'),
      fields:[{key:'name',short:t('ФИО'),type:'text',required:true,max:160,auto:'off',label:t('ФИО сопровождающего (латиницей, как в паспорте)','Ілесіп жүретін адамның аты-жөні (латынша, төлқұжаттағыдай)','Escort’s full name (Latin, as in the passport)')},
        {key:'role',short:t('Кто'),type:'select',required:true,options:[t('Родитель','Ата-ана','Parent'),t('Брат / сестра','Аға-іні / апа-сіңлі','Sibling'),t('Учитель','Мұғалім','Teacher'),t('Тренер','Жаттықтырушы','Coach'),t('Другое','Басқа','Other')],label:t('Кем приходится участнику','Қатысушыға кім болып келеді','Relation to the participant')},
        {key:'passport',short:t('Паспорт №'),type:'text',required:true,max:30,auto:'off',label:t('Номер паспорта сопровождающего','Ілесіп жүретін адамның төлқұжат нөмірі','Escort’s passport number')},
        {key:'passport_exp',short:t('до'),type:'date',required:true,label:t('Срок действия паспорта','Төлқұжаттың жарамдылық мерзімі','Passport expiry date')},
        {key:'iin',short:t('ИИН'),type:'text',required:true,max:12,digits:12,auto:'off',label:t('ИИН сопровождающего (12 цифр)','Ілесіп жүретін адамның ЖСН (12 сан)','Escort’s IIN (12 digits)')},
        {key:'room',short:t('Размещение'),type:'select',required:true,options:ROOMS,label:t('Тип размещения сопровождающего','Ілесіп жүретін адамның орналасу түрі','Escort’s room type')}]},
    {key:'visa',short:t('Виза'),type:'select',required:true,options:YN,label:t('Нужна ли вам виза?','Сізге виза қажет пе?','Do you need a visa?')},
    {section:t('5. Проживание','5. Тұру','5. Accommodation')},
    {key:'room',short:t('Размещение участника'),type:'select',required:true,options:ROOMS,label:t('Тип размещения УЧАСТНИКА','ҚАТЫСУШЫНЫҢ орналасу түрі','Participant’s room type')},
    {section:t('6. Оплата','6. Төлем','6. Payment'),intro:t('Итого к оплате 750 евро или 390 000 тенге за одного участника. Оплата — через Kaspi, кнопка оплаты появится сразу после отправки анкеты.','Бір қатысушы үшін барлығы 750 еуро немесе 390 000 теңге төленеді. Төлем — Kaspi арқылы, төлем батырмасы сауалнама жіберілген соң көрсетіледі.','The total is 750 euro or 390,000 tenge per participant. Payment is via Kaspi; the payment button appears right after you submit the form.')},
  ];

  const REPUBLIC=[name,birth,grade,klass,school,city,lang,subjects,parent,phone,email,comment];

  const KASPI={url:'https://kaspi.kz/pay/CoursesUniversal?subservice_id=22083&region_id=19&started_from=share',kaspi:true};

  window.REG_CONFIG={
    site:'atlantia',
    siteName:'Atlantia Science & STEM Olympiads',
    api:'https://www.azgroup.kz/api/olympiad',
    wa:'https://wa.me/77717001401',
    ym:113420525,
    tracks:[
      {id:'subjects',name:t('Предметы','Пәндер','Subjects'),desc:t('Математика, физика, информатика, химия, биология','Математика, физика, информатика, химия, биология','Mathematics, physics, computer science, chemistry, biology')},
      {id:'robotics',name:t('Робототехника','Робототехника','Robotics'),desc:t('Отдельное направление со своей регистрацией','Жеке тіркеуі бар бөлек бағыт','A separate track with its own registration')},
      {id:'finalists',name:t('Финалисты','Финалистер','Finalists'),desc:t('Анкета финалиста мирового финала','Әлемдік финал финалисінің сауалнамасы','World final finalist form')},
    ],
    stages:[
      {id:'republic',name:t('Республиканский этап','Республикалық кезең','National round'),desc:t('Очно в городах Казахстана. Оплата — AZ GROUP через Kaspi','Қазақстан қалаларында күндізгі. Төлем — AZ GROUP, Kaspi арқылы','In person in Kazakhstan. Payment to AZ GROUP via Kaspi'),
        byTrack:{robotics:{name:t('Республиканский отбор (онлайн)','Республикалық іріктеу (онлайн)','National selection (online)'),desc:t('Анкета команды и подтверждение призового места. Приём анкет — с 1 декабря по 11 января. Участие — 15 000 ₸ с команды через Kaspi','Команда сауалнамасы және жүлделі орынды растау. Сауалнама қабылдау — 1 желтоқсаннан 11 қаңтарға дейін. Қатысу — командадан 15 000 ₸, Kaspi арқылы','Team form and prize place confirmation. Applications: 1 December – 11 January. Fee: 15,000 ₸ per team via Kaspi')}}},
      // Только для направления «финалисты» (анкета финалиста): на сервере международный этап открыт лишь для atlantia:finalists.
      {id:'international',name:t('Мировой финал','Әлемдік финал','World final'),desc:t('Анкета финалиста. Оплата — международному организатору в евро','Финалист сауалнамасы. Төлем — халықаралық ұйымдастырушыға еурода','Finalist form. Payment to the international organiser in euro')},
      // Международный этап убран из регистрации (решение владельца, 14.12.2026): на сайте — только республиканский.
      // Вернуть: {id:'international',…,url:'https://kz.atlantiaolympiad.com/',note:…} — см. историю git.
    ],
    flows:{
      // Приём анкет на республиканский этап (очная олимпиада 12.12.2026) закрыт с 11.12.2026; чтобы открыть снова — убрать until.
      'subjects:republic':{fields:REPUBLIC,pay:KASPI,until:'2026-12-11T00:00:00+05:00',offer:{id:'atlantia-subjects-offer-2026-10-02',url:'/oferta'}},
      'finalists:international':{fields:FINALIST,pay:KASPI,formTitle:t('Анкета финалиста','Финалист сауалнамасы','Finalist form'),
        name:v=>String(v.participant_name||'').trim(),
        offer:{id:'atlantia-finalists-offer-2026-12-15',url:'/oferta',
          read:t('Прочитайте публичную оферту, Положение и регламент олимпиады: условия мирового финала, стоимость, оплата и возврат.','Жария офертаны, Ережені және олимпиада регламентін оқыңыз: әлемдік финал шарттары, құны, төлемі және қайтару.','Read the public offer, the Regulations and the olympiad rules: terms of the world final, price, payment and refunds.'),
          more:[{url:'/polozhenie',open:t('Открыть Положение','Ережені ашу','Open the Regulations')}],
          accept:t('Ознакомлен(а) с Положением, Офертой и регламентом олимпиады и принимаю их условия.','Ережемен, Офертамен және олимпиада регламентімен таныстым және олардың шарттарын қабылдаймын.','I have read the Regulations, the Offer and the olympiad rules and accept their terms.')},
        truth:t('Законный представитель согласен на поездку несовершеннолетнего участника; документы для выезда обеспечены.','Заңды өкіл кәмелетке толмаған қатысушының сапарына келіседі; шығуға қажетті құжаттар қамтамасыз етілген.','The legal representative consents to the minor participant’s trip; the documents needed for departure are in place.'),
        crossBorder:t('Даю согласие на обработку и передачу персональных данных участника и сопровождающих международному организатору.','Қатысушының және ілесіп жүретіндердің дербес деректерін өңдеуге және халықаралық ұйымдастырушыға беруге келісім беремін.','I consent to the processing and transfer of the personal data of the participant and escorts to the international organiser.')},
      // Приём анкет: с 1 декабря по 11 января включительно (по решению владельца, 17.12.2026; в Положении и оферте пока 13 января), время Астаны.
      'robotics:republic':{fields:ROBOTICS_SELECTION,pay:KASPI,certs:true,team:true,from:'2026-12-01T00:00:00+05:00',until:'2027-01-12T00:00:00+05:00',
        formTitle:t('Анкета команды','Команда сауалнамасы','Team form'),
        // Чек прикладывается в самой анкете (раздел 5), вместо оферты — Положение и согласия.
        steps:[t('Этап','Кезең','Stage'),t('Анкета и оплата','Сауалнама және төлем','Form & payment'),t('Согласия','Келісімдер','Consents'),t('Готово','Дайын','Done')],
        name:v=>'Команда «'+String(v.team||'').trim()+'» — '+String(v.leader_name||'').trim(),
        // Своя оферта робототехники (/robotics-oferta); Положение — её неотъемлемая часть (п. 1.3 оферты).
        offer:{id:'atlantia-robotics-offer-2026-12-01',url:'/robotics-oferta',title:t('Персональные данные и публичная оферта','Дербес деректер және жария оферта','Personal data and public offer'),truthTitle:t('6. Подтверждение достоверности','6. Деректердің дұрыстығын растау','6. Confirmation of accuracy'),
          read:t('Прочитайте публичную оферту об участии в республиканском отборе по робототехнике и Положение об Отборе: условия, оплата, возврат, категории и требования к призовым местам.','Робототехника бойынша республикалық іріктеуге қатысу туралы жария офертамен және Іріктеу туралы ережемен танысыңыз: шарттар, төлем, қайтару, санаттар және жүлделі орындарға қойылатын талаптар.','Read the public offer for the national robotics selection and the Regulations on the Selection: terms, payment, refunds, categories and prize place requirements (in Russian and Kazakh).'),
          open:t('Открыть публичную оферту','Жария офертаны ашу','Open the public offer'),
          more:[{url:'/robotics-polozhenie',open:t('Открыть Положение','Ережені ашу','Open the Regulations')}],
          accept:t('Я ознакомлен(а) с публичной офертой и Положением об Отборе и принимаю их условия.','Жария офертамен және Іріктеу туралы ережемен таныстым және олардың шарттарын қабылдаймын.','I have read the public offer and the Regulations on the Selection and accept their terms.')},
        truth:t('Подтверждаю достоверность сведений в анкете и подлинность приложенных документов.','Сауалнамадағы мәліметтердің дұрыстығын және тіркелген құжаттардың түпнұсқалығын растаймын.','I confirm that the information in the form is accurate and the attached documents are genuine.'),
        crossBorder:t('Даю согласие на передачу данных команды (ФИО руководителя и участников, класс, название команды и организации, контакты руководителя) международному организатору Atlantia International STEM Olympiad для регистрации на Евразийский чемпионат, в том числе за пределы Республики Казахстан (ст. 16 Закона РК «О персональных данных и их защите»).',
          'Команда деректерін (жетекші мен қатысушылардың аты-жөні, сыныбы, команда мен ұйым атауы, жетекшінің байланыс деректері) Еуразиялық чемпионатқа тіркеу үшін халықаралық ұйымдастырушы Atlantia International STEM Olympiad-қа, оның ішінде Қазақстан Республикасының шегінен тыс жерге беруге келісім беремін (ҚР «Дербес деректер және оларды қорғау туралы» Заңының 16-бабы).',
          'I consent to the transfer of the team’s data (names of the leader and participants, grades, team and organisation names, the leader’s contact details) to the international organiser Atlantia International STEM Olympiad for registration for the Eurasian Championship, including outside the Republic of Kazakhstan (Article 16 of the Law of the Republic of Kazakhstan “On Personal Data and Their Protection”).'),
        another:t('Подать анкету ещё одной команды','Тағы бір команданың сауалнамасын беру','Submit a form for another team')},
    },
    nav:{
      ru:{n_subj:'Олимпиады',n_offer:'Оферта',n_robo:'Робототехника',n_doc:'Положение',n_res:'Результаты',n_stages:'Этапы',n_format:'Формат',n_prizes:'Призы',n_faq:'Вопросы'},
      kk:{n_subj:'Олимпиадалар',n_offer:'Оферта',n_robo:'Робототехника',n_doc:'Ереже',n_res:'Нәтижелер',n_stages:'Кезеңдер',n_format:'Формат',n_prizes:'Жүлделер',n_faq:'Сұрақтар'},
      en:{n_subj:'Olympiads',n_offer:'Public offer',n_robo:'Robotics',n_doc:'Regulations',n_res:'Results',n_stages:'Stages',n_format:'Format',n_prizes:'Prizes',n_faq:'FAQ'},
    },
  };
})();
