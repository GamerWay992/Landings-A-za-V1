// Единый источник всего текстового контента и route-конфигов.
// Тексты лучше не править внутри JSX - все централизовано здесь.

export type AudienceCardId =
  | "developers"
  | "agencies"
  | "automation"
  | "self-hosting";

export type BulletCard = {
  id: AudienceCardId;
  title: string;
  description: string;
  bullets: string[];
};

export type InfoBlock = {
  title: string;
  body: string;
  supporting: string;
};

export type LocationItem = {
  name: string;
  flag: string;
};

export type OperatingSystemItem = {
  name: string;
  versions: string;
  logo: "ubuntu" | "debian" | "alma" | "rocky" | "centos" | "windows";
};

export type OperatingSystemGroup = {
  title: string;
  items: OperatingSystemItem[];
};

export type TemplateLogoId =
  | "bitrix"
  | "hestiacp"
  | "fastpanel"
  | "ispmanager"
  | "tinycp"
  | "lamp"
  | "lemp"
  | "docker"
  | "node"
  | "django"
  | "bun"
  | "java"
  | "tomcat"
  | "k3s"
  | "prometheus"
  | "grafana"
  | "ansible"
  | "semaphore"
  | "uptime-kuma"
  | "minio"
  | "pihole"
  | "n8n"
  | "asterisk"
  | "teamspeak"
  | "mailcow"
  | "nextcloud"
  | "pterodactyl"
  | "steamcmd"
  | "torrserver"
  | "keitaro"
  | "openclaw"
  | "hikka"
  | "telemt";

export type TemplateItem = {
  name: string;
  logo: TemplateLogoId;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type ReviewItem = {
  author: string;
  title: string;
  pros: string;
  cons: string;
  body: string[];
  sourceLabel: string;
  sourceHref?: string;
};

export const siteConfig = {
  brandName: "AÉZA",
  funnelId: "aeza-test-first-a",
  variant: "A",
  funnelRoute: "/free-test",
  // До реального запуска сюда нужно подставить конечный URL регистрации/оплаты.
  signupBaseUrl: "https://my.aeza.net/auth/login",
} as const;

export const landingPageCopy = {
  hero: {
    heading: "AMD Ryzen 9 VPS. NVMe. 25 Гбит/с. От €0,02/час.\nAMD Ryzen 9 VPS. NVMe. 25 Gbps. From €0.02/hour.",
    subheading:
      "Общие или выделенные тарифы в 10 локациях в Европе и США. 30+ шаблонов в один клик. Бесплатная защита от DDoS на каждом сервере. Развёртывание за минуты, оплата по часам.\nShared or dedicated plans across 10 locations in Europe and the US. 30+ one-click templates. Free DDoS protection on every server. Deploy in minutes, pay by the hour.",
    cta: "Попробуй БЕСПЛАТНО - регистрация не нужна\nTry it for FREE - No registration needed",
    supportingLine: "Мгновенный доступ через Терминатор. Платёжные данные и создание аккаунта не требуются.\nInstant access via Terminator. No payment info no account creation required.",
    showcaseChips: ["AMD Ryzen 9 9950X", "NVMe", "25 Gbps", "10 locations"],
  },
  whoItsFor: {
    heading: "Создан для тех, кто действительно использует серверы.\nBuilt for people who actually use servers.",
    subheading:
      "Не очередной облачный питч. Конкретная инфраструктура для конкретных задач.\nNot a generic cloud pitch. Specific infrastructure for specific workloads.",
    cards: [
      {
        id: "developers",
        title: "Разработчики и технические специалисты\nDevelopers & Technical Builders",
        description:
          "Разверни свой стек на железе, которое не отстаёт от твоего кода. Docker, API, CI/CD-пайплайны, staging-окружения - настрой один раз и деплой.\nDeploy your stack on hardware that keeps up with your code. Docker, APIs, CI/CD pipelines, staging environments - configure once and ship.",
        bullets: [
          "Docker, Node.js, Django, Bun, Java, k3s в один клик\nOne-click Docker, Node.js, Django, Bun, Java, k3s",
          "Полный root-доступ, любая ОС, любой порт\nFull root access, any OS, any port",
          "Почасовая оплата - запусти для тестирования, отключи когда закончил\nHourly billing - spin up for testing, shut down when done",
        ],
      },
      {
        id: "agencies",
        title: "Агентства и вебмастера\nAgencies & Webmasters",
        description:
          "Размещай клиентские проекты на инфраструктуре под твоим контролем. Запускай панели, CMS и лендинги без совместного использования ресурсов с посторонними.\nHost client projects on infrastructure you control. Run panels, CMS installs, and landing pages without sharing resources with strangers.",
        bullets: [
          "1C-Битрикс, FastPanel, HestiaCP, ispmanager - установка в один клик\n1C-Bitrix, FastPanel, HestiaCP, ispmanager one-click install",
          "LAMP / LEMP стеки готовы за минуты\nLAMP / LEMP stacks ready in minutes",
          "Выделенные ресурсы - никаких шумных соседей на клиентских сайтах\nDedicated resources - no noisy neighbors on your client sites",
        ],
      },
      {
        id: "automation",
        title: "Автоматизация и операторы ботов\nAutomation & Bot Operators",
        description:
          "Постоянно работающая инфраструктура для скриптов, Telegram-ботов, мониторинга и автоматизации рабочих процессов. Работает 24/7 без присмотра.\nAlways-on infrastructure for scripts, Telegram bots, monitoring, and workflow automation. Runs 24/7 without babysitting.",
        bullets: [
          "n8n, Ansible + Semaphore, Prometheus + Grafana доступны\nn8n, Ansible + Semaphore, Prometheus + Grafana available",
          "Uptime Kuma для мониторинга, TeleMT и Hikka для Telegram\nUptime Kuma for monitoring, TeleMT and Hikka for Telegram",
          "Безлимитный трафик - никаких неожиданных счетов за пропускную способность\nUnlimited traffic - no surprise bandwidth bills",
        ],
      },
      {
        id: "self-hosting",
        title: "Самостоятельный хостинг и частная инфраструктура\nSelf-Hosting & Private Infrastructure",
        description:
          "Владей своими данными. Запускай собственное облако, почту и DNS на железе, которое ты сам выбираешь - в локации по твоему выбору.\nOwn your data. Run your own cloud, email, and DNS on hardware you choose - in the location you choose.",
        bullets: [
          "Nextcloud, Mailcow, Pi-hole - в один клик\nNextcloud, Mailcow, Pi-hole one-click",
          "10 локаций: Москва, Франкфурт, Амстердам, Хельсинки\n10 locations including Moscow, Frankfurt, Amsterdam, Helsinki",
          "Полная изоляция - твой сервер, твои правила\nFull isolation - your server, your rules",
        ],
      },
    ] satisfies BulletCard[],
  },
  whyChooseUs: {
    heading: "Что ты на самом деле получаешь.\nWhat you're actually getting.",
    blocks: [
      {
        title: "Актуальное железо.\nCurrent-gen hardware.",
        body: "Процессоры AMD Ryzen 9 9950X, хранилище NVMe и пропускная способность сети 25 Гбит/с. Общее или выделенное распределение ядер на твой выбор, исходя из требований нагрузки.\nAMD Ryzen 9 9950X processors, NVMe storage, and 25 Gbps network bandwidth. Shared or dedicated core allocation of your choice, based on your workload requirements.",
        supporting: "Безлимитный трафик включён во все тарифы.\nUnlimited traffic included on all plans.",
      },
      {
        title: "Почасовая оплата от €0,02.\nHourly billing from €0.02.",
        body: "Платишь только за то, что используешь. Масштабируй ресурсы вверх или вниз через конфигуратор. Без годовых контрактов, скрытых комиссий и неожиданных счетов.\nPay only for what you run. Scale resources up or down through the configurator. No annual contracts, no hidden fees, no surprise invoices.",
        supporting: "Предсказуемые затраты. Точный контроль.\nPredictable costs. Granular control.",
      },
      {
        title: "От регистрации до работающего сервера за минуты.\nFrom signup to running server in minutes.",
        body: "Выбери ОС, локацию, шаблон в один клик - и разверни. 30+ готовых конфигураций для распространённых стеков и инструментов.\nChoose your OS, select your location, pick a one-click template if you want one, and deploy. 30+ pre-built configurations for common stacks and tools.",
        supporting: "Полный root-доступ с момента запуска сервера.\nFull root access from the moment your server is live.",
      },
      {
        title: "Защита от DDoS. Включена. Бесплатно.\nDDoS protection. Included. Free.",
        body: "Каждый сервер поставляется со встроенной защитой от DDoS без дополнительной платы. Не платная надстройка, не функция высшего уровня - это базовый стандарт.\nEvery server ships with integrated DDoS mitigation at no additional cost. Not a paid add-on, not a higher tier feature, it's the baseline.",
        supporting: "Стандартно для всех тарифов, во всех локациях.\nStandard on all plans, all locations.",
      },
      {
        title: "Круглосуточная живая поддержка включена.\n24/7 live support included.",
        body: "К каждому серверу прилагается доступ к живой технической поддержке через чат. Настоящие инженеры. Без платных уровней поддержки - одна и та же команда помогает каждому клиенту на любом тарифе.\nEvery server comes with access to live technical support via chat. Real engineers. No paid support tiers the same team helps every customer on every plan.",
        supporting: "",
      },
    ] satisfies InfoBlock[],
  },
  pricing: {
    heading: "Прозрачные цены. Никакой расшифровки уровней.\nTransparent pricing. No tiers to decode.",
    line: "AMD Ryzen 9 9950X · NVMe · 25 Gbps - from €0.02/hour or €4.94/month",
    supporting:
      "Начни с малого, масштабируй по готовности. Почасовая, суточная или ежемесячная оплата - твой выбор.\nStart small, scale when ready. Hourly, daily, or monthly billing of your choice.",
    trustLink: "Не уверен? Сначала протестируй железо - бесплатно, мгновенно, без регистрации.\nNot sure? Test the hardware first free, instant, no signup.",
  },
  oneClickInstalls: {
    heading: "30+ готовых к развёртыванию шаблонов.\n30+ ready-to-deploy templates.",
    subheading:
      "Пропусти ручную настройку. Выбери шаблон, разверни сервер и приступай к работе. Полный root-доступ. Настраивай всё после развёртывания или используй как есть.\nSkip the manual setup. Select a template, deploy your server, and start working. Full root access. Customize everything after deployment or use it as-is.",
    groups: [
      {
        title: "Веб-хостинг и панели управления\nWeb Hosting & Panels",
        items: "1C-Битрикс · HestiaCP · FastPanel · ispmanager · TinyCP · LAMP · LEMP",
      },
      {
        title: "Стек разработки\nDevelopment Stack",
        items: "Docker · Node.js LTS · Django · Bun · Java · Tomcat · k3s",
      },
      {
        title: "Инфраструктура и мониторинг\nInfrastructure & Monitoring",
        items: "Prometheus + Grafana · Ansible + Semaphore · Uptime Kuma · MinIO · Pi-hole · n8n",
      },
      {
        title: "Сеть, коммуникации и приватные сервисы\nNetwork, Communication & Private Services",
        items: "Asterisk · Teamspeak · Mailcow · Nextcloud · Pterodactyl · steamcmd · TorrServer · Keitaro.io · OpenClaw · Hikka Userbot · TeleMT",
      },
    ],
    supportingLine:
      "Не нашёл то, что нужно? На каждом сервере есть полный root-доступ. Устанавливай что угодно.\nDon't see what you need? Every server comes with full root access. Install anything.",
  },
  locationsAndOs: {
    heading: "10 локаций. 15+ операционных систем. Твоя конфигурация.\n10 locations. 15+ operating systems. Your configuration.",
    subheading:
      "Выбери географию и ОС, подходящие для твоей нагрузки. Каждая комбинация доступна в конфигураторе.\nPick the geography and OS that fits your workload. Every combination is available in the configurator.",
    locationsTitle: "Локации\nLocations",
    locationsBody:
      "Москва, Санкт-Петербург, Франкфурт, Амстердам, Париж, Лондон, Вена, Стокгольм, Хельсинки и Шарлотт (США). Выбирай исходя из требований к задержке, места хранения данных или близости к аудитории.\nMoscow, Saint Petersburg, Frankfurt, Amsterdam, Paris, London, Vienna, Stockholm, Helsinki, and Charlotte (US). Choose based on latency requirements, data residency needs, or audience proximity.",
    operatingSystemsTitle: "Операционные системы\nOperating Systems",
    operatingSystemsBody:
      "Linux - Ubuntu 24.04 / 22.04 / 20.04, Debian 12 / 11 / 10, AlmaLinux 9 / 8, Rocky Linux 9 / 8, CentOS 9 Stream / 7.\nWindows - Windows Server 2022 / 2019 / 2016.",
    locationItems: [
      { name: "Москва\nMoscow", flag: "🇷🇺" },
      { name: "Санкт-Петербург\nSaint Petersburg", flag: "🇷🇺" },
      { name: "Франкфурт\nFrankfurt", flag: "🇩🇪" },
      { name: "Амстердам\nAmsterdam", flag: "🇳🇱" },
      { name: "Париж\nParis", flag: "🇫🇷" },
      { name: "Лондон\nLondon", flag: "🇬🇧" },
      { name: "Вена\nVienna", flag: "🇦🇹" },
      { name: "Стокгольм\nStockholm", flag: "🇸🇪" },
      { name: "Хельсинки\nHelsinki", flag: "🇫🇮" },
      { name: "Шарлотт (США)\nCharlotte (US)", flag: "🇺🇸" },
    ] satisfies LocationItem[],
    operatingSystemGroups: [
      {
        title: "Linux",
        items: [
          { name: "Ubuntu", versions: "24.04 / 22.04 / 20.04", logo: "ubuntu" },
          { name: "Debian", versions: "12 / 11 / 10", logo: "debian" },
          { name: "AlmaLinux", versions: "9 / 8", logo: "alma" },
          { name: "Rocky Linux", versions: "9 / 8", logo: "rocky" },
          { name: "CentOS", versions: "9 Stream / 7", logo: "centos" },
        ],
      },
      {
        title: "Windows",
        items: [
          {
            name: "Windows Server",
            versions: "2022 / 2019 / 2016",
            logo: "windows",
          },
        ],
      },
    ] satisfies OperatingSystemGroup[],
  },
  howItWorks: {
    heading: "Как это работает\nHow it works",
    steps: [
      {
        title: "Шаг 1 - Тест\nStep 1 - Test",
        body: "Попробуй сервер бесплатно через Терминатор. Без аккаунта и платёжных данных. Запускай бенчмарки, проверяй сеть и тестируй процесс развёртывания.\nTry a server free via Terminator. No account, no payment info. Run your benchmarks, check the network, and test your deployment process.",
      },
      {
        title: "Шаг 2 - Настройка и развёртывание\nStep 2 - Configure and deploy",
        body: "Понравилось? Выбери локацию, тариф, ОС. Сервер будет готов за минуты. Полный root-доступ с самого начала.\nLiked what you saw? Choose your location, tariff, OS. Your server is provisioned in minutes. Full root access from the start.",
      },
    ],
  },
  reviews: {
    heading: "Отзывы\nReviews",
    subheading: "Что думают о нас люди, использовавшие наш сервис.\nWhat people who used our service think about us.",
    items: [
      {
        author: "ejproduction",
        title: "Отзыв: Aeza.net - хостинг платный - Отличный хост\nReview: Aeza.net - paid hosting - Great host",
        pros: "Цена, поддержка, стабильность\nPrice, support, stability",
        cons: "Малое количество локаций\nLimited number of locations",
        body: [
          "Использую данный хостинг более года. Отзывчивая и лояльная поддержка, удобный интерфейс кабинета, очень хорошее соотношение цена/качество.\nI have been using this hosting for over a year. Responsive and accommodating support, a convenient control panel interface, very good price-to-quality ratio.",
          "Были моменты, когда сервера простаивали несколько часов, но это было давно и несколько раз. С тех пор все стабильно.\nThere were moments when servers were down for a few hours, but that was a long time ago and only happened a couple of times. Everything has been stable since.",
          "Покупаю несколько видов серверов, и ко всем поддержка относится одинаково хорошо. Не важно, тариф за 500р или за 5000р у тебя.\nI purchase several types of servers, and the support treats them all equally well. It doesn't matter whether your plan costs 500 or 5000 rubles.",
          "Большое количество ивентов, розыгрышей, трансляций. Очень открыты для своей аудитории. Рекомендую!\nLots of events, giveaways, and streams. They are very open with their audience. Highly recommend!",
        ],
        sourceLabel: "Отзовик",
      },
      {
        author: "stasink",
        title: "Отзыв: Aeza.net - хостинг платный - Всё что для меня нужно\nReview: Aeza.net - paid hosting - Everything I need",
        pros: "Все плюсы описаны в тексте. Наверняка их больше Но те что важны для меня я уже описал.\nAll the pros are described in the text. There are certainly more, but the ones important to me I have already mentioned.",
        cons: "Как таковых минусов я не могу обозначить. По крайней мере пока,\nI cannot identify any real cons. At least not yet.",
        body: [
          "Два года назад начал использовать аеза.net и остаюсь верным этому хостингу.\nI started using aeza.net two years ago and have remained loyal to this hosting provider.",
          "Отличные цены на VPS, множество локаций и отзывчивая служба поддержки - это то, что делает этот хостинг лучшим выбором для моих проектов.\nExcellent VPS prices, many locations, and responsive support - that is what makes this hosting the best choice for my projects.",
          "Рекомендую его всем, кто ценит качественный хостинг.\nI recommend it to anyone who values quality hosting.",
        ],
        sourceLabel: "Отзовик",
      },
      {
        author: "20seven7",
        title: "Отзыв: Aeza.net - хостинг платный - Мне нравится, пользуюсь с августа 2024\nReview: Aeza.net - paid hosting - I like it, using since August 2024",
        pros: "работает стабильно, есть телеграмм-канал, где помогают\nworks stably, there is a Telegram channel where they help",
        cons: "не нашел, но иногда жаба душит меня\nhaven't found any, though sometimes the price pinches me",
        body: [
          "Пользуюсь с августа. Мне всё нравится. У меня есть еще серверы у двух других поставщиков услуг. Там переодически падают сервера мои. У Аезы я использую Германию.\nUsing it since August. I like everything. I also have servers with two other providers. My servers there occasionally go down. With Aeza I use Germany.",
          "Других поставщиков выбрал для диверсификации. Скорее всего 4ый сервер я возьму у Аезы, но не в Германии, а в другой стране.\nI chose other providers for diversification. Most likely I will get my 4th server from Aeza, but not in Germany - in another country.",
          "Чтобы ни у кого не возникло вопросов, что я бот - оставлю эти цифры 8293. И теперь гадайте, что это.\nTo make sure no one thinks I am a bot - I'll leave these digits: 8293. Now you can guess what they mean.",
          "сначала я подумал, что попал в секту, а оказалось, что пользователи аезы фанатеют от нее. И часто пишут одно матное слово с буквой е. Это у них фишка такая. Но главное - то, что качество хорошее. Немного дороговато, зато меньше мороки\nAt first I thought I had joined a cult, but it turned out Aeza users are just fans of it. They often write a certain word with the letter 'e'. That's their thing. But the main point - the quality is good. A bit pricey, but less hassle.",
        ],
        sourceLabel: "Отзовик",
        sourceHref: "https://otzovik.com/review_16736126.html",
      },
      {
        author: "fireman322",
        title: "Отзыв: Aeza.net - хостинг платный - Хостинг топ\nReview: Aeza.net - paid hosting - Top hosting",
        pros: "дешевые сервера, реферальная прфограмма, удобный тг бот, развитие комьюнити. быстрая поддержка\ncheap servers, referral program, convenient Telegram bot, community development, fast support",
        cons: "неудобный мобильный сайт\ninconvenient mobile site",
        body: [
          "Хостинг привлек низкими ценами, хорошими серверами и, конечно, маркетинговым отделом, который создает рекламу с анимешными девочками и мемами\nThe hosting attracted me with low prices, good servers, and of course, the marketing department that creates ads with anime girls and memes.",
          "Понравились: дешевые сервера, возможность выбора на час, промо тариф, реферальная программа, бонусы, удобный тг бот (который во многом убирет необходимость входа на сайт)\nLiked: cheap servers, ability to rent by the hour, promo plan, referral program, bonuses, convenient Telegram bot (which largely eliminates the need to log into the website).",
          "ткже нравится отношение к клинтам и развитие комьюниити, есть чаты, кналы в тг, ролики на ютубе и другое, также хочу выделить поддержку, которая ответила мне в тг сразу же\nAlso like the attitude toward clients and community development - there are chats, Telegram channels, YouTube videos and more. Support responded to me in Telegram immediately.",
          "из минусов могу выделить не самый удобный для меня сайт, а также нудобный мобильный сайт (приходиться включать версию для пк) но этот минус невилиурется всеми плюсами, а также тг ботом, так что я перешел с других сервисов на этот\nAmong the cons - the website isn't the most convenient for me, and the mobile site is awkward (you have to enable desktop mode), but this is outweighed by all the pros and the Telegram bot, so I switched from other services to this one.",
        ],
        sourceLabel: "Отзовик",
        sourceHref: "https://otzovik.com/review_16895218.html",
      },
      {
        author: "The Kosmos",
        title: "Отзыв: Aeza.net - хостинг платный - Отличный хостинг - KOSMOS\nReview: Aeza.net - paid hosting - Excellent hosting - KOSMOS",
        pros: "Стабильная сеть, поддержка отвечает быстро, хорошие цены\nStable network, fast support responses, good prices",
        cons: "Нету\nNone",
        body: [
          "Отличный хостинг! Недавно купил свой первый виртуальный сервер, и пока что всё нравиться!\nExcellent hosting! Recently bought my first virtual server and so far everything is great!",
          "Поддержка отвечает достаточно быстро. Проблем с сетью и стабильностью нету.\nSupport responds quite quickly. No issues with network or stability.",
        ],
        sourceLabel: "Отзовик",
      },
      {
        author: "Mir250607",
        title: "Отзыв: Aeza.net - хостинг платный - Лутщый\nReview: Aeza.net - paid hosting - The Best",
        pros: "Служба поддержки [название компании] заслуживает особого упоминания. Они всегда готовы помочь, быстро реагируют на запросы и решают любые проблемы, с которыми я сталкивался.\nThe support team at [company name] deserves special mention. They are always ready to help, respond quickly to requests, and resolve any issues I have encountered.",
        cons: "Нету\nNone",
        body: [
          "Я давно пользуюсь услугами [название хостинг-провайдера], и могу с уверенностью сказать, что это один из лучших платных хостинг-провайдеров на рынке.\nI have been using [hosting provider name]'s services for a long time and can say with confidence that it is one of the best paid hosting providers on the market.",
          "Что меня действительно впечатлило, так это стабильная работа серверов и высокая скорость загрузки моего веб-сайта. Мои посетители замечают быструю загрузку страниц, что положительно сказывается на опыте пользователей.\nWhat really impressed me is the stable server operation and the fast loading speed of my website. My visitors notice the quick page loads, which positively impacts the user experience.",
          "Служба поддержки [название компании] заслуживает особого упоминания. Они всегда готовы помочь, быстро реагируют на запросы и решают любые проблемы, с которыми я сталкивался.\nThe support team at [company name] deserves special mention. They are always ready to help, respond quickly to requests, and resolve any issues I have encountered.",
          "Кроме того, [название компании] предлагает множество дополнительных функций и инструментов, которые делают управление веб-сайтом проще и более эффективным.\nFurthermore, [company name] offers many additional features and tools that make website management simpler and more efficient.",
          "Если вы ищете надежный и качественный хостинг-провайдер, [название компании] - отличный выбор. Я с уверенностью рекомендую их услуги всем, кто хочет получить максимальную производительность и поддержку для своего веб-проекта.\nIf you are looking for a reliable and quality hosting provider, [company name] is an excellent choice. I confidently recommend their services to anyone who wants maximum performance and support for their web project.",
        ],
        sourceLabel: "Отзовик",
      },
      {
        author: "Kinotvnet",
        title: "Отзыв: Aeza.net - хостинг платный - Отлично\nReview: Aeza.net - paid hosting - Excellent",
        pros: "Моментальный активация и дружной служба поддержки\nInstant activation and friendly support team",
        cons: "Данный момент одного минуса для пополнения международных карты в системе выбран paypal, а через paypal пополнить с visa картой Узбекистан нельзя. Но есть способ через crypto валюты с чуть больше комиссию.\nThe only current downside is that for international card top-ups only PayPal is available, and you cannot top up via PayPal with a Uzbekistan Visa card. However, there is a way through crypto with slightly higher fees.",
        body: [
          "Воспользуюсь услугам Аеза наверное уже года. На данный момент у меня активный VPS сервер из локации Москва.\nI have been using Aeza's services for about a year now. I currently have an active VPS server in the Moscow location.",
          "У тарифа указано скорость 25 gb/s, в практике 5-7 gb/s. Вполне достаточно учитывая что считаясь это общий канал, не нарезая представляет.\nThe plan states 25 Gbps speed; in practice it is 5–7 Gbps. Quite sufficient considering it is a shared channel.",
          "В общем я доволен, также рекомендую тех кто рассматривается услуги Аеза.\nIn general I am satisfied, and I also recommend it to those who are considering Aeza's services.",
        ],
        sourceLabel: "Отзовик",
      },
      {
        author: "DimaXeon",
        title: "Отзыв: Aeza.net - хостинг платный - Отличный хостинг!\nReview: Aeza.net - paid hosting - Excellent hosting!",
        pros: "Скорость, поддержка, цены. стабильность, коммьюнити\nSpeed, support, prices, stability, community",
        cons: "Не нашёл\nNone found",
        body: [
          "Покупаю у аезы сервера с 2023 года, за это время опыт исключительно положительный!\nI have been buying servers from Aeza since 2023, and the experience has been exclusively positive throughout!",
          "Скорости на серверах хорошие, особенно на новых в Германии, Москве, Санкт-Петербурге, там у меня скорости доходят до 20 гигабит в секунду, что для сервера за 5 евро отличный показатель!\nServer speeds are good, especially on the new ones in Germany, Moscow, and Saint Petersburg - my speeds there reach up to 20 Gbps, which is excellent for a server costing €5!",
          "Поддержка отвечает быстро\nSupport responds quickly.",
        ],
        sourceLabel: "Отзовик",
      },
      {
        author: "bvrus",
        title: "Отзыв: Aeza.net - хостинг платный - Топ за свои деньги\nReview: Aeza.net - paid hosting - Top value for money",
        pros: "поддержка, качество, выбор локация\nsupport, quality, location selection",
        cons: "цена(субъективно)\nprice (subjective)",
        body: [
          "Пользуюсь услугами Aeza уже несколько месяцев, и пока что впечатления исключительно положительные. Для моих личных сервисов и повседневных серверных задач подходит идеально, за всё это время не было нареканий по поводу стабильности работы.\nI have been using Aeza's services for several months now, and so far the impressions are exclusively positive. It is perfect for my self-hosted services and day-to-day server workloads, and throughout this time there have been no complaints about stability.",
          "Сервера работают без сбоев, пинг достойный, как и скорость. В выборке локаций - самые популярные страны, но список расширяется).\nServers run without failures, ping is decent, as is the speed. The location selection includes the most popular countries, and the list is growing.",
          "Отдельно стоит отметить поддержку - ребята действительно отзывчивые и компетентные. Все вопросы решаются быстро, даже если это что-то нестандартное (помогают даже устанавливать различный софт на сервак).\nThe support deserves special mention - the team is genuinely responsive and competent. All questions are resolved quickly, even non-standard ones (they even help install various software on the server).",
          "Не могу конечно утверждать что он идеальный, но для моих целей Aeza подходит идеально). Другие опробованные мной хостеры были хуже.\nI cannot claim it is perfect, but for my purposes Aeza is ideal. Other hosts I have tried were worse.",
          "Из минусов - ценник выше остальных, но в текущих реалиях это не критично.\nOn the downside - the price is higher than others, but in the current environment this is not critical.",
        ],
        sourceLabel: "Отзовик",
      },
      {
        author: "n-ith",
        title: "Отзыв: Aeza.net - хостинг платный - Замечательны хостинг\nReview: Aeza.net - paid hosting - Wonderful hosting",
        pros: "поддержка, скорость, качество услуг\nsupport, speed, service quality",
        cons: "нет\nnone",
        body: [
          "Товар/услугу предоставили бесплатно или со скидкой, с условием написания отзыва.\nThe product/service was provided free of charge or at a discount on the condition of writing a review.",
          "Я пользуюсь Aez'ой уже месяц, и у меня только положительные эмоции. Тариф, который я выбрал в Санкт-Петербурге, реально оправдывает себя – всё работает очень быстро и стабильно. Никаких лагов и зависаний).\nI have been using Aeza for a month and I have only positive emotions. The plan I chose in Saint Petersburg really delivers - everything works very fast and stably. No lags or freezes.",
          "Особенно радует скорость сети (8 Гбит/сек), это вообще просто космос! Работает настолько шустро, что конкуренты (от которых я перешел) кажутся просто медленными.\nThe network speed (8 Gbps) is especially pleasing - it is simply out of this world! It works so fast that competitors I switched from seem simply slow.",
          "Однако, есть один момент, который хотелось бы улучшить – это способ оплаты. Было бы круто, если бы оплата производилась в рублях по официальному курсу, ведь сейчас приходится переплачивать по 130 руб за евро((\nHowever, there is one aspect I would like to see improved - the payment method. It would be great if payment could be made in rubles at the official exchange rate, since currently you end up overpaying at 130 rubles per euro.",
          "Пополнение через крипту уже достало, лишний геморрой. Надеюсь, в будущем мое пожелание учтут)\nTopping up via crypto is already getting old - it's an unnecessary hassle. I hope they will take my suggestion into account in the future.",
          "Aeza - отличный выбор для тех, кто ценит скорость и надежность\nAeza is an excellent choice for those who value speed and reliability.",
        ],
        sourceLabel: "Отзовик",
      },
      {
        author: "Huilo4",
        title: "Отзыв: Aeza.net - хостинг платный - хороший хостинг\nReview: Aeza.net - paid hosting - good hosting",
        pros: "почасовая оплата\nhourly billing",
        cons: "мало промо серверов\nfew promo servers",
        body: [
          "Скачал с торрента файлы, перезалил в телегу, очнь удобно на 2 часа арендовал мощный виртуальник дела сделал и все. рекомендую\nDownloaded files from a torrent, re-uploaded them to Telegram - very convenient. Rented a powerful virtual server for 2 hours, got the job done and that's it. Recommend.",
        ],
        sourceLabel: "Отзовик",
      },
      {
        author: "knonim",
        title: "Отзыв: Aeza.net - хостинг платный - Хороший VPS\nReview: Aeza.net - paid hosting - Good VPS",
        pros: "Скорость, удобство\nSpeed, convenience",
        cons: "Долгие ответы от поддержки, но и запросы были не шибко умные\nSlow support responses, though the queries weren't the smartest either",
        body: [
          "Пользуюсь аезой почти 9 месяцев (VPS)\nI have been using Aeza for almost 9 months (VPS).",
          "Очень быстрый запуск виртуального сервера, автоматическая переустановка, если это требуется. Та к как в начале использования VPS очень много косячил, данная функция была крайне необходима.\nVery fast virtual server launch, automatic reinstallation if needed. Since I made a lot of mistakes at the beginning of using VPS, this function was absolutely necessary.",
          "Также хотел бы отметить скорость арендуемых серверов, до 1000мбит и это не может не радовать за такую цену.\nI would also like to note the speed of the rented servers - up to 1000 Mbps, which is great for the price.",
        ],
        sourceLabel: "Отзовик",
      },
      {
        author: "Cododel",
        title: "Отзыв: Aeza.net - хостинг платный - Честно, Производительно, Быстро\nReview: Aeza.net - paid hosting - Honest, Performant, Fast",
        pros: "Производительность Честность Скорость Стабильность Поддержка Локации Промо Терминатор\nPerformance Honesty Speed Stability Support Locations Promo Terminator",
        cons: "Технические работы\nMaintenance downtime",
        body: [
          "Перешел на него с таймвеба.\nSwitched to it from Timeweb.",
          "Вот есть один хостер ( не будем тыкать), который без предупреждений цены в x2 недавно поднял и пересчитал под них уже проплаченные периоды\nThere is one host (we won't name names) that recently doubled its prices without warning and recalculated already-paid billing periods accordingly.",
          "А на аезе все ровно, и механика оплаты честная\nWith Aeza everything is straightforward and the billing mechanics are fair.",
          "Ну и скорость интернета радует, плюс есть у клиентов хосты с тарифами по 32$, которые при установке зависимостей и сборке проектов делают это раза в три медленнее чем аезовские за 6$\nThe internet speed is also pleasing - some clients have hosts on $32 plans that install dependencies and build projects three times slower than Aeza's $6 plans.",
          "Брал еще у hostkey и в yun62, у первого были проблемы со скоростью вроде, уже не помню, а второй выделился 15% дропа пакетов при анализе mytraceroute\nI also tried hostkey and yun62 - the first had speed issues I think, while the second stood out with 15% packet loss in mytraceroute analysis.",
          "Реф систему тоже плюс в копилку\nThe referral system is also a plus.",
          "Поддержка не игнорит, вопросы решаются, платформа развивается, локаций много (побольше чем у некоторых)\nSupport doesn't ignore you, issues get resolved, the platform is evolving, and there are many locations (more than some competitors).",
          "В плюсах терминатор записал - советую ознакомиться. Применение думаю чисто в образовательных целях полезным будет или для разовых действий, но штука прикольная.\nI listed Terminator in the pros - I recommend checking it out. Useful for educational purposes or one-time actions, and it's a cool tool.",
          "Ну и я тут не только чтобы нахваливать, есть чего не нравится.\nAnd I'm not here just to praise - there are things I don't like.",
          "Был случай, когда реферал не засчитался из-за технических работ.\nThere was a case where a referral wasn't credited due to maintenance.",
          "В поддержке просто подтвердили факт проведения тех работ в то время и больше ничего. (Даже тикет вроде открытым висит до сих пор)\nSupport simply confirmed that maintenance was taking place at that time and nothing more. (The ticket seems to still be open.)",
          "В целом меня эта ситуация не сильно напрягает, но осадочек остался\nOverall this situation doesn't bother me much, but it left a bad taste.",
          "У меня не подходе довольно крупный клиент, который мог бы обеспечивать хороший доход с одной рефералки, но эта ситуация с возможным «незачетом» меня расстраивает…\nI have a fairly large client coming up who could provide good income from a single referral, but this situation with a possible 'non-credit' worries me…",
          "В целом рекомендательная!\nOverall - recommended!",
        ],
        sourceLabel: "Отзовик",
      },
    ] satisfies ReviewItem[],
  },
  faq: {
    items: [
      {
        question: "Как быстро я могу развернуть сервер?\nHow fast can I deploy my server?",
        answer:
          "Несколько минут. Выбери конфигурацию, операционную систему или шаблон - и сервер будет готов к работе почти мгновенно.\nMinutes. Choose your configuration, select an OS or template, and your server is provisioned and accessible almost immediately.",
      },
      {
        question: "Оплата почасовая, суточная или ежемесячная?\nIs billing hourly, daily, or monthly?",
        answer:
          "Все три варианта. Доступна почасовая, суточная и ежемесячная оплата. Выбери то, что подходит тебе.\nAll three. Hourly, daily, and monthly billing are available. Pick whichever fits your usage pattern.",
      },
      {
        question: "Можно ли масштабироваться позже?\nCan I scale later?",
        answer:
          "Да. Настрой CPU, оперативную память и хранилище через конфигуратор без переноса на другой сервер. Увеличивай ресурсы когда нужно, уменьшай когда не нужно.\nYes. Adjust CPU, RAM, and storage through the configurator without migrating to a different server. Scale up when you need more, scale down when you don't.",
      },
      {
        question: "Какие операционные системы доступны?\nWhich operating systems are available?",
        answer:
          "Ubuntu (24.04, 22.04, 20.04), Debian (12, 11, 10), AlmaLinux (9, 8), Rocky Linux (9, 8), CentOS (9 Stream, 7) и Windows Server (2022, 2019, 2016).\nUbuntu (24.04, 22.04, 20.04), Debian (12, 11, 10), AlmaLinux (9, 8), Rocky Linux (9, 8), CentOS (9 Stream, 7), and Windows Server (2022, 2019, 2016).",
      },
      {
        question: "Включена ли защита от DDoS?\nIs DDoS protection included?",
        answer:
          "Да. Встроенная защита от DDoS включена бесплатно на каждом сервере, в каждом тарифе, в каждой локации. Это не дополнение.\nYes. Integrated DDoS protection is included free on every server, every plan, every location. It's not an add-on.",
      },
      {
        question: "Могу ли я выбрать локацию сервера?\nCan I choose a server location?",
        answer:
          "Да. 10 локаций: Москва, Санкт-Петербург, Франкфурт, Амстердам, Париж, Лондон, Вена, Стокгольм, Хельсинки и Шарлотт (США).\nYes. 10 locations: Moscow, Saint Petersburg, Frankfurt, Amsterdam, Paris, London, Vienna, Stockholm, Helsinki, and Charlotte (US).",
      },
      {
        question: "Есть ли бесплатный тест?\nIs there a free test available?",
        answer:
          "Да. Протестируй сервер бесплатно через Терминатор - без аккаунта и платёжных данных.\nYes. Test a server for free via Terminator - no account, no payment info required.",
      },
    ] satisfies FaqItem[],
  },
  finalCta: {
    heading: "Попробуй сейчас.\nTry it Now",
    subheading:
      "Бесплатный тестовый сервер - без регистрации и создания аккаунта.\nFree test server - no registration or account creation needed.",
    cta: "Попробуй БЕСПЛАТНО - регистрация не нужна\nTry it for FREE - No registration needed",
    supportingLine: "От €0,02/час, когда будешь готов к развёртыванию.\nFrom €0.02/hour when you're ready to deploy.",
  },
} as const;

export const funnelPageCopy = {
  serverTest: {
    contextLine: "Твой бесплатный сервер готов. Тестируй прямо сейчас.\nYour free server is ready. Test it now.",
    supportingLine: "Это живой сервер, выполняющий любую команду. Проверь скорость.\nThis is a live server running any command. Check the speed.",
  },
  bonusCapture: {
    heading: "Готов к развёртыванию? Ещё одна вещь.\nReady to deploy? One more thing first.",
    bonusHeading: "15% кэшбэк на первое пополнение.\n15% cashback on your first Top-up.",
    body: "15% кэшбэк на первое пополнение. Пополни счёт и получи 15% обратно в виде бонусных кредитов. Используй на серверы, резервные копии, дополнительные IP или что угодно на платформе - по твоему выбору.\n15% cashback on your first top-up. Add funds to your account and get 15% back as bonus credit. Use it toward servers, backups, additional IPs, or anything else on the platform - your choice.",
    urgencyLine:
      "Забери свой кэшбэк сейчас!\nClaim your cashback now!",
    formIntro:
      "Введи email, чтобы получить 15% кэшбэк и продолжить развёртывание.\nEnter your email to claim the 15% cashback and continue the deployment.",
    consent:
      "Я согласен получать обновления продукта и коммерческие сообщения.\nI agree to receive product updates and commercial communications.",
    microcopy:
      "Мы отправляем обновления продукта и редкие предложения. Без спама. Отписка в любое время.\nWe send product updates and occasional offers. No spam. Unsubscribe anytime.",
  },
  purchase: {
    heading: "Разверни свой сервер.\nDeploy your server.",
    specs: "AMD Ryzen 9 9950X · NVMe · 25 Gbps · Free DDoS · From €0.02/hour",
    cashbackReminder:
      "Твой 15% кэшбэк применяется автоматически при создании аккаунта через кнопку ниже.\nYour 15% cashback is applied automatically when you create your account through the button below.",
    cta: "Купить сервер - создать аккаунт\nBuy server - create account",
    microcopy:
      "Перенаправляет на Aéza для создания аккаунта, настройки сервера и оплаты.\nRedirects to Aéza to create your account, configure your server, and complete payment.",
    trustLines: [
      "15% кэшбэк на первое пополнение\n15% cashback on your first top-up",
      "Почасовая оплата от €0,02 - без минимальных обязательств\nHourly billing from €0.02 - no minimum commitment",
      "Бесплатная защита от DDoS включена\nFree DDoS protection included",
      "30+ шаблонов для развёртывания в один клик\n30+ one-click deploy templates",
      "10 серверных локаций в Европе и США\n10 server locations across Europe and the US",
    ],
  },
  strategyNotes: {
    whyCashbackFramingMatters:
      "The email capture is framed as \"claim the cashback\" rather than \"subscribe to our newsletter.\" The visitor gets something tangible (15% back) in exchange for their email. The consent checkbox is separate and unchecked by default for GDPR compliance. The microcopy reassures them it's not a spam trap.",
  },
} as const;
