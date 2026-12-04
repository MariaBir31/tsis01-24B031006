/*
 * All site text lives here (content is kept separate from HTML/CSS).
 * Keys must be identical in kk, ru and en. Edit text here, not in index.html.
 */
window.SITE_CONFIG = {
  // Public contact e-mail for the form (opens the visitor's mail app).
  // Leave empty to hide the form; GitHub link stays visible.
  contactEmail: "",
  github: "https://github.com/MariaBir31",
  // Public Instagram profile (leave empty to hide the button)
  instagram: "https://www.instagram.com/millness_s/",
  landingRepo: "https://github.com/MariaBir31/Landing-studio",
  siteRepo: "https://github.com/MariaBir31/tsis01-24B031006"
};

window.I18N = {
  en: {
    meta: {
      title: "Mariya Biryukova - KBTU student · Personal website",
      description: "Personal website of Mariya Biryukova, third-year Computer Systems and Software student at KBTU: education, subjects, hobbies, projects and plans."
    },
    ui: {
      skip: "Skip to content",
      menu: "Menu",
      knobPlay: "Play / pause",
      knobLift: "Lift the needle",
      vinylLabel: "Record: press to play or pause, drag to scratch",
      lifted: "The needle is lifted",
      controlsNote: "Drag the record to scratch it. Gold button: play/pause, white button: lift the needle.",
      hintLamp: "Try clicking the lamp 💡",
      hintSnow: "Snow can be turned off here ❄",
      navLabel: "Main navigation",
      deckLabel: "Turntable and music controls",
      lamp: "Lamp on/off",
      close: "Close",
      snow: "Snowfall on/off",
      langLabel: "Language",
      track: "Track",
      play: "Play the record",
      pause: "Pause",
      scroll: "Read my tracks",
      volume: "Volume",
      mood: "Mood",
      nowPlaying: "Now playing",
      stopped: "Record is paused",
      audioNote: "The melody is original: it is generated live in your browser with the Web Audio API. No recordings are used.",
      audioError: "Sound is not supported in this browser, but the rest of the site works.",
      noscript: "Turn on JavaScript to switch languages and play the record."
    },
    nav: { about: "About me", education: "Education", subjects: "Subjects", activities: "Activities", projects: "Projects", plans: "Plans", contact: "Contact" },
    moods: { lofi: "Lo-fi study", rock: "Rock", swing: "Swing" },
    intro: {
      name: "Mariya Biryukova",
      lead: "Third-year Computer Systems and Software student at KBTU. I love clean code, loud guitars and the crackle of a needle on vinyl.",
      text: "Welcome to my record room. Put on the record, scroll through the tracks and get to know me: what I study, what I build and what I listen to."
    },
    about: {
      title: "About me",
      p1: "My name is Mariya, I am a third-year student from Almaty. I finished both of my schools with honours, and my older sister studied at KBTU before me, so I knew the university long before I enrolled.",
      p2: "I am a very emotional and sensitive person, and I think that is why music, books and drawing mean so much to me. This year alone I listened to about 90,000 minutes of music. At home my German shepherd Loki is waiting for me, and my biggest dream is to see real whales one day.",
      alt: "Mariya in a dark green top and black skirt taking a mirror selfie",
      cap: "Me, off duty"
    },
    education: {
      title: "Education",
      uniLabel: "University",
      uni: "Kazakh-British Technical University (KBTU), Almaty",
      schoolLabel: "School",
      school: "School of Information Technology and Engineering (SITE)",
      majorLabel: "Major",
      major: "Computer Systems and Software",
      yearLabel: "Study",
      year: "3rd year · enrolled in 2024",
      prevLabel: "Before KBTU",
      prev: "School No. 131, then Lyceum No. 134, Almaty"
    },
    subjects: {
      title: "Completed subjects",
      intro: "Each course is a record in my collection. Here is what I learned in each one.",
      nowTag: "now",
      list: [
        { name: "Object-Oriented Programming and Design", text: "Designing programs with classes: encapsulation, inheritance and polymorphism, SOLID principles, basic design patterns and UML class diagrams." },
        { name: "Algorithms and Data Structures", text: "Big-O analysis, sorting and searching, stacks, queues, trees, hash tables and graphs, and how to choose the right structure for a task." },
        { name: "Operating Systems and Systems Programming", text: "Processes and threads, scheduling, memory management, file systems and synchronization, plus working with the Linux command line." },
        { name: "Web Development", text: "HTML, CSS and JavaScript, responsive layouts and modern frameworks. Labs and a project for real-looking business websites." },
        { name: "Linear Algebra for Engineers", text: "Matrices, determinants, systems of linear equations, vector spaces and eigenvalues - the maths behind graphics and machine learning." },
        { name: "History of Kazakhstan", text: "The main stages of the history of Kazakhstan, from ancient states to independence, and working with historical sources." },
        { name: "Software Engineering", text: "Requirements, UML design, testing and AI-assisted development. This website is my project for this course.", now: true }
      ]
    },
    activities: {
      title: "Hobbies, achievements & activities",
      hobbiesTitle: "What I love",
      hobbies: ["Volleyball", "Gym", "Cycling", "Reading", "Drawing", "Collecting figurines", "Collecting vinyl records", "Music", "Mathematics"],
      achTitle: "Achievements",
      ach: [
        "Played for the KBTU volleyball team.",
        "Received a certificate of merit from KBTU for the university book marathon."
      ],
      extraTitle: "Extracurricular",
      extra: [
        "Played basketball and volleyball and took dance classes.",
        "Staged theatre sketches at school.",
        "Learned to play the guitar.",
        "Took part in various English and maths olympiads."
      ],
      shelfTitle: "My record shelf",
      shelfHint: "Hover over a record to slide it out of its sleeve.",
      shelf: [
        { genre: "Nu metal", bands: "Linkin Park · Limp Bizkit · Slipknot" },
        { genre: "Rock", bands: "Red Hot Chili Peppers · Muse · Rammstein" },
        { genre: "Post-punk & Russian rock", bands: "The Cure · Kino · Korol i Shut" },
        { genre: "Classics", bands: "Frank Sinatra · Louis Armstrong" },
        { genre: "Study mode", bands: "Calm lo-fi for long coding nights" }
      ],
      galleryTitle: "From my room",
      gallery: [
        { src: "assets/img/turntable.jpg", alt: "My Dual turntable with a black vinyl record playing", cap: "The turntable where most evenings begin" },
        { src: "assets/img/shelf.jpg", alt: "A corner of my room: shelves with art figurines, flower bouquets built from bricks, a mushroom lamp and a print saying 'Music is what feelings sound like'", cap: "My favourite corner" },
        { src: "assets/img/bookshelf.jpg", alt: "My bookshelf: Agatha Christie novels in black covers, The Great Gatsby, The Master and Margarita, The Little Prince, Three Comrades and other books, with a brick-built poinsettia, a hamster and figurines", cap: "My bookshelf in real life" }
      ]
    },
    extras: {
      "drawingsTitle": "My drawings",
      "drawingsHint": "Digital drawings. Click a picture to see it larger.",
      "drawings": [
        {
          "src": "assets/img/art-whale.jpg",
          "alt": "Digital painting: a giant whale rising out of the clouds above orange rocks while a small sheep watches from a green hill",
          "cap": "Whale above the clouds"
        },
        {
          "src": "assets/img/art-sunflowers.jpg",
          "alt": "Digital painting: tall sunflowers on a green hill, a painter at an easel and a person beside her under a white umbrella, huge summer clouds",
          "cap": "Summer sunflowers"
        },
        {
          "src": "assets/img/art-chimney.jpg",
          "alt": "Digital drawing: Santa with a red sack jumping over a brick chimney in a snowy night sky",
          "cap": "Santa on the roof"
        },
        {
          "src": "assets/img/art-witch-cat.jpg",
          "alt": "Black-and-white ink drawing: a black cat in a witch hat reading a book of spells next to a candle on a skull",
          "cap": "Witch cat"
        }
      ],
      "booksTitle": "My book shelf",
      "booksHint": "Click a book to pull it out.",
      "books": [
        {
          "title": "The Master and Margarita",
          "author": "Mikhail Bulgakov",
          "line": "Moscow, the devil and a love that is stronger than fear."
        },
        {
          "title": "Three Comrades",
          "author": "Erich Maria Remarque",
          "line": "Friendship, an old car and a love that still manages to happen."
        },
        {
          "title": "Dandelion Wine",
          "author": "Ray Bradbury",
          "line": "A whole summer of childhood and the joy of noticing that you are alive."
        },
        {
          "title": "Martin Eden",
          "author": "Jack London",
          "line": "How stubborn work turns a sailor into a writer, and what it costs."
        },
        {"title": "The Great Gatsby", "author": "F. Scott Fitzgerald", "line": "Lavish parties and one dream that can never be caught."},
        {"title": "The Little Prince", "author": "Antoine de Saint-Exupéry", "line": "A short fairy tale that reads differently every time."},
        {"title": "Crime and Punishment", "author": "Fyodor Dostoevsky", "line": "St Petersburg, one idea and the price paid for it."},
        {"title": "The Thorn Birds", "author": "Colleen McCullough", "line": "A big family saga about love standing against duty."},
        {
          "title": "34 × Agatha Christie",
          "author": "Agatha Christie",
          "line": "34 detective novels read. The main question is always the same: who did it?"
        }
      ],
      "boxTitle": "Blind box",
      "boxHint": "Just like my figurines: you never know what is inside. Open the box to get a random fact about me.",
      "boxOpen": "Open the box",
      "boxAgain": "Open another box",
      "boxCount": "Opened: {n} / {total}",
      "boxAll": "You have seen all the facts, starting again!",
      "facts": [
        "I finished both of my schools with honours.",
        "I have been to a Kino concert.",
        "I have a German shepherd called Loki.",
        "I have read 34 Agatha Christie novels.",
        "My vinyl collection has 23 albums right now.",
        "In volleyball I played as a middle blocker.",
        "I am 180 cm tall.",
        "I was born on the last day of summer.",
        "My older sister also studied at KBTU.",
        "I am a very emotional and sensitive person.",
        "I dream of seeing whales in real life.",
        "This year I listened to about 90,000 minutes of music.",
        "I have been to the \"Avatar mountains\" in Zhangjiajie, China."
      ]
    },
    projects: {
      title: "Projects & skills",
      list: [
        { name: "Landing Studio", tag: "Next.js · TypeScript · Tailwind CSS", text: "A portfolio of landing pages for small businesses that I made in summer, with demo pages for a coffee shop and a dental clinic.", link: "landingRepo", linkText: "Code on GitHub" },
        { name: "This website", tag: "HTML · CSS · JavaScript · Web Audio", text: "A three-language personal site with a working turntable that plays an original melody. Built step by step with an AI assistant and documented as an engineering project.", link: "siteRepo", linkText: "Repository" },
        { name: "Web development labs", tag: "HTML · CSS · JavaScript", text: "Course labs and a project: page layouts, forms, responsive design and interactive pages." },
        { name: "OOP labs", tag: "Object-oriented design", text: "Programs built with classes and interfaces, applying SOLID principles and design patterns." },
        { name: "Software Engineering assignments", tag: "Requirements · UML · Testing", text: "Requirements, user stories, UML diagrams and test plans for course practice tasks." }
      ],
      skillsTitle: "Skills",
      skills: ["HTML & CSS", "JavaScript", "TypeScript", "Next.js", "Tailwind CSS", "OOP", "Algorithms", "Git & GitHub", "UML", "Linux basics"]
    },
    plans: {
      title: "Future plans",
      motto: "I believe the best is still ahead. The main thing is not to be afraid of making mistakes.",
      list: [
        { when: "2028", what: "Finish my bachelor's degree at KBTU." },
        { when: "Education", what: "Possibly continue with a master's degree." },
        { when: "Career", what: "Work as a software developer, ideally in a bank or on a fintech team." }
      ]
    },
    contact: {
      title: "Contact",
      text: "The best way to reach me is through GitHub. I do not publish my phone number or address.",
      github: "My GitHub",
      instagram: "Instagram",
      formTitle: "Write me a message",
      name: "Your name",
      email: "Your e-mail",
      message: "Message",
      send: "Send",
      errRequired: "Please fill in this field.",
      errEmail: "Please enter a valid e-mail, for example name@example.com.",
      errShort: "The message is too short (at least 10 characters).",
      errLong: "The message is too long (maximum 1000 characters).",
      ok: "Your e-mail app is opening with the message ready to send."
    },
    privacy: {
      title: "Privacy",
      text: "This site has no cookies, analytics or trackers. The contact form stores nothing: it only opens your own e-mail app. Only your language choice is saved in your browser. All photos and drawings are mine, and I publish only what I am comfortable sharing."
    },
    footer: "© 2026 Mariya Biryukova · Made with an AI assistant for the KBTU Software Engineering course (TSIS #01)"
  },

  ru: {
    meta: {
      title: "Мария Бирюкова - студентка КБТУ · Личный сайт",
      description: "Личный сайт Марии Бирюковой, студентки 3 курса КБТУ по специальности «Вычислительная техника и программное обеспечение»: образование, предметы, увлечения, проекты и планы."
    },
    ui: {
      skip: "Перейти к содержимому",
      menu: "Меню",
      knobPlay: "Пуск / пауза",
      knobLift: "Поднять иглу",
      vinylLabel: "Пластинка: нажмите, чтобы включить или поставить на паузу, крутите для скретча",
      lifted: "Игла поднята",
      controlsNote: "Пластинку можно крутить мышкой или пальцем. Жёлтая кнопка - пуск/пауза, белая - поднять иглу.",
      hintLamp: "Нажмите на лампу 💡",
      hintSnow: "Здесь можно выключить снег ❄",
      navLabel: "Основная навигация",
      deckLabel: "Проигрыватель и управление музыкой",
      lamp: "Включить/выключить лампу",
      close: "Закрыть",
      snow: "Включить/выключить снег",
      langLabel: "Язык",
      track: "Трек",
      play: "Поставить пластинку",
      pause: "Пауза",
      scroll: "Слушать треки",
      volume: "Громкость",
      mood: "Настроение",
      nowPlaying: "Сейчас играет",
      stopped: "Пластинка на паузе",
      audioNote: "Мелодия оригинальная: она создаётся прямо в браузере с помощью Web Audio API. Записи не используются.",
      audioError: "Звук не поддерживается в этом браузере, но остальной сайт работает.",
      noscript: "Включите JavaScript, чтобы переключать языки и включать пластинку."
    },
    nav: { about: "Обо мне", education: "Образование", subjects: "Предметы", activities: "Увлечения", projects: "Проекты", plans: "Планы", contact: "Контакты" },
    moods: { lofi: "Lo-fi для учёбы", rock: "Рок", swing: "Свинг" },
    intro: {
      name: "Мария Бирюкова",
      lead: "Студентка 3 курса КБТУ, специальность «Вычислительная техника и программное обеспечение». Люблю чистый код, громкие гитары и треск иглы на виниле.",
      text: "Добро пожаловать в мою комнату с пластинками. Поставьте пластинку, полистайте треки и познакомьтесь со мной: что я изучаю, что создаю и что слушаю."
    },
    about: {
      title: "Обо мне",
      p1: "Меня зовут Мария, я студентка 3 курса из Алматы. Обе школы я окончила с красным аттестатом, а моя старшая сестра училась в КБТУ раньше меня, так что университет я знала задолго до поступления.",
      p2: "Я очень эмоциональный и чувственный человек - наверное, поэтому музыка, книги и рисование так много для меня значат. Только за этот год я прослушала около 90 000 минут музыки. Дома меня ждёт немецкая овчарка Локи, а моя большая мечта - однажды увидеть китов вживую.",
      alt: "Мария в тёмно-зелёном топе и чёрной юбке делает селфи в зеркале",
      cap: "Я вне учёбы"
    },
    education: {
      title: "Образование",
      uniLabel: "Университет",
      uni: "Казахстанско-Британский технический университет (КБТУ), Алматы",
      schoolLabel: "Школа",
      school: "Школа информационных технологий и инженерии (ШИТИИ)",
      majorLabel: "Специальность",
      major: "Вычислительная техника и программное обеспечение",
      yearLabel: "Обучение",
      year: "3 курс · поступила в 2024 году",
      prevLabel: "До КБТУ",
      prev: "Школа № 131, затем лицей № 134, Алматы"
    },
    subjects: {
      title: "Пройденные предметы",
      intro: "Каждый курс - пластинка в моей коллекции. Вот чему я научилась на каждом из них.",
      nowTag: "сейчас",
      list: [
        { name: "Объектно-ориентированное программирование и дизайн", text: "Проектирование программ на классах: инкапсуляция, наследование и полиморфизм, принципы SOLID, базовые паттерны проектирования и UML-диаграммы классов." },
        { name: "Алгоритмы и структуры данных", text: "Оценка сложности (Big-O), сортировка и поиск, стеки, очереди, деревья, хеш-таблицы и графы, выбор подходящей структуры под задачу." },
        { name: "Операционные системы и системное программирование", text: "Процессы и потоки, планирование, управление памятью, файловые системы и синхронизация, работа с командной строкой Linux." },
        { name: "Веб-разработка", text: "HTML, CSS и JavaScript, адаптивная вёрстка и современные фреймворки. Лабораторные работы и проект: сайты для бизнеса." },
        { name: "Линейная алгебра для инженеров", text: "Матрицы, определители, системы линейных уравнений, векторные пространства и собственные значения - математика, на которой держатся графика и машинное обучение." },
        { name: "История Казахстана", text: "Основные этапы истории Казахстана - от древних государств до независимости, работа с историческими источниками." },
        { name: "Программная инженерия", text: "Требования, проектирование в UML, тестирование и разработка с помощью ИИ. Этот сайт - мой проект по этому курсу.", now: true }
      ]
    },
    activities: {
      title: "Увлечения и достижения",
      hobbiesTitle: "Что я люблю",
      hobbies: ["Волейбол", "Спортзал", "Велосипед", "Чтение", "Рисование", "Коллекционирование фигурок", "Коллекционирование виниловых пластинок", "Музыка", "Математика"],
      achTitle: "Достижения",
      ach: [
        "Играла за сборную КБТУ по волейболу.",
        "Получила грамоту КБТУ за участие в университетском книжном марафоне."
      ],
      extraTitle: "Внеучебная деятельность",
      extra: [
        "Занималась баскетболом, волейболом и танцами.",
        "Ставила театральные сценки в школе.",
        "Училась играть на гитаре.",
        "Участвовала в разных олимпиадах по английскому языку и математике."
      ],
      shelfTitle: "Моя полка с пластинками",
      shelfHint: "Наведите курсор на пластинку, и она выедет из конверта.",
      shelf: [
        { genre: "Ню-метал", bands: "Linkin Park · Limp Bizkit · Slipknot" },
        { genre: "Рок", bands: "Red Hot Chili Peppers · Muse · Rammstein" },
        { genre: "Пост-панк и русский рок", bands: "The Cure · Кино · Король и Шут" },
        { genre: "Классика", bands: "Фрэнк Синатра · Луи Армстронг" },
        { genre: "Режим учёбы", bands: "Спокойный lo-fi для долгих ночей с кодом" }
      ],
      galleryTitle: "Из моей комнаты",
      gallery: [
        { src: "assets/img/turntable.jpg", alt: "Мой проигрыватель Dual с играющей чёрной виниловой пластинкой", cap: "Проигрыватель, с которого начинается почти каждый вечер" },
        { src: "assets/img/shelf.jpg", alt: "Уголок моей комнаты: полки с арт-фигурками, букеты цветов из конструктора, лампа-гриб и постер «Music is what feelings sound like»", cap: "Мой любимый уголок" },
        { src: "assets/img/bookshelf.jpg", alt: "Моя книжная полка: романы Агаты Кристи в чёрных обложках, «Великий Гэтсби», «Мастер и Маргарита», «Маленький принц», «Три товарища» и другие книги, рядом пуансеттия и хомяк из конструктора и фигурки", cap: "Моя книжная полка вживую" }
      ]
    },
    extras: {
      "drawingsTitle": "Мои рисунки",
      "drawingsHint": "Цифровые рисунки. Нажмите на картинку, чтобы открыть её крупнее.",
      "drawings": [
        {
          "src": "assets/img/art-whale.jpg",
          "alt": "Цифровой рисунок: огромный кит поднимается из облаков над оранжевыми скалами, а маленькая овечка смотрит на него с зелёного холма",
          "cap": "Кит над облаками"
        },
        {
          "src": "assets/img/art-sunflowers.jpg",
          "alt": "Цифровой рисунок: высокие подсолнухи на зелёном холме, художница у мольберта и человек рядом с ней под белым зонтом, огромные летние облака",
          "cap": "Летние подсолнухи"
        },
        {
          "src": "assets/img/art-chimney.jpg",
          "alt": "Цифровой рисунок: Санта с красным мешком прыгает над кирпичной трубой в снежном ночном небе",
          "cap": "Санта на крыше"
        },
        {
          "src": "assets/img/art-witch-cat.jpg",
          "alt": "Чёрно-белый рисунок тушью: чёрный кот в шляпе ведьмы читает книгу заклинаний рядом со свечой на черепе",
          "cap": "Кот-колдун"
        }
      ],
      "booksTitle": "Моя книжная полка",
      "booksHint": "Нажмите на книгу, чтобы вытащить её.",
      "books": [
        {
          "title": "Мастер и Маргарита",
          "author": "Михаил Булгаков",
          "line": "Москва, дьявол и любовь, которая сильнее страха."
        },
        {
          "title": "Три товарища",
          "author": "Эрих Мария Ремарк",
          "line": "Дружба, старая машина и любовь, которая всё-таки успевает случиться."
        },
        {
          "title": "Вино из одуванчиков",
          "author": "Рэй Брэдбери",
          "line": "Целое лето детства - о том, как заметить, что ты живёшь."
        },
        {
          "title": "Мартин Иден",
          "author": "Джек Лондон",
          "line": "Как упорство делает из моряка писателя - и какой ценой."
        },
        {"title": "Великий Гэтсби", "author": "Фрэнсис Скотт Фицджеральд", "line": "Роскошные вечеринки и одна мечта, которую невозможно догнать."},
        {"title": "Маленький принц", "author": "Антуан де Сент-Экзюпери", "line": "Короткая сказка, которую каждый раз читаешь по-новому."},
        {"title": "Преступление и наказание", "author": "Фёдор Достоевский", "line": "Петербург, одна идея и цена, которую за неё платят."},
        {"title": "Поющие в терновнике", "author": "Колин Маккалоу", "line": "Большая семейная история о любви, которой мешает долг."},
        {
          "title": "34 × Агата Кристи",
          "author": "Агата Кристи",
          "line": "34 прочитанных детектива. Главный вопрос всегда один: кто убийца?"
        }
      ],
      "boxTitle": "Блайнд-бокс",
      "boxHint": "Как с моими фигурками: никогда не знаешь, что внутри. Откройте коробку и получите случайный факт обо мне.",
      "boxOpen": "Открыть коробку",
      "boxAgain": "Открыть ещё одну",
      "boxCount": "Открыто: {n} / {total}",
      "boxAll": "Вы увидели все факты - начинаем заново!",
      "facts": [
        "Окончила обе школы с красным аттестатом.",
        "Была на концерте группы «Кино».",
        "У меня есть немецкая овчарка по имени Локи.",
        "Прочитала 34 книги Агаты Кристи.",
        "Сейчас в моей коллекции винила 23 альбома.",
        "В волейболе играла центральным блокирующим.",
        "Мой рост - 180 см.",
        "Родилась в последний день лета.",
        "Моя старшая сестра тоже училась в КБТУ.",
        "Я очень эмоциональный и чувственный человек.",
        "Мечтаю увидеть китов вживую.",
        "В этом году я прослушала около 90 000 минут музыки.",
        "Была в «горах Аватара» в Чжанцзяцзе, Китай."
      ]
    },
    projects: {
      title: "Проекты и навыки",
      list: [
        { name: "Landing Studio", tag: "Next.js · TypeScript · Tailwind CSS", text: "Портфолио лендингов для малого бизнеса, которое я сделала летом: демо-страницы для кофейни и стоматологии.", link: "landingRepo", linkText: "Код на GitHub" },
        { name: "Этот сайт", tag: "HTML · CSS · JavaScript · Web Audio", text: "Личный сайт на трёх языках с работающим проигрывателем, который играет оригинальную мелодию. Сделан пошагово с ИИ-ассистентом и оформлен как инженерный проект.", link: "siteRepo", linkText: "Репозиторий" },
        { name: "Лабораторные по веб-разработке", tag: "HTML · CSS · JavaScript", text: "Лабораторные и проект курса: вёрстка страниц, формы, адаптивный дизайн и интерактивность." },
        { name: "Лабораторные по ООП", tag: "Объектно-ориентированный дизайн", text: "Программы на классах и интерфейсах с применением принципов SOLID и паттернов проектирования." },
        { name: "Задания по программной инженерии", tag: "Требования · UML · Тестирование", text: "Требования, пользовательские истории, UML-диаграммы и планы тестирования для практических заданий курса." }
      ],
      skillsTitle: "Навыки",
      skills: ["HTML и CSS", "JavaScript", "TypeScript", "Next.js", "Tailwind CSS", "ООП", "Алгоритмы", "Git и GitHub", "UML", "Основы Linux"]
    },
    plans: {
      title: "Планы на будущее",
      motto: "Я верю, что всё самое интересное ещё впереди. Главное - не бояться ошибаться.",
      list: [
        { when: "2028", what: "Окончить бакалавриат в КБТУ." },
        { when: "Образование", what: "Возможно, поступить в магистратуру." },
        { when: "Карьера", what: "Работать разработчиком, лучше всего в банке или в финтех-команде." }
      ]
    },
    contact: {
      title: "Контакты",
      text: "Удобнее всего связаться со мной через GitHub. Номер телефона и адрес я не публикую.",
      github: "Мой GitHub",
      instagram: "Instagram",
      formTitle: "Написать мне",
      name: "Ваше имя",
      email: "Ваш e-mail",
      message: "Сообщение",
      send: "Отправить",
      errRequired: "Пожалуйста, заполните это поле.",
      errEmail: "Введите корректный e-mail, например name@example.com.",
      errShort: "Сообщение слишком короткое (минимум 10 символов).",
      errLong: "Сообщение слишком длинное (максимум 1000 символов).",
      ok: "Открывается ваше почтовое приложение с готовым сообщением."
    },
    privacy: {
      title: "Конфиденциальность",
      text: "На сайте нет cookie, аналитики и трекеров. Форма ничего не сохраняет - она только открывает ваше почтовое приложение. В браузере запоминается лишь выбранный язык. Все фотографии и рисунки мои, и я публикую только то, чем готова делиться."
    },
    footer: "© 2026 Мария Бирюкова · Сделано с ИИ-ассистентом для курса «Программная инженерия» КБТУ (TSIS #01)"
  },

  kk: {
    meta: {
      title: "Мария Бирюкова - ҚБТУ студенті · Жеке сайт",
      description: "ҚБТУ-дың «Есептеу техникасы және бағдарламалық қамтамасыз ету» мамандығының 3-курс студенті Мария Бирюкованың жеке сайты: білімі, пәндері, хоббилері, жобалары мен жоспарлары."
    },
    ui: {
      skip: "Мазмұнға өту",
      menu: "Мәзір",
      knobPlay: "Ойнату / кідірту",
      knobLift: "Инені көтеру",
      vinylLabel: "Пластинка: ойнату не кідірту үшін басыңыз, скретч үшін айналдырыңыз",
      lifted: "Ине көтерілді",
      controlsNote: "Пластинканы тінтуірмен немесе саусақпен айналдыруға болады. Сары түйме - ойнату/кідірту, ақ түйме - инені көтеру.",
      hintLamp: "Шамды басып көріңіз 💡",
      hintSnow: "Қарды осы жерден өшіруге болады ❄",
      navLabel: "Негізгі навигация",
      deckLabel: "Ойнатқыш және музыканы басқару",
      lamp: "Шамды қосу/өшіру",
      close: "Жабу",
      snow: "Қарды қосу/өшіру",
      langLabel: "Тіл",
      track: "Трек",
      play: "Пластинканы қосу",
      pause: "Кідірту",
      scroll: "Тректерді тыңдау",
      volume: "Дыбыс деңгейі",
      mood: "Көңіл-күй",
      nowPlaying: "Қазір ойнап тұр",
      stopped: "Пластинка кідіртілді",
      audioNote: "Әуен - түпнұсқа: ол браузердің өзінде Web Audio API арқылы жасалады. Ешқандай жазба қолданылмайды.",
      audioError: "Бұл браузерде дыбыс қолдау көрсетілмейді, бірақ сайттың қалған бөлігі жұмыс істейді.",
      noscript: "Тілді ауыстыру және пластинканы қосу үшін JavaScript-ті қосыңыз."
    },
    nav: { about: "Мен туралы", education: "Білім", subjects: "Пәндер", activities: "Хобби", projects: "Жобалар", plans: "Жоспарлар", contact: "Байланыс" },
    moods: { lofi: "Оқуға арналған lo-fi", rock: "Рок", swing: "Свинг" },
    intro: {
      name: "Мария Бирюкова",
      lead: "ҚБТУ-дың «Есептеу техникасы және бағдарламалық қамтамасыз ету» мамандығының 3-курс студентімін. Таза кодты, қатты гитара үнін және винилдегі иненің шытырлаған дыбысын жақсы көремін.",
      text: "Пластинка бөлмеме қош келдіңіз! Пластинканы қосып, тректерді қарап шығыңыз және менімен танысыңыз: мен не оқимын, не жасаймын және не тыңдаймын."
    },
    about: {
      title: "Мен туралы",
      p1: "Менің атым Мария, мен алматылық 3-курс студентімін. Екі мектепті де үздік аттестатпен бітірдім. Әпкем менен бұрын ҚБТУ-да оқыды, сондықтан университетті түспей тұрып-ақ жақсы білетінмін.",
      p2: "Мен өте эмоционалды әрі сезімтал адаммын, сондықтан музыка, кітаптар мен сурет мен үшін соншалықты маңызды болса керек. Тек осы жылы шамамен 90 000 минут музыка тыңдадым. Үйде мені Локи есімді неміс овчаркам күтеді, ал ең үлкен арманым - бір күні киттерді өз көзіммен көру.",
      alt: "Қою жасыл топ пен қара юбка киген Мария айнаға қарап селфи түсіріп тұр",
      cap: "Оқудан тыс кезім"
    },
    education: {
      title: "Білім",
      uniLabel: "Университет",
      uni: "Қазақстан-Британ техникалық университеті (ҚБТУ), Алматы",
      schoolLabel: "Мектеп",
      school: "Ақпараттық технологиялар және инженерия мектебі",
      majorLabel: "Мамандық",
      major: "Есептеу техникасы және бағдарламалық қамтамасыз ету",
      yearLabel: "Оқу",
      year: "3-курс · 2024 жылы түстім",
      prevLabel: "ҚБТУ-ға дейін",
      prev: "№ 131 мектеп, содан кейін № 134 лицей, Алматы"
    },
    subjects: {
      title: "Өтілген пәндер",
      intro: "Әр курс - менің коллекциямдағы бір пластинка. Әрқайсысында не үйренгенімді төменде жаздым.",
      nowTag: "қазір",
      list: [
        { name: "Объектіге бағытталған бағдарламалау және жобалау", text: "Кластар арқылы бағдарлама жобалау: инкапсуляция, мұрагерлік және полиморфизм, SOLID қағидалары, негізгі жобалау үлгілері (паттерндер) және UML кластар диаграммалары." },
        { name: "Алгоритмдер және деректер құрылымдары", text: "Күрделілікті бағалау (Big-O), сұрыптау және іздеу, стектер, кезектер, ағаштар, хеш-кестелер және графтар, есепке сай құрылымды таңдау." },
        { name: "Операциялық жүйелер және жүйелік бағдарламалау", text: "Процестер мен ағындар, жоспарлау, жадты басқару, файлдық жүйелер және синхрондау, Linux командалық жолымен жұмыс." },
        { name: "Веб-әзірлеу", text: "HTML, CSS және JavaScript, бейімделгіш беттер және заманауи фреймворктер. Зертханалық жұмыстар және бизнеске арналған сайттар жобасы." },
        { name: "Инженерлерге арналған сызықтық алгебра", text: "Матрицалар, анықтауыштар, сызықтық теңдеулер жүйелері, векторлық кеңістіктер және меншікті мәндер - графика мен машиналық оқытудың математикасы." },
        { name: "Қазақстан тарихы", text: "Қазақстан тарихының негізгі кезеңдері - ежелгі мемлекеттерден тәуелсіздікке дейін, тарихи дереккөздермен жұмыс." },
        { name: "Бағдарламалық инженерия", text: "Талаптар, UML-де жобалау, тестілеу және ЖИ көмегімен әзірлеу. Бұл сайт - осы курс бойынша менің жобам.", now: true }
      ]
    },
    activities: {
      title: "Хоббилер, жетістіктер және белсенділік",
      hobbiesTitle: "Маған не ұнайды",
      hobbies: ["Волейбол", "Спортзал", "Велосипед", "Кітап оқу", "Сурет салу", "Фигуркалар жинау", "Винил пластинкалар жинау", "Музыка", "Математика"],
      achTitle: "Жетістіктер",
      ach: [
        "ҚБТУ волейбол құрамасында ойнадым.",
        "Университеттің кітап марафонына қатысқаным үшін ҚБТУ-дан мақтау қағазын алдым."
      ],
      extraTitle: "Сабақтан тыс іс-шаралар",
      extra: [
        "Баскетболмен, волейболмен және бимен айналыстым.",
        "Мектепте шағын театрлық көріністер қойдым.",
        "Гитара тартуды үйрендім.",
        "Ағылшын тілі мен математикадан түрлі олимпиадаларға қатыстым."
      ],
      shelfTitle: "Менің пластинка сөрем",
      shelfHint: "Тінтуірді пластинканың үстіне апарыңыз - ол қабынан шығады.",
      shelf: [
        { genre: "Ню-метал", bands: "Linkin Park · Limp Bizkit · Slipknot" },
        { genre: "Рок", bands: "Red Hot Chili Peppers · Muse · Rammstein" },
        { genre: "Пост-панк және орыс рогы", bands: "The Cure · Кино · Король и Шут" },
        { genre: "Классика", bands: "Фрэнк Синатра · Луи Армстронг" },
        { genre: "Оқу режимі", bands: "Түнгі ұзақ кодтауға арналған тыныш lo-fi" }
      ],
      galleryTitle: "Менің бөлмемнен",
      gallery: [
        { src: "assets/img/turntable.jpg", alt: "Қара винил пластинка ойнап тұрған менің Dual ойнатқышым", cap: "Кештерімнің көбі осы ойнатқыштан басталады" },
        { src: "assets/img/shelf.jpg", alt: "Бөлмемнің бұрышы: арт-фигуркалар қойылған сөрелер, құрастырмалы гүл шоқтары, саңырауқұлақ шам және «Music is what feelings sound like» постері", cap: "Менің сүйікті бұрышым" },
        { src: "assets/img/bookshelf.jpg", alt: "Менің кітап сөрем: қара мұқабалы Агата Кристи романдары, «Ұлы Гэтсби», «Шебер мен Маргарита», «Кішкентай ханзада», «Үш жолдас» және басқа кітаптар, жанында құрастырмалы пуансеттия, атжалман және фигуркалар", cap: "Менің кітап сөрем - шын өмірде" }
      ]
    },
    extras: {
      "drawingsTitle": "Менің суреттерім",
      "drawingsHint": "Цифрлық суреттер. Үлкейтіп көру үшін суретті басыңыз.",
      "drawings": [
        {
          "src": "assets/img/art-whale.jpg",
          "alt": "Цифрлық сурет: алып кит қызғылт сары жартастардың үстінде бұлттардан көтеріліп келеді, ал кішкентай қой оны жасыл төбеден қарап тұр",
          "cap": "Бұлттар үстіндегі кит"
        },
        {
          "src": "assets/img/art-sunflowers.jpg",
          "alt": "Цифрлық сурет: жасыл төбедегі биік күнбағыстар, ақ қолшатыр астында мольберт жанындағы суретші мен оның қасындағы адам, үлкен жазғы бұлттар",
          "cap": "Жазғы күнбағыстар"
        },
        {
          "src": "assets/img/art-chimney.jpg",
          "alt": "Цифрлық сурет: қызыл қап ұстаған Аяз ата қарлы түнгі аспанда кірпіш мұржаның үстінен секіріп барады",
          "cap": "Шатырдағы Аяз ата"
        },
        {
          "src": "assets/img/art-witch-cat.jpg",
          "alt": "Ақ-қара тушь сурет: мыстан қалпағын киген қара мысық бас сүйек үстіндегі шырақтың жанында сиқыр кітабын оқып отыр",
          "cap": "Сиқыршы мысық"
        }
      ],
      "booksTitle": "Менің кітап сөрем",
      "booksHint": "Кітапты суырып алу үшін оны басыңыз.",
      "books": [
        {
          "title": "Шебер мен Маргарита",
          "author": "Михаил Булгаков",
          "line": "Мәскеу, шайтан және қорқыныштан күшті махаббат."
        },
        {
          "title": "Үш жолдас",
          "author": "Эрих Мария Ремарк",
          "line": "Достық, ескі көлік және бәрібір орын алатын махаббат."
        },
        {
          "title": "Бақбақ шарабы",
          "author": "Рэй Брэдбери",
          "line": "Балалық шақтың тұтас жазы - тірі екеніңді сезіну туралы."
        },
        {
          "title": "Мартин Иден",
          "author": "Джек Лондон",
          "line": "Табандылық матросты қалай жазушыға айналдырады және оның бағасы қандай."
        },
        {"title": "Ұлы Гэтсби", "author": "Фрэнсис Скотт Фицджеральд", "line": "Сән-салтанатты кештер және ешқашан қуып жете алмайтын бір арман."},
        {"title": "Кішкентай ханзада", "author": "Антуан де Сент-Экзюпери", "line": "Әр оқыған сайын жаңаша ашылатын қысқа ертегі."},
        {"title": "Қылмыс пен жаза", "author": "Фёдор Достоевский", "line": "Петербор, бір идея және оның бағасы."},
        {"title": "Тікенекте сайраған құстар", "author": "Колин Маккалоу", "line": "Махаббат пен парыз арасындағы үлкен отбасылық хикая."},
        {
          "title": "34 × Агата Кристи",
          "author": "Агата Кристи",
          "line": "34 детектив оқыдым. Басты сұрақ әрқашан біреу ғана: кім өлтірді?"
        }
      ],
      "boxTitle": "Блайнд-бокс",
      "boxHint": "Менің фигуркаларым сияқты: ішінде не барын ешқашан білмейсің. Қорапты ашып, мен туралы кездейсоқ дерек алыңыз.",
      "boxOpen": "Қорапты ашу",
      "boxAgain": "Тағы бір қорап ашу",
      "boxCount": "Ашылды: {n} / {total}",
      "boxAll": "Барлық деректі көрдіңіз - қайтадан бастаймыз!",
      "facts": [
        "Екі мектепті де үздік аттестатпен бітірдім.",
        "«Кино» тобының концертінде болдым.",
        "Локи есімді неміс овчаркам бар.",
        "Агата Кристидің 34 кітабын оқыдым.",
        "Қазір винил коллекциямда 23 альбом бар.",
        "Волейболда орталық блоктаушы болып ойнадым.",
        "Бойым - 180 см.",
        "Жаздың соңғы күні дүниеге келдім.",
        "Әпкем де ҚБТУ-да оқыған.",
        "Мен өте эмоционалды және сезімтал адаммын.",
        "Киттерді өз көзіммен көруді армандаймын.",
        "Осы жылы шамамен 90 000 минут музыка тыңдадым.",
        "Қытайдағы Чжанцзяцзе «Аватар тауларында» болдым."
      ]
    },
    projects: {
      title: "Жобалар және дағдылар",
      list: [
        { name: "Landing Studio", tag: "Next.js · TypeScript · Tailwind CSS", text: "Жазда шағын бизнеске арнап жасаған лендингтерім: кофехана мен стоматологияға арналған демо-беттер.", link: "landingRepo", linkText: "GitHub-тағы код" },
        { name: "Осы сайт", tag: "HTML · CSS · JavaScript · Web Audio", text: "Түпнұсқа әуен ойнайтын ойнатқышы бар үш тілді жеке сайт. ЖИ-ассистентпен бірге қадам-қадам жасалып, инженерлік жоба ретінде құжатталған.", link: "siteRepo", linkText: "Репозиторий" },
        { name: "Веб-әзірлеу зертханалық жұмыстары", tag: "HTML · CSS · JavaScript", text: "Курстың зертханалық жұмыстары мен жобасы: бет құрылымы, формалар, бейімделгіш дизайн және интерактивтілік." },
        { name: "ОББ зертханалық жұмыстары", tag: "Объектіге бағытталған жобалау", text: "SOLID қағидалары мен жобалау үлгілерін қолданып, кластар мен интерфейстерде жазылған бағдарламалар." },
        { name: "Бағдарламалық инженерия тапсырмалары", tag: "Талаптар · UML · Тестілеу", text: "Курстың практикалық тапсырмаларына арналған талаптар, пайдаланушы әңгімелері (user stories), UML диаграммалары және тест жоспарлары." }
      ],
      skillsTitle: "Дағдылар",
      skills: ["HTML және CSS", "JavaScript", "TypeScript", "Next.js", "Tailwind CSS", "ОББ", "Алгоритмдер", "Git және GitHub", "UML", "Linux негіздері"]
    },
    plans: {
      title: "Болашақ жоспарлар",
      motto: "Ең қызығы әлі алда деп сенемін. Бастысы - қателесуден қорықпау.",
      list: [
        { when: "2028", what: "ҚБТУ-да бакалавриатты аяқтау." },
        { when: "Білім", what: "Мүмкін, магистратураға түсу." },
        { when: "Мансап", what: "Бағдарламашы болып жұмыс істеу, әсіресе банкте немесе финтех командасында." }
      ]
    },
    contact: {
      title: "Байланыс",
      text: "Менімен байланысудың ең ыңғайлы жолы - GitHub. Телефон нөмірім мен мекенжайымды жарияламаймын.",
      github: "GitHub профилім",
      instagram: "Instagram",
      formTitle: "Маған хат жазу",
      name: "Атыңыз",
      email: "Электрондық поштаңыз",
      message: "Хабарлама",
      send: "Жіберу",
      errRequired: "Бұл өрісті толтырыңыз.",
      errEmail: "Дұрыс e-mail енгізіңіз, мысалы name@example.com.",
      errShort: "Хабарлама тым қысқа (кемінде 10 таңба).",
      errLong: "Хабарлама тым ұзын (ең көбі 1000 таңба).",
      ok: "Дайын хабарламасы бар пошта қолданбаңыз ашылып жатыр."
    },
    privacy: {
      title: "Құпиялылық",
      text: "Сайтта cookie, аналитика және трекерлер жоқ. Форма ештеңе сақтамайды - ол тек сіздің пошта қолданбаңызды ашады. Браузерде тек таңдалған тіл сақталады. Барлық фотосуреттер мен суреттер менікі, мен тек бөлісуге дайын нәрсені ғана жариялаймын."
    },
    footer: "© 2026 Мария Бирюкова · ҚБТУ «Бағдарламалық инженерия» курсы үшін ЖИ-ассистентпен жасалған (TSIS #01)"
  }
};
