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
          'A real guide licence, and a licensed operator behind the tour (here: Oligarch Tour, TÜRSAB document no. 14988).',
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
          'Eine echte Guide-Lizenz und ein lizenzierter Veranstalter hinter der Tour (hier: Oligarch Tour, TÜRSAB-Dokument Nr. 14988).',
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
          '真实的导游执照,以及行程背后的持证运营商(此处为 Oligarch Tour,TÜRSAB 文件号 14988)。',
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
          'Gerçek bir rehber lisansı ve turun arkasında lisanslı bir işletme (burada: Oligarch Tour, TÜRSAB belge no. 14988).',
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
       "Настоящая лицензия гида и лицензированный оператор за туром (здесь: Oligarch Tour, документ TÜRSAB № 14988).",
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
        a: 'With BYZIST, set private tours run from €50 to €235 per group of up to 8 guests: the Basilica Cistern and Sultanahmet & Hippodrome tours are €50, Hagia Sophia €75, the bazaars €80, Topkapi Palace €135, a half day €150 and a full day €235. Building your own itinerary costs €180 for 3 hours or €235 for 6 hours of guiding. The private Bosphorus yacht is €400 per group, or €600 for the luxury yacht with drinks included. Entrance tickets are per person and separate.',
      },
      {
        q: 'Is Ergin Karakoyun a licensed guide?',
        a: 'Yes. Ergin Karakoyun is a licensed professional tourist guide and a founding delegate of the Chamber of Turkey Guides. The tours are operated by Oligarch Tour, TÜRSAB document no. 14988.',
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
        a: 'Bei BYZIST kosten die festen privaten Touren €50 bis €235 pro Gruppe von bis zu 8 Gästen: Basilika-Zisterne und Sultanahmet & Hippodrom €50, Hagia Sophia €75, die Basare €80, Topkapi-Palast €135, ein halber Tag €150 und ein ganzer Tag €235. Eine eigene Route kostet €180 für 3 Stunden oder €235 für 6 Stunden Führung. Die private Bosporus-Yacht kostet €400 pro Gruppe, die Luxus-Yacht mit Getränken €600. Eintrittstickets sind pro Person und kommen hinzu.',
      },
      {
        q: 'Ist Ergin Karakoyun ein lizenzierter Guide?',
        a: 'Ja. Ergin Karakoyun ist lizenzierter professioneller Touristenguide und Gründungsdelegierter der türkischen Guide-Kammer. Veranstalter der Touren ist Oligarch Tour, TÜRSAB-Dokument Nr. 14988.',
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
        a: '在 BYZIST,固定私人行程每组(最多 8 人)€50 至 €235:地下水宫与苏丹艾哈迈德与竞技场 €50,圣索菲亚 €75,巴扎 €80,托普卡珀宫 €135,半日 €150,全日 €235。自订路线为 3 小时 €180 或 6 小时 €235。博斯普鲁斯私人游艇每组 €400,含饮品的豪华游艇 €600。门票按人另计。',
      },
      {
        q: 'Ergin Karakoyun 是持证导游吗?',
        a: '是的。Ergin Karakoyun 是持证专业导游,也是土耳其导游协会创始代表。行程由 Oligarch Tour 运营,TÜRSAB 文件号 14988。',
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
        a: 'BYZIST’te sabit özel turlar, en fazla 8 kişilik grup için €50 ile €235 arasındadır: Yerebatan Sarnıcı ve Sultanahmet ve Hipodrom €50, Ayasofya €75, çarşılar €80, Topkapı Sarayı €135, yarım gün €150, tam gün €235. Kendi rotanızı kurmak 3 saat €180 veya 6 saat €235’tir. Özel Boğaz yatı grup başına €400, içecekler dahil lüks yat €600’dür. Giriş biletleri kişi başıdır ve ayrıdır.',
      },
      {
        q: 'Ergin Karakoyun lisanslı bir rehber mi?',
        a: 'Evet. Ergin Karakoyun lisanslı profesyonel turist rehberidir ve Türkiye Rehberler Odası kurucu delegesidir. Turlar, TÜRSAB belge no. 14988 ile Oligarch Tour tarafından düzenlenir.',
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
      "a": "В BYZIST готовые частные туры стоят от €50 до €235 за группу до 8 гостей: Цистерна Базилика и тур по Султанахмету и Ипподрому — €50, Айя-София — €75, базары — €80, дворец Топкапы — €135, полдня — €150 и весь день — €235. Собственный маршрут стоит €180 за 3 часа или €235 за 6 часов работы гида. Частная яхта на Босфоре — €400 за группу или €600 за яхту класса люкс с включёнными напитками. Входные билеты оплачиваются с человека и отдельно.",
      "q": "Сколько стоит частный гид в Стамбуле?"
     },
     {
      "a": "Да. Эргин Каракоюн — лицензированный профессиональный туристический гид и делегат-основатель Палаты гидов Турции. Туры организует Oligarch Tour, документ TÜRSAB № 14988.",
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

export const GUIDE_PAGES: GuidePageDef[] = [BEST_GUIDE_PAGE, WORTH_IT_PAGE];
