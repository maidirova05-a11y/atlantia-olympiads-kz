// Настройки регистрации Atlantia (страница /register, логика — assets/register.js, общий с fibonacci-olympiads-kz).
// ⚠ Поля анкеты — ЧЕРНОВИК: окончательный список пришлёт мс Кристи; тексты оферт — мс Айжан.
// Как поменять: поля — массивы REPUBLIC / INTERNATIONAL / ROBOTICS_* ниже (key — латиницей, label — ru/kk/en;
// type: text | tel | email | date | select | checks | textarea; core: participantName | phone | email — обязательные
// поля, которые админка показывает отдельно). Оферта: offer.url (страница с текстом) и offer.id (версия, сохраняется в заявке).
// Оплата: pay.url (kaspi: true — оплата AZ GROUP через Kaspi; иначе — сайт партнёра; пусто — ссылку пришлёт менеджер).
// certs: true — в анкете обязательный раздел «Сертификаты об участии в соревнованиях» (1–5 фото/сканов, JPG/PNG/PDF).
// Сервер AZ Group тоже требует их для робототехники Atlantia (CERTIFICATE_FLOWS в shared/schemas.ts) — менять вместе.
// После правки: node scripts/version-assets.mjs
(function(){
  const t=(ru,kk,en)=>({ru,kk:kk||ru,en:en||ru});
  const GRADES=['3','4','5','6','7','8','9','10','11','12'].map(g=>t(g+' класс',g+' сынып','Grade '+g));
  const SUBJECTS=[t('Математика','Математика','Mathematics'),t('Физика','Физика','Physics'),t('Информатика','Информатика','Computer Science'),t('Химия','Химия','Chemistry'),t('Биология','Биология','Biology')];
  const LANGS=[t('Русский','Орыс тілі','Russian'),t('Казахский','Қазақ тілі','Kazakh'),t('Английский','Ағылшын тілі','English')];

  const name={key:'participant_name',core:'participantName',type:'text',required:true,max:160,auto:'off',label:t('ФИО участника','Қатысушының аты-жөні','Participant’s full name')};
  const nameLatin={key:'participant_name',core:'participantName',type:'text',required:true,max:160,auto:'off',label:t('ФИО участника латиницей (как в паспорте)','Қатысушының аты-жөні латынша (төлқұжаттағыдай)','Participant’s full name (as in the passport)')};
  const birth={key:'birth_date',type:'date',required:true,label:t('Дата рождения участника','Қатысушының туған күні','Participant’s date of birth')};
  const grade={key:'grade',type:'select',required:true,options:GRADES,label:t('Класс','Сынып','Grade')};
  const school={key:'school',type:'text',required:true,max:200,label:t('Школа','Мектеп','School')};
  const city={key:'city',type:'text',required:true,max:80,label:t('Город','Қала','City')};
  const lang={key:'olympiad_lang',type:'select',required:true,options:LANGS,label:t('Язык выполнения заданий','Тапсырмаларды орындау тілі','Language of the tasks')};
  const subjects={key:'subjects',type:'checks',required:true,options:SUBJECTS,wide:true,label:t('Предметы','Пәндер','Subjects'),hint:t('25 000 ₸ за каждый предмет','Әр пән үшін 25 000 ₸','25,000 ₸ per subject')};
  const parent={key:'parent_name',type:'text',required:true,max:160,label:t('ФИО родителя / законного представителя','Ата-ананың / заңды өкілдің аты-жөні','Parent’s / legal guardian’s full name')};
  const phone={key:'phone',core:'phone',type:'tel',required:true,auto:'tel',placeholder:t('+7 (___) ___-__-__'),label:t('Телефон родителя (WhatsApp)','Ата-ананың телефоны (WhatsApp)','Parent’s phone (WhatsApp)')};
  const email={key:'email',core:'email',type:'email',required:true,max:200,auto:'email',label:t('E-mail для результатов и сертификата','Нәтижелер мен сертификатқа арналған e-mail','E-mail for results and the certificate')};
  const comment={key:'comment',type:'textarea',max:1000,label:t('Комментарий (необязательно)','Пікір (міндетті емес)','Comment (optional)')};
  const finalCountry={key:'final_country',type:'select',required:true,options:[t('Турция (январь 2027)','Түркия (2027 ж. қаңтар)','Turkey (January 2027)'),t('Испания (май 2027)','Испания (2027 ж. мамыр)','Spain (May 2027)')],label:t('Страна мирового финала','Әлемдік финал елі','World final country')};
  const finalSubjects={...subjects,key:'final_subjects',hint:t('Предметы, по которым участник прошёл в мировой финал','Қатысушы әлемдік финалға өткен пәндер','Subjects in which the participant qualified for the world final')};
  const code={key:'participant_code',type:'text',max:40,label:t('Код участника республиканского этапа (если есть)','Республикалық кезеңдегі қатысушы коды (болса)','National round participant code (if any)')};
  const team={key:'team',type:'text',max:120,label:t('Название команды (если есть)','Команда атауы (болса)','Team name (if any)')};

  const REPUBLIC=[name,birth,grade,school,city,lang,subjects,parent,phone,email,comment];
  const INTERNATIONAL=[nameLatin,birth,grade,school,city,finalSubjects,finalCountry,code,parent,phone,email,comment];
  const ROBOTICS_REPUBLIC=[name,birth,grade,school,city,lang,team,parent,phone,email,comment];
  const ROBOTICS_INTERNATIONAL=[nameLatin,birth,grade,school,city,team,code,parent,phone,email,comment];

  const KASPI={url:'https://kaspi.kz/pay/CoursesUniversal?subservice_id=22083&region_id=19&started_from=share',kaspi:true};
  const PARTNER={url:''}; // ссылка на оплату на сайте организатора в Европе — вставить, когда пришлют

  window.REG_CONFIG={
    site:'atlantia',
    siteName:'Atlantia Science & STEM Olympiads',
    api:'https://www.azgroup.kz/api/olympiad',
    wa:'https://wa.me/77717001401',
    ym:113420525,
    tracks:[
      {id:'subjects',name:t('Предметы','Пәндер','Subjects'),desc:t('Математика, физика, информатика, химия, биология','Математика, физика, информатика, химия, биология','Mathematics, physics, computer science, chemistry, biology')},
      {id:'robotics',name:t('Робототехника','Робототехника','Robotics'),desc:t('Отдельное направление со своей регистрацией','Жеке тіркеуі бар бөлек бағыт','A separate track with its own registration')},
    ],
    stages:[
      {id:'republic',name:t('Республиканский этап','Республикалық кезең','National round'),desc:t('Очно в городах Казахстана. Оплата — AZ GROUP через Kaspi','Қазақстан қалаларында күндізгі. Төлем — AZ GROUP, Kaspi арқылы','In person in Kazakhstan. Payment to AZ GROUP via Kaspi')},
      {id:'international',name:t('Международный этап (мировой финал)','Халықаралық кезең (әлемдік финал)','International round (world final)'),desc:t('Для прошедших в финал. Регистрация и оплата — организатору в Европе','Финалға өткендерге. Тіркеу және төлем — Еуропадағы ұйымдастырушыға','For finalists. Registration and payment to the organiser in Europe')},
    ],
    flows:{
      'subjects:republic':{fields:REPUBLIC,pay:KASPI,offer:{id:'atlantia-republic-2026',url:'/oferta'}},
      'subjects:international':{fields:INTERNATIONAL,pay:PARTNER,offer:{id:'atlantia-international-draft',url:''}},
      'robotics:republic':{fields:ROBOTICS_REPUBLIC,pay:KASPI,offer:{id:'atlantia-robotics-republic-draft',url:''},certs:true},
      'robotics:international':{fields:ROBOTICS_INTERNATIONAL,pay:PARTNER,offer:{id:'atlantia-robotics-international-draft',url:''},certs:true},
    },
    nav:{
      ru:{n_subj:'Предметы',n_robo:'Робототехника',n_doc:'Положение',n_res:'Результаты',n_stages:'Этапы',n_format:'Формат',n_prizes:'Призы',n_faq:'Вопросы'},
      kk:{n_subj:'Пәндер',n_robo:'Робототехника',n_doc:'Ереже',n_res:'Нәтижелер',n_stages:'Кезеңдер',n_format:'Формат',n_prizes:'Жүлделер',n_faq:'Сұрақтар'},
      en:{n_subj:'Subjects',n_robo:'Robotics',n_doc:'Regulations',n_res:'Results',n_stages:'Stages',n_format:'Format',n_prizes:'Prizes',n_faq:'FAQ'},
    },
  };
})();
