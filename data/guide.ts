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
      'Willkommen in Sultanahmet. Zweiunddreißig Jahre auf diesen Steinen — und die Hagia Sophia belohnt noch immer jeden ruhigen Blick.',
  },
  zh: {
    label: '中文',
    native: '中文',
    quote:
      '欢迎来到苏丹艾哈迈德。三十二年行走于古城石阶之间，圣索菲亚的每一道光影依然值得细细驻足。',
  },
};

export const GUIDE_COPY: Record<Locale, GuideCopy> = {
  en: {
    overline: 'Licensed Heritage Specialist · Since 1995',
    video: {
      kicker: '',
      title: "TOPKAPI PALACE AT NIGHT — first 'Night Museum' program at Topkapı Palace, held on June 29, 2024",
      caption: 'Filmed as Ergin led the first night museum tour at Topkapi Palace — produced in cooperation with the Ministry of Culture and Tourism and SICPA. Ergin appears from 0:25, so playback starts there.',
      play: 'Play the video',
    },
    natgeo: {
      kicker: 'National Geographic · 1996',
      title: 'A young Ergin on National Geographic',
      caption: 'Broadcast on the National Geographic Channel in 1996 — Ergin guiding at Topkapi Palace.',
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
        ['Languages', 'EN · DE · 中文 (+6 licensed team)'],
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
    overline: 'Lizenzierter Kulturerbe-Spezialist · Seit 1995',
    video: {
      kicker: '',
      title: 'TOPKAPI-PALAST BEI NACHT — das erste „Nachtmuseum“-Programm im Topkapı-Palast, am 29. Juni 2024',
      caption: 'Gedreht, als Ergin die erste Nachtmuseum-Tour im Topkapi-Palast führte — entstanden in Zusammenarbeit mit dem Ministerium für Kultur und Tourismus und SICPA. Ergin ist ab 0:25 zu sehen, daher startet die Wiedergabe dort.',
      play: 'Video abspielen',
    },
    natgeo: {
      kicker: 'National Geographic · 1996',
      title: 'Der junge Ergin auf National Geographic',
      caption: '1996 im National Geographic Channel ausgestrahlt — Ergin als Guide im Topkapi-Palast.',
      play: 'Video abspielen',
    },
    coordPlace: 'Sultanahmet, Altstadt',
    metrics: {
      yearsLabel: 'Jahre in der Altstadt',
      langsLabel: 'Persönlich / 9 Team-Sprachen',
      legacyLabel: 'Familienerbe seit 1887',
    },
    cred: {
      frontKicker: 'Lizenzierter Touristenguide',
      frontRole: 'Gründungsdelegierter · Kammer der türkischen Guides',
      flipToBack: 'Ausweis drehen',
      flipToFront: 'Vorderseite',
      backTitle: 'Offizielle Zulassung',
      rows: [
        ['Agentur', 'Oligarch Tour · TÜRSAB Nr. 14998'],
        ['Kammer', 'Gründungsdelegierter der Guides-Kammer'],
        ['Sprachen', 'EN · DE · 中文 (+6 im Team)'],
        ['Täglicher Treffpunkt', 'Kasse der Hagia Sophia, 09:00–17:00'],
      ],
    },
    langSection: {
      heading: 'Persönlich geführt auf',
      teamBadge: '9 Sprachen mit lizenziertem Team',
    },
    stamps: {
      caption: 'Verifizierte Qualifikationen',
      s1Top: 'ISTANBUL ALTSTADT',
      s1Main: '32 JAHRE',
      s1Bottom: 'SEIT 1995',
      s2Top: 'GUIDES-KAMMER',
      s2Main: 'GRÜNDER',
      s2Bottom: 'DELEGIERTER · TR',
      s3Top: 'OLIGARCH TOUR',
      s3Main: '14998',
      s3Bottom: 'TÜRSAB LIZENZ',
    },
  },
  zh: {
    overline: '持证历史遗产专家 · 自1995年以来',
    video: {
      kicker: '',
      title: '夜访托普卡珀宫——托普卡珀宫首个“夜博物馆”项目,2024年6月29日',
      caption: '本片拍摄于 Ergin 带领托普卡帕宫首个夜间博物馆之旅之时，由土耳其文化和旅游部与 SICPA 合作制作。Ergin 从 0:25 开始出现，因此将从那里开始播放。',
      play: '播放视频',
    },
    natgeo: {
      kicker: '国家地理 · 1996',
      title: '年轻的 Ergin 登上国家地理频道',
      caption: '1996 年在国家地理频道播出——Ergin 在托普卡帕宫担任导游。',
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
        ['语言', 'EN · DE · 中文（团队共 9 语）'],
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
      s1Bottom: '自1995年以来',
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
      title: "GECE TOPKAPI SARAYI — Topkapı Sarayı'nda düzenlenen ilk 'Gece Müzesi' programı, 29 Haziran 2024",
      caption: "Ergin'in Topkapı Sarayı'ndaki ilk gece müze turunu yaparken çekildi; Kültür ve Turizm Bakanlığı ile SICPA iş birliğiyle hazırlandı. Ergin 0:25'ten itibaren görünüyor, oynatma oradan başlıyor.",
      play: 'Videoyu oynat',
    },
    natgeo: {
      kicker: 'National Geographic · 1996',
      title: "Genç Ergin National Geographic'te",
      caption: "1996'da National Geographic Kanalı'nda yayınlandı — Ergin, Topkapı Sarayı'nda rehberlik yaparken.",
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
        ['Diller', 'EN · DE · 中文 (+6 ekip dili)'],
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
      "EN · DE · 中文 (+6 в команде)"
     ],
     [
      "Ежедневный пост",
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
    "caption": "Трансляция на канале National Geographic в 1996 году — Эргин проводит экскурсию во дворце Топкапы.",
    "kicker": "National Geographic · 1996",
    "play": "Смотреть видео",
    "title": "Молодой Эргин на National Geographic"
   },
   "overline": "Лицензированный специалист по наследию · С 1995 года",
   "stamps": {
    "caption": "Подтверждённые документы и полевой послужной список",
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
    "caption": "Съёмка первой ночной музейной экскурсии во дворце Топкапы, которую вёл Эргин, — подготовлено в сотрудничестве с Министерством культуры и туризма и SICPA. Эргин появляется с 0:25, поэтому воспроизведение начинается с этого момента.",
    "kicker": "",
    "play": "Смотреть видео",
    "title": "ДВОРЕЦ ТОПКАПЫ НОЧЬЮ — первая программа «Ночной музей» во дворце Топкапы, состоявшаяся 29 июня 2024 года"
   }
  },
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
      "With over 30 years of experience, specialized in Byzantine and Ottoman history, bringing Istanbul's extraordinary cultural heritage to life.",
      'A graduate of Marmara University, with an international background shaped in Germany, I combine academic knowledge with extensive field experience.',
      "In 2010, I produced 9 documentaries on Türkiye's historical and cultural heritage, each approximately 45 minutes long and available in 16 languages, covering destinations from Istanbul and Cappadocia to Hagia Sophia, Topkapı Palace and Ephesus.",
      'Coming from a family with roots in Istanbul dating back to 1887, I offer a unique perspective shaped by generations of local heritage.',
    ],
    langs: 'Professional Guiding & Cultural Experiences in English, German, Russian and Chinese.',
    tagline: 'Beyond guiding. Discovering heritage — More than a tour. A journey through history.',
    pressNote: "Ergin Karakoyun served as a guide for journalists and visitors during the first 'Night Museum' program at Topkapı Palace, held on June 29, 2024.",
  },
  de: {
    kicker: 'Ihr Guide',
    name: 'Ergin Karakoyun',
    role: 'Lizenzierter Fremdenführer | Istanbul-Kulturerbe-Spezialist',
    paras: [
      'Mit über 30 Jahren Erfahrung, spezialisiert auf byzantinische und osmanische Geschichte, erwecke ich Istanbuls außergewöhnliches kulturelles Erbe zum Leben.',
      'Als Absolvent der Marmara-Universität, mit einem in Deutschland geprägten internationalen Hintergrund, verbinde ich akademisches Wissen mit umfangreicher Praxiserfahrung.',
      '2010 produzierte ich 9 Dokumentationen über das historische und kulturelle Erbe der Türkei, jede etwa 45 Minuten lang und in 16 Sprachen verfügbar — von Istanbul und Kappadokien bis zur Hagia Sophia, dem Topkapi-Palast und Ephesus.',
      'Aus einer Familie stammend, deren Wurzeln in Istanbul bis 1887 zurückreichen, biete ich eine einzigartige Perspektive, geprägt von Generationen lokaler Tradition.',
    ],
    langs: 'Professionelle Führungen & kulturelle Erlebnisse auf Englisch, Deutsch, Russisch und Chinesisch.',
    tagline: 'Mehr als Führung. Erbe entdecken — Mehr als eine Tour. Eine Reise durch die Geschichte.',
    pressNote: 'Ergin Karakoyun war beim ersten „Nachtmuseum“-Programm im Topkapı-Palast am 29. Juni 2024 als Guide für Journalisten und Besucher tätig.',
  },
  zh: {
    kicker: '您的导游',
    name: 'Ergin Karakoyun',
    role: '持证导游 | 伊斯坦布尔文化遗产专家',
    paras: [
      '拥有 30 多年经验，专攻拜占庭与奥斯曼历史，致力于让伊斯坦布尔非凡的文化遗产鲜活呈现。',
      '毕业于马尔马拉大学，拥有在德国塑造的国际背景，我将学术知识与丰富的实地经验相结合。',
      '2010 年，我制作了 9 部关于土耳其历史文化遗产的纪录片，每部约 45 分钟，译有 16 种语言，涵盖伊斯坦布尔、卡帕多奇亚、圣索菲亚大教堂、托普卡帕宫和以弗所等地。',
      '我的家族自 1887 年起便扎根于伊斯坦布尔，这赋予我由几代本地传承塑造的独特视角。',
    ],
    langs: '提供英语、德语、俄语和中文的专业导览与文化体验。',
    tagline: '超越导览，探索遗产——不止是一次旅行，更是一段穿越历史的旅程。',
    pressNote: '2024年6月29日,在托普卡珀宫首个“夜博物馆”项目中,Ergin Karakoyun 担任记者与游客的导游。',
  },
  tr: {
    kicker: 'Rehberiniz',
    name: 'Ergin Karakoyun',
    role: 'Lisanslı Turist Rehberi | İstanbul Kültürel Miras Uzmanı',
    paras: [
      "30 yılı aşkın deneyimimle, Bizans ve Osmanlı tarihi uzmanı olarak İstanbul'un olağanüstü kültürel mirasını hayata taşıyorum.",
      "Marmara Üniversitesi mezunuyum; Almanya'da şekillenen uluslararası geçmişimle akademik bilgiyi kapsamlı saha deneyimiyle birleştiriyorum.",
      "2010 yılında, Türkiye'nin tarihi ve kültürel mirasına dair, her biri yaklaşık 45 dakika ve 16 dilde mevcut 9 belgesel hazırladım; İstanbul ve Kapadokya'dan Ayasofya, Topkapı Sarayı ve Efes'e uzanan destinasyonları kapsıyordu.",
      "Kökleri İstanbul'da 1887'ye uzanan bir aileden geldiğim için, nesillerin yerel mirasıyla şekillenmiş benzersiz bir bakış açısı sunuyorum.",
    ],
    langs: 'İngilizce, Almanca, Rusça ve Çince profesyonel rehberlik ve kültürel deneyimler.',
    tagline: 'Rehberliğin ötesinde. Mirası keşfetmek — Bir turdan fazlası. Tarih içinde bir yolculuk.',
    pressNote: "Ergin Karakoyun, 29 Haziran 2024'te düzenlenen ilk 'Gece Müzesi' programında Topkapı Sarayı'nda gazeteciler ve ziyaretçiler için rehberlik yaptı.",
  },
  ru: {
   "kicker": "Ваш гид",
   "langs": "Профессиональные экскурсии и культурные программы на английском, немецком, русском и китайском языках.",
   "name": "Ergin Karakoyun",
   "paras": [
    "Более 30 лет опыта, специализация — история Византии и Османской империи; я оживляю для гостей необыкновенное культурное наследие Стамбула.",
    "Выпускник Университета Мармара, с международным опытом, сформированным в Германии, я соединяю академические знания с обширной практической работой в поле.",
    "В 2010 году я снял 9 документальных фильмов об историческом и культурном наследии Турции — каждый около 45 минут, на 16 языках: от Стамбула и Каппадокии до Айя-Софии, дворца Топкапы и Эфеса.",
    "Я родом из семьи, чьи стамбульские корни уходят в 1887 год, и предлагаю гостям особый взгляд, сформированный поколениями местного наследия."
   ],
   "pressNote": "Эргин Каракоюн был гидом для журналистов и гостей первой программы «Ночной музей» во дворце Топкапы, состоявшейся 29 июня 2024 года.",
   "role": "Лицензированный туристический гид | Специалист по наследию Стамбула",
   "tagline": "Больше, чем экскурсия. Открытие наследия — не просто тур, а путешествие сквозь историю."
  },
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
  {
    src: 'guide-guests-germany.webp',
    caption: {
      en: 'Ergin guiding guests from Germany inside Hagia Sophia',
      de: 'Ergin führt Gäste aus Deutschland durch die Hagia Sophia',
      zh: 'Ergin 为来自德国的游客讲解圣索菲亚大教堂',
      tr: "Ergin, Ayasofya'da Almanya'dan gelen misafirlerine rehberlik ederken",
      ru: 'Эргин ведёт экскурсию для гостей из Германии внутри собора Святой Софии',
    },
  },
  {
    src: 'guide-explaining.webp',
    caption: {
      en: 'Ergin explaining Hagia Sophia to a private group',
      de: 'Ergin erklärt einer privaten Gruppe die Hagia Sophia',
      zh: 'Ergin 向私人团讲解圣索菲亚大教堂',
      tr: "Ergin, özel bir gruba Ayasofya'yı anlatırken",
      ru: 'Эргин рассказывает частной группе о соборе Святой Софии',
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
    },
  },
  {
    src: 'guide-chandelier-selfie.webp',
    caption: {
      en: 'Ergin with a guest under the chandeliers of Hagia Sophia',
      de: 'Ergin mit einem Gast unter den Leuchtern der Hagia Sophia',
      zh: 'Ergin 与一位游客在圣索菲亚大教堂的吊灯下',
      tr: "Ergin, Ayasofya'nın avizeleri altında bir misafiriyle",
      ru: 'Эргин с гостем под люстрами собора Святой Софии',
    },
  },
];
