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
        "fr": "Ergin guidant un groupe privé à l'intérieur de Sainte-Sophie"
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
        "fr": "Ergin avec un groupe privé à l'intérieur d'une mosquée d'Istanbul"
      },
    },
  ],
  seoTitle: {
    en: 'Best Private Tour Guide in Istanbul: Licensed, 32 Years | BYZIST',
    de: 'Bester privater Tourguide in Istanbul: lizenziert, 32 Jahre | BYZIST',
    zh: '伊斯坦布尔最佳私人导游：持证，32 年经验 | BYZIST',
    tr: 'İstanbul’un En İyi Özel Tur Rehberi: Lisanslı, 32 Yıl | BYZIST',
    ru: "Лучший частный гид в Стамбуле: лицензированный, 32 года опыта | BYZIST",
    "fr": "Meilleur guide privé à Istanbul : agréé, 32 ans | BYZIST"
  },
  seoDesc: {
    en: 'What makes the best private tour guide in Istanbul, and how Ergin Karakoyun measures up: licensed guide, founding delegate of the Chamber of Turkey Guides, 32 years in Sultanahmet, TripAdvisor 4.7/5 (58 reviews), Airbnb 4.86 (36). Private tours from €50 per group.',
    de: 'Was einen guten privaten Guide in Istanbul ausmacht, und wo Ergin Karakoyun steht: lizenzierter Guide, Gründungsdelegierter der türkischen Guide-Kammer, 32 Jahre in Sultanahmet, TripAdvisor 4,7/5 (58 Bewertungen), Airbnb 4,86 (36). Private Touren ab €50 pro Gruppe.',
    zh: '伊斯坦布尔最佳私人导游的标准是什么，Ergin Karakoyun 如何达标：持证导游、土耳其导游协会创始代表、苏丹艾哈迈德 32 年经验、TripAdvisor 4.7/5（58 条评价）、Airbnb 4.86（36 条）。私人游每组 €50 起。',
    tr: 'İstanbul’da özel rehber seçerken neye bakılır, Ergin Karakoyun bu ölçütleri karşılıyor mu: lisanslı rehber, Türkiye Rehberler Odası kurucu delegesi, Sultanahmet’te 32 yıl, TripAdvisor 4,7/5 (58 yorum), Airbnb 4,86 (36). Özel turlar grup başına €50’den başlar.',
    ru: "Что отличает хорошего частного гида в Стамбуле и как этим критериям соответствует Эргин Каракоюн: лицензированный гид, делегат-основатель Палаты гидов Турции, 32 года в Султанахмете, TripAdvisor 4,7/5 (58 отзывов), Airbnb 4,86 (36). Частные туры от €50 за группу.",
    "fr": "Ce qui fait le meilleur guide privé à Istanbul, et comment Ergin Karakoyun s'y mesure : guide agréé, délégué fondateur de la Chambre des guides de Turquie, 32 ans à Sultanahmet, TripAdvisor 4,7/5 (58 avis), Airbnb 4,86 (36). Visites privées à partir de €50 par groupe."
  },
  h1: {
    en: 'Best Private Tour Guide in Istanbul',
    de: 'Bester privater Tourguide in Istanbul',
    zh: '伊斯坦布尔最佳私人导游',
    tr: 'İstanbul’un En İyi Özel Tur Rehberi',
    ru: "Лучший частный гид в Стамбуле",
    "fr": "Meilleur guide privé à Istanbul"
  },
  crumbLabel: {
    en: 'Best Private Tour Guide',
    de: 'Bester privater Tourguide',
    zh: '最佳私人导游',
    tr: 'En İyi Özel Tur Rehberi',
    ru: "Лучший частный гид",
    "fr": "Meilleur guide privé"
  },
  intro: {
    en: 'If you’re comparing private guides in Istanbul, the honest answer is that “best” is a checklist, not a slogan: a real licence, decades on these streets, reviews you can verify on independent platforms, and prices published before you book. Ergin Karakoyun ticks every line, licensed professional tourist guide, founding delegate of the Chamber of Turkey Guides, 32 years guiding in Sultanahmet, and the guide who led the very first Topkapi Palace night tour on 29 June 2024.',
    de: 'Wenn Sie private Guides in Istanbul vergleichen, ist die ehrliche Antwort: „Bester“ ist kein Werbespruch, sondern eine Checkliste. Echte Lizenz, Jahrzehnte auf diesen Straßen, Bewertungen, die Sie auf unabhängigen Plattformen selbst prüfen können, und Preise, die vor der Buchung offenstehen. Ergin Karakoyun erfüllt jeden Punkt: lizenzierter Guide, Gründungsdelegierter der türkischen Guide-Kammer, 32 Jahre in Sultanahmet, und der Guide, der am 29. Juni 2024 die allererste Nachttour im Topkapi-Palast führte.',
    zh: '如果您正在比较伊斯坦布尔的私人导游，先说实话：“最好”不是一句口号，要看一张清单：有没有真执照、在这些街上带了多少年团、评价能不能在独立平台上查到、价格是不是预订前就写清楚。Ergin Karakoyun 每项都符合：持证专业导游，土耳其导游协会创始代表，在苏丹艾哈迈德区带团 32 年，还是 2024 年 6 月 29 日托普卡帕宫首次夜游的带队导游。',
    tr: 'İstanbul’da özel rehberleri karşılaştırıyorsanız dürüst cevap şu: “en iyi” bir slogandan ibaret değildir; bakılacak şeyler bellidir. Gerçek bir lisans, bu sokaklarda geçmiş on yıllar, bağımsız platformlarda açıp bakabileceğiniz yorumlar ve rezervasyondan önce yayınlanmış fiyatlar. Ergin Karakoyun bunların hepsini karşılar: lisanslı profesyonel turist rehberi, Türkiye Rehberler Odası kurucu delegesi, Sultanahmet’te 32 yıl. 29 Haziran 2024’te ilk Topkapı Sarayı gece turunu yapan rehber de odur.',
    ru: "Если вы сравниваете частных гидов в Стамбуле, скажу честно: «лучший» здесь не лозунг, а список конкретных пунктов. Настоящая лицензия. Десятилетия работы на этих улицах. Отзывы, которые можно проверить на независимых платформах. Цены, опубликованные до бронирования. Эргин Каракоюн соответствует каждому пункту: он лицензированный профессиональный гид, делегат-основатель Палаты гидов Турции, 32 года работает гидом в Султанахмете и провёл самый первый ночной тур во дворце Топкапы 29 июня 2024 года.",
    "fr": "Si vous comparez les guides privés à Istanbul, la réponse honnête est que « meilleur » est une liste de contrôle, pas un slogan : une vraie licence, des décennies dans ces rues, des avis que vous pouvez vérifier sur des plateformes indépendantes, et des prix publiés avant de réserver. Ergin Karakoyun coche chaque ligne : guide touristique professionnel agréé, délégué fondateur de la Chambre des guides de Turquie, 32 ans de guidage à Sultanahmet, et le guide qui a mené la toute première visite nocturne du palais de Topkapi le 29 juin 2024."
  },
  sections: {
    en: [
      {
        heading: 'What to check before you call anyone “best”',
        paras: [
          'Guiding visitors inside Istanbul’s museums and palaces is a licensed profession in Türkiye. Before the superlatives, check the basics. They separate a professional from a tout with a flag:',
        ],
        bullets: [
          'A real guide licence, and a licensed operator behind the tour (here: Oligarch Tour, TÜRSAB document no. 14998).',
          'Reviews on independent platforms you can open yourself: not screenshots on a sales page.',
          'Published prices, stated per group or per person, before you commit to anything.',
          'The person you book is the person who guides you: not a substitute sent on the day.',
          'Guiding in your language, by the guide himself.',
        ],
      },
      {
        heading: 'Ergin Karakoyun’s credentials',
        paras: [
          'Ergin has guided in Sultanahmet for 32 years and is a founding delegate of the Chamber of Turkey Guides, the body that represents the profession he helped organise. He guided on the first night Topkapi Palace ever opened after dark, on 29 June 2024, and has run that night tour every season since. Cameras have followed him for a while: National Geographic filmed him guiding at Topkapi Palace in 1996, and he is the guide in episode 7 of TRT tabii’s “Like a Dream: Istanbul”.',
          'Ergin guides personally in English, German, Chinese and Turkish; tours in Russian and French are led by guides he personally chooses. This site is published in all six languages, and every tour is private: your group only, up to 8 guests.',
        ],
      },
      {
        heading: 'Reviews you can check yourself',
        paras: [
          'Don’t take this page’s word for the scores. Open the profiles. The same ratings are shown across this site, and they live on platforms BYZIST does not control:',
        ],
      },
      {
        heading: 'Tours and prices: published, per group',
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
          'In der Türkei ist das Führen durch Museen und Paläste ein lizenzierter Beruf. Prüfen Sie also zuerst die Grundlagen, bevor Sie Superlativen glauben. Sie trennen den Profi vom Schlepper mit Fähnchen:',
        ],
        bullets: [
          'Echte Guide-Lizenz und ein lizenzierter Veranstalter hinter der Tour (hier: Oligarch Tour, TÜRSAB-Dokument Nr. 14998).',
          'Bewertungen auf unabhängigen Plattformen, die Sie selbst öffnen können, statt Screenshots auf einer Verkaufsseite.',
          'Veröffentlichte Preise, pro Gruppe oder pro Person ausgewiesen, bevor Sie sich zu irgendetwas verpflichten.',
          'Die Person, die Sie buchen, führt Sie auch: kein Ersatz, der am Tag geschickt wird.',
          'Führung in Ihrer Sprache, durch den Guide selbst.',
        ],
      },
      {
        heading: 'Ergin Karakoyuns Qualifikationen',
        paras: [
          'Ergin führt seit 32 Jahren durch Sultanahmet und ist Gründungsdelegierter der türkischen Guide-Kammer, des Berufsverbands, den er mit aufgebaut hat. In der ersten Nacht, in der der Topkapi-Palast je nach Einbruch der Dunkelheit öffnete, am 29. Juni 2024, war er als Guide dabei, und er leitet diese Nachttour seitdem in jeder Saison. Vor der Kamera steht er schon lange: National Geographic filmte ihn 1996 als Guide im Topkapi-Palast, und er ist der Guide in Folge 7 der TRT-tabii-Serie “Like a Dream: Istanbul”.',
          'Ergin führt persönlich auf Englisch, Deutsch, Chinesisch und Türkisch; Touren auf Russisch und Französisch leiten Guides, die er persönlich auswählt. Diese Website erscheint in allen sechs Sprachen, und jede Tour ist privat: nur Ihre Gruppe, bis 8 Gäste.',
        ],
      },
      {
        heading: 'Bewertungen, die Sie selbst prüfen können',
        paras: [
          'Glauben Sie den Werten nicht, nur weil diese Seite sie nennt. Öffnen Sie die Profile selbst. Dieselben Bewertungen stehen überall auf dieser Website, und sie stehen auf Plattformen, die BYZIST nicht kontrolliert:',
        ],
      },
      {
        heading: 'Touren und Preise: veröffentlicht, pro Gruppe',
        paras: [
          'Jede feste Tour kostet einen Pauschalpreis pro privater Gruppe von bis zu 8 Gästen. Die Eintrittstickets sind pro Person und auf jeder Tour-Seite separat ausgewiesen. Keine Anfrageformulare, kein „Preis auf Anfrage“ bei den Standardtouren:',
        ],
      },
      {
        heading: 'So funktioniert die Buchung',
        paras: [
          'Wählen Sie unten eine feste Tour oder stellen Sie auf der Startseite Ihre eigene Route zusammen. Ein privater Guide kostet €180 für 3 Stunden oder €235 für 6 Stunden, die Hotelabholung ist für €25 pro Gruppe möglich. Eine Anzahlung von 25% bestätigt die Buchung, Ergin bestätigt persönlich per WhatsApp, und die Altstadt-Touren starten vor dem Four Seasons Hotel in Sultanahmet. Der Guide, den Sie buchen, ist auch der Guide, der Sie dort trifft.',
        ],
      },
    ],
    zh: [
      {
        heading: '说谁是“最佳”之前，先核对这几项',
        paras: [
          '在土耳其，带游客参观伊斯坦布尔的博物馆和宫殿是持证职业。先别看“最佳”这类词，先核对下面几项基本条件。这能帮您分清专业导游和举着小旗拉客的人：',
        ],
        bullets: [
          '真实的导游执照，以及行程背后的持证运营商（此处为 Oligarch Tour,TÜRSAB 文件号 14998）。',
          '可在独立平台上自行打开核实的评价：而非销售页面上的截图。',
          '预订前公布的价格，并注明按组还是按人计价。',
          '您预订的人就是带队的人：不会当天换替补。',
          '由导游本人以您的语言讲解。',
        ],
      },
      {
        heading: 'Ergin Karakoyun 的资历',
        paras: [
          'Ergin 在苏丹艾哈迈德区带团 32 年，是土耳其导游协会创始代表，这个协会就是他参与创建的。2024 年 6 月 29 日，托普卡帕宫第一次夜间开放，带队的是他，此后每季的夜游也都由他带。镜头早就拍过他：1996 年，国家地理频道拍他在托普卡帕宫带团；他还出演了 TRT tabii 剧集《Like a Dream: Istanbul》第 7 集。',
          'Ergin 本人提供英语、德语、中文和土耳其语讲解；俄语和法语行程由他亲自挑选的导游带领。本网站以全部六种语言发布，每条行程都是私人团，只有您的团，最多 8 人。',
        ],
      },
      {
        heading: '您可以亲自核实的评价',
        paras: [
          '分数不用听本页说，请您自己打开主页核对。这些评分在网站各处都能看到，来自 BYZIST 管不了的平台：',
        ],
      },
      {
        heading: '行程与价格：已公布，按组计价',
        paras: [
          '每条固定行程都是一个价格，按组算，最多 8 人。门票按人算，在各行程页面单独写明。不用填询价表，标准行程也没有“价格面议”。',
        ],
      },
      {
        heading: '预订方式',
        paras: [
          '在下方选一条固定行程，也可以在首页自己拼路线：私人导游 3 小时 €180，6 小时 €235；酒店接送可加选，每组 €25。付 25% 定金确认预订，Ergin 会亲自在 WhatsApp 上确认。老城行程在苏丹艾哈迈德区四季酒店门前集合。您订的导游，就是到时和您见面的导游。',
        ],
      },
    ],
    tr: [
      {
        heading: 'Birine “en iyi” demeden önce kontrol edin',
        paras: [
          'İstanbul’un müze ve saraylarında ziyaretçi gezdirmek, Türkiye’de lisanslı bir meslektir. Övgülere bakmadan önce temele bakın; profesyoneli, elinde bayrakla müşteri çekmeye çalışanlardan ayıran bunlardır:',
        ],
        bullets: [
          'Gerçek bir rehber lisansı ve turun arkasında lisanslı bir işletme (burada: Oligarch Tour, TÜRSAB belge no. 14998).',
          'Kendi açıp bakabileceğiniz bağımsız platform yorumları, satış sayfasındaki ekran görüntüleri değil.',
          'Daha rezervasyon yapmadan yayınlanmış fiyatlar; grup başına mı kişi başı mı, açıkça yazarak.',
          'Rezerve ettiğiniz rehber gelir; tur günü yerine başkası gönderilmez.',
          'Anlatımı rehberin kendisi yapar, sizin dilinizde.',
        ],
      },
      {
        heading: 'Ergin Karakoyun’un nitelikleri',
        paras: [
          'Ergin, Sultanahmet’te 32 yıldır rehberlik yapıyor ve kurulmasına katkı verdiği meslek örgütü Türkiye Rehberler Odası’nın kurucu delegesidir. Topkapı Sarayı’nın karanlık çöktükten sonra ilk kez açıldığı gece, 29 Haziran 2024’te rehberlik yaptı ve o günden beri her sezon bu gece turunu yönetiyor. Kameralar onu uzun zamandır izliyor: National Geographic 1996’da Topkapı Sarayı’nda rehberlik yaparken onu filme aldı; TRT tabii’nin “Like a Dream: Istanbul” dizisinin 7. bölümündeki rehber de odur.',
          'Ergin bizzat İngilizce, Almanca, Çince ve Türkçe rehberlik yapar; Rusça ve Fransızca turları bizzat seçtiği rehberler yapar. Bu site altı dilin tamamında yayınlanır ve her tur özeldir: sadece sizin grubunuz, en fazla 8 kişi.',
        ],
      },
      {
        heading: 'Kendiniz kontrol edebileceğiniz yorumlar',
        paras: [
          'Puanlara bu sayfa yazdığı için inanmayın, profilleri açın. Aynı puanlar bu sitenin her yerinde gösterilir ve BYZIST’in kontrol etmediği platformlarda durur:',
        ],
      },
      {
        heading: 'Turlar ve fiyatlar: yayınlanmış, grup başına',
        paras: [
          'Her sabit tur, en fazla 8 kişilik özel grup için tek bir sabit fiyattır; giriş biletleri kişi başıdır ve her tur sayfasında ayrı listelenir. Teklif formu yok, standart turlarda “fiyat sorunuz” yok:',
        ],
      },
      {
        heading: 'Rezervasyon nasıl yapılır',
        paras: [
          'Aşağıdan sabit bir tur seçin ya da ana sayfada kendi rotanızı kurun: özel rehber 3 saat €180, 6 saat €235’tir; otelden alma grup başına €25 ile mümkündür. %25 kapora rezervasyonu onaylar, Ergin WhatsApp’tan bizzat teyit eder ve Eski Şehir turları Sultanahmet’te Four Seasons Hotel önünde buluşur. Rezerve ettiğiniz rehber, sizinle buluşan rehberdir.',
        ],
      },
    ],
    ru: [
     {
      "bullets": [
       "Настоящая лицензия гида и лицензированный оператор, который стоит за туром (здесь это Oligarch Tour, документ TÜRSAB № 14998).",
       "Отзывы на независимых платформах, которые вы можете открыть и проверить сами, а не скриншоты на странице продаж.",
       "Цены опубликованы заранее, за группу или с человека, ещё до того, как вы на что-то согласитесь.",
       "Вести вас будет именно тот человек, которого вы забронировали, а не замена, присланная в день тура.",
       "Экскурсия на вашем языке, которую ведёт сам гид."
      ],
      "heading": "Что проверить, прежде чем назвать гида лучшим",
      "paras": [
       "Проводить посетителей по музеям и дворцам Стамбула могут только лицензированные гиды, в Турции это лицензируемая профессия. Поэтому, прежде чем слушать громкие слова, проверьте базу. Именно она отличает профессионала от зазывалы с флажком:"
      ]
     },
     {
      "heading": "Документы Эргина Каракоюна",
      "paras": [
       "Эргин работает гидом в Султанахмете уже 32 года. Он делегат-основатель Палаты гидов Турции, организации, которая представляет профессию и которую он сам помог создать. Он работал гидом в первую ночь, когда дворец Топкапы впервые открылся после темноты, 29 июня 2024 года, и с тех пор проводит этот ночной тур каждый сезон. Камеры следуют за ним давно: ещё в 1996 году National Geographic снимал, как он ведёт экскурсию по дворцу Топкапы, а ещё он появляется как гид в 7-й серии сериала TRT tabii «Like a Dream: Istanbul».",
       "Эргин лично проводит экскурсии на английском, немецком, китайском и турецком языках; экскурсии на русском и французском ведут гиды, которых он выбирает лично. Этот сайт опубликован на всех шести языках. Каждый тур частный: только ваша группа, до 8 гостей."
      ]
     },
     {
      "heading": "Отзывы, которые вы можете проверить сами",
      "paras": [
       "Не верьте этой странице на слово: откройте профили и проверьте оценки сами. Те же рейтинги стоят по всему сайту, а живут они на платформах, которые BYZIST не контролирует:"
      ]
     },
     {
      "heading": "Туры и цены: опубликованы, за группу",
      "paras": [
       "У каждого готового тура одна фиксированная цена за частную группу до 8 гостей. Входные билеты оплачиваются с человека и указаны отдельно на странице тура. Никаких форм «запросить цену» и никакого «цена по запросу» для стандартных туров:"
      ]
     },
     {
      "heading": "Как работает бронирование",
      "paras": [
       "Выберите готовый тур ниже или соберите собственный маршрут на главной странице. Частный гид стоит €180 за 3 часа или €235 за 6 часов, а за €25 за группу гид встретит вас в отеле. Бронирование подтверждает депозит 25%, Эргин подтверждает его лично в WhatsApp, а туры по Старому городу начинаются перед отелем Four Seasons в Султанахмете. Вести вас будет именно тот гид, которого вы забронировали."
      ]
     }
    ],
    "fr": [
     {
      "heading": "Ce qu'il faut vérifier avant d'appeler qui que ce soit « le meilleur »",
      "paras": [
       "Guider des visiteurs à l'intérieur des musées et des palais d'Istanbul est une profession agréée en Turquie. Avant les superlatifs, vérifiez les bases. Elles séparent un professionnel d'un rabatteur avec un drapeau :"
      ],
      "bullets": [
       "Une vraie licence de guide, et un opérateur agréé derrière la visite (ici : Oligarch Tour, document TÜRSAB n° 14998).",
       "Des avis sur des plateformes indépendantes que vous pouvez ouvrir vous-même : pas des captures d'écran sur une page de vente.",
       "Des prix publiés, indiqués par groupe ou par personne, avant de vous engager à quoi que ce soit.",
       "La personne que vous réservez est celle qui vous guide : pas un remplaçant envoyé le jour même.",
       "Un guidage dans votre langue, par le guide lui-même."
      ]
     },
     {
      "heading": "Les titres d'Ergin Karakoyun",
      "paras": [
       "Ergin guide à Sultanahmet depuis 32 ans et est un délégué fondateur de la Chambre des guides de Turquie, l'organisme qui représente la profession qu'il a aidé à organiser. Il a guidé lors de la première ouverture nocturne du palais de Topkapi, le 29 juin 2024, et mène cette visite nocturne chaque saison depuis. Les caméras le suivent depuis un moment : National Geographic l'a filmé guidant au palais de Topkapi en 1996, et c'est lui le guide dans l'épisode 7 de « Like a Dream: Istanbul » sur TRT tabii.",
       "Ergin guide personnellement en anglais, allemand, chinois et turc ; les visites en russe et en français sont menées par des guides qu'il choisit personnellement. Ce site est publié dans les six langues, et chaque visite est privée : votre groupe uniquement, jusqu'à 8 invités."
      ]
     },
     {
      "heading": "Des avis que vous pouvez vérifier vous-même",
      "paras": [
       "Ne croyez pas les notes sur la parole de cette page. Ouvrez les profils. Les mêmes notes sont affichées sur tout ce site, et elles vivent sur des plateformes que BYZIST ne contrôle pas :"
      ]
     },
     {
      "heading": "Visites et prix : publiés, par groupe",
      "paras": [
       "Chaque visite toute prête est un prix forfaitaire par groupe privé de 8 invités maximum ; les billets d'entrée sont par personne et listés séparément sur chaque page de visite. Pas de formulaires de devis, pas de « prix sur demande » pour les visites standard :"
      ]
     },
     {
      "heading": "Comment fonctionne la réservation",
      "paras": [
       "Choisissez une visite toute prête ci-dessous, ou construisez votre propre itinéraire sur la page d'accueil : un guide privé coûte €180 pour 3 heures ou €235 pour 6 heures, avec prise en charge à l'hôtel disponible à €25 par groupe. Un acompte de 25 % confirme la réservation, Ergin confirme personnellement sur WhatsApp, et les visites de la vieille ville se retrouvent devant l'hôtel Four Seasons à Sultanahmet. Le guide que vous réservez est le guide qui vous accueille."
      ]
     }
    ]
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
        a: 'Ergin guides personally in English, German, Chinese and Turkish. Tours are also offered in Russian and French, led by guides he personally chooses, and this site is published in all six languages.',
      },
      {
        q: 'Where do the tours start?',
        a: 'Old City tours meet in front of the Four Seasons Hotel, Tevkifhane Sk. No:1, Sultanahmet. On build-your-own itineraries, hotel pickup is available for €25 per group.',
      },
      {
        q: 'How do I book?',
        a: 'Pick a tour or build your own itinerary on this site and confirm with a 25% deposit. Ergin confirms personally on WhatsApp. The guide you book is the guide who meets you.',
      },
    ],
    de: [
      {
        q: 'Was kostet ein privater Tourguide in Istanbul?',
        a: 'Bei BYZIST kosten die festen privaten Touren €50 bis €235 pro Gruppe von bis zu 8 Gästen: Basilika-Zisterne und Sultanahmet & Hippodrom €50, Hagia Sophia €75, die Basare €80, Topkapi-Palast €135, ein halber Tag €150, ein ganzer Tag €235. Eine eigene Route kostet €180 für 3 Stunden oder €235 für 6 Stunden Führung. Die private Bosporus-Yacht kostet €500 pro Gruppe, die Luxus-Yacht mit Getränken €700. Die Eintrittstickets sind pro Person und kommen hinzu.',
      },
      {
        q: 'Ist Ergin Karakoyun ein lizenzierter Guide?',
        a: 'Ja. Ergin Karakoyun ist lizenzierter Guide und Gründungsdelegierter der türkischen Guide-Kammer. Veranstalter der Touren ist Oligarch Tour, TÜRSAB-Dokument Nr. 14998.',
      },
      {
        q: 'In welchen Sprachen führt er?',
        a: 'Ergin führt persönlich auf Englisch, Deutsch, Chinesisch und Türkisch. Touren werden auch auf Russisch und Französisch angeboten, geleitet von Guides, die er persönlich auswählt, und diese Website gibt es in allen sechs Sprachen.',
      },
      {
        q: 'Wo beginnen die Touren?',
        a: 'Die Altstadt-Touren treffen sich vor dem Four Seasons Hotel, Tevkifhane Sk. Nr. 1, Sultanahmet. Bei eigenen Routen ist Hotelabholung für €25 pro Gruppe möglich.',
      },
      {
        q: 'Wie buche ich?',
        a: 'Wählen Sie eine Tour oder stellen Sie hier Ihre eigene Route zusammen, und bestätigen Sie mit einer Anzahlung von 25%. Ergin bestätigt persönlich per WhatsApp. Der Guide, den Sie buchen, ist der Guide, der Sie trifft.',
      },
    ],
    zh: [
      {
        q: '伊斯坦布尔私人导游多少钱？',
        a: '在 BYZIST，固定私人行程按组收费，最多 8 人，价格从 €50 到 €235：地下水宫和苏丹艾哈迈德与竞技场 €50，圣索菲亚 €75，巴扎 €80，托普卡帕宫 €135，半日 €150，全日 €235。自己拼路线是 3 小时 €180 或 6 小时 €235。博斯普鲁斯私人游艇每组 €500，含饮品的豪华游艇 €700。门票按人另算。',
      },
      {
        q: 'Ergin Karakoyun 是持证导游吗？',
        a: '是的。Ergin Karakoyun 是持证专业导游，也是土耳其导游协会创始代表。行程由 Oligarch Tour 运营，TÜRSAB 文件号 14998。',
      },
      {
        q: '他提供哪些语言的讲解？',
        a: 'Ergin 本人提供英语、德语、中文和土耳其语讲解。行程也提供俄语和法语，由他亲自挑选的导游带领，本网站以全部六种语言发布。',
      },
      {
        q: '行程从哪里开始？',
        a: '老城行程在苏丹艾哈迈德四季酒店门前集合（Tevkifhane Sk. No:1）。自订路线可加选酒店接送，每组 €25。',
      },
      {
        q: '如何预订？',
        a: '在本网站选择行程或自订路线，并以 25% 定金确认。Ergin 会亲自通过 WhatsApp 确认：您预订的导游就是与您见面的导游。',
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
        a: 'Ergin bizzat İngilizce, Almanca, Çince ve Türkçe rehberlik yapar. Turlar Rusça ve Fransızca da sunulur; onları bizzat seçtiği rehberler yapar ve bu site altı dilde yayınlanır.',
      },
      {
        q: 'Turlar nereden başlıyor?',
        a: 'Eski Şehir turları Sultanahmet’te Four Seasons Hotel önünde, Tevkifhane Sk. No:1’de buluşur. Kendi rotanızı kurduğunuzda otelden alma, grup başına €25 ile mümkündür.',
      },
      {
        q: 'Nasıl rezervasyon yaparım?',
        a: 'Bu siteden bir tur seçin veya kendi rotanızı kurun ve %25 kapora ile onaylayın. Ergin, WhatsApp’tan bizzat teyit eder, rezerve ettiğiniz rehber, sizinle buluşan rehberdir.',
      },
    ],
    ru: [
     {
      "a": "В BYZIST готовые частные туры стоят от €50 до €235 за группу до 8 гостей. Цистерна Базилика и тур по Султанахмету и Ипподрому: €50. Айя-София: €75. Базары: €80. Дворец Топкапы: €135. Полдня: €150, весь день: €235. Собственный маршрут стоит €180 за 3 часа или €235 за 6 часов работы гида. Частная яхта на Босфоре: €500 за группу или €700 за яхту класса люкс с напитками. Входные билеты оплачиваются с человека и отдельно.",
      "q": "Сколько стоит частный гид в Стамбуле?"
     },
     {
      "a": "Да. Эргин Каракоюн: лицензированный профессиональный гид и делегат-основатель Палаты гидов Турции. Туры организует Oligarch Tour, документ TÜRSAB № 14998.",
      "q": "Эргин Каракоюн: лицензированный гид?"
     },
     {
      "a": "Он лично проводит экскурсии на английском, немецком, китайском и турецком языках. Туры также предлагаются на русском и французском, их ведут гиды, которых он выбирает лично, а этот сайт опубликован на всех шести языках.",
      "q": "На каких языках он проводит экскурсии?"
     },
     {
      "a": "Туры по Старому городу начинаются перед отелем Four Seasons, ул. Tevkifhane Sk. No:1, Султанахмет. Если вы собираете маршрут сами, за €25 за группу гид встретит вас в отеле.",
      "q": "Откуда начинаются туры?"
     },
     {
      "a": "Выберите тур или соберите собственный маршрут на этом сайте и подтвердите бронирование депозитом 25%. Эргин подтвердит его лично в WhatsApp, а встретит вас именно тот гид, которого вы забронировали.",
      "q": "Как забронировать?"
     }
    ],
    "fr": [
     {
      "a": "Avec BYZIST, les visites privées toutes prêtes vont de €50 à €235 par groupe de 8 invités maximum : la Citerne Basilique et les visites Sultanahmet et Hippodrome sont à €50, Sainte-Sophie à €75, les bazars à €80, le palais de Topkapi à €135, une demi-journée à €150 et une journée complète à €235. Construire votre propre itinéraire coûte €180 pour 3 heures ou €235 pour 6 heures de guidage. Le yacht privé sur le Bosphore est à €500 par groupe, ou €700 pour le yacht de luxe avec boissons incluses. Les billets d'entrée sont par personne et séparés.",
      "q": "Combien coûte un guide privé à Istanbul ?"
     },
     {
      "a": "Oui. Ergin Karakoyun est un guide touristique professionnel agréé et un délégué fondateur de la Chambre des guides de Turquie. Les visites sont opérées par Oligarch Tour, document TÜRSAB n° 14998.",
      "q": "Ergin Karakoyun est-il un guide agréé ?"
     },
     {
      "a": "Ergin guide personnellement en anglais, allemand, chinois et turc. Les visites sont aussi proposées en russe et en français, menées par des guides qu'il choisit personnellement, et ce site est publié dans les six langues.",
      "q": "Dans quelles langues guide-t-il ?"
     },
     {
      "a": "Les visites de la vieille ville se retrouvent devant l'hôtel Four Seasons, Tevkifhane Sk. No:1, Sultanahmet. Sur les itinéraires que vous construisez vous-même, la prise en charge à l'hôtel est disponible pour €25 par groupe.",
      "q": "Où commencent les visites ?"
     },
     {
      "a": "Choisissez une visite ou construisez votre propre itinéraire sur ce site et confirmez avec un acompte de 25 %. Ergin confirme personnellement sur WhatsApp. Le guide que vous réservez est le guide qui vous accueille.",
      "q": "Comment réserver ?"
     }
    ]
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
    zh: '伊斯坦布尔私人导游值得吗？诚实的账 | BYZIST',
    tr: 'İstanbul’da Özel Tur Rehberi Değer mi? Dürüst Hesap | BYZIST',
    ru: "Стоит ли брать частного гида в Стамбуле? Честная математика | BYZIST",
    "fr": "Un guide privé à Istanbul vaut-il le coup ? Les chiffres honnêtes | BYZIST"
  },
  seoDesc: {
    en: 'An honest answer from a licensed Istanbul guide: when a private guide is worth it (per-group pricing from €50, €75 split 8 ways is €9.38 per person) and when it is not (solo budget trips, ticket-only visits), with real BYZIST prices.',
    de: 'Die ehrliche Antwort eines lizenzierten Istanbul-Guides: Wann sich ein privater Guide lohnt (Gruppenpreise ab €50, €75 durch 8 sind €9,38 pro Person) und wann nicht (allein unterwegs mit kleinem Budget, reine Ticket-Besuche), mit den echten BYZIST-Preisen.',
    zh: '一位伊斯坦布尔持证导游的诚实回答：私人导游什么时候值得（每组 €50 起，€75 八人分摊每人 €9.38），什么时候不值得（独自穷游、只买票参观），附 BYZIST 真实价格。',
    tr: 'Lisanslı bir İstanbul rehberinden dürüst cevap: özel rehber ne zaman değer (grup fiyatı €50’den başlar, €75, 8’e bölününce kişi başı €9,38) ve ne zaman değmez (tek başına bütçe gezisi, sadece biletli ziyaret), gerçek BYZIST fiyatlarıyla.',
    ru: "Честный ответ лицензированного стамбульского гида: когда частный гид стоит своих денег (цены за группу от €50; €75, разделённые на 8 человек, дают €9,38 с человека), а когда нет (поездка в одиночку с ограниченным бюджетом, визит только ради билетов). С настоящими ценами BYZIST.",
    "fr": "Une réponse honnête d'un guide agréé d'Istanbul : quand un guide privé vaut le coup (tarifs par groupe à partir de €50, €75 divisés en 8 font €9,38 par personne) et quand il ne le vaut pas (voyages seuls au budget serré, visites avec billet seul), avec les vrais prix BYZIST."
  },
  h1: {
    en: 'Is a Private Tour Guide in Istanbul Worth It?',
    de: 'Lohnt sich ein privater Tourguide in Istanbul?',
    zh: '伊斯坦布尔私人导游值得吗？',
    tr: 'İstanbul’da Özel Tur Rehberi Tutmak Değer mi?',
    ru: "Стоит ли брать частного гида в Стамбуле?",
    "fr": "Un guide privé à Istanbul vaut-il le coup ?"
  },
  crumbLabel: {
    en: 'Is a Private Guide Worth It?',
    de: 'Lohnt sich ein privater Guide?',
    zh: '私人导游值得吗',
    tr: 'Özel Rehber Değer mi?',
    ru: "Стоит ли брать частного гида?",
    "fr": "Un guide privé vaut-il le coup ?"
  },
  intro: {
    en: 'Short answer: for two or more people who want the Old City explained, yes, a private guide’s fee is flat per group, not per person, so it’s often cheaper per head than people expect. For a solo traveller on a tight budget who mainly wants to get inside and look around, honestly, no, buy the ticket, take the audio guide, and save the money. The long answer, with real numbers from a working guide’s own price list, is below.',
    de: 'Die kurze Antwort: Zu zweit oder in der Gruppe, wenn Sie sich die Altstadt erklären lassen möchten, ja. Die Gebühr eines privaten Guides gilt pauschal pro Gruppe, nicht pro Person, und ist pro Kopf oft günstiger als erwartet. Allein unterwegs mit kleinem Budget, wenn Sie vor allem hineinkommen und sich umsehen möchten? Ehrlich gesagt: nein. Kaufen Sie das Ticket, nehmen Sie den Audioguide und sparen Sie das Geld. Die lange Antwort mit echten Zahlen aus der Preisliste eines Guides, der damit arbeitet, steht unten.',
    zh: '简单说：两个人以上，又想听讲解，就值得。私人导游按组收费，不按人头算，平摊下来往往比想的便宜。如果您一个人出行，预算紧，主要就是进去看看，那就不值得。买张票，租个语音导览，钱省下来。下面把账算清楚，数字都来自一位在职导游自己的价目表。',
    tr: 'Kısa cevap: Eski Şehir’i anlatımla gezmek isteyen iki veya daha fazla kişi için evet, özel rehber ücreti kişi başı değil, grup başına sabittir; kişi başı maliyeti çoğu kişinin beklediğinden düşüktür. Bütçesi kısıtlı, tek başına gezen ve asıl amacı içeri girip bakmak olan biri içinse dürüstçe söyleyelim: hayır, bileti alın, sesli rehberi kiralayın, paranız cebinizde kalsın. Çalışan bir rehberin kendi fiyat listesinden gerçek rakamlarla uzun cevap aşağıda.',
    ru: "Короткий ответ такой. Если вас двое или больше и вы хотите, чтобы Старый город вам объяснили, то да: услуги гида стоят фиксированную сумму за группу, а не с человека, поэтому в пересчёте на человека выходит дешевле, чем многие ожидают. Если вы путешествуете один, бюджет ограничен, а вам в основном нужно попасть внутрь и осмотреться, то, честно говоря, нет: купите билет, возьмите аудиогид и сэкономьте. Длинный ответ с настоящими цифрами из прайса работающего гида: ниже.",
    "fr": "Réponse courte : pour deux personnes ou plus qui veulent que la vieille ville leur soit expliquée, oui ; les frais d'un guide privé sont forfaitaires par groupe, pas par personne, si bien qu'ils sont souvent moins chers par tête qu'on ne l'attend. Pour un voyageur seul au budget serré qui veut surtout entrer et regarder autour, honnêtement, non : achetez le billet, prenez l'audioguide, et gardez l'argent. La réponse longue, avec les vrais chiffres de la liste de prix d'un guide en activité, est ci-dessous."
  },
  sections: {
    en: [
      {
        heading: 'The maths: per group beats per person sooner than you think',
        paras: [
          'A group tour charges every head, every time. A private guide charges once for the group, with BYZIST, one flat fee covers up to 8 guests. That single difference flips the comparison as soon as you’re not alone:',
        ],
      },
      {
        heading: 'What the money actually buys',
        paras: ['The fee is not for company; it buys four concrete things:'],
        bullets: [
          'A licensed specialist: Ergin Karakoyun has guided in Sultanahmet for 32 years and is a founding delegate of the Chamber of Turkey Guides, you get the building explained by someone who knows which mosaic, relic and courtyard actually matters.',
          'Your own pace and start time: no flag to follow, no waiting for thirty strangers, and on tours like Hagia Sophia you can stay inside after the guided part until closing time.',
          'Ticket handling: skip-the-line tickets can be added when you book, so the queue is not your problem.',
          'A direct line: you book with the guide himself and confirm on WhatsApp, questions before and after go to the person who walked with you.',
        ],
      },
      {
        heading: 'When a private guide is NOT worth it',
        paras: ['Honesty is the point of this page, so here is the other side:'],
        bullets: [
          'You are travelling solo on a budget. The whole group fee lands on one person, Hagia Sophia is €75 alone, against €9.38 each in a full group of 8. A ticket and an audio guide serve you better.',
          'You mainly want entry and photos. If the history is not why you came, a guide’s explanation is a cost, not a benefit.',
          'You enjoy big-group tours. Some travellers like the social side and the fixed routine, a private tour is deliberately the opposite.',
          'You have one hour and one building. For a single quick look, the audio guide at the door is the rational choice.',
        ],
      },
      {
        heading: 'Private guide, group tour or audio guide?',
        paras: [
          'Group tours charge per person and run on the operator’s schedule with a set route; the guide may be excellent, but the pace belongs to the slowest stranger. Audio guides are the cheapest option and fine for facts at your own speed, but they cannot answer a question, skip a queue decision, or tell you which of the forty mosaics is the one to stand in front of. A private guide is the only option where the price, the pace and the route all bend around your group, which is exactly why the per-group maths above matters more than the headline fee.',
        ],
      },
      {
        heading: 'The verdict',
        paras: [
          'Worth it: groups of 2–8, first-time visitors, anyone with limited days who wants Hagia Sophia, Topkapi and the Old City to actually make sense. Not worth it: solo budget travellers, repeat visitors heading for one specific place, and anyone who would rather wander unguided. If you are in the first group, the tours and prices are published on every page of this site, from €50 per group, and the guide you book is the guide who meets you.',
        ],
      },
    ],
    de: [
      {
        heading: 'Die Rechnung: Pro Gruppe schlägt pro Person, früher als gedacht',
        paras: [
          'Eine Gruppentour rechnet jeden Kopf ab, jedes Mal. Ein privater Guide rechnet einmal für die ganze Gruppe, bei BYZIST deckt ein Pauschalpreis bis zu 8 Gäste. Allein das dreht den Vergleich, sobald Sie nicht allein unterwegs sind:',
        ],
      },
      {
        heading: 'Was das Geld wirklich kauft',
        paras: ['Die Gebühr zahlt nicht für Gesellschaft. Sie kauft vier konkrete Dinge:'],
        bullets: [
          'Einen lizenzierten Spezialisten: Ergin Karakoyun führt seit 32 Jahren durch Sultanahmet und ist Gründungsdelegierter der türkischen Guide-Kammer. Das Gebäude erklärt Ihnen jemand, der weiß, welches Mosaik, welche Reliquie und welcher Hof wirklich zählt.',
          'Ihr eigenes Tempo und Ihre Startzeit: kein Fähnchen, kein Warten auf dreißig Fremde. Und bei Touren wie der Hagia Sophia bleiben Sie nach dem geführten Teil einfach drinnen, bis geschlossen wird.',
          'Tickets ohne Stress: Die Tickets ohne Anstehen buchen Sie bei der Buchung dazu, die Warteschlange ist dann nicht Ihr Problem.',
          'Direkter Draht: Sie buchen beim Guide selbst und bestätigen per WhatsApp. Fragen vorher und nachher gehen an die Person, die mit Ihnen unterwegs war.',
        ],
      },
      {
        heading: 'Wann sich ein privater Guide NICHT lohnt',
        paras: ['Diese Seite soll ehrlich sein, also hier die andere Seite:'],
        bullets: [
          'Sie reisen allein mit kleinem Budget. Die ganze Gruppengebühr bleibt an einer Person hängen: Die Hagia Sophia kostet allein €75, gegenüber €9,38 pro Person in einer vollen Achtergruppe. Mit Ticket und Audioguide sind Sie besser dran.',
          'Sie wollen vor allem Eintritt und Fotos. Wenn die Geschichte nicht der Grund Ihres Kommens ist, ist die Erklärung eines Guides ein Kostenfaktor, kein Gewinn.',
          'Sie mögen große Gruppentouren. Manche Reisende schätzen die Geselligkeit und den festen Ablauf, eine private Tour ist bewusst das Gegenteil.',
          'Sie haben eine Stunde und ein Gebäude. Für einen einzigen kurzen Blick ist der Audioguide an der Tür die vernünftige Wahl.',
        ],
      },
      {
        heading: 'Privater Guide, Gruppentour oder Audioguide?',
        paras: [
          'Gruppentouren kosten pro Person und laufen auf fester Route nach dem Zeitplan des Veranstalters. Der Guide mag sehr gut sein, aber das Tempo bestimmt der langsamste Fremde. Audioguides sind die günstigste Option und für Fakten im eigenen Tempo in Ordnung. Aber sie beantworten keine Frage, entscheiden nicht an der Warteschlange und sagen Ihnen nicht, vor welchem der vierzig Mosaike Sie stehen bleiben sollten. Ein privater Guide ist die einzige Option, bei der sich Preis, Tempo und Route nach Ihrer Gruppe richten. Genau deshalb zählt die Gruppenrechnung oben mehr als die Gebühr in der Schlagzeile.',
        ],
      },
      {
        heading: 'Das Fazit',
        paras: [
          'Es lohnt sich für Gruppen von 2–8, für Erstbesucher und für alle mit wenigen Tagen, die möchten, dass Hagia Sophia, Topkapi und die Altstadt wirklich einen Sinn ergeben. Es lohnt sich nicht für Alleinreisende mit kleinem Budget, für Wiederholungsbesucher mit einem einzigen Ziel und für alle, die lieber auf eigene Faust losziehen. Gehören Sie zur ersten Gruppe: Touren und Preise stehen auf jeder Seite dieser Website, ab €50 pro Gruppe. Und der Guide, den Sie buchen, ist der Guide, der Sie trifft.',
        ],
      },
    ],
    zh: [
      {
        heading: '算一笔账：按组收费，平摊下来更早划算',
        paras: [
          '跟团游按人收费，有几个人收几份。私人导游按组收费，只收一次。在 BYZIST，一个价格最多覆盖 8 位客人。只要不是一个人，这个差别就足够改变结果：',
        ],
      },
      {
        heading: '这笔钱到底买到了什么',
        paras: ['这笔钱具体买到四样东西：'],
        bullets: [
          '一位持证专家。Ergin Karakoyun 在苏丹艾哈迈德区带团 32 年，是土耳其导游协会创始代表。给您讲解的，是真知道哪幅镶嵌画、哪件圣物、哪座庭院最值得看的人。',
          '自己的节奏和出发时间。不用跟着小旗走，也不用等三十个陌生人。像圣索菲亚这样的行程，讲解结束后您还能留在馆内，直到闭馆。',
          '门票代办。预订时可以加购免排队门票，排队的事不用您操心。',
          '直接联系导游。您直接向导游本人预订，在 WhatsApp 上确认。行前行后有问题，都问带您走完全程的人。',
        ],
      },
      {
        heading: '私人导游什么时候不值得',
        paras: ['这一页讲实话，所以另一面也得说：'],
        bullets: [
          '您一个人出行，预算又紧。组费全由一个人出：圣索菲亚一个人是 €75，8 人满团每人只要 €9.38。这种情况，门票加语音导览更合适。',
          '您主要想买票和拍照。对历史没兴趣的话，导游讲解对您就是成本，不是收获。',
          '您喜欢大团游。有人就喜欢热闹和固定流程，私人游正好相反。',
          '您只有一个小时，只看一座建筑。只想快速看一眼，门口的语音导览更划算。',
        ],
      },
      {
        heading: '私人导游、跟团游还是语音导览？',
        paras: [
          '跟团游按人收费，按运营商的时间表走固定路线。导游可能很好，但节奏要迁就团里最慢的人。语音导览最便宜，能按自己的节奏听讲解，但它不能回答问题，不能帮您判断要不要排队，也不能告诉您四十幅镶嵌画前该站在哪一幅前面。只有私人导游能让价格、节奏和路线都围着您的团转。这就是为什么上面那笔按组算的账，比标价更重要。',
        ],
      },
      {
        heading: '结论',
        paras: [
          '值得的情况：2 到 8 人的团，第一次来，天数不多，又想真正看懂圣索菲亚、托普卡帕宫和老城。不值得的情况：一个人穷游，只冲着一个地点来的回头客，或者更喜欢没人带、自己闲逛。如果您属于前一种，本网站每一页都写明了行程和价格，每组 €50 起。您订的导游，就是到时和您见面的导游。',
        ],
      },
    ],
    tr: [
      {
        heading: 'Hesap: grup başına fiyat, kişi başından ucuza gelir',
        paras: [
          'Grup turu kişi başına ücret alır, her seferinde. Özel rehberde ücret grup için bir kez ödenir; BYZIST’te tek sabit ücret en fazla 8 kişiyi kapsar. Tek başınıza değilseniz hesap tersine döner:',
        ],
      },
      {
        heading: 'Para aslında neyi satın alıyor',
        paras: ['Ödediğiniz ücret dört şeyi karşılar:'],
        bullets: [
          'Lisanslı bir uzman: Ergin Karakoyun, Sultanahmet’te 32 yıldır rehberlik yapıyor ve Türkiye Rehberler Odası kurucu delegesidir, yapıyı, hangi mozaiğin, hangi kutsal emanetin ve hangi avlunun önemli olduğunu bilen biri anlatır.',
          'Kendi temponuz ve başlangıç saatiniz: bayrak takip etmek yok, otuz yabancıyı beklemek yok; Ayasofya gibi turlarda rehberli bölümden sonra kapanışa kadar içeride kalabilirsiniz.',
          'Bilet işleri: rezervasyonda hızlı giriş biletleri eklenebilir, kuyruk sizin sorununuz olmaz.',
          'Doğrudan hat: rehberin kendisinden rezerve eder, WhatsApp’tan teyit edersiniz, öncesi ve sonrası sorular, sizinle gezecek kişiye gider.',
        ],
      },
      {
        heading: 'Özel rehber ne zaman DEĞMEZ',
        paras: ['Bu sayfanın amacı dürüstlük; işte diğer taraf:'],
        bullets: [
          'Tek başına ve kısıtlı bütçeyle geziyorsanız. Tüm grup ücreti tek kişiye kalır, Ayasofya tek başına €75, dolu 8 kişilik grupta kişi başı €9,38’e karşı. Bilet alıp sesli rehber kiralamak sizin için daha hesaplı olur.',
          'Asıl amacınız giriş ve fotoğrafsa. Tarih, geliş nedeniniz değilse, rehberin anlatımı size yük olur.',
          'Büyük grup turlarını seviyorsanız. Bazı gezginler sosyalliği ve sabit düzeni sever, özel tur tam tersini sunar.',
          'Bir saatiniz ve tek bir yapınız varsa. Tek bir hızlı bakış için kapıdaki sesli rehber akılcı seçimdir.',
        ],
      },
      {
        heading: 'Özel rehber, grup turu, sesli rehber?',
        paras: [
          'Grup turları kişi başı ücret alır, işletmenin programıyla sabit rotada ilerler; rehber mükemmel olabilir ama tempo en yavaş yürüyene göre ayarlanır. Sesli rehber en ucuz seçenektir ve kendi hızınızda bilgi için iyidir, ama soru cevaplayamaz, kuyruk kararı veremez ve kırk mozaikten hangisinin önünde duracağınızı söyleyemez. Özel rehberde fiyat, tempo ve rota grubunuza göre şekillenir. Grup hesabının manşetteki ücretten daha önemli olmasının nedeni de budur.',
        ],
      },
      {
        heading: 'Sonuç',
        paras: [
          'Değer: 2–8 kişilik gruplar, ilk kez gelenler, günleri kısıtlı olup Ayasofya, Topkapı ve Eski Şehir’i gerçekten anlamak isteyenler. Değmez: tek başına bütçe gezginleri, tek bir yere yönelen tekrar ziyaretçileri ve rehbersiz dolaşmayı sevenler. İlk gruptansanız: turlar ve fiyatlar bu sitenin her sayfasında yayınlanır, grup başına €50’den başlar, ve rezerve ettiğiniz rehber, sizinle buluşan rehberdir.',
        ],
      },
    ],
    ru: [
     {
      "heading": "Арифметика: цена за группу выигрывает у цены с человека раньше, чем кажется",
      "paras": [
       "В групповом туре платят с каждого человека и каждый раз. Частный гид берёт плату один раз за всю группу: в BYZIST одна фиксированная цена покрывает до 8 гостей. Одно это различие меняет всё сравнение, как только вы не одни:"
      ]
     },
     {
      "bullets": [
       "Лицензированный специалист. Эргин Каракоюн работает гидом в Султанахмете уже 32 года и является делегатом-основателем Палаты гидов Турции. Здание вам будет объяснять человек, который знает, какая мозаика, реликвия и какой двор действительно важны.",
       "Ваш темп и ваше время начала. Никакого флажка, за которым нужно поспевать, и не нужно ждать тридцать незнакомых людей. А на таких турах, как Айя-София, после экскурсии можно остаться внутри до самого закрытия.",
       "Билеты без хлопот. Билеты без очереди можно добавить при бронировании, и очередь перестаёт быть вашей проблемой.",
       "Прямая связь. Вы бронируете у самого гида и подтверждаете всё в WhatsApp, а вопросы до и после тура задаёте человеку, который гулял с вами."
      ],
      "heading": "Что вы на самом деле покупаете за эти деньги",
      "paras": [
       "Вы платите не за компанию. За эти деньги вы покупаете четыре конкретные вещи:"
      ]
     },
     {
      "bullets": [
       "Вы путешествуете один и с ограниченным бюджетом. Вся стоимость группы ложится на одного человека: Айя-София обойдётся в €75, тогда как в полной группе из 8 человек это €9,38 с каждого. Билет и аудиогид подойдут вам лучше.",
       "Вам в основном нужны вход и фотографии. Если история не то, ради чего вы приехали, рассказ гида для вас расход, а не выгода.",
       "Вам нравятся большие групповые туры. Некоторым путешественникам по душе общение и жёсткий распорядок, а частный тур устроен ровно наоборот.",
       "У вас один час и одно здание. Для одного быстрого осмотра аудиогид у входа: разумный выбор."
      ],
      "heading": "Когда частный гид своих денег не стоит",
      "paras": [
       "Честность: смысл этой страницы, поэтому вот обратная сторона:"
      ]
     },
     {
      "heading": "Частный гид, групповой тур или аудиогид?",
      "paras": [
       "В групповых турах платят с человека, а сам тур идёт по расписанию оператора и заданному маршруту. Гид может быть отличным, но темп задаёт самый медленный незнакомец в группе. Аудиогид: самый дешёвый вариант, с ним удобно слушать факты в своём темпе, но он не ответит на вопрос, не решит вопрос с очередью и не скажет, перед какой из сорока мозаик стоит остановиться. Частный гид: единственный вариант, где цена, темп и маршрут подстраиваются под вашу группу. Именно поэтому арифметика цены за группу важнее, чем цифра в заголовке."
      ]
     },
     {
      "heading": "Вердикт",
      "paras": [
       "Стоит: группам от 2 до 8 человек, тем, кто приехал впервые, и всем, у кого мало дней и кто хочет по-настоящему понять Айя-Софию, Топкапы и Старый город. Не стоит: тем, кто путешествует один с ограниченным бюджетом, повторным гостям, которые идут в одно конкретное место, и тем, кто предпочитает бродить без гида. Если вы из первой категории, смотрите туры: цены опубликованы на каждой странице сайта, от €50 за группу, а встретит вас именно тот гид, которого вы забронировали."
      ]
     }
    ],
    "fr": [
     {
      "heading": "Les chiffres : le tarif par groupe l'emporte sur le tarif par personne plus vite qu'on ne le pense",
      "paras": [
       "Une visite de groupe facture chaque tête, à chaque fois. Un guide privé facture une fois pour le groupe ; avec BYZIST, un prix forfaitaire couvre jusqu'à 8 invités. Cette seule différence renverse la comparaison dès que vous n'êtes pas seul :"
      ]
     },
     {
      "heading": "Ce que l'argent achète réellement",
      "paras": [
       "Les frais ne paient pas une compagnie ; ils achètent quatre choses concrètes :"
      ],
      "bullets": [
       "Un spécialiste agréé : Ergin Karakoyun guide à Sultanahmet depuis 32 ans et il est délégué fondateur de la Chambre des guides de Turquie ; le bâtiment vous est expliqué par quelqu'un qui sait quelle mosaïque, quelle relique et quelle cour comptent vraiment.",
       "Votre rythme et votre heure de départ : aucun drapeau à suivre, aucune attente de trente inconnus, et lors de visites comme Sainte-Sophie, vous pouvez rester à l'intérieur après la partie guidée jusqu'à la fermeture.",
       "La gestion des billets : les billets coupe-file peuvent être ajoutés à la réservation, la file d'attente n'est donc pas votre problème.",
       "Un contact direct : vous réservez auprès du guide lui-même et confirmez sur WhatsApp ; vos questions, avant comme après, vont à la personne qui a marché avec vous."
      ]
     },
     {
      "heading": "Quand un guide privé ne vaut PAS le coup",
      "paras": [
       "L'honnêteté est le propos de cette page, alors voici l'autre côté :"
      ],
      "bullets": [
       "Vous voyagez seul avec un budget serré. Tout le tarif de groupe repose sur une seule personne : Sainte-Sophie coûte 75 € seul, contre 9,38 € par personne dans un groupe complet de 8. Un billet et un audioguide vous rendront davantage service.",
       "Vous voulez surtout entrer et prendre des photos. Si l'histoire n'est pas la raison de votre venue, les explications d'un guide sont un coût, pas un bénéfice.",
       "Vous aimez les visites en grand groupe. Certains voyageurs apprécient le côté social et la routine fixe ; une visite privée est délibérément l'inverse.",
       "Vous avez une heure et un seul bâtiment. Pour un coup d'œil rapide, l'audioguide à l'entrée est le choix rationnel."
      ]
     },
     {
      "heading": "Guide privé, visite de groupe ou audioguide ?",
      "paras": [
       "Les visites de groupe facturent par personne et suivent l'emploi du temps de l'opérateur avec un itinéraire fixe ; le guide peut être excellent, mais le rythme appartient à l'inconnu le plus lent. Les audioguides sont l'option la moins chère et très bien pour des faits à votre propre vitesse, mais ils ne peuvent pas répondre à une question, décider d'éviter une file, ni vous dire devant laquelle des quarante mosaïques il faut se tenir. Un guide privé est la seule option où le prix, le rythme et l'itinéraire se plient tous autour de votre groupe, et c'est exactement pourquoi les chiffres par groupe ci-dessus comptent plus que les frais affichés."
      ]
     },
     {
      "heading": "Le verdict",
      "paras": [
       "Ça vaut le coup : les groupes de 2 à 8, les visiteurs qui viennent pour la première fois, quiconque a peu de jours et veut que Sainte-Sophie, Topkapi et la vieille ville prennent vraiment sens. Ça ne vaut pas le coup : les voyageurs seuls au budget serré, les visiteurs qui reviennent pour un lieu précis, et quiconque préfère flâner sans guide. Si vous êtes dans le premier groupe, les visites et les prix sont publiés sur chaque page de ce site, à partir de €50 par groupe, et le guide que vous réservez est le guide qui vous accueille."
      ]
     }
    ]
  },
  faq: {
    en: [
      {
        q: 'How much does a private guide cost in Istanbul?',
        a: 'With BYZIST, set private tours cost €50 to €235 per group of up to 8 guests, from the Basilica Cistern at €50 to a full day at €235. Building your own itinerary costs €180 for 3 hours or €235 for 6 hours. Entrance tickets are per person and separate.',
      },
      {
        q: 'Is the guide fee per person or per group?',
        a: 'Per group. One flat fee covers your whole private group of up to 8 guests, the per-person part of a day out is the entrance tickets, not the guiding.',
      },
      {
        q: 'Do I still pay for entrance tickets?',
        a: 'Yes, guiding and entry are separate in Istanbul. Hagia Sophia tickets are €25 per person (€27.50 with skip-the-line), Topkapi Palace ₺2,750 per person (skip-the-line premium €2.50 per ticket) and the Basilica Cistern €40 per person (€42.50 with skip-the-line). Skip-the-line tickets can be added when you book.',
      },
      {
        q: 'Are tips included?',
        a: 'No, gratuities are not included in any tour price on this site. Tipping your guide is at your own discretion.',
      },
      {
        q: 'How many people can come on a private tour?',
        a: 'Private tours are priced for groups of up to 8 guests at one flat fee, the per-person cost simply falls as the group grows.',
      },
    ],
    de: [
      {
        q: 'Was kostet ein privater Guide in Istanbul?',
        a: 'Bei BYZIST kosten die festen privaten Touren €50 bis €235 pro Gruppe von bis zu 8 Gästen, von der Basilika-Zisterne für €50 bis zum ganzen Tag für €235. Eine eigene Route kostet €180 für 3 Stunden oder €235 für 6 Stunden. Die Eintrittstickets sind pro Person und kommen hinzu.',
      },
      {
        q: 'Ist die Guide-Gebühr pro Person oder pro Gruppe?',
        a: 'Pro Gruppe. Ein Pauschalpreis deckt Ihre ganze private Gruppe von bis zu 8 Gästen. Pro Person zahlen Sie nur die Eintrittstickets, nicht die Führung.',
      },
      {
        q: 'Zahle ich die Eintrittstickets trotzdem?',
        a: 'Ja, Führung und Eintritt sind in Istanbul getrennt. Hagia-Sophia-Tickets kosten €25 pro Person (€27,50 ohne Anstehen), der Topkapi-Palast ₺2.750 pro Person (Aufschlag für ohne Anstehen €2,50 pro Ticket) und die Basilika-Zisterne €40 pro Person (€42,50 ohne Anstehen). Die Tickets ohne Anstehen können Sie bei der Buchung dazubuchen.',
      },
      {
        q: 'Ist Trinkgeld enthalten?',
        a: 'Nein, Trinkgelder sind in keinem Tourpreis auf dieser Website enthalten. Ob und wie viel Sie Ihrem Guide geben, liegt bei Ihnen.',
      },
      {
        q: 'Wie viele Personen können an einer privaten Tour teilnehmen?',
        a: 'Private Touren sind für Gruppen von bis zu 8 Gästen mit einem Pauschalpreis kalkuliert. Je größer die Gruppe, desto weniger zahlt jeder Einzelne.',
      },
    ],
    zh: [
      {
        q: '伊斯坦布尔私人导游多少钱？',
        a: '在 BYZIST，固定私人行程每组（最多 8 人）€50 至 €235：从地下水宫 €50 到全日 €235。自订路线 3 小时 €180、6 小时 €235。门票按人另计。',
      },
      {
        q: '导游费按人还是按组？',
        a: '按组算。一个价格覆盖您的整个团，最多 8 人。一天里按人算的只有门票，不是导游费。',
      },
      {
        q: '门票还要另付吗？',
        a: '是的，在伊斯坦布尔，讲解与门票是分开的。圣索菲亚门票每人 €25（免排队 €27.50），托普卡帕宫每人 ₺2,750（免排队附加费每张票 €2.50），地下水宫每人 €40（免排队 €42.50）。预订时可加购免排队门票。',
      },
      {
        q: '价格含小费吗？',
        a: '不含：本网站所有行程价格均不含小费。是否给导游小费由您自行决定。',
      },
      {
        q: '私人游可以有多少人参加？',
        a: '私人行程按最多 8 人算一个价格。人越多，每人平摊越少。',
      },
    ],
    tr: [
      {
        q: 'İstanbul’da özel rehber ne kadar?',
        a: 'BYZIST’te sabit özel turlar, en fazla 8 kişilik grup için €50 ile €235 arasındadır, Yerebatan Sarnıcı €50’den tam gün €235’e. Kendi rotanızı kurmak 3 saat €180 veya 6 saat €235’tir. Giriş biletleri kişi başıdır ve ayrıdır.',
      },
      {
        q: 'Rehber ücreti kişi başı mı, grup başı mı?',
        a: 'Grup başı. Tek sabit ücret, en fazla 8 kişilik tüm özel grubunuzu kapsar, günün kişi başı tutan kısmı biletlerdir, rehberlik değil.',
      },
      {
        q: 'Giriş biletlerini yine de ödüyor muyum?',
        a: 'Evet, İstanbul’da rehberlik ve giriş ayrıdır. Ayasofya biletleri kişi başı €25 (hızlı girişle €27,50), Topkapı Sarayı kişi başı ₺2.750 (bilet başına €2,50 hızlı giriş farkı) ve Yerebatan Sarnıcı kişi başı €40’tır (hızlı girişle €42,50). Hızlı giriş biletleri rezervasyonda eklenebilir.',
      },
      {
        q: 'Bahşiş dahil mi?',
        a: 'Hayır, bu sitedeki hiçbir tur fiyatına bahşiş dahil değildir. Bahşiş verip vermemek size kalmış.',
      },
      {
        q: 'Özel tura kaç kişi katılabilir?',
        a: 'Özel turlar, en fazla 8 kişilik gruplar için tek sabit ücretle fiyatlandırılır, grup büyüdükçe kişi başı maliyet düşer.',
      },
    ],
    ru: [
     {
      "a": "В BYZIST готовые частные туры стоят от €50 до €235 за группу до 8 гостей: от Цистерны Базилики за €50 до полного дня за €235. Собственный маршрут стоит €180 за 3 часа или €235 за 6 часов. Входные билеты оплачиваются с человека и отдельно.",
      "q": "Сколько стоит частный гид в Стамбуле?"
     },
     {
      "a": "За группу. Одна фиксированная цена покрывает всю вашу частную группу до 8 гостей. С человека в этот день оплачиваются только входные билеты, а не работа гида.",
      "q": "Стоимость гида: с человека или за группу?"
     },
     {
      "a": "Да, в Стамбуле услуги гида и вход оплачиваются отдельно. Айя-София: €25 с человека (€27,50 с проходом без очереди). Дворец Топкапы: ₺2 750 с человека, надбавка за проход без очереди €2,50 за билет. Цистерна Базилика: €40 с человека (€42,50 с проходом без очереди). Билеты без очереди можно добавить при бронировании.",
      "q": "Нужно ли по-прежнему платить за входные билеты?"
     },
     {
      "a": "Нет, чаевые не входят ни в одну цену тура на этом сайте. Отблагодарить гида или нет, решать только вам.",
      "q": "Включены ли чаевые?"
     },
     {
      "a": "Частные туры рассчитаны на группы до 8 гостей за одну фиксированную цену. Чем больше группа, тем меньше выходит с человека.",
      "q": "Сколько человек может пойти на частный тур?"
     }
    ],
    "fr": [
     {
      "a": "Avec BYZIST, les visites privées toutes prêtes coûtent de €50 à €235 par groupe de 8 invités maximum, de la Citerne Basilique à €50 à une journée complète à €235. Construire votre propre itinéraire coûte €180 pour 3 heures ou €235 pour 6 heures. Les billets d'entrée sont par personne et séparés.",
      "q": "Combien coûte un guide privé à Istanbul ?"
     },
     {
      "a": "Par groupe. Un prix forfaitaire couvre tout votre groupe privé de 8 invités maximum ; la part par personne d'une journée est les billets d'entrée, pas le guidage.",
      "q": "Les frais de guide sont-ils par personne ou par groupe ?"
     },
     {
      "a": "Oui, le guidage et l'entrée sont séparés à Istanbul. Les billets pour Sainte-Sophie sont à €25 par personne (€27,50 avec coupe-file), le palais de Topkapi à ₺2 750 par personne (supplément coupe-file de €2,50 par billet) et la Citerne Basilique à €40 par personne (€42,50 avec coupe-file). Les billets coupe-file peuvent être ajoutés au moment de la réservation.",
      "q": "Dois-je encore payer les billets d'entrée ?"
     },
     {
      "a": "Non, les pourboires ne sont inclus dans aucun prix de visite sur ce site. Pourboire à votre guide est à votre propre discrétion.",
      "q": "Les pourboires sont-ils inclus ?"
     },
     {
      "a": "Les visites privées sont tarifées pour des groupes de 8 invités maximum à un prix forfaitaire ; le coût par personne baisse simplement à mesure que le groupe grandit.",
      "q": "Combien de personnes peuvent venir à une visite privée ?"
     }
    ]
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
        "fr": "Ergin guidant un groupe privé à l'intérieur de Sainte-Sophie"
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
        "fr": "Ergin avec un groupe privé sur le Bosphore"
      },
    },
  ],
  seoTitle: {
    en: 'Book Direct vs Viator & GetYourGuide: Honest Comparison | BYZIST',
    de: 'Direkt buchen oder über Viator & GetYourGuide? Ehrlicher Vergleich | BYZIST',
    zh: '直接预订还是通过 Viator 与 GetYourGuide？诚实对比 | BYZIST',
    tr: 'Doğrudan mı, Viator ve GetYourGuide Üzerinden mi? Dürüst Karşılaştırma | BYZIST',
    ru: 'Бронировать напрямую или через Viator и GetYourGuide? Честное сравнение | BYZIST',
    "fr": "Réservation directe ou Viator et GetYourGuide : comparaison honnête | BYZIST"
  },
  seoDesc: {
    en: 'The same private Istanbul tour, two ways to book: direct on BYZIST is one flat price per group (full day €235, no commission, 25% deposit, the guide himself on WhatsApp); platforms price per person and typically keep 25–30%. The maths, and when a platform is honestly better.',
    de: 'Dieselbe private Istanbul-Tour, zwei Buchungswege: Direkt bei BYZIST zahlen Sie einen Pauschalpreis pro Gruppe (ganzer Tag €235, keine Provision, 25% Anzahlung, der Guide selbst per WhatsApp). Plattformen rechnen pro Person und behalten typischerweise 25–30%. Hier die Rechnung, und die Fälle, in denen eine Plattform ehrlich besser ist.',
    zh: '同一趟伊斯坦布尔私人行程，两种预订方式：在 BYZIST 直接预订是每组一个固定价格（全日 €235，无佣金，25% 定金，导游本人通过 WhatsApp 回复）；平台按人计价，通常抽取 25–30%。这里有完整的账，以及平台什么时候确实更合适。',
    tr: 'Aynı özel İstanbul turunu iki yoldan alabilirsiniz: BYZIST’te doğrudan rezervasyon grup başına tek sabit fiyattır (tam gün €235, komisyon yok, %25 kapora, WhatsApp’ta rehberin kendisi); platformlar kişi başı ücret alır ve tipik olarak %25–30 keser. Hesap ortada; platformun ne zaman daha iyi olduğunu da dürüstçe yazdık.',
    ru: 'Один и тот же частный тур по Стамбулу, два способа бронирования. Напрямую на BYZIST: одна фиксированная цена за группу (весь день €235, без комиссии, депозит 25%, сам гид на связи в WhatsApp). Платформы берут цену с человека и обычно удерживают 25–30%. Покажем арифметику и честно скажем, когда платформа лучше.',
    "fr": "La même visite privée d'Istanbul, deux façons de réserver : en direct sur BYZIST, c'est un prix forfaitaire par groupe (journée complète €235, pas de commission, acompte de 25 %, le guide lui-même sur WhatsApp) ; les plateformes facturent par personne et gardent en général 25 à 30 %. Les chiffres, et quand une plateforme est honnêtement meilleure."
  },
  h1: {
    en: 'Book Direct or Through a Platform?',
    de: 'Direkt buchen oder über eine Plattform?',
    zh: '直接预订，还是通过平台？',
    tr: 'Doğrudan mı, Platform Üzerinden mi Rezerve Etmeli?',
    ru: 'Бронировать напрямую или через платформу?',
    "fr": "Réserver en direct ou via une plateforme ?"
  },
  crumbLabel: {
    en: 'Book Direct vs Platforms',
    de: 'Direkt oder Plattform',
    zh: '直接预订 vs 平台',
    tr: 'Doğrudan ve Platform',
    ru: 'Напрямую или через платформу',
    "fr": "Réservation directe ou plateformes"
  },
  intro: {
    en: 'Same guide, same tour, two very different receipts. Booking platforms like Viator and GetYourGuide are convenient, and they earn their cut, typically 25–30% of what you pay. Booking direct on this site removes that layer: one flat price per private group, a 25% deposit, and the guide himself answering your messages. This page shows the maths and, honestly, the cases where the platform is still the better choice.',
    de: 'Derselbe Guide, dieselbe Tour, zwei sehr unterschiedliche Rechnungen. Buchungsplattformen wie Viator und GetYourGuide sind bequem, und sie verdienen ihren Anteil: typischerweise 25–30% von dem, was Sie zahlen. Direkt auf dieser Website fällt diese Schicht weg: ein Pauschalpreis pro privater Gruppe, 25% Anzahlung und der Guide selbst, der Ihre Nachrichten beantwortet. Diese Seite zeigt die Rechnung und auch, ehrlich gesagt, die Fälle, in denen die Plattform trotzdem die bessere Wahl ist.',
    zh: '同一位导游，同一趟行程，账单却差很多。Viator、GetYourGuide 这类平台很方便，但要抽成，一般是您付款的 25% 到 30%。在本网站直接预订就省掉这一层：每组一个固定价格，付 25% 定金，回消息的是导游本人。本页把账算清楚，也会实话实说：什么情况下，平台反而更合适。',
    tr: 'Aynı rehber, aynı tur, iki çok farklı fatura. Viator ve GetYourGuide gibi rezervasyon platformları kullanışlıdır ve paylarını kazanırlar, tipik olarak ödediğinizin %25–30’u. Bu siteden doğrudan rezervasyon bu katmanı kaldırır: özel grup başına tek sabit fiyat, %25 kapora ve mesajlarınıza cevap veren rehberin kendisi. Bu sayfa hesabı gösterir; platformun hâlâ daha iyi seçim olduğu durumları da saklamadan yazar.',
    ru: 'Тот же гид и тот же тур, а чеки получаются очень разные. Платформы вроде Viator и GetYourGuide удобны, и свою долю они зарабатывают: обычно это 25–30% от того, что вы платите. При бронировании напрямую на этом сайте этого слоя нет: одна фиксированная цена за частную группу, депозит 25% и сам гид, который отвечает на ваши сообщения. На этой странице: арифметика и, честно, случаи, когда платформа всё же лучше.',
    "fr": "Même guide, même visite, deux reçus très différents. Les plateformes de réservation comme Viator et GetYourGuide sont pratiques, et elles gagnent leur part, en général 25 à 30 % de ce que vous payez. Réserver en direct sur ce site retire cette couche : un prix forfaitaire par groupe privé, un acompte de 25 %, et le guide lui-même répondant à vos messages. Cette page montre les chiffres et, honnêtement, les cas où la plateforme reste le meilleur choix."
  },
  sections: {
    en: [
      {
        heading: 'The two ways to buy the same tour',
        paras: [
          'Every BYZIST tour can be reached two ways. Direct: you book here, with the licensed operator behind the tours, Oligarch Tour, TÜRSAB A-Group licence No. 14998, and the price is the published per-group price, full stop. Through a platform: you book the guide’s listing inside a marketplace app, priced per person, with the platform keeping its commission and standing between you and the guide until the tour is confirmed.',
        ],
        bullets: [
          'Price basis: one flat fee per private group of up to 8, against per-person pricing that multiplies with every traveller.',
          'Commission: 0% direct, against the 25–30% platforms typically keep from what you pay.',
          'Contact before the tour: WhatsApp with Ergin Karakoyun himself, against platform messaging that opens after booking.',
          'Payment: a 25% deposit confirms a direct booking, platforms typically take full payment upfront.',
          'Start and route: agreed with the guide, flexible on the day, against fixed slots and a fixed listing description.',
        ],
      },
      {
        heading: 'The maths for a group of four',
        paras: [
          'Platforms do not show you their commission, it is inside the price. So this table works backwards: it takes the direct per-group fee and asks what a platform booking would have to charge in total for the guide to receive the same amount after a 25–30% cut. Per-person listings then divide that higher total by your group size:',
        ],
      },
      {
        heading: 'What direct booking changes beyond price',
        paras: ['The saving is only the first difference:'],
        bullets: [
          'You talk to the guide before you pay anything: meeting point, pace, a museum that matters to you, settled with the person who will walk with you.',
          'The 25% deposit is all that confirms the date; the balance is not locked into a platform months ahead.',
          'Changes are a conversation, not a support ticket: running late, swapping a stop, adding the bazaars, one WhatsApp message.',
          'Your money stays with the licensed local operator, Oligarch Tour, TÜRSAB licence No. 14998, instead of funding a marketplace’s cut.',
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
          'You need instant confirmation at 3 a.m., a marketplace never sleeps; a direct booking is confirmed by a person.',
          'You prefer paying inside an app you already trust, in your home currency, with a card you have already saved.',
          'You collect the platform’s loyalty points or have credit sitting in your account.',
          'You have not checked the operator yet: a platform listing bundles reviews, terms and payment into one familiar screen.',
        ],
      },
      {
        heading: 'The verdict',
        paras: [
          'One honest note before the verdict: the reviews that make you trust this guide live on those platforms, TripAdvisor 4.7/5 from 58 reviews, Airbnb 4.86 from 36. Read them there; then decide where to book.',
          'If you have already found the guide, read the reviews and know the date, booking direct is the same tour with the middleman’s 25–30% taken out, priced per group, confirmed with a 25% deposit, and arranged with the guide himself. If the platform’s protection and one-tap checkout matter more to you, book there: the tour at the meeting point is the same. Either way, the prices on this site are published before you commit, compare them against any listing, and let the maths decide.',
        ],
      },
    ],
    de: [
      {
        heading: 'Zwei Wege, dieselbe Tour zu kaufen',
        paras: [
          'Jede BYZIST-Tour bekommen Sie auf zwei Wegen. Direkt: Sie buchen hier, beim lizenzierten Veranstalter hinter den Touren, Oligarch Tour, TÜRSAB-Dokument Nr. 14998 (A-Gruppe), und der Preis ist der veröffentlichte Gruppenpreis, Punkt. Über eine Plattform: Sie buchen das Angebot des Guides in einer Marktplatz-App, berechnet pro Person. Die Plattform behält ihre Provision und steht bis zur Bestätigung zwischen Ihnen und dem Guide.',
        ],
        bullets: [
          'Preisbasis: ein Pauschalpreis pro privater Gruppe von bis zu 8, gegenüber Preisen pro Person, die sich mit jedem Reisenden vervielfachen.',
          'Provision: 0% direkt, gegenüber den 25–30%, die Plattformen typischerweise von Ihrer Zahlung behalten.',
          'Kontakt vor der Tour: WhatsApp mit Ergin Karakoyun selbst, gegenüber Plattform-Nachrichten, die sich erst nach der Buchung öffnen.',
          'Zahlung: Eine Anzahlung von 25% bestätigt eine Direktbuchung. Plattformen nehmen typischerweise den vollen Betrag im Voraus.',
          'Start und Route: mit dem Guide vereinbart und am Tag flexibel, gegenüber festen Zeitfenstern und einer festen Angebotsbeschreibung.',
        ],
      },
      {
        heading: 'Die Rechnung für eine Vierergruppe',
        paras: [
          'Plattformen zeigen Ihnen ihre Provision nicht, sie steckt im Preis. Diese Tabelle rechnet darum rückwärts: Sie nimmt die direkte Gruppengebühr und fragt, was eine Plattformbuchung insgesamt kosten müsste, damit der Guide nach einem Abzug von 25–30% denselben Betrag erhält. Angebote pro Person teilen diese höhere Summe dann durch Ihre Gruppengröße:',
        ],
      },
      {
        heading: 'Was die Direktbuchung über den Preis hinaus ändert',
        paras: ['Die Ersparnis ist nur der erste Unterschied:'],
        bullets: [
          'Sie sprechen mit dem Guide, bevor Sie irgendetwas zahlen: Treffpunkt, Tempo, ein Museum, das Ihnen wichtig ist, alles geklärt mit der Person, die mit Ihnen unterwegs ist.',
          'Die Anzahlung von 25% ist alles, was den Termin bestätigt. Der Restbetrag ist nicht Monate im Voraus bei einer Plattform gebunden.',
          'Änderungen sind ein Gespräch, kein Support-Ticket: Verspätung, ein Halt wird getauscht, die Basare kommen dazu, eine WhatsApp-Nachricht genügt.',
          'Ihr Geld bleibt beim lizenzierten Veranstalter vor Ort, Oligarch Tour, TÜRSAB-Dokument Nr. 14998, statt den Anteil eines Marktplatzes zu finanzieren.',
          'Der Guide, den Sie buchen, ist der Guide, der Sie trifft: Ergin bestätigt jede Direktbuchung persönlich.',
        ],
      },
      {
        heading: 'Wann eine Plattform ehrlich besser ist',
        paras: [
          'Plattformen verdienen ihre Provision durchaus. Buchen Sie dort, ohne zu zögern, wenn:',
        ],
        bullets: [
          'Sie den Käuferschutz eines großen Unternehmens möchten: Rückerstattungen und Streitfälle regelt die Plattform in ihrem Verfahren, nicht ein kleiner Veranstalter.',
          'Sie um 3 Uhr nachts eine sofortige Bestätigung brauchen. Ein Marktplatz schläft nie, eine Direktbuchung bestätigt ein Mensch.',
          'Sie lieber in einer App zahlen, der Sie bereits vertrauen, in Ihrer Heimatwährung, mit einer bereits gespeicherten Karte.',
          'Sie die Treuepunkte der Plattform sammeln oder Guthaben in Ihrem Konto haben.',
          'Sie den Veranstalter noch nicht geprüft haben: Ein Plattformangebot bündelt Bewertungen, Bedingungen und Zahlung auf einem vertrauten Bildschirm.',
        ],
      },
      {
        heading: 'Das Fazit',
        paras: [
          'Ein ehrlicher Hinweis vor dem Fazit: Die Bewertungen, die Sie diesem Guide vertrauen lassen, stehen auf genau diesen Plattformen, TripAdvisor 4,7/5 aus 58 Bewertungen, Airbnb 4,86 aus 36. Lesen Sie sie dort, dann entscheiden Sie, wo Sie buchen.',
          'Wenn Sie den Guide schon gefunden, die Bewertungen gelesen und das Datum festgelegt haben, ist die Direktbuchung dieselbe Tour ohne die 25–30% des Vermittlers: zum Gruppenpreis, bestätigt mit 25% Anzahlung und direkt mit dem Guide vereinbart. Wenn Ihnen der Schutz der Plattform und der Kauf mit einem Tippen wichtiger sind, buchen Sie dort, die Tour am Treffpunkt ist dieselbe. So oder so: Die Preise auf dieser Website stehen offen da, bevor Sie sich festlegen. Vergleichen Sie sie mit jedem Angebot und lassen Sie die Rechnung entscheiden.',
        ],
      },
    ],
    zh: [
      {
        heading: '购买同一趟行程的两种方式',
        paras: [
          '每条 BYZIST 行程都有两种订法。直接预订：您在这里向持证运营商 Oligarch Tour 预订，TÜRSAB A 组执照号 14998，价格就是公布的每组价，没有附加费。通过平台：您在平台应用里订导游的 listing，按人收费，平台抽佣金，确认之前，您和导游之间还隔着平台。',
        ],
        bullets: [
          '计价方式：每组（最多 8 人）一个固定价格：对比按人计价，人数越多乘得越多。',
          '佣金：直接预订 0%：对比平台通常从您的付款中抽取的 25–30%。',
          '行前联系：通过 WhatsApp 直接联系 Ergin Karakoyun 本人：对比预订后才开启的平台站内消息。',
          '付款：直接预订只需 25% 定金即可确认：平台通常要求提前全额付款。',
          '出发与路线：与导游商定，当天可灵活调整：对比固定时段与固定的 listing 描述。',
        ],
      },
      {
        heading: '为四人团算一笔账',
        paras: [
          '平台不会告诉您它抽了多少，佣金藏在价格里。所以这张表反过来算：先按直接预订的每组价，再算平台抽 25% 到 30% 时，要向您的团收多少总价，导游才能拿到同样的钱。按人收费的 listing 再把这个更高的总价除以人数：',
        ],
      },
      {
        heading: '直接预订在价格之外改变了什么',
        paras: ['省下的钱只是第一个差别：'],
        bullets: [
          '付款前就能直接和导游本人沟通。集合地点、节奏、您最想看的那座博物馆，都和带您走完全程的人商量。',
          '确认日期只需要 25% 定金；余额不会提前几个月锁在平台里。',
          '改动就是一次对话，不用提交客服工单。迟到了、想换一个停靠点、想加上巴扎，一条 WhatsApp 消息就行。',
          '您的钱直接付给持证的本地运营商 Oligarch Tour（TÜRSAB 执照号 14998），不经过平台抽成。',
          '您预订的导游就是与您见面的导游：Ergin 亲自确认每一笔直接预订。',
        ],
      },
      {
        heading: '平台什么时候确实更好',
        paras: ['平台抽成也有它的道理。遇到下面这些情况，放心在平台订：'],
        bullets: [
          '您想要大公司的买家保障：退款与纠纷由平台按自己的流程处理，而不是由一家小运营商处理。',
          '您需要在凌晨 3 点立即确认：平台从不睡觉；直接预订由真人确认。',
          '您更愿意在自己已经信任的应用里付款，用本国货币，用已经保存的卡。',
          '您在收集平台的积分，或账户里有余额可用。',
          '您还没有核查运营商：平台 listing 把评价、条款和付款打包在一个熟悉的界面里。',
        ],
      },
      {
        heading: '结论',
        paras: [
          '结论之前先说句实话：让您信任这位导游的评价，就在这些平台上。TripAdvisor 4.7/5（58 条评价），Airbnb 4.86（36 条）。去那里看完，再决定在哪里订。',
          '如果您已经找到了导游，看过了评价，定好了日期，直接预订就是同一趟行程，只是省掉中间人 25% 到 30% 的抽成。按组收费，付 25% 定金确认，直接和导游本人商量。如果您更看重平台的保障和一键下单，就在平台订，到了集合点，行程是同一趟。不管选哪种，本网站的价格都在您做决定前写明了。拿它和任何 listing 比一比，让数字说话。',
        ],
      },
    ],
    tr: [
      {
        heading: 'Aynı turu almanın iki yolu',
        paras: [
          'Her BYZIST turuna iki yoldan ulaşılır. Doğrudan: burada, turların arkasındaki lisanslı işletmeden rezerve edersiniz, Oligarch Tour, TÜRSAB A Grubu belge no. 14998, ve fiyat, yayınlanmış grup fiyatıdır, o kadar. Platform üzerinden: rehberin ilanını bir pazar yeri uygulamasında, kişi başı fiyatla rezerve edersiniz; platform komisyonunu keser ve onay anına kadar sizinle rehber arasında durur.',
        ],
        bullets: [
          'Fiyat esası: en fazla 8 kişilik özel grup için tek sabit ücret, her gezginle çarpılan kişi başı fiyatlara karşı.',
          'Komisyon: doğrudan %0: platformların ödemenizden tipik olarak kestiği %25–30’a karşı.',
          'Tur öncesi iletişim: WhatsApp’ta Ergin Karakoyun’un kendisi, rezervasyondan sonra açılan platform mesajlaşmasına karşı.',
          'Ödeme: %25 kapora doğrudan rezervasyonu onaylar, platformlar tipik olarak tam ödemeyi peşin alır.',
          'Başlangıç ve rota: rehberle anlaşılır, gün içinde esnektir, sabit saat dilimleri ve sabit ilan açıklamasına karşı.',
        ],
      },
      {
        heading: 'Dört kişilik grubun hesabı',
        paras: [
          'Platformlar komisyonlarını size göstermez, fiyatın içindedir. Bu tablo bu yüzden tersten hesaplar: doğrudan grup ücretini alır ve platform %25–30 kestikten sonra rehberin aynı tutarı alması için platform rezervasyonunun toplam ne yazması gerektiğini sorar. Kişi başı ilanlar da bu yüksek toplamı grup büyüklüğünüze böler:',
        ],
      },
      {
        heading: 'Doğrudan rezervasyon fiyattan öte neyi değiştirir',
        paras: ['Tasarruf yalnızca ilk farktır:'],
        bullets: [
          'Hiçbir şey ödemeden önce rehberle konuşursunuz: buluşma noktası, tempo, sizin için önemli bir müze, sizinle yürüyecek kişiyle kararlaştırılır.',
          '%25 kapora, tarihi onaylamak için yeterlidir; kalan tutar aylar öncesinden bir platformda kilitli kalmaz.',
          'Değişiklikler bir destek talebi değil, bir sohbettir: geç kalmak, bir durağı değiştirmek, çarşıları eklemek, tek WhatsApp mesajı.',
          'Paranız lisanslı yerel işletmede kalır, Oligarch Tour, TÜRSAB belge no. 14998, bir pazar yerinin payını finanse etmek yerine.',
          'Rezerve ettiğiniz rehber, sizinle buluşan rehberdir: Ergin her doğrudan rezervasyonu bizzat teyit eder.',
        ],
      },
      {
        heading: 'Platform dürüstçe ne zaman daha iyi',
        paras: ['Platformlar komisyonlarını gerçek yollarla kazanır. Şu durumlarda çekinmeden oradan rezerve edin:'],
        bullets: [
          'Büyük bir şirketin alıcı korumasını istiyorsanız: iade ve anlaşmazlıkları, küçük bir işletme değil, platform kendi süreciyle çözer.',
          'Gece 3’te anında onaya ihtiyacınız varsa, pazar yeri hiç uyumaz; doğrudan rezervasyonu bir kişi onaylar.',
          'Zaten güvendiğiniz bir uygulamanın içinde, kendi para biriminizle, kayıtlı kartınızla ödemeyi tercih ediyorsanız.',
          'Platformun sadakat puanlarını topluyorsanız veya hesabınızda bakiyeniz varsa.',
          'İşletmeyi henüz kontrol etmediyseniz: platform ilanı yorumları, şartları ve ödemeyi tek tanıdık ekranda toplar.',
        ],
      },
      {
        heading: 'Sonuç',
        paras: [
          'Sonuçtan önce dürüst bir not: bu rehbere güvenmenizi sağlayan yorumlar tam da bu platformlarda durur, TripAdvisor 4,7/5 (58 yorum), Airbnb 4,86 (36 yorum). Onları orada okuyun; sonra nereden rezerve edeceğinize karar verin.',
          'Rehberi zaten bulduysanız, yorumları okuduysanız ve tarihi biliyorsanız, doğrudan rezervasyon aynı turdur, aracının %25–30’u çıkarılmış hâliyle: grup başına fiyat, %25 kapora ile onay ve rehberin kendisiyle anlaşma. Platformun koruması ve tek dokunuşla ödeme size daha önemliyse oradan rezerve edin: buluşma noktasındaki tur aynı turdur. Her iki hâlde de bu sitedeki fiyatlar, siz daha rezervasyon yapmadan yayınlanır; onları herhangi bir ilanla karşılaştırın, kararı hesaba bakarak verin.',
        ],
      },
    ],
    ru: [
      {
        heading: 'Два способа купить один и тот же тур',
        paras: [
          'К каждому туру BYZIST ведут два пути. Напрямую: вы бронируете здесь, у лицензированного оператора Oligarch Tour (документ TÜRSAB группы A № 14998), и платите опубликованную цену за группу, точка. Через платформу: вы бронируете тур гида в приложении-маркетплейсе по цене с человека, платформа удерживает комиссию и стоит между вами и гидом до самого подтверждения.',
        ],
        bullets: [
          'Как считается цена: одна фиксированная сумма за частную группу до 8 человек против цены с человека, которая умножается на каждого путешественника.',
          'Комиссия: 0% напрямую, против 25–30%, которые платформы обычно удерживают из вашего платежа.',
          'Связь до тура: WhatsApp с самим Эргином Каракоюном против переписки на платформе, которая открывается только после бронирования.',
          'Оплата: прямое бронирование подтверждает депозит 25%, а платформы обычно берут всю сумму вперёд.',
          'Старт и маршрут: их вы согласуете с гидом, и в день тура их можно менять, против фиксированных слотов и жёсткого описания на платформе.',
        ],
      },
      {
        heading: 'Математика для группы из четырёх',
        paras: [
          'Платформы не показывают свою комиссию: она уже сидит внутри цены. Поэтому эта таблица считает в обратную сторону. Она берёт прямую цену за группу и смотрит, сколько должно стоить бронирование на платформе в общей сложности, чтобы гид после удержания 25–30% получил ту же сумму. В предложениях с ценой с человека эта большая сумма потом делится на размер вашей группы:',
        ],
      },
      {
        heading: 'Что прямое бронирование меняет помимо цены',
        paras: ['Экономия: только первое из различий:'],
        bullets: [
          'Вы говорите с гидом ещё до того, как что-то заплатили. Место встречи, темп, музей, который важен именно вам: всё это решается с человеком, который пойдёт с вами.',
          'Дату подтверждает депозит 25%, и остаток не заморожен на платформе за месяцы вперёд.',
          'Изменения: это разговор, а не заявка в поддержку. Опоздали, хотите заменить остановку или добавить базары: достаточно одного сообщения в WhatsApp.',
          'Ваши деньги остаются у лицензированного местного оператора Oligarch Tour (документ TÜRSAB № 14998), а не уходят на долю маркетплейса.',
          'Встретит вас именно тот гид, которого вы забронировали: Эргин лично подтверждает каждое прямое бронирование.',
        ],
      },
      {
        heading: 'Когда платформа честно лучше',
        paras: ['Платформы зарабатывают комиссию не на пустом месте. Бронируйте там без колебаний, если:'],
        bullets: [
          'Вам нужна защита покупателя крупной компании: возвраты и споры платформа обрабатывает по своим правилам, а не небольшой оператор.',
          'Вам нужно мгновенное подтверждение в 3 часа ночи: маркетплейс никогда не спит, а прямое бронирование подтверждает человек.',
          'Вы предпочитаете платить в приложении, которому уже доверяете, в своей валюте и сохранённой картой.',
          'Вы собираете бонусные баллы платформы или у вас есть средства на счёте.',
          'Вы ещё не проверили оператора: на платформе отзывы, условия и оплата собраны на одном знакомом экране.',
        ],
      },
      {
        heading: 'Вердикт',
        paras: [
          'Честное замечание перед выводом: отзывы, из-за которых вы доверяете этому гиду, живут именно на этих платформах. TripAdvisor: 4,7/5 по 58 отзывам, Airbnb: 4,86 по 36. Прочитайте их там, а потом решайте, где бронировать.',
          'Если вы уже нашли гида, прочитали отзывы и знаете дату, прямое бронирование: тот же тур, но без 25–30% посреднику. Цена за группу, подтверждение депозитом 25% и договорённость с самим гидом. Если защита платформы и оформление в одно касание для вас важнее, бронируйте там: у места встречи тур будет тот же самый. В любом случае цены на этом сайте опубликованы до того, как вы на что-то согласитесь. Сравните их с любым предложением, и пусть решает арифметика.',
        ],
      },
    ],
    "fr": [
     {
      "heading": "Les deux façons d'acheter la même visite",
      "paras": [
       "Chaque visite BYZIST est accessible de deux façons. En direct : vous réservez ici, auprès de l'opérateur agréé derrière les visites, Oligarch Tour, licence TÜRSAB groupe A n° 14998, et le prix est le prix publié par groupe, un point c'est tout. Via une plateforme : vous réservez l'annonce du guide dans une application de place de marché, facturée par personne, la plateforme gardant sa commission et se tenant entre vous et le guide jusqu'à la confirmation de la visite."
      ],
      "bullets": [
       "Base de prix : un tarif unique par groupe privé de 8 personnes maximum, contre une tarification par personne qui se multiplie avec chaque voyageur.",
       "Commission : 0 % en direct, contre les 25 à 30 % que les plateformes retiennent habituellement sur ce que vous payez.",
       "Contact avant la visite : WhatsApp avec Ergin Karakoyun lui-même, contre une messagerie de plateforme qui ne s'ouvre qu'après la réservation.",
       "Paiement : un acompte de 25 % confirme une réservation directe ; les plateformes demandent habituellement le paiement intégral à l'avance.",
       "Départ et itinéraire : convenus avec le guide, flexibles le jour même, contre des créneaux fixes et une description d'annonce figée."
      ]
     },
     {
      "heading": "Les chiffres pour un groupe de quatre",
      "paras": [
       "Les plateformes ne vous montrent pas leur commission, elle est à l'intérieur du prix. Ce tableau travaille donc à rebours : il prend les frais directs par groupe et demande ce qu'une réservation via une plateforme devrait facturer au total pour que le guide reçoive le même montant après une part de 25 à 30 %. Les annonces par personne divisent ensuite ce total plus élevé par la taille de votre groupe :"
      ]
     },
     {
      "heading": "Ce que la réservation directe change au-delà du prix",
      "paras": [
       "L'économie n'est que la première différence :"
      ],
      "bullets": [
       "Vous parlez au guide avant de payer quoi que ce soit : point de rendez-vous, rythme, un musée qui compte pour vous, tout se règle avec la personne qui marchera avec vous.",
       "L'acompte de 25 % suffit à confirmer la date ; le solde n'est pas bloqué sur une plateforme des mois à l'avance.",
       "Les changements sont une conversation, pas un ticket d'assistance : un retard, un arrêt échangé, les bazars ajoutés, un seul message WhatsApp.",
       "Votre argent reste chez l'opérateur local agréé, Oligarch Tour, licence TÜRSAB n° 14998, au lieu de financer la part d'une place de marché.",
       "Le guide que vous réservez est celui qui vous accueille : Ergin confirme personnellement chaque réservation directe."
      ]
     },
     {
      "heading": "Quand une plateforme est honnêtement meilleure",
      "paras": [
       "Les plateformes gagnent leur commission de vraies façons. Réservez là-bas, sans hésiter, quand :"
      ],
      "bullets": [
       "Vous voulez la protection acheteur d'une grande entreprise : remboursements et litiges gérés par la plateforme, selon son processus, et non par un petit opérateur.",
       "Il vous faut une confirmation immédiate à 3 heures du matin : une place de marché ne dort jamais ; une réservation directe est confirmée par une personne.",
       "Vous préférez payer dans une application en laquelle vous avez déjà confiance, dans votre devise, avec une carte déjà enregistrée.",
       "Vous cumulez les points de fidélité de la plateforme ou vous avez un crédit qui dort sur votre compte.",
       "Vous n'avez pas encore vérifié l'opérateur : une annonce de plateforme réunit avis, conditions et paiement dans un seul écran familier."
      ]
     },
     {
      "heading": "Le verdict",
      "paras": [
       "Une remarque honnête avant le verdict : les avis qui vous font faire confiance à ce guide vivent sur ces plateformes, TripAdvisor 4,7/5 sur 58 avis, Airbnb 4,86 sur 36. Lisez-les là-bas ; puis décidez où réserver.",
       "Si vous avez déjà trouvé le guide, lu les avis et connaissez la date, réserver en direct est la même visite avec les 25 à 30 % de l'intermédiaire retirés, facturée par groupe, confirmée avec un acompte de 25 %, et arrangée avec le guide lui-même. Si la protection de la plateforme et le paiement en un toucher comptent plus pour vous, réservez là-bas : la visite au point de rendez-vous est la même. Dans les deux cas, les prix de ce site sont publiés avant que vous ne vous engagiez ; comparez-les à n'importe quelle annonce, et laissez les chiffres décider."
      ]
     }
    ]
  },
  faq: {
    en: [
      {
        q: 'Is it cheaper to book direct than through Viator or GetYourGuide?',
        a: 'Structurally, yes. Direct prices here are flat per group, a full day is €235 for up to 8 guests, €58.75 each in a group of four, with no commission layer. Platforms price per person and typically keep 25–30% of what you pay, so the same guide fee has to be recovered from a higher total.',
      },
      {
        q: 'Is booking direct safe?',
        a: 'The tours are operated by Oligarch Tour, TÜRSAB A-Group Travel Agency licence No. 14998, and the guide is Ergin Karakoyun, licensed professional tourist guide, 32 years in Sultanahmet. A 25% deposit confirms your date, Ergin confirms personally on WhatsApp, and his reviews are public on TripAdvisor (4.7/5, 58 reviews) and Airbnb (4.86, 36 reviews) for anyone to check.',
      },
      {
        q: 'Why do platforms charge per person?',
        a: 'Per-person pricing is the marketplace model: it scales with group size and leaves room for the platform’s commission, typically 25–30% of the booking value, inside the price you see. A private guide’s cost does not change with your group size, which is why this site prices per group.',
      },
      {
        q: 'What do I lose by booking direct?',
        a: 'The platform’s middleman services: its buyer-protection process, instant automated confirmation, and paying inside its app. If those matter more than the saving and the direct line to the guide, a platform booking is a reasonable choice, this page exists so you can choose with the numbers in front of you.',
      },
      {
        q: 'How do I book direct?',
        a: 'Pick a tour or build your own itinerary on this site, confirm with a 25% deposit, and Ergin confirms personally on WhatsApp. Old City tours meet in front of the Four Seasons Hotel in Sultanahmet.',
      },
    ],
    de: [
      {
        q: 'Ist Direktbuchung günstiger als über Viator oder GetYourGuide?',
        a: 'Von der Struktur her ja. Die Preise hier sind pauschal pro Gruppe: Ein ganzer Tag kostet €235 für bis zu 8 Gäste, €58,75 pro Person in einer Vierergruppe, ganz ohne Provisionsschicht. Plattformen rechnen pro Person und behalten typischerweise 25–30% Ihrer Zahlung. Dieselbe Guide-Gebühr muss also aus einer höheren Gesamtsumme gedeckt werden.',
      },
      {
        q: 'Ist Direktbuchung sicher?',
        a: 'Veranstalter der Touren ist Oligarch Tour, TÜRSAB-Reisebüro-Lizenz der A-Gruppe Nr. 14998. Der Guide ist Ergin Karakoyun, lizenzierter Guide, 32 Jahre in Sultanahmet. Eine Anzahlung von 25% bestätigt Ihren Termin, Ergin bestätigt persönlich per WhatsApp, und seine Bewertungen kann jeder auf TripAdvisor (4,7/5, 58 Bewertungen) und Airbnb (4,86, 36 Bewertungen) nachlesen.',
      },
      {
        q: 'Warum berechnen Plattformen pro Person?',
        a: 'Preise pro Person sind das Marktplatz-Modell: Sie wachsen mit der Gruppengröße und lassen im angezeigten Preis Raum für die Provision der Plattform, typischerweise 25–30% des Buchungswerts. Die Kosten eines privaten Guides ändern sich mit Ihrer Gruppengröße nicht, deshalb rechnet diese Website pro Gruppe ab.',
      },
      {
        q: 'Was verliere ich bei der Direktbuchung?',
        a: 'Die Dienste des Vermittlers: sein Verfahren für den Käuferschutz, die sofortige automatische Bestätigung und das Bezahlen in seiner App. Wenn Ihnen das wichtiger ist als die Ersparnis und der direkte Draht zum Guide, ist eine Plattformbuchung eine vernünftige Wahl. Diese Seite gibt es, damit Sie mit den Zahlen vor Augen entscheiden können.',
      },
      {
        q: 'Wie buche ich direkt?',
        a: 'Wählen Sie eine Tour oder stellen Sie hier Ihre eigene Route zusammen, bestätigen Sie mit einer Anzahlung von 25%, und Ergin bestätigt persönlich per WhatsApp. Die Altstadt-Touren starten vor dem Four Seasons Hotel in Sultanahmet.',
      },
    ],
    zh: [
      {
        q: '直接预订比通过 Viator 或 GetYourGuide 更便宜吗？',
        a: '从收费方式上看，是的。这里的价格按组固定：全日 €235，最多 8 人，四人团每人 €58.75，中间没有任何佣金。平台按人收费，一般抽您付款的 25% 到 30%，同样的导游费只能从更高的总价里出。',
      },
      {
        q: '直接预订安全吗？',
        a: '行程由 Oligarch Tour 运营，TÜRSAB A 组旅行社执照号 14998；导游是 Ergin Karakoyun，持证专业导游，在苏丹艾哈迈德执业 32 年。25% 定金确认您的日期，Ergin 通过 WhatsApp 亲自确认，他的评价在 TripAdvisor（4.7/5，58 条）与 Airbnb（4.86，36 条）上公开，任何人都可以核查。',
      },
      {
        q: '为什么平台按人收费？',
        a: '按人收费是平台的模式。人数越多，总价越高，价格里还要留出平台佣金，一般是预订金额的 25% 到 30%。私人导游的成本不随人数变，所以本网站按组收费。',
      },
      {
        q: '直接预订会失去什么？',
        a: '少的是中间人的服务：平台的买家保障流程、即时自动确认、在应用里付款。如果这些对您比省下的钱和直接联系导游更重要，在平台订也是合理的选择。本页就是让您看着数字做决定。',
      },
      {
        q: '如何直接预订？',
        a: '在本网站选择一条行程或自订路线，以 25% 定金确认，Ergin 会通过 WhatsApp 亲自确认。老城行程在苏丹艾哈迈德四季酒店门前集合。',
      },
    ],
    tr: [
      {
        q: 'Doğrudan rezervasyon, Viator veya GetYourGuide üzerinden rezervasyondan daha mı ucuz?',
        a: 'Evet. Buradaki fiyatlar grup başına sabittir: tam gün en fazla 8 kişi için €235, dört kişilik grupta kişi başı €58,75; arada komisyon alan kimse yok. Platformlar kişi başı ücret alır ve tipik olarak ödemenizin %25–30’unu keser; aynı rehber ücretinin daha yüksek bir toplamdan karşılanması gerekir.',
      },
      {
        q: 'Doğrudan rezervasyon güvenli mi?',
        a: 'Turlar, TÜRSAB A Grubu Seyahat Acentası belge no. 14998 ile Oligarch Tour tarafından düzenlenir; rehber Ergin Karakoyun’dur, lisanslı profesyonel turist rehberi, Sultanahmet’te 32 yıl. %25 kapora tarihinizi onaylar, Ergin WhatsApp’tan bizzat teyit eder ve yorumları TripAdvisor (4,7/5, 58 yorum) ile Airbnb’de (4,86, 36 yorum) herkesin kontrolüne açıktır.',
      },
      {
        q: 'Platformlar neden kişi başı ücret alıyor?',
        a: 'Kişi başı fiyat, pazar yeri modelidir: grup büyüklüğüyle ölçeklenir ve gördüğünüz fiyatın içinde platform komisyonuna, tipik olarak rezervasyon değerinin %25–30’una, yer bırakır. Özel rehberin maliyeti grup büyüklüğünüze göre değişmez; bu site bu yüzden grup başına fiyat verir.',
      },
      {
        q: 'Doğrudan rezerve edersem neyi kaybederim?',
        a: 'Aracının hizmetlerini: alıcı koruma sürecini, anında otomatik onayı ve uygulamasının içinde ödemeyi. Bunlar, tasarruftan ve rehbere doğrudan hattan daha önemliyse, platform rezervasyonu makul bir seçimdir, bu sayfa rakamları önünüze koyar, karar sizindir.',
      },
      {
        q: 'Doğrudan nasıl rezerve ederim?',
        a: 'Bu siteden bir tur seçin veya kendi rotanızı kurun, %25 kapora ile onaylayın; Ergin WhatsApp’tan bizzat teyit eder. Eski Şehir turları Sultanahmet’te Four Seasons Hotel önünde buluşur.',
      },
    ],
    ru: [
      {
        q: 'Дешевле ли бронировать напрямую, чем через Viator или GetYourGuide?',
        a: 'По самой схеме, да. Цены здесь фиксированы за группу: весь день стоит €235 для группы до 8 гостей, то есть €58,75 с человека в группе из четырёх, и никакого слоя комиссии нет. Платформы берут цену с человека и обычно удерживают 25–30% вашего платежа, поэтому та же стоимость гида должна покрываться из более высокой общей суммы.',
      },
      {
        q: 'Безопасно ли бронировать напрямую?',
        a: 'Туры организует Oligarch Tour, лицензия туристического агентства TÜRSAB группы A № 14998. Гид Эргин Каракоюн: лицензированный профессиональный гид, 32 года в Султанахмете. Дату подтверждает депозит 25%, Эргин подтверждает бронирование лично в WhatsApp, а его отзывы открыты на TripAdvisor (4,7/5, 58 отзывов) и Airbnb (4,86, 36 отзывов): проверить может любой.',
      },
      {
        q: 'Почему платформы берут цену с человека?',
        a: 'Цена с человека: модель маркетплейса. Она растёт вместе с размером группы и оставляет в видимой вам цене место для комиссии платформы, обычно 25–30% от стоимости бронирования. Работа частного гида от размера вашей группы не зависит, поэтому на этом сайте цены стоят за группу.',
      },
      {
        q: 'Что я теряю, бронируя напрямую?',
        a: 'Услуги посредника: его защиту покупателя, мгновенное автоматическое подтверждение и оплату внутри приложения. Если это важнее экономии и прямой связи с гидом, бронирование через платформу: разумный выбор. Эта страница и существует для того, чтобы вы выбирали, видя цифры перед собой.',
      },
      {
        q: 'Как забронировать напрямую?',
        a: 'Выберите тур или соберите собственный маршрут на этом сайте, подтвердите бронирование депозитом 25%, и Эргин подтвердит его лично в WhatsApp. Туры по Старому городу начинаются перед отелем Four Seasons в Султанахмете.',
      },
    ],
    "fr": [
     {
      "a": "Structurellement, oui. Les prix directs ici sont forfaitaires par groupe : une journée complète est à €235 pour 8 invités maximum, soit €58,75 chacun dans un groupe de quatre, sans couche de commission. Les plateformes facturent par personne et gardent en général 25 à 30 % de ce que vous payez, si bien que les mêmes frais de guide doivent être récupérés sur un total plus élevé.",
      "q": "Est-il moins cher de réserver en direct plutôt que via Viator ou GetYourGuide ?"
     },
     {
      "a": "Les visites sont opérées par Oligarch Tour, licence d'agence de voyages TÜRSAB groupe A n° 14998, et le guide est Ergin Karakoyun, guide touristique professionnel agréé, 32 ans à Sultanahmet. Un acompte de 25 % confirme votre date, Ergin confirme personnellement sur WhatsApp, et ses avis sont publics sur TripAdvisor (4,7/5, 58 avis) et Airbnb (4,86, 36 avis) pour que chacun puisse vérifier.",
      "q": "Réserver en direct, est-ce sûr ?"
     },
     {
      "a": "La tarification par personne est le modèle des places de marché : elle suit la taille du groupe et laisse la place pour la commission de la plateforme, en général 25 à 30 % de la valeur de la réservation, à l'intérieur du prix que vous voyez. Le coût d'un guide privé ne change pas avec la taille de votre groupe, et c'est pourquoi ce site facture par groupe.",
      "q": "Pourquoi les plateformes facturent-elles par personne ?"
     },
     {
      "a": "Les services d'intermédiaire de la plateforme : son processus de protection de l'acheteur, sa confirmation automatisée instantanée, et le paiement dans son application. Si ceux-ci comptent plus pour vous que l'économie et la ligne directe avec le guide, une réservation via une plateforme est un choix raisonnable ; cette page existe pour que vous puissiez choisir avec les chiffres devant vous.",
      "q": "Que perd-on en réservant en direct ?"
     },
     {
      "a": "Choisissez une visite ou construisez votre propre itinéraire sur ce site, confirmez avec un acompte de 25 %, et Ergin confirme personnellement sur WhatsApp. Les visites de la vieille ville se retrouvent devant l'hôtel Four Seasons à Sultanahmet.",
      "q": "Comment réserver en direct ?"
     }
    ]
  },
};

export const GUIDE_PAGES: GuidePageDef[] = [BEST_GUIDE_PAGE, WORTH_IT_PAGE, BOOK_DIRECT_PAGE];
