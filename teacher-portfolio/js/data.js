/* ==========================================================================
   ПОРТФОЛИОНУН БАРДЫК МААЛЫМАТЫ УШУЛ ФАЙЛДА
   --------------------------------------------------------------------------
   • Сайттагы тексттерди өзгөртүү үчүн ушул файлды гана оңдоо жетиштүү.
   • Квадрат кашаа менен башталган маанилер — "[...]" — толтурула элек
     орундар. Сайтта алар алтын түстөгү штрих менен белгиленип көрүнөт.
   • image: "" — сүрөт азырынча жок. Сайтта ордуна "СҮРӨТ ҮЧҮН ОРУН"
     деген белги жана сунушталган файлдын аты (imageHint) чыгат.
     Сүрөттү images/ папкасына салып, жолун image талаасына жазыңыз.
   • link / file: "" — шилтеме азырынча жок; баскыч "Шилтеме кошула элек"
     деп көрсөтүлөт.
   Булак: «Педагогикалык иш тажрыйба» (2026) жана
          «Менин педагогикалык жүзүм» титулдук бөлүмү.
   ========================================================================== */

window.PORTFOLIO = {
  /* ---------- Сайт ---------- */
  site: {
    // QR-код ушул дарекке шилтеме берет. Бош калса — барактын өз дареги колдонулат.
    portfolioUrl: "https://zhalbyrak.com/teacher-portfolio/",
    // Даяр PDF резюме болсо, жолун жазыңыз (мис. "files/cv.pdf").
    // Бош болсо, баскыч автоматтык түрдө түзүлгөн cv.html барагын ачат.
    cvFile: ""
  },

  /* ---------- Негизги маалымат ---------- */
  fullName: "Жоробекова Гулзада Эсенбаевна",
  familyName: "Жоробекова",
  givenName: "Гулзада",
  professionalTitle: "Башталгыч класстардын мугалими",
  specialization: "Башталгыч класстарда окутуу",
  direction: "Компетенттүүлүккө негизделген, чыгармачыл жана инсанга багытталган окутуу",
  competitionLabel: "Жылдын мыкты мугалими — 2027",

  teachingExperience: { years: 23, since: 2004 },

  schoolName: "С. Атамбеков атындагы жалпы билим берүү мектеби",
  schoolOfficialName: "Сүйүнбек Атамбеков атындагы жалпы билим берүү мекемеси",
  schoolLocation: "Кадыралы айылы, Ак-Талаа району",
  schoolRegion: "Нарын облусу, Кыргыз Республикасы",

  education: [
    {
      years: "1999 — 2004",
      institution: "Нарын мамлекеттик университети",
      faculty: "Табигый-гуманитардык факультет, педагогика бөлүмү",
      qualification: "Башталгыч класстын мугалими"
    }
  ],

  pedagogicalCredo: {
    headline: "Ар бир бала — өзүнчө дүйнө.",
    text: "Баланын жүрөгүнө жол табуу, анын жөндөмүн ачуу жана өзүнө болгон ишенимин бекемдөө — менин мугалимдик миссиям."
  },
  heroQuote: "Баланын бүгүнкү кичинекей кадамы — анын эртеңки чоң ийгилигинин башаты.",
  motto: "Ар дайым талбай эмгек кылып, эл керегине жарап, келечек муунга татыктуу тарбия жана сапаттуу билим берүү!",

  aboutIntro: "Ар бир окуучунун өзгөчө мүмкүнчүлүгү бар деп ишенем. Максатым — ар бир бала ачылып, өсө турган жагымдуу жана шыктандыруучу чөйрө түзүү.",

  biography: [
    "2004-жылдан бери Кадыралы айылындагы С. Атамбеков атындагы жалпы билим берүү мектебинде башталгыч класстын мугалими болуп эмгектенем.",
    "Сабактарымда интерактивдүү усулдарды, практикалык тапшырмаларды, санариптик ресурстарды жана оюн технологияларын колдонуп, окуучулардын өз алдынча ой жүгүртүүсүн, функционалдык сабаттуулугун жана чыгармачылык жөндөмүн өнүктүрөм."
  ],
  whyTeacher: "Апам да башталгыч класстын мугалими болгон. Анын эмгекчилдиги жана балдарга болгон мээрими мен үчүн бала кезимден үлгү болду — анын жолун улантуу мен үчүн сыймык.",


  /* ---------- Педагогикалык философия ---------- */
  philosophy: {
    quote: "Билим берүү — маалымат берүү гана эмес, баланын келечегине канат бүтүрүү.",
    lead: "Мен үчүн ийгиликтүү сабак — окуучу жаңы билим алган гана эмес, өзүнүн мүмкүнчүлүгүнө ишенген, суроо берүүдөн коркпогон, үйрөнүүгө кызыккан жана жетишкендигине кубанган сабак.",
    origin: "Мугалимдик — жүрөктүн тандоосу, баланын келечегине жасалган салым.",
    principles: [
      {
        icon: "seed",
        title: "Ар бир баланын жеке өнүгүүсү",
        text: "Окуучунун билим деңгээлин, кабыл алуу темпин жана кызыгуусун эске алып, дифференцияланган тапшырмаларды берем. Негизги принцибим — «Түшүнбөй калган тема болбошу керек»."
      },
      {
        icon: "sparkles",
        title: "Чыгармачыл ой жүгүртүү",
        text: "«Каармандын ордуна мен болсом...», «Окуяны улант», «Жандуу китеп» сыяктуу тапшырмалар аркылуу балдар өз идеясын жаратып, сахналаштырып, элестетүүгө үйрөнүшөт."
      },
      {
        icon: "users",
        title: "Окуучуга багытталган окутуу",
        text: "Окуучу даяр маалыматты гана кабыл албай, сабактын активдүү катышуучусу болот: суроо берет, изденет, талкуулайт жана өзү жыйынтык чыгарат."
      },
      {
        icon: "brain",
        title: "Сынчыл ой жүгүртүү",
        text: "Эрежени жаттатпай, мисалдан эрежеге өтөбүз: байкайбыз, салыштырабыз, далилдейбиз. Венн диаграммасы, «Балык скелети», «Эки көз караш» талкуусу ушуга кызмат кылат."
      },
      {
        icon: "heart",
        title: "Ишеним жана мотивация",
        text: "Баланын чакан жетишкендигин да өз убагында байкап, колдоп турам. «Ката — үйрөнүүнүн бир бөлүгү» — сабакта жаңылышуудан коркпогон жагымдуу чөйрө түзөм."
      },
      {
        icon: "compass",
        title: "Заманбап билим берүү усулдары",
        text: "5Е модели, STEAM, долбоордук жана проблемалык окутуу, «тескери класс», критериалдык жана формативдик баалоо — ар бир сабактын максатына жараша тандалат."
      }
    ]
  },

  /* ---------- Кесиптик жол (timeline) ---------- */
  journey: [
    { year: "1999", type: "education", title: "Педагогикалык билимге алгачкы кадам",
      text: "Молдобасан атындагы орто мектепти аяктап, Нарын мамлекеттик университетинин табигый-гуманитардык факультетинин педагогика бөлүмүнө тапшырган." },
    { year: "2004", type: "career", title: "Мугалимдик эмгек жолунун башталышы",
      text: "Башталгыч класстын мугалими квалификациясына ээ болуп, Кадыралы айылындагы С. Атамбеков атындагы жалпы билим берүү мектебинде иштей баштаган." },
    { year: "2010", type: "award", title: "«Жыл мугалими — 2010»",
      text: "Райондук кароо-сынакта I орун, республикалык турда III орун. Билим берүү жана илим министрлигинин III даражадагы диплому жана ноутбук менен сыйланган. Нарын облусунда «Жылдын мыкты мугалими» деп табылган." },
    { year: "2018", type: "recognition", title: "«Ак-Талаа айымдары» китеби",
      text: "Эмгек жолу жана коомдук ишмердүүлүгү «Ак-Талаа айымдары» китебине киргизилген." },
    { year: "2020", type: "training", title: "Квалификацияны жогорулатуу курсу",
      text: "С. Нааматов атындагы НМУнун педагогикалык кадрлардын квалификациясын жогорулатуу борборунда башталгыч класстардын мугалимдери үчүн курс — активдүү катышканы үчүн грамота." },
    { year: "2020 — 2021", type: "award", title: "«Санариптик педагогика»",
      text: "Видеосабактар сынагында райондук жана облустук баскычтарда I орун, республикалык этаптын катышуучусу. Баш байге жана министрликтин ыраазычылык каты." },
    { year: "2021 — 2024", type: "training", title: "Квалификацияны жогорулатуу",
      text: "РИПКиППРдин курстары: дифференцияланган окутуу, математиканы окутуу методикасы (144 саат), коррективдүү окутуу, МКТ жана инновациялык педагогикалык технологиялар." },
    { year: "2022", type: "award", title: "«Санарип мугалим Дубай — 3»: баш байге",
      text: "Республикалык сынактын баш байгеси — Дубай шаарына жолдомо. Ошол эле жылы «Биринчи мугалим» республикалык конкурсунун финалисти болгон." },
    { year: "2023", type: "award", title: "«Креативдүү мугалим»",
      text: "Ташкент шаарына жолдомо. Кыргызстан педагогдор коомунун Ардак грамотасы жана «Мыкты сабак» наамы." },
    { year: "2025", type: "award", title: "Облустук деңгээлдеги таануу",
      text: "КР Президентинин Нарын облусундагы ыйгарым укуктуу өкүлүнүн Ардак грамотасы." },
    { year: "2026", type: "career", title: "«Педагогикалык иш тажрыйба» жыйнагы",
      text: "23 жылдык тажрыйба, автордук ыкмалар жана усулдук топтомдор бир жыйнакка топтолгон." }
  ],

  /* ---------- Окутуу методикасы ---------- */
  methods: {
    featured: [
      { icon: "message", title: "Интерактивдүү окутуу",
        text: "Окуучулар сабакка активдүү катышып, пикир алмашат.",
        examples: ["Мээге чабуул", "Кластер", "Венн диаграммасы", "БББ таблицасы", "INSERT", "Синквейн"] },
      { icon: "puzzle", title: "Билим берүүчү оюндар",
        text: "Оюн элементтери аркылуу кайталоо жана бекемдөө кызыктуу өтөт.",
        examples: ["«Сөз чынжыры»", "«Эреже детективи»", "«Сандык поезд»", "«Көбөйтүү фабрикасы»"] },
      { icon: "flask", title: "STEAM жана изилдөө",
        text: "Илим, технология, инженерия, искусство жана математиканы айкалыштырам.",
        examples: ["5Е модели", "Изилдөөчүлүк окутуу", "«Фигуралар шаарчасы»", "Bilim STEM"] },
      { icon: "users", title: "Топтук жана жуптук иш",
        text: "Кызматташууга, угууга жана биргелешип жыйынтык чыгарууга үйрөтөт.",
        examples: ["«Эки көз караш»", "Жупта кезектешип окуу", "«Жуптук мугалим»", "Галереяны кыдыруу"] },
      { icon: "monitor", title: "Санариптик ресурстар",
        text: "Салттуу сабакты онлайн ресурстар менен айкалыштырам (аралаш окутуу).",
        examples: ["iBilim", "MozaWeb", "LearningApps", "Google Classroom"] },
      { icon: "palette", title: "Чыгармачыл тапшырмалар",
        text: "Окуучу окуган чыгармасын жаңыча элестетип, сахнага чыгарат.",
        examples: ["«Жандуу китеп»", "«Окуяны улант»", "«Китептин жарнамасы»", "«Сыйкырдуу микрофон»"] },
      { icon: "target", title: "Компетенттүүлүккө негизделген окутуу",
        text: "Билимди турмушта колдонуу: өлчөө, убакыт, акча эсептөө, турмуштук маселелер.",
        examples: ["Функционалдык сабаттуулук", "Критериалдык баалоо", "Формативдик баалоо", "Кейс-стади"] }
    ],
    signature: {
      title: "«Баалуулук — аракет — рефлексия»",
      subtitle: "Тарбиялык иштеги автордук алгоритм",
      steps: [
        { title: "Көр", text: "Байкайт, сүрөттөйт, эмне болуп жатканын айтат." },
        { title: "Ойлон", text: "«Эмне үчүн?», «Кимге кандай таасир этти?» деп суроо берет." },
        { title: "Танда", text: "Жакшы аракеттин жолун өзү тандайт." },
        { title: "Аткар", text: "Тандалган жакшы аракетти иш жүзүндө аткарат." },
        { title: "Ой бөлүш", text: "«Эмне үйрөндүм? Кийинкиде эмне кылам?»" }
      ]
    },
    authorTechniques: [
      { title: "«Тандоо менюсу»", text: "Деңгээлдик карточкалар менен кошумча тапшырмаларды окуучу өзү тандайт." },
      { title: "«Микро-түшүндүрмө»", text: "Кыйын тема башка ракурстан кайра түшүндүрүлөт; «Жуптук мугалим» менен бекемделет." },
      { title: "«Кадамдык навигатор»", text: "Жай өздөштүргөн балага кадам-кадам колдоо: «мен жасай алам» деген ишеним пайда болот." },
      { title: "«Ийгилик тепкичи»", text: "Критериалдык рубрика: баалоо жазалоо эмес, өнүктүрүү куралы." }
    ],
    allMethods: [
      "5Е модели", "STEAM технологиясы", "Интерактивдүү окутуу", "Долбоордук окутуу",
      "Проблемалык окутуу", "Оюн аркылуу окутуу", "Топтук иштөө", "Жуптук иштөө",
      "Дифференцияланган окутуу", "Инсанга багытталган окутуу", "Критериалдык баалоо",
      "Формативдик баалоо", "Изилдөөчүлүк окутуу", "Аралаш окутуу", "Flipped Classroom",
      "Кейс-стади", "Санариптик окутуу"
    ]
  },

  /* ---------- Сабактар жана окуу материалдары ----------
     subject — чыпкалоо үчүн колдонулат.
     link — сабакка, презентацияга, PDFке же видеого шилтеме. */
  lessons: [
    { subject: "Кыргыз тили", grade: "3-класс", type: "Таркатма материал",
      title: "Эрежелерди өздөштүрүү, жазуу сабаттуулугу жана сулуу кол жазма",
      description: "Предметтик эрежелер, «Ката тап — оңдо», «Эстеп жаз», каллиграфиялык көнүгүүлөр жана үч иш баракчасы камтылган топтом.",
      image: "", imageHint: "images/lessons/kyrgyz-tili.webp", link: "", linkLabel: "PDF ачуу" },
    { subject: "Адабий окуу", grade: "3-класс", type: "Методикалык топтом",
      title: "Шар окуу методикасы",
      description: "Шар окуунун төрт этабы, «Жупта кезектешип окуу», «Маанилик бөлүктөр менен окуу», «Кичинекей бакча» иш баракчасы жана баалоо критерийлери.",
      image: "", imageHint: "images/lessons/shar-okuu.webp", link: "", linkLabel: "PDF ачуу" },
    { subject: "Адабий окуу", grade: "3-класс", type: "Сабак",
      title: "Тегерек стол жана ораторлук чеберчилик",
      description: "«Менин оюм — менин далилим», «Каарманга суроо», «Кичинекей чечен», «Бир мүнөттүк баяндама» жана жомокту сахналаштыруу.",
      image: "", imageHint: "images/lessons/adabiy-okuu.webp", link: "", linkLabel: "Сабакты көрүү" },
    { subject: "Математика", grade: "3-класс", type: "Таркатма материал",
      title: "«Математикалык саякат»",
      description: "Көбөйтүү жана бөлүү, оозеки эсептөө, логикалык тапшырмалар, геометриялык фигуралар жана турмуштук мазмундагы маселелер. Өзүн-өзү баалоо — «Светофор».",
      image: "", imageHint: "images/lessons/matematika-sayakat.webp", link: "", linkLabel: "PDF ачуу" },
    { subject: "Математика", grade: "3-класс", type: "Иш баракчасы",
      title: "«Кичинекей изилдөөчүлөр»",
      description: "Беш бөлүмдөн турган таркатма: эсептөө көндүмдөрү, маселе чыгаруу, логикалык ой жүгүртүү, геометрия, чоңдуктар жана өлчөө.",
      image: "", imageHint: "images/lessons/kichinekey-izildoochuler.webp", link: "", linkLabel: "PDF ачуу" },
    { subject: "Мекен таануу", grade: "3-класс", type: "Сабак",
      title: "Экскурсиялык сабак: Кадыралы — Бишкек",
      description: "«Санарип мугалим Дубай — 3» сынагынын тапшырмасы: тарыхый жайлар, эстеликтер жана музейлер менен таанышуу аркылуу класстан тышкары сабак.",
      image: "images/students/bishkek-ala-too-ayanty.webp", imageHint: "", link: "", linkLabel: "Видеону көрүү" },
    { subject: "Мекен таануу", grade: "3-класс", type: "Методикалык топтом",
      title: "Окуучулар менен жекече иштөө",
      description: "Дифференцияланган тапшырмалар («Өсүмдүктөрдүн өсүшү»), калыптандыруучу баалоо, жеке өнүгүү картасы жана прогрессти салыштыруу баракчасы.",
      image: "", imageHint: "images/lessons/jekeche-ish.webp", link: "", linkLabel: "PDF ачуу" },
    { subject: "Тарбиялык иш", grade: "1–4-класс", type: "Сценарий",
      title: "Тарбиялык иштер: жылдык план жана сценарийлер",
      description: "«Менин Мекеним — менин сыймыгым», «Китеп — менин досум», «Жашыл из», «Жакшылык жылнамасы» жана башка тарбиялык сааттар.",
      image: "", imageHint: "images/lessons/tarbiyalyk.webp", link: "", linkLabel: "Сценарийди ачуу" }
  ],

  /* ---------- Окуучулардын жетишкендиктери ----------
     Эскертүү: ойдон чыгарылган жыйынтыктар жок. "[...]" орундарын
     чыныгы маалымат менен толтуруңуз же картаны өчүрүңүз. */
  students: {
    note: "Бул — окуучунун аракети, үй-бүлөнүн колдоосу жана мугалимдер жамаатынын бириккен ийгилиги.",
    graduates: [
      { name: "Бообеков А.", text: "ЖРТдан жогорку упай алып, чет өлкөдө билим алууда." },
      { name: "Каарманов Самат", text: "Салбуурун федерациясынын катчысы, Ак-Талаа биримдигинин Жаштар канатынын төрагасы." },
      { name: "Башка бүтүрүүчүлөр", text: "Дизайнер, аткаруучу, тамада жана башка багыттарда өз ордун табууда." }
    ],
    items: [
      { category: "Окуучулардын долбоору", title: "Кадыралыдан Бишкекке таанып-билүү сапары",
        text: "Окуучулар тарыхый жайлар, эстеликтер жана музейлер менен таанышып, окуу китебиндеги маалыматты турмуш менен байланыштырышты.",
        image: "images/students/taanyp-biluu-sapary.webp", imageHint: "" },
      { category: "Иш-чара", title: "23-апрель — Бүткүл дүйнөлүк китеп күнү",
        text: "Окуучулар китеп күнүнө даярдаган иштери менен.",
        image: "images/students/kitep-kunu-23-aprel.webp", imageHint: "" },
      { category: "Сынак", title: "«Сулуу кол жазма» предметтик конкурсу",
        text: "Окуучулардын кызыгуусун арттыруу үчүн уюштурулган класстык конкурс. [Жеңүүчүлөрдү жана жылын жазыңыз.]",
        image: "", imageHint: "images/students/suluu-kol-jazma.webp" }
    ]
  },

  /* ---------- Санарип мугалим ---------- */
  digital: {
    lead: "Технологияны колдонуу өз алдынча максат эмес — билимди терең өздөштүрүүгө кызмат кылган ыкма.",
    highlights: [
      { value: "2022", label: "«Санарип мугалим Дубай — 3» баш байгеси" },
      { value: "2020", label: "«Санариптик педагогика» баш байгеси" },
      { value: "25+", label: "Сабакта колдонулган санариптик платформа" }
    ],
    practices: [
      { icon: "layers", title: "Интерактивдүү ресурстар",
        text: "Wordwall, LearningApps жана Liveworksheets аркылуу дал келтирүү, сөз табуу жана викторина тапшырмалары.",
        image: "", imageHint: "images/digital/interactive.webp", link: "" },
      { icon: "monitor", title: "Санариптик презентациялар",
        text: "Canva жана Genially менен чыгармалардын каармандарынын карталары, окуянын схемалары жана плакаттар.",
        image: "", imageHint: "images/digital/presentation.webp", link: "" },
      { icon: "qr", title: "QR-код менен окуу",
        text: "Таркатма материалдарга QR-код кошулуп, окуучу видео же интерактивдүү тапшырмага дароо өтөт.",
        image: "", imageHint: "images/digital/qr-activity.webp", link: "" },
      { icon: "check", title: "Онлайн тесттер",
        text: "Kahoot!, Wayground жана Baamboozle аркылуу түшүнүүнү тез текшерип, дароо кайтарым байланыш берем.",
        image: "", imageHint: "images/digital/quiz.webp", link: "" }
    ],
    ai: {
      title: "Жасалма интеллектти жоопкерчилик менен колдонуу",
      text: "BilimAi сыяктуу санариптик жана жасалма интеллект куралдарын мугалимдин ишин жеңилдетүүчү жардамчы катары гана карайм. Технология мугалимдин ордун баспайт: тапшырманы окуучунун жашына ылайыкташтырып, маалыматтын тууралыгын текшерип, баланын өз алдынча ой жүгүртүүсүн биринчи орунга коём."
    },
    tools: [
      { group: "Билим берүү платформалары", items: [
        { name: "iBilim", url: "https://ibilim.edu.gov.kg/", use: "Башталгыч класстарга электрондук материалдар" },
        { name: "Билим дүйнөсү", url: "https://bilim.gov.kg/", use: "Билим берүү материалдары" },
        { name: "Bilim STEM", url: "https://bilimstem.kg/", use: "STEM ресурстары" },
        { name: "BilimAi", url: "https://bilimai.kg/", use: "Санариптик жана ЖИ куралдары" },
        { name: "Санарип кампа", url: "https://stem.edu.gov.kg/", use: "Табигый илимдер жана математика" },
        { name: "MozaWeb", url: "https://mozaweb.kg/", use: "3D моделдер жана анимациялар" }
      ]},
      { group: "Оюн жана тест", items: [
        { name: "Wordwall", url: "https://wordwall.net/", use: "Интерактивдүү оюндар" },
        { name: "Kahoot!", url: "https://kahoot.com/", use: "Викторина-жарыштар" },
        { name: "Wayground", url: "https://wayground.com/", use: "Онлайн тесттер жана баалоо" },
        { name: "LearningApps", url: "https://learningapps.org/", use: "Дидактикалык оюндар" },
        { name: "Educaplay", url: "https://www.educaplay.com/", use: "Кроссворд, викторина" },
        { name: "Baamboozle", url: "https://www.baamboozle.com/", use: "Топтук оюндар" },
        { name: "Quizlet", url: "https://quizlet.com/", use: "Окуу карточкалары" }
      ]},
      { group: "Презентация жана көргөзмө", items: [
        { name: "Canva", url: "https://www.canva.com/", use: "Презентация, плакат, карточка" },
        { name: "Genially", url: "https://genially.com/", use: "Интерактивдүү презентация" },
        { name: "Prezi", url: "https://prezi.com/", use: "Визуалдык презентация" },
        { name: "Padlet", url: "https://padlet.com/", use: "Виртуалдык такта" },
        { name: "Google Slides", url: "https://www.google.com/slides/about/", use: "Биргелешкен презентация" }
      ]},
      { group: "Окуучунун өнүгүүсү", items: [
        { name: "Khan Academy", url: "https://www.khanacademy.org/", use: "Математика жана башка предметтер" },
        { name: "YouTube", url: "https://www.youtube.com/", use: "Билим берүүчү видеолор" },
        { name: "Liveworksheets", url: "https://www.liveworksheets.com/", use: "Интерактивдүү иш баракчалар" },
        { name: "Nearpod", url: "https://www.nearpod.com/", use: "Интерактивдүү сабактар" },
        { name: "Google Classroom", url: "https://classroom.google.com/", use: "Үй тапшырмасы жана кайтарым байланыш" }
      ]}
    ],
    subjectMap: [
      { subject: "Кыргыз тили", tools: "Wordwall, LearningApps, iBilim" },
      { subject: "Адабий окуу", tools: "Canva, YouTube, Padlet" },
      { subject: "Математика", tools: "Khan Academy, Wordwall, Bilim STEM" },
      { subject: "Мекен таануу", tools: "MozaWeb, YouTube, Bilim STEM" }
    ]
  },

  /* ---------- Сыйлыктар жана сертификаттар ----------
     category: "Сынак" | "Грамота" | "Ыраазычылык кат" | "Коомдук таануу" | "Квалификация"
     image — документтин сүрөтү (images/certificates/…webp); кичине нускасы
     ошол эле аталыштагы "-sm.webp" файлы. w/h — сүрөттүн өлчөмү.
     file  — түп нускасына шилтеме (PDF ж.б.), болбосо бош калтырыңыз. */
  certificates: [
    { year: 2026, category: "Коомдук таануу", title: "«Камкор ата-эне» — ыраазычылык",
      issuer: "Сүйүнбек Атамбеков атындагы жалпы билим берүү мектеби",
      image: "images/certificates/2026-kamkor-ata-ene.webp", w: 2000, h: 1378, file: "" },
    { year: 2025, category: "Грамота", title: "Ардак грамота",
      issuer: "КР Президентинин Нарын облусундагы ыйгарым укуктуу өкүлү",
      image: "images/certificates/2025-ardak-gramota-prezident-okulu.webp", w: 1400, h: 2000, file: "" },
    { year: 2024, category: "Квалификация", title: "«Башталгыч мектепте инновациялык педагогикалык технологиялар» — 72 саат",
      issuer: "РИПКиППР; «Роза Отунбаеванын демилгеси» фонду",
      image: "images/certificates/2024-sertifikat-innovaciyalyk-tehnologiyalar.webp", w: 2000, h: 1395, file: "" },
    { year: 2024, category: "Квалификация", title: "«Маалыматтык-коммуникациялык технологиялар окуу процессинде» — 72 саат",
      issuer: "РИПКиППР; «EdNet» агенттиги",
      image: "images/certificates/2024-sertifikat-mkt.webp", w: 2000, h: 1384, file: "" },
    { year: 2024, category: "Сынак", title: "«Биринчи мугалим» 12-жалпы республикалык сынагынын катышуучусу — күбөлүк",
      issuer: "Санжарбек Данияровдун фонду",
      image: "images/certificates/2024-birinchi-mugalim-12-kubolyk.webp", w: 2000, h: 1393, file: "" },
    { year: 2023, category: "Грамота", title: "Ардак грамота — көп жылдык үзүрлүү эмгеги үчүн",
      issuer: "КР Билим берүү жана илим министрлиги",
      image: "images/certificates/2023-ardak-gramota-ministrlik.webp", w: 1406, h: 2000, file: "" },
    { year: 2023, category: "Грамота", title: "Ардак грамота",
      issuer: "«Кыргызстан педагогдор коому»",
      image: "images/certificates/2023-ardak-gramota-pedagogdor-koomu.webp", w: 1932, h: 1328, file: "" },
    { year: 2023, category: "Сынак", title: "«Мыкты сабак — 2023» — «Мыкты класс жетекчи — 2023» кароо-сынагынын диплому",
      issuer: "«Мугалим» илимий-педагогикалык журналы",
      image: "images/certificates/2023-mykty-sabak-diplom.webp", w: 1404, h: 2000, file: "" },
    { year: 2023, category: "Сынак", title: "«Мыкты класс жетекчи — 2023» онлайн кароо-сынагына катышканын тастыктама",
      issuer: "«Мугалим» илимий-педагогикалык журналы",
      image: "images/certificates/2023-mykty-klass-jetekchi-tastyktama.webp", w: 2000, h: 1373, file: "" },
    { year: 2023, category: "Сынак", title: "«Креативдүү мугалим — 2023» — Ташкент шаарына жолдомо",
      issuer: "«Аян» окуу борбору",
      image: "images/certificates/2023-kreativduu-mugalim-tashkent.webp", w: 2000, h: 1442, file: "" },
    { year: 2023, category: "Сынак", title: "«Санарип мугалим — 2023» республикалык долбоору — Алматы",
      issuer: "«Санарип мугалим» долбоору",
      image: "images/certificates/2023-sanarip-mugalim-almaty.webp", w: 1948, h: 1480, file: "" },
    { year: 2023, category: "Квалификация", title: "«Коррективдүү окутуу» — 72 саат",
      issuer: "РИПКиППР; Айыл муниципалитеттерин өнүктүрүү борбору",
      image: "images/certificates/2023-sertifikat-korrektivduu-okutuu.webp", w: 2000, h: 1403, file: "" },
    { year: 2023, category: "Квалификация", title: "Башталгыч класстарда математиканы окутуу методикасы — 144 саат",
      issuer: "РИПКиППР; USAID",
      image: "images/certificates/2023-sertifikat-matematika-metodika.webp", w: 2000, h: 1405, file: "" },
    { year: 2022, category: "Сынак", title: "«Биринчи мугалим — 2021» жалпы республикалык сынагы — I турдун жеңүүчүсү",
      issuer: "Санжарбек Данияровдун фонду",
      image: "images/certificates/2022-birinchi-mugalim-i-tur.webp", w: 1840, h: 1280, file: "" },
    { year: 2022, category: "Ыраазычылык кат", title: "Ыраазычылык кат — «Биринчи мугалим» кароо-сынагында байгелүү орун",
      issuer: "Ак-Талаа райондук билим берүү бөлүмү",
      image: "images/certificates/2022-yraazychylyk-kat-birinchi-mugalim.webp", w: 2000, h: 1391, file: "" },
    { year: 2022, category: "Сынак", title: "«Санарип мугалим» республикалык сынагы — 1-орун, Дубай шаарына жолдомо",
      issuer: "Санарип академиясы",
      image: "images/certificates/2022-sanarip-mugalim-1-orun-dubai.webp", w: 2000, h: 1520, file: "" },
    { year: 2022, category: "Грамота", title: "«Санарип мугалим Дубай» республикалык сынагынын грамотасы",
      issuer: "Санарип академиясы, ОсОО «IT School»",
      image: "images/certificates/2022-sanarip-mugalim-dubai-gramota.webp", w: 2000, h: 1418, file: "" },
    { year: 2022, category: "Ыраазычылык кат", title: "Ыраазычылык кат",
      issuer: "«Жогорку май» коомдук бирикмеси",
      image: "images/certificates/2022-yraazychylyk-kat-jogorku-may.webp", w: 1932, h: 1380, file: "" },
    { year: 2021, category: "Квалификация", title: "Башталгыч мектепте окууга жана жазууга дифференцияланган жана интеграцияланган окутуу — 72 саат",
      issuer: "РИПКиППР; USAID «Окуу керемет»",
      image: "images/certificates/2021-sertifikat-differenciyalangan-okutuu.webp", w: 2000, h: 1394, file: "" },
    { year: 2021, category: "Ыраазычылык кат", title: "Ыраазычылык кат — кызы Айназиктин ийгиликтери үчүн",
      issuer: "Ак-Талаа райондук билим берүү бөлүмү",
      image: "images/certificates/2021-yraazychylyk-kat-aynazik.webp", w: 1920, h: 1328, file: "" },
    { year: 2020, category: "Сынак", title: "«Санариптик педагогика — 2020» — баш байге, диплом",
      issuer: "КР Билим берүү жана илим министрлиги; Ак-Талаа райондук билим берүү бөлүмү",
      image: "images/certificates/2020-sanariptik-pedagogika-bash-bayge.webp", w: 1416, h: 2000, file: "" },
    { year: 2020, category: "Сынак", title: "«Санариптик педагог» конкурсунун жеңүүчүсү — курорттук эс алууга жолдомо",
      issuer: "Билим жана илим кызматкерлер профсоюзунун Ак-Талаа райондук комитети",
      image: "images/certificates/2020-sanariptik-pedagog-sertifikat.webp", w: 2000, h: 1424, file: "" },
    { year: 2020, category: "Ыраазычылык кат", title: "Ыраазычылык кат — «Санариптик педагогика» сынагы",
      issuer: "КР Билим берүү жана илим министрлиги",
      image: "images/certificates/2020-yraazychylyk-kat-ministrlik.webp", w: 1453, h: 2000, file: "" },
    { year: 2020, category: "Грамота", title: "Ардак грамота — мугалимдердин кесиптик майрамына карата",
      issuer: "КР Билим берүү жана илим министрлиги; Нарын облустук усулдук билим берүү борбору",
      image: "images/certificates/2020-ardak-gramota-naryn-oblustuk.webp", w: 1421, h: 2000, file: "" },
    { year: 2020, category: "Грамота", title: "Грамота — квалификацияны жогорулатуу курсунда активдүү катышканы үчүн",
      issuer: "С. Нааматов атындагы НМУнун педагогикалык кадрлардын квалификациясын жогорулатуу борбору",
      image: "images/certificates/2020-gramota-nmu-kurs.webp", w: 1383, h: 2000, file: "" },
    { year: 2020, category: "Квалификация", title: "Сертификат № 313 — башталгыч класстардын мугалимдери үчүн 72 сааттык курс",
      issuer: "С. Нааматов атындагы НМУнун квалификацияны жогорулатуу борбору",
      image: "images/certificates/2020-sertifikat-313-nmu.webp", w: 2000, h: 1401, file: "" },
    { year: 2020, category: "Квалификация", title: "«Башталгыч мектепте окуу сабактарындагы позитивдүү тартип» тренинги",
      issuer: "USDA «Билим берүү жана балдардын тамактануусу үчүн азык-түлүк» программасы, Mercy Corps",
      image: "images/certificates/2020-sertifikat-pozitivdik-tartip.webp", w: 2000, h: 1411, file: "" },
    { year: 2019, category: "Коомдук таануу", title: "«Намыстуу ата-эне» наамы",
      issuer: "С. Атамбеков атындагы жалпы билим берүү мектеби",
      image: "images/certificates/2019-namystuu-ata-ene.webp", w: 1920, h: 1344, file: "" },
    { year: 2018, category: "Коомдук таануу", title: "«Ак-Талаа айымдары» китеби",
      issuer: "Ак-Талаа райондук мамлекеттик администрациясы",
      image: "images/certificates/2018-ak-talaa-ayimdary-kitep.webp", w: 1376, h: 1936, file: "" },
    { year: 2018, category: "Коомдук таануу", title: "«Ак-Талаа айымдары» — китептеги макала",
      issuer: "Ак-Талаа райондук мамлекеттик администрациясы",
      image: "images/certificates/2018-ak-talaa-ayimdary-makala.webp", w: 2000, h: 1402, file: "" },
    { year: 2018, category: "Коомдук таануу", title: "Ыраазычылык кат — ата-энелерге",
      issuer: "С. Атамбеков атындагы жалпы билим берүү мектеби",
      image: "images/certificates/2018-yraazychylyk-kat-ata-ene.webp", w: 2000, h: 1419, file: "" },
    { year: 2012, category: "Грамота", title: "Грамота — окуу-тарбия ишине кошкон салымы үчүн",
      issuer: "С. Атамбеков атындагы жалпы билим берүү мектеби",
      image: "images/certificates/2012-gramota-mektep.webp", w: 1384, h: 2000, file: "" },
    { year: 2010, category: "Сынак", title: "«Жылдын мыкты мугалими — 2010» — III даражадагы диплом",
      issuer: "КР Билим берүү жана илим министрлиги, Бишкек шаары",
      image: "images/certificates/2010-diplom-jyldyn-mykty-mugalimi-iii-daraja.webp", w: 1402, h: 2000, file: "" },
    { year: 2010, category: "Сынак", title: "«Мыкты мугалим» номинациясынын диплому",
      issuer: "Ак-Талаа райондук мамлекеттик администрациясы жана райондук кеңеш",
      image: "images/certificates/2010-mykty-mugalim-nominaciya.webp", w: 1355, h: 2000, file: "" },
    { year: 2010, category: "Сынак", title: "«Жылдын мыкты мугалими» конкурсу — I орун",
      issuer: "Ак-Талаа райондук мамлекеттик администрациясы жана райондук кеңеш",
      image: "images/certificates/2010-jyldyn-mykty-mugalimi-1-orun.webp", w: 1054, h: 1492, file: "" },
    { year: 2010, category: "Коомдук таануу", title: "«Жылдын мыкты инсаны» — диплом",
      issuer: "«Кыргыз Туусу» гезити",
      image: "images/certificates/2010-kyrgyz-tuusu-jyldyn-mykty-insany.webp", w: 2000, h: 1397, file: "" },
    { year: 2010, category: "Коомдук таануу", title: "«Эңсеген максатына жеткен жаш педагог» — гезиттеги макала",
      issuer: "Гезит",
      image: "images/certificates/2010-gazeta-jash-pedagog.webp", w: 1420, h: 2000, file: "" },
    { year: 2022, category: "Сынак", title: "«Жылдын мыкты мугалими» — номинация жана медаль",
      issuer: "«Насаатчы» эл аралык коомдук фонду",
      image: "", file: "" },
    { year: 2020, category: "Сынак", title: "«Санарип мугалим — 2020» — номинация",
      issuer: "С. Атамбеков атындагы жалпы билим берүү мектеби",
      image: "", file: "" },
    { year: 2010, category: "Грамота", title: "«Жылдын мыкты мугалими» — Ардак грамота",
      issuer: "Ак-Талаа райондук билим берүү бөлүмү",
      image: "", file: "" },
    { year: 2010, category: "Сынак", title: "«Жылдын мыкты мугалими» — номинация",
      issuer: "С. Атамбеков атындагы жалпы билим берүү мектеби",
      image: "", file: "" }
  ],

  /* ---------- Сүрөт галереясы ----------
     Ар бир сүрөттүн кичине нускасы ошол эле аталыштагы "-sm.webp" файлы.
     group — бөлүмчөнүн ачкычы (төмөнкү groups тизмесинен). */
  gallery: {
    groups: [
      { key: "lessons", label: "Сабак учурунда" },
      { key: "students", label: "Окуучулар менен" },
      { key: "events", label: "Иш-чаралар" },
      { key: "school", label: "Мектеп турмушу" },
      { key: "professional", label: "Кесиптик ишмердүүлүк" },
      { key: "awards", label: "Сыйлоо учурлары" }
    ],
    items: [
      { group: "lessons", image: "images/lessons/cifralar-sabagy.webp", w: 1040, h: 480, caption: "«Цифралар. Цифралардын аттары» сабагы" },
      { group: "lessons", image: "images/lessons/besh-sanyn-sabagy.webp", w: 1040, h: 480, caption: "«Беш» — сандар менен таанышуу" },
      { group: "lessons", image: "images/lessons/interaktivduu-takta.webp", w: 1040, h: 480, caption: "Интерактивдүү тактада тапшырма" },
      { group: "lessons", image: "images/lessons/matematika-taktada.webp", w: 1032, h: 774, caption: "Математика: тактада эсептөө" },
      { group: "lessons", image: "images/lessons/matematika-korsotmo-kuraldar.webp", w: 899, h: 1600, caption: "Математика: көрсөтмө куралдар менен эсептөө" },
      { group: "lessons", image: "images/lessons/noutbuk-menen-ish.webp", w: 1600, h: 899, caption: "Окуучулар ноутбук менен иштөөдө" },
      { group: "lessons", image: "images/lessons/toptuk-ish.webp", w: 1600, h: 737, caption: "Топтук иш" },
      { group: "lessons", image: "images/lessons/sabak-proektor-menen.webp", w: 1600, h: 899, caption: "Сабак учурунда" },
      { group: "lessons", image: "images/lessons/prezentaciya-menen-sabak.webp", w: 1080, h: 810, caption: "Сабакта презентация менен иштөө" },
      { group: "lessons", image: "images/lessons/taktada-suroter-menen.webp", w: 1600, h: 899, caption: "Тактада сүрөттөр менен иштөө" },
      { group: "lessons", image: "images/lessons/okuuchular-sabakta.webp", w: 497, h: 1080, caption: "Окуучулар сабакта" },
      { group: "lessons", image: "images/lessons/klass-sabakta.webp", w: 1600, h: 1200, caption: "Класс сабакта" },
      { group: "lessons", image: "images/lessons/klass-sabakta-2.webp", w: 1600, h: 899, caption: "Окуучулар менен сабакта" },
      { group: "students", image: "images/students/bishkek-ala-too-ayanty.webp", w: 1080, h: 810, caption: "Бишкек, Ала-Тоо аянты — таанып-билүү сапары" },
      { group: "students", image: "images/students/taanyp-biluu-sapary.webp", w: 1080, h: 810, caption: "Таанып-билүү сапары" },
      { group: "students", image: "images/students/sapar-uchurunda.webp", w: 1600, h: 899, caption: "Сапар учурунда" },
      { group: "students", image: "images/students/kitep-kunu-23-aprel.webp", w: 1020, h: 574, caption: "23-апрель — Бүткүл дүйнөлүк китеп күнү" },
      { group: "students", image: "images/students/kitep-kunu-okuuchulardyn-ishteri.webp", w: 1600, h: 899, caption: "Китеп күнү: окуучулардын иштери" },
      { group: "students", image: "images/students/kitep-okuu.webp", w: 1600, h: 899, caption: "Окуучулар китеп окууда" },
      { group: "students", image: "images/students/uluttuk-kiyimchen-okuuchular.webp", w: 1600, h: 1200, caption: "Улуттук кийимчен окуучулар" },
      { group: "students", image: "images/students/klasstagy-mayram.webp", w: 1000, h: 563, caption: "Класстагы майрам" },
      { group: "students", image: "images/students/okuuchular-menen.webp", w: 1600, h: 901, caption: "Окуучулар менен" },
      { group: "students", image: "images/students/okuuchular-sertifikattary-menen.webp", w: 1600, h: 1200, caption: "Окуучулар сертификаттары менен" },
      { group: "students", image: "images/students/okuuchular-sertifikattary-menen-2.webp", w: 1600, h: 1200, caption: "Окуучулар сертификаттары менен" },
      { group: "students", image: "images/students/okuuchunu-syiloo.webp", w: 1600, h: 1200, caption: "Окуучуну сыйлоо" },
      { group: "events", image: "images/events/okuu-keremet.webp", w: 1020, h: 768, caption: "«Окуу керемет» иш-чарасы" },
      { group: "events", image: "images/events/okuu-keremet-ata-eneler.webp", w: 1280, h: 960, caption: "«Окуу керемет»: ата-энелер менен" },
      { group: "events", image: "images/events/synaktyn-juruushu.webp", w: 768, h: 1020, caption: "«Сынактын жүрүшү»" },
      { group: "events", image: "images/events/okuu-festivaly.webp", w: 1600, h: 1388, caption: "«Окуу фестивалы» — USDA жана Mercy Corps" },
      { group: "events", image: "images/events/aalam-jyldyzy-aytmatov.webp", w: 1080, h: 810, caption: "«Аалам жылдызы Ч. Айтматов» иш-чарасы" },
      { group: "events", image: "images/events/sahnalashtyruu.webp", w: 809, h: 1080, caption: "Сахналаштыруу" },
      { group: "events", image: "images/events/taazim-saga-alippe.webp", w: 1200, h: 1600, caption: "«Таазим сага, Алиппе!»" },
      { group: "events", image: "images/events/ayalzatka-taazim.webp", w: 1600, h: 1200, caption: "«Аялзатка таазим»" },
      { group: "events", image: "images/events/mayramdyk-linejka.webp", w: 899, h: 1600, caption: "Майрамдык линейкада сөз сүйлөө" },
      { group: "events", image: "images/events/mekteptegi-saltanat.webp", w: 899, h: 1600, caption: "Мектептеги салтанат" },
      { group: "events", image: "images/events/mugalim-2022.webp", w: 1200, h: 1600, caption: "«Мугалим — 2022» тасмалары менен" },
      { group: "events", image: "images/events/kesipteshter-mayramda.webp", w: 1156, h: 867, caption: "Кесиптештер майрамда" },
      { group: "events", image: "images/events/mugalimder-jyiyny.webp", w: 1600, h: 1200, caption: "Мугалимдер жыйыны" },
      { group: "events", image: "images/events/kosh-kelinizder.webp", w: 1600, h: 1200, caption: "«Кош келиңиздер!» — мектептеги жыйын" },
      { group: "events", image: "images/events/kooz-klass.webp", w: 1600, h: 899, caption: "Кооздолгон класста" },
      { group: "events", image: "images/events/mayramga-dayardyk.webp", w: 1032, h: 581, caption: "Майрамга даярдык" },
      { group: "events", image: "images/events/chygarmachyl-ustakana.webp", w: 810, h: 1080, caption: "Чыгармачыл устакана" },
      { group: "events", image: "images/events/mayramdyk-ish-chara.webp", w: 1080, h: 810, caption: "Майрамдык иш-чара" },
      { group: "events", image: "images/events/mugalimder-ish-charasy.webp", w: 1080, h: 810, caption: "Мугалимдер иш-чарасы" },
      { group: "school", image: "images/school/menin-klassym-4b-2023.webp", w: 758, h: 1080, caption: "«Менин классым» — 4 «Б» класс, 2023" },
      { group: "school", image: "images/school/predmettik-apta.webp", w: 1600, h: 1200, caption: "Предметтик апталык: «Мен жана дүйнө», «Кыргыз тили», «Математика»" },
      { group: "school", image: "images/school/kyrgyzstan-kartasy.webp", w: 1200, h: 1600, caption: "Мектептеги «Кыргызстан» картасынын жанында" },
      { group: "school", image: "images/school/mektep-koridoru.webp", w: 957, h: 1280, caption: "Мектепте майрамдык күн" },
      { group: "school", image: "images/school/klassta-kesiptesh-menen.webp", w: 748, h: 1000, caption: "Класста кесиптеш менен" },
      { group: "school", image: "images/school/kitep-menen.webp", w: 1363, h: 1600, caption: "Китеп менен" },
      { group: "school", image: "images/school/portret-mektep-aldynda.webp", w: 922, h: 1080, caption: "Мектептин алдында" },
      { group: "school", image: "images/school/portret.webp", w: 1003, h: 666, caption: "Портрет" },
      { group: "professional", image: "images/professional/sanarip-mugalim-dubai-manas-aeroportu.webp", w: 1080, h: 720, caption: "«Санарип мугалим — Дубай»: Манас эл аралык аэропорту" },
      { group: "professional", image: "images/professional/sanarip-mugalim-sapary.webp", w: 899, h: 1600, caption: "«Санарип мугалим» сапары" },
      { group: "professional", image: "images/professional/sanarip-mugalim-katyshuuchulary.webp", w: 1080, h: 789, caption: "«Санарип мугалим» катышуучулары" },
      { group: "professional", image: "images/professional/seminarda-soz-suiloo.webp", w: 1000, h: 748, caption: "Семинарда сөз сүйлөө" },
      { group: "professional", image: "images/professional/excel-boyuncha-test.webp", w: 748, h: 1000, caption: "«Таблицалык процессор Excel боюнча тест тапшыруу»" },
      { group: "professional", image: "images/professional/kmu-kesiptik-bilim-kluby.webp", w: 1600, h: 899, caption: "И. Арабаев атындагы КМУнун профессионалдык билим клубу" },
      { group: "professional", image: "images/professional/okuu-kursunda.webp", w: 1052, h: 780, caption: "Окуу курсунда" },
      { group: "professional", image: "images/professional/noutbuk-menen-kurs.webp", w: 1000, h: 748, caption: "Окуу курсу" },
      { group: "professional", image: "images/professional/trening-uchurunda.webp", w: 1600, h: 737, caption: "Тренинг учурунда" },
      { group: "professional", image: "images/professional/kompyuter-klassynda.webp", w: 774, h: 1032, caption: "Компьютер классында" },
      { group: "professional", image: "images/professional/seminar-flipchart.webp", w: 1600, h: 1200, caption: "Семинар: топтук иштин жыйынтыктары" },
      { group: "professional", image: "images/professional/seminardyn-katyshuuchulary.webp", w: 1600, h: 1200, caption: "Семинардын катышуучулары" },
      { group: "professional", image: "images/professional/treningde-toptuk-ish.webp", w: 1200, h: 1600, caption: "Тренингде топтук иш" },
      { group: "professional", image: "images/professional/kurstun-katyshuuchulary.webp", w: 1000, h: 748, caption: "Курстун катышуучулары" },
      { group: "professional", image: "images/professional/konferenciyada.webp", w: 1080, h: 1080, caption: "Конференцияда" },
      { group: "professional", image: "images/professional/kesipteshter-menen.webp", w: 1600, h: 739, caption: "Кесиптештер менен" },
      { group: "professional", image: "images/professional/kesiptesh-menen.webp", w: 607, h: 1080, caption: "Кесиптеш менен" },
      { group: "professional", image: "images/professional/okuu-bolmosundo.webp", w: 1000, h: 562, caption: "Окуу бөлмөсүндө кесиптештер менен" },
      { group: "professional", image: "images/professional/mugalimder-jamaaty.webp", w: 900, h: 1600, caption: "Мектептин мугалимдер жамааты" },
      { group: "professional", image: "images/professional/mugalimder-jamaaty-2.webp", w: 1600, h: 1200, caption: "Мугалимдер жамааты" },
      { group: "professional", image: "images/professional/boz-uydo.webp", w: 1600, h: 1200, caption: "Боз үйдө — мугалимдер жамааты" },
      { group: "professional", image: "images/professional/mugalimder-jyiyny-1-sentyabr.webp", w: 1600, h: 900, caption: "Мугалимдер жыйыны" },
      { group: "awards", image: "images/awards/sanarip-mugalim-1-orun-bayge.webp", w: 1000, h: 562, caption: "«Санарип мугалим» республикалык сынагы — 1-орун, Нарын облусу" },
      { group: "awards", image: "images/awards/sanarip-mugalim-syiloo-2022.webp", w: 1080, h: 747, caption: "«Санарип мугалим»: сыйлоо аземи, 13.07.2022" },
      { group: "awards", image: "images/awards/sanarip-mugalim-syiloo.webp", w: 750, h: 1000, caption: "«Санарип мугалим»: сыйлоо аземи" },
      { group: "awards", image: "images/awards/jany-chakyryktar-dubai-gramota.webp", w: 720, h: 405, caption: "«Жаңы чакырыктар — жаңы бийиктиктер»: «Санарип мугалим — Дубай» грамотасы" },
      { group: "awards", image: "images/awards/dubai-gramota-menen.webp", w: 1080, h: 810, caption: "«Санарип мугалим — Дубай» грамотасы менен" },
      { group: "awards", image: "images/awards/mykty-klass-jetekchi-2023.webp", w: 960, h: 1280, caption: "«Мыкты класс жетекчи — 2023» кароо-сынагы" },
      { group: "awards", image: "images/awards/mykty-sabak-2023-diplom.webp", w: 960, h: 1280, caption: "«Мыкты сабак — 2023» диплому" },
      { group: "awards", image: "images/awards/kyrgyzymdyn-chygaan-2024.webp", w: 1080, h: 762, caption: "«Кыргызымдын чыгаан мырзалары, кыраан кыздары», 02.03.2024" },
      { group: "awards", image: "images/awards/kyrgyzymdyn-chygaan-portret.webp", w: 563, h: 1000, caption: "«Кыргызымдын чыгаан мырзалары, кыраан кыздары — өлкөнү өнүктүрүү үчүн»" },
      { group: "awards", image: "images/awards/ayaldar-komiteti-2022.webp", w: 1080, h: 751, caption: "Демократиялык Кыргызстан аялдар комитети, 05.03.2022" },
      { group: "awards", image: "images/awards/ayaldar-komiteti-ish-charasy.webp", w: 750, h: 1000, caption: "Демократиялык Кыргызстан аялдар комитетинин иш-чарасы" },
      { group: "awards", image: "images/awards/mykty-mektep-2022.webp", w: 1600, h: 1200, caption: "«Мыкты мектеп — 2022»" },
      { group: "awards", image: "images/awards/jyl-myktylary-2020.webp", w: 576, h: 576, caption: "«Жыл мыктылары — 2020»" },
      { group: "awards", image: "images/awards/ardak-gramotalar-azemi.webp", w: 1020, h: 768, caption: "Ардак грамоталарды тапшыруу аземи" },
      { group: "awards", image: "images/awards/ardak-gramota-tapshyruu.webp", w: 1600, h: 1064, caption: "Ардак грамота тапшыруу" },
      { group: "awards", image: "images/awards/yraazychylyk-kat-tapshyruu.webp", w: 896, h: 513, caption: "Ыраазычылык кат тапшыруу" },
      { group: "awards", image: "images/awards/yraazychylyk-kat-diplom.webp", w: 1024, h: 576, caption: "Ыраазычылык кат жана диплом тапшыруу" },
      { group: "awards", image: "images/awards/sertifikat-tapshyruu.webp", w: 1200, h: 1600, caption: "Сертификат тапшыруу" },
      { group: "awards", image: "images/awards/yraazychylyk-kattar.webp", w: 1600, h: 1200, caption: "Ыраазычылык каттарды тапшыруу" },
      { group: "awards", image: "images/awards/gramota-azemi.webp", w: 960, h: 1280, caption: "Грамота тапшыруу аземи" },
      { group: "awards", image: "images/awards/diplomdor-menen.webp", w: 899, h: 1600, caption: "Дипломдор менен" },
      { group: "awards", image: "images/awards/diplomdor-menen-2.webp", w: 960, h: 1280, caption: "Дипломдор менен — сыйлоо аземи" }
    ]
  },

  /* ---------- YouTube видеолору (youtube.com/@gulzada12) ----------
     kind: "short" (тик формат) | "video". section — видео көрсөтүлгөн бөлүм.
     Видеолор YouTube'дан түз ойнотулат (кайра жүктөлгөн эмес).
     Кол менен текшерүү керек (аталышы мазмунун ачыктабайт, сайтта көрсөтүлбөйт):
       https://www.youtube.com/shorts/bHOkJ-jjqtE  («9 декабря 2026 г.»)
       https://www.youtube.com/shorts/uulaG07RfSQ  («7 декабря 2026 г.») */
  videos: [
    { id: "66_EE_bgaRg", kind: "short", section: "lessons", title: "Математикалык таймаш" },
    { id: "XYm8guuuAEE", kind: "short", section: "lessons", title: "Мамыча түрүндө эсептөө" },
    { id: "-3GwxBBWxAQ", kind: "short", section: "lessons", title: "Периметр жана аянт" },
    { id: "blKmYva1dSA", kind: "short", section: "lessons", title: "«Тез эсептөө» оюну" },
    { id: "HAPAUClrGVg", kind: "short", section: "lessons", title: "Минуталык окуу" },
    { id: "Y92PtMngrLY", kind: "short", section: "lessons", title: "Минуталык окуу" },
    { id: "LAeN0kw1Zqg", kind: "short", section: "lessons", title: "Жөндөмөлөр" },
    { id: "SajtlN8ZGjo", kind: "short", section: "lessons", title: "Жөндөмөлөр" },
    { id: "66XBFiPEnNQ", kind: "short", section: "lessons", title: "Тегерек стол" },
    { id: "FDYA10jgrDw", kind: "short", section: "lessons", title: "Манас айтуу" },
    { id: "t7aneg6333g", kind: "short", section: "lessons", title: "Физминутка" },
    { id: "WhczRAkdxcg", kind: "short", section: "lessons", title: "Нейрогимнастика" },
    { id: "sbW1z9JLRlM", kind: "short", section: "lessons", title: "Нейрогимнастика" },
    { id: "aMI68VhfCAI", kind: "short", section: "lessons", title: "Нейрогимнастика" },
    { id: "pM4d3oLApgI", kind: "short", section: "lessons", title: "«Ак терек, көк терек»" },
    { id: "1rYTLwA0iiU", kind: "video", section: "digital", title: "«Санариптик педагогика» сынагына" },
    { id: "s-Fj2tk7gyA", kind: "video", section: "digital", title: "«Санариптик педагогика» сынагына" },
    { id: "t-rgZW4Elzk", kind: "short", section: "digital", title: "«Баш байге» — Дубай шаарына жолдомо" },
    { id: "wSm86RiEpPU", kind: "short", section: "digital", title: "Дубайдан салам!" },
    { id: "-e9NRnYNJd4", kind: "video", section: "gallery", title: "Алиппе майрамы, 1-класс" },
    { id: "8SVLvGLkeP0", kind: "video", section: "gallery", title: "«Күлчү апа» — энелерге куттуктоо" },
    { id: "Kku3I8FxOVE", kind: "video", section: "gallery", title: "Мугалимдерге жагымдуу белек" },
    { id: "7q0u3-OA10U", kind: "video", section: "gallery", title: "Кесипкөй мугалим" },
    { id: "J7AqkPRRlHQ", kind: "short", section: "gallery", title: "Жылдын мыкты мугалими" },
    { id: "3kexSjZMvWQ", kind: "short", section: "gallery", title: "Лидер мугалим" },
    { id: "qXNqyKO7ViU", kind: "short", section: "gallery", title: "Билим күнү" },
    { id: "IuzQGOEBSFM", kind: "short", section: "gallery", title: "Майрамыңыздар менен" },
    { id: "Gbz1qPxCwkI", kind: "short", section: "gallery", title: "Куттуктоо" }
  ],

  /* ---------- Келечектеги максаттар ---------- */
  professionalGoals: {
    quote: "Ар бир баланын мүмкүнчүлүгүн ачуу — бүгүнкү эмгегим, эртеңки коомдун келечегине кошкон салымым.",
    goals: [
      { title: "Окуучунун чыгармачылыгын жана инсандык мүмкүнчүлүгүн ачуу",
        text: "Ар бир баланын кызыгуусун жана окуу темпин эске алган колдоочу чөйрө түзүүнү улантам; өсүшүн башкалар менен салыштырбай, жеке өнүгүүсү аркылуу баалайм." },
      { title: "Функционалдык сабаттуулук жана турмуштук көндүмдөр",
        text: "Кыргыз тили, математика жана мекен таануу сабактарында билимди турмуштук кырдаалдарда колдонууга үйрөткөн тапшырмаларды көбөйтөм." },
      { title: "Автордук методикалык материалдар — келечектеги долбоорлор",
        text: "Жумушчу барактарды, дидактикалык оюндарды, текшерүү иштерин жана электрондук ресурстарды иштеп чыгып, башталгыч класстар үчүн методикалык топтомдорду түзөм." },
      { title: "Жаңы санариптик жана инновациялык ыкмалар",
        text: "Интерактивдүү тапшырмаларды, электрондук тесттерди жана билим берүү платформаларын өздөштүрүп, сабактын максатына ылайык колдоном." },
      { title: "Тажрыйбаны кесиптештер менен бөлүшүү",
        text: "Мектептик, райондук жана облустук деңгээлде ачык сабак, мастер-класс жана семинар өткөрүп, жаш мугалимдерге усулдук колдоо көрсөтөм." },
      { title: "Үзгүлтүксүз кесиптик өсүү",
        text: "Квалификациямды жогорулатып, конференцияларга катышып, 12 жылдык билим берүү мазмунуна ылайык иш алып барам." }
    ],
    horizons: [
      { term: "Жакынкы мөөнөт", text: "Методикалык материалдарды иретке келтирүү, окуучулардын өнүгүүсүн байкоо, мектеп ичинде тажрыйба бөлүшүү." },
      { term: "Орто мөөнөт", text: "Автордук ресурстарды толуктоо, райондук жана облустук усулдук иш-чараларга катышуу, семинарлар." },
      { term: "Узак мөөнөт", text: "Башталгыч билим берүү боюнча методикалык топтомдорду түзүү жана тажрыйбаны кеңири жайылтуу." }
    ]
  },

  /* ---------- Байланыш ---------- */
  contact: {
    contactEmail: "[E-mail дарегиңиз]",
    phone: "[Телефон номериңиз]",
    socialLinks: [
      { label: "Instagram", url: "", handle: "[Instagram баракчаңыз]" },
      { label: "Facebook", url: "", handle: "[Facebook баракчаңыз]" }
    ],
    address: "С. Атамбеков атындагы жалпы билим берүү мектеби, Кадыралы айылы, Ак-Талаа району, Нарын облусу"
  }
};
