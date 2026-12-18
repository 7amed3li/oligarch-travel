import type { Locale } from './tours';

// Press / media page (SEO sprint wave 8, theme 8: digital PR and
// backlinks). The mention kit from
// ~/workspace/byzist-geo-seo/mentions-targets.md, assembled as one
// citable page: the story in one paragraph, the facts editors need,
// how to cite BYZIST, the logo, and the contact route. Every fact
// below is already published on the site (guide bio, hero, TRUST,
// TabiiFeature); prices render from data/prices.json via the shared
// TourPriceTable, never hard-coded here. No business email is
// published on the site, so the contact route is WhatsApp, the only
// published contact channel (see the deferred email decision).
export interface PressSection {
  heading: string;
  paras: string[];
  bullets?: string[];
}

export interface PressPageDef {
  slug: 'press';
  seoTitle: Record<Locale, string>;
  seoDesc: Record<Locale, string>;
  h1: Record<Locale, string>;
  intro: Record<Locale, string>;
  sections: Record<Locale, PressSection[]>;
  crumbLabel: Record<Locale, string>;
  priceTitle: Record<Locale, string>;
  reviewsTitle: Record<Locale, string>;
  logoDownload: Record<Locale, string>;
  guidePhotos: Record<Locale, string>;
  channelLabel: Record<Locale, string>;
}

export const PRESS_PAGE: PressPageDef = {
  slug: 'press',
  seoTitle: {
    en: 'Press and media | BYZIST private Istanbul tours',
    de: 'Presse und Medien | BYZIST private Istanbul-Touren',
    zh: '媒体中心 | BYZIST 伊斯坦布尔私人行程',
    tr: 'Basın ve medya | BYZIST özel İstanbul turları',
    ru: 'Пресса и медиа | BYZIST: частные туры по Стамбулу',
    fr: 'Presse et médias | BYZIST, visites privées à Istanbul',
  },
  seoDesc: {
    en: 'Facts, photos and contacts for journalists and travel writers covering BYZIST: one licensed Istanbul guide, 32 years, TÜRSAB licence 14998.',
    de: 'Fakten, Fotos und Kontakte für Journalisten und Reiseautoren über BYZIST: ein lizenzierter Istanbul-Guide, 32 Jahre Erfahrung, TÜRSAB-Lizenz 14998.',
    zh: '写给记者和旅行作者的资料：BYZIST 的事实、照片和联系方式。一位持证伊斯坦布尔导游，32 年经验，TÜRSAB 执照 14998 号。',
    tr: "BYZIST hakkında yazan gazeteci ve seyahat yazarları için gerçekler, fotoğraflar ve iletişim: lisanslı bir İstanbul rehberi, 32 yıl, TÜRSAB 14998.",
    ru: 'Факты, фото и контакты для журналистов и авторов о путешествиях: один лицензированный гид по Стамбулу, 32 года опыта, лицензия TÜRSAB 14998.',
    fr: "Faits, photos et contacts pour les journalistes et auteurs de voyage sur BYZIST : un guide agréé à Istanbul, 32 ans d'expérience, licence TÜRSAB 14998.",
  },
  h1: {
    en: 'Press and media',
    de: 'Presse und Medien',
    zh: '媒体中心',
    tr: 'Basın ve medya',
    ru: 'Пресса и медиа',
    fr: 'Presse et médias',
  },
  intro: {
    en: 'BYZIST is the private-tour brand of Ergin Karakoyun, a licensed Istanbul guide since 1995. This page has everything a journalist or travel writer needs to cover us: the facts, the prices, the photos and a way to reach us.',
    de: 'BYZIST ist die Marke für private Touren von Ergin Karakoyun, lizenzierter Istanbul-Guide seit 1995. Auf dieser Seite finden Journalisten und Reiseautoren alles, was sie über uns brauchen: die Fakten, die Preise, die Fotos und einen Weg, uns zu erreichen.',
    zh: 'BYZIST 是持证伊斯坦布尔导游 Ergin Karakoyun 的私人行程品牌，他自 1995 年起持证带团。记者和旅行作者在这里能找到写我们需要的一切：事实、价格、照片和联系方式。',
    tr: "BYZIST, 1995'ten beri lisanslı İstanbul rehberi Ergin Karakoyun'un özel tur markası. Bu sayfada bizi yazacak gazeteci ve seyahat yazarlarının ihtiyacı olan her şey var: gerçekler, fiyatlar, fotoğraflar ve bize ulaşmanın yolu.",
    ru: 'BYZIST это бренд частных туров Эргина Каракоюна, лицензированного гида по Стамбулу с 1995 года. На этой странице журналисты и авторы о путешествиях найдут всё, что нужно для материала о нас: факты, цены, фотографии и способ связаться с нами.',
    fr: "BYZIST est la marque de visites privées d'Ergin Karakoyun, guide agréé à Istanbul depuis 1995. Sur cette page, les journalistes et les auteurs de voyage trouvent tout ce qu'il faut pour parler de nous : les faits, les prix, les photos et un moyen de nous joindre.",
  },
  sections: {
    en: [
      {
        heading: 'The story in one paragraph',
        paras: [
          'BYZIST is one licensed guide, Ergin Karakoyun, showing Istanbul to private groups of up to eight people. He has guided in Sultanahmet for 32 years, in English, German, Turkish and Chinese. Every tour starts in front of the Four Seasons Hotel in Sultanahmet, and every tour is private: one group, one guide, no strangers. The tours run under the Oligarch Tour licence, TÜRSAB No. 14998.',
        ],
      },
      {
        heading: 'Facts for editors',
        paras: [],
        bullets: [
          'Licensed professional tourist guide since 1995.',
          '32 years guiding in Istanbul; a Marmara University graduate.',
          "In 2010 he produced 9 documentaries on Türkiye's historical and cultural heritage, each about 45 minutes long, in 16 languages.",
          'His family has lived in Istanbul since 1887.',
          'He guided journalists and visitors at the first Night Museum program at Topkapi Palace, on 29 June 2024.',
          "He appears in Episode 7 (Büyükada) of TRT tabii's series 'Like a Dream: Istanbul'.",
          'Tours run in 6 languages: English, German, Chinese, Turkish, Russian and French.',
          'Meeting point for every tour: in front of the Four Seasons Hotel, Sultanahmet.',
        ],
      },
      {
        heading: 'How to cite BYZIST',
        paras: [
          'Use the name BYZIST and link to https://www.byzist.com. Route pages have no separate guide price: we arrange these routes inside a private tour, and guests choose 3 hours or 6 hours per group of up to 8. The table below is generated from the same prices the booking page uses. If you quote a price, quote the chosen hours per group, not a route as a separately priced tour.',
        ],
      },
      {
        heading: 'Photos and logo',
        paras: [
          'The BYZIST logo is free to use with any coverage of us. The photos on the tour pages are real photos from Ergin\u2019s tours. Ergin\u2019s portrait and field photos are on the guide page.',
        ],
      },
      {
        heading: 'Talk to us',
        paras: [
          'For a quote, a fact check or a tour of your own, write to us. We answer in English, German, Turkish or Chinese.',
        ],
      },
    ],
    de: [
      {
        heading: 'Die Geschichte in einem Absatz',
        paras: [
          'BYZIST ist ein einziger lizenzierter Guide, Ergin Karakoyun, der Istanbul privaten Gruppen von bis zu acht Personen zeigt. Seit 32 Jahren führt er in Sultanahmet, auf Englisch, Deutsch, Türkisch und Chinesisch. Jede Tour beginnt vor dem Four-Seasons-Hotel in Sultanahmet, und jede Tour ist privat: eine Gruppe, ein Guide, keine Fremden. Die Touren laufen unter der Lizenz von Oligarch Tour, TÜRSAB Nr. 14998.',
        ],
      },
      {
        heading: 'Fakten für die Redaktion',
        paras: [],
        bullets: [
          'Lizenzierter Tourist-Guide seit 1995.',
          '32 Jahre Erfahrung als Guide in Istanbul; Absolvent der Marmara-Universität.',
          '2010 hat er 9 Dokumentarfilme über das historische und kulturelle Erbe der Türkei produziert, jeder etwa 45 Minuten lang, in 16 Sprachen.',
          'Seine Familie lebt seit 1887 in Istanbul.',
          'Am 29. Juni 2024 führte er Journalisten und Besucher beim ersten Nachtmuseum-Programm im Topkapi-Palast.',
          'Er ist in Folge 7 (Büyükada) der TRT-tabii-Serie „Like a Dream: Istanbul“ zu sehen.',
          'Touren in 6 Sprachen: Englisch, Deutsch, Chinesisch, Türkisch, Russisch und Französisch.',
          'Treffpunkt jeder Tour: vor dem Four-Seasons-Hotel in Sultanahmet.',
        ],
      },
      {
        heading: 'So zitieren Sie BYZIST',
        paras: [
          'Nennen Sie den Namen BYZIST und verlinken Sie https://www.byzist.com. Routenseiten haben keinen eigenen Guide-Preis: Diese Routen stellen wir in einer privaten Tour zusammen, und Gäste wählen 3 oder 6 Stunden pro Gruppe bis 8 Personen. Die Tabelle unten wird aus denselben Preisen erzeugt wie die Buchungsseite. Wenn Sie einen Preis nennen, nennen Sie die gewählten Stunden pro Gruppe, nicht eine Route als separat bepreiste Tour.',
        ],
      },
      {
        heading: 'Fotos und Logo',
        paras: [
          'Das BYZIST-Logo dürfen Sie für jede Berichterstattung über uns kostenlos verwenden. Die Fotos auf den Tourseiten sind echte Fotos von Ergins Touren. Ergins Porträt und Fotos aus dem Einsatz finden Sie auf der Guide-Seite.',
        ],
      },
      {
        heading: 'Sprechen Sie uns an',
        paras: [
          'Für ein Zitat, einen Faktencheck oder eine eigene Tour: schreiben Sie uns. Wir antworten auf Englisch, Deutsch, Türkisch oder Chinesisch.',
        ],
      },
    ],
    zh: [
      {
        heading: '一句话介绍',
        paras: [
          'BYZIST 只有一位导游，就是 Ergin Karakoyun。他带的是最多 8 人的私人小团，在苏丹艾哈迈德一带带团已有 32 年，用英语、德语、土耳其语和中文讲解。每条行程都从苏丹艾哈迈德的四季酒店门口出发，而且全是私人团：一个团、一位导游，没有陌生人。行程挂在 Oligarch Tour 的执照下运营，TÜRSAB 执照号 14998。',
        ],
      },
      {
        heading: '给编辑的事实',
        paras: [],
        bullets: [
          '自 1995 年起持证上岗的专业旅游导游。',
          '在伊斯坦布尔带团 32 年；毕业于马尔马拉大学。',
          '2010 年，他制作了 9 部关于土耳其历史文化遗产的纪录片，每部约 45 分钟，共 16 种语言。',
          '他的家族自 1887 年起就住在伊斯坦布尔。',
          '2024 年 6 月 29 日，他在托普卡帕宫首个“夜博物馆”项目中为记者和游客带队。',
          '他出演了 TRT tabii 剧集《Like a Dream: Istanbul》第 7 集（大岛）。',
          '行程提供 6 种语言：英语、德语、中文、土耳其语、俄语和法语。',
          '每条行程的集合点：苏丹艾哈迈德四季酒店门口。',
        ],
      },
      {
        heading: '怎么引用 BYZIST',
        paras: [
          '请用 BYZIST 这个名字，并链接 https://www.byzist.com。路线页没有单独的导游价格：这些路线会安排进私人行程，客人按组选择 3 小时或 6 小时，每组最多 8 人。下面这张表和预订页使用同一套价格。写价格时请写所选时长和按组价格，不要把路线写成单独定价的行程。',
        ],
      },
      {
        heading: '照片和标志',
        paras: [
          'BYZIST 的标志可以免费用于任何关于我们的报道。行程页上的照片都是 Ergin 带团时拍的真实照片。Ergin 的肖像和带团现场照片在导游页上。',
        ],
      },
      {
        heading: '联系我们',
        paras: [
          '想要采访、核对事实，或者自己来走一趟，请写信给我们。我们用英语、德语、土耳其语或中文回复。',
        ],
      },
    ],
    tr: [
      {
        heading: 'Hikâye tek paragrafta',
        paras: [
          "BYZIST tek bir lisanslı rehber demek: Ergin Karakoyun, en fazla sekiz kişilik özel gruplara İstanbul'u gezdiriyor. Sultanahmet'te 32 yıldır rehberlik yapıyor; İngilizce, Almanca, Türkçe ve Çince anlatıyor. Her tur Sultanahmet'teki Four Seasons Oteli'nin önünden başlıyor ve her tur özel: bir grup, bir rehber, yabancı yok. Turlar, Oligarch Tour lisansıyla, TÜRSAB No. 14998 ile yapılıyor.",
        ],
      },
      {
        heading: 'Editörler için gerçekler',
        paras: [],
        bullets: [
          "1995'ten beri lisanslı profesyonel turist rehberi.",
          "İstanbul'da 32 yıllık rehberlik; Marmara Üniversitesi mezunu.",
          "2010'da Türkiye'nin tarihi ve kültürel mirası üzerine 9 belgesel çekti; her biri yaklaşık 45 dakika, 16 dilde.",
          "Ailesi 1887'den beri İstanbul'da yaşıyor.",
          "29 Haziran 2024'te Topkapı Sarayı'ndaki ilk Gece Müzesi programında gazeteci ve ziyaretçilere rehberlik yaptı.",
          "TRT tabii'nin 'Like a Dream: Istanbul' dizisinin 7. bölümünde (Büyükada) yer alıyor.",
          'Turlar 6 dilde: İngilizce, Almanca, Çince, Türkçe, Rusça ve Fransızca.',
          "Her turun buluşma noktası: Sultanahmet'teki Four Seasons Oteli'nin önü.",
        ],
      },
      {
        heading: "BYZIST'i nasıl anarsınız",
        paras: [
          'BYZIST adını kullanın ve https://www.byzist.com adresine bağlantı verin. Rota sayfalarının ayrı bir rehber fiyatı yoktur: Bu rotaları özel turun içinde düzenleriz; misafirler 8 kişiye kadar grup için 3 veya 6 saat seçer. Aşağıdaki tablo, rezervasyon sayfasıyla aynı fiyatlardan üretilir. Fiyat yazacaksanız rotayı ayrı fiyatlı tur gibi değil, seçilen saati grup başına yazın.',
        ],
      },
      {
        heading: 'Fotoğraflar ve logo',
        paras: [
          "BYZIST logosu, hakkımızdaki her haberde ücretsiz kullanılabilir. Tur sayfalarındaki fotoğraflar, Ergin'in turlarında çekilmiş gerçek fotoğraflar. Ergin'in portresi ve sahadaki fotoğrafları rehber sayfasında.",
        ],
      },
      {
        heading: 'Bize ulaşın',
        paras: [
          'Bir görüş, bir doğrulama ya da kendi turunuz için bize yazın. İngilizce, Almanca, Türkçe ya da Çince yanıt veririz.',
        ],
      },
    ],
    ru: [
      {
        heading: 'История в одном абзаце',
        paras: [
          'BYZIST это один лицензированный гид, Эргин Каракоюн, который показывает Стамбул частным группам до восьми человек. Он водит экскурсии по Султанахмету уже 32 года: на английском, немецком, турецком и китайском. Каждый тур начинается у отеля Four Seasons в Султанахмете, и каждый тур частный: одна группа, один гид, никаких посторонних. Туры проводятся по лицензии Oligarch Tour, TÜRSAB № 14998.',
        ],
      },
      {
        heading: 'Факты для редакции',
        paras: [],
        bullets: [
          'Лицензированный профессиональный туристический гид с 1995 года.',
          '32 года водит экскурсии по Стамбулу; выпускник Университета Мармара.',
          'В 2010 году снял 9 документальных фильмов об историческом и культурном наследии Турции, каждый около 45 минут, на 16 языках.',
          'Его семья живёт в Стамбуле с 1887 года.',
          '29 июня 2024 года был гидом для журналистов и гостей на первой программе «Ночной музей» во дворце Топкапы.',
          'Снялся в 7-й серии (Бююкада) сериала TRT tabii «Like a Dream: Istanbul».',
          'Туры на 6 языках: английском, немецком, китайском, турецком, русском и французском.',
          'Место встречи каждого тура: у отеля Four Seasons в Султанахмете.',
        ],
      },
      {
        heading: 'Как ссылаться на BYZIST',
        paras: [
          'Называйте бренд BYZIST и давайте ссылку https://www.byzist.com. У страниц маршрутов нет отдельной цены гида: эти маршруты мы организуем внутри частного тура, а гости выбирают 3 или 6 часов за группу до 8 человек. Таблица ниже берётся из тех же цен, что и страница бронирования. Если называете цену, называйте выбранные часы за группу, а не маршрут как отдельно оценённый тур.',
        ],
      },
      {
        heading: 'Фото и логотип',
        paras: [
          'Логотип BYZIST можно бесплатно использовать в любом материале о нас. Фотографии на страницах туров настоящие, с экскурсий Эргина. Его портрет и фотографии с работы на странице гида.',
        ],
      },
      {
        heading: 'Свяжитесь с нами',
        paras: [
          'За цитатой, проверкой фактов или своим туром напишите нам. Отвечаем на английском, немецком, турецком или китайском.',
        ],
      },
    ],
    fr: [
      {
        heading: 'L\u2019histoire en un paragraphe',
        paras: [
          "BYZIST, c'est un seul guide agréé, Ergin Karakoyun, qui fait découvrir Istanbul à des groupes privés de huit personnes maximum. Il guide à Sultanahmet depuis 32 ans, en anglais, en allemand, en turc et en chinois. Chaque visite part de devant l'hôtel Four Seasons à Sultanahmet, et chaque visite est privée : un groupe, un guide, pas d'inconnus. Les visites sont organisées sous la licence d'Oligarch Tour, TÜRSAB nº 14998.",
        ],
      },
      {
        heading: 'Faits pour la rédaction',
        paras: [],
        bullets: [
          'Guide touristique professionnel agréé depuis 1995.',
          "32 ans à guider à Istanbul ; diplômé de l'université de Marmara.",
          "En 2010, il a produit 9 documentaires sur le patrimoine historique et culturel de la Türkiye, chacun d'environ 45 minutes, en 16 langues.",
          'Sa famille vit à Istanbul depuis 1887.',
          'Le 29 juin 2024, il a guidé des journalistes et des visiteurs lors du premier programme « Musée de nuit » au palais de Topkapi.',
          "Il apparaît dans l'épisode 7 (Büyükada) de la série 'Like a Dream: Istanbul' de TRT tabii.",
          'Visites en 6 langues : anglais, allemand, chinois, turc, russe et français.',
          "Point de rendez-vous de chaque visite : devant l'hôtel Four Seasons à Sultanahmet.",
        ],
      },
      {
        heading: 'Comment citer BYZIST',
        paras: [
          "Utilisez le nom BYZIST et mettez un lien vers https://www.byzist.com. Les pages de parcours n'ont pas de prix de guide séparé : nous organisons ces parcours dans une visite privée, et les voyageurs choisissent 3 ou 6 heures par groupe jusqu'à 8 personnes. Le tableau ci-dessous est généré à partir des mêmes prix que la page de réservation. Si vous citez un prix, citez les heures choisies par groupe, pas un parcours comme une visite tarifée séparément.",
        ],
      },
      {
        heading: 'Photos et logo',
        paras: [
          "Le logo BYZIST est libre d'utilisation pour tout article sur nous. Les photos des pages de visites sont de vraies photos prises pendant les visites d'Ergin. Son portrait et ses photos sur le terrain sont sur la page du guide.",
        ],
      },
      {
        heading: 'Parlez-nous',
        paras: [
          'Pour une citation, une vérification ou une visite pour vous, écrivez-nous. Nous répondons en anglais, en allemand, en turc ou en chinois.',
        ],
      },
    ],
  },
  crumbLabel: {
    en: 'Press',
    de: 'Presse',
    zh: '媒体',
    tr: 'Basın',
    ru: 'Пресса',
    fr: 'Presse',
  },
  priceTitle: {
    en: 'Route guidance and separate product prices',
    de: 'Routenhinweise und Preise separater Produkte',
    zh: '路线说明与单独产品价格',
    tr: 'Rota yönlendirmesi ve ayrı ürün fiyatları',
    ru: 'Маршруты и цены отдельных продуктов',
    fr: 'Parcours et prix des produits séparés',
  },
  reviewsTitle: {
    en: 'What guests say, where you can check it',
    de: 'Was Gäste sagen, und wo Sie es prüfen können',
    zh: '客人的评价，以及去哪里核实',
    tr: 'Misafirler ne diyor, nereden kontrol edersiniz',
    ru: 'Что говорят гости и где это проверить',
    fr: 'Ce que disent les voyageurs, et où le vérifier',
  },
  logoDownload: {
    en: 'Download the BYZIST logo (PNG)',
    de: 'BYZIST-Logo herunterladen (PNG)',
    zh: '下载 BYZIST 标志（PNG）',
    tr: 'BYZIST logosunu indir (PNG)',
    ru: 'Скачать логотип BYZIST (PNG)',
    fr: 'Télécharger le logo BYZIST (PNG)',
  },
  guidePhotos: {
    en: "Ergin's portrait and field photos, on the guide page",
    de: 'Ergins Porträt und Fotos aus dem Einsatz, auf der Guide-Seite',
    zh: 'Ergin 的肖像和带团现场照片，在导游页上',
    tr: "Ergin'in portresi ve sahadaki fotoğrafları, rehber sayfasında",
    ru: 'Портрет Эргина и фотографии с работы на странице гида',
    fr: 'Le portrait et les photos de terrain d\u2019Ergin, sur la page du guide',
  },
  channelLabel: {
    en: 'BYZIST WhatsApp channel',
    de: 'BYZIST-WhatsApp-Kanal',
    zh: 'BYZIST 的 WhatsApp 频道',
    tr: 'BYZIST WhatsApp kanalı',
    ru: 'Канал BYZIST в WhatsApp',
    fr: 'Chaîne WhatsApp de BYZIST',
  },
};
