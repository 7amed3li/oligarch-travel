// Guide pages (checklist item 49 pattern, batch C): long-form
// answer-first pages for buyer questions the tour pages cannot hold.
// Every fact in this copy is verifiable on this site: credentials from
// the /guide page, review scores from the site's own trust data
// (TRUST in data/tours.ts, with profile links in data/links.ts),
// prices interpolated by the page components from data/prices.json and
// data/builder.ts — never re-typed here except inside FAQ answers,
// which repeat the same published figures.
import type { Locale } from '@/data/tours';

export interface GuideSection {
  heading: string;
  paras: string[];
  bullets?: string[];
}
export interface GuideFaq {
  q: string;
  a: string;
}
export interface GuidePageDef {
  slug: string;
  seoTitle: Record<Locale, string>;
  seoDesc: Record<Locale, string>;
  h1: Record<Locale, string>;
  crumbLabel: Record<Locale, string>;
  intro: Record<Locale, string>;
  sections: Record<Locale, GuideSection[]>;
  faq: Record<Locale, GuideFaq[]>;
  /** Section indexes after which the page inserts its data blocks. */
  priceTableAfter?: number;
  splitTableAfter?: number;
  reviewsAfter?: number;
  img: string;
  /** Batch E: real guiding photos rendered under the lead, with captions. */
  photos?: { src: string; caption: Record<Locale, string> }[];
}

export const BEST_GUIDE_PAGE: GuidePageDef = {
  slug: 'best-private-tour-guide-istanbul',
  img: '/img/portrait-v2.webp',
  photos: [
    {
      src: 'guide-hagia-sophia.webp',
      caption: {
        en: 'Ergin guiding a private group inside Hagia Sophia',
        de: 'Ergin führt eine private Gruppe durch die Hagia Sophia',
        zh: 'Ergin 在圣索菲亚大教堂内为私人团讲解',
        tr: "Ergin, Ayasofya'da özel bir gruba rehberlik ederken",
        ru: 'Эргин ведёт частную экскурсию внутри собора Святой Софии',
      },
    },
    {
      src: 'guide-mosque-group.webp',
      caption: {
        en: 'Ergin with a private group inside an Istanbul mosque',
        de: 'Ergin mit einer privaten Gruppe in einer Istanbuler Moschee',
        zh: 'Ergin 与私人团在伊斯坦布尔一座清真寺内',
        tr: "Ergin, İstanbul'da bir camide özel grubuyla",
        ru: 'Эргин с частной группой внутри стамбульской мечети',
      },
    },
  ],
  seoTitle: {
    en: 'Best Private Tour Guide in Istanbul — Licensed, 32 Years | BYZIST',
    de: 'Bester privater Tourguide in Istanbul — lizenziert, 32 Jahre | BYZIST',
    zh: '伊斯坦布尔最佳私人导游——持证,32 年经验 | BYZIST',
    tr: 'İstanbul’un En İyi Özel Tur Rehberi — Lisanslı, 32 Yıl | BYZIST',
    ru: "Лучший частный гид в Стамбуле — лицензированный, 32 года опыта | BYZIST",
  },
  seoDesc: {
    en: 'What makes the best private tour guide in Istanbul — and how Ergin Karakoyun measures up: licensed guide, founding delegate of the Chamber of Turkey Guides, 32 years in Sultanahmet, TripAdvisor 4.7/5 (58 reviews), Airbnb 4.86 (36). Private tours from €50 per group.',
    de: 'Was den besten privaten Tourguide in Istanbul ausmacht — und wie Ergin Karakoyun abschneidet: lizenzierter Guide, Gründungsdelegierter der türkischen Guide-Kammer, 32 Jahre in Sultanahmet, TripAdvisor 4,7/5 (58 Bewertungen), Airbnb 4,86 (36). Private Touren ab €50 pro Gruppe.',
    zh: '伊斯坦布尔最佳私人导游的标准是什么——Ergin Karakoyun 如何达标:持证导游、土耳其导游协会创始代表、苏丹艾哈迈德 32 年经验、TripAdvisor 4.7/5(58 条评价)、Airbnb 4.86(36 条)。私人游每组 €50 起。',
    tr: 'İstanbul’un en iyi özel tur rehberini ne belirler — ve Ergin Karakoyun bu ölçütlere nasıl uyar: lisanslı rehber, Türkiye Rehberler Odası kurucu delegesi, Sultanahmet’te 32 yıl, TripAdvisor 4,7/5 (58 yorum), Airbnb 4,86 (36). Özel turlar grup başına €50’den başlar.',
    ru: "Что делает частного гида в Стамбуле лучшим — и как Эргин Каракоюн соответствует этим критериям: лицензированный гид, делегат-основатель Палаты гидов Турции, 32 года в Султанахмете, TripAdvisor 4,7/5 (58 отзывов), Airbnb 4,86 (36). Частные туры от €50 за группу.",
  },
  h1: {
    en: 'Best Private Tour Guide in Istanbul',
    de: 'Bester privater Tourguide in Istanbul',
    zh: '伊斯坦布尔最佳私人导游',
    tr: 'İstanbul’un En İyi Özel Tur Rehberi',
    ru: "Лучший частный гид в Стамбуле",
  },
  crumbLabel: {
    en: 'Best Private Tour Guide',
    de: 'Bester privater Tourguide',
    zh: '最佳私人导游',
    tr: 'En İyi Özel Tur Rehberi',
    ru: "Лучший частный гид",
  },
  intro: {
    en: 'If you are comparing private guides in Istanbul, the honest answer is that “best” is a checklist, not a slogan: a real licence, decades on these streets, reviews you can verify on independent platforms, and prices published before you book. Ergin Karakoyun ticks every line — licensed professional tourist guide, founding delegate of the Chamber of Turkey Guides, 32 years guiding in Sultanahmet, and the guide who led the very first Topkapi Palace night tour on 29 June 2024.',
    de: 'Wenn Sie private Guides in Istanbul vergleichen, ist die ehrliche Antwort: „Bester“ ist eine Checkliste, kein Werbespruch — eine echte Lizenz, Jahrzehnte auf diesen Straßen, Bewertungen, die Sie auf unabhängigen Plattformen prüfen können, und Preise, die vor der Buchung veröffentlicht sind. Ergin Karakoyun erfüllt jeden Punkt: lizenzierter professioneller Touristenguide, Gründungsdelegierter der türkischen Guide-Kammer, 32 Jahre in Sultanahmet — und der Guide, der am 29. Juni 2024 die allererste Topkapi-Palast-Nachttour führte.',
    zh: '如果您正在比较伊斯坦布尔的私人导游,诚实的答案是:“最佳”是一份清单,不是一句口号——真实的执照、在这些街道上数十年的经验、可在独立平台上核实的评价,以及预订前就公布的价格。Ergin Karakoyun 每一项都达标:持证专业导游、土耳其导游协会创始代表、在苏丹艾哈迈德执业 32 年,并且是 2024 年 6 月 29 日托普卡珀宫首次夜游的带队导游。',
    tr: 'İstanbul’da özel rehberleri karşılaştırıyorsanız dürüst cevap şu: “en iyi” bir slogan değil, bir kontrol listesidir — gerçek bir lisans, bu sokaklarda on yıllar, bağımsız platformlarda doğrulayabileceğiniz yorumlar ve rezervasyondan önce yayınlanmış fiyatlar. Ergin Karakoyun her maddeyi karşılar: lisanslı profesyonel turist rehberi, Türkiye Rehberler Odası kurucu delegesi, Sultanahmet’te 32 yıl — ve 29 Haziran 2024’te ilk Topkapı Sarayı gece turunu yöneten rehber.',
    ru: "Если вы сравниваете частных гидов в Стамбуле, честный ответ таков: «лучший» — это контрольный список, а не лозунг: настоящая лицензия, десятилетия на этих улицах, отзывы, которые можно проверить на независимых платформах, и цены, опубликованные до бронирования. Эргин Каракоюн отмечает каждую строку — лицензированный профессиональный туристический гид, делегат-основатель Палаты гидов Турции, 32 года работы гидом в Султанахмете и гид, который провёл самый первый ночной тур во дворце Топкапы 29 июня 2024 года.",
  },
  sections: {
    en: [
      {
        heading: 'What to check before you call anyone “best”',
        paras: [
          'Guiding visitors inside Istanbul’s museums and palaces is a licensed profession in Türkiye. Before the superlatives, check the basics — they separate a professional from a tout with a flag:',
        ],
        bullets: [
          'A real guide licence, and a licensed operator behind the tour (here: Oligarch Tour, TÜRSAB document no. 14998).',
          'Reviews on independent platforms you can open yourself — not screenshots on a sales page.',
          'Published prices, stated per group or per person, before you commit to anything.',
          'The person you book is the person who guides you — not a substitute sent on the day.',
          'Guiding in your language, by the guide himself.',
        ],
      },
      {
        heading: 'Ergin Karakoyun’s credentials',
        paras: [
          'Ergin has guided in Sultanahmet for 32 years and is a founding delegate of the Chamber of Turkey Guides — the body that represents the profession he helped organise. He guided on the first night Topkapi Palace ever opened after dark, on 29 June 2024, and has run that night tour every season since. Cameras have followed him for a while: National Geographic filmed him guiding at Topkapi Palace in 1996, and he is the guide in episode 7 of TRT tabii’s “Like a Dream: Istanbul”.',
          'Tours run in English, German, Chinese and Turkish — the four languages this site is published in — and every tour is private: your group only, up to 8 guests.',
        ],
      },
      {
        heading: 'Reviews you can check yourself',
        paras: [
          'Do not take this page’s word for the scores — open the profiles. The same ratings are shown across this site, and they live on platforms BYZIST does not control:',
        ],
      },
      {
        heading: 'Tours and prices — published, per group',
        paras: [
          'Every set tour is one flat price per private group of up to 8 guests; entrance tickets are per person and listed separately on each tour page. No quote forms, no “price on request” for the standard tours:',
        ],
      },
      {
        heading: 'How booking works',
        paras: [
          'Pick a set tour below, or build your own itinerary on the homepage: a private guide costs €180 for 3 hours or €235 for 6 hours, with hotel pickup available at €25 per group. A 25% deposit confirms the booking, Ergin confirms personally on WhatsApp, and Old City tours meet in front of the Four Seasons Hotel in Sultanahmet. The guide you book is the guide who meets you.',
        ],
      },
    ],
    de: [
      {
        heading: 'Was Sie prüfen sollten, bevor Sie jemanden „den Besten“ nennen',
        paras: [
          'Besucher durch Istanbuls Museen und Paläste zu führen, ist in der Türkei ein lizenzierter Beruf. Prüfen Sie vor den Superlativen die Grundlagen — sie trennen den Profi vom Schlepper mit Fähnchen:',
        ],
        bullets: [
          'Eine echte Guide-Lizenz und ein lizenzierter Veranstalter hinter der Tour (hier: Oligarch Tour, TÜRSAB-Dokument Nr. 14998).',
          'Bewertungen auf unabhängigen Plattformen, die Sie selbst öffnen können — keine Screenshots auf einer Verkaufsseite.',
          'Veröffentlichte Preise, pro Gruppe oder pro Person ausgewiesen, bevor Sie sich zu irgendetwas verpflichten.',
          'Die Person, die Sie buchen, führt Sie auch — kein Ersatz, der am Tag geschickt wird.',
          'Führung in Ihrer Sprache, durch den Guide selbst.',
        ],
      },
      {
        heading: 'Ergin Karakoyuns Qualifikationen',
        paras: [
          'Ergin führt seit 32 Jahren durch Sultanahmet und ist Gründungsdelegierter der türkischen Guide-Kammer — des Berufsverbands, den er mit aufgebaut hat. Er führte in der ersten Nacht, in der der Topkapi-Palast je nach Einbruch der Dunkelheit öffnete, am 29. Juni 2024, und leitet diese Nachttour seitdem in jeder Saison. Kameras begleiten ihn schon lange: National Geographic filmte ihn 1996 als Guide im Topkapi-Palast, und er ist der Guide in Episode 7 der TRT-tabii-Serie “Like a Dream: Istanbul”.',
          'Die Touren laufen auf Englisch, Deutsch, Chinesisch und Türkisch — den vier Sprachen, in denen diese Website erscheint — und jede Tour ist privat: nur Ihre Gruppe, bis zu 8 Gäste.',
        ],
      },
      {
        heading: 'Bewertungen, die Sie selbst prüfen können',
        paras: [
          'Glauben Sie den Werten nicht, weil diese Seite sie nennt — öffnen Sie die Profile. Dieselben Bewertungen stehen überall auf dieser Website, und sie leben auf Plattformen, die BYZIST nicht kontrolliert:',
        ],
      },
      {
        heading: 'Touren und Preise — veröffentlicht, pro Gruppe',
        paras: [
          'Jede feste Tour ist ein Pauschalpreis pro privater Gruppe von bis zu 8 Gästen; Eintrittstickets sind pro Person und auf jeder Tour-Seite separat ausgewiesen. Keine Anfrageformulare, kein „Preis auf Anfrage“ für die Standardtouren:',
        ],
      },
      {
        heading: 'So funktioniert die Buchung',
        paras: [
          'Wählen Sie unten eine feste Tour oder stellen Sie auf der Startseite Ihre eigene Route zusammen: Ein privater Guide kostet €180 für 3 Stunden oder €235 für 6 Stunden, Hotelabholung für €25 pro Gruppe möglich. Eine Anzahlung von 25% bestätigt die Buchung, Ergin bestätigt persönlich per WhatsApp, und die Altstadt-Touren treffen sich vor dem Four Seasons Hotel in Sultanahmet. Der Guide, den Sie buchen, ist der Guide, der Sie trifft.',
        ],
      },
    ],
    zh: [
      {
        heading: '在称任何人“最佳”之前,先核对这些',
        paras: [
          '在土耳其,带游客参观伊斯坦布尔的博物馆与宫殿是持证职业。在看最高级形容词之前,先核对基本项——它们能区分专业导游和举小旗的拉客者:',
        ],
        bullets: [
          '真实的导游执照,以及行程背后的持证运营商(此处为 Oligarch Tour,TÜRSAB 文件号 14998)。',
          '可在独立平台上自行打开核实的评价——而非销售页面上的截图。',
          '预订前公布的价格,并注明按组还是按人计价。',
          '您预订的人就是带队的人——不会当天换替补。',
          '由导游本人以您的语言讲解。',
        ],
      },
      {
        heading: 'Ergin Karakoyun 的资历',
        paras: [
          'Ergin 在苏丹艾哈迈德执业 32 年,是土耳其导游协会的创始代表——他参与创建了这个代表本行业的机构。2024 年 6 月 29 日,托普卡珀宫有史以来首次夜间开放时,正是他带队参观,此后每季的夜游都由他带领。镜头关注他已久:1996 年国家地理频道拍摄他在托普卡珀宫带队,他也是 TRT tabii 剧集《Like a Dream: Istanbul》第 7 集中的导游。',
          '行程提供英语、德语、中文和土耳其语讲解——正是本网站发布的四种语言——且每条行程都是私人团:只有您的团队,最多 8 人。',
        ],
      },
      {
        heading: '您可以亲自核实的评价',
        paras: [
          '不要因为本页这样写就相信这些分数——请打开主页核实。同样的评分在本网站各处展示,且来自 BYZIST 无法控制的平台:',
        ],
      },
      {
        heading: '行程与价格——已公布,按组计价',
        paras: [
          '每条固定行程都是每组(最多 8 人)一个固定价格;门票按人计价,在各行程页面单独列明。没有询价表格,标准行程也没有“价格面议”:',
        ],
      },
      {
        heading: '预订方式',
        paras: [
          '在下方选择固定行程,或在首页自订路线:私人导游 3 小时 €180、6 小时 €235,可加选酒店接送,每组 €25。25% 定金确认预订,Ergin 会亲自通过 WhatsApp 确认,老城行程在苏丹艾哈迈德四季酒店门前集合。您预订的导游,就是与您见面的导游。',
        ],
      },
    ],
    tr: [
      {
        heading: 'Birine “en iyi” demeden önce kontrol edin',
        paras: [
          'İstanbul’un müze ve saraylarında ziyaretçi gezdirmek, Türkiye’de lisanslı bir meslektir. Övgülerden önce temellere bakın — profesyoneli bayraklı çekiciden ayıranlar onlardır:',
        ],
        bullets: [
          'Gerçek bir rehber lisansı ve turun arkasında lisanslı bir işletme (burada: Oligarch Tour, TÜRSAB belge no. 14998).',
          'Kendi açıp bakabileceğiniz bağımsız platform yorumları — satış sayfasındaki ekran görüntüleri değil.',
          'Herhangi bir şeye söz vermeden önce, grup başına mı kişi başı mı olduğu belirtilerek yayınlanmış fiyatlar.',
          'Rezerve ettiğiniz kişi, size rehberlik eden kişidir — gününde gönderilen bir yedek değil.',
          'Rehberliğin, rehberin kendisi tarafından, sizin dilinizde yapılması.',
        ],
      },
      {
        heading: 'Ergin Karakoyun’un nitelikleri',
        paras: [
          'Ergin, Sultanahmet’te 32 yıldır rehberlik yapıyor ve kurulmasına katkı verdiği meslek örgütü Türkiye Rehberler Odası’nın kurucu delegesidir. Topkapı Sarayı’nın karanlık çöktükten sonra ilk kez açıldığı gece, 29 Haziran 2024’te rehberlik yaptı ve o günden beri her sezon bu gece turunu yönetiyor. Kameralar onu uzun zamandır izliyor: National Geographic 1996’da Topkapı Sarayı’nda rehberlik yaparken onu filme aldı; TRT tabii’nin “Like a Dream: Istanbul” dizisinin 7. bölümündeki rehber de odur.',
          'Turlar İngilizce, Almanca, Çince ve Türkçe yapılır — bu sitenin yayınlandığı dört dil — ve her tur özeldir: sadece sizin grubunuz, en fazla 8 kişi.',
        ],
      },
      {
        heading: 'Kendiniz kontrol edebileceğiniz yorumlar',
        paras: [
          'Puanlara bu sayfa yazdığı için inanmayın — profilleri açın. Aynı puanlar bu sitenin her yerinde gösterilir ve BYZIST’in kontrol etmediği platformlarda durur:',
        ],
      },
      {
        heading: 'Turlar ve fiyatlar — yayınlanmış, grup başına',
        paras: [
          'Her sabit tur, en fazla 8 kişilik özel grup için tek bir sabit fiyattır; giriş biletleri kişi başıdır ve her tur sayfasında ayrı listelenir. Teklif formu yok, standart turlarda “fiyat sorunuz” yok:',
        ],
      },
      {
        heading: 'Rezervasyon nasıl çalışır',
        paras: [
          'Aşağıdan sabit bir tur seçin ya da ana sayfada kendi rotanızı kurun: özel rehber 3 saat €180, 6 saat €235’tir; otelden alma grup başına €25 ile mümkündür. %25 kapora rezervasyonu onaylar, Ergin WhatsApp’tan bizzat teyit eder ve Eski Şehir turları Sultanahmet’te Four Seasons Hotel önünde buluşur. Rezerve ettiğiniz rehber, sizinle buluşan rehberdir.',
        ],
      },
    ],
    ru: [
     {
      "bullets": [
       "Настоящая лицензия гида и лицензированный оператор за туром (здесь: Oligarch Tour, документ TÜRSAB № 14998).",
       "Отзывы на независимых платформах, которые вы можете открыть сами, — а не скриншоты на странице продаж.",
       "Опубликованные цены — за группу или за человека — до того, как вы на что-либо соглашаетесь.",
       "Человек, которого вы бронируете, — это человек, который вас ведёт, а не замена, присланная в день тура.",
       "Экскурсия на вашем языке, которую ведёт сам гид."
      ],
      "heading": "Что проверить, прежде чем называть кого-либо «лучшим»",
      "paras": [
       "Сопровождение посетителей внутри музеев и дворцов Стамбула — лицензируемая профессия в Турции. Прежде чем слушать превосходные степени, проверьте основы — они отделяют профессионала от зазывалы с флажком:"
      ]
     },
     {
      "heading": "Документы Эргина Каракоюна",
      "paras": [
       "Эргин работает гидом в Султанахмете уже 32 года и является делегатом-основателем Палаты гидов Турции — органа, представляющего профессию, которую он помог организовать. Он работал гидом в первую ночь, когда дворец Топкапы открылся после наступления темноты, 29 июня 2024 года, и проводит этот ночной тур каждый сезон с тех пор. Камеры следуют за ним уже давно: National Geographic снимал, как он ведёт экскурсию во дворце Топкапы, в 1996 году, а ещё он — гид в 7-й серии сериала TRT tabii «Like a Dream: Istanbul».",
       "Экскурсии проводятся на английском, немецком, китайском, турецком и русском языках — на всех пяти языках, на которых опубликован этот сайт, — и каждый тур частный: только ваша группа, до 8 гостей."
      ]
     },
     {
      "heading": "Отзывы, которые вы можете проверить сами",
      "paras": [
       "Не верьте этой странице на слово насчёт оценок — откройте профили. Те же рейтинги показаны по всему этому сайту, и они живут на платформах, которые BYZIST не контролирует:"
      ]
     },
     {
      "heading": "Туры и цены — опубликованы, за группу",
      "paras": [
       "Каждый готовый тур — одна фиксированная цена за частную группу до 8 гостей; входные билеты оплачиваются с человека и указаны отдельно на странице каждого тура. Никаких форм запроса цены, никакого «цена по запросу» для стандартных туров:"
      ]
     },
     {
      "heading": "Как работает бронирование",
      "paras": [
       "Выберите готовый тур ниже или постройте собственный маршрут на главной странице: частный гид стоит €180 за 3 часа или €235 за 6 часов, встреча в отеле доступна за €25 за группу. Депозит 25% подтверждает бронирование, Эргин подтверждает лично в WhatsApp, а туры по Старому городу встречаются перед отелем Four Seasons в Султанахмете. Гид, которого вы бронируете, — это гид, который вас встретит."
      ]
     }
    ],
  },
  faq: {
    en: [
      {
        q: 'How much does a private tour guide in Istanbul cost?',
        a: 'With BYZIST, set private tours run from €50 to €235 per group of up to 8 guests: the Basilica Cistern and Sultanahmet & Hippodrome tours are €50, Hagia Sophia €75, the bazaars €80, Topkapi Palace €135, a half day €150 and a full day €235. Building your own itinerary costs €180 for 3 hours or €235 for 6 hours of guiding. The private Bosphorus yacht is €500 per group, or €700 for the luxury yacht with drinks included. Entrance tickets are per person and separate.',
      },
      {
        q: 'Is Ergin Karakoyun a licensed guide?',
        a: 'Yes. Ergin Karakoyun is a licensed professional tourist guide and a founding delegate of the Chamber of Turkey Guides. The tours are operated by Oligarch Tour, TÜRSAB document no. 14998.',
      },
      {
        q: 'Which languages does he guide in?',
        a: 'Tours run in English, German, Chinese and Turkish — this site is published in all four languages.',
      },
      {
        q: 'Where do the tours start?',
        a: 'Old City tours meet in front of the Four Seasons Hotel, Tevkifhane Sk. No:1, Sultanahmet. On build-your-own itineraries, hotel pickup is available for €25 per group.',
      },
      {
        q: 'How do I book?',
        a: 'Pick a tour or build your own itinerary on this site and confirm with a 25% deposit. Ergin confirms personally on WhatsApp — the guide you book is the guide who meets you.',
      },
    ],
    de: [
      {
        q: 'Was kostet ein privater Tourguide in Istanbul?',
        a: 'Bei BYZIST kosten die festen privaten Touren €50 bis €235 pro Gruppe von bis zu 8 Gästen: Basilika-Zisterne und Sultanahmet & Hippodrom €50, Hagia Sophia €75, die Basare €80, Topkapi-Palast €135, ein halber Tag €150 und ein ganzer Tag €235. Eine eigene Route kostet €180 für 3 Stunden oder €235 für 6 Stunden Führung. Die private Bosporus-Yacht kostet €500 pro Gruppe, die Luxus-Yacht mit Getränken €700. Eintrittstickets sind pro Person und kommen hinzu.',
      },
      {
        q: 'Ist Ergin Karakoyun ein lizenzierter Guide?',
        a: 'Ja. Ergin Karakoyun ist lizenzierter professioneller Touristenguide und Gründungsdelegierter der türkischen Guide-Kammer. Veranstalter der Touren ist Oligarch Tour, TÜRSAB-Dokument Nr. 14998.',
      },
      {
        q: 'In welchen Sprachen führt er?',
        a: 'Die Touren laufen auf Englisch, Deutsch, Chinesisch und Türkisch — diese Website erscheint in allen vier Sprachen.',
      },
      {
        q: 'Wo beginnen die Touren?',
        a: 'Die Altstadt-Touren treffen sich vor dem Four Seasons Hotel, Tevkifhane Sk. Nr. 1, Sultanahmet. Bei eigenen Routen ist Hotelabholung für €25 pro Gruppe möglich.',
      },
      {
        q: 'Wie buche ich?',
        a: 'Wählen Sie eine Tour oder stellen Sie Ihre eigene Route auf dieser Website zusammen und bestätigen Sie mit einer Anzahlung von 25%. Ergin bestätigt persönlich per WhatsApp — der Guide, den Sie buchen, ist der Guide, der Sie trifft.',
      },
    ],
    zh: [
      {
        q: '伊斯坦布尔私人导游多少钱?',
        a: '在 BYZIST,固定私人行程每组(最多 8 人)€50 至 €235:地下水宫与苏丹艾哈迈德与竞技场 €50,圣索菲亚 €75,巴扎 €80,托普卡珀宫 €135,半日 €150,全日 €235。自订路线为 3 小时 €180 或 6 小时 €235。博斯普鲁斯私人游艇每组 €500,含饮品的豪华游艇 €700。门票按人另计。',
      },
      {
        q: 'Ergin Karakoyun 是持证导游吗?',
        a: '是的。Ergin Karakoyun 是持证专业导游,也是土耳其导游协会创始代表。行程由 Oligarch Tour 运营,TÜRSAB 文件号 14998。',
      },
      {
        q: '他提供哪些语言的讲解?',
        a: '行程提供英语、德语、中文和土耳其语讲解——本网站以这四种语言发布。',
      },
      {
        q: '行程从哪里开始?',
        a: '老城行程在苏丹艾哈迈德四季酒店门前集合(Tevkifhane Sk. No:1)。自订路线可加选酒店接送,每组 €25。',
      },
      {
        q: '如何预订?',
        a: '在本网站选择行程或自订路线,并以 25% 定金确认。Ergin 会亲自通过 WhatsApp 确认——您预订的导游就是与您见面的导游。',
      },
    ],
    tr: [
      {
        q: 'İstanbul’da özel tur rehberi ne kadar?',
        a: 'BYZIST’te sabit özel turlar, en fazla 8 kişilik grup için €50 ile €235 arasındadır: Yerebatan Sarnıcı ve Sultanahmet ve Hipodrom €50, Ayasofya €75, çarşılar €80, Topkapı Sarayı €135, yarım gün €150, tam gün €235. Kendi rotanızı kurmak 3 saat €180 veya 6 saat €235’tir. Özel Boğaz yatı grup başına €500, içecekler dahil lüks yat €700’dür. Giriş biletleri kişi başıdır ve ayrıdır.',
      },
      {
        q: 'Ergin Karakoyun lisanslı bir rehber mi?',
        a: 'Evet. Ergin Karakoyun lisanslı profesyonel turist rehberidir ve Türkiye Rehberler Odası kurucu delegesidir. Turlar, TÜRSAB belge no. 14998 ile Oligarch Tour tarafından düzenlenir.',
      },
      {
        q: 'Hangi dillerde rehberlik yapıyor?',
        a: 'Turlar İngilizce, Almanca, Çince ve Türkçe yapılır — bu site dört dilde de yayınlanır.',
      },
      {
        q: 'Turlar nereden başlıyor?',
        a: 'Eski Şehir turları Sultanahmet’te Four Seasons Hotel önünde, Tevkifhane Sk. No:1’de buluşur. Kendi rotanızı kurduğunuzda otelden alma, grup başına €25 ile mümkündür.',
      },
      {
        q: 'Nasıl rezervasyon yaparım?',
        a: 'Bu siteden bir tur seçin veya kendi rotanızı kurun ve %25 kapora ile onaylayın. Ergin, WhatsApp’tan bizzat teyit eder — rezerve ettiğiniz rehber, sizinle buluşan rehberdir.',
      },
    ],
    ru: [
     {
      "a": "В BYZIST готовые частные туры стоят от €50 до €235 за группу до 8 гостей: Цистерна Базилика и тур по Султанахмету и Ипподрому — €50, Айя-София — €75, базары — €80, дворец Топкапы — €135, полдня — €150 и весь день — €235. Собственный маршрут стоит €180 за 3 часа или €235 за 6 часов работы гида. Частная яхта на Босфоре — €500 за группу или €700 за яхту класса люкс с включёнными напитками. Входные билеты оплачиваются с человека и отдельно.",
      "q": "Сколько стоит частный гид в Стамбуле?"
     },
     {
      "a": "Да. Эргин Каракоюн — лицензированный профессиональный туристический гид и делегат-основатель Палаты гидов Турции. Туры организует Oligarch Tour, документ TÜRSAB № 14998.",
      "q": "Эргин Каракоюн — лицензированный гид?"
     },
     {
      "a": "Экскурсии проводятся на английском, немецком, китайском, турецком и русском языках — этот сайт опубликован на всех пяти языках.",
      "q": "На каких языках он проводит экскурсии?"
     },
     {
      "a": "Туры по Старому городу встречаются перед отелем Four Seasons, ул. Tevkifhane Sk. No:1, Султанахмет. В маршрутах, которые вы строите сами, доступна встреча в отеле за €25 за группу.",
      "q": "Откуда начинаются туры?"
     },
     {
      "a": "Выберите тур или постройте собственный маршрут на этом сайте и подтвердите бронирование депозитом 25%. Эргин подтверждает лично в WhatsApp — гид, которого вы бронируете, и есть гид, который вас встретит.",
      "q": "Как забронировать?"
     }
    ],
  },
  priceTableAfter: 3,
  reviewsAfter: 2,
};

export const WORTH_IT_PAGE: GuidePageDef = {
  slug: 'is-a-private-tour-guide-in-istanbul-worth-it',
  img: '/img/tour-hs-guided.webp',
  seoTitle: {
    en: 'Is a Private Tour Guide in Istanbul Worth It? Honest Maths | BYZIST',
    de: 'Lohnt sich ein privater Tourguide in Istanbul? Ehrliche Rechnung | BYZIST',
    zh: '伊斯坦布尔私人导游值得吗?诚实的账 | BYZIST',
    tr: 'İstanbul’da Özel Tur Rehberi Değer mi? Dürüst Hesap | BYZIST',
    ru: "Стоит ли брать частного гида в Стамбуле? Честная математика | BYZIST",
  },
  seoDesc: {
    en: 'An honest answer from a licensed Istanbul guide: when a private guide is worth it (per-group pricing from €50 — €75 split 8 ways is €9.38 per person) and when it is not (solo budget trips, ticket-only visits), with real BYZIST prices.',
    de: 'Eine ehrliche Antwort von einem lizenzierten Istanbul-Guide: Wann sich ein privater Guide lohnt (Gruppenpreise ab €50 — €75 durch 8 sind €9,38 pro Person) und wann nicht (Solo-Reisen mit kleinem Budget, reine Ticket-Besuche) — mit echten BYZIST-Preisen.',
    zh: '一位伊斯坦布尔持证导游的诚实回答:私人导游什么时候值得(每组 €50 起——€75 八人分摊每人 €9.38),什么时候不值得(独自穷游、只买票参观),附 BYZIST 真实价格。',
    tr: 'Lisanslı bir İstanbul rehberinden dürüst cevap: özel rehber ne zaman değer (grup fiyatı €50’den başlar — €75, 8’e bölününce kişi başı €9,38) ve ne zaman değmez (tek başına bütçe gezisi, sadece biletli ziyaret) — gerçek BYZIST fiyatlarıyla.',
    ru: "Честный ответ лицензированного стамбульского гида: когда частный гид стоит своих денег (цены за группу от €50 — €75, разделённые на 8, дают €9,38 с человека), а когда нет (одиночные бюджетные поездки, визиты только за билетами), с настоящими ценами BYZIST.",
  },
  h1: {
    en: 'Is a Private Tour Guide in Istanbul Worth It?',
    de: 'Lohnt sich ein privater Tourguide in Istanbul?',
    zh: '伊斯坦布尔私人导游值得吗?',
    tr: 'İstanbul’da Özel Tur Rehberi Tutmak Değer mi?',
    ru: "Стоит ли брать частного гида в Стамбуле?",
  },
  crumbLabel: {
    en: 'Is a Private Guide Worth It?',
    de: 'Lohnt sich ein privater Guide?',
    zh: '私人导游值得吗',
    tr: 'Özel Rehber Değer mi?',
    ru: "Стоит ли брать частного гида?",
  },
  intro: {
    en: 'Short answer: for two or more people who want the Old City explained, yes — a private guide’s fee is flat per group, not per person, so it is often cheaper per head than people expect. For a solo traveller on a tight budget who mainly wants to get inside and look around, honestly, no — buy the ticket, take the audio guide, and save the money. The long answer, with real numbers from a working guide’s own price list, is below.',
    de: 'Kurze Antwort: Für zwei oder mehr Personen, die sich die Altstadt erklären lassen möchten, ja — die Gebühr eines privaten Guides ist pauschal pro Gruppe, nicht pro Person, und damit pro Kopf oft günstiger als erwartet. Für Alleinreisende mit kleinem Budget, die vor allem hineinkommen und sich umsehen möchten, ehrlich gesagt: nein — kaufen Sie das Ticket, nehmen Sie den Audioguide und sparen Sie das Geld. Die lange Antwort mit echten Zahlen aus der Preisliste eines arbeitenden Guides steht unten.',
    zh: '简短回答:如果是两位或以上想听讲解的游客,值得——私人导游按组收费而非按人收费,人均往往比想象中便宜。如果您是独自出行、预算紧张、主要只想进去看看,说实话,不值得——买张票,租个语音导览,把钱省下来。下面是带真实数字的完整回答,数字来自一位在职导游自己的价目表。',
    tr: 'Kısa cevap: Eski Şehir’i anlatımla gezmek isteyen iki veya daha fazla kişi için evet — özel rehber ücreti kişi başı değil, grup başına sabittir; kişi başı maliyeti çoğu kişinin beklediğinden düşüktür. Bütçesi kısıtlı, tek başına gezen ve asıl amacı içeri girip bakmak olan biri içinse dürüstçe söyleyelim: hayır — bileti alın, sesli rehberi kiralayın, paranız cebinizde kalsın. Çalışan bir rehberin kendi fiyat listesinden gerçek rakamlarla uzun cevap aşağıda.',
    ru: "Короткий ответ: для двух и более человек, которые хотят, чтобы им объяснили Старый город, — да: стоимость гида фиксирована за группу, а не за человека, поэтому в пересчёте на человека она часто дешевле, чем люди ожидают. Для одиночного путешественника с ограниченным бюджетом, который в основном хочет попасть внутрь и осмотреться, честно говоря, — нет: купите билет, возьмите аудиогид и сэкономьте деньги. Длинный ответ, с настоящими цифрами из прайса работающего гида, — ниже.",
  },
  sections: {
    en: [
      {
        heading: 'The maths: per group beats per person sooner than you think',
        paras: [
          'A group tour charges every head, every time. A private guide charges once for the group — with BYZIST, one flat fee covers up to 8 guests. That single difference flips the comparison as soon as you are not alone:',
        ],
      },
      {
        heading: 'What the money actually buys',
        paras: ['The fee is not for company; it buys four concrete things:'],
        bullets: [
          'A licensed specialist: Ergin Karakoyun has guided in Sultanahmet for 32 years and is a founding delegate of the Chamber of Turkey Guides — you get the building explained by someone who knows which mosaic, relic and courtyard actually matters.',
          'Your own pace and start time: no flag to follow, no waiting for thirty strangers, and on tours like Hagia Sophia you can stay inside after the guided part until closing time.',
          'Ticket handling: skip-the-line tickets can be added when you book, so the queue is not your problem.',
          'A direct line: you book with the guide himself and confirm on WhatsApp — questions before and after go to the person who walked with you.',
        ],
      },
      {
        heading: 'When a private guide is NOT worth it',
        paras: ['Honesty is the point of this page, so here is the other side:'],
        bullets: [
          'You are travelling solo on a budget. The whole group fee lands on one person — Hagia Sophia is €75 alone, against €9.38 each in a full group of 8. A ticket and an audio guide serve you better.',
          'You mainly want entry and photos. If the history is not why you came, a guide’s explanation is a cost, not a benefit.',
          'You enjoy big-group tours. Some travellers like the social side and the fixed routine — a private tour is deliberately the opposite.',
          'You have one hour and one building. For a single quick look, the audio guide at the door is the rational choice.',
        ],
      },
      {
        heading: 'Private guide, group tour or audio guide?',
        paras: [
          'Group tours charge per person and run on the operator’s schedule with a set route; the guide may be excellent, but the pace belongs to the slowest stranger. Audio guides are the cheapest option and fine for facts at your own speed, but they cannot answer a question, skip a queue decision, or tell you which of the forty mosaics is the one to stand in front of. A private guide is the only option where the price, the pace and the route all bend around your group — which is exactly why the per-group maths above matters more than the headline fee.',
        ],
      },
      {
        heading: 'The verdict',
        paras: [
          'Worth it: groups of 2–8, first-time visitors, anyone with limited days who wants Hagia Sophia, Topkapi and the Old City to actually make sense. Not worth it: solo budget travellers, repeat visitors heading for one specific place, and anyone who would rather wander unguided. If you are in the first group, the tours and prices are published on every page of this site — from €50 per group — and the guide you book is the guide who meets you.',
        ],
      },
    ],
    de: [
      {
        heading: 'Die Rechnung: Pro Gruppe schlägt pro Person früher, als Sie denken',
        paras: [
          'Eine Gruppentour berechnet jeden Kopf, jedes Mal. Ein privater Guide berechnet einmal für die Gruppe — bei BYZIST deckt ein Pauschalpreis bis zu 8 Gäste. Allein dieser Unterschied dreht den Vergleich, sobald Sie nicht allein sind:',
        ],
      },
      {
        heading: 'Was das Geld tatsächlich kauft',
        paras: ['Die Gebühr ist nicht für Gesellschaft; sie kauft vier konkrete Dinge:'],
        bullets: [
          'Einen lizenzierten Spezialisten: Ergin Karakoyun führt seit 32 Jahren durch Sultanahmet und ist Gründungsdelegierter der türkischen Guide-Kammer — das Gebäude erklärt Ihnen jemand, der weiß, welches Mosaik, welche Reliquie und welcher Hof wirklich zählt.',
          'Ihr eigenes Tempo und Ihre Startzeit: kein Fähnchen, kein Warten auf dreißig Fremde — und bei Touren wie der Hagia Sophia können Sie nach dem geführten Teil bis zur Schließung drinnen bleiben.',
          'Ticket-Abwicklung: Ohne-Anstehen-Tickets können bei der Buchung hinzugefügt werden — die Warteschlange ist nicht Ihr Problem.',
          'Eine direkte Leitung: Sie buchen beim Guide selbst und bestätigen per WhatsApp — Fragen vorher und nachher gehen an die Person, die mit Ihnen gegangen ist.',
        ],
      },
      {
        heading: 'Wann sich ein privater Guide NICHT lohnt',
        paras: ['Ehrlichkeit ist der Zweck dieser Seite, also hier die andere Seite:'],
        bullets: [
          'Sie reisen allein mit kleinem Budget. Die ganze Gruppengebühr landet auf einer Person — die Hagia Sophia kostet allein €75, gegenüber €9,38 pro Person in einer vollen Achtergruppe. Ticket und Audioguide dienen Ihnen besser.',
          'Sie wollen vor allem Eintritt und Fotos. Wenn die Geschichte nicht der Grund Ihres Kommens ist, ist die Erklärung eines Guides ein Kostenfaktor, kein Gewinn.',
          'Sie mögen große Gruppentouren. Manche Reisende schätzen die Geselligkeit und den festen Ablauf — eine private Tour ist bewusst das Gegenteil.',
          'Sie haben eine Stunde und ein Gebäude. Für einen einzigen kurzen Blick ist der Audioguide an der Tür die vernünftige Wahl.',
        ],
      },
      {
        heading: 'Privater Guide, Gruppentour oder Audioguide?',
        paras: [
          'Gruppentouren kosten pro Person, laufen nach dem Zeitplan des Veranstalters auf fester Route; der Guide mag exzellent sein, aber das Tempo gehört dem langsamsten Fremden. Audioguides sind die günstigste Option und für Fakten im eigenen Tempo in Ordnung — aber sie beantworten keine Frage, treffen keine Warteschlangen-Entscheidung und sagen Ihnen nicht, vor welchem der vierzig Mosaike Sie stehen sollten. Ein privater Guide ist die einzige Option, bei der sich Preis, Tempo und Route um Ihre Gruppe drehen — genau deshalb zählt die Gruppenrechnung oben mehr als die Schlagzeilen-Gebühr.',
        ],
      },
      {
        heading: 'Das Fazit',
        paras: [
          'Es lohnt sich: Gruppen von 2–8, Erstbesucher, alle mit wenigen Tagen, die möchten, dass Hagia Sophia, Topkapi und die Altstadt wirklich Sinn ergeben. Es lohnt sich nicht: allein reisende Budget-Gäste, Wiederholungsbesucher mit einem einzigen Ziel und alle, die lieber ungeführt streifen. Wenn Sie zur ersten Gruppe gehören: Touren und Preise stehen auf jeder Seite dieser Website — ab €50 pro Gruppe — und der Guide, den Sie buchen, ist der Guide, der Sie trifft.',
        ],
      },
    ],
    zh: [
      {
        heading: '算一笔账:按组计价比按人计价划算得更早',
        paras: [
          '跟团游按人头收费,每次都收。私人导游按组收费一次——在 BYZIST,一个固定价格覆盖最多 8 位客人。只要您不是独自一人,这一个差别就足以扭转比较结果:',
        ],
      },
      {
        heading: '这笔钱到底买到了什么',
        paras: ['这笔费用买的不是陪伴,而是四样具体的东西:'],
        bullets: [
          '一位持证专家:Ergin Karakoyun 在苏丹艾哈迈德执业 32 年,是土耳其导游协会创始代表——为您讲解建筑的,是真正知道哪幅镶嵌画、哪件圣物、哪座庭院最值得看的人。',
          '您自己的节奏与出发时间:不用跟着小旗走,不用等三十个陌生人;像圣索菲亚这样的行程,讲解结束后您还可以留在馆内直至闭馆。',
          '门票代办:预订时可加购免排队门票,排队不再是您的问题。',
          '一条直达通道:您直接向导游本人预订并通过 WhatsApp 确认——行前行后的问题都问陪您走完全程的人。',
        ],
      },
      {
        heading: '私人导游什么时候不值得',
        paras: ['诚实是本页的目的,所以也说另一面:'],
        bullets: [
          '您独自出行且预算紧张。全部组费由一个人承担——圣索菲亚独自一人是 €75,而 8 人满团每人只有 €9.38。门票加语音导览更适合您。',
          '您主要想要门票和拍照。如果历史不是您此行的目的,导游的讲解就是成本而非收益。',
          '您喜欢大团游。有些游客喜欢热闹和固定流程——私人游恰恰是刻意的反面。',
          '您只有一个小时和一座建筑。只想快速看一眼时,门口的语音导览是理性的选择。',
        ],
      },
      {
        heading: '私人导游、跟团游还是语音导览?',
        paras: [
          '跟团游按人收费,按运营商的时间表走固定路线;导游可能很出色,但节奏属于最慢的那个陌生人。语音导览最便宜,按自己的节奏听事实也不错,但它不能回答问题、不能帮您决定排不排队、也不能告诉您四十幅镶嵌画中该站在哪一幅前面。只有私人导游能让价格、节奏和路线都围绕您的团队——这正是上面那笔按组计算的账比标价更重要的原因。',
        ],
      },
      {
        heading: '结论',
        paras: [
          '值得:2–8 人团队、第一次来访、天数有限又想真正看懂圣索菲亚、托普卡珀宫和老城的游客。不值得:独自穷游者、只冲着一个地点来的回头客,以及更喜欢无人带领自由闲逛的人。如果您属于前者:本网站每一页都公布了行程与价格——每组 €50 起——您预订的导游就是与您见面的导游。',
        ],
      },
    ],
    tr: [
      {
        heading: 'Hesap: Grup başına, kişi başından daha erken kazandırır',
        paras: [
          'Grup turu her seferinde her kişiden ücret alır. Özel rehber, grup için bir kez ücret alır — BYZIST’te tek sabit ücret en fazla 8 kişiyi kapsar. Yalnız değilseniz, tek başına bu fark karşılaştırmayı tersine çevirir:',
        ],
      },
      {
        heading: 'Para aslında neyi satın alıyor',
        paras: ['Ücret, eşlik için değildir; dört somut şeyi satın alır:'],
        bullets: [
          'Lisanslı bir uzman: Ergin Karakoyun, Sultanahmet’te 32 yıldır rehberlik yapıyor ve Türkiye Rehberler Odası kurucu delegesidir — yapıyı, hangi mozaiğin, hangi kutsal emanetin ve hangi avlunun gerçekten önemli olduğunu bilen biri anlatır.',
          'Kendi temponuz ve başlangıç saatiniz: bayrak takip etmek yok, otuz yabancıyı beklemek yok; Ayasofya gibi turlarda rehberli bölümden sonra kapanışa kadar içeride kalabilirsiniz.',
          'Bilet işleri: rezervasyonda hızlı giriş biletleri eklenebilir — kuyruk sizin sorununuz olmaz.',
          'Doğrudan hat: rehberin kendisinden rezerve eder, WhatsApp’tan teyit edersiniz — öncesi ve sonrası sorular, sizinle yürüyen kişiye gider.',
        ],
      },
      {
        heading: 'Özel rehber ne zaman DEĞMEZ',
        paras: ['Bu sayfanın amacı dürüstlük; işte diğer taraf:'],
        bullets: [
          'Tek başına ve kısıtlı bütçeyle geziyorsanız. Tüm grup ücreti tek kişiye kalır — Ayasofya tek başına €75, dolu 8 kişilik grupta kişi başı €9,38’e karşı. Bilet ve sesli rehber size daha iyi hizmet eder.',
          'Asıl amacınız giriş ve fotoğrafsa. Tarih, geliş nedeniniz değilse, rehberin anlatımı bir fayda değil, maliyettir.',
          'Büyük grup turlarını seviyorsanız. Bazı gezginler sosyalliği ve sabit düzeni sever — özel tur, bilinçli olarak bunun tersidir.',
          'Bir saatiniz ve tek bir yapınız varsa. Tek bir hızlı bakış için kapıdaki sesli rehber akılcı seçimdir.',
        ],
      },
      {
        heading: 'Özel rehber, grup turu, sesli rehber?',
        paras: [
          'Grup turları kişi başı ücret alır, işletmenin programıyla sabit rotada ilerler; rehber mükemmel olabilir ama tempo en yavaş yabancıya aittir. Sesli rehber en ucuz seçenektir ve kendi hızınızda bilgi için iyidir — ama soru cevaplayamaz, kuyruk kararı veremez ve kırk mozaikten hangisinin önünde duracağınızı söyleyemez. Özel rehber; fiyatın, temponun ve rotanın grubunuzun etrafında şekillendiği tek seçenektir — yukarıdaki grup hesabının, manşet ücretten daha önemli olmasının nedeni tam da budur.',
        ],
      },
      {
        heading: 'Sonuç',
        paras: [
          'Değer: 2–8 kişilik gruplar, ilk kez gelenler, günleri kısıtlı olup Ayasofya, Topkapı ve Eski Şehir’i gerçekten anlamak isteyenler. Değmez: tek başına bütçe gezginleri, tek bir yere yönelen tekrar ziyaretçileri ve rehbersiz dolaşmayı sevenler. İlk gruptansanız: turlar ve fiyatlar bu sitenin her sayfasında yayınlanır — grup başına €50’den başlar — ve rezerve ettiğiniz rehber, sizinle buluşan rehberdir.',
        ],
      },
    ],
    ru: [
     {
      "heading": "Математика: цена за группу побеждает цену за человека раньше, чем вы думаете",
      "paras": [
       "Групповой тур берёт плату с каждой головы, каждый раз. Частный гид берёт плату один раз за группу — в BYZIST одна фиксированная стоимость покрывает до 8 гостей. Это единственное различие меняет сравнение, как только вы не одни:"
      ]
     },
     {
      "bullets": [
       "Лицензированный специалист: Эргин Каракоюн работает гидом в Султанахмете уже 32 года и является делегатом-основателем Палаты гидов Турции — здание вам объясняет человек, который знает, какая мозаика, реликвия и двор действительно важны.",
       "Ваш собственный темп и время начала: никакого флажка, за которым нужно следовать, никакого ожидания тридцати незнакомцев, а на таких турах, как Айя-София, вы можете остаться внутри после экскурсионной части до закрытия.",
       "Работа с билетами: билеты без очереди можно добавить при бронировании, так что очередь — не ваша проблема.",
       "Прямая связь: вы бронируете у самого гида и подтверждаете в WhatsApp — вопросы до и после идут человеку, который гулял с вами."
      ],
      "heading": "Что на самом деле покупают деньги",
      "paras": [
       "Плата — не за компанию; она покупает четыре конкретные вещи:"
      ]
     },
     {
      "bullets": [
       "Вы путешествуете в одиночку и с ограниченным бюджетом. Вся стоимость группы ложится на одного человека — Айя-София стоит €75 в одиночку против €9,38 с каждого в полной группе из 8 человек. Билет и аудиогид послужат вам лучше.",
       "Вам в основном нужны вход и фотографии. Если история — не то, ради чего вы приехали, объяснение гида — это расход, а не выгода.",
       "Вам нравятся большие групповые туры. Некоторым путешественникам нравится социальная сторона и фиксированный распорядок — частный тур сознательно является противоположностью.",
       "У вас есть один час и одно здание. Для одного быстрого осмотра аудиогид у входа — рациональный выбор."
      ],
      "heading": "Когда частный гид НЕ стоит своих денег",
      "paras": [
       "Честность — смысл этой страницы, поэтому вот другая сторона:"
      ]
     },
     {
      "heading": "Частный гид, групповой тур или аудиогид?",
      "paras": [
       "Групповые туры берут плату с человека и идут по расписанию оператора с заданным маршрутом; гид может быть отличным, но темп принадлежит самому медленному незнакомцу. Аудиогиды — самый дешёвый вариант, хороши для фактов в вашем собственном темпе, но они не могут ответить на вопрос, принять решение о пропуске очереди или сказать вам, перед какой из сорока мозаик нужно встать. Частный гид — единственный вариант, где цена, темп и маршрут изгибаются вокруг вашей группы, — и именно поэтому приведённая выше математика за группу важнее заголовной стоимости."
      ]
     },
     {
      "heading": "Вердикт",
      "paras": [
       "Стоит: группы от 2 до 8 человек, гости, приехавшие впервые, и все, у кого мало дней и кто хочет, чтобы Айя-София, Топкапы и Старый город действительно обрели смысл. Не стоит: одиночные бюджетные путешественники, повторные гости, направляющиеся в одно конкретное место, и все, кто предпочёл бы бродить без гида. Если вы в первой группе, туры и цены опубликованы на каждой странице этого сайта — от €50 за группу, — а гид, которого вы бронируете, и есть гид, который вас встретит."
      ]
     }
    ],
  },
  faq: {
    en: [
      {
        q: 'How much does a private guide cost in Istanbul?',
        a: 'With BYZIST, set private tours cost €50 to €235 per group of up to 8 guests — from the Basilica Cistern at €50 to a full day at €235. Building your own itinerary costs €180 for 3 hours or €235 for 6 hours. Entrance tickets are per person and separate.',
      },
      {
        q: 'Is the guide fee per person or per group?',
        a: 'Per group. One flat fee covers your whole private group of up to 8 guests — the per-person part of a day out is the entrance tickets, not the guiding.',
      },
      {
        q: 'Do I still pay for entrance tickets?',
        a: 'Yes — guiding and entry are separate in Istanbul. Hagia Sophia tickets are €25 per person (€27.50 with skip-the-line), Topkapi Palace ₺2,750 per person (skip-the-line premium €2.50 per ticket) and the Basilica Cistern €40 per person (€42.50 with skip-the-line). Skip-the-line tickets can be added when you book.',
      },
      {
        q: 'Are tips included?',
        a: 'No — gratuities are not included in any tour price on this site. Tipping your guide is at your own discretion.',
      },
      {
        q: 'How many people can come on a private tour?',
        a: 'Private tours are priced for groups of up to 8 guests at one flat fee — the per-person cost simply falls as the group grows.',
      },
    ],
    de: [
      {
        q: 'Was kostet ein privater Guide in Istanbul?',
        a: 'Bei BYZIST kosten die festen privaten Touren €50 bis €235 pro Gruppe von bis zu 8 Gästen — von der Basilika-Zisterne für €50 bis zum ganzen Tag für €235. Eine eigene Route kostet €180 für 3 Stunden oder €235 für 6 Stunden. Eintrittstickets sind pro Person und kommen hinzu.',
      },
      {
        q: 'Ist die Guide-Gebühr pro Person oder pro Gruppe?',
        a: 'Pro Gruppe. Ein Pauschalpreis deckt Ihre ganze private Gruppe von bis zu 8 Gästen — der Pro-Person-Teil eines Ausflugs sind die Eintrittstickets, nicht die Führung.',
      },
      {
        q: 'Zahle ich die Eintrittstickets trotzdem?',
        a: 'Ja — Führung und Eintritt sind in Istanbul getrennt. Hagia-Sophia-Tickets kosten €25 pro Person (€27,50 ohne Anstehen), der Topkapi-Palast ₺2.750 pro Person (Ohne-Anstehen-Aufschlag €2,50 pro Ticket) und die Basilika-Zisterne €40 pro Person (€42,50 ohne Anstehen). Ohne-Anstehen-Tickets können bei der Buchung hinzugefügt werden.',
      },
      {
        q: 'Ist Trinkgeld enthalten?',
        a: 'Nein — Trinkgelder sind in keinem Tourpreis auf dieser Website enthalten. Ob und wie viel Sie Ihrem Guide geben, liegt bei Ihnen.',
      },
      {
        q: 'Wie viele Personen können an einer privaten Tour teilnehmen?',
        a: 'Private Touren sind für Gruppen von bis zu 8 Gästen zu einem Pauschalpreis kalkuliert — die Kosten pro Person sinken einfach, je größer die Gruppe ist.',
      },
    ],
    zh: [
      {
        q: '伊斯坦布尔私人导游多少钱?',
        a: '在 BYZIST,固定私人行程每组(最多 8 人)€50 至 €235——从地下水宫 €50 到全日 €235。自订路线 3 小时 €180、6 小时 €235。门票按人另计。',
      },
      {
        q: '导游费按人还是按组?',
        a: '按组。一个固定价格覆盖您的整个私人团,最多 8 人——一天行程中按人计价的部分是门票,不是讲解。',
      },
      {
        q: '门票还要另付吗?',
        a: '是的——在伊斯坦布尔,讲解与门票是分开的。圣索菲亚门票每人 €25(免排队 €27.50),托普卡珀宫每人 ₺2,750(免排队附加费每张票 €2.50),地下水宫每人 €40(免排队 €42.50)。预订时可加购免排队门票。',
      },
      {
        q: '价格含小费吗?',
        a: '不含——本网站所有行程价格均不含小费。是否给导游小费由您自行决定。',
      },
      {
        q: '私人游可以有多少人参加?',
        a: '私人行程按最多 8 人的团队以一个固定价格计价——团队越大,每人分摊越低。',
      },
    ],
    tr: [
      {
        q: 'İstanbul’da özel rehber ne kadar?',
        a: 'BYZIST’te sabit özel turlar, en fazla 8 kişilik grup için €50 ile €235 arasındadır — Yerebatan Sarnıcı €50’den tam gün €235’e. Kendi rotanızı kurmak 3 saat €180 veya 6 saat €235’tir. Giriş biletleri kişi başıdır ve ayrıdır.',
      },
      {
        q: 'Rehber ücreti kişi başı mı, grup başı mı?',
        a: 'Grup başı. Tek sabit ücret, en fazla 8 kişilik tüm özel grubunuzu kapsar — bir gezi gününün kişi başı kısmı giriş biletleridir, rehberlik değil.',
      },
      {
        q: 'Giriş biletlerini yine de ödüyor muyum?',
        a: 'Evet — İstanbul’da rehberlik ve giriş ayrıdır. Ayasofya biletleri kişi başı €25 (hızlı girişle €27,50), Topkapı Sarayı kişi başı ₺2.750 (bilet başına €2,50 hızlı giriş farkı) ve Yerebatan Sarnıcı kişi başı €40 (hızlı girişle €42,50) tutarındadır. Hızlı giriş biletleri rezervasyonda eklenebilir.',
      },
      {
        q: 'Bahşiş dahil mi?',
        a: 'Hayır — bu sitedeki hiçbir tur fiyatına bahşiş dahil değildir. Rehberinize bahşiş vermek sizin takdirinizdedir.',
      },
      {
        q: 'Özel tura kaç kişi katılabilir?',
        a: 'Özel turlar, en fazla 8 kişilik gruplar için tek sabit ücretle fiyatlandırılır — grup büyüdükçe kişi başı maliyet düşer.',
      },
    ],
    ru: [
     {
      "a": "В BYZIST готовые частные туры стоят от €50 до €235 за группу до 8 гостей — от Цистерны Базилики за €50 до полного дня за €235. Собственный маршрут стоит €180 за 3 часа или €235 за 6 часов. Входные билеты оплачиваются с человека и отдельно.",
      "q": "Сколько стоит частный гид в Стамбуле?"
     },
     {
      "a": "За группу. Одна фиксированная стоимость покрывает всю вашу частную группу до 8 гостей — часть дня, оплачиваемая с человека, — это входные билеты, а не работа гида.",
      "q": "Стоимость гида — с человека или за группу?"
     },
     {
      "a": "Да — сопровождение и вход в Стамбуле оплачиваются отдельно. Билеты в Айя-Софию — €25 с человека (€27,50 с проходом без очереди), дворец Топкапы — ₺2 750 с человека (надбавка за проход без очереди — €2,50 за билет), а Цистерна Базилика — €40 с человека (€42,50 с проходом без очереди). Билеты без очереди можно добавить при бронировании.",
      "q": "Нужно ли по-прежнему платить за входные билеты?"
     },
     {
      "a": "Нет — чаевые не включены ни в одну цену тура на этом сайте. Благодарность вашему гиду — на ваше собственное усмотрение.",
      "q": "Включены ли чаевые?"
     },
     {
      "a": "Частные туры рассчитаны на группы до 8 гостей за одну фиксированную стоимость — стоимость с человека просто падает по мере роста группы.",
      "q": "Сколько человек может пойти на частный тур?"
     }
    ],
  },
  splitTableAfter: 0,
};

export const BOOK_DIRECT_PAGE: GuidePageDef = {
  slug: 'book-direct-vs-platforms',
  img: '/img/guide-hagia-sophia.webp',
  photos: [
    {
      src: 'guide-hagia-sophia.webp',
      caption: {
        en: 'Ergin guiding a private group inside Hagia Sophia',
        de: 'Ergin führt eine private Gruppe durch die Hagia Sophia',
        zh: 'Ergin 在圣索菲亚大教堂内为私人团讲解',
        tr: "Ergin, Ayasofya'da özel bir gruba rehberlik ederken",
        ru: 'Эргин ведёт частную экскурсию внутри собора Святой Софии',
      },
    },
    {
      src: 'guide-bosphorus-ferry.webp',
      caption: {
        en: 'Ergin with a private group on the Bosphorus',
        de: 'Ergin mit einer privaten Gruppe auf dem Bosporus',
        zh: 'Ergin 与私人团在博斯普鲁斯海峡',
        tr: "Ergin, Boğaz'da özel grubuyla",
        ru: 'Эргин с частной группой на Босфоре',
      },
    },
  ],
  seoTitle: {
    en: 'Book Direct vs Viator & GetYourGuide — Honest Comparison | BYZIST',
    de: 'Direkt buchen oder über Viator & GetYourGuide? Ehrlicher Vergleich | BYZIST',
    zh: '直接预订还是通过 Viator 与 GetYourGuide?诚实对比 | BYZIST',
    tr: 'Doğrudan mı, Viator ve GetYourGuide Üzerinden mi? Dürüst Karşılaştırma | BYZIST',
    ru: 'Бронировать напрямую или через Viator и GetYourGuide? Честное сравнение | BYZIST',
  },
  seoDesc: {
    en: 'The same private Istanbul tour, two ways to book: direct on BYZIST is one flat price per group (full day €235, no commission, 25% deposit, the guide himself on WhatsApp); platforms price per person and typically keep 25–30%. The maths — and when a platform is honestly better.',
    de: 'Dieselbe private Istanbul-Tour, zwei Buchungswege: Direkt bei BYZIST ein Pauschalpreis pro Gruppe (ganzer Tag €235, keine Provision, 25% Anzahlung, der Guide selbst per WhatsApp); Plattformen rechnen pro Person und behalten typischerweise 25–30%. Die Rechnung — und wann eine Plattform ehrlich besser ist.',
    zh: '同一趟伊斯坦布尔私人行程,两种预订方式:在 BYZIST 直接预订是每组一个固定价格(全日 €235,无佣金,25% 定金,导游本人通过 WhatsApp 回复);平台按人计价,通常抽取 25–30%。这里有完整的账——以及平台什么时候确实更合适。',
    tr: 'Aynı özel İstanbul turu, iki rezervasyon yolu: BYZIST’te doğrudan rezervasyon grup başına tek sabit fiyattır (tam gün €235, komisyon yok, %25 kapora, WhatsApp’ta rehberin kendisi); platformlar kişi başı ücret alır ve tipik olarak %25–30 keser. Hesap — ve platformun dürüstçe ne zaman daha iyi olduğu.',
    ru: 'Тот же частный тур по Стамбулу, два способа бронирования: напрямую на BYZIST — одна фиксированная цена за группу (весь день €235, без комиссии, депозит 25%, сам гид в WhatsApp); платформы берут цену с человека и обычно удерживают 25–30%. Математика — и когда платформа честно лучше.',
  },
  h1: {
    en: 'Book Direct or Through a Platform?',
    de: 'Direkt buchen oder über eine Plattform?',
    zh: '直接预订,还是通过平台?',
    tr: 'Doğrudan mı, Platform Üzerinden mi Rezerve Etmeli?',
    ru: 'Бронировать напрямую или через платформу?',
  },
  crumbLabel: {
    en: 'Book Direct vs Platforms',
    de: 'Direkt oder Plattform',
    zh: '直接预订 vs 平台',
    tr: 'Doğrudan ve Platform',
    ru: 'Напрямую или через платформу',
  },
  intro: {
    en: 'Same guide, same tour, two very different receipts. Booking platforms like Viator and GetYourGuide are convenient, and they earn their cut — typically 25–30% of what you pay. Booking direct on this site removes that layer: one flat price per private group, a 25% deposit, and the guide himself answering your messages. This page shows the maths and — honestly — the cases where the platform is still the better choice.',
    de: 'Derselbe Guide, dieselbe Tour, zwei sehr unterschiedliche Rechnungen. Buchungsplattformen wie Viator und GetYourGuide sind bequem — und sie verdienen ihren Anteil: typischerweise 25–30% von dem, was Sie zahlen. Direkt auf dieser Website fällt diese Schicht weg: ein Pauschalpreis pro privater Gruppe, 25% Anzahlung und der Guide selbst, der Ihre Nachrichten beantwortet. Diese Seite zeigt die Rechnung und — ehrlich — die Fälle, in denen die Plattform trotzdem die bessere Wahl ist.',
    zh: '同一位导游,同一趟行程,两张很不同的账单。Viator、GetYourGuide 这类预订平台很方便,它们也赚取自己的分成——通常是您付款的 25–30%。在本网站直接预订则去掉这一层:每组一个固定价格、25% 定金,回复您消息的是导游本人。本页给出完整的计算,并且诚实地说明:哪些情况下平台仍是更好的选择。',
    tr: 'Aynı rehber, aynı tur, iki çok farklı fatura. Viator ve GetYourGuide gibi rezervasyon platformları kullanışlıdır ve paylarını kazanırlar — tipik olarak ödediğinizin %25–30’u. Bu siteden doğrudan rezervasyon bu katmanı kaldırır: özel grup başına tek sabit fiyat, %25 kapora ve mesajlarınıza cevap veren rehberin kendisi. Bu sayfa hesabı gösterir ve — dürüstçe — platformun hâlâ daha iyi seçim olduğu durumları da.',
    ru: 'Тот же гид, тот же тур, два очень разных чека. Платформы бронирования, такие как Viator и GetYourGuide, удобны — и они зарабатывают свою долю: обычно 25–30% от того, что вы платите. Бронирование напрямую на этом сайте убирает этот слой: одна фиксированная цена за частную группу, депозит 25% и сам гид, отвечающий на ваши сообщения. На этой странице — математика и, честно, случаи, когда платформа всё же является лучшим выбором.',
  },
  sections: {
    en: [
      {
        heading: 'The two ways to buy the same tour',
        paras: [
          'Every BYZIST tour can be reached two ways. Direct: you book here, with the licensed operator behind the tours — Oligarch Tour, TÜRSAB A-Group licence No. 14998 — and the price is the published per-group price, full stop. Through a platform: you book the guide’s listing inside a marketplace app, priced per person, with the platform keeping its commission and standing between you and the guide until the tour is confirmed.',
        ],
        bullets: [
          'Price basis: one flat fee per private group of up to 8 — against per-person pricing that multiplies with every traveller.',
          'Commission: 0% direct — against the 25–30% platforms typically keep from what you pay.',
          'Contact before the tour: WhatsApp with Ergin Karakoyun himself — against platform messaging that opens after booking.',
          'Payment: a 25% deposit confirms a direct booking — platforms typically take full payment upfront.',
          'Start and route: agreed with the guide, flexible on the day — against fixed slots and a fixed listing description.',
        ],
      },
      {
        heading: 'The maths for a group of four',
        paras: [
          'Platforms do not show you their commission — it is inside the price. So this table works backwards: it takes the direct per-group fee and asks what a platform booking would have to charge in total for the guide to receive the same amount after a 25–30% cut. Per-person listings then divide that higher total by your group size:',
        ],
      },
      {
        heading: 'What direct booking changes beyond price',
        paras: ['The saving is only the first difference:'],
        bullets: [
          'You talk to the guide before you pay anything: meeting point, pace, a museum that matters to you — settled with the person who will walk with you.',
          'The 25% deposit is all that confirms the date; the balance is not locked into a platform months ahead.',
          'Changes are a conversation, not a support ticket: running late, swapping a stop, adding the bazaars — one WhatsApp message.',
          'Your money stays with the licensed local operator — Oligarch Tour, TÜRSAB licence No. 14998 — instead of funding a marketplace’s cut.',
          'The guide you book is the guide who meets you: Ergin confirms every direct booking personally.',
        ],
      },
      {
        heading: 'When a platform is honestly better',
        paras: [
          'Platforms earn their commission in real ways. Book there, without hesitation, when:',
        ],
        bullets: [
          'You want a big company’s buyer protection: refunds and disputes handled by the platform, in its process, not by a small operator.',
          'You need instant confirmation at 3 a.m. — a marketplace never sleeps; a direct booking is confirmed by a person.',
          'You prefer paying inside an app you already trust, in your home currency, with a card you have already saved.',
          'You collect the platform’s loyalty points or have credit sitting in your account.',
          'You have not checked the operator yet: a platform listing bundles reviews, terms and payment into one familiar screen.',
        ],
      },
      {
        heading: 'The verdict',
        paras: [
          'One honest note before the verdict: the reviews that make you trust this guide live on those platforms — TripAdvisor 4.7/5 from 58 reviews, Airbnb 4.86 from 36. Read them there; then decide where to book.',
          'If you have already found the guide, read the reviews and know the date, booking direct is the same tour with the middleman’s 25–30% taken out — priced per group, confirmed with a 25% deposit, and arranged with the guide himself. If the platform’s protection and one-tap checkout matter more to you, book there: the tour at the meeting point is the same. Either way, the prices on this site are published before you commit — compare them against any listing, and let the maths decide.',
        ],
      },
    ],
    de: [
      {
        heading: 'Zwei Wege, dieselbe Tour zu kaufen',
        paras: [
          'Jede BYZIST-Tour ist auf zwei Wegen erreichbar. Direkt: Sie buchen hier, beim lizenzierten Veranstalter hinter den Touren — Oligarch Tour, TÜRSAB-Dokument Nr. 14998 (A-Gruppe) — und der Preis ist der veröffentlichte Gruppenpreis, Punkt. Über eine Plattform: Sie buchen das Angebot des Guides in einer Marktplatz-App, berechnet pro Person; die Plattform behält ihre Provision und steht bis zur Bestätigung zwischen Ihnen und dem Guide.',
        ],
        bullets: [
          'Preisbasis: ein Pauschalpreis pro privater Gruppe von bis zu 8 — gegen Pro-Person-Preise, die sich mit jedem Reisenden vervielfachen.',
          'Provision: 0% direkt — gegen die 25–30%, die Plattformen typischerweise von Ihrer Zahlung behalten.',
          'Kontakt vor der Tour: WhatsApp mit Ergin Karakoyun selbst — gegen Plattform-Nachrichten, die sich erst nach der Buchung öffnen.',
          'Zahlung: Eine Anzahlung von 25% bestätigt eine Direktbuchung — Plattformen nehmen typischerweise den vollen Betrag im Voraus.',
          'Start und Route: mit dem Guide vereinbart, am Tag flexibel — gegen feste Zeitfenster und eine feste Angebotsbeschreibung.',
        ],
      },
      {
        heading: 'Die Rechnung für eine Vierergruppe',
        paras: [
          'Plattformen zeigen Ihnen ihre Provision nicht — sie steckt im Preis. Diese Tabelle rechnet daher rückwärts: Sie nimmt die direkte Gruppengebühr und fragt, was eine Plattformbuchung insgesamt kosten müsste, damit der Guide nach einem Abzug von 25–30% denselben Betrag erhält. Pro-Person-Angebote teilen diese höhere Summe dann durch Ihre Gruppengröße:',
        ],
      },
      {
        heading: 'Was die Direktbuchung über den Preis hinaus ändert',
        paras: ['Die Ersparnis ist nur der erste Unterschied:'],
        bullets: [
          'Sie sprechen mit dem Guide, bevor Sie irgendetwas zahlen: Treffpunkt, Tempo, ein Museum, das Ihnen wichtig ist — geklärt mit der Person, die mit Ihnen läuft.',
          'Die Anzahlung von 25% ist alles, was den Termin bestätigt; der Restbetrag ist nicht Monate im Voraus in einer Plattform gebunden.',
          'Änderungen sind ein Gespräch, kein Support-Ticket: Verspätung, ein Halt getauscht, die Basare hinzugefügt — eine WhatsApp-Nachricht.',
          'Ihr Geld bleibt beim lizenzierten Veranstalter vor Ort — Oligarch Tour, TÜRSAB-Dokument Nr. 14998 — statt den Anteil eines Marktplatzes zu finanzieren.',
          'Der Guide, den Sie buchen, ist der Guide, der Sie trifft: Ergin bestätigt jede Direktbuchung persönlich.',
        ],
      },
      {
        heading: 'Wann eine Plattform ehrlich besser ist',
        paras: [
          'Plattformen verdienen ihre Provision auf echte Weise. Buchen Sie dort, ohne zu zögern, wenn:',
        ],
        bullets: [
          'Sie den Käuferschutz eines großen Unternehmens möchten: Rückerstattungen und Streitfälle regelt die Plattform in ihrem Verfahren, nicht ein kleiner Veranstalter.',
          'Sie um 3 Uhr nachts sofortige Bestätigung brauchen — ein Marktplatz schläft nie; eine Direktbuchung bestätigt eine Person.',
          'Sie lieber in einer App zahlen, der Sie bereits vertrauen, in Ihrer Heimatwährung, mit einer bereits gespeicherten Karte.',
          'Sie die Treuepunkte der Plattform sammeln oder Guthaben in Ihrem Konto haben.',
          'Sie den Veranstalter noch nicht geprüft haben: Ein Plattformangebot bündelt Bewertungen, Bedingungen und Zahlung auf einem vertrauten Bildschirm.',
        ],
      },
      {
        heading: 'Das Fazit',
        paras: [
          'Ein ehrlicher Hinweis vor dem Fazit: Die Bewertungen, die Sie diesem Guide vertrauen lassen, leben auf genau diesen Plattformen — TripAdvisor 4,7/5 aus 58 Bewertungen, Airbnb 4,86 aus 36. Lesen Sie sie dort; dann entscheiden Sie, wo Sie buchen.',
          'Wenn Sie den Guide bereits gefunden, die Bewertungen gelesen und das Datum festgelegt haben, ist die Direktbuchung dieselbe Tour ohne die 25–30% des Vermittlers — zum Gruppenpreis, bestätigt mit 25% Anzahlung und direkt mit dem Guide vereinbart. Wenn Ihnen der Schutz der Plattform und der Kauf mit einem Tippen wichtiger sind, buchen Sie dort: Die Tour am Treffpunkt ist dieselbe. So oder so: Die Preise auf dieser Website sind veröffentlicht, bevor Sie sich festlegen — vergleichen Sie sie mit jedem Angebot und lassen Sie die Rechnung entscheiden.',
        ],
      },
    ],
    zh: [
      {
        heading: '购买同一趟行程的两种方式',
        paras: [
          '每条 BYZIST 行程都有两种到达方式。直接预订:您在这里向行程背后的持证运营商预订——Oligarch Tour,TÜRSAB A 组执照号 14998——价格就是公布的每组价格,没有附加。通过平台:您在平台应用里预订导游的 listing,按人计价,平台抽取佣金,并且在确认之前一直站在您和导游之间。',
        ],
        bullets: [
          '计价方式:每组(最多 8 人)一个固定价格——对比按人计价,人数越多乘得越多。',
          '佣金:直接预订 0%——对比平台通常从您的付款中抽取的 25–30%。',
          '行前联系:通过 WhatsApp 直接联系 Ergin Karakoyun 本人——对比预订后才开启的平台站内消息。',
          '付款:直接预订只需 25% 定金即可确认——平台通常要求提前全额付款。',
          '出发与路线:与导游商定,当天可灵活调整——对比固定时段与固定的 listing 描述。',
        ],
      },
      {
        heading: '为四人团算一笔账',
        paras: [
          '平台不会向您展示它的佣金——佣金藏在价格里。所以这张表反着算:以直接预订的每组费用为起点,计算如果平台抽取 25–30%,平台预订需要向团队收取多少总价,导游才能收到同样的金额。按人计价的 listing 再把这个更高的总价除以您的团队人数:',
        ],
      },
      {
        heading: '直接预订在价格之外改变了什么',
        paras: ['省下的钱只是第一个差别:'],
        bullets: [
          '付款之前就能和导游本人沟通:集合地点、节奏、您在意的那座博物馆——都和陪您走完全程的人商定。',
          '确认日期只需要 25% 定金;余额不会提前几个月锁在平台里。',
          '改动是一次对话,不是一张客服工单:迟到了、换一个停靠点、加上巴扎——一条 WhatsApp 消息即可。',
          '您的钱留在持证的本地运营商手中——Oligarch Tour,TÜRSAB 执照号 14998——而不是去养平台的分成。',
          '您预订的导游就是与您见面的导游:Ergin 亲自确认每一笔直接预订。',
        ],
      },
      {
        heading: '平台什么时候确实更好',
        paras: ['平台的佣金有它真实的价值。出现以下情况时,放心在平台预订:'],
        bullets: [
          '您想要大公司的买家保障:退款与纠纷由平台按自己的流程处理,而不是由一家小运营商处理。',
          '您需要在凌晨 3 点立即确认——平台从不睡觉;直接预订由真人确认。',
          '您更愿意在自己已经信任的应用里付款,用本国货币,用已经保存的卡。',
          '您在收集平台的积分,或账户里有余额可用。',
          '您还没有核查运营商:平台 listing 把评价、条款和付款打包在一个熟悉的界面里。',
        ],
      },
      {
        heading: '结论',
        paras: [
          '结论之前先诚实说明:让您信任这位导游的评价,正存在于这些平台上——TripAdvisor 4.7/5(58 条评价),Airbnb 4.86(36 条)。去那里读完,再决定在哪里预订。',
          '如果您已经找到了导游、读过了评价、定好了日期,直接预订就是同一趟行程,只是拿掉了中间人 25–30% 的分成——按组计价,25% 定金确认,并与导游本人商定。如果平台的保障和一键下单对您更重要,就在平台预订:在集合点开始的行程是同一趟。无论哪种方式,本网站的价格都在您做决定之前公布——拿它和任何 listing 对比,让数字说话。',
        ],
      },
    ],
    tr: [
      {
        heading: 'Aynı turu almanın iki yolu',
        paras: [
          'Her BYZIST turuna iki yoldan ulaşılır. Doğrudan: burada, turların arkasındaki lisanslı işletmeden rezerve edersiniz — Oligarch Tour, TÜRSAB A Grubu belge no. 14998 — ve fiyat, yayınlanmış grup fiyatıdır, o kadar. Platform üzerinden: rehberin ilanını bir pazar yeri uygulamasında, kişi başı fiyatla rezerve edersiniz; platform komisyonunu keser ve onay anına kadar sizinle rehber arasında durur.',
        ],
        bullets: [
          'Fiyat esası: en fazla 8 kişilik özel grup için tek sabit ücret — her gezginle çarpılan kişi başı fiyatlara karşı.',
          'Komisyon: doğrudan %0 — platformların ödemenizden tipik olarak kestiği %25–30’a karşı.',
          'Tur öncesi iletişim: WhatsApp’ta Ergin Karakoyun’un kendisi — rezervasyondan sonra açılan platform mesajlaşmasına karşı.',
          'Ödeme: %25 kapora doğrudan rezervasyonu onaylar — platformlar tipik olarak tam ödemeyi peşin alır.',
          'Başlangıç ve rota: rehberle anlaşılır, gün içinde esnektir — sabit saat dilimleri ve sabit ilan açıklamasına karşı.',
        ],
      },
      {
        heading: 'Dört kişilik grubun hesabı',
        paras: [
          'Platformlar komisyonlarını size göstermez — fiyatın içindedir. Bu tablo bu yüzden tersten hesaplar: doğrudan grup ücretini alır ve platform %25–30 kestikten sonra rehberin aynı tutarı alması için platform rezervasyonunun toplam ne yazması gerektiğini sorar. Kişi başı ilanlar da bu yüksek toplamı grup büyüklüğünüze böler:',
        ],
      },
      {
        heading: 'Doğrudan rezervasyon fiyattan öte neyi değiştirir',
        paras: ['Tasarruf yalnızca ilk farktır:'],
        bullets: [
          'Hiçbir şey ödemeden önce rehberle konuşursunuz: buluşma noktası, tempo, sizin için önemli bir müze — sizinle yürüyecek kişiyle kararlaştırılır.',
          '%25 kapora, tarihi onaylamak için yeterlidir; kalan tutar aylar öncesinden bir platformda kilitli kalmaz.',
          'Değişiklikler bir destek talebi değil, bir sohbettir: geç kalmak, bir durağı değiştirmek, çarşıları eklemek — tek WhatsApp mesajı.',
          'Paranız lisanslı yerel işletmede kalır — Oligarch Tour, TÜRSAB belge no. 14998 — bir pazar yerinin payını finanse etmek yerine.',
          'Rezerve ettiğiniz rehber, sizinle buluşan rehberdir: Ergin her doğrudan rezervasyonu bizzat teyit eder.',
        ],
      },
      {
        heading: 'Platform dürüstçe ne zaman daha iyi',
        paras: ['Platformlar komisyonlarını gerçek yollarla kazanır. Şu durumlarda çekinmeden oradan rezerve edin:'],
        bullets: [
          'Büyük bir şirketin alıcı korumasını istiyorsanız: iade ve anlaşmazlıkları, küçük bir işletme değil, platform kendi süreciyle çözer.',
          'Gece 3’te anında onaya ihtiyacınız varsa — pazar yeri hiç uyumaz; doğrudan rezervasyonu bir kişi onaylar.',
          'Zaten güvendiğiniz bir uygulamanın içinde, kendi para biriminizle, kayıtlı kartınızla ödemeyi tercih ediyorsanız.',
          'Platformun sadakat puanlarını topluyorsanız veya hesabınızda bakiyeniz varsa.',
          'İşletmeyi henüz kontrol etmediyseniz: platform ilanı yorumları, şartları ve ödemeyi tek tanıdık ekranda toplar.',
        ],
      },
      {
        heading: 'Sonuç',
        paras: [
          'Sonuçtan önce dürüst bir not: bu rehbere güvenmenizi sağlayan yorumlar tam da bu platformlarda durur — TripAdvisor 4,7/5 (58 yorum), Airbnb 4,86 (36 yorum). Onları orada okuyun; sonra nereden rezerve edeceğinize karar verin.',
          'Rehberi zaten bulduysanız, yorumları okuduysanız ve tarihi biliyorsanız, doğrudan rezervasyon aynı turdur — aracının %25–30’u çıkarılmış hâliyle: grup başına fiyat, %25 kapora ile onay ve rehberin kendisiyle anlaşma. Platformun koruması ve tek dokunuşla ödeme size daha önemliyse oradan rezerve edin: buluşma noktasındaki tur aynı turdur. Her iki hâlde de bu sitedeki fiyatlar, siz söz vermeden önce yayınlanır — onları herhangi bir ilanla karşılaştırın ve kararı hesap versin.',
        ],
      },
    ],
    ru: [
      {
        heading: 'Два способа купить один и тот же тур',
        paras: [
          'До каждого тура BYZIST можно добраться двумя путями. Напрямую: вы бронируете здесь, у лицензированного оператора, стоящего за турами, — Oligarch Tour, документ TÜRSAB группы A № 14998, — и цена является опубликованной ценой за группу, и точка. Через платформу: вы бронируете предложение гида в приложении-маркетплейсе по цене с человека; платформа удерживает свою комиссию и стоит между вами и гидом до момента подтверждения.',
        ],
        bullets: [
          'База цены: одна фиксированная стоимость за частную группу до 8 человек — против цены с человека, которая умножается на каждого путешественника.',
          'Комиссия: 0% напрямую — против 25–30%, которые платформы обычно удерживают из вашего платежа.',
          'Связь до тура: WhatsApp с самим Эргином Каракоюном — против переписки на платформе, которая открывается после бронирования.',
          'Оплата: депозит 25% подтверждает прямое бронирование — платформы обычно берут полную оплату вперёд.',
          'Старт и маршрут: согласованы с гидом, гибкие в день тура — против фиксированных слотов и фиксированного описания предложения.',
        ],
      },
      {
        heading: 'Математика для группы из четырёх',
        paras: [
          'Платформы не показывают вам свою комиссию — она внутри цены. Поэтому эта таблица считает в обратную сторону: она берёт прямую стоимость за группу и спрашивает, сколько бронирование на платформе должно стоить в общей сложности, чтобы гид получил ту же сумму после удержания 25–30%. Предложения с ценой с человека затем делят эту более высокую сумму на размер вашей группы:',
        ],
      },
      {
        heading: 'Что прямое бронирование меняет помимо цены',
        paras: ['Экономия — только первое различие:'],
        bullets: [
          'Вы говорите с гидом до того, как что-либо заплатили: место встречи, темп, музей, который важен именно вам, — всё решается с человеком, который пойдёт с вами.',
          'Депозит 25% — это всё, что подтверждает дату; остаток не заморожен на платформе за месяцы вперёд.',
          'Изменения — это разговор, а не заявка в поддержку: опоздание, замена остановки, добавление базаров — одно сообщение в WhatsApp.',
          'Ваши деньги остаются у лицензированного местного оператора — Oligarch Tour, документ TÜRSAB № 14998, — вместо того чтобы финансировать долю маркетплейса.',
          'Гид, которого вы бронируете, — это гид, который вас встретит: Эргин лично подтверждает каждое прямое бронирование.',
        ],
      },
      {
        heading: 'Когда платформа честно лучше',
        paras: ['Платформы зарабатывают свою комиссию реальными способами. Бронируйте там без колебаний, когда:'],
        bullets: [
          'Вы хотите защиту покупателя крупной компании: возвраты и споры обрабатывает платформа по своему процессу, а не небольшой оператор.',
          'Вам нужно мгновенное подтверждение в 3 часа ночи — маркетплейс никогда не спит; прямое бронирование подтверждает человек.',
          'Вы предпочитаете платить в приложении, которому уже доверяете, в своей домашней валюте, уже сохранённой картой.',
          'Вы собираете бонусные баллы платформы или у вас есть средства на счёте.',
          'Вы ещё не проверили оператора: предложение на платформе объединяет отзывы, условия и оплату на одном знакомом экране.',
        ],
      },
      {
        heading: 'Вердикт',
        paras: [
          'Одна честная заметка перед вердиктом: отзывы, из-за которых вы доверяете этому гиду, живут именно на этих платформах — TripAdvisor 4,7/5 по 58 отзывам, Airbnb 4,86 по 36. Прочитайте их там; затем решайте, где бронировать.',
          'Если вы уже нашли гида, прочитали отзывы и знаете дату, прямое бронирование — это тот же тур без 25–30% посредника: цена за группу, подтверждение депозитом 25% и договорённость с самим гидом. Если защита платформы и оформление в одно касание важнее для вас, бронируйте там: тур у места встречи тот же самый. В любом случае цены на этом сайте опубликованы до того, как вы на что-то соглашаетесь, — сравните их с любым предложением, и пусть решает математика.',
        ],
      },
    ],
  },
  faq: {
    en: [
      {
        q: 'Is it cheaper to book direct than through Viator or GetYourGuide?',
        a: 'Structurally, yes. Direct prices here are flat per group — a full day is €235 for up to 8 guests, €58.75 each in a group of four — with no commission layer. Platforms price per person and typically keep 25–30% of what you pay, so the same guide fee has to be recovered from a higher total.',
      },
      {
        q: 'Is booking direct safe?',
        a: 'The tours are operated by Oligarch Tour, TÜRSAB A-Group Travel Agency licence No. 14998, and the guide is Ergin Karakoyun — licensed professional tourist guide, 32 years in Sultanahmet. A 25% deposit confirms your date, Ergin confirms personally on WhatsApp, and his reviews are public on TripAdvisor (4.7/5, 58 reviews) and Airbnb (4.86, 36 reviews) for anyone to check.',
      },
      {
        q: 'Why do platforms charge per person?',
        a: 'Per-person pricing is the marketplace model: it scales with group size and leaves room for the platform’s commission — typically 25–30% of the booking value — inside the price you see. A private guide’s cost does not change with your group size, which is why this site prices per group.',
      },
      {
        q: 'What do I lose by booking direct?',
        a: 'The platform’s middleman services: its buyer-protection process, instant automated confirmation, and paying inside its app. If those matter more than the saving and the direct line to the guide, a platform booking is a reasonable choice — this page exists so you can choose with the numbers in front of you.',
      },
      {
        q: 'How do I book direct?',
        a: 'Pick a tour or build your own itinerary on this site, confirm with a 25% deposit, and Ergin confirms personally on WhatsApp. Old City tours meet in front of the Four Seasons Hotel in Sultanahmet.',
      },
    ],
    de: [
      {
        q: 'Ist Direktbuchung günstiger als über Viator oder GetYourGuide?',
        a: 'Strukturell ja. Die Preise hier sind pauschal pro Gruppe — ein ganzer Tag kostet €235 für bis zu 8 Gäste, €58,75 pro Person in einer Vierergruppe — ganz ohne Provisionsschicht. Plattformen rechnen pro Person und behalten typischerweise 25–30% Ihrer Zahlung; dieselbe Guide-Gebühr muss also aus einer höheren Gesamtsumme gedeckt werden.',
      },
      {
        q: 'Ist Direktbuchung sicher?',
        a: 'Veranstalter der Touren ist Oligarch Tour, TÜRSAB-Reisebüro-Lizenz der A-Gruppe Nr. 14998, und der Guide ist Ergin Karakoyun — lizenzierter professioneller Touristenguide, 32 Jahre in Sultanahmet. Eine Anzahlung von 25% bestätigt Ihren Termin, Ergin bestätigt persönlich per WhatsApp, und seine Bewertungen sind auf TripAdvisor (4,7/5, 58 Bewertungen) und Airbnb (4,86, 36 Bewertungen) für jeden einsehbar.',
      },
      {
        q: 'Warum berechnen Plattformen pro Person?',
        a: 'Pro-Person-Preise sind das Marktplatz-Modell: Sie skalieren mit der Gruppengröße und lassen im angezeigten Preis Raum für die Provision der Plattform — typischerweise 25–30% des Buchungswerts. Die Kosten eines privaten Guides ändern sich mit Ihrer Gruppengröße nicht; deshalb rechnet diese Website pro Gruppe ab.',
      },
      {
        q: 'Was verliere ich bei der Direktbuchung?',
        a: 'Die Dienste des Vermittlers: sein Käuferschutz-Verfahren, die sofortige automatische Bestätigung und das Bezahlen in seiner App. Wenn Ihnen das wichtiger ist als die Ersparnis und die direkte Leitung zum Guide, ist eine Plattformbuchung eine vernünftige Wahl — diese Seite existiert, damit Sie mit den Zahlen vor Augen entscheiden können.',
      },
      {
        q: 'Wie buche ich direkt?',
        a: 'Wählen Sie eine Tour oder stellen Sie auf dieser Website Ihre eigene Route zusammen, bestätigen Sie mit einer Anzahlung von 25%, und Ergin bestätigt persönlich per WhatsApp. Die Altstadt-Touren treffen sich vor dem Four Seasons Hotel in Sultanahmet.',
      },
    ],
    zh: [
      {
        q: '直接预订比通过 Viator 或 GetYourGuide 更便宜吗?',
        a: '从结构上说,是的。这里的价格按组固定——全日 €235,最多 8 人,四人团每人 €58.75——没有任何佣金层。平台按人计价,通常抽取您付款的 25–30%,所以同样的导游费必须从更高的总价里回收。',
      },
      {
        q: '直接预订安全吗?',
        a: '行程由 Oligarch Tour 运营,TÜRSAB A 组旅行社执照号 14998;导游是 Ergin Karakoyun——持证专业导游,在苏丹艾哈迈德执业 32 年。25% 定金确认您的日期,Ergin 通过 WhatsApp 亲自确认,他的评价在 TripAdvisor(4.7/5,58 条)与 Airbnb(4.86,36 条)上公开,任何人都可以核查。',
      },
      {
        q: '为什么平台按人收费?',
        a: '按人计价是平台的市场模式:它随团队规模放大,并在您看到的价格里为平台佣金留出空间——通常是预订金额的 25–30%。私人导游的成本并不随您的团队人数变化,所以本网站按组计价。',
      },
      {
        q: '直接预订会失去什么?',
        a: '失去中间人的服务:平台的买家保障流程、即时自动确认、以及在其应用内付款。如果这些比省下的钱和与导游的直达通道更重要,平台预订是合理的选择——本页正是为了让您看着数字做决定。',
      },
      {
        q: '如何直接预订?',
        a: '在本网站选择一条行程或自订路线,以 25% 定金确认,Ergin 会通过 WhatsApp 亲自确认。老城行程在苏丹艾哈迈德四季酒店门前集合。',
      },
    ],
    tr: [
      {
        q: 'Doğrudan rezervasyon, Viator veya GetYourGuide üzerinden rezervasyondan daha mı ucuz?',
        a: 'Yapısal olarak evet. Buradaki fiyatlar grup başına sabittir — tam gün, en fazla 8 kişi için €235’tir, dört kişilik grupta kişi başı €58,75 — ve komisyon katmanı yoktur. Platformlar kişi başı ücret alır ve tipik olarak ödemenizin %25–30’unu keser; aynı rehber ücretinin daha yüksek bir toplamdan karşılanması gerekir.',
      },
      {
        q: 'Doğrudan rezervasyon güvenli mi?',
        a: 'Turlar, TÜRSAB A Grubu Seyahat Acentası belge no. 14998 ile Oligarch Tour tarafından düzenlenir; rehber Ergin Karakoyun’dur — lisanslı profesyonel turist rehberi, Sultanahmet’te 32 yıl. %25 kapora tarihinizi onaylar, Ergin WhatsApp’tan bizzat teyit eder ve yorumları TripAdvisor (4,7/5, 58 yorum) ile Airbnb’de (4,86, 36 yorum) herkesin kontrolüne açıktır.',
      },
      {
        q: 'Platformlar neden kişi başı ücret alıyor?',
        a: 'Kişi başı fiyat, pazar yeri modelidir: grup büyüklüğüyle ölçeklenir ve gördüğünüz fiyatın içinde platform komisyonuna — tipik olarak rezervasyon değerinin %25–30’una — yer bırakır. Özel rehberin maliyeti grup büyüklüğünüze göre değişmez; bu site bu yüzden grup başına fiyat verir.',
      },
      {
        q: 'Doğrudan rezerve edersem neyi kaybederim?',
        a: 'Aracının hizmetlerini: alıcı koruma sürecini, anında otomatik onayı ve uygulamasının içinde ödemeyi. Bunlar, tasarruftan ve rehbere doğrudan hattan daha önemliyse, platform rezervasyonu makul bir seçimdir — bu sayfa, rakamlar önünüzdeyken seçebilmeniz için var.',
      },
      {
        q: 'Doğrudan nasıl rezerve ederim?',
        a: 'Bu siteden bir tur seçin veya kendi rotanızı kurun, %25 kapora ile onaylayın; Ergin WhatsApp’tan bizzat teyit eder. Eski Şehir turları Sultanahmet’te Four Seasons Hotel önünde buluşur.',
      },
    ],
    ru: [
      {
        q: 'Дешевле ли бронировать напрямую, чем через Viator или GetYourGuide?',
        a: 'Структурно — да. Цены здесь фиксированы за группу — весь день стоит €235 для группы до 8 гостей, €58,75 с человека в группе из четырёх, — и никакого слоя комиссии нет. Платформы берут цену с человека и обычно удерживают 25–30% вашего платежа, поэтому та же стоимость гида должна покрываться из более высокой общей суммы.',
      },
      {
        q: 'Безопасно ли бронировать напрямую?',
        a: 'Туры организует Oligarch Tour, лицензия туристического агентства TÜRSAB группы A № 14998, а гид — Эргин Каракоюн, лицензированный профессиональный туристический гид, 32 года в Султанахмете. Депозит 25% подтверждает вашу дату, Эргин подтверждает лично в WhatsApp, а его отзывы открыты на TripAdvisor (4,7/5, 58 отзывов) и Airbnb (4,86, 36 отзывов) для проверки любым желающим.',
      },
      {
        q: 'Почему платформы берут цену с человека?',
        a: 'Цена с человека — это модель маркетплейса: она масштабируется с размером группы и оставляет в цене, которую вы видите, место для комиссии платформы — обычно 25–30% стоимости бронирования. Стоимость частного гида не меняется от размера вашей группы, поэтому этот сайт устанавливает цены за группу.',
      },
      {
        q: 'Что я теряю, бронируя напрямую?',
        a: 'Услуги посредника: его процесс защиты покупателя, мгновенное автоматическое подтверждение и оплату внутри его приложения. Если это важнее экономии и прямой связи с гидом, бронирование через платформу — разумный выбор; эта страница существует для того, чтобы вы могли выбирать, видя цифры перед собой.',
      },
      {
        q: 'Как забронировать напрямую?',
        a: 'Выберите тур или постройте собственный маршрут на этом сайте, подтвердите бронирование депозитом 25%, и Эргин подтвердит лично в WhatsApp. Туры по Старому городу встречаются перед отелем Four Seasons в Султанахмете.',
      },
    ],
  },
};

export const GUIDE_PAGES: GuidePageDef[] = [BEST_GUIDE_PAGE, WORTH_IT_PAGE, BOOK_DIRECT_PAGE];
