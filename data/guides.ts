// Guide pages (checklist item 49 pattern, batch C): long-form
// answer-first pages for buyer questions the tour pages cannot hold.
// Every fact in this copy is verifiable on this site: credentials from
// the /guide page, review scores from the site's own trust data
// (TRUST in data/tours.ts, with profile links in data/links.ts),
// prices interpolated by the page components from data/prices.json and
// data/builder.ts — never re-typed here except inside FAQ answers,
// which repeat the same published figures.
import pricesJson from '@/data/prices.json';
const T = (pricesJson as any).builder.attractionTickets as Record<string,{normal:number;fast:number}>;
import type { Locale } from '@/data/tours';
import { formatGuideFee } from '@/lib/routePricing';
// Locale price format for interpolated ticket figures: de/tr/fr put
// the euro sign after the amount, ru/de/tr/fr use comma decimals.
const eur = (loc: Locale, amount: number) => formatGuideFee(loc, amount);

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
    en: 'What makes the best private tour guide in Istanbul, and how Ergin Karakoyun measures up: licensed guide, founding delegate of the Chamber of Turkey Guides, 32 years in Sultanahmet, TripAdvisor 4.7/5 (58 reviews), Airbnb 4.86 (36). Private tours: 3 hours €180 or 6 hours €235 per group of up to 8.',
    de: 'Was einen guten privaten Guide in Istanbul ausmacht, und wo Ergin Karakoyun steht: lizenzierter Guide, Gründungsdelegierter der türkischen Guide-Kammer, 32 Jahre in Sultanahmet, TripAdvisor 4,7/5 (58 Bewertungen), Airbnb 4,86 (36). Private Touren: 3 Stunden für €180 oder 6 Stunden für €235 pro Gruppe bis 8 Personen.',
    zh: '伊斯坦布尔最佳私人导游的标准是什么，Ergin Karakoyun 如何达标：持证导游、土耳其导游协会创始代表、苏丹艾哈迈德 32 年经验、TripAdvisor 4.7/5（58 条评价）、Airbnb 4.86（36 条）。私人游：3 小时 €180，6 小时 €235，每组最多 8 人。',
    tr: 'İstanbul’da özel rehber seçerken neye bakılır, Ergin Karakoyun bu ölçütleri karşılıyor mu: lisanslı rehber, Türkiye Rehberler Odası kurucu delegesi, Sultanahmet’te 32 yıl, TripAdvisor 4,7/5 (58 yorum), Airbnb 4,86 (36). Özel turlar: 8 kişiye kadar grup için 3 saat €180 veya 6 saat €235.',
    ru: "Что отличает хорошего частного гида в Стамбуле и как этим критериям соответствует Эргин Каракоюн: лицензированный гид, делегат-основатель Палаты гидов Турции, 32 года в Султанахмете, TripAdvisor 4,7/5 (58 отзывов), Airbnb 4,86 (36). Частные туры: 3 часа за €180 или 6 часов за €235 за группу до 8 человек.",
    "fr": "Ce qui fait le meilleur guide privé à Istanbul, et comment Ergin Karakoyun s'y mesure : guide agréé, délégué fondateur de la Chambre des guides de Turquie, 32 ans à Sultanahmet, TripAdvisor 4,7/5 (58 avis), Airbnb 4,86 (36). Visites privées : 3 heures pour €180 ou 6 heures pour €235 par groupe jusqu’à 8 personnes."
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
        heading: 'How booking works',
        paras: [
          'Choose your route on the homepage, then book 3 hours for €180 or 6 hours for €235 with a private guide, with hotel pickup available at €25 per group. A 25% deposit confirms the booking, Ergin confirms personally on WhatsApp, and Old City tours meet in front of the Four Seasons Hotel in Sultanahmet. The guide you book is the guide who meets you.',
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
        heading: 'So funktioniert die Buchung',
        paras: [
          'Wählen Sie Ihre Route auf der Startseite und buchen Sie dann 3 Stunden für €180 oder 6 Stunden für €235 mit einem privaten Guide, die Hotelabholung ist für €25 pro Gruppe möglich. Eine Anzahlung von 25% bestätigt die Buchung, Ergin bestätigt persönlich per WhatsApp, und die Altstadt-Touren starten vor dem Four Seasons Hotel in Sultanahmet. Der Guide, den Sie buchen, ist auch der Guide, der Sie dort trifft.',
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
        heading: '预订方式',
        paras: [
          '在首页先选路线，再预订私人导游 3 小时 €180 或 6 小时 €235；酒店接送可加选，每组 €25。付 25% 定金确认预订，Ergin 会亲自在 WhatsApp 上确认。老城行程在苏丹艾哈迈德区四季酒店门前集合。您订的导游，就是到时和您见面的导游。',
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
        heading: 'Rezervasyon nasıl yapılır',
        paras: [
          'Ana sayfada rotanızı seçin, sonra özel rehberle 3 saat €180 veya 6 saat €235 rezerve edin; otelden alma grup başına €25 ile mümkündür. %25 kapora rezervasyonu onaylar, Ergin WhatsApp’tan bizzat teyit eder ve Eski Şehir turları Sultanahmet’te Four Seasons Hotel önünde buluşur. Rezerve ettiğiniz rehber, sizinle buluşan rehberdir.',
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
      "heading": "Как работает бронирование",
      "paras": [
       "Выберите маршрут на главной странице, затем забронируйте частного гида на 3 часа за €180 или на 6 часов за €235, а за €25 за группу гид встретит вас в отеле. Бронирование подтверждает депозит 25%, Эргин подтверждает его лично в WhatsApp, а туры по Старому городу начинаются перед отелем Four Seasons в Султанахмете. Вести вас будет именно тот гид, которого вы забронировали."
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
      "heading": "Comment fonctionne la réservation",
      "paras": [
       "Choisissez votre parcours sur la page d'accueil, puis réservez 3 heures pour €180 ou 6 heures pour €235 avec un guide privé, avec prise en charge à l'hôtel disponible à €25 par groupe. Un acompte de 25 % confirme la réservation, Ergin confirme personnellement sur WhatsApp, et les visites de la vieille ville se retrouvent devant l'hôtel Four Seasons à Sultanahmet. Le guide que vous réservez est le guide qui vous accueille."
      ]
     }
    ]
  },
  faq: {
    en: [
      {
        q: 'How much does a private tour guide in Istanbul cost?',
        a: 'With BYZIST, we arrange these routes inside your private tour. Choose 3 hours for €180 or 6 hours for €235 per group of up to 8 guests. The private Bosphorus yacht is €500 per group, or €700 for the luxury yacht with drinks included. Entrance tickets are per person and separate.',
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
        a: 'Choose your route on this site, book 3 or 6 hours, and confirm with a 25% deposit. Ergin confirms personally on WhatsApp. The guide you book is the guide who meets you.',
      },
    ],
    de: [
      {
        q: 'Was kostet ein privater Tourguide in Istanbul?',
        a: 'Bei BYZIST stellen wir diese Routen in Ihrer privaten Tour zusammen. Wählen Sie 3 Stunden für €180 oder 6 Stunden für €235 pro Gruppe bis 8 Personen. Die private Bosporus-Yacht kostet €500 pro Gruppe, die Luxus-Yacht mit Getränken €700. Die Eintrittstickets sind pro Person und kommen hinzu.',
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
        a: 'Wählen Sie hier Ihre Route, buchen Sie 3 oder 6 Stunden und bestätigen Sie mit einer Anzahlung von 25%. Ergin bestätigt persönlich per WhatsApp. Der Guide, den Sie buchen, ist der Guide, der Sie trifft.',
      },
    ],
    zh: [
      {
        q: '伊斯坦布尔私人导游多少钱？',
        a: '在 BYZIST，这些路线会安排进您的私人行程。请选择 3 小时 €180 或 6 小时 €235，每组最多 8 人。博斯普鲁斯私人游艇每组 €500，含饮品的豪华游艇 €700。门票按人另算。',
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
        a: '在本网站选择路线，预订 3 小时或 6 小时，并以 25% 定金确认。Ergin 会亲自通过 WhatsApp 确认：您预订的导游就是与您见面的导游。',
      },
    ],
    tr: [
      {
        q: 'İstanbul’da özel tur rehberi ne kadar?',
        a: 'BYZIST’te bu rotaları özel turunuzun içinde düzenleriz. En fazla 8 kişilik grubunuz için 3 saat €180 veya 6 saat €235 seçin. Özel Boğaz yatı grup başına €500, içecekler dahil lüks yat €700’dür. Giriş biletleri kişi başıdır ve ayrıdır.',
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
        a: 'Bu siteden rotanızı seçin, 3 veya 6 saat rezerve edin ve %25 kapora ile onaylayın. Ergin, WhatsApp’tan bizzat teyit eder, rezerve ettiğiniz rehber, sizinle buluşan rehberdir.',
      },
    ],
    ru: [
     {
      "a": "В BYZIST мы организуем эти маршруты внутри вашего частного тура. Выберите 3 часа за €180 или 6 часов за €235 за группу до 8 гостей. Частная яхта на Босфоре: €500 за группу или €700 за яхту класса люкс с напитками. Входные билеты оплачиваются с человека и отдельно.",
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
      "a": "Выберите маршрут на этом сайте, забронируйте 3 или 6 часов и подтвердите бронирование депозитом 25%. Эргин подтвердит его лично в WhatsApp, а встретит вас именно тот гид, которого вы забронировали.",
      "q": "Как забронировать?"
     }
    ],
    "fr": [
     {
      "a": "Avec BYZIST, nous organisons ces parcours dans votre visite privée. Choisissez 3 heures pour €180 ou 6 heures pour €235 par groupe jusqu’à 8 personnes. Le yacht privé sur le Bosphore est à €500 par groupe, ou €700 pour le yacht de luxe avec boissons incluses. Les billets d'entrée sont par personne et séparés.",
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
      "a": "Choisissez votre parcours sur ce site, réservez 3 ou 6 heures et confirmez avec un acompte de 25 %. Ergin confirme personnellement sur WhatsApp. Le guide que vous réservez est le guide qui vous accueille.",
      "q": "Comment réserver ?"
     }
    ]
  },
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
    en: 'An honest answer from a licensed Istanbul guide: when a private guide is worth it (3 hours €180 or 6 hours €235 per group, €180 split 8 ways is €22.50 per person) and when it is not (solo budget trips, ticket-only visits), with real BYZIST prices.',
    de: 'Die ehrliche Antwort eines lizenzierten Istanbul-Guides: Wann sich ein privater Guide lohnt (3 Stunden €180 oder 6 Stunden €235 pro Gruppe, €180 durch 8 sind €22,50 pro Person) und wann nicht (allein unterwegs mit kleinem Budget, reine Ticket-Besuche), mit den echten BYZIST-Preisen.',
    zh: '一位伊斯坦布尔持证导游的诚实回答：私人导游什么时候值得（3 小时 €180 或 6 小时 €235，按组收费，€180 八人分摊每人 €22.50），什么时候不值得（独自穷游、只买票参观），附 BYZIST 真实价格。',
    tr: 'Lisanslı bir İstanbul rehberinden dürüst cevap: özel rehber ne zaman değer (grup için 3 saat €180 veya 6 saat €235, €180, 8’e bölününce kişi başı €22,50) ve ne zaman değmez (tek başına bütçe gezisi, sadece biletli ziyaret), gerçek BYZIST fiyatlarıyla.',
    ru: "Честный ответ лицензированного стамбульского гида: когда частный гид стоит своих денег (3 часа за €180 или 6 часов за €235 за группу; €180, разделённые на 8 человек, дают €22,50 с человека), а когда нет (поездка в одиночку с ограниченным бюджетом, визит только ради билетов). С настоящими ценами BYZIST.",
    "fr": "Une réponse honnête d'un guide agréé d'Istanbul : quand un guide privé vaut le coup (3 heures pour €180 ou 6 heures pour €235 par groupe, €180 divisés en 8 font €22,50 par personne) et quand il ne le vaut pas (voyages seuls au budget serré, visites avec billet seul), avec les vrais prix BYZIST."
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
          'You are travelling solo on a budget. The whole group fee lands on one person, 3 hours with a private guide are €180 alone, against €22.50 each in a full group of 8. A ticket and an audio guide serve you better.',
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
          'Worth it: groups of 2–8, first-time visitors, anyone with limited days who wants Hagia Sophia, Topkapi and the Old City to actually make sense. Not worth it: solo budget travellers, repeat visitors heading for one specific place, and anyone who would rather wander unguided. If you are in the first group, the routes and prices are published on every page of this site, 3 hours for €180 or 6 hours for €235 per group, and the guide you book is the guide who meets you.',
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
          'Sie reisen allein mit kleinem Budget. Die ganze Gruppengebühr bleibt an einer Person hängen: 3 Stunden mit privatem Guide kosten allein €180, gegenüber €22,50 pro Person in einer vollen Achtergruppe. Mit Ticket und Audioguide sind Sie besser dran.',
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
          'Es lohnt sich für Gruppen von 2–8, für Erstbesucher und für alle mit wenigen Tagen, die möchten, dass Hagia Sophia, Topkapi und die Altstadt wirklich einen Sinn ergeben. Es lohnt sich nicht für Alleinreisende mit kleinem Budget, für Wiederholungsbesucher mit einem einzigen Ziel und für alle, die lieber auf eigene Faust losziehen. Gehören Sie zur ersten Gruppe: Routen und Preise stehen auf jeder Seite dieser Website: 3 Stunden für €180 oder 6 Stunden für €235 pro Gruppe. Und der Guide, den Sie buchen, ist der Guide, der Sie trifft.',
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
          '您一个人出行，预算又紧。组费全由一个人出：私人导游 3 小时一个人是 €180，8 人满团每人只要 €22.50。这种情况，门票加语音导览更合适。',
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
          '值得的情况：2 到 8 人的团，第一次来，天数不多，又想真正看懂圣索菲亚、托普卡帕宫和老城。不值得的情况：一个人穷游，只冲着一个地点来的回头客，或者更喜欢没人带、自己闲逛。如果您属于前一种，本网站每一页都写明了路线和价格：3 小时 €180 或 6 小时 €235，按组收费。您订的导游，就是到时和您见面的导游。',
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
          'Tek başına ve kısıtlı bütçeyle geziyorsanız. Tüm grup ücreti tek kişiye kalır, Özel rehberle 3 saat tek başına €180, dolu 8 kişilik grupta kişi başı €22,50’ye karşı. Bilet alıp sesli rehber kiralamak sizin için daha hesaplı olur.',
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
          'Değer: 2–8 kişilik gruplar, ilk kez gelenler, günleri kısıtlı olup Ayasofya, Topkapı ve Eski Şehir’i gerçekten anlamak isteyenler. Değmez: tek başına bütçe gezginleri, tek bir yere yönelen tekrar ziyaretçileri ve rehbersiz dolaşmayı sevenler. İlk gruptansanız: rotalar ve fiyatlar bu sitenin her sayfasında yayınlanır: grup başına 3 saat €180 veya 6 saat €235, ve rezerve ettiğiniz rehber, sizinle buluşan rehberdir.',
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
       "Вы путешествуете один и с ограниченным бюджетом. Вся стоимость группы ложится на одного человека: 3 часа с частным гидом обойдутся в €180, тогда как в полной группе из 8 человек это €22,50 с каждого. Билет и аудиогид подойдут вам лучше.",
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
       "Стоит: группам от 2 до 8 человек, тем, кто приехал впервые, и всем, у кого мало дней и кто хочет по-настоящему понять Айя-Софию, Топкапы и Старый город. Не стоит: тем, кто путешествует один с ограниченным бюджетом, повторным гостям, которые идут в одно конкретное место, и тем, кто предпочитает бродить без гида. Если вы из первой категории, смотрите маршруты: цены опубликованы на каждой странице сайта, 3 часа за €180 или 6 часов за €235 за группу, а встретит вас именно тот гид, которого вы забронировали."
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
       "Vous voyagez seul avec un budget serré. Tout le tarif de groupe repose sur une seule personne : 3 heures avec un guide privé coûtent 180 € seul, contre 22,50 € par personne dans un groupe complet de 8. Un billet et un audioguide vous rendront davantage service.",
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
       "Ça vaut le coup : les groupes de 2 à 8, les visiteurs qui viennent pour la première fois, quiconque a peu de jours et veut que Sainte-Sophie, Topkapi et la vieille ville prennent vraiment sens. Ça ne vaut pas le coup : les voyageurs seuls au budget serré, les visiteurs qui reviennent pour un lieu précis, et quiconque préfère flâner sans guide. Si vous êtes dans le premier groupe, les parcours et les prix sont publiés sur chaque page de ce site : 3 heures pour €180 ou 6 heures pour €235 par groupe, et le guide que vous réservez est le guide qui vous accueille."
      ]
     }
    ]
  },
  faq: {
    en: [
      {
        q: 'How much does a private guide cost in Istanbul?',
        a: 'With BYZIST, we arrange these routes inside your private tour. Choose 3 hours for €180 or 6 hours for €235 per group of up to 8 guests. Entrance tickets are per person and separate.',
      },
      {
        q: 'Is the guide fee per person or per group?',
        a: 'Per group. One flat fee covers your whole private group of up to 8 guests, the per-person part of a day out is the entrance tickets, not the guiding.',
      },
      {
        q: 'Do I still pay for entrance tickets?',
        a: `Yes, guiding and entry are separate in Istanbul. Hagia Sophia tickets are €${T['hagia-sophia'].normal} per person (€${T['hagia-sophia'].fast} with skip-the-line), Topkapi Palace €${T.topkapi.normal} per person (€${T.topkapi.fast} fast-track) and the Basilica Cistern €${T['basilica-cistern'].normal} per person (€${T['basilica-cistern'].fast} with skip-the-line), Dolmabahçe Palace €${T.dolmabahce.normal} (€${T.dolmabahce.fast} fast-track). Skip-the-line tickets can be added when you book.`,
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
        a: 'Bei BYZIST stellen wir diese Routen in Ihrer privaten Tour zusammen. Wählen Sie 3 Stunden für €180 oder 6 Stunden für €235 pro Gruppe bis 8 Personen. Die Eintrittstickets sind pro Person und kommen hinzu.',
      },
      {
        q: 'Ist die Guide-Gebühr pro Person oder pro Gruppe?',
        a: 'Pro Gruppe. Ein Pauschalpreis deckt Ihre ganze private Gruppe von bis zu 8 Gästen. Pro Person zahlen Sie nur die Eintrittstickets, nicht die Führung.',
      },
      {
        q: 'Zahle ich die Eintrittstickets trotzdem?',
        a: `Ja, Führung und Eintritt sind in Istanbul getrennt. Hagia-Sophia-Tickets kosten €${T['hagia-sophia'].normal} pro Person (€${T['hagia-sophia'].fast} ohne Anstehen), der Topkapi-Palast €${T.topkapi.normal} pro Person (€${T.topkapi.fast} ohne Anstehen) und die Basilika-Zisterne €${T['basilica-cistern'].normal} pro Person (€${T['basilica-cistern'].fast} ohne Anstehen), Dolmabahçe-Palast €${T.dolmabahce.normal} (€${T.dolmabahce.fast} ohne Anstehen). Die Tickets ohne Anstehen können Sie bei der Buchung dazubuchen.`,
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
        a: '在 BYZIST，这些路线会安排进您的私人行程。请选择 3 小时 €180 或 6 小时 €235，每组最多 8 人。门票按人另计。',
      },
      {
        q: '导游费按人还是按组？',
        a: '按组算。一个价格覆盖您的整个团，最多 8 人。一天里按人算的只有门票，不是导游费。',
      },
      {
        q: '门票还要另付吗？',
        a: `是的，在伊斯坦布尔，讲解与门票是分开的。圣索菲亚门票每人 €${T['hagia-sophia'].normal}（免排队 €${T['hagia-sophia'].fast}），托普卡帕宫每人 €${T.topkapi.normal}（免排队 €${T.topkapi.fast}），地下水宫每人 €${T['basilica-cistern'].normal}（免排队 €${T['basilica-cistern'].fast}），多尔玛巴赫切宫 €${T.dolmabahce.normal}（免排队 €${T.dolmabahce.fast}）。预订时可加购免排队门票。`,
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
        a: 'BYZIST’te bu rotaları özel turunuzun içinde düzenleriz. En fazla 8 kişilik grubunuz için 3 saat €180 veya 6 saat €235 seçin. Giriş biletleri kişi başıdır ve ayrıdır.',
      },
      {
        q: 'Rehber ücreti kişi başı mı, grup başı mı?',
        a: 'Grup başı. Tek sabit ücret, en fazla 8 kişilik tüm özel grubunuzu kapsar, günün kişi başı tutan kısmı biletlerdir, rehberlik değil.',
      },
      {
        q: 'Giriş biletlerini yine de ödüyor muyum?',
        a: `Evet, İstanbul’da rehberlik ve giriş ayrıdır. Ayasofya biletleri kişi başı €${T['hagia-sophia'].normal} (hızlı girişle €${T['hagia-sophia'].fast}), Topkapı Sarayı kişi başı €${T.topkapi.normal} (hızlı giriş €${T.topkapi.fast}) ve Yerebatan Sarnıcı kişi başı €${T['basilica-cistern'].normal} (hızlı girişle €${T['basilica-cistern'].fast}), Dolmabahçe Sarayı €${T.dolmabahce.normal} (hızlı giriş €${T.dolmabahce.fast})’dır. Hızlı giriş biletleri rezervasyonda eklenebilir.`,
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
      "a": "В BYZIST мы организуем эти маршруты внутри вашего частного тура. Выберите 3 часа за €180 или 6 часов за €235 за группу до 8 гостей. Входные билеты оплачиваются с человека и отдельно.",
      "q": "Сколько стоит частный гид в Стамбуле?"
     },
     {
      "a": "За группу. Одна фиксированная цена покрывает всю вашу частную группу до 8 гостей. С человека в этот день оплачиваются только входные билеты, а не работа гида.",
      "q": "Стоимость гида: с человека или за группу?"
     },
     {
      "a": `Да, в Стамбуле услуги гида и вход оплачиваются отдельно. Айя-София: €${T['hagia-sophia'].normal} с человека (€${T['hagia-sophia'].fast} с проходом без очереди). Дворец Топкапы: €${T.topkapi.normal} с человека (€${T.topkapi.fast} без очереди). Цистерна Базилика: €${T['basilica-cistern'].normal} с человека (€${T['basilica-cistern'].fast} с проходом без очереди), дворец Долмабахче €${T.dolmabahce.normal} (€${T.dolmabahce.fast} без очереди). Билеты без очереди можно добавить при бронировании.`,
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
      "a": "Avec BYZIST, nous organisons ces parcours dans votre visite privée. Choisissez 3 heures pour €180 ou 6 heures pour €235 par groupe jusqu’à 8 personnes. Les billets d'entrée sont par personne et séparés.",
      "q": "Combien coûte un guide privé à Istanbul ?"
     },
     {
      "a": "Par groupe. Un prix forfaitaire couvre tout votre groupe privé de 8 invités maximum ; la part par personne d'une journée est les billets d'entrée, pas le guidage.",
      "q": "Les frais de guide sont-ils par personne ou par groupe ?"
     },
     {
      "a": `Oui, le guidage et l'entrée sont séparés à Istanbul. Les billets pour Sainte-Sophie sont à €${T['hagia-sophia'].normal} par personne (€${T['hagia-sophia'].fast} avec coupe-file), le palais de Topkapi à €${T.topkapi.normal} par personne (€${T.topkapi.fast} en coupe-file) et la Citerne Basilique à €${T['basilica-cistern'].normal} par personne (€${T['basilica-cistern'].fast} avec coupe-file), palais de Dolmabahçe €${T.dolmabahce.normal} (€${T.dolmabahce.fast} en coupe-file). Les billets coupe-file peuvent être ajoutés au moment de la réservation.`,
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
    en: 'The same private Istanbul tour, two ways to book: direct on BYZIST is priced per group for your chosen hours (3 hours €180 or 6 hours €235, no commission, 25% deposit, the guide himself on WhatsApp); platforms price per person and typically keep 25–30%. The maths, and when a platform is honestly better.',
    de: 'Dieselbe private Istanbul-Tour, zwei Buchungswege: Direkt bei BYZIST zahlen Sie pro Gruppe für Ihre gewählten Stunden (3 Stunden €180 oder 6 Stunden €235, keine Provision, 25% Anzahlung, der Guide selbst per WhatsApp). Plattformen rechnen pro Person und behalten typischerweise 25–30%. Hier die Rechnung, und die Fälle, in denen eine Plattform ehrlich besser ist.',
    zh: '同一趟伊斯坦布尔私人行程，两种预订方式：在 BYZIST 直接预订按组和所选时长收费（3 小时 €180 或 6 小时 €235，无佣金，25% 定金，导游本人通过 WhatsApp 回复）；平台按人计价，通常抽取 25–30%。这里有完整的账，以及平台什么时候确实更合适。',
    tr: 'Aynı özel İstanbul turunu iki yoldan alabilirsiniz: BYZIST’te doğrudan rezervasyon, seçtiğiniz saatler için grup başına fiyatlandırılır (3 saat €180 veya 6 saat €235, komisyon yok, %25 kapora, WhatsApp’ta rehberin kendisi); platformlar kişi başı ücret alır ve tipik olarak %25–30 keser. Hesap ortada; platformun ne zaman daha iyi olduğunu da dürüstçe yazdık.',
    ru: 'Один и тот же частный тур по Стамбулу, два способа бронирования. Напрямую на BYZIST цена берётся за группу и выбранные вами часы (3 часа за €180 или 6 часов за €235, без комиссии, депозит 25%, сам гид на связи в WhatsApp). Платформы берут цену с человека и обычно удерживают 25–30%. Покажем арифметику и честно скажем, когда платформа лучше.',
    "fr": "La même visite privée d'Istanbul, deux façons de réserver : en direct sur BYZIST, le prix est par groupe pour les heures que vous choisissez (3 heures pour €180 ou 6 heures pour €235, pas de commission, acompte de 25 %, le guide lui-même sur WhatsApp) ; les plateformes facturent par personne et gardent en général 25 à 30 %. Les chiffres, et quand une plateforme est honnêtement meilleure."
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
    en: 'Same guide, same tour, two very different receipts. Booking platforms like Viator and GetYourGuide are convenient, and they earn their cut, typically 25–30% of what you pay. Booking direct on this site removes that layer: one price per private group for your chosen 3 or 6 hours, a 25% deposit, and the guide himself answering your messages. This page shows the maths and, honestly, the cases where the platform is still the better choice.',
    de: 'Derselbe Guide, dieselbe Tour, zwei sehr unterschiedliche Rechnungen. Buchungsplattformen wie Viator und GetYourGuide sind bequem, und sie verdienen ihren Anteil: typischerweise 25–30% von dem, was Sie zahlen. Direkt auf dieser Website fällt diese Schicht weg: ein Preis pro privater Gruppe für Ihre gewählten 3 oder 6 Stunden, 25% Anzahlung und der Guide selbst, der Ihre Nachrichten beantwortet. Diese Seite zeigt die Rechnung und auch, ehrlich gesagt, die Fälle, in denen die Plattform trotzdem die bessere Wahl ist.',
    zh: '同一位导游，同一趟行程，账单却差很多。Viator、GetYourGuide 这类平台很方便，但要抽成，一般是您付款的 25% 到 30%。在本网站直接预订就省掉这一层：按组和所选 3 小时或 6 小时收费，付 25% 定金，回消息的是导游本人。本页把账算清楚，也会实话实说：什么情况下，平台反而更合适。',
    tr: 'Aynı rehber, aynı tur, iki çok farklı fatura. Viator ve GetYourGuide gibi rezervasyon platformları kullanışlıdır ve paylarını kazanırlar, tipik olarak ödediğinizin %25–30’u. Bu siteden doğrudan rezervasyon bu katmanı kaldırır: seçtiğiniz 3 veya 6 saat için özel grup başına tek fiyat, %25 kapora ve mesajlarınıza cevap veren rehberin kendisi. Bu sayfa hesabı gösterir; platformun hâlâ daha iyi seçim olduğu durumları da saklamadan yazar.',
    ru: 'Тот же гид и тот же тур, а чеки получаются очень разные. Платформы вроде Viator и GetYourGuide удобны, и свою долю они зарабатывают: обычно это 25–30% от того, что вы платите. При бронировании напрямую на этом сайте этого слоя нет: одна фиксированная цена за частную группу, депозит 25% и сам гид, который отвечает на ваши сообщения. На этой странице: арифметика и, честно, случаи, когда платформа всё же лучше.',
    "fr": "Même guide, même visite, deux reçus très différents. Les plateformes de réservation comme Viator et GetYourGuide sont pratiques, et elles gagnent leur part, en général 25 à 30 % de ce que vous payez. Réserver en direct sur ce site retire cette couche : un prix forfaitaire par groupe privé, un acompte de 25 %, et le guide lui-même répondant à vos messages. Cette page montre les chiffres et, honnêtement, les cas où la plateforme reste le meilleur choix."
  },
  sections: {
    en: [
      {
        heading: 'The two ways to buy the same tour',
        paras: [
          'Every BYZIST tour can be reached two ways. Direct: you book here, with the licensed operator behind the tours, Oligarch Tour, TÜRSAB A-Group licence No. 14998, and the price is the published per-group price for your chosen 3 or 6 hours, full stop. Through a platform: you book the guide’s listing inside a marketplace app, priced per person, with the platform keeping its commission and standing between you and the guide until the tour is confirmed.',
        ],
        bullets: [
          'Price basis: one fee per private group of up to 8 for your chosen 3 or 6 hours, against per-person pricing that multiplies with every traveller.',
          'Commission: 0% direct, against the 25–30% platforms typically keep from what you pay.',
          'Contact before the tour: WhatsApp with Ergin Karakoyun himself, against platform messaging that opens after booking.',
          'Payment: a 25% deposit confirms a direct booking, platforms typically take full payment upfront.',
          'Start and route: agreed with the guide, flexible on the day, against fixed slots and a fixed listing description.',
        ],
      },
      {
        heading: 'The maths for a group of four',
        paras: [
          'Platforms do not show you their commission, it is inside the price. So this table works backwards: it takes the direct per-group fee for the chosen hours and asks what a platform booking would have to charge in total for the guide to receive the same amount after a 25–30% cut. Per-person listings then divide that higher total by your group size:',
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
          'Preisbasis: ein Preis pro privater Gruppe von bis zu 8 für Ihre gewählten 3 oder 6 Stunden, gegenüber Preisen pro Person, die sich mit jedem Reisenden vervielfachen.',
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
          '计价方式：每组（最多 8 人）按所选 3 小时或 6 小时收费：对比按人计价，人数越多乘得越多。',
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
          'Fiyat esası: en fazla 8 kişilik özel grup için seçtiğiniz 3 veya 6 saate göre tek ücret, her gezginle çarpılan kişi başı fiyatlara karşı.',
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
          'Как считается цена: одна сумма за частную группу до 8 человек за выбранные вами 3 или 6 часов против цены с человека, которая умножается на каждого путешественника.',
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
        a: 'Structurally, yes. Direct prices here are per group for your chosen hours: 6 hours are €235 for up to 8 guests, €58.75 each in a group of four, with no commission layer. Platforms price per person and typically keep 25–30% of what you pay, so the same guide fee has to be recovered from a higher total.',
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
        a: 'Choose your route on this site, book 3 or 6 hours, confirm with a 25% deposit, and Ergin confirms personally on WhatsApp. Old City tours meet in front of the Four Seasons Hotel in Sultanahmet.',
      },
    ],
    de: [
      {
        q: 'Ist Direktbuchung günstiger als über Viator oder GetYourGuide?',
        a: 'Von der Struktur her ja. Die Preise hier gelten pro Gruppe für Ihre gewählten Stunden: 6 Stunden kosten €235 für bis zu 8 Gäste, €58,75 pro Person in einer Vierergruppe, ganz ohne Provisionsschicht. Plattformen rechnen pro Person und behalten typischerweise 25–30% Ihrer Zahlung. Dieselbe Guide-Gebühr muss also aus einer höheren Gesamtsumme gedeckt werden.',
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
        a: 'Wählen Sie hier Ihre Route, buchen Sie 3 oder 6 Stunden, bestätigen Sie mit einer Anzahlung von 25%, und Ergin bestätigt persönlich per WhatsApp. Die Altstadt-Touren starten vor dem Four Seasons Hotel in Sultanahmet.',
      },
    ],
    zh: [
      {
        q: '直接预订比通过 Viator 或 GetYourGuide 更便宜吗？',
        a: '从收费方式上看，是的。这里的价格按组和所选时长收费：6 小时 €235，最多 8 人，四人团每人 €58.75，中间没有任何佣金。平台按人收费，一般抽您付款的 25% 到 30%，同样的导游费只能从更高的总价里出。',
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
        a: '在本网站选择路线，预订 3 小时或 6 小时，以 25% 定金确认，Ergin 会通过 WhatsApp 亲自确认。老城行程在苏丹艾哈迈德四季酒店门前集合。',
      },
    ],
    tr: [
      {
        q: 'Doğrudan rezervasyon, Viator veya GetYourGuide üzerinden rezervasyondan daha mı ucuz?',
        a: 'Evet. Buradaki fiyatlar seçtiğiniz saatler için grup başınadır: 6 saat en fazla 8 kişi için €235, dört kişilik grupta kişi başı €58,75; arada komisyon alan kimse yok. Platformlar kişi başı ücret alır ve tipik olarak ödemenizin %25–30’unu keser; aynı rehber ücretinin daha yüksek bir toplamdan karşılanması gerekir.',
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
        a: 'Bu siteden rotanızı seçin, 3 veya 6 saat rezerve edin, %25 kapora ile onaylayın; Ergin WhatsApp’tan bizzat teyit eder. Eski Şehir turları Sultanahmet’te Four Seasons Hotel önünde buluşur.',
      },
    ],
    ru: [
      {
        q: 'Дешевле ли бронировать напрямую, чем через Viator или GetYourGuide?',
        a: 'По самой схеме, да. Цены здесь берутся за группу и выбранные вами часы: 6 часов стоят €235 для группы до 8 гостей, то есть €58,75 с человека в группе из четырёх, и никакого слоя комиссии нет. Платформы берут цену с человека и обычно удерживают 25–30% вашего платежа, поэтому та же стоимость гида должна покрываться из более высокой общей суммы.',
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
        a: 'Выберите маршрут на этом сайте, забронируйте 3 или 6 часов, подтвердите бронирование депозитом 25%, и Эргин подтвердит его лично в WhatsApp. Туры по Старому городу начинаются перед отелем Four Seasons в Султанахмете.',
      },
    ],
    "fr": [
     {
      "a": "Structurellement, oui. Les prix directs ici sont par groupe pour les heures que vous choisissez : 6 heures sont à €235 pour 8 invités maximum, soit €58,75 chacun dans un groupe de quatre, sans couche de commission. Les plateformes facturent par personne et gardent en général 25 à 30 % de ce que vous payez, si bien que les mêmes frais de guide doivent être récupérés sur un total plus élevé.",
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
      "a": "Choisissez votre parcours sur ce site, réservez 3 ou 6 heures, confirmez avec un acompte de 25 %, et Ergin confirme personnellement sur WhatsApp. Les visites de la vieille ville se retrouvent devant l'hôtel Four Seasons à Sultanahmet.",
      "q": "Comment réserver en direct ?"
     }
    ]
  },
};

export const COST_PAGE: GuidePageDef = {
  slug: 'how-much-does-a-private-tour-guide-in-istanbul-cost',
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
    en: 'How Much Does a Private Tour Guide in Istanbul Cost? | BYZIST',
    de: 'Was kostet ein privater Tourguide in Istanbul? | BYZIST',
    zh: '伊斯坦布尔私人导游多少钱？| BYZIST',
    tr: 'İstanbul’da Özel Tur Rehberi Ne Kadar? | BYZIST',
    ru: "Сколько стоит частный гид в Стамбуле? | BYZIST",
    "fr": "Combien coûte un guide privé à Istanbul ? | BYZIST"
  },
  seoDesc: {
    en: `A private guide in Istanbul costs €180 for 3 hours or €235 for 6 hours per group of up to 8 guests. We arrange these routes inside your chosen 3-hour or 6-hour private tour. Entrance tickets are separate: Hagia Sophia €${T['hagia-sophia'].normal}, Topkapi Palace €${T.topkapi.normal}, Basilica Cistern €${T['basilica-cistern'].normal}, Dolmabahçe Palace €${T.dolmabahce.normal} (€${T.dolmabahce.fast} fast-track).`,
    de: `Ein privater Guide in Istanbul kostet 180 € für 3 Stunden oder 235 € für 6 Stunden pro Gruppe von bis zu 8 Gästen. Diese Routen stellen wir in Ihrer gewählten privaten Tour über 3 oder 6 Stunden zusammen. Eintrittstickets sind extra: Hagia Sophia ${eur('de', T['hagia-sophia'].normal)}, Topkapi-Palast ${eur('de', T.topkapi.normal)}, Basilika-Zisterne ${eur('de', T['basilica-cistern'].normal)}, Dolmabahçe-Palast ${eur('de', T.dolmabahce.normal)} (${eur('de', T.dolmabahce.fast)} ohne Anstehen).`,
    zh: `伊斯坦布尔私人导游 3 小时 €180，6 小时 €235，按组收费，最多 8 人。这些路线会安排进您选择的 3 小时或 6 小时私人行程。门票另计：圣索菲亚 €${T['hagia-sophia'].normal}，托普卡帕宫 €${T.topkapi.normal}，地下水宫 €${T['basilica-cistern'].normal}，多尔玛巴赫切宫 €${T.dolmabahce.normal}（免排队 €${T.dolmabahce.fast}）。`,
    tr: `İstanbul’da özel rehber 3 saat 180 €, 6 saat 235 €, en fazla 8 kişilik grup başına. Bu rotalar, seçtiğiniz 3 saatlik veya 6 saatlik özel turun içinde düzenlenir. Giriş biletleri ayrı: Ayasofya ${eur('tr', T['hagia-sophia'].normal)}, Topkapı Sarayı ${eur('tr', T.topkapi.normal)}, Yerebatan Sarnıcı ${eur('tr', T['basilica-cistern'].normal)}, Dolmabahçe Sarayı ${eur('tr', T.dolmabahce.normal)} (hızlı giriş ${eur('tr', T.dolmabahce.fast)}).`,
    ru: `Частный гид в Стамбуле стоит €180 за 3 часа или €235 за 6 часов за группу до 8 гостей. Эти маршруты мы организуем внутри выбранного вами частного тура на 3 или 6 часов. Входные билеты оплачиваются отдельно: Айя-София ${eur('ru', T['hagia-sophia'].normal)}, дворец Топкапы ${eur('ru', T.topkapi.normal)}, Цистерна Базилика ${eur('ru', T['basilica-cistern'].normal)}, дворец Долмабахче ${eur('ru', T.dolmabahce.normal)} (${eur('ru', T.dolmabahce.fast)} без очереди).`,
    "fr": `Un guide privé à Istanbul coûte 180 € pour 3 heures ou 235 € pour 6 heures par groupe de 8 invités maximum. Nous organisons ces parcours dans la visite privée de 3 ou 6 heures que vous choisissez. Les billets d'entrée sont séparés : Sainte-Sophie ${eur('fr', T['hagia-sophia'].normal)}, palais de Topkapi ${eur('fr', T.topkapi.normal)}, Citerne Basilique ${eur('fr', T['basilica-cistern'].normal)}, palais de Dolmabahçe ${eur('fr', T.dolmabahce.normal)} (${eur('fr', T.dolmabahce.fast)} en coupe-file).`
  },
  h1: {
    en: 'How Much Does a Private Tour Guide in Istanbul Cost?',
    de: 'Was kostet ein privater Tourguide in Istanbul?',
    zh: '伊斯坦布尔私人导游多少钱？',
    tr: 'İstanbul’da Özel Tur Rehberi Ne Kadar?',
    ru: "Сколько стоит частный гид в Стамбуле?",
    "fr": "Combien coûte un guide privé à Istanbul ?"
  },
  crumbLabel: {
    en: 'Private Guide Cost',
    de: 'Kosten privater Guide',
    zh: '私人导游费用',
    tr: 'Özel Rehber Ücreti',
    ru: "Стоимость частного гида",
    "fr": "Prix d'un guide privé"
  },
  intro: {
    en: 'Short answer: with BYZIST, a private guide costs €180 for 3 hours or €235 for 6 hours, for your whole group of up to 8 guests, not per person. We arrange these routes inside your chosen 3-hour or 6-hour private tour, and the private Bosphorus yacht is €500, or €700 for the luxury yacht with drinks included. Entrance tickets are always separate, and this page shows the full bill, line by line.',
    de: 'Die kurze Antwort: Bei BYZIST kostet ein privater Guide 180 € für 3 Stunden oder 235 € für 6 Stunden, für Ihre ganze Gruppe von bis zu 8 Gästen, nicht pro Person. Diese Routen stellen wir in Ihrer gewählten privaten Tour über 3 oder 6 Stunden zusammen, die private Bosporus-Yacht kostet 500 €, die Luxus-Yacht mit Getränken 700 €. Die Eintrittstickets sind immer extra, und diese Seite zeigt die ganze Rechnung, Zeile für Zeile.',
    zh: '简单说：在 BYZIST，私人导游 3 小时 €180，6 小时 €235，按组收费，最多 8 人，不是按人头算。这些路线会安排进您选择的 3 小时或 6 小时私人行程，博斯普鲁斯私人游艇 €500，含饮品的豪华游艇 €700。门票永远另算，本页把整笔账逐项列出来。',
    tr: 'Kısa cevap: BYZIST’te özel rehber 3 saat 180 €, 6 saat 235 €, kişi başı değil, en fazla 8 kişilik grubunuzun tamamı için. Bu rotalar, seçtiğiniz 3 saatlik veya 6 saatlik özel turun içinde düzenlenir; özel Boğaz yatı 500 €, içecekler dahil lüks yat 700 €. Giriş biletleri her zaman ayrıdır ve bu sayfa hesabın tamamını satır satır gösterir.',
    ru: "Короткий ответ: в BYZIST частный гид стоит €180 за 3 часа или €235 за 6 часов за всю вашу группу до 8 гостей, а не с человека. Эти маршруты мы организуем внутри выбранного вами частного тура на 3 или 6 часов, а частная яхта на Босфоре стоит €500, а яхта класса люкс с напитками стоит €700. Входные билеты всегда оплачиваются отдельно, и на этой странице весь счёт расписан построчно.",
    "fr": "Réponse courte : avec BYZIST, un guide privé coûte 180 € pour 3 heures ou 235 € pour 6 heures, pour tout votre groupe de 8 invités maximum, pas par personne. Nous organisons ces parcours dans la visite privée de 3 ou 6 heures que vous choisissez, et le yacht privé sur le Bosphore est à 500 €, ou 700 € pour le yacht de luxe avec boissons incluses. Les billets d'entrée sont toujours séparés, et cette page montre l'addition complète, ligne par ligne."
  },
  sections: {
    en: [
      {
        heading: 'What a private guide costs in Istanbul',
        paras: [
          'A private guide here costs €180 for 3 hours or €235 for 6 hours, for your whole group of up to 8 guests. We arrange the routes from the tour pages inside those chosen hours. The private Bosphorus yacht is €500, or €700 for the luxury yacht with drinks included.',
          'The food tour is the one exception to the flat fee: it is a 3-hour block of your private tour, and the optional tasting package is €49 per person. The Topkapi night tour is priced on request, and the traditional handicrafts presentation is free.',
        ],
      },
      {
        heading: 'What the price includes, and what it does not',
        paras: [
          'The guiding fee buys the guide, not the day out. Here is the line, exactly as it stands on every tour page:',
        ],
        bullets: [
          'Included: a licensed professional guide, Ergin Karakoyun, for the hours you book, route planning before you arrive, and the meeting in front of the Four Seasons Hotel in Sultanahmet for Old City tours.',
          'Hotel pickup: available for €25 per group, not per person.',
          `Not included: entrance tickets. Hagia Sophia €${T['hagia-sophia'].normal} per person, Topkapi Palace €${T.topkapi.normal} per person, Basilica Cistern €${T['basilica-cistern'].normal} per person, Dolmabahçe Palace €${T.dolmabahce.normal} (€${T.dolmabahce.fast} fast-track). Ticket prices checked against the official operators on 18 December 2026: Hagia Sophia visitor area (Ministry of Culture and Tourism), Topkapi Palace and Dolmabahçe Palace tickets (Milli Saraylar, millisaraylar.gov.tr), Basilica Cistern (Istanbul Metropolitan Municipality culture company, yerebatan.com).`,
          'Not included: a private vehicle or a boat, unless you book the yacht, plus meals and drinks, public transport fares, and anything you buy in the markets.',
          'Not included: tips. Gratuities are at your own discretion, on every tour on this site.',
        ],
      },
      {
        heading: 'How group size changes the price per person',
        paras: [
          'The guiding fee never changes with group size, so the cost per person falls as the group grows. 6 hours are €235 whether you are two people or eight: €117.50 each for two, €29.38 each for eight. 3 hours are €180, or €22.50 each in a full group of eight.',
          'That is why comparing a private guide with a group tour means comparing the whole bill, not the headline fee. A group tour charges every head, so four people pay four tickets. A private guide charges once, and the tickets are the only part that multiplies.',
        ],
      },
      {
        heading: 'Why two quotes for the same day can look so different',
        paras: [
          'Two quotes can both be honest and still differ by hundreds of euros, because they rarely describe the same thing. Before you compare numbers, check five lines in each quote:',
        ],
        bullets: [
          'Hours: 3 hours and 6 hours are different days, and a quote that does not state its hours cannot be compared with one that does.',
          'Per group or per person: a per-person price multiplies with every traveller, a per-group price does not. Ask which one it is.',
          'Tickets in or out: a quote that includes Topkapi and Hagia Sophia tickets can look expensive next to a guide-only price, until you add the tickets yourself.',
          'Vehicle: a day that crosses the city needs a car or a boat, and that is a separate line, not part of the guiding fee.',
          'The same guide all day: ask whether the person you book is the person who guides you, or whether the day is handed over halfway through.',
        ],
      },
      {
        heading: 'The verdict: what to book, and how',
        paras: [
          'For a first visit with one day, 6 hours at €235 is the straightforward choice: Hagia Sophia, the Blue Mosque, the Hippodrome, Topkapi Palace and the Grand Bazaar in one guided route, with tickets on top. For a short stop or a first orientation, 3 hours at €180 covers Hagia Sophia, the Blue Mosque and the Hippodrome. If you know exactly which building you want, choose that route and book the hours you need.',
          'To get an exact price, send your dates, how many people are coming, and what you most want to see, on WhatsApp. A 25% deposit confirms the booking, Ergin confirms personally, and Old City tours meet in front of the Four Seasons Hotel in Sultanahmet. The guide you book is the guide who meets you.',
        ],
      },
    ],
    de: [
      {
        heading: 'Was ein privater Guide in Istanbul kostet',
        paras: [
          'Ein privater Guide kostet hier 180 € für 3 Stunden oder 235 € für 6 Stunden, für Ihre ganze Gruppe von bis zu 8 Gästen. Die Routen von den Tourenseiten stellen wir in diesen gewählten Stunden zusammen. Die private Bosporus-Yacht kostet 500 €, die Luxus-Yacht mit Getränken 700 €.',
          'Die Foodtour ist die einzige Ausnahme von der Pauschale: Sie ist ein 3-Stunden-Block Ihrer privaten Tour, und das optionale Verkostungspaket kostet 49 € pro Person. Die Topkapi-Nachttour wird auf Anfrage bepreist, und die traditionelle Handwerkspräsentation ist kostenlos.',
        ],
      },
      {
        heading: 'Was der Preis enthält, und was nicht',
        paras: [
          'Die Gebühr kauft den Guide, nicht den ganzen Tag. Hier ist die Linie, genau wie sie auf jeder Tour-Seite steht:',
        ],
        bullets: [
          'Enthalten: ein lizenzierter Guide, Ergin Karakoyun, für die Stunden, die Sie buchen, Routenplanung vor Ihrer Ankunft und der Treffpunkt vor dem Four Seasons Hotel in Sultanahmet für Altstadt-Touren.',
          'Hotelabholung: möglich für 25 € pro Gruppe, nicht pro Person.',
          `Nicht enthalten: Eintrittstickets. Hagia Sophia ${eur('de', T['hagia-sophia'].normal)} pro Person, Topkapi-Palast ${eur('de', T.topkapi.normal)} pro Person, Basilika-Zisterne ${eur('de', T['basilica-cistern'].normal)} pro Person, Dolmabahçe-Palast ${eur('de', T.dolmabahce.normal)} (${eur('de', T.dolmabahce.fast)} ohne Anstehen). Die Ticketpreise wurden am 18. Dezember 2026 bei den offiziellen Betreibern geprüft: Besucherbereich der Hagia Sophia (Kultur- und Tourismusministerium), Tickets Topkapi-Palast und Dolmabahçe-Palast (Milli Saraylar, millisaraylar.gov.tr), Basilika-Zisterne (Kulturgesellschaft der Stadt Istanbul, yerebatan.com).`,
          'Nicht enthalten: ein privates Fahrzeug oder ein Boot, außer Sie buchen die Yacht, dazu Essen und Getränke, Fahrkarten für öffentliche Verkehrsmittel und alles, was Sie auf den Märkten kaufen.',
          'Nicht enthalten: Trinkgeld. Ob und wie viel Sie Ihrem Guide geben, liegt bei Ihnen, auf jeder Tour dieser Website.',
        ],
      },
      {
        heading: 'Wie die Gruppengröße den Preis pro Person ändert',
        paras: [
          'Die Gebühr ändert sich mit der Gruppengröße nicht, also fällt der Preis pro Person, je größer die Gruppe wird. 6 Stunden kosten 235 €, ob Sie zu zweit oder zu acht sind: 117,50 € pro Person zu zweit, 29,38 € pro Person zu acht. 3 Stunden kosten 180 €, in einer vollen Achtergruppe 22,50 € pro Person.',
          'Deshalb vergleicht man einen privaten Guide mit einer Gruppentour über die ganze Rechnung, nicht über die Gebühr in der Schlagzeile. Eine Gruppentour rechnet jeden Kopf ab, vier Personen zahlen also vier Tickets. Ein privater Guide rechnet einmal, und nur die Tickets vervielfachen sich.',
        ],
      },
      {
        heading: 'Warum zwei Angebote für denselben Tag so unterschiedlich aussehen können',
        paras: [
          'Zwei Angebote können beide ehrlich sein und sich trotzdem um Hunderte Euro unterscheiden, weil sie selten dasselbe beschreiben. Prüfen Sie vor dem Vergleich fünf Zeilen in jedem Angebot:',
        ],
        bullets: [
          'Stunden: 3 Stunden und 6 Stunden sind unterschiedliche Tage, und ein Angebot ohne Stundenzahl lässt sich mit keinem vergleichen, das eine nennt.',
          'Pro Gruppe oder pro Person: Ein Preis pro Person vervielfacht sich mit jedem Reisenden, ein Preis pro Gruppe nicht. Fragen Sie, welcher es ist.',
          'Tickets drin oder draußen: Ein Angebot mit Topkapi- und Hagia-Sophia-Tickets kann neben einem reinen Guide-Preis teuer wirken, bis Sie die Tickets selbst dazurechnen.',
          'Fahrzeug: Ein Tag, der die Stadt durchquert, braucht ein Auto oder ein Boot, und das ist eine eigene Zeile, kein Teil der Guide-Gebühr.',
          'Derselbe Guide den ganzen Tag: Fragen Sie, ob die Person, die Sie buchen, auch die Person ist, die Sie führt, oder ob der Tag zwischendurch übergeben wird.',
        ],
      },
      {
        heading: 'Das Fazit: was buchen, und wie',
        paras: [
          'Für einen ersten Besuch mit einem Tag sind 6 Stunden für 235 € die klare Wahl: Hagia Sophia, Blaue Moschee, Hippodrom, Topkapi-Palast und Großer Basar auf einer geführten Route, Tickets kommen dazu. Für einen kurzen Stopp oder eine erste Orientierung decken 3 Stunden für 180 € Hagia Sophia, Blaue Moschee und Hippodrom ab. Wenn Sie genau wissen, welches Gebäude Sie sehen möchten, wählen Sie diese Route und buchen Sie die Stunden, die Sie brauchen.',
          'Für einen genauen Preis schicken Sie uns Ihre Daten, wie viele Personen kommen und was Sie am liebsten sehen möchten, per WhatsApp. Eine Anzahlung von 25% bestätigt die Buchung, Ergin bestätigt persönlich, und die Altstadt-Touren starten vor dem Four Seasons Hotel in Sultanahmet. Der Guide, den Sie buchen, ist der Guide, der Sie trifft.',
        ],
      },
    ],
    zh: [
      {
        heading: '伊斯坦布尔私人导游的价格',
        paras: [
          '这里的私人导游 3 小时 €180，6 小时 €235，按组收费，最多 8 人。行程页上的路线会安排进您选择的时长。博斯普鲁斯私人游艇 €500，含饮品的豪华游艇 €700。',
          '美食之旅是按组收费的唯一例外：它是您私人行程里的 3 小时整段，可选品尝套餐每人 €49。托普卡帕宫夜游价格面议，传统手工艺展示免费。',
        ],
      },
      {
        heading: '价格包含什么，不包含什么',
        paras: [
          '导游费买的是导游，不是整天的开销。具体如下，和每个行程页面上写的一样：',
        ],
        bullets: [
          '包含：持证专业导游 Ergin Karakoyun，按您预订的小时数服务；出发前规划路线；老城行程在苏丹艾哈迈德区四季酒店门前集合。',
          '酒店接送：每组 €25，不按人收。',
          `不包含：门票。圣索菲亚每人 €${T['hagia-sophia'].normal}，托普卡帕宫每人 €${T.topkapi.normal}，地下水宫每人 €${T['basilica-cistern'].normal}，多尔玛巴赫切宫 €${T.dolmabahce.normal}（免排队 €${T.dolmabahce.fast}）。门票价格已于 2026 年 12 月 18 日对照官方运营方核实：圣索菲亚参观区（文化和旅游部）、托普卡帕宫和多尔玛巴赫切宫门票（Milli Saraylar，millisaraylar.gov.tr）、地下水宫（伊斯坦布尔市文化公司，yerebatan.com）。`,
          '不包含：私人车辆或船（游艇除外），以及餐饮、公共交通票价、在市场上买的东西。',
          '不包含：小费。本网站所有行程价格均不含小费，给不给、给多少由您决定。',
        ],
      },
      {
        heading: '人数多少如何改变每人价格',
        paras: [
          '导游费不随人数变，所以人越多，每人越便宜。6 小时 €235，两个人还是八个人都一样：两人每人 €117.50，八人每人 €29.38。3 小时 €180，八人满团每人 €22.50。',
          '所以拿私人导游和跟团游比，要比整笔账，不能只比标价。跟团游按人收费，四个人就付四张票。私人导游只收一次，只有门票会跟着人数变。',
        ],
      },
      {
        heading: '为什么同一天的两份报价能差这么多',
        paras: [
          '两份报价都可能是实话，价格却能差几百欧元，因为它们说的往往不是同一件事。比较价格之前，先核对每份报价里的五项：',
        ],
        bullets: [
          '小时数：3 小时和 6 小时是完全不同的两天。不写小时数的报价，没法和写了小时数的报价比。',
          '按组还是按人：按人收费会跟着人数翻倍，按组收费不会。先问清楚是哪一种。',
          '门票包不包：含托普卡帕宫和圣索菲亚门票的报价，看起来可能比只含导游的贵，等您自己加上门票再算。',
          '车辆：跨城的一天需要车或船，那是单独的一项，不在导游费里。',
          '全天是不是同一位导游：问清楚，您订的人是不是带您走完全程的人，还是中途会换人。',
        ],
      },
      {
        heading: '结论：订什么，怎么订',
        paras: [
          '第一次来，只有一天，6 小时 €235 是最直接的选择：圣索菲亚、蓝色清真寺、竞技场、托普卡帕宫和大巴扎，由导游带着走完，门票另计。时间不多、想先看个大概，3 小时 €180 可以走完圣索菲亚、蓝色清真寺和竞技场。如果您已经想好要看哪座建筑，就选择那条路线，并预订您需要的时长。',
          '要拿到确切价格，请在 WhatsApp 上告诉我们您的日期、人数和最想看的地方。付 25% 定金确认预订，Ergin 会亲自确认。老城行程在苏丹艾哈迈德区四季酒店门前集合。您订的导游，就是到时和您见面的导游。',
        ],
      },
    ],
    tr: [
      {
        heading: 'İstanbul’da özel rehber ne kadara gelir',
        paras: [
          'Burada özel rehber 3 saat 180 €, 6 saat 235 €, en fazla 8 kişilik grubunuzun tamamı için. Tur sayfalarındaki rotalar, seçtiğiniz saatlerin içinde düzenlenir. Özel Boğaz yatı 500 €, içecekler dahil lüks yat 700 €.',
          'Düz ücretin tek istisnası yemek turudur: özel turunuzda 3 saatlik bir bloktur ve isteğe bağlı tadım paketi kişi başı 49 €’dur. Topkapı gece turu fiyatı sorularak verilir, geleneksel el sanatları sunumu ücretsizdir.',
        ],
      },
      {
        heading: 'Fiyata neler dahil, neler değil',
        paras: [
          'Rehberlik ücreti rehberi kapsar, günün tamamını değil. Durum, her tur sayfasında yazdığı gibidir:',
        ],
        bullets: [
          'Dahil: rezerve ettiğiniz saatler için lisanslı profesyonel rehber Ergin Karakoyun, gelmeden önce rota planlaması ve Eski Şehir turlarında Sultanahmet’te Four Seasons Hotel önünde buluşma.',
          'Otelden alma: grup başına 25 €, kişi başı değil.',
          `Dahil değil: giriş biletleri. Ayasofya kişi başı ${eur('tr', T['hagia-sophia'].normal)}, Topkapı Sarayı kişi başı ${eur('tr', T.topkapi.normal)}, Yerebatan Sarnıcı kişi başı ${eur('tr', T['basilica-cistern'].normal)}, Dolmabahçe Sarayı ${eur('tr', T.dolmabahce.normal)} (hızlı giriş ${eur('tr', T.dolmabahce.fast)}). Bilet fiyatları 18 Aralık 2026 tarihinde resmî işletmecilerden kontrol edildi: Ayasofya ziyaret alanı (Kültür ve Turizm Bakanlığı), Topkapı Sarayı ve Dolmabahçe Sarayı biletleri (Millî Saraylar, millisaraylar.gov.tr), Yerebatan Sarnıcı (İstanbul Büyükşehir Belediyesi kültür şirketi, yerebatan.com).`,
          'Dahil değil: yatı rezerve etmediyseniz özel araç veya tekne; yemek ve içecekler, toplu taşıma biletleri ve çarşılarda aldıklarınız.',
          'Dahil değil: bahşiş. Bu sitedeki hiçbir tur fiyatına bahşiş dahil değildir, verip vermemek size kalmış.',
        ],
      },
      {
        heading: 'Grup büyüklüğü kişi başı fiyatı nasıl değiştirir',
        paras: [
          'Rehberlik ücreti grup büyüklüğüne göre değişmez, o yüzden grup büyüdükçe kişi başı maliyet düşer. 6 saat 235 €, ister iki kişi ister sekiz kişi olun: iki kişide kişi başı 117,50 €, sekiz kişide kişi başı 29,38 €. 3 saat 180 €, dolu sekiz kişilik grupta kişi başı 22,50 €.',
          'Özel rehberi grup turuyla karşılaştırırken bu yüzden manşetteki ücrete değil, hesabın tamamına bakmak gerekir. Grup turu herkesten ücret alır, dört kişi dört bilet öder. Özel rehber bir kez ücret alır ve yalnızca biletler kişi sayısıyla çarpılır.',
        ],
      },
      {
        heading: 'Aynı gün için iki teklif neden bu kadar farklı görünebilir',
        paras: [
          'İki teklif de dürüst olabilir ve yine de yüzlerce euro fark edebilir, çünkü çoğu zaman aynı şeyi anlatmazlar. Rakamları karşılaştırmadan önce her teklifte beş satıra bakın:',
        ],
        bullets: [
          'Saat: 3 saat ile 6 saat farklı günlerdir ve saat yazmayan bir teklif, saat yazanla karşılaştırılamaz.',
          'Grup başına mı kişi başı mı: kişi başı fiyat her yolcuyla çarpılır, grup başına fiyat çarpılmaz. Hangisi olduğunu sorun.',
          'Biletler dahil mi: Topkapı ve Ayasofya biletlerini içeren bir teklif, yalnızca rehberlik içeren fiyatın yanında pahalı görünebilir, ta ki biletleri kendiniz ekleyene kadar.',
          'Araç: şehri kat eden bir gün araba veya tekne ister ve bu, rehberlik ücretinin değil, ayrı bir satırın konusudur.',
          'Gün boyu aynı rehber mi: rezerve ettiğiniz kişinin sizi gezdirecek kişi olup olmadığını, yoksa günün yarısında devir yapılıp yapılmadığını sorun.',
        ],
      },
      {
        heading: 'Sonuç: ne rezerve etmeli, nasıl',
        paras: [
          'İlk kez geliyorsanız ve bir gününüz varsa, 6 saat 235 € en açık seçimdir: Ayasofya, Sultanahmet Camii, Hipodrom, Topkapı Sarayı ve Kapalıçarşı rehberli bir rotada gezilir, biletler ayrıca ödenir. Kısa bir durak veya ilk tanışma için 3 saat 180 €, Ayasofya, Sultanahmet Camii ve Hipodrom’u kapsar. Hangi yapıyı görmek istediğinizi biliyorsanız, o rotayı seçin ve ihtiyacınız olan saatleri rezerve edin.',
          'Net bir fiyat için tarihlerinizi, kaç kişi geleceğinizi ve en çok ne görmek istediğinizi WhatsApp’tan yazın. %25 kapora rezervasyonu onaylar, Ergin bizzat teyit eder ve Eski Şehir turları Sultanahmet’te Four Seasons Hotel önünde buluşur. Rezerve ettiğiniz rehber, sizinle buluşan rehberdir.',
        ],
      },
    ],
    ru: [
     {
      "heading": "Сколько стоит частный гид в Стамбуле",
      "paras": [
       "Частный гид здесь стоит €180 за 3 часа или €235 за 6 часов за всю вашу группу до 8 гостей. Маршруты со страниц туров мы организуем внутри выбранных вами часов. Частная яхта на Босфоре стоит €500, а яхта класса люкс с напитками: €700.",
       "Единственное исключение из фиксированной цены: гастрономический тур. Это блок на 3 часа в вашем частном туре, а необязательный дегустационный пакет стоит €49 с человека. Ночной тур по Топкапы оплачивается по запросу, а презентация традиционных ремёсел бесплатна."
      ]
     },
     {
      "heading": "Что входит в цену, а что нет",
      "paras": [
       "Вы платите за гида, а не за весь день. Вот расклад, ровно так, как он написан на каждой странице тура:"
      ],
      "bullets": [
       "Включено: лицензированный профессиональный гид Эргин Каракоюн на те часы, которые вы забронировали, планирование маршрута до вашего приезда и встреча перед отелем Four Seasons в Султанахмете для туров по Старому городу.",
       "Встреча в отеле: €25 за группу, а не с человека.",
       `Не включено: входные билеты. Айя-София: ${eur('ru', T['hagia-sophia'].normal)} с человека, дворец Топкапы: ${eur('ru', T.topkapi.normal)} с человека, Цистерна Базилика: ${eur('ru', T['basilica-cistern'].normal)} с человека, дворец Долмабахче ${eur('ru', T.dolmabahce.normal)} (${eur('ru', T.dolmabahce.fast)} без очереди). Цены на билеты проверены у официальных операторов 18 декабря 2026 года: гостевая зона Айя-Софии (Министерство культуры и туризма), билеты во дворцы Топкапы и Долмабахче (Milli Saraylar, millisaraylar.gov.tr), Цистерна Базилика (культурная компания мэрии Стамбула, yerebatan.com).`,
       "Не включено: личный транспорт или лодка, если вы не бронируете яхту, а также еда и напитки, билеты на общественный транспорт и всё, что вы купите на рынках.",
       "Не включено: чаевые. Чаевые не входят ни в одну цену тура на этом сайте, давать их гиду или нет, решать только вам."
      ]
     },
     {
      "heading": "Как размер группы меняет цену с человека",
      "paras": [
       "Плата за гида от размера группы не зависит, поэтому с человека выходит дешевле, когда группа больше. 6 часов стоят €235, вас двое или восемь: это €117,50 с человека на двоих и €29,38 с человека, если вас восемь. 3 часа стоят €180, а в полной группе из восьми: €22,50 с человека.",
       "Поэтому частного гида с групповым туром нужно сравнивать по всему счёту, а не по цифре в заголовке. В групповом туре платят с каждого человека, четверо платят за четыре билета. Частный гид берёт плату один раз, и только билеты умножаются на число людей."
      ]
     },
     {
      "heading": "Почему два предложения на один и тот же день могут так отличаться",
      "paras": [
       "Два предложения могут быть честными и всё равно различаться на сотни евро, потому что обычно описывают разное. Прежде чем сравнивать цифры, проверьте в каждом предложении пять строк:"
      ],
      "bullets": [
       "Часы: 3 часа и 6 часов: это разные дни, а предложение без указания часов нельзя сравнить с тем, где часы указаны.",
       "За группу или с человека: цена с человека умножается на каждого путешественника, а цена за группу нет. Спросите, какая именно.",
       "Билеты включены или нет: предложение с билетами в Топкапы и Айя-Софию может выглядеть дорогим рядом с ценой только за гида, пока вы сами не добавите билеты.",
       "Транспорт: день, который пересекает город, требует машину или лодку, и это отдельная строка, а не часть платы за гида.",
       "Один и тот же гид на весь день: спросите, будет ли вас вести тот человек, которого вы забронировали, или день передадут кому-то на полпути."
      ]
     },
     {
      "heading": "Вердикт: что бронировать и как",
      "paras": [
       "Если вы приехали впервые и у вас один день, 6 часов за €235: самый прямой выбор. Айя-София, Голубая мечеть, Ипподром, дворец Топкапы и Гранд-базар на одном маршруте с гидом, а билеты оплачиваются отдельно. Для короткой остановки или первого знакомства 3 часа за €180 охватывают Айя-Софию, Голубую мечеть и Ипподром. Если вы точно знаете, какое здание хотите увидеть, выберите этот маршрут и забронируйте нужные часы.",
       "Чтобы узнать точную цену, напишите в WhatsApp ваши даты, сколько человек едет и что вы хотите увидеть больше всего. Депозит 25% подтверждает бронирование, Эргин подтверждает его лично, а туры по Старому городу начинаются перед отелем Four Seasons в Султанахмете. Встретит вас именно тот гид, которого вы забронировали."
      ]
     }
    ],
    "fr": [
     {
      "heading": "Combien coûte un guide privé à Istanbul",
      "paras": [
       "Un guide privé coûte ici 180 € pour 3 heures ou 235 € pour 6 heures, pour tout votre groupe de 8 invités maximum. Nous organisons les parcours des pages de visite dans ces heures choisies. Le yacht privé sur le Bosphore est à 500 €, ou 700 € pour le yacht de luxe avec boissons incluses.",
       "La visite gastronomique est la seule exception au tarif forfaitaire : c'est un bloc de 3 heures dans votre visite privée, et le forfait dégustation optionnel est à 49 € par personne. La visite nocturne de Topkapi est tarifée sur demande, et la présentation d'artisanat traditionnel est gratuite."
      ]
     },
     {
      "heading": "Ce que le prix comprend, et ce qu'il ne comprend pas",
      "paras": [
       "Les frais de guide paient le guide, pas la journée entière. Voici le détail, exactement comme il est écrit sur chaque page de visite :"
      ],
      "bullets": [
       "Compris : un guide professionnel agréé, Ergin Karakoyun, pour les heures que vous réservez, la planification de l'itinéraire avant votre arrivée, et le rendez-vous devant l'hôtel Four Seasons à Sultanahmet pour les visites de la vieille ville.",
       "Prise en charge à l'hôtel : disponible pour 25 € par groupe, pas par personne.",
       `Non compris : les billets d'entrée. Sainte-Sophie ${eur('fr', T['hagia-sophia'].normal)} par personne, palais de Topkapi ${eur('fr', T.topkapi.normal)} par personne, Citerne Basilique ${eur('fr', T['basilica-cistern'].normal)} par personne, palais de Dolmabahçe ${eur('fr', T.dolmabahce.normal)} (${eur('fr', T.dolmabahce.fast)} en coupe-file). Prix des billets vérifiés auprès des exploitants officiels le 18 décembre 2026 : espace visiteur de Sainte-Sophie (ministère de la Culture et du Tourisme), billets des palais de Topkapi et de Dolmabahçe (Milli Saraylar, millisaraylar.gov.tr), Citerne Basilique (société culturelle de la municipalité d'Istanbul, yerebatan.com).`,
       "Non compris : un véhicule privé ou un bateau, sauf si vous réservez le yacht, ainsi que les repas et boissons, les titres de transport en commun, et tout ce que vous achetez dans les marchés.",
       "Non compris : les pourboires. Les pourboires ne sont inclus dans aucun prix de visite sur ce site, et c'est à vous de décider d'en donner à votre guide."
      ]
     },
     {
      "heading": "Comment la taille du groupe change le prix par personne",
      "paras": [
       "Les frais de guide ne changent jamais avec la taille du groupe, donc le coût par personne baisse à mesure que le groupe grandit. 6 heures sont à 235 €, que vous soyez deux ou huit : 117,50 € chacun pour deux, 29,38 € chacun pour huit. 3 heures sont à 180 €, soit 22,50 € chacun dans un groupe complet de huit.",
       "C'est pourquoi comparer un guide privé à une visite de groupe, c'est comparer l'addition entière, pas les frais affichés. Une visite de groupe facture chaque tête, donc quatre personnes paient quatre billets. Un guide privé facture une fois, et seuls les billets se multiplient."
      ]
     },
     {
      "heading": "Pourquoi deux devis pour la même journée peuvent sembler si différents",
      "paras": [
       "Deux devis peuvent être honnêtes tous les deux et pourtant différer de centaines d'euros, parce qu'ils décrivent rarement la même chose. Avant de comparer les chiffres, vérifiez cinq lignes dans chaque devis :"
      ],
      "bullets": [
       "Les heures : 3 heures et 6 heures sont des journées différentes, et un devis qui n'indique pas ses heures ne peut pas se comparer à un devis qui les indique.",
       "Par groupe ou par personne : un prix par personne se multiplie avec chaque voyageur, un prix par groupe ne se multiplie pas. Demandez lequel c'est.",
       "Billets inclus ou non : un devis qui comprend les billets de Topkapi et de Sainte-Sophie peut sembler cher à côté d'un prix guide seul, jusqu'à ce que vous ajoutiez les billets vous-même.",
       "Le véhicule : une journée qui traverse la ville a besoin d'une voiture ou d'un bateau, et c'est une ligne séparée, pas une partie des frais de guide.",
       "Le même guide toute la journée : demandez si la personne que vous réservez est celle qui vous guide, ou si la journée est transmise à quelqu'un en cours de route."
      ]
     },
     {
      "heading": "Le verdict : quoi réserver, et comment",
      "paras": [
       "Pour une première visite avec une journée, 6 heures à 235 € sont le choix direct : Sainte-Sophie, la Mosquée bleue, l'Hippodrome, le palais de Topkapi et le Grand Bazar sur un parcours guidé, avec les billets en plus. Pour un arrêt court ou une première orientation, 3 heures à 180 € couvrent Sainte-Sophie, la Mosquée bleue et l'Hippodrome. Si vous savez exactement quel bâtiment vous voulez voir, choisissez ce parcours et réservez les heures dont vous avez besoin.",
       "Pour obtenir un prix exact, envoyez vos dates, le nombre de personnes et ce que vous voulez voir le plus, sur WhatsApp. Un acompte de 25 % confirme la réservation, Ergin confirme personnellement, et les visites de la vieille ville se retrouvent devant l'hôtel Four Seasons à Sultanahmet. Le guide que vous réservez est le guide qui vous accueille."
      ]
     }
    ]
  },
  faq: {
    en: [
      {
        q: 'How much does a private tour guide in Istanbul cost?',
        a: 'With BYZIST, €180 for 3 hours or €235 for 6 hours, per group of up to 8 guests. We arrange these routes inside your chosen 3-hour or 6-hour private tour, and the private Bosphorus yacht is €500, or €700 for the luxury yacht with drinks included. Entrance tickets are separate.',
      },
      {
        q: 'Is the price per person or per group?',
        a: 'Per group. One flat fee covers your whole private group of up to 8 guests. The per-person part of a day out is the entrance tickets, not the guiding.',
      },
      {
        q: 'Are entrance tickets included in the price?',
        a: `No. Hagia Sophia tickets are €${T['hagia-sophia'].normal} per person (€${T['hagia-sophia'].fast} with skip-the-line), Topkapi Palace €${T.topkapi.normal} per person (€${T.topkapi.fast} fast-track) and the Basilica Cistern €${T['basilica-cistern'].normal} per person (€${T['basilica-cistern'].fast} with skip-the-line), Dolmabahçe Palace €${T.dolmabahce.normal} (€${T.dolmabahce.fast} fast-track). Skip-the-line tickets can be added when you book.`,
      },
      {
        q: 'What does hotel pickup cost?',
        a: '€25 per group, not per person. It covers the guide travelling to your hotel; Old City tours otherwise meet in front of the Four Seasons Hotel in Sultanahmet.',
      },
      {
        q: 'How do I get an exact price for my dates?',
        a: 'Send your dates, your group size and what you most want to see on WhatsApp, and you get a specific number rather than a range. A 25% deposit confirms the booking, and Ergin confirms personally.',
      },
    ],
    de: [
      {
        q: 'Was kostet ein privater Tourguide in Istanbul?',
        a: 'Bei BYZIST 180 € für 3 Stunden oder 235 € für 6 Stunden, pro Gruppe von bis zu 8 Gästen. Diese Routen stellen wir in Ihrer gewählten privaten Tour über 3 oder 6 Stunden zusammen, die private Bosporus-Yacht kostet 500 €, die Luxus-Yacht mit Getränken 700 €. Die Eintrittstickets sind extra.',
      },
      {
        q: 'Ist der Preis pro Person oder pro Gruppe?',
        a: 'Pro Gruppe. Ein Pauschalpreis deckt Ihre ganze private Gruppe von bis zu 8 Gästen. Pro Person zahlen Sie nur die Eintrittstickets, nicht die Führung.',
      },
      {
        q: 'Sind die Eintrittstickets im Preis enthalten?',
        a: `Nein. Hagia-Sophia-Tickets kosten ${eur('de', T['hagia-sophia'].normal)} pro Person (${eur('de', T['hagia-sophia'].fast)} ohne Anstehen), der Topkapi-Palast ${eur('de', T.topkapi.normal)} pro Person (${eur('de', T.topkapi.fast)} ohne Anstehen) und die Basilika-Zisterne ${eur('de', T['basilica-cistern'].normal)} pro Person (${eur('de', T['basilica-cistern'].fast)} ohne Anstehen), Dolmabahçe-Palast ${eur('de', T.dolmabahce.normal)} (${eur('de', T.dolmabahce.fast)} ohne Anstehen). Die Tickets ohne Anstehen können Sie bei der Buchung dazubuchen.`,
      },
      {
        q: 'Was kostet die Hotelabholung?',
        a: '25 € pro Gruppe, nicht pro Person. Sie deckt die Fahrt Ihres Guides zu Ihrem Hotel. Altstadt-Touren treffen sich sonst vor dem Four Seasons Hotel in Sultanahmet.',
      },
      {
        q: 'Wie bekomme ich einen genauen Preis für meine Daten?',
        a: 'Schicken Sie uns Ihre Daten, Ihre Gruppengröße und was Sie am liebsten sehen möchten, per WhatsApp, und Sie bekommen eine konkrete Zahl statt einer Spanne. Eine Anzahlung von 25% bestätigt die Buchung, Ergin bestätigt persönlich.',
      },
    ],
    zh: [
      {
        q: '伊斯坦布尔私人导游多少钱？',
        a: '在 BYZIST，3 小时 €180，6 小时 €235，按组收费，最多 8 人。这些路线会安排进您选择的 3 小时或 6 小时私人行程，博斯普鲁斯私人游艇 €500，含饮品的豪华游艇 €700。门票另计。',
      },
      {
        q: '价格按人算还是按组算？',
        a: '按组算。一个价格覆盖您的整个团，最多 8 人。一天里按人算的只有门票，不是导游费。',
      },
      {
        q: '价格含门票吗？',
        a: `不含。圣索菲亚门票每人 €${T['hagia-sophia'].normal}（免排队 €${T['hagia-sophia'].fast}），托普卡帕宫每人 €${T.topkapi.normal}（免排队 €${T.topkapi.fast}），地下水宫每人 €${T['basilica-cistern'].normal}（免排队 €${T['basilica-cistern'].fast}），多尔玛巴赫切宫 €${T.dolmabahce.normal}（免排队 €${T.dolmabahce.fast}）。预订时可加购免排队门票。`,
      },
      {
        q: '酒店接送多少钱？',
        a: '每组 €25，不按人收。这是导游去您酒店的路费。老城行程否则在苏丹艾哈迈德区四季酒店门前集合。',
      },
      {
        q: '怎么拿到针对我日期的确切价格？',
        a: '在 WhatsApp 上告诉我们您的日期、人数和最想看的地方，您会得到一个具体数字，而不是一个范围。付 25% 定金确认预订，Ergin 会亲自确认。',
      },
    ],
    tr: [
      {
        q: 'İstanbul’da özel tur rehberi ne kadar?',
        a: 'BYZIST’te 3 saat 180 €, 6 saat 235 €, en fazla 8 kişilik grup başına. Bu rotalar, seçtiğiniz 3 saatlik veya 6 saatlik özel turun içinde düzenlenir; özel Boğaz yatı 500 €, içecekler dahil lüks yat 700 €. Giriş biletleri ayrıdır.',
      },
      {
        q: 'Fiyat kişi başı mı, grup başı mı?',
        a: 'Grup başı. Tek sabit ücret, en fazla 8 kişilik tüm özel grubunuzu kapsar. Günün kişi başı tutan kısmı biletlerdir, rehberlik değil.',
      },
      {
        q: 'Giriş biletleri fiyata dahil mi?',
        a: `Hayır. Ayasofya biletleri kişi başı ${eur('tr', T['hagia-sophia'].normal)} (hızlı girişle ${eur('tr', T['hagia-sophia'].fast)}), Topkapı Sarayı kişi başı ${eur('tr', T.topkapi.normal)} (hızlı giriş ${eur('tr', T.topkapi.fast)}) ve Yerebatan Sarnıcı kişi başı ${eur('tr', T['basilica-cistern'].normal)} (hızlı girişle ${eur('tr', T['basilica-cistern'].fast)}), Dolmabahçe Sarayı ${eur('tr', T.dolmabahce.normal)} (hızlı giriş ${eur('tr', T.dolmabahce.fast)})’dır. Hızlı giriş biletleri rezervasyonda eklenebilir.`,
      },
      {
        q: 'Otelden alma ne kadar?',
        a: 'Grup başına 25 €, kişi başı değil. Rehberin otelinize geliş yol masrafını karşılar, Eski Şehir turları yoksa Sultanahmet’te Four Seasons Hotel önünde buluşur.',
      },
      {
        q: 'Tarihlerim için net fiyatı nasıl öğrenirim?',
        a: 'Tarihlerinizi, grup büyüklüğünüzü ve en çok ne görmek istediğinizi WhatsApp’tan yazın, aralık yerine net bir rakam alırsınız. %25 kapora rezervasyonu onaylar, Ergin bizzat teyit eder.',
      },
    ],
    ru: [
     {
      "a": "В BYZIST: €180 за 3 часа или €235 за 6 часов за группу до 8 гостей. Эти маршруты мы организуем внутри выбранного вами частного тура на 3 или 6 часов, а частная яхта на Босфоре стоит €500, яхта класса люкс с напитками: €700. Входные билеты оплачиваются отдельно.",
      "q": "Сколько стоит частный гид в Стамбуле?"
     },
     {
      "a": "За группу. Одна фиксированная цена покрывает всю вашу частную группу до 8 гостей. С человека в этот день оплачиваются только входные билеты, а не работа гида.",
      "q": "Цена указана с человека или за группу?"
     },
     {
      "a": `Нет. Айя-София: ${eur('ru', T['hagia-sophia'].normal)} с человека (${eur('ru', T['hagia-sophia'].fast)} с проходом без очереди). Дворец Топкапы: ${eur('ru', T.topkapi.normal)} с человека (${eur('ru', T.topkapi.fast)} без очереди). Цистерна Базилика: ${eur('ru', T['basilica-cistern'].normal)} с человека (${eur('ru', T['basilica-cistern'].fast)} с проходом без очереди), дворец Долмабахче ${eur('ru', T.dolmabahce.normal)} (${eur('ru', T.dolmabahce.fast)} без очереди). Билеты без очереди можно добавить при бронировании.`,
      "q": "Входные билеты включены в цену?"
     },
     {
      "a": "€25 за группу, а не с человека. Это проезд гида до вашего отеля. Туры по Старому городу иначе начинаются перед отелем Four Seasons в Султанахмете.",
      "q": "Сколько стоит встреча в отеле?"
     },
     {
      "a": "Напишите в WhatsApp ваши даты, размер группы и что вы хотите увидеть больше всего, и вы получите конкретную цифру, а не диапазон. Депозит 25% подтверждает бронирование, а Эргин подтверждает его лично.",
      "q": "Как узнать точную цену на мои даты?"
     }
    ],
    "fr": [
     {
      "a": "Avec BYZIST, 180 € pour 3 heures ou 235 € pour 6 heures, par groupe de 8 invités maximum. Nous organisons ces parcours dans la visite privée de 3 ou 6 heures que vous choisissez, et le yacht privé sur le Bosphore est à 500 €, ou 700 € pour le yacht de luxe avec boissons incluses. Les billets d'entrée sont séparés.",
      "q": "Combien coûte un guide privé à Istanbul ?"
     },
     {
      "a": "Par groupe. Un prix forfaitaire couvre tout votre groupe privé de 8 invités maximum. La part par personne d'une journée est les billets d'entrée, pas le guidage.",
      "q": "Le prix est-il par personne ou par groupe ?"
     },
     {
      "a": `Non. Les billets pour Sainte-Sophie sont à ${eur('fr', T['hagia-sophia'].normal)} par personne (${eur('fr', T['hagia-sophia'].fast)} avec coupe-file), le palais de Topkapi à ${eur('fr', T.topkapi.normal)} par personne (${eur('fr', T.topkapi.fast)} en coupe-file) et la Citerne Basilique à ${eur('fr', T['basilica-cistern'].normal)} par personne (${eur('fr', T['basilica-cistern'].fast)} avec coupe-file), palais de Dolmabahçe ${eur('fr', T.dolmabahce.normal)} (${eur('fr', T.dolmabahce.fast)} en coupe-file). Les billets coupe-file peuvent être ajoutés au moment de la réservation.`,
      "q": "Les billets d'entrée sont-ils inclus dans le prix ?"
     },
     {
      "a": "25 € par groupe, pas par personne. Cela couvre le déplacement du guide jusqu'à votre hôtel ; les visites de la vieille ville se retrouvent sinon devant l'hôtel Four Seasons à Sultanahmet.",
      "q": "Combien coûte la prise en charge à l'hôtel ?"
     },
     {
      "a": "Envoyez vos dates, la taille de votre groupe et ce que vous voulez voir le plus sur WhatsApp, et vous recevrez un chiffre précis plutôt qu'une fourchette. Un acompte de 25 % confirme la réservation, et Ergin confirme personnellement.",
      "q": "Comment obtenir un prix exact pour mes dates ?"
     }
    ]
  },
  priceTableAfter: 0,
  splitTableAfter: 2,
};


export const CHINESE_GUIDE_PAGE: GuidePageDef = {
  slug: 'istanbul-chinese-speaking-guide',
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
        fr: "Ergin guidant un groupe privé à l'intérieur de Sainte-Sophie",
      },
    },
  ],
  seoTitle: {
    en: 'Chinese-Speaking Private Tour Guide in Istanbul | BYZIST',
    de: 'Chinesischsprachiger privater Tourguide in Istanbul | BYZIST',
    zh: '伊斯坦布尔中文导游｜持证私人导游 Ergin | BYZIST',
    tr: "İstanbul'da Çince Konuşan Özel Tur Rehberi | BYZIST",
    ru: 'Китайскоязычный частный гид в Стамбуле | BYZIST',
    fr: 'Guide privé sinophone à Istanbul | BYZIST',
  },
  seoDesc: {
    en: 'Ergin Karakoyun guides personally in Chinese in Istanbul: licensed guide, 32 years in Sultanahmet, private Old City tours per group up to 8 guests, published prices, tickets listed separately.',
    de: 'Ergin Karakoyun führt persönlich auf Chinesisch in Istanbul: lizenzierter Guide, 32 Jahre in Sultanahmet, private Touren in der Altstadt pro Gruppe bis 8 Gäste, veröffentlichte Preise, Tickets separat ausgewiesen.',
    zh: 'Ergin Karakoyun 本人在伊斯坦布尔提供中文讲解：持证导游，在苏丹艾哈迈德区带团 32 年，老城私人游按组收费，最多 8 人，价格公开，门票单独列明。',
    tr: "Ergin Karakoyun İstanbul'da bizzat Çince rehberlik yapar: lisanslı rehber, Sultanahmet'te 32 yıl, 8 kişiye kadar gruplar için özel Eski Şehir turları, yayınlanmış fiyatlar, biletler ayrıca belirtilir.",
    ru: 'Эргин Каракоюн лично ведёт экскурсии на китайском языке в Стамбуле: лицензированный гид, 32 года в Султанахмете, частные туры по Старому городу за группу до 8 гостей, опубликованные цены, билеты указаны отдельно.',
    fr: "Ergin Karakoyun guide personnellement en chinois à Istanbul : guide agréé, 32 ans à Sultanahmet, visites privées de la vieille ville par groupe jusqu'à 8 personnes, prix publiés, billets indiqués séparément.",
  },
  h1: {
    en: 'Chinese-Speaking Private Tour Guide in Istanbul',
    de: 'Chinesischsprachiger privater Tourguide in Istanbul',
    zh: '伊斯坦布尔中文私人导游',
    tr: "İstanbul'da Çince Konuşan Özel Tur Rehberi",
    ru: 'Китайскоязычный частный гид в Стамбуле',
    fr: 'Guide privé sinophone à Istanbul',
  },
  crumbLabel: {
    en: 'Chinese-Speaking Guide',
    de: 'Chinesischsprachiger Guide',
    zh: '中文导游',
    tr: 'Çince Konuşan Rehber',
    ru: 'Китайскоязычный гид',
    fr: 'Guide sinophone',
  },
  intro: {
    en: 'Yes, Istanbul has a Chinese-speaking licensed guide, and you book him directly. Ergin Karakoyun guides personally in Chinese, as he does in English, German and Turkish. He has worked in Sultanahmet for 32 years, is a founding delegate of the Chamber of Turkey Guides, and led the first Topkapi Palace night tour on 29 June 2024. Every tour is private, for your group only, up to 8 guests.',
    de: 'Ja, Istanbul hat einen chinesischsprachigen lizenzierten Guide, und Sie buchen ihn direkt. Ergin Karakoyun führt persönlich auf Chinesisch, wie auch auf Englisch, Deutsch und Türkisch. Er arbeitet seit 32 Jahren in Sultanahmet, ist Gründungsdelegierter der türkischen Guide-Kammer und führte am 29. Juni 2024 die erste Nachttour im Topkapi-Palast. Jede Tour ist privat, nur für Ihre Gruppe, bis 8 Gäste.',
    zh: '是的，伊斯坦布尔有会中文的持证导游，而且可以直接预订本人。Ergin Karakoyun 本人提供中文讲解，同时也提供英语、德语和土耳其语讲解。他在苏丹艾哈迈德区带团 32 年，是土耳其导游协会创始代表，2024 年 6 月 29 日带队了托普卡帕宫的首次夜游。每条行程都是私人团，只有您的团，最多 8 人。',
    tr: "Evet, İstanbul'da Çince konuşan lisanslı bir rehber var ve onu doğrudan rezerve edersiniz. Ergin Karakoyun bizzat Çince rehberlik yapar; İngilizce, Almanca ve Türkçe de öyledir. Sultanahmet'te 32 yıldır çalışır, Türkiye Rehberler Odası kurucu delegesidir ve 29 Haziran 2024'te ilk Topkapı Sarayı gece turunu yapmıştır. Her tur özeldir, sadece sizin grubunuz, en fazla 8 kişi.",
    ru: 'Да, в Стамбуле есть лицензированный гид, говорящий по-китайски, и вы бронируете его напрямую. Эргин Каракоюн лично ведёт экскурсии на китайском, а также на английском, немецком и турецком. Он работает в Султанахмете 32 года, является делегатом-основателем Палаты гидов Турции и провёл первый ночной тур во дворце Топкапы 29 июня 2024 года. Каждый тур частный, только для вашей группы, до 8 гостей.',
    fr: "Oui, Istanbul a un guide agréé qui parle chinois, et vous le réservez directement. Ergin Karakoyun guide personnellement en chinois, comme en anglais, en allemand et en turc. Il travaille à Sultanahmet depuis 32 ans, est délégué fondateur de la Chambre des guides de Turquie et a mené la première visite nocturne du palais de Topkapi le 29 juin 2024. Chaque visite est privée, pour votre groupe uniquement, jusqu'à 8 personnes.",
  },
  sections: {
    en: [
      { heading: 'What Ergin guides in Chinese', paras: ['The Chinese-speaking service covers the published Old City routes: Hagia Sophia in about 1 hour, Topkapi Palace with the Harem in about 2 hours, the Basilica Cistern in about 45 minutes, Sultanahmet and the Hippodrome, and both bazaars on one route. We arrange these stops inside your chosen 3-hour or 6-hour private tour, and you can build your own route from the same stops. Russian and French tours are a team service, led by guides Ergin personally chooses; Chinese is Ergin himself.'] },
      { heading: 'Byzantine and Ottoman Istanbul, explained on site', paras: ['Ergin’s ground is the historic peninsula, where Byzantine and Ottoman Istanbul stand on the same streets. Inside Hagia Sophia he reads the mosaics and the dome as a Byzantine church that became an Ottoman mosque. At Topkapi he walks the courtyards in the order the sultans used them, treasury and Harem included. The Cistern and the Hippodrome fill in the water supply and public life of Constantinople. That is the expertise behind the Chinese commentary: names, dates and stories tied to what is in front of you.'] },
      { heading: 'Price, duration, tickets and meeting point', paras: [`Guide fees are per private group, never per person: choose 3 hours for €180 or 6 hours for €235 per group of up to 8 guests. Entrance tickets are not included in the guide fee and are listed per person on each tour page: Hagia Sophia €${T['hagia-sophia'].normal}, Topkapi Palace €${T.topkapi.normal}, Basilica Cistern €${T['basilica-cistern'].normal}, Dolmabahçe Palace €${T.dolmabahce.normal} (€${T.dolmabahce.fast} fast-track), each with an optional skip-the-line premium of €2.50. Old City tours meet in front of the Four Seasons Hotel, Tevkifhane Sk. No:1, Sultanahmet. The table below lists the routes and separate products.`] },
      { heading: 'How booking works', paras: ['Choose your route and book 3 or 6 hours on the booking page, pay the 25% deposit, and confirm the details with Ergin on WhatsApp. The person you book is the person who guides you in Chinese. Tours are operated by Oligarch Tour, TÜRSAB document no. 14998.'] },
    ],
    de: [
      { heading: 'Was Ergin auf Chinesisch führt', paras: ['Der chinesischsprachige Service umfasst die veröffentlichten Routen in der Altstadt: Hagia Sophia in etwa 1 Stunde, Topkapi-Palast mit Harem in etwa 2 Stunden, die Cisterna Basilica in etwa 45 Minuten, Sultanahmet und das Hippodrom sowie beide Basare auf einer Route. Diese Stationen stellen wir in Ihrer gewählten privaten Tour über 3 oder 6 Stunden zusammen, und Sie können Ihre Route auch aus denselben Stationen selbst zusammenstellen. Touren auf Russisch und Französisch sind ein Teamservice, geleitet von Guides, die Ergin persönlich auswählt; Chinesisch führt Ergin selbst.'] },
      { heading: 'Byzantinisches und osmanisches Istanbul, vor Ort erklärt', paras: ['Ergins Gebiet ist die historische Halbinsel, wo byzantinisches und osmanisches Istanbul in denselben Straßen stehen. In der Hagia Sophia liest er Mosaike und Kuppel als byzantinische Kirche, die zur osmanischen Moschee wurde. Im Topkapi geht er die Höfe in der Reihenfolge, in der die Sultane sie nutzten, Schatzkammer und Harem eingeschlossen. Zisterne und Hippodrom ergänzen Wasserversorgung und öffentliches Leben von Konstantinopel. Diese Expertise trägt den chinesischen Kommentar: Namen, Daten und Geschichten, gebunden an das, was vor Ihnen steht.'] },
      { heading: 'Preis, Dauer, Tickets und Treffpunkt', paras: [`Die Guide-Gebühr gilt pro privater Gruppe, nie pro Person: Wählen Sie 3 Stunden für €180 oder 6 Stunden für €235 pro Gruppe bis 8 Personen. Eintrittskarten sind in der Guide-Gebühr nicht enthalten und stehen pro Person auf jeder Tourenseite: Hagia Sophia €${T['hagia-sophia'].normal}, Topkapi-Palast €${T.topkapi.normal}, Cisterna Basilica €${T['basilica-cistern'].normal}, Dolmabahçe-Palast €${T.dolmabahce.normal} (€${T.dolmabahce.fast} ohne Anstehen). Touren in der Altstadt treffen sich vor dem Four Seasons Hotel, Tevkifhane Sk. Nr. 1, Sultanahmet. Die Tabelle unten listet die Routen und separaten Produkte.`] },
      { heading: 'So läuft die Buchung', paras: ['Wählen Sie Ihre Route und buchen Sie 3 oder 6 Stunden auf der Buchungsseite, zahlen Sie die Anzahlung von 25 % und bestätigen Sie die Details mit Ergin per WhatsApp. Die Person, die Sie buchen, führt Sie auch auf Chinesisch. Veranstalter ist Oligarch Tour, TÜRSAB-Dokument Nr. 14998.'] },
    ],
    zh: [
      { heading: 'Ergin 用中文带哪些行程', paras: ['中文讲解覆盖已公布的老城路线：圣索菲亚大教堂约 1 小时，托普卡帕宫含后宫约 2 小时，地下水宫约 45 分钟，苏丹艾哈迈德与竞技场，以及大巴扎与香料巴扎合一的路线。这些站点会安排进您选择的 3 小时或 6 小时私人行程，您也可以用同样的站点自己拼路线。俄语和法语行程是团队服务，由 Ergin 亲自挑选的导游带领；中文讲解是 Ergin 本人。'] },
      { heading: '拜占庭与奥斯曼的伊斯坦布尔，现场讲清', paras: ['Ergin 的地盘是历史半岛，拜占庭与奥斯曼的伊斯坦布尔就在同一条街上。在圣索菲亚，他把马赛克和穹顶讲成一座拜占庭教堂如何变成奥斯曼清真寺。在托普卡帕，他按苏丹使用庭院的顺序带您走，含珍宝馆和后宫。地下水宫和竞技场补上君士坦丁堡的供水与公共生活。中文讲解背后的就是这份功底：名字、年份和故事，都对应您眼前的实物。'] },
      { heading: '价格、时长、门票与集合点', paras: [`导游费按私人团收取，从不按人头收：请选择 3 小时 €180 或 6 小时 €235，每组最多 8 人。门票不包含在导游费里，在每条行程页按人列明：圣索菲亚 €${T['hagia-sophia'].normal}，托普卡帕宫 €${T.topkapi.normal}，地下水宫 €${T['basilica-cistern'].normal}，多尔玛巴赫切宫 €${T.dolmabahce.normal}（免排队 €${T.dolmabahce.fast}）。老城行程在四季酒店门前集合，地址 Tevkifhane Sk. No:1, Sultanahmet。下表列出路线和单独产品。`] },
      { heading: '预订流程', paras: ['在预订页选择路线并预订 3 小时或 6 小时，支付 25% 定金，再通过 WhatsApp 与 Ergin 确认细节。您预订的人，就是用中文带您的人。行程由 Oligarch Tour 运营，TÜRSAB 文件号 14998。'] },
    ],
    tr: [
      { heading: "Ergin'in Çince yaptığı turlar", paras: ["Çince hizmet, yayınlanmış Eski Şehir rotalarını kapsar: Ayasofya yaklaşık 1 saat, Harem dahil Topkapı Sarayı yaklaşık 2 saat, Yerebatan Sarnıcı yaklaşık 45 dakika, Sultanahmet ve Hipodrom, iki çarşı tek rotada. Bu duraklar, seçtiğiniz 3 saatlik veya 6 saatlik özel turun içinde düzenlenir; aynı duraklardan kendi rotanızı da kurabilirsiniz. Rusça ve Fransızca turlar ekip hizmetidir, Ergin'in bizzat seçtiği rehberler yapar; Çince turu Ergin'in kendisi yapar."] },
      { heading: 'Bizans ve Osmanlı İstanbulu, yerinde anlatılır', paras: ["Ergin'in alanı Tarihi Yarımada'dır; Bizans ve Osmanlı İstanbulu aynı sokaklarda durur. Ayasofya'da mozaikleri ve kubbeyi, Osmanlı camisine dönüşmüş bir Bizans kilisesi olarak okur. Topkapı'da avluları sultanların kullandığı sırayla gezer, Hazine ve Harem dahil. Sarnıç ve Hipodrom, Konstantinopolis'in su düzenini ve kamusal hayatını tamamlar. Çince anlatımın arkasındaki uzmanlık budur: önünüzde durana bağlı isimler, tarihler ve hikâyeler."] },
      { heading: 'Fiyat, süre, biletler ve buluşma noktası', paras: [`Rehber ücreti özel grup başınadır, asla kişi başı değildir: 8 kişiye kadar grup için 3 saat €180 veya 6 saat €235 seçin. Giriş biletleri rehber ücretine dahil değildir ve her tur sayfasında kişi başı yazılır: Ayasofya €${T['hagia-sophia'].normal}, Topkapı Sarayı €${T.topkapi.normal}, Yerebatan Sarnıcı €${T['basilica-cistern'].normal}, Dolmabahçe Sarayı €${T.dolmabahce.normal} (hızlı giriş €${T.dolmabahce.fast}). Eski Şehir turları Four Seasons Hotel önünde buluşur, Tevkifhane Sk. No:1, Sultanahmet. Aşağıdaki tablo rotaları ve ayrı ürünleri listeler.`] },
      { heading: 'Rezervasyon nasıl çalışır', paras: ["Rotanızı seçin ve rezervasyon sayfasında 3 veya 6 saat rezerve edin, %25 kaporayı ödeyin ve ayrıntıları Ergin ile WhatsApp üzerinden netleştirin. Rezerve ettiğiniz kişi, size Çince rehberlik edecek kişidir. Turları Oligarch Tour düzenler, TÜRSAB belge no. 14998."] },
    ],
    ru: [
      { heading: 'Что Эргин ведёт на китайском', paras: ['Услуга на китайском языке охватывает опубликованные маршруты по Старому городу: собор Святой Софии примерно за 1 час, дворец Топкапы с гаремом примерно за 2 часа, цистерну Базилика примерно за 45 минут, Султанахмет и Ипподром, а также оба базара на одном маршруте. Эти остановки мы организуем внутри выбранного вами частного тура на 3 или 6 часов, а маршрут можно собрать и самостоятельно из тех же остановок. Туры на русском и французском это командная услуга, их ведут гиды, которых Эргин выбирает лично; на китайском ведёт сам Эргин.'] },
      { heading: 'Византийский и османский Стамбул, объяснённый на месте', paras: ['Территория Эргина это исторический полуостров, где византийский и османский Стамбул стоят на одних улицах. В соборе Святой Софии он читает мозаики и купол как византийскую церковь, ставшую османской мечетью. В Топкапы он проходит дворы в том порядке, в каком ими пользовались султаны, включая сокровищницу и гарем. Цистерна и Ипподром дополняют картину водоснабжения и общественной жизни Константинополя. За комментарием на китайском стоит именно эта экспертиза: имена, даты и истории, привязанные к тому, что перед вами.'] },
      { heading: 'Цена, длительность, билеты и место встречи', paras: [`Гонорар гида берётся за частную группу, никогда с человека: выберите 3 часа за €180 или 6 часов за €235 за группу до 8 гостей. Входные билеты в гонорар не входят и указаны с человека на странице каждого тура: собор Святой Софии €${T['hagia-sophia'].normal}, дворец Топкапы €${T.topkapi.normal}, цистерна Базилика €${T['basilica-cistern'].normal}, дворец Долмабахче €${T.dolmabahce.normal} (€${T.dolmabahce.fast} без очереди). Туры по Старому городу встречаются перед отелем Four Seasons, Tevkifhane Sk. No:1, Sultanahmet. В таблице ниже перечислены маршруты и отдельные продукты.`] },
      { heading: 'Как работает бронирование', paras: ['Выберите маршрут и забронируйте 3 или 6 часов на странице бронирования, внесите депозит 25% и уточните детали с Эргином в WhatsApp. Человек, которого вы бронируете, и будет вашим гидом на китайском. Туры организует Oligarch Tour, документ TÜRSAB № 14998.'] },
    ],
    fr: [
      { heading: "Ce qu'Ergin guide en chinois", paras: ["Le service en chinois couvre les parcours publiés de la vieille ville : Sainte-Sophie en environ 1 heure, le palais de Topkapi avec le Harem en environ 2 heures, la Citerne Basilique en environ 45 minutes, Sultanahmet et l'Hippodrome, et les deux bazars sur un même parcours. Nous organisons ces étapes dans la visite privée de 3 ou 6 heures que vous choisissez, et vous pouvez aussi composer votre route avec les mêmes étapes. Les visites en russe et en français sont un service d'équipe, menées par des guides qu'Ergin choisit personnellement ; le chinois, c'est Ergin lui-même."] },
      { heading: 'Istanbul byzantine et ottomane, expliquée sur place', paras: ["Le terrain d'Ergin est la péninsule historique, où l'Istanbul byzantine et ottomane se tiennent dans les mêmes rues. Dans Sainte-Sophie, il lit les mosaïques et la coupole comme une église byzantine devenue mosquée ottomane. À Topkapi, il parcourt les cours dans l'ordre où les sultans les utilisaient, trésor et Harem compris. La Citerne et l'Hippodrome complètent l'alimentation en eau et la vie publique de Constantinople. Voilà l'expertise derrière le commentaire en chinois : des noms, des dates et des récits liés à ce qui est devant vous."] },
      { heading: 'Prix, durée, billets et point de rendez-vous', paras: [`Les honoraires du guide sont par groupe privé, jamais par personne : choisissez 3 heures pour €180 ou 6 heures pour €235 par groupe jusqu'à 8 personnes. Les billets d'entrée ne sont pas inclus dans les honoraires et sont indiqués par personne sur chaque page de visite : Sainte-Sophie €${T['hagia-sophia'].normal}, palais de Topkapi €${T.topkapi.normal}, Citerne Basilique €${T['basilica-cistern'].normal}, palais de Dolmabahçe €${T.dolmabahce.normal} (€${T.dolmabahce.fast} en coupe-file). Les visites de la vieille ville se retrouvent devant l'hôtel Four Seasons, Tevkifhane Sk. No:1, Sultanahmet. Le tableau ci-dessous liste les parcours et les produits séparés.`] },
      { heading: 'Comment réserver', paras: ["Choisissez votre parcours et réservez 3 ou 6 heures sur la page de réservation, payez l'acompte de 25 %, et confirmez les détails avec Ergin sur WhatsApp. La personne que vous réservez est celle qui vous guide en chinois. Les visites sont opérées par Oligarch Tour, document TÜRSAB n° 14998."] },
    ],
  },
  faq: {
    en: [
      { q: 'Is there a Chinese-speaking guide in Istanbul?', a: 'Yes. Ergin Karakoyun, a licensed professional tourist guide with 32 years in Sultanahmet, guides personally in Chinese. Russian and French tours are led by guides he personally chooses.' },
      { q: 'How much does a private guide cost?', a: 'Guide fees are per private group of up to 8 guests, never per person: choose 3 hours for €180 or 6 hours for €235 per group. Entrance tickets are separate and listed per person on each tour page.' },
      { q: 'Are entrance tickets included?', a: `No. The guide fee covers guiding only. Tickets are per person: Hagia Sophia €${T['hagia-sophia'].normal}, Topkapi Palace €${T.topkapi.normal}, Basilica Cistern €${T['basilica-cistern'].normal}, Dolmabahçe Palace €${T.dolmabahce.normal} (€${T.dolmabahce.fast} fast-track).` },
      { q: 'Where do we meet?', a: 'Old City tours meet in front of the Four Seasons Hotel, Tevkifhane Sk. No:1, Sultanahmet.' },
    ],
    de: [
      { q: 'Gibt es einen chinesischsprachigen Guide in Istanbul?', a: 'Ja. Ergin Karakoyun, lizenzierter Guide mit 32 Jahren in Sultanahmet, führt persönlich auf Chinesisch. Touren auf Russisch und Französisch leiten Guides, die er persönlich auswählt.' },
      { q: 'Was kostet ein privater Guide?', a: 'Die Guide-Gebühr gilt pro privater Gruppe bis 8 Gäste, nie pro Person: Wählen Sie 3 Stunden für €180 oder 6 Stunden für €235 pro Gruppe. Eintrittskarten kommen dazu und stehen pro Person auf jeder Tourenseite.' },
      { q: 'Sind Eintrittskarten enthalten?', a: `Nein. Die Gebühr deckt nur die Führung. Tickets pro Person: Hagia Sophia €${T['hagia-sophia'].normal}, Topkapi-Palast €${T.topkapi.normal}, Cisterna Basilica €${T['basilica-cistern'].normal}, Dolmabahçe-Palast €${T.dolmabahce.normal} (€${T.dolmabahce.fast} ohne Anstehen).` },
      { q: 'Wo treffen wir uns?', a: 'Touren in der Altstadt treffen sich vor dem Four Seasons Hotel, Tevkifhane Sk. Nr. 1, Sultanahmet.' },
    ],
    zh: [
      { q: '伊斯坦布尔有中文导游吗？', a: '有。Ergin Karakoyun 是持证专业导游，在苏丹艾哈迈德区带团 32 年，本人提供中文讲解。俄语和法语行程由他亲自挑选的导游带领。' },
      { q: '私人导游多少钱？', a: '导游费按私人团收取，最多 8 人，从不按人头收：请选择 3 小时 €180 或 6 小时 €235，按组收费。门票另计，在每条行程页按人列明。' },
      { q: '门票包含在内吗？', a: `不包含。导游费只含讲解。门票按人收取：圣索菲亚 €${T['hagia-sophia'].normal}，托普卡帕宫 €${T.topkapi.normal}，地下水宫 €${T['basilica-cistern'].normal}，多尔玛巴赫切宫 €${T.dolmabahce.normal}（免排队 €${T.dolmabahce.fast}）。` },
      { q: '在哪里集合？', a: '老城行程在四季酒店门前集合，地址 Tevkifhane Sk. No:1, Sultanahmet。' },
    ],
    tr: [
      { q: "İstanbul'da Çince konuşan rehber var mı?", a: "Var. Lisanslı profesyonel turist rehberi Ergin Karakoyun, Sultanahmet'te 32 yıldır çalışır ve bizzat Çince rehberlik yapar. Rusça ve Fransızca turları bizzat seçtiği rehberler yapar." },
      { q: 'Özel rehber ne kadar?', a: "Rehber ücreti 8 kişiye kadar özel grup başınadır, asla kişi başı değildir: grup başına 3 saat €180 veya 6 saat €235 seçin. Giriş biletleri ayrıdır ve her tur sayfasında kişi başı yazılır." },
      { q: 'Giriş biletleri dahil mi?', a: `Hayır. Ücret yalnızca rehberliği kapsar. Biletler kişi başıdır: Ayasofya €${T['hagia-sophia'].normal}, Topkapı Sarayı €${T.topkapi.normal}, Yerebatan Sarnıcı €${T['basilica-cistern'].normal}, Dolmabahçe Sarayı €${T.dolmabahce.normal} (hızlı giriş €${T.dolmabahce.fast}).` },
      { q: 'Nerede buluşuyoruz?', a: "Eski Şehir turları Four Seasons Hotel önünde buluşur, Tevkifhane Sk. No:1, Sultanahmet." },
    ],
    ru: [
      { q: 'Есть ли в Стамбуле гид, говорящий по-китайски?', a: 'Да. Эргин Каракоюн, лицензированный профессиональный гид с 32 годами работы в Султанахмете, лично ведёт экскурсии на китайском. Туры на русском и французском ведут гиды, которых он выбирает лично.' },
      { q: 'Сколько стоит частный гид?', a: 'Гонорар берётся за частную группу до 8 гостей, никогда с человека: выберите 3 часа за €180 или 6 часов за €235 за группу. Входные билеты оплачиваются отдельно и указаны с человека на странице каждого тура.' },
      { q: 'Входные билеты включены?', a: `Нет. Гонорар покрывает только работу гида. Билеты с человека: собор Святой Софии €${T['hagia-sophia'].normal}, дворец Топкапы €${T.topkapi.normal}, цистерна Базилика €${T['basilica-cistern'].normal}, дворец Долмабахче €${T.dolmabahce.normal} (€${T.dolmabahce.fast} без очереди).` },
      { q: 'Где мы встречаемся?', a: 'Туры по Старому городу встречаются перед отелем Four Seasons, Tevkifhane Sk. No:1, Sultanahmet.' },
    ],
    fr: [
      { q: 'Y a-t-il un guide sinophone à Istanbul ?', a: "Oui. Ergin Karakoyun, guide touristique professionnel agréé avec 32 ans à Sultanahmet, guide personnellement en chinois. Les visites en russe et en français sont menées par des guides qu'il choisit personnellement." },
      { q: 'Combien coûte un guide privé ?', a: "Les honoraires sont par groupe privé jusqu'à 8 personnes, jamais par personne : choisissez 3 heures pour €180 ou 6 heures pour €235 par groupe. Les billets d'entrée sont séparés et indiqués par personne sur chaque page de visite." },
      { q: 'Les billets d’entrée sont-ils inclus ?', a: `Non. Les honoraires couvrent le guidage uniquement. Billets par personne : Sainte-Sophie €${T['hagia-sophia'].normal}, palais de Topkapi €${T.topkapi.normal}, Citerne Basilique €${T['basilica-cistern'].normal}, palais de Dolmabahçe €${T.dolmabahce.normal} (€${T.dolmabahce.fast} en coupe-file).` },
      { q: 'Où nous retrouvons-nous ?', a: "Les visites de la vieille ville se retrouvent devant l'hôtel Four Seasons, Tevkifhane Sk. No:1, Sultanahmet." },
    ],
  },
  priceTableAfter: 2,
  reviewsAfter: 3,
};


export const GUIDE_PAGES: GuidePageDef[] = [BEST_GUIDE_PAGE, WORTH_IT_PAGE, BOOK_DIRECT_PAGE, COST_PAGE, CHINESE_GUIDE_PAGE];
