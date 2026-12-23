// Главная страница — «Робототехника» (/): язык, вступительная анимация (как на главной), «дорожки платы» на canvas, появление блоков.
(function(){
  const UI={
 "ru": {
  "hdr_reg": "Подать заявку",
  "hero_rep": "Официальный представитель в Казахстане",
  "ft_priv": "Политика конфиденциальности",
  "ft_cons": "Согласие на обработку данных",
  "reg0": "Подать заявку на отбор",
  "oly_btn": "Олимпиады",
  "oly_eye": "Также: олимпиады Atlantia",
  "oly_h": "Математика, физика, информатика, химия, биология",
  "oly_p": "Международные предметные олимпиады для 3–11(12) классов: республиканский этап в городах Казахстана и мировой финал в Турции или Испании.",
  "oly_go": "Олимпиады и регистрация на мировой финал",
  "word": "РОБОТОТЕХНИКА",
  "title": "Робототехника и олимпиады Atlantia 2026–2027 в Казахстане",
  "back": "На главную",
  "eye": "Atlantia STEM Olympiad · Робототехника и автоматизация",
  "h": "Робототехника",
  "lead": "Международная олимпиада для дошкольников и школьников: участники проектируют и программируют роботов, которые выполняют задания на поле. Путь начинается с онлайн-отбора в Казахстане и ведёт в Анталью и на Мировой финал в Барселоне.",
  "reg1": "Подать анкету команды",
  "doc": "Положение об отборе",
  "offer": "Публичная оферта",
  "f1n": "19",
  "f1t": "категорий соревнований",
  "f2n": "3",
  "f2t": "этапа олимпиады",
  "f3n": "15 000 ₸",
  "f3t": "с команды за отбор",
  "f4n": "11 января",
  "f4t": "последний день приёма",
  "st_h": "Три этапа",
  "st1d": "1 декабря 2026 — 11 января 2027",
  "st1h": "Республиканский отбор",
  "st1p": "Онлайн, из любого города Казахстана. Руководитель команды подаёт анкету и подтверждает призовое место. Очных соревнований на этом этапе нет.",
  "st2d": "16–20 января 2027",
  "st2h": "Евразийский чемпионат",
  "st2p": "Анталья, Турция (Atlantia Eurasia Robot Championship). Для команд, прошедших отбор.",
  "st3d": "26–30 мая 2027",
  "st3h": "Мировой финал",
  "st3p": "Барселона, Испания. Участвуют команды, получившие квоты на Евразийском чемпионате.",
  "age_h": "Кто может участвовать",
  "age_p": "Дошкольники и школьники по семи возрастным группам. Заявки бывают командными и индивидуальными; состав команды определяет регламент категории.",
  "a1": "Детский сад",
  "a2": "1–2 классы",
  "a3": "3–4 классы",
  "a4": "5–6 классы",
  "a5": "7–8 классы",
  "a6": "9–10 классы",
  "a7": "11–12 классы",
  "cat_h": "19 категорий в четырёх группах",
  "g1": "Автономные роботы",
  "g1p": "Робот работает без водителя: сумо, движение по линии, лабиринт, теннис.",
  "g2": "Лиги роботов",
  "g2p": "Дистанционное управление: футбол, мини-сумо, теннис (команда из двух роботов).",
  "g3": "Роботы для выполнения задач",
  "g3p": "Спасательная и космическая миссии на специальных полях.",
  "g4": "Роботы с искусственным интеллектом",
  "g4p": "Зелёная энергетика, сортировка, доставка в умном городе, управление жестами.",
  "cat_note": "Размеры, масса, поля и время раундов указаны в регламентах категорий — в Приложении 1 к Положению. В случае расхождений приоритет имеет регламент категории.",
  "cat_link": "Все категории и регламенты",
  "need_h": "Что нужно для допуска",
  "n1": "Не менее одного призового места (1, 2 или 3) на чемпионате, конкурсе или соревновании не ниже городского уровня. Место должно быть занято за последние 2 года.",
  "n2": "Сертификат или диплом команды или тренера: скан или чёткое фото, на котором видны название соревнования, имя участника или название команды, занятое место и дата.",
  "n3": "Заявку подаёт только руководитель команды (тренер, наставник). На каждую команду и категорию — отдельная анкета, своё подтверждение и оплата.",
  "n4": "Анкета без подтверждающего документа или с нечитаемыми данными не принимается. После окончания приёма менять состав команды нельзя.",
  "how": "Как подать анкету на отбор",
  "h1": "Прочитайте Положение и выберите категорию (RB01–RB19)",
  "h2": "Оплатите 15 000 ₸ с команды через Kaspi и сохраните чек",
  "h3": "Заполните анкету команды: руководитель, состав, призовые места с сертификатами или дипломами, чек",
  "h4": "Результат отбора придёт на e-mail руководителя не позднее трёх рабочих дней",
  "cost_h": "Стоимость участия",
  "c1h": "Республиканский отбор",
  "c1p": "15 000 ₸ за одну команду (одну анкету), индивидуальная заявка — столько же. Оплата — через Kaspi при подаче анкеты. Рассмотрение начинается после поступления оплаты. Плата невозвратная и не гарантирует допуска.",
  "c2h": "Евразийский чемпионат, Анталья",
  "c3h": "Мировой финал, Барселона",
  "th_p": "Период оплаты",
  "th_2": "2–3-местное размещение",
  "th_1": "Одноместное",
  "eur": "€ за человека",
  "ant_e": "Ранняя регистрация — до 31 декабря 2026",
  "ant_s": "Стандартная — с 1 января 2027",
  "bcn_e": "Ранняя регистрация — до 28 февраля 2027",
  "bcn_s": "Стандартная — с 1 марта 2027",
  "ant_inc": "Входит: регистрация и участие, проживание в отеле 5* на условиях All Inclusive, групповой трансфер. Не входит: авиабилеты, медицинская страховка, виза, личные расходы.",
  "bcn_inc": "Входит: регистрация и участие, проживание в отеле 4* (завтраки), групповой трансфер, обзорные экскурсии по программе. Остальные расходы — за счёт участников.",
  "fee_note": "Дополнительно международному организатору оплачивается организационный взнос 150 € за команду и за каждую категорию отдельно. Регистрация и оплата чемпионата и финала проходят на сайте международного организатора после допуска; AZ Group эти платежи не принимает.",
  "aw_h": "Результаты и награды",
  "aw1": "Решение «допущена» или «не допущена» к Евразийскому чемпионату приходит на e-mail руководителя. Допуск не гарантирует участия: его подтверждает международный организатор после регистрации и оплаты.",
  "aw2": "На Мировом финале международный организатор вручает золотые, серебряные и бронзовые медали, сертификаты и специальные награды жюри. Перечень наград и сопутствующих возможностей определяет международный организатор.",
  "faq_h": "Частые вопросы",
  "q1": "Нужно ли ехать на отбор?",
  "a_1": "Нет. Республиканский отбор проходит полностью онлайн, очных соревнований на нём нет.",
  "q2": "Можно ли подать несколько команд?",
  "a_2": "Да, руководитель может подать анкеты на несколько команд и категорий. Для каждой — отдельная анкета, подтверждение призового места и оплата.",
  "q3": "Когда придёт результат?",
  "a_3": "На e-mail руководителя не позднее трёх рабочих дней со дня подачи анкеты — если анкета заполнена полностью и оплата поступила. Если оплата пришла позже, срок считается со дня оплаты.",
  "q4": "Кто организует соревнования?",
  "a_4": "Республиканский отбор проводит ТОО «AZ GROUP LLC». Евразийский чемпионат и Мировой финал проводит международный организатор Finest Global Teknoloji Ltd. Şti: он же определяет задания, судейство и результаты.",
  "q5": "Что делать, если у команды нет призового места?",
  "a_5": "Для допуска к Евразийскому чемпионату нужно не менее одного призового места за последние 2 года. Условия допуска задаёт Положение; если остались вопросы, напишите нам в WhatsApp.",
  "ct_h": "Контакты",
  "ct1": "Организатор отбора — ТОО «AZ GROUP LLC»",
  "ct2": "Международный организатор — Finest Global Teknoloji Ltd. Şti",
  "cta_h": "Готовы подать анкету?",
  "cta_p": "Приём анкет — с 1 декабря 2026 по 11 января 2027.",
  "soon": "Вопросы — в WhatsApp.",
  "wa": "Написать в WhatsApp",
  "n_subj": "Олимпиады", "n_offer": "Оферта",
  "n_robo": "Робототехника",
  "n_doc": "Положение",
  "n_tasks": "Пробные задания",
  "n_res": "Результаты",
  "n_stages": "Этапы",
  "n_format": "Формат",
  "n_prizes": "Призы",
  "n_faq": "Вопросы",
  "sub": "Atlantia STEM Olympiad",
  "e_st": "Этапы",
  "e_who": "Участие",
  "e_cat": "Категории",
  "e_cost": "Стоимость",
  "e_aw": "Награды",
  "e_faq": "Вопросы",
  "scroll": "Листайте вниз",
  "st_lead": "От онлайн-отбора в Казахстане — к чемпионату в Анталье и Мировому финалу в Барселоне.",
  "cat_lead": "Четыре группы: от автономного сумо до роботов с компьютерным зрением.",
  "cost_lead": "Отбор оплачивается AZ Group, чемпионат и финал — международному организатору."
 },
 "kk": {
  "hdr_reg": "Өтінім беру",
  "hero_rep": "Қазақстандағы ресми өкіл",
  "ft_priv": "Құпиялылық саясаты",
  "ft_cons": "Деректерді өңдеуге келісім",
  "reg0": "Іріктеуге өтінім беру",
  "oly_btn": "Олимпиадалар",
  "oly_eye": "Сондай-ақ: Atlantia олимпиадалары",
  "oly_h": "Математика, физика, информатика, химия, биология",
  "oly_p": "3–11(12) сыныптарға арналған халықаралық пәндік олимпиадалар: Қазақстан қалаларындағы республикалық кезең және Түркиядағы немесе Испаниядағы әлемдік финал.",
  "oly_go": "Олимпиадалар және әлемдік финалға тіркелу",
  "word": "РОБОТОТЕХНИКА",
  "title": "Atlantia робототехникасы мен олимпиадалары 2026–2027 Қазақстанда",
  "back": "Басты бетке",
  "eye": "Atlantia STEM Olympiad · Робототехника және автоматтандыру",
  "h": "Робототехника",
  "lead": "Мектепке дейінгі балалар мен оқушыларға арналған халықаралық олимпиада: қатысушылар алаңда тапсырма орындайтын роботтарды жобалап, бағдарламалайды. Жол Қазақстандағы онлайн іріктеуден басталып, Антальяға және Барселонадағы Әлемдік финалға апарады.",
  "reg1": "Команда сауалнамасын беру",
  "doc": "Іріктеу туралы ереже",
  "offer": "Жария оферта",
  "f1n": "19",
  "f1t": "жарыс санаты",
  "f2n": "3",
  "f2t": "олимпиада кезеңі",
  "f3n": "15 000 ₸",
  "f3t": "командадан іріктеуге",
  "f4n": "11 қаңтар",
  "f4t": "қабылдаудың соңғы күні",
  "st_h": "Үш кезең",
  "st1d": "2026 жылғы 1 желтоқсан — 2027 жылғы 11 қаңтар",
  "st1h": "Республикалық іріктеу",
  "st1p": "Онлайн, Қазақстанның кез келген қаласынан. Команда жетекшісі сауалнама беріп, жүлделі орынды растайды. Бұл кезеңде офлайн жарыстар жоқ.",
  "st2d": "2027 жылғы 16–20 қаңтар",
  "st2h": "Еуразиялық чемпионат",
  "st2p": "Анталья, Түркия (Atlantia Eurasia Robot Championship). Іріктеуден өткен командаларға арналған.",
  "st3d": "2027 жылғы 26–30 мамыр",
  "st3h": "Әлемдік финал",
  "st3p": "Барселона, Испания. Еуразиялық чемпионатта квота алған командалар қатысады.",
  "age_h": "Кімдер қатыса алады",
  "age_p": "Мектепке дейінгі балалар мен оқушылар жеті жас тобы бойынша. Өтінімдер командалық та, жеке де болады; команда құрамын санат регламенті анықтайды.",
  "a1": "Балабақша",
  "a2": "1–2 сынып",
  "a3": "3–4 сынып",
  "a4": "5–6 сынып",
  "a5": "7–8 сынып",
  "a6": "9–10 сынып",
  "a7": "11–12 сынып",
  "cat_h": "Төрт топтағы 19 санат",
  "g1": "Автономды роботтар",
  "g1p": "Робот жүргізушісіз жұмыс істейді: сумо, сызық бойынша жүру, лабиринт, теннис.",
  "g2": "Роботтар лигалары",
  "g2p": "Қашықтан басқару: футбол, мини-сумо, теннис (екі робот командасы).",
  "g3": "Тапсырма орындайтын роботтар",
  "g3p": "Арнайы алаңдардағы құтқару және ғарыш миссиялары.",
  "g4": "Жасанды интеллектілі роботтар",
  "g4p": "Жасыл энергетика, сұрыптау, ақылды қаладағы жеткізу, ым-ишарамен басқару.",
  "cat_note": "Өлшемдері, массасы, алаңдары және раунд уақыты санат регламенттерінде — Ереженің 1-қосымшасында көрсетілген. Айырмашылық болса, санат регламенті басым.",
  "cat_link": "Барлық санаттар мен регламенттер",
  "need_h": "Жіберілу үшін не қажет",
  "n1": "Қала деңгейінен төмен емес чемпионатта, байқауда немесе жарыста кемінде бір жүлделі орын (1, 2 немесе 3). Орын соңғы 2 жылда алынуы тиіс.",
  "n2": "Команданың немесе жаттықтырушының сертификаты не дипломы: жарыс атауы, қатысушының аты немесе команда атауы, алынған орын және күні көрінетін скан не анық фото.",
  "n3": "Өтінімді тек команда жетекшісі (жаттықтырушы, тәлімгер) береді. Әр команда мен санатқа — жеке сауалнама, өз растауы және төлемі.",
  "n4": "Растайтын құжатсыз немесе деректері оқылмайтын сауалнама қабылданбайды. Қабылдау аяқталғаннан кейін команда құрамын өзгертуге болмайды.",
  "how": "Іріктеуге сауалнаманы қалай беру керек",
  "h1": "Ережемен танысып, санатты таңдаңыз (RB01–RB19)",
  "h2": "Kaspi арқылы командадан 15 000 ₸ төлеп, чекті сақтаңыз",
  "h3": "Команда сауалнамасын толтырыңыз: жетекші, құрам, сертификат не диплом қоса жүлделі орындар, чек",
  "h4": "Іріктеу нәтижесі жетекшінің e-mail-ына үш жұмыс күнінен кешіктірілмей келеді",
  "cost_h": "Қатысу құны",
  "c1h": "Республикалық іріктеу",
  "c1p": "Бір команда (бір сауалнама) үшін 15 000 ₸, жеке өтінім де сондай. Төлем — сауалнама берілгенде Kaspi арқылы. Қарау төлем түскеннен кейін басталады. Төлем қайтарылмайды және жіберілуге кепілдік бермейді.",
  "c2h": "Еуразиялық чемпионат, Анталья",
  "c3h": "Әлемдік финал, Барселона",
  "th_p": "Төлем кезеңі",
  "th_2": "2–3 орындық орналастыру",
  "th_1": "Бір орындық",
  "eur": "€ бір адамға",
  "ant_e": "Ерте тіркеу — 2026 жылғы 31 желтоқсанға дейін",
  "ant_s": "Стандартты — 2027 жылғы 1 қаңтардан",
  "bcn_e": "Ерте тіркеу — 2027 жылғы 28 ақпанға дейін",
  "bcn_s": "Стандартты — 2027 жылғы 1 наурыздан",
  "ant_inc": "Кіреді: тіркеу және қатысу, 5* қонақүйде All Inclusive жағдайында тұру, топтық трансфер. Кірмейді: әуе билеттері, медициналық сақтандыру, виза, жеке шығындар.",
  "bcn_inc": "Кіреді: тіркеу және қатысу, 4* қонақүйде тұру (таңғы ас), топтық трансфер, бағдарлама бойынша шолу экскурсиялары. Қалған шығындар қатысушылардың есебінен.",
  "fee_note": "Қосымша халықаралық ұйымдастырушыға әр команда үшін және әр санат бойынша жеке 150 € ұйымдастыру жарнасы төленеді. Чемпионат пен финалға тіркеу және төлем жіберілгеннен кейін халықаралық ұйымдастырушының сайтында өтеді; AZ Group бұл төлемдерді қабылдамайды.",
  "aw_h": "Нәтижелер мен марапаттар",
  "aw1": "Еуразиялық чемпионатқа «жіберілді» немесе «жіберілмеді» деген шешім жетекшінің e-mail-ына келеді. Жіберілу қатысуға кепілдік бермейді: оны халықаралық ұйымдастырушы тіркеу мен төлемнен кейін растайды.",
  "aw2": "Әлемдік финалда халықаралық ұйымдастырушы алтын, күміс және қола медальдарды, сертификаттарды және қазылар алқасының арнайы наградаларын табыс етеді. Наградалар мен қосымша мүмкіндіктер тізімін халықаралық ұйымдастырушы белгілейді.",
  "faq_h": "Жиі қойылатын сұрақтар",
  "q1": "Іріктеуге баруға керек пе?",
  "a_1": "Жоқ. Республикалық іріктеу толық онлайн өтеді, офлайн жарыстар жоқ.",
  "q2": "Бірнеше команданы беруге бола ма?",
  "a_2": "Иә, жетекші бірнеше команда мен санатқа сауалнама бере алады. Әрқайсысына — жеке сауалнама, жүлделі орынды растау және төлем.",
  "q3": "Нәтиже қашан келеді?",
  "a_3": "Сауалнама берілген күннен бастап үш жұмыс күнінен кешіктірмей жетекшінің e-mail-ына — сауалнама толық толтырылып, төлем түскен жағдайда. Төлем кеш түссе, мерзім төлем күнінен есептеледі.",
  "q4": "Жарысты кім ұйымдастырады?",
  "a_4": "Республикалық іріктеуді «AZ GROUP LLC» ЖШС өткізеді. Еуразиялық чемпионат пен Әлемдік финалды халықаралық ұйымдастырушы Finest Global Teknoloji Ltd. Şti өткізеді: тапсырмаларды, төрешілікті және нәтижелерді де сол анықтайды.",
  "q5": "Команданың жүлделі орны болмаса не істеу керек?",
  "a_5": "Еуразиялық чемпионатқа жіберілу үшін соңғы 2 жылда кемінде бір жүлделі орын қажет. Жіберілу шарттарын Ереже белгілейді; сұрақ қалса, WhatsApp-қа жазыңыз.",
  "ct_h": "Байланыс",
  "ct1": "Іріктеу ұйымдастырушысы — «AZ GROUP LLC» ЖШС",
  "ct2": "Халықаралық ұйымдастырушы — Finest Global Teknoloji Ltd. Şti",
  "cta_h": "Сауалнама беруге дайынсыз ба?",
  "cta_p": "Сауалнама қабылдау — 2026 жылғы 1 желтоқсаннан 2027 жылғы 11 қаңтарға дейін.",
  "soon": "Сұрақтар — WhatsApp арқылы.",
  "wa": "WhatsApp-қа жазу",
  "n_subj": "Олимпиадалар", "n_offer": "Оферта",
  "n_robo": "Робототехника",
  "n_doc": "Ереже",
  "n_tasks": "Сынақ тапсырмалар",
  "n_res": "Нәтижелер",
  "n_stages": "Кезеңдер",
  "n_format": "Формат",
  "n_prizes": "Жүлделер",
  "n_faq": "Сұрақтар",
  "sub": "Atlantia STEM Olympiad",
  "e_st": "Кезеңдер",
  "e_who": "Қатысу",
  "e_cat": "Санаттар",
  "e_cost": "Құны",
  "e_aw": "Марапаттар",
  "e_faq": "Сұрақтар",
  "scroll": "Төмен айналдырыңыз",
  "st_lead": "Қазақстандағы онлайн іріктеуден — Антальядағы чемпионатқа және Барселонадағы Әлемдік финалға.",
  "cat_lead": "Төрт топ: автономды сумодан компьютерлік көруі бар роботтарға дейін.",
  "cost_lead": "Іріктеу AZ Group-қа, чемпионат пен финал халықаралық ұйымдастырушыға төленеді."
 },
 "en": {
  "hdr_reg": "Apply now",
  "hero_rep": "Official representative in Kazakhstan",
  "ft_priv": "Privacy policy",
  "ft_cons": "Data processing consent",
  "reg0": "Apply for the selection",
  "oly_btn": "Olympiads",
  "oly_eye": "Also: Atlantia olympiads",
  "oly_h": "Maths, physics, computer science, chemistry, biology",
  "oly_p": "International subject olympiads for grades 3–11(12): a national round in cities across Kazakhstan and a World Final in Türkiye or Spain.",
  "oly_go": "Olympiads and World Final registration",
  "word": "ROBOTICS",
  "title": "Atlantia robotics and olympiads 2026–2027 in Kazakhstan",
  "back": "Back to home",
  "eye": "Atlantia STEM Olympiad · Robotics & Automation",
  "h": "Robotics",
  "lead": "An international olympiad for preschoolers and school students: participants design and program robots that complete tasks on a competition field. The path starts with an online selection in Kazakhstan and leads to Antalya and the World Final in Barcelona.",
  "reg1": "Submit the team form",
  "doc": "Selection regulations",
  "offer": "Public offer",
  "f1n": "19",
  "f1t": "competition categories",
  "f2n": "3",
  "f2t": "olympiad stages",
  "f3n": "15,000 ₸",
  "f3t": "per team for the selection",
  "f4n": "11 January",
  "f4t": "last day to apply",
  "st_h": "Three stages",
  "st1d": "1 December 2026 – 11 January 2027",
  "st1h": "National selection",
  "st1p": "Online, from any city in Kazakhstan. The team leader submits a form and confirms a prize place. There are no in-person contests at this stage.",
  "st2d": "16–20 January 2027",
  "st2h": "Eurasian Championship",
  "st2p": "Antalya, Türkiye (Atlantia Eurasia Robot Championship). For teams that passed the selection.",
  "st3d": "26–30 May 2027",
  "st3h": "World Final",
  "st3p": "Barcelona, Spain. Teams that earned a quota at the Eurasian Championship take part.",
  "age_h": "Who can take part",
  "age_p": "Preschoolers and school students in seven age groups. Entries can be team or individual; team size is set by the category rules.",
  "a1": "Kindergarten",
  "a2": "Grades 1–2",
  "a3": "Grades 3–4",
  "a4": "Grades 5–6",
  "a5": "Grades 7–8",
  "a6": "Grades 9–10",
  "a7": "Grades 11–12",
  "cat_h": "19 categories in four groups",
  "g1": "Autonomous robots",
  "g1p": "The robot works without a driver: sumo, line following, maze, tennis.",
  "g2": "Robot leagues",
  "g2p": "Remote control: football, mini sumo, tennis (a team of two robots).",
  "g3": "Task-solving robots",
  "g3p": "Rescue and space missions on dedicated fields.",
  "g4": "AI-powered robots",
  "g4p": "Green energy, sorting, smart-city delivery, gesture control.",
  "cat_note": "Sizes, weight, fields and round times are in the category rules — Appendix 1 to the Regulations. If they differ, the category rules prevail.",
  "cat_link": "All categories and rules",
  "need_h": "What you need to be admitted",
  "n1": "At least one prize place (1st, 2nd or 3rd) at a championship, contest or competition of city level or higher, won in the last 2 years.",
  "n2": "A certificate or diploma of the team or the coach: a scan or a clear photo showing the competition name, the participant or team name, the place and the date.",
  "n3": "Only the team leader (coach, mentor) submits the form. Each team and category needs its own form, its own confirmation and its own payment.",
  "n4": "A form without a confirming document or with unreadable data is not accepted. The team roster cannot change after applications close.",
  "how": "How to apply for the selection",
  "h1": "Read the Regulations and choose a category (RB01–RB19)",
  "h2": "Pay 15,000 ₸ per team via Kaspi and keep the receipt",
  "h3": "Fill in the team form: leader, roster, prize places with certificates or diplomas, receipt",
  "h4": "The selection result arrives at the leader’s e-mail within three working days",
  "cost_h": "Cost of participation",
  "c1h": "National selection",
  "c1p": "15,000 ₸ per team (one form); an individual entry costs the same. Pay via Kaspi when you submit the form. Review starts once payment is received. The fee is non-refundable and does not guarantee admission.",
  "c2h": "Eurasian Championship, Antalya",
  "c3h": "World Final, Barcelona",
  "th_p": "Payment period",
  "th_2": "Twin/triple room",
  "th_1": "Single room",
  "eur": "€ per person",
  "ant_e": "Early registration — until 31 December 2026",
  "ant_s": "Standard — from 1 January 2027",
  "bcn_e": "Early registration — until 28 February 2027",
  "bcn_s": "Standard — from 1 March 2027",
  "ant_inc": "Included: registration and participation, 5* hotel on an All Inclusive basis, group transfer. Not included: flights, medical insurance, visa, personal expenses.",
  "bcn_inc": "Included: registration and participation, 4* hotel (breakfast), group transfer, sightseeing tours in the programme. Other costs are paid by participants.",
  "fee_note": "In addition, an organisational fee of €150 per team and per category is paid to the international organiser. Registration and payment for the championship and the final take place on the international organiser’s website after admission; AZ Group does not accept these payments.",
  "aw_h": "Results and awards",
  "aw1": "The decision “admitted” or “not admitted” to the Eurasian Championship is sent to the leader’s e-mail. Admission does not guarantee participation: the international organiser confirms it after registration and payment.",
  "aw2": "At the World Final the international organiser awards gold, silver and bronze medals, certificates and special jury awards. The list of awards and related opportunities is set by the international organiser.",
  "faq_h": "FAQ",
  "q1": "Do we have to travel to the selection?",
  "a_1": "No. The national selection is fully online; there are no in-person contests.",
  "q2": "Can I enter several teams?",
  "a_2": "Yes, a leader can submit forms for several teams and categories. Each needs its own form, prize-place confirmation and payment.",
  "q3": "When will we get the result?",
  "a_3": "By e-mail to the leader within three working days of submitting the form — if the form is complete and payment is received. If payment arrives later, the period counts from the payment date.",
  "q4": "Who organises the competition?",
  "a_4": "AZ GROUP LLC runs the national selection. The Eurasian Championship and the World Final are run by the international organiser, Finest Global Teknoloji Ltd. Şti, which also sets the tasks, judging and results.",
  "q5": "What if the team has no prize place?",
  "a_5": "Admission to the Eurasian Championship requires at least one prize place in the last 2 years. The Regulations set the admission rules; if you have questions, message us on WhatsApp.",
  "ct_h": "Contacts",
  "ct1": "Selection organiser — AZ GROUP LLC",
  "ct2": "International organiser — Finest Global Teknoloji Ltd. Şti",
  "cta_h": "Ready to apply?",
  "cta_p": "Applications are open from 1 December 2026 to 11 January 2027.",
  "soon": "Questions — on WhatsApp.",
  "wa": "Message us on WhatsApp",
  "n_subj": "Olympiads", "n_offer": "Public offer",
  "n_robo": "Robotics",
  "n_doc": "Regulations",
  "n_tasks": "Practice problems",
  "n_res": "Results",
  "n_stages": "Stages",
  "n_format": "Format",
  "n_prizes": "Prizes",
  "n_faq": "FAQ",
  "sub": "Atlantia STEM Olympiad",
  "e_st": "Stages",
  "e_who": "Taking part",
  "e_cat": "Categories",
  "e_cost": "Cost",
  "e_aw": "Awards",
  "e_faq": "Questions",
  "scroll": "Scroll down",
  "st_lead": "From an online selection in Kazakhstan to the championship in Antalya and the World Final in Barcelona.",
  "cat_lead": "Four groups, from autonomous sumo to robots with computer vision.",
  "cost_lead": "The selection is paid to AZ Group; the championship and final to the international organiser."
 }
};
  const root=document.documentElement,key=root.dataset.store;
  root.classList.add('js');
  function set(l){
    if(!UI[l])l='ru';
    document.querySelectorAll('[data-ui]').forEach(e=>{const v=UI[l][e.dataset.ui];if(v)e.textContent=v});
    const wd=document.getElementById('word');
    if(wd&&wd.textContent!==UI[l].word)wd.innerHTML=[...UI[l].word].map(c=>'<span class="ch"><span>'+c+'</span></span>').join('');
    document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.lang===l));
    root.lang=l;document.title=UI[l].title;
    try{localStorage.setItem(key,l)}catch(e){}
  }
  document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>set(b.dataset.lang)));
  let l=new URLSearchParams(location.search).get('lang');
  if(!l){try{l=localStorage.getItem(key)}catch(e){}}
  set(l||'ru');

  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Шапка: фон после прокрутки, меню-бургер на узких экранах. */
  (function(){
    const hdr=document.getElementById('hdr'),burger=document.getElementById('burger'),links=document.getElementById('links');
    if(!hdr||!burger||!links)return;
    const solid=()=>hdr.classList.toggle('solid',scrollY>40);
    solid();addEventListener('scroll',solid,{passive:true});
    const close=()=>{links.classList.remove('open');hdr.classList.remove('open');burger.classList.remove('x');burger.setAttribute('aria-expanded','false')};
    burger.addEventListener('click',()=>{const o=links.classList.toggle('open');hdr.classList.toggle('open',o);burger.classList.toggle('x',o);burger.setAttribute('aria-expanded',o)});
    links.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
  })();

  /* Без видеоускорения каждый кадр рисует процессор: на таких компьютерах фоновое движение останавливаем (класс lite). */
  const gl=document.createElement('canvas').getContext('webgl',{failIfMajorPerformanceCaveat:true}),gi=gl&&gl.getExtension('WEBGL_debug_renderer_info'),
    lite=!gl||!!gi&&/swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(gi.UNMASKED_RENDERER_WEBGL));
  if(gl){const x=gl.getExtension('WEBGL_lose_context');x&&x.loseContext()}
  document.documentElement.classList.toggle('lite',lite);

  /* «Дорожки платы»: тонкие линии с бегущими импульсами — вместо пузырьков главной.
     Линии рисуются один раз, импульсы — отдельные слои: их двигает видеокарта, холст не перерисовывается. */
  (function(){
    const c=document.getElementById('traces');if(!c)return;
    const x=c.getContext('2d'),box=document.createElement('div');let w=0,h=0,T=[],runs=[],vis=true;
    box.className='pulses';box.setAttribute('aria-hidden','true');c.after(box);
    const sync=()=>runs.forEach(a=>vis&&!reduce&&!lite?a.play():a.pause());
    function draw(){
      const r=Math.min(devicePixelRatio||1,2);c.width=w*r;c.height=h*r;x.setTransform(r,0,0,r,0,0);
      for(const {pts} of T){
        x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));
        x.strokeStyle='rgba(130,220,255,.10)';x.lineWidth=1;x.stroke();
        const e=pts[pts.length-1];x.beginPath();x.arc(e[0],e[1],2.5,0,6.283);x.fillStyle='rgba(130,220,255,.25)';x.fill();
      }
    }
    function build(){
      const W=c.offsetWidth,H=c.offsetHeight;if(!W||!H||(W===w&&H===h))return;w=W;h=H;
      runs.forEach(a=>a.cancel());runs=[];box.textContent='';T=[];
      const g=40,n=Math.min(26,Math.round(w/55));
      for(let i=0;i<n;i++){
        let px=Math.round(Math.random()*w/g)*g,py=Math.round(Math.random()*h/g)*g;const pts=[[px,py]],at=[0];
        for(let k=0;k<4;k++){const len=(2+Math.floor(Math.random()*4))*g;if(k%2===0)px+=Math.random()<.5?len:-len;else py+=Math.random()<.5?len:-len;pts.push([px,py]);at.push(at[k]+len)}
        T.push({pts});
        const e=document.createElement('i'),L=at[4],m=Math.round(L/(36+Math.random()*66)*30),ms=m/30*1000; // общие такты: 30 кадров в секунду
        box.append(e);
        runs.push(e.animate(pts.map((p,k)=>({transform:`translate(${p[0]}px,${p[1]}px)`,offset:at[k]/L})),{duration:ms,delay:-Math.floor(Math.random()*m)/30*1000,easing:`steps(${m})`,iterations:Infinity}));
      }
      draw();sync();
    }
    new ResizeObserver(build).observe(c);
    c.addEventListener('contextrestored',draw);
    new IntersectionObserver(es=>{vis=es[es.length-1].isIntersecting;sync()}).observe(c);
  })();

  /* Появление блоков при прокрутке. */
  const reveal=()=>{
    const els=document.querySelectorAll('[data-r]');
    if(reduce||!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
    els.forEach(e=>io.observe(e));
  };

  /* Вступление как на главной: спутники слетаются на орбиту, буквы поднимаются, линия этапов заполняется при прокрутке. */
  addEventListener('DOMContentLoaded',()=>{
    reveal();
    const g=window.gsap;if(!g)return;
    const sats=document.querySelectorAll('.sat'),letters=document.querySelectorAll('.word .ch>span');
    const rest=['.word-sub','.hero-tag','.hero-cta','.hero-rep','.scroll-cue'];
    if(window.ScrollTrigger){g.registerPlugin(ScrollTrigger);
      g.to('.tline-track i',{scaleX:1,ease:'none',scrollTrigger:{trigger:'#tline',start:'top 80%',end:'bottom 60%',scrub:true}});}
    if(reduce)return;
    g.set('.hero-bg img',{autoAlpha:0,scale:1.12});
    g.set('.orbit .ring',{scale:.3,autoAlpha:0});
    g.set('.emblem',{autoAlpha:0,scale:.7});
    sats.forEach((s,i)=>{const a=i/sats.length*Math.PI*2;g.set(s,{x:Math.cos(a)*innerWidth*.5,y:Math.sin(a)*innerHeight*.5,autoAlpha:0,scale:.4})});
    g.set(letters,{yPercent:120,autoAlpha:0});
    g.set(rest,{autoAlpha:0,y:20});
    g.set('.waves',{yPercent:100});
    const tl=g.timeline({defaults:{ease:'expo.out'}});
    // страховка: если анимация не дошла до конца (вкладка в фоне, медленное устройство) — показать всё сразу
    setTimeout(()=>{if(tl.progress()<1)tl.progress(1)},4500);
    tl
     .to('.hero-bg img',{autoAlpha:.5,scale:1,duration:2.2,ease:'power2.out'},0)
     .to('.emblem',{autoAlpha:1,scale:1,duration:1.2},.1)
     .to('.orbit .ring',{scale:1,autoAlpha:1,duration:1.4},.2)
     .to(sats,{x:0,y:0,autoAlpha:1,scale:1,duration:1.4,stagger:.08},.3)
     .to(letters,{yPercent:0,autoAlpha:1,duration:1.1,stagger:.05},.7)
     .to('.waves',{yPercent:0,duration:1.4,ease:'power3.out'},.8)
     .to(rest,{autoAlpha:1,y:0,duration:.9,stagger:.1},1.2);
  });
})();
