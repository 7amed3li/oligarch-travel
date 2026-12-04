import type { Locale } from './tours';

export type PersonalLang = 'en' | 'de' | 'zh';

export interface GuideCopy {
  overline: string;
  coordPlace: string;
  metrics: {
    yearsLabel: string;
    langsLabel: string;
    legacyLabel: string;
  };
  cred: {
    frontKicker: string;
    frontRole: string;
    flipToBack: string;
    flipToFront: string;
    backTitle: string;
    rows: [string, string][];
  };
  langSection: {
    heading: string;
    teamBadge: string;
  };
  stamps: {
    caption: string;
    s1Top: string;
    s1Main: string;
    s1Bottom: string;
    s2Top: string;
    s2Main: string;
    s2Bottom: string;
    s3Top: string;
    s3Main: string;
    s3Bottom: string;
  };
  video: {
    kicker: string;
    title: string;
    caption: string;
    play: string;
  };
  natgeo: {
    kicker: string;
    title: string;
    caption: string;
    play: string;
  };
}

export const PERSONAL_GREETINGS: Record<
  PersonalLang,
  { label: string; native: string; quote: string }
> = {
  en: {
    label: 'EN',
    native: 'English',
    quote:
      'Welcome to Sultanahmet. Thirty-two years walking these stones, and Hagia Sophia still rewards an unhurried eye.',
  },
  de: {
    label: 'DE',
    native: 'Deutsch',
    quote:
      'Willkommen in Sultanahmet. Zweiunddreißig Jahre gehe ich über diese Steine, und die Hagia Sophia belohnt noch immer jeden, der sich Zeit für sie nimmt.',
  },
  zh: {
    label: '中文',
    native: '中文',
    quote:
      '欢迎来到苏丹艾哈迈德。我在老城带了三十二年团，圣索菲亚的光影，我到现在还是看不够。',
  },
};

export const GUIDE_COPY: Record<Locale, GuideCopy> = {
  en: {
    overline: 'Licensed Heritage Specialist · Since 1995',
    video: {
      kicker: '',
      title: "TOPKAPI PALACE AT NIGHT, first 'Night Museum' program at Topkapı Palace, held on June 29, 2024",
      caption: 'Filmed as Ergin led the first night museum tour at Topkapi Palace, produced in cooperation with the Ministry of Culture and Tourism and SICPA. Ergin appears from 0:25, so playback starts there.',
      play: 'Play the video',
    },
    natgeo: {
      kicker: 'National Geographic · 1996',
      title: 'A young Ergin on National Geographic',
      caption: 'Broadcast on the National Geographic Channel in 1996, Ergin guiding at Topkapi Palace.',
      play: 'Play the video',
    },
    coordPlace: 'Sultanahmet, Old City',
    metrics: {
      yearsLabel: 'Years in Istanbul’s Old City',
      langsLabel: 'Personal / 9 Team Languages',
      legacyLabel: 'Family Legacy Since 1887',
    },
    cred: {
      frontKicker: 'Licensed Tourist Guide',
      frontRole: 'Founding Delegate · Chamber of Turkey Guides',
      flipToBack: 'View credentials',
      flipToFront: 'Front',
      backTitle: 'Official Credentials',
      rows: [
        ['Agency', 'Oligarch Tour · TÜRSAB No. 14998'],
        ['Chamber', 'Founding Delegate, Chamber of Turkey Guides'],
        ['Languages', 'EN · DE · TR · 中文 (+5 licensed team)'],
        ['Daily Desk', 'Hagia Sophia Ticket Office, 09:00–17:00'],
      ],
    },
    langSection: {
      heading: 'Guided personally in',
      teamBadge: '9 languages with licensed team',
    },
    stamps: {
      caption: 'Verified credentials & field record',
      s1Top: 'ISTANBUL OLD CITY',
      s1Main: '32 YRS',
      s1Bottom: 'SINCE 1995',
      s2Top: 'CHAMBER OF GUIDES',
      s2Main: 'FOUNDING',
      s2Bottom: 'DELEGATE · TURKEY',
      s3Top: 'OLIGARCH TOUR',
      s3Main: '14998',
      s3Bottom: 'TÜRSAB LICENCE',
    },
  },
  de: {
    overline: 'Lizenzierter Spezialist für das Kulturerbe · Seit 1995',
    video: {
      kicker: '',
      title: 'TOPKAPI-PALAST BEI NACHT, das erste „Nachtmuseum“-Programm im Topkapı-Palast, 29. Juni 2024',
      caption: 'Gedreht in der Nacht, in der Ergin die erste Nachtmuseum-Tour im Topkapi-Palast führte, entstanden mit dem Ministerium für Kultur und Tourismus und SICPA. Ergin ist ab 0:25 zu sehen, darum startet die Wiedergabe dort.',
      play: 'Video abspielen',
    },
    natgeo: {
      kicker: 'National Geographic · 1996',
      title: 'Der junge Ergin auf National Geographic',
      caption: '1996 im National Geographic Channel ausgestrahlt, Ergin als Guide im Topkapi-Palast.',
      play: 'Video abspielen',
    },
    coordPlace: 'Sultanahmet, Altstadt',
    metrics: {
      yearsLabel: 'Jahre in der Altstadt',
      langsLabel: 'Persönlich / 9 Team-Sprachen',
      legacyLabel: 'Familienerbe seit 1887',
    },
    cred: {
      frontKicker: 'Lizenzierter Guide',
      frontRole: 'Gründungsdelegierter · Kammer der türkischen Guides',
      flipToBack: 'Ausweis umdrehen',
      flipToFront: 'Vorderseite',
      backTitle: 'Offizielle Zulassung',
      rows: [
        ['Agentur', 'Oligarch Tour · TÜRSAB Nr. 14998'],
        ['Kammer', 'Gründungsdelegierter der Guides-Kammer'],
        ['Sprachen', 'EN · DE · TR · 中文 (+5 im Team)'],
        ['Täglicher Treffpunkt', 'Kasse der Hagia Sophia, 09:00–17:00'],
      ],
    },
    langSection: {
      heading: 'Persönlich geführt auf',
      teamBadge: '9 Sprachen mit lizenziertem Team',
    },
    stamps: {
      caption: 'Geprüfte Qualifikationen',
      s1Top: 'ISTANBUL ALTSTADT',
      s1Main: '32 JAHRE',
      s1Bottom: 'SEIT 1995',
      s2Top: 'GUIDES-KAMMER',
      s2Main: 'GRÜNDER',
      s2Bottom: 'DELEGIERTER · TR',
      s3Top: 'OLIGARCH TOUR',
      s3Main: '14998',
      s3Bottom: 'TÜRSAB-LIZENZ',
    },
  },
  zh: {
    overline: '持证历史遗产专家 · 从 1995 年至今',
    video: {
      kicker: '',
      title: '夜访托普卡帕宫：托普卡帕宫首个“夜博物馆”项目，2024年6月29日',
      caption: '这段影片拍于 Ergin 带托普卡帕宫首个夜间博物馆之旅时，由土耳其文化和旅游部与 SICPA 合作制作。Ergin 从 0:25 开始出现，所以视频会从那里开始播放。',
      play: '播放视频',
    },
    natgeo: {
      kicker: '国家地理 · 1996',
      title: '年轻的 Ergin 登上国家地理频道',
      caption: '1996 年在国家地理频道播出：Ergin 在托普卡帕宫担任导游。',
      play: '播放视频',
    },
    coordPlace: '苏丹艾哈迈德 · 老城区',
    metrics: {
      yearsLabel: '年伊斯坦布尔古城导览',
      langsLabel: '亲自导览 / 团队共 9 种语言',
      legacyLabel: '自1887年起的家族传承',
    },
    cred: {
      frontKicker: '持证专业导游',
      frontRole: '土耳其导游协会创始代表',
      flipToBack: '查看资质背面',
      flipToFront: '正面',
      backTitle: '官方资质档案',
      rows: [
        ['机构', 'Oligarch Tour · TÜRSAB 牌照 14998'],
        ['协会', '土耳其导游协会创始代表'],
        ['语言', 'EN · DE · TR · 中文（团队共 9 语）'],
        ['每日接待点', '圣索菲亚大教堂售票处 09:00–17:00'],
      ],
    },
    langSection: {
      heading: '亲自导览语言',
      teamBadge: '持证团队共涵盖 9 种语言',
    },
    stamps: {
      caption: '官方认证与实地履历',
      s1Top: '伊斯坦布尔老城',
      s1Main: '32 年',
      s1Bottom: '从 1995 年至今',
      s2Top: '土耳其导游协会',
      s2Main: '创始代表',
      s2Bottom: 'CHAMBER DELEGATE',
      s3Top: 'OLIGARCH TOUR',
      s3Main: '14998',
      s3Bottom: 'TÜRSAB 官方牌照',
    },
  },
  tr: {
    overline: 'Lisanslı Kültürel Miras Uzmanı · 1995’ten Beri',
    video: {
      kicker: '',
      title: "GECE TOPKAPI SARAYI'NI ZİYARET: Topkapı Sarayı'nın ilk 'Gece Müzesi' programı, 29 Haziran 2024",
      caption: "Ergin, Topkapı Sarayı'ndaki ilk gece müze turunu yaparken çekildi; Kültür ve Turizm Bakanlığı ile SICPA iş birliğiyle hazırlandı. Ergin 0:25'ten itibaren görünüyor, oynatma oradan başlıyor.",
      play: 'Videoyu oynat',
    },
    natgeo: {
      kicker: 'National Geographic · 1996',
      title: "Genç Ergin National Geographic'te",
      caption: "1996'da National Geographic Kanalı'nda yayınlandı: Ergin, Topkapı Sarayı'nda rehberlik yaparken.",
      play: 'Videoyu oynat',
    },
    coordPlace: 'Sultanahmet, Tarihi Yarımada',
    metrics: {
      yearsLabel: 'Yıl Tarihi Yarımada Deneyimi',
      langsLabel: 'Kişisel / Ekipte 9 Dil',
      legacyLabel: '1887’den Beri Aile Mirası',
    },
    cred: {
      frontKicker: 'Lisanslı Turist Rehberi',
      frontRole: 'Kurucu Delege · Türkiye Rehberler Odası',
      flipToBack: 'Belgeyi çevir',
      flipToFront: 'Ön yüz',
      backTitle: 'Resmi Yetki Bilgileri',
      rows: [
        ['Acenta', 'Oligarch Tour · TÜRSAB No: 14998'],
        ['Oda', 'Türkiye Rehberler Odası Kurucu Delegesi'],
        ['Diller', 'EN · DE · TR · 中文 (+5 ekip dili)'],
        ['Günlük Buluşma', 'Ayasofya Gişesi, 09:00–17:00'],
      ],
    },
    langSection: {
      heading: 'Bizzat rehberlik ettiği diller',
      teamBadge: 'Lisanslı ekiple toplam 9 dil',
    },
    stamps: {
      caption: 'Onaylı Yetki ve Saha Kaydı',
      s1Top: 'TARİHİ YARIMADA',
      s1Main: '32 YIL',
      s1Bottom: '1995’TEN BERİ',
      s2Top: 'REHBERLER ODASI',
      s2Main: 'KURUCU',
      s2Bottom: 'DELEGE · TÜRKİYE',
      s3Top: 'OLIGARCH TOUR',
      s3Main: '14998',
      s3Bottom: 'TÜRSAB BELGESİ',
    },
  },
  ru: {
   "coordPlace": "Султанахмет, Старый город",
   "cred": {
    "backTitle": "Официальные документы",
    "flipToBack": "Смотреть документы",
    "flipToFront": "Лицевая сторона",
    "frontKicker": "Лицензированный туристический гид",
    "frontRole": "Делегат-основатель · Палата гидов Турции",
    "rows": [
     [
      "Агентство",
      "Oligarch Tour · TÜRSAB № 14998"
     ],
     [
      "Палата",
      "Делегат-основатель, Палата гидов Турции"
     ],
     [
      "Языки",
      "EN · DE · TR · 中文 (+5 в команде)"
     ],
     [
      "Каждый день на месте",
      "Касса Айя-Софии, 09:00–17:00"
     ]
    ]
   },
   "langSection": {
    "heading": "Лично провожу экскурсии на",
    "teamBadge": "9 языков с лицензированной командой"
   },
   "metrics": {
    "langsLabel": "Лично / 9 языков с командой",
    "legacyLabel": "Семейное наследие с 1887 года",
    "yearsLabel": "Лет в Старом городе Стамбула"
   },
   "natgeo": {
    "caption": "Кадры National Geographic 1996 года: Эргин ведёт экскурсию по дворцу Топкапы.",
    "kicker": "National Geographic · 1996",
    "play": "Смотреть видео",
    "title": "Молодой Эргин на National Geographic"
   },
   "overline": "Лицензированный специалист по наследию · С 1995 года",
   "stamps": {
    "caption": "Подтверждённые документы и опыт работы на маршрутах",
    "s1Bottom": "С 1995 ГОДА",
    "s1Main": "32 ГОДА",
    "s1Top": "СТАРЫЙ ГОРОД СТАМБУЛА",
    "s2Bottom": "ДЕЛЕГАТ · ТУРЦИЯ",
    "s2Main": "ОСНОВАТЕЛЬ",
    "s2Top": "ПАЛАТА ГИДОВ",
    "s3Bottom": "ЛИЦЕНЗИЯ TÜRSAB",
    "s3Main": "14998",
    "s3Top": "OLIGARCH TOUR"
   },
   "video": {
    "caption": "Съёмка первой ночной музейной экскурсии по дворцу Топкапы, которую вёл Эргин. Материал подготовлен вместе с Министерством культуры и туризма и компанией SICPA. Эргин появляется с 0:25, поэтому видео начинается с этого момента.",
    "kicker": "",
    "play": "Смотреть видео",
    "title": "ДВОРЕЦ ТОПКАПЫ НОЧЬЮ: первая программа «Ночной музей», 29 июня 2024 года"
   }
  },
  "fr": {
   "coordPlace": "Sultanahmet, vieille ville",
   "cred": {
    "backTitle": "Titres officiels",
    "flipToBack": "Voir les titres officiels",
    "flipToFront": "Recto",
    "frontKicker": "Guide touristique agréé",
    "frontRole": "Délégué fondateur · Chambre des guides de Turquie",
    "rows": [
     [
      "Agence",
      "Oligarch Tour · TÜRSAB n° 14998"
     ],
     [
      "Chambre",
      "Délégué fondateur, Chambre des guides de Turquie"
     ],
     [
      "Langues",
      "EN · DE · TR · 中文 (+5 avec l'équipe agréée)"
     ],
     [
      "Bureau quotidien",
      "Billetterie de Sainte-Sophie, 09:00–17:00"
     ]
    ]
   },
   "langSection": {
    "heading": "Guidé personnellement en",
    "teamBadge": "9 langues avec une équipe agréée"
   },
   "metrics": {
    "langsLabel": "Langues personnelles / 9 langues avec l'équipe",
    "legacyLabel": "Héritage familial depuis 1887",
    "yearsLabel": "Années dans la vieille ville d'Istanbul"
   },
   "natgeo": {
    "caption": "Diffusé sur la chaîne National Geographic en 1996, Ergin guidant au palais de Topkapi.",
    "kicker": "National Geographic · 1996",
    "play": "Lire la vidéo",
    "title": "Un jeune Ergin sur National Geographic"
   },
   "overline": "Spécialiste du patrimoine agréé · Depuis 1995",
   "stamps": {
    "caption": "Titres vérifiés et parcours sur le terrain",
    "s1Bottom": "DEPUIS 1995",
    "s1Main": "32 ANS",
    "s1Top": "VIEILLE VILLE D'ISTANBUL",
    "s2Bottom": "DÉLÉGUÉ · TURQUIE",
    "s2Main": "FONDATEUR",
    "s2Top": "CHAMBRE DES GUIDES",
    "s3Bottom": "LICENCE TÜRSAB",
    "s3Main": "14998",
    "s3Top": "OLIGARCH TOUR"
   },
   "video": {
    "caption": "Filmé alors qu'Ergin menait la première visite nocturne au palais de Topkapi, produite en coopération avec le ministère de la Culture et du Tourisme et SICPA. Ergin apparaît à partir de 0:25, la lecture commence donc là.",
    "kicker": "",
    "play": "Lire la vidéo",
    "title": "LE PALAIS DE TOPKAPI LA NUIT, premier programme « Musée de nuit » au palais de Topkapi, tenu le 29 juin 2024"
   }
  }
};

export interface GuideBio {
  kicker: string;
  name: string;
  role: string;
  paras: string[];
  langs: string;
  tagline: string;
  pressNote: string;
}

// Ergin's own bio text, sent and approved by him on 2026-11-24 (EN is his
// wording verbatim; DE/ZH/TR are faithful translations of the same text).
export const GUIDE_BIO: Record<Locale, GuideBio> = {
  en: {
    kicker: 'Your Guide',
    name: 'Ergin Karakoyun',
    role: 'Licensed Tourist Guide | Istanbul Heritage Specialist',
    paras: [
      "With over 30 years of experience, I specialise in Byzantine and Ottoman history.",
      'A graduate of Marmara University, with an international background shaped in Germany, I combine academic knowledge with extensive field experience.',
      "In 2010, I produced 9 documentaries on Türkiye's historical and cultural heritage, each approximately 45 minutes long and available in 16 languages, covering destinations from Istanbul and Cappadocia to Hagia Sophia, Topkapı Palace and Ephesus.",
      'Coming from a family with roots in Istanbul dating back to 1887, I offer a unique perspective shaped by generations of local heritage.',
    ],
    langs: 'Professional Guiding & Cultural Experiences in English, German, Turkish and Chinese.',
    tagline: 'Licensed Istanbul guide since 1995.',
    pressNote: "Ergin Karakoyun served as a guide for journalists and visitors during the first 'Night Museum' program at Topkapı Palace, held on June 29, 2024.",
  },
  de: {
    kicker: 'Ihr Guide',
    name: 'Ergin Karakoyun',
    role: 'Lizenzierter Guide | Spezialist für Istanbuls Kulturerbe',
    paras: [
      'Seit über 30 Jahren zeige ich Gästen Istanbul, spezialisiert auf byzantinische und osmanische Geschichte. Ich erzähle die Stadt so, dass ihre Geschichte lebendig wird.',
      'Ich habe an der Marmara-Universität studiert und lange mit Deutschland zu tun gehabt. So verbinde ich Fachwissen mit über 30 Jahren Praxis auf der Straße.',
      '2010 habe ich 9 Dokumentarfilme über das historische und kulturelle Erbe der Türkei produziert, jeder etwa 45 Minuten lang und in 16 Sprachen verfügbar, von Istanbul und Kappadokien bis zur Hagia Sophia, zum Topkapi-Palast und nach Ephesus.',
      'Meine Familie lebt seit 1887 in Istanbul. Ich zeige Ihnen die Stadt so, wie sie mir von Generation zu Generation weitergegeben wurde.',
    ],
    langs: 'Führungen und kulturelle Programme auf Englisch, Deutsch, Türkisch und Chinesisch.',
    tagline: 'Mehr als eine Führung: eine Reise durch die Geschichte dieser Stadt.',
    pressNote: 'Beim ersten „Nachtmuseum“-Programm im Topkapı-Palast am 29. Juni 2024 führte Ergin Karakoyun Journalisten und Besucher.',
  },
  zh: {
    kicker: '您的导游',
    name: 'Ergin Karakoyun',
    role: '持证导游 | 伊斯坦布尔文化遗产专家',
    paras: [
      '30 多年带团经验，专长是拜占庭和奥斯曼历史，擅长把伊斯坦布尔的文化遗产讲清楚。',
      '我毕业于马尔马拉大学，也在德国生活过。我把书本知识和多年实地带团的经验结合在一起。',
      '2010 年，我做了 9 部土耳其历史文化遗产纪录片，每部约 45 分钟，译成 16 种语言，内容包括伊斯坦布尔、卡帕多奇亚、圣索菲亚大教堂、托普卡帕宫和以弗所等地。',
      '我的家族从 1887 年起就住在伊斯坦布尔。几代人在这里生活，我看这座城市的角度也因此不同。',
    ],
    langs: '提供英语、德语、土耳其语和中文的专业导览与文化体验。',
    tagline: '带您参观，也带您读懂伊斯坦布尔的历史。',
    pressNote: '2024年6月29日，在托普卡帕宫首个“夜博物馆”项目中，Ergin Karakoyun 为记者和游客带队参观。',
  },
  tr: {
    kicker: 'Rehberiniz',
    name: 'Ergin Karakoyun',
    role: 'Lisanslı Turist Rehberi | İstanbul Kültürel Miras Uzmanı',
    paras: [
      "30 yılı aşkın süredir rehberlik yapıyorum; uzmanlık alanım Bizans ve Osmanlı tarihi.",
      "Marmara Üniversitesi mezunuyum; Almanya'da edindiğim uluslararası deneyimi akademik bilgi ve uzun yılların saha pratiğiyle birleştiriyorum.",
      "2010'da Türkiye'nin tarihi ve kültürel mirası üzerine 9 belgesel hazırladım; her biri yaklaşık 45 dakika, 16 dilde yayınlandı. Konular İstanbul ve Kapadokya'dan Ayasofya, Topkapı Sarayı ve Efes'e uzanıyordu.",
      "Ailem 1887'den beri İstanbullu; anlattıklarım kitaplardan değil, bu şehirde geçmiş kuşaklardan gelir.",
    ],
    langs: 'İngilizce, Almanca, Türkçe ve Çince dillerinde profesyonel rehberlik yapıyorum.',
    tagline: '1995’ten beri lisanslı İstanbul rehberi.',
    pressNote: "Ergin Karakoyun, 29 Haziran 2024'te düzenlenen ilk 'Gece Müzesi' programında Topkapı Sarayı'nda gazeteciler ve ziyaretçiler için rehberlik yaptı.",
  },
  ru: {
   "kicker": "Ваш гид",
   "langs": "Провожу экскурсии и культурные программы на английском, немецком, турецком и китайском языках.",
   "name": "Ergin Karakoyun",
   "paras": [
    "У меня больше 30 лет опыта, а моя специализация: история Византии и Османской империи. Я показываю гостям культурное наследие Стамбула так, чтобы оно оживало.",
    "Я окончил Университет Мармара, а международный опыт получил в Германии. В работе соединяю академические знания с большой практикой на маршрутах.",
    "В 2010 году я снял 9 документальных фильмов об историческом и культурном наследии Турции. Каждый длится около 45 минут и вышел на 16 языках: Стамбул, Каппадокия, Айя-София, дворец Топкапы, Эфес.",
    "Моя семья живёт в Стамбуле с 1887 года, поэтому я смотрю на город взглядом человека, чья семья связана с ним уже несколько поколений."
   ],
   "pressNote": "Эргин Каракоюн был гидом для журналистов и гостей на первой программе «Ночной музей» во дворце Топкапы, которая прошла 29 июня 2024 года.",
   "role": "Лицензированный гид, специалист по наследию Стамбула",
   "tagline": "Это больше, чем экскурсия: знакомство с наследием и путешествие сквозь историю."
  },
  "fr": {
   "kicker": "Votre guide",
   "langs": "Guidage professionnel et expériences culturelles en anglais, allemand, turc et chinois.",
   "name": "Ergin Karakoyun",
   "paras": [
    "Avec plus de 30 ans d'expérience, je me spécialise dans l'histoire byzantine et ottomane.",
    "Diplômé de l'université de Marmara, avec un parcours international façonné en Allemagne, je combine les connaissances académiques avec une vaste expérience de terrain.",
    "En 2010, j'ai produit 9 documentaires sur le patrimoine historique et culturel de la Turquie, chacun d'environ 45 minutes et disponible en 16 langues, couvrant des destinations d'Istanbul et de la Cappadoce à Sainte-Sophie, au palais de Topkapi et à Éphèse.",
    "Issu d'une famille dont les racines à Istanbul remontent à 1887, j'offre un regard unique, façonné par des générations d'héritage local."
   ],
   "pressNote": "Ergin Karakoyun a servi de guide pour des journalistes et des visiteurs lors du premier programme « Musée de nuit » au palais de Topkapi, tenu le 29 juin 2024.",
   "role": "Guide touristique agréé | Spécialiste du patrimoine d'Istanbul",
   "tagline": "Guide agréé d'Istanbul depuis 1995."
  }
};

// Batch E (2026-12-02): Ergin's own photos of real tours, shown as the
// "in the field" strip on /guide. Captions are factual only — the place
// and the guiding, in each locale; no guest names, no quotes. The photo
// set is the approved set cleared for publication.
export const GUIDE_FIELD_TITLE: Record<Locale, string> = {
  en: 'Ergin in the field',
  de: 'Ergin im Einsatz',
  zh: 'Ergin 带团现场',
  tr: 'Ergin sahada',
  ru: 'Эргин на экскурсиях',
  "fr": "Ergin sur le terrain"
};

export interface GuideFieldPhoto {
  src: string;
  caption: Record<Locale, string>;
}

export const GUIDE_FIELD_PHOTOS: GuideFieldPhoto[] = [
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
  {
    src: 'guide-guests-germany.webp',
    caption: {
      en: 'Ergin guiding guests from Germany inside Hagia Sophia',
      de: 'Ergin führt Gäste aus Deutschland durch die Hagia Sophia',
      zh: 'Ergin 为来自德国的游客讲解圣索菲亚大教堂',
      tr: "Ergin, Ayasofya'da Almanya'dan gelen misafirlerine rehberlik ederken",
      ru: 'Эргин ведёт экскурсию для гостей из Германии внутри собора Святой Софии',
      "fr": "Ergin guidant des invités venus d'Allemagne à l'intérieur de Sainte-Sophie"
    },
  },
  {
    src: 'guide-explaining.webp',
    caption: {
      en: 'Ergin with Nusret (Salt Bae) at his Istanbul restaurant',
      de: 'Ergin mit Nusret (Salt Bae) in dessen Istanbuler Restaurant',
      zh: 'Ergin 与 Nusret（Salt Bae）在他伊斯坦布尔的餐厅',
      tr: "Ergin, Nusret (Salt Bae) ile İstanbul'daki restoranında",
      ru: 'Эргин с Нусретом (Salt Bae) в его стамбульском ресторане',
      "fr": "Ergin avec Nusret (Salt Bae) dans son restaurant d'Istanbul"
    },
  },
  {
    src: 'guide-topkapi-divan.webp',
    caption: {
      en: 'Ergin with a private group at Topkapi Palace',
      de: 'Ergin mit einer privaten Gruppe im Topkapi-Palast',
      zh: 'Ergin 与私人团在托普卡帕宫',
      tr: "Ergin, Topkapı Sarayı'nda özel grubuyla",
      ru: 'Эргин с частной группой во дворце Топкапы',
      "fr": "Ergin avec un groupe privé au palais de Topkapi"
    },
  },
  {
    src: 'guide-group-men.webp',
    caption: {
      en: 'A private group with Ergin inside Hagia Sophia',
      de: 'Eine private Gruppe mit Ergin in der Hagia Sophia',
      zh: '私人团与 Ergin 在圣索菲亚大教堂内',
      tr: "Ayasofya'da Ergin ile özel bir grup",
      ru: 'Частная группа с Эргином внутри собора Святой Софии',
      "fr": "Un groupe privé avec Ergin à l'intérieur de Sainte-Sophie"
    },
  },
  {
    src: 'guide-chandelier-guests.webp',
    caption: {
      en: 'Ergin with guests under the chandeliers of Hagia Sophia',
      de: 'Ergin mit Gästen unter den Leuchtern der Hagia Sophia',
      zh: 'Ergin 与游客在圣索菲亚大教堂的吊灯下',
      tr: "Ergin, Ayasofya'nın avizeleri altında misafirleriyle",
      ru: 'Эргин с гостями под люстрами собора Святой Софии',
      "fr": "Ergin avec des invités sous les lustres de Sainte-Sophie"
    },
  },
  {
    src: 'guide-two-guests.webp',
    caption: {
      en: 'Ergin with two guests inside Hagia Sophia',
      de: 'Ergin mit zwei Gästen in der Hagia Sophia',
      zh: 'Ergin 与两位游客在圣索菲亚大教堂内',
      tr: "Ergin, Ayasofya'da iki misafiriyle",
      ru: 'Эргин с двумя гостями внутри собора Святой Софии',
      "fr": "Ergin avec deux invités à l'intérieur de Sainte-Sophie"
    },
  },
  {
    src: 'guide-guests-selfie.webp',
    caption: {
      en: 'Ergin with four guests inside Hagia Sophia',
      de: 'Ergin mit vier Gästen in der Hagia Sophia',
      zh: 'Ergin 与四位游客在圣索菲亚大教堂内',
      tr: "Ergin, Ayasofya'da dört misafiriyle",
      ru: 'Эргин с четырьмя гостями внутри собора Святой Софии',
      "fr": "Ergin avec quatre invités à l'intérieur de Sainte-Sophie"
    },
  },
];
