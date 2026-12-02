import type { Locale } from './tours';

// Discover Istanbul (Ergin, 2026-11-30): a pure browsing section on
// the homepage — photo + a short introduction per place, no booking
// buttons. The list is data-driven so more places can be added later.
// Place facts are sourced from the Vakko Istanbul City Guide and
// reworked into original copy; images are site assets or generated
// for the site — never taken from the guide.
export interface DiscoverPlace {
  id: string;
  img: string;
  name: Record<Locale, string>;
  text: Record<Locale, string>;
  // Dedicated page at /[locale]/discover-istanbul/place/[id]
  // (2026-11-30): own meta per locale, like the culture articles,
  // plus a small gallery of honest site photos of the same place.
  seoTitle: Record<Locale, string>;
  seoDesc: Record<Locale, string>;
  gallery: string[];
}

export const DISCOVER_UI: Record<
  Locale,
  { title: string; sub: string; pageLink: string; cardCta: string }
> = {
  en: {
    title: 'Discover Istanbul',
    sub: 'Eight corners of the Old City and the Golden Horn — get to know them before you build your tour.',
    pageLink: 'More about Istanbul',
    cardCta: 'Discover',
  },
  de: {
    title: 'Istanbul entdecken',
    sub: 'Acht Ecken der Altstadt und des Goldenen Horns — lernen Sie sie kennen, bevor Sie Ihre Tour zusammenstellen.',
    pageLink: 'Mehr über Istanbul',
    cardCta: 'Entdecken',
  },
  zh: {
    title: '探索伊斯坦布尔',
    sub: '老城与金角湾的八处风景——在规划您的旅程之前，先来认识它们。',
    pageLink: '了解更多伊斯坦布尔',
    cardCta: '探索',
  },
  tr: {
    title: "İstanbul'u Keşfedin",
    sub: "Eski Şehir ve Haliç'in sekiz köşesi — turunuzu kurmadan önce onları tanıyın.",
    pageLink: 'İstanbul hakkında daha fazlası',
    cardCta: 'Keşfet',
  },
  ru: {
   "cardCta": "Открыть",
   "pageLink": "Подробнее о Стамбуле",
   "sub": "Восемь уголков Старого города и Золотого Рога — познакомьтесь с ними, прежде чем построить свой тур.",
   "title": "Открыть Стамбул"
  },
};

// Copy for the standalone /[locale]/discover-istanbul page (Ergin,
// 2026-11-30): a dwell page that introduces the city itself — what
// Istanbul is, its strait, its scale — then the same four places in
// a fuller layout. No prices, no booking form; one soft link back
// to the builder at the end.
export interface DiscoverPageCopy {
  home: string;
  intro: string;
  factsTitle: string;
  facts: { value: string; label: string }[];
  historyTitle: string;
  history: string[];
  placesTitle: string;
  placesSub: string;
  cultureTitle: string;
  cultureSub: string;
  backToIndex: string;
  ctaLine: string;
  ctaLink: string;
}

export const DISCOVER_PAGE: Record<Locale, DiscoverPageCopy> = {
  en: {
    home: 'Home',
    intro:
      'Before you walk it, get to know it — the city, its strait and its great sights, in a few unhurried minutes.',
    factsTitle: 'Istanbul at a glance',
    facts: [
      { value: '≈ 31 km', label: 'The Bosphorus, from the Black Sea to the Sea of Marmara' },
      { value: '≈ 16 million', label: "people call Istanbul home — Türkiye's largest city" },
      { value: '2', label: 'continents in one city — Europe and Asia' },
      { value: '3', label: 'empires made it their capital — Roman, Byzantine and Ottoman' },
      { value: '1453', label: 'The Conquest of Istanbul' },
      { value: '537 AD', label: 'Hagia Sophia was completed' },
    ],
    historyTitle: 'From Byzantium to Istanbul',
    history: [
      'The city began as Byzantium, a Greek settlement of the 7th century BCE. In 330 CE the Roman emperor Constantine made it his capital — first calling it New Rome, then Constantinople, after himself. For almost 1,600 years it remained an imperial capital: Roman and Byzantine first, then Ottoman, after the conquest of 1453.',
      "In 1923 Ankara became the capital of the new Republic of Türkiye, and in 1930 the city's name was officially changed to Istanbul. Two numbers give its scale: it spreads over some 5,343 km² between two seas — the Black Sea to the north, the Sea of Marmara to the south — and it is the largest city in Europe.",
    ],
    placesTitle: 'Eight places to begin',
    placesSub:
      'From the Old City to the Golden Horn: eight sights that together tell the whole story.',
    cultureTitle: 'Turkish culture, in small bites',
    cultureSub:
      'Short reads on the tastes and crafts you will meet in the bazaars — from baklava to ayran.',
    backToIndex: 'Back to Discover Istanbul',
    ctaLine: 'Seen enough to start dreaming? Put these places into a day of your own.',
    ctaLink: 'Plan your day',
  },
  de: {
    home: 'Startseite',
    intro:
      'Lernen Sie die Stadt kennen, bevor Sie sie durchschreiten — ihre Meerenge und ihre großen Sehenswürdigkeiten, in wenigen ruhigen Minuten.',
    factsTitle: 'Istanbul auf einen Blick',
    facts: [
      { value: '≈ 31 km', label: 'Der Bosporus, vom Schwarzen Meer bis zum Marmarameer' },
      { value: '≈ 16 Mio.', label: 'Menschen nennen Istanbul ihr Zuhause — die größte Stadt der Türkei' },
      { value: '2', label: 'Kontinente in einer Stadt — Europa und Asien' },
      { value: '3', label: 'Reiche machten sie zu ihrer Hauptstadt — Rom, Byzanz und die Osmanen' },
      { value: '1453', label: 'Die Eroberung von Istanbul' },
      { value: '537 n. Chr.', label: 'wurde die Hagia Sophia vollendet' },
    ],
    historyTitle: 'Von Byzanz nach Istanbul',
    history: [
      'Die Stadt begann als Byzanz, eine griechische Siedlung des 7. Jahrhunderts v. Chr. Im Jahr 330 machte der römische Kaiser Konstantin sie zu seiner Hauptstadt — erst nannte er sie Neues Rom, dann, nach sich selbst, Konstantinopel. Fast 1.600 Jahre blieb sie Kaiserstadt: zunächst römisch und byzantinisch, nach der Eroberung von 1453 dann osmanisch.',
      '1923 wurde Ankara Hauptstadt der neuen Republik Türkei, und 1930 erhielt die Stadt offiziell den Namen Istanbul. Zwei Zahlen zeigen ihre Größe: Sie erstreckt sich über rund 5.343 km² zwischen zwei Meeren — dem Schwarzen Meer im Norden und dem Marmarameer im Süden — und ist die größte Stadt Europas.',
    ],
    placesTitle: 'Acht Orte für den Anfang',
    placesSub:
      'Von der Altstadt bis zum Goldenen Horn: acht Sehenswürdigkeiten, die zusammen die ganze Geschichte erzählen.',
    cultureTitle: 'Türkische Kultur in kleinen Häppchen',
    cultureSub:
      'Kurze Texte über die Geschmäcker und Handwerke, die Ihnen in den Basaren begegnen — von Baklava bis Ayran.',
    backToIndex: 'Zurück zu Istanbul entdecken',
    ctaLine: 'Genug gesehen, um zu träumen? Stellen Sie diese Orte zu Ihrem eigenen Tag zusammen.',
    ctaLink: 'Ihren Tag planen',
  },
  zh: {
    home: '首页',
    intro: '在漫步之前，先花几分钟从容地认识这座城市——它的海峡与伟大景观。',
    factsTitle: '伊斯坦布尔速览',
    facts: [
      { value: '约 31 公里', label: '博斯普鲁斯海峡，北起黑海，南至马尔马拉海' },
      { value: '约 1600 万', label: '居民生活于此——土耳其最大的城市' },
      { value: '2', label: '大洲同城——欧洲与亚洲' },
      { value: '3', label: '帝国曾以此为首都——罗马、拜占庭与奥斯曼' },
      { value: '1453 年', label: '征服伊斯坦布尔' },
      { value: '公元 537 年', label: '圣索菲亚大教堂竣工之年' },
    ],
    historyTitle: '从拜占庭到伊斯坦布尔',
    history: [
      '这座城市始于拜占庭——公元前 7 世纪的一处希腊定居点。公元 330 年，罗马皇帝君士坦丁以此为首都：先称新罗马，后以自己的名字改称君士坦丁堡。此后近 1,600 年，它一直是帝国首都：先属罗马与拜占庭，1453 年被征服后归于奥斯曼。',
      '1923 年，安卡拉成为土耳其共和国的首都；1930 年，这座城市正式更名为伊斯坦布尔。两个数字能说明它的规模：它占地约 5,343 平方公里，夹在两片海之间——北临黑海，南濒马尔马拉海——并且是欧洲最大的城市。',
    ],
    placesTitle: '从这八处开始',
    placesSub: '从老城到金角湾：八处景观，合在一起讲述完整的故事。',
    cultureTitle: '小品土耳其文化',
    cultureSub: '短篇小文，介绍您将在巴扎遇到的味道与工艺——从果仁蜜饼到咸酸奶。',
    backToIndex: '返回探索伊斯坦布尔',
    ctaLine: '看得差不多了？把这些地方排进属于您自己的一天。',
    ctaLink: '规划您的一天',
  },
  tr: {
    home: 'Ana Sayfa',
    intro:
      "Yürümeden önce tanıyın — şehri, Boğaz'ını ve büyük eserlerini birkaç sakin dakikada.",
    factsTitle: 'Bir Bakışta İstanbul',
    facts: [
      { value: '≈ 31 km', label: "Boğaz, Karadeniz'den Marmara'ya" },
      { value: '≈ 16 milyon', label: "insan İstanbul'u evi sayıyor — Türkiye'nin en büyük şehri" },
      { value: '2', label: 'kıta tek şehirde — Avrupa ve Asya' },
      { value: '3', label: 'imparatorluğa başkentlik yaptı — Roma, Bizans ve Osmanlı' },
      { value: '1453', label: "İstanbul'un Fethi" },
      { value: 'MS 537', label: "Ayasofya'nın tamamlandığı yıl" },
    ],
    historyTitle: "Bizans'tan İstanbul'a",
    history: [
      "Şehir, MÖ 7. yüzyılda bir Yunan yerleşimi olan Bizans olarak başladı. MS 330'da Roma imparatoru Konstantin burayı başkenti yaptı — önce Yeni Roma dedi, sonra kendi adıyla Konstantinopolis. Neredeyse 1.600 yıl imparatorluk başkenti kaldı: önce Roma ve Bizans, 1453'teki fetihten sonra da Osmanlı.",
      "1923'te Ankara, yeni Türkiye Cumhuriyeti'nin başkenti oldu; 1930'da şehrin adı resmen İstanbul olarak değişti. İki rakam ölçeğini anlatır: kuzeyde Karadeniz, güneyde Marmara Denizi arasında yaklaşık 5.343 km²'ye yayılır ve Avrupa'nın en büyük şehridir.",
    ],
    placesTitle: 'Başlamak için sekiz yer',
    placesSub:
      "Eski Şehir'den Haliç'e: birlikte bütün hikâyeyi anlatan sekiz eser.",
    cultureTitle: 'Küçük lokmalarla Türk kültürü',
    cultureSub:
      'Çarşılarda karşılaşacağınız tatlar ve zanaatlar üzerine kısa yazılar — baklavadan ayrana.',
    backToIndex: "İstanbul'u Keşfedin sayfasına dön",
    ctaLine: 'Hayal etmeye yetecek kadar gördünüz mü? Bu yerleri kendi gününüze yerleştirin.',
    ctaLink: 'Gününüzü planlayın',
  },
  ru: {
   "backToIndex": "Назад к «Открыть Стамбул»",
   "ctaLine": "Увидели достаточно, чтобы начать мечтать? Соберите эти места в свой собственный день.",
   "ctaLink": "Спланировать ваш день",
   "cultureSub": "Короткие заметки о вкусах и ремёслах, которые вы встретите на базарах, — от пахлавы до айрана.",
   "cultureTitle": "Турецкая культура — маленькими порциями",
   "facts": [
    {
     "label": "Босфор — от Чёрного моря до Мраморного моря",
     "value": "≈ 31 км"
    },
    {
     "label": "человек называют Стамбул домом — крупнейший город Турции",
     "value": "≈ 16 миллионов"
    },
    {
     "label": "континента в одном городе — Европа и Азия",
     "value": "2"
    },
    {
     "label": "империи сделали его своей столицей — Римская, Византийская и Османская",
     "value": "3"
    },
    {
     "label": "Завоевание Стамбула",
     "value": "1453"
    },
    {
     "label": "Айя-София была завершена",
     "value": "537 г. н. э."
    }
   ],
   "factsTitle": "Стамбул вкратце",
   "history": [
    "Город начался как Византий — греческое поселение VII века до н. э. В 330 году н. э. римский император Константин сделал его своей столицей — сначала назвав Новым Римом, затем Константинополем, в честь себя. Почти 1 600 лет он оставался императорской столицей: сначала римской и византийской, а после завоевания 1453 года — османской.",
    "В 1923 году Анкара стала столицей новой Турецкой Республики, а в 1930 году имя города было официально изменено на Стамбул. Два числа дают его масштаб: он раскинулся примерно на 5 343 км² между двумя морями — Чёрным морем на севере и Мраморным морем на юге — и является крупнейшим городом Европы."
   ],
   "historyTitle": "От Византия до Стамбула",
   "home": "Главная",
   "intro": "Прежде чем пройти по нему, познакомьтесь с ним — город, его пролив и его великие достопримечательности, за несколько неспешных минут.",
   "placesSub": "От Старого города до Золотого Рога: восемь достопримечательностей, которые вместе рассказывают всю историю.",
   "placesTitle": "Восемь мест для начала"
  },
};

export const DISCOVER_PLACES: DiscoverPlace[] = [
  {
    id: 'topkapi',
    img: '/img/tour-topkapi-private.webp',
    name: {
      en: 'Topkapı Palace',
      de: 'Topkapi-Palast',
      zh: '托普卡珀宫',
      tr: 'Topkapı Sarayı',
      ru: "Дворец Топкапы",
    },
    text: {
      en: 'Home of the Ottoman sultans for nearly 400 years — shaded courtyards, a glittering treasury and the Harem, high above the Bosphorus.',
      de: 'Fast 400 Jahre der Sitz der osmanischen Sultane — schattige Höfe, eine glitzernde Schatzkammer und der Harem, hoch über dem Bosporus.',
      zh: '奥斯曼苏丹近 400 年的居所——林荫庭院、璀璨的珍宝馆与后宫，高踞博斯普鲁斯海峡之上。',
      tr: "Osmanlı sultanlarının yaklaşık 400 yıl evi — gölgeli avlular, göz kamaştıran hazine ve Harem, Boğaz'ın tam üzerinde.",
      ru: "Дом османских султанов почти 400 лет — тенистые дворы, сверкающая сокровищница и Гарем, высоко над Босфором.",
    },
    seoTitle: {
      en: 'Topkapı Palace: Home of the Ottoman Sultans | Discover Istanbul',
      de: 'Topkapi-Palast: Sitz der osmanischen Sultane | Istanbul entdecken',
      zh: '托普卡珀宫：奥斯曼苏丹的居所 | 探索伊斯坦布尔',
      tr: "Topkapı Sarayı: Osmanlı Sultanlarının Evi | İstanbul'u Keşfedin",
      ru: "Дворец Топкапы: дом османских султанов | Открыть Стамбул",
    },
    seoDesc: {
      en: 'Home of the Ottoman sultans for nearly 400 years — shaded courtyards, a glittering treasury and the Harem, high above the Bosphorus.',
      de: 'Fast 400 Jahre der Sitz der osmanischen Sultane — schattige Höfe, eine glitzernde Schatzkammer und der Harem, hoch über dem Bosporus.',
      zh: '奥斯曼苏丹近 400 年的居所——林荫庭院、璀璨的珍宝馆与后宫，高踞博斯普鲁斯海峡之上。',
      tr: "Osmanlı sultanlarının yaklaşık 400 yıl evi — gölgeli avlular, göz kamaştıran hazine ve Harem, Boğaz'ın tam üzerinde.",
      ru: "Дом османских султанов почти 400 лет — тенистые дворы, сверкающая сокровищница и Гарем, высоко над Босфором.",
    },
    gallery: ['/img/gal-topkapi-gate.webp', '/img/tour-topkapi-night.webp'],
  },
  {
    id: 'hagia-sophia',
    img: '/img/tour-hs-guided.webp',
    name: {
      en: 'Hagia Sophia',
      de: 'Hagia Sophia',
      zh: '圣索菲亚大教堂',
      tr: 'Ayasofya',
      ru: "Айя-София",
    },
    text: {
      en: 'Raised in 537 and still standing beneath its immense dome — cathedral, mosque and marvel, fifteen centuries in the making.',
      de: 'Erbaut 537 und noch immer unter ihrer gewaltigen Kuppel — Kathedrale, Moschee und Wunderwerk, fünfzehn Jahrhunderte alt.',
      zh: '建于 537 年，至今仍耸立于巨大的穹顶之下——大教堂、清真寺与奇迹，跨越十五个世纪。',
      tr: "537'de yükseldi ve dev kubbesinin altında hâlâ ayakta — katedral, cami ve mucize; on beş yüzyıllık bir hikâye.",
      ru: "Поднятая в 537 году и до сих пор стоящая под своим огромным куполом — собор, мечеть и чудо, создававшееся пятнадцать веков.",
    },
    seoTitle: {
      en: 'Hagia Sophia: Cathedral, Mosque and Marvel | Discover Istanbul',
      de: 'Hagia Sophia: Kathedrale, Moschee und Wunderwerk | Istanbul entdecken',
      zh: '圣索菲亚大教堂：大教堂、清真寺与奇迹 | 探索伊斯坦布尔',
      tr: "Ayasofya: Katedral, Cami ve Mucize | İstanbul'u Keşfedin",
      ru: "Айя-София: собор, мечеть и чудо | Открыть Стамбул",
    },
    seoDesc: {
      en: 'Raised in 537 and still standing beneath its immense dome — cathedral, mosque and marvel, fifteen centuries in the making.',
      de: 'Erbaut 537 und noch immer unter ihrer gewaltigen Kuppel — Kathedrale, Moschee und Wunderwerk, fünfzehn Jahrhunderte alt.',
      zh: '建于 537 年，至今仍耸立于巨大的穹顶之下——大教堂、清真寺与奇迹，跨越十五个世纪。',
      tr: "537'de yükseldi ve dev kubbesinin altında hâlâ ayakta — katedral, cami ve mucize; on beş yüzyıllık bir hikâye.",
      ru: "Поднятая в 537 году и до сих пор стоящая под своим огромным куполом — собор, мечеть и чудо, создававшееся пятнадцать веков.",
    },
    gallery: ['/img/tour-hs-private.webp', '/img/gal-hs-mosaic1.webp'],
  },
  {
    id: 'sultanahmet',
    img: '/img/tour-bazaars.webp',
    name: {
      en: 'Sultanahmet (Blue Mosque)',
      de: 'Sultanahmet (Blaue Moschee)',
      zh: '苏丹艾哈迈德清真寺（蓝色清真寺）',
      tr: 'Sultanahmet Camii',
      ru: "Султанахмет (Голубая мечеть)",
    },
    text: {
      en: "Built for Sultan Ahmed I in 1609–1616, facing Hagia Sophia across the square — six minarets, and an interior lined with over 20,000 blue İznik tiles in more than 50 tulip designs. Its architect, Sedefkâr Mehmed Ağa, was a pupil of Sinan, and he wove Byzantine and Islamic forms into one cascading crown of five main domes and eight smaller ones. It rose on the site of the Byzantine emperors' Great Palace, beside the Hippodrome, as Ahmed reasserted Ottoman power after a hard war with Persia. Inside, look for the finely carved marble mihrab, the canopied minbar and light falling through stained glass once gifted by Venice. Ahmed's tomb, a madrasa and an infirmary complete its külliye; after dark, floodlights bathe the domes in blue — the colour that gave it its famous name.",
      de: 'Erbaut für Sultan Ahmed I. 1609–1616, der Hagia Sophia über den Platz gegenüber — sechs Minarette und ein Inneres mit über 20.000 blauen İznik-Fliesen in mehr als 50 Tulpenmustern. Ihr Architekt Sedefkâr Mehmed Ağa, ein Schüler Sinans, verwob byzantinische und islamische Formen zu einer Kaskade aus fünf Hauptkuppeln und acht kleineren. Sie erhob sich auf dem Gelände des Großen Palasts der byzantinischen Kaiser, neben dem Hippodrom, als Ahmed nach einem harten Krieg mit Persien die osmanische Macht neu bekräftigen wollte. Im Inneren fallen der fein geschnitzte Marmor-Mihrab, die überdachte Minbar und das Licht durch Glasfenster auf, einst ein Geschenk Venedigs. Ahmeds Grab, eine Medrese und ein Spital vervollständigen ihre Külliye; nach Einbruch der Dunkelheit baden Flutlichter die Kuppeln in Blau — der Farbe, der sie ihren berühmten Namen verdankt.',
      zh: '1609–1616 年为苏丹艾哈迈德一世而建，与圣索菲亚隔广场相望——六座宣礼塔，内部饰有两万多块蓝色伊兹尼克瓷砖，郁金香纹样超过 50 种。其建筑师塞德夫卡尔·穆罕默德阿迦是锡南的弟子，他将拜占庭与伊斯兰形式编织成五座主穹顶与八座小穹顶的层叠冠冕。清真寺建在拜占庭皇帝大宫殿的旧址上，紧邻竞技场——在与波斯苦战之后，艾哈迈德以此重申奥斯曼的威权。内部请留意精雕的大理石米哈拉布、带华盖的宣礼台，以及透过威尼斯赠送的彩色玻璃落下的光线。艾哈迈德的陵墓、经学院与医院构成完整的库里耶建筑群；入夜后，泛光灯把穹顶浸成蓝色——这正是它那个著名名字的由来。',
      tr: "Sultan I. Ahmed için 1609–1616'da yapıldı; meydanın karşısında Ayasofya'ya bakar — altı minare ve 50'den fazla lale desenine sahip 20.000'den fazla mavi İznik çinisiyle kaplı bir iç mekân. Mimarı, Sinan'ın öğrencisi Sedefkâr Mehmed Ağa, Bizans ve İslam biçimlerini beş ana kubbe ve sekiz küçük kubbeden oluşan basamaklı bir taçta birleştirdi. Cami, Bizans imparatorlarının Büyük Saray'ının arazisinde, Hipodrom'un yanında yükseldi; Ahmed, Perslerle zorlu bir savaşın ardından Osmanlı gücünü yeniden ilan ediyordu. İçeride ince oymalı mermer mihrap, kubbeli minber ve bir zamanlar Venedik'in hediyesi olan vitraylardan düşen ışık dikkat çeker. Ahmed'in türbesi, medrese ve darüşşifa, külliyesini tamamlar; hava karardığında projektörler kubbeleri maviye boyar — caminin ünlü adını aldığı renk.",
      ru: "Построенная для султана Ахмеда I в 1609–1616 годах, лицом к Айя-Софии через площадь, — шесть минаретов и интерьер, выложенный более чем 20 000 синих изникских плиток в более чем 50 узорах тюльпанов. Её архитектор, Седефкар Мехмед Ага, был учеником Синана и вплел византийские и исламские формы в единую каскадную корону из пяти главных куполов и восьми меньших. Она поднялась на месте Большого дворца византийских императоров, рядом с Ипподромом, когда Ахмед вновь утверждал османскую мощь после тяжёлой войны с Персией. Внутри найдите тонко вырезанный мраморный михраб, минбар с балдахином и свет, падающий сквозь витражи, когда-то подаренные Венецией. Гробница Ахмеда, медресе и больница завершают её кюллие; после наступления темноты прожекторы купают купола в синем — цвете, который дал ей её знаменитое имя.",
    },
    seoTitle: {
      en: "Sultanahmet: Istanbul's Blue Mosque | Discover Istanbul",
      de: 'Sultanahmet: Die Blaue Moschee von Istanbul | Istanbul entdecken',
      zh: '苏丹艾哈迈德清真寺：伊斯坦布尔的蓝色清真寺 | 探索伊斯坦布尔',
      tr: "Sultanahmet Camii: İstanbul'un Mavi Camisi | İstanbul'u Keşfedin",
      ru: "Султанахмет: Голубая мечеть Стамбула | Открыть Стамбул",
    },
    seoDesc: {
      en: 'Built for Sultan Ahmed I in 1609–1616, facing Hagia Sophia across the square — six minarets and an interior lined with over 20,000 blue İznik tiles.',
      de: 'Erbaut für Sultan Ahmed I. 1609–1616, der Hagia Sophia über den Platz gegenüber — sechs Minarette und über 20.000 blaue İznik-Fliesen im Inneren.',
      zh: '1609–1616 年为苏丹艾哈迈德一世而建，与圣索菲亚隔广场相望——六座宣礼塔，内部饰有两万多块蓝色伊兹尼克瓷砖。',
      tr: "Sultan I. Ahmed için 1609–1616'da yapıldı; meydanın karşısında Ayasofya'ya bakar — altı minare ve 20.000'den fazla mavi İznik çinisiyle kaplı bir iç mekân.",
      ru: "Построенная для султана Ахмеда I в 1609–1616 годах, лицом к Айя-Софии через площадь, — шесть минаретов и интерьер, выложенный более чем 20 000 синих изникских плиток.",
    },
    gallery: ['/img/tour-bluemosque.webp', '/img/gal-hippodrome-obelisk.webp'],
  },
  {
    id: 'basilica-cistern',
    img: '/img/tour-cistern.webp',
    name: {
      en: 'Basilica Cistern',
      de: 'Basilika-Zisterne',
      zh: '地下水宫',
      tr: 'Yerebatan Sarnıcı',
      ru: "Цистерна Базилика",
    },
    text: {
      en: 'An underground forest of 336 marble columns from the age of Justinian, standing in cool, still water beneath the Old City.',
      de: 'Ein unterirdischer Wald aus 336 Marmorsäulen aus der Zeit Justinians, in kühlem, stillem Wasser unter der Altstadt.',
      zh: '查士丁尼时代的地下世界：336 根大理石柱静静立于老城之下的清凉水面之中。',
      tr: "Justinianus döneminden yeraltında bir dünya: Eski Şehir'in altında, serin ve durgun suda duran 336 mermer sütun.",
      ru: "Подземный лес из 336 мраморных колонн эпохи Юстиниана, стоящих в прохладной, тихой воде под Старым городом.",
    },
    seoTitle: {
      en: "Basilica Cistern: Justinian's Sunken Palace | Discover Istanbul",
      de: 'Basilika-Zisterne: Justinians versunkener Palast | Istanbul entdecken',
      zh: '地下水宫：查士丁尼的沉没宫殿 | 探索伊斯坦布尔',
      tr: "Yerebatan Sarnıcı: Justinianus'un Batık Sarayı | İstanbul'u Keşfedin",
      ru: "Цистерна Базилика: затонувший дворец Юстиниана | Открыть Стамбул",
    },
    seoDesc: {
      en: 'An underground forest of 336 marble columns from the age of Justinian, standing in cool, still water beneath the Old City.',
      de: 'Ein unterirdischer Wald aus 336 Marmorsäulen aus der Zeit Justinians, in kühlem, stillem Wasser unter der Altstadt.',
      zh: '查士丁尼时代的地下世界：336 根大理石柱静静立于老城之下的清凉水面之中。',
      tr: "Justinianus döneminden yeraltında bir dünya: Eski Şehir'in altında, serin ve durgun suda duran 336 mermer sütun.",
      ru: "Подземный лес из 336 мраморных колонн эпохи Юстиниана, стоящих в прохладной, тихой воде под Старым городом.",
    },
    gallery: ['/img/gal-cistern-columns.webp', '/img/gal-cistern-medusa.webp'],
  },
  {
    id: 'archaeology-museum',
    img: '/img/di-archaeology-museum.webp',
    name: {
      en: 'Archaeology Museum',
      de: 'Archäologisches Museum',
      zh: '考古博物馆',
      tr: 'Arkeoloji Müzesi',
      ru: "Археологический музей",
    },
    text: {
      en: "In the gardens below Topkapı: the empire's first museum, opened in 1891 — a million artefacts, and Osman Hamdi Bey's Alexander Sarcophagus.",
      de: 'In den Gärten unterhalb des Topkapi: das erste Museum des Reiches, eröffnet 1891 — eine Million Artefakte und Osman Hamdi Beys Alexander-Sarkophag.',
      zh: '位于托普卡珀宫下方的花园中：帝国第一座博物馆，1891 年开放——一百万件文物，以及奥斯曼·哈姆迪贝伊发掘的亚历山大石棺。',
      tr: "Topkapı'nın altındaki bahçelerde: imparatorluğun ilk müzesi, 1891'de açıldı — bir milyon eser ve Osman Hamdi Bey'in İskender Lahdi.",
      ru: "В садах под Топкапы: первый музей империи, открытый в 1891 году, — миллион артефактов и саркофаг Александра работы Османа Хамди Бея.",
    },
    seoTitle: {
      en: 'Istanbul Archaeology Museum: A Million Artefacts | Discover Istanbul',
      de: 'Archäologisches Museum Istanbul: Eine Million Artefakte | Istanbul entdecken',
      zh: '伊斯坦布尔考古博物馆：一百万件文物 | 探索伊斯坦布尔',
      tr: "İstanbul Arkeoloji Müzesi: Bir Milyon Eser | İstanbul'u Keşfedin",
      ru: "Стамбульский археологический музей: миллион артефактов | Открыть Стамбул",
    },
    seoDesc: {
      en: "In the gardens below Topkapı: the empire's first museum, opened in 1891 — a million artefacts, and Osman Hamdi Bey's Alexander Sarcophagus.",
      de: 'In den Gärten unterhalb des Topkapi: das erste Museum des Reiches, eröffnet 1891 — eine Million Artefakte und Osman Hamdi Beys Alexander-Sarkophag.',
      zh: '位于托普卡珀宫下方的花园中：帝国第一座博物馆，1891 年开放——一百万件文物，以及奥斯曼·哈姆迪贝伊发掘的亚历山大石棺。',
      tr: "Topkapı'nın altındaki bahçelerde: imparatorluğun ilk müzesi, 1891'de açıldı — bir milyon eser ve Osman Hamdi Bey'in İskender Lahdi.",
      ru: "В садах под Топкапы: первый музей империи, открытый в 1891 году, — миллион артефактов и саркофаг Александра работы Османа Хамди Бея.",
    },
    gallery: [],
  },
  {
    id: 'galata-tower',
    img: '/img/di-galata-tower.webp',
    name: {
      en: 'Galata Tower',
      de: 'Galataturm',
      zh: '加拉塔塔',
      tr: 'Galata Kulesi',
      ru: "Галатская башня",
    },
    text: {
      en: "The Genoese raised this stone tower in 1348 — then the city's tallest, at nearly 63 metres. Its observation deck still owns the view over the Golden Horn.",
      de: 'Die Genuesen errichteten diesen Steinturm 1348 — damals mit fast 63 Metern der höchste der Stadt. Seine Aussichtsplattform besitzt bis heute den Blick über das Goldene Horn.',
      zh: '热那亚人于 1348 年建起这座石塔——近 63 米高，是当时全城最高的建筑。它的观景台至今仍坐拥金角湾的景色。',
      tr: "Cenevizliler bu taş kuleyi 1348'de yükseltti — yaklaşık 63 metresiyle o zaman şehrin en yükseğiydi. Seyir terası, Haliç manzarasının hâlâ sahibidir.",
      ru: "Генуэзцы подняли эту каменную башню в 1348 году — тогда самую высокую в городе, почти 63 метра. Её смотровая площадка до сих пор владеет видом на Золотой Рог.",
    },
    seoTitle: {
      en: 'Galata Tower: The Genoese Tower of 1348 | Discover Istanbul',
      de: 'Galataturm: Der Genueser Turm von 1348 | Istanbul entdecken',
      zh: '加拉塔塔：1348 年的热那亚石塔 | 探索伊斯坦布尔',
      tr: "Galata Kulesi: 1348'in Ceneviz Kulesi | İstanbul'u Keşfedin",
      ru: "Галатская башня: генуэзская башня 1348 года | Открыть Стамбул",
    },
    seoDesc: {
      en: "The Genoese raised this stone tower in 1348 — then the city's tallest, at nearly 63 metres. Its observation deck still owns the view over the Golden Horn.",
      de: 'Die Genuesen errichteten diesen Steinturm 1348 — damals mit fast 63 Metern der höchste der Stadt. Seine Aussichtsplattform besitzt bis heute den Blick über das Goldene Horn.',
      zh: '热那亚人于 1348 年建起这座石塔——近 63 米高，是当时全城最高的建筑。它的观景台至今仍坐拥金角湾的景色。',
      tr: "Cenevizliler bu taş kuleyi 1348'de yükseltti — yaklaşık 63 metresiyle o zaman şehrin en yükseğiydi. Seyir terası, Haliç manzarasının hâlâ sahibidir.",
      ru: "Генуэзцы подняли эту каменную башню в 1348 году — тогда самую высокую в городе, почти 63 метра. Её смотровая площадка до сих пор владеет видом на Золотой Рог.",
    },
    gallery: [],
  },
  {
    id: 'suleymaniye',
    img: '/img/di-suleymaniye.webp',
    name: {
      en: 'Süleymaniye Mosque',
      de: 'Süleymaniye-Moschee',
      zh: '苏莱曼尼耶清真寺',
      tr: 'Süleymaniye Camii',
      ru: "Мечеть Сулеймание",
    },
    text: {
      en: "Sinan built the Süleymaniye in 1550–1557 for Süleyman the Magnificent, crowning the third hill above the Golden Horn. Its dome climbs 47 metres over the prayer hall, carried by two great semi-domes, while four minarets mark the corners of a courtyard columned in marble, granite and porphyry. Behind the qibla wall rest the domed mausoleums of Süleyman and his wife Hürrem — the patron and the most powerful woman of his age, buried within sight of the city they ruled. For 462 years this was Istanbul's largest mosque, until the Çamlıca Mosque surpassed it in 2019. Fire in 1660, an earthquake in 1766 and a wartime blaze all scarred it; the full restoration came only in 1956. Sinan counted it among his masterpieces — stand on its terrace at dusk, and the whole Golden Horn agrees.",
      de: 'Sinan erbaute die Süleymaniye 1550–1557 für Süleyman den Prächtigen; sie krönt den dritten Hügel über dem Goldenen Horn. Ihre Kuppel steigt 47 Meter über die Gebetshalle, getragen von zwei großen Halbkuppeln, während vier Minarette die Ecken eines Hofes markieren, dessen Säulen aus Marmor, Granit und Porphyr bestehen. Hinter der Qibla-Wand ruhen die Mausoleen Süleymans und seiner Frau Hürrem — des Stifters und der mächtigsten Frau ihres Zeitalters, begraben mit Blick auf die Stadt, die sie regierten. 462 Jahre lang war sie Istanbuls größte Moschee, bis die Çamlıca-Moschee sie 2019 übertraf. Ein Brand 1660, ein Erdbeben 1766 und ein Feuer im Weltkrieg zeichneten sie; vollständig restauriert wurde sie erst 1956. Sinan zählte sie zu seinen Meisterwerken — stehen Sie in der Abenddämmerung auf ihrer Terrasse, und das ganze Goldene Horn stimmt zu.',
      zh: '锡南于 1550–1557 年为苏莱曼大帝建造了苏莱曼尼耶清真寺，它雄踞金角湾上方的第三座山丘。穹顶在祈祷大厅上方升起 47 米，由两座大半穹顶承托；四座宣礼塔标示着庭院的四角，院中石柱由大理石、花岗岩与斑岩制成。朝向墙之后安息着苏莱曼与妻子许蕾姆的陵墓——捐建者与他那个时代最有权势的女人，葬在他们统治过的城市的视野之内。462 年里，它一直是伊斯坦布尔最大的清真寺，直到 2019 年被查姆利贾清真寺超越。1660 年的火灾、1766 年的地震与一战期间的大火都曾伤害它，直到 1956 年才全面修复。锡南把它列为自己的杰作——黄昏时站在它的平台上，整个金角湾都会同意。',
      tr: "Sinan, Süleymaniye'yi 1550–1557'de Kanuni Sultan Süleyman için yaptı; cami, Haliç'in üzerindeki üçüncü tepeyi taçlandırır. Kubbesi, iki büyük yarım kubbenin taşıdığı ibadet mekânının üzerinde 47 metre yükselir; dört minare, sütunları mermer, granit ve porfir olan avlunun köşelerini işaretler. Kıble duvarının ardında Süleyman ile eşi Hürrem'in kubbeli türbeleri yatar — bani ile çağının en güçlü kadını, yönettikleri şehrin görüş alanında gömülüdür. 462 yıl boyunca İstanbul'un en büyük camisiydi; 2019'da Çamlıca Camisi onu geçti. 1660 yangını, 1766 depremi ve Dünya Savaşı'ndaki bir yangın onu yaraladı; tam restorasyonu ancak 1956'da geldi. Sinan onu şaheserleri arasında sayardı — gün batımında terasında durun, bütün Haliç size hak verir.",
      ru: "Синан построил Сулеймание в 1550–1557 годах для Сулеймана Великолепного, увенчав третий холм над Золотым Рогом. Её купол поднимается на 47 метров над молитвенным залом, опираясь на два великих полукупола, а четыре минарета отмечают углы двора, вымощенного мрамором, гранитом и порфиром. За стеной киблы покоятся купольные мавзолеи Сулеймана и его жены Хюррем — покровителя и самой могущественной женщины его эпохи, похороненных в виду города, которым они правили. 462 года это была самая большая мечеть Стамбула, пока её не превзошла мечеть Чамлыджа в 2019 году. Пожар 1660 года, землетрясение 1766 года и военный пожар оставили на ней шрамы; полная реставрация пришла только в 1956 году. Синан считал её одним из своих шедевров — встаньте на её террасе в сумерках, и весь Золотой Рог согласится.",
    },
    seoTitle: {
      en: "Süleymaniye Mosque: Sinan's Crown Above the Golden Horn | Discover Istanbul",
      de: 'Süleymaniye-Moschee: Sinans Krone über dem Goldenen Horn | Istanbul entdecken',
      zh: '苏莱曼尼耶清真寺：锡南在金角湾之上的冠冕 | 探索伊斯坦布尔',
      tr: "Süleymaniye Camii: Sinan'ın Haliç Üzerindeki Tacı | İstanbul'u Keşfedin",
      ru: "Мечеть Сулеймание: корона Синана над Золотым Рогом | Открыть Стамбул",
    },
    seoDesc: {
      en: "Sinan built the Süleymaniye in 1550–1557 for Süleyman the Magnificent — a dome climbing 47 metres above the Golden Horn, and for 462 years Istanbul's largest mosque.",
      de: 'Sinan erbaute die Süleymaniye 1550–1557 für Süleyman den Prächtigen — eine Kuppel, die 47 Meter über dem Goldenen Horn steigt, und 462 Jahre lang Istanbuls größte Moschee.',
      zh: '锡南于 1550–1557 年为苏莱曼大帝建造此寺——穹顶在金角湾上方升起 47 米，它曾是伊斯坦布尔最大的清真寺，长达 462 年。',
      tr: "Sinan, Süleymaniye'yi 1550–1557'de Kanuni Sultan Süleyman için yaptı — Haliç'in üzerinde 47 metre yükselen bir kubbe ve 462 yıl boyunca İstanbul'un en büyük camisi.",
      ru: "Синан построил Сулеймание в 1550–1557 годах для Сулеймана Великолепного — купол, поднимающийся на 47 метров над Золотым Рогом, и 462 года — самая большая мечеть Стамбула.",
    },
    gallery: ['/img/tour-istanbul-day.webp'],
  },
  {
    id: 'grand-bazaar',
    img: '/img/di-grand-bazaar.webp',
    name: {
      en: 'Grand Bazaar',
      de: 'Großer Basar',
      zh: '大巴扎',
      tr: 'Kapalıçarşı',
      ru: "Гранд-базар",
    },
    text: {
      en: "One of the world's oldest covered markets, trading since 1461 — 61 streets of carpets, ceramics, jewellery and spice.",
      de: 'Einer der ältesten überdachten Märkte der Welt, seit 1461 — 61 Gassen mit Teppichen, Keramik, Schmuck und Gewürzen.',
      zh: '世界上最古老的有顶市场之一，自 1461 年贸易至今——61 条街道，遍布地毯、陶瓷、珠宝与香料。',
      tr: "1461'den beri ticaretin sürdüğü, dünyanın en eski kapalı çarşılarından biri — halı, seramik, mücevher ve baharatla dolu 61 sokak.",
      ru: "Один из старейших крытых рынков мира, торгующий с 1461 года, — 61 улица ковров, керамики, ювелирных изделий и специй.",
    },
    seoTitle: {
      en: 'Grand Bazaar: 61 Streets of Trade Since 1461 | Discover Istanbul',
      de: 'Großer Basar: 61 Gassen Handel seit 1461 | Istanbul entdecken',
      zh: '大巴扎：自 1461 年贸易至今的 61 条街道 | 探索伊斯坦布尔',
      tr: "Kapalıçarşı: 1461'den Beri Ticaretin 61 Sokağı | İstanbul'u Keşfedin",
      ru: "Гранд-базар: 61 улица торговли с 1461 года | Открыть Стамбул",
    },
    seoDesc: {
      en: "One of the world's oldest covered markets, trading since 1461 — 61 streets of carpets, ceramics, jewellery and spice.",
      de: 'Einer der ältesten überdachten Märkte der Welt, seit 1461 — 61 Gassen mit Teppichen, Keramik, Schmuck und Gewürzen.',
      zh: '世界上最古老的有顶市场之一，自 1461 年贸易至今——61 条街道，遍布地毯、陶瓷、珠宝与香料。',
      tr: "1461'den beri ticaretin sürdüğü, dünyanın en eski kapalı çarşılarından biri — halı, seramik, mücevher ve baharatla dolu 61 sokak.",
      ru: "Один из старейших крытых рынков мира, торгующий с 1461 года, — 61 улица ковров, керамики, ювелирных изделий и специй.",
    },
    gallery: ['/img/gal-bazaar-gold.webp', '/img/gal-tiles.webp'],
  },
];

// Turkish Culture — the blog layer of Discover Istanbul (Ergin,
// 2026-11-30): each topic is a real article page at
// /[locale]/discover-istanbul/[id], written to be found on Google.
// Append new topics here like blog posts; the index cards, article
// routes and sitemap all read from this list. Every topic carries a
// hero photo (img) — a site asset or an image generated for the site,
// never hotlinked; every topic also carries a second in-article
// photo (img2). Order matters: the products the owner sells lead the
// grid. Where a topic ends with a bazaar line, it names the bazaar,
// never a specific shop.
export interface CultureTopic {
  id: string; // URL slug, English
  img: string;
  img2?: string; // optional second photo, rendered inside the article
  // Photos placed inside the article body: the key is the paragraph
  // index BEFORE which the photo renders (a section's first paragraph).
  sectionImgs?: Record<
    number,
    {
      src: string;
      alt: Record<Locale, string>;
      // Photographer attribution for CC/FAL photos, rendered as a
      // small credit line under the photo. Factual data — identical
      // in every locale.
      credit?: {
        author: string;
        licence: string;
        licenceUrl: string;
        sourceUrl: string;
      };
    }
  >;
  title: Record<Locale, string>;
  teaser: Record<Locale, string>;
  seoTitle: Record<Locale, string>;
  seoDesc: Record<Locale, string>;
  body: Record<Locale, string[]>;
}

export const CULTURE_TOPICS: CultureTopic[] = [
  {
    id: 'turkish-carpets',
    img: '/img/tour-carpet.webp',
    // No img2: the only other carpet asset (tour-handicrafts.webp) is a
    // byte-identical copy of the hero, which rendered the same photo
    // twice on this page. Add a genuinely different carpet photo here
    // when one exists.
    title: {
      en: 'What makes a Turkish carpet special?',
      de: 'Was macht einen türkischen Teppich besonders?',
      zh: '土耳其地毯有何特别之处？',
      tr: 'Türk halısını özel kılan ne?',
      ru: "Что делает турецкий ковёр особенным?",
    },
    teaser: {
      en: 'Millions of knots — each carpet a story in wool and silk.',
      de: 'Millionen von Knoten — jeder Teppich eine Geschichte aus Wolle und Seide.',
      zh: '数百万个绳结——每张地毯都是羊毛与丝线织成的故事。',
      tr: 'Milyonlarca düğüm — her halı, yün ve ipekten bir hikâye.',
      ru: "Миллионы узлов — каждый ковёр — история в шерсти и шёлке.",
    },
    seoTitle: {
      en: 'Turkish Carpets: Knots, Dyes and Motifs | Discover Istanbul',
      de: 'Türkische Teppiche: Knoten, Farben und Motive | Istanbul entdecken',
      zh: '土耳其地毯：绳结、染料与纹样 | 探索伊斯坦布尔',
      tr: "Türk Halıları: Düğüm, Boya ve Motif | İstanbul'u Keşfedin",
      ru: "Турецкие ковры: узлы, красители и мотивы | Открыть Стамбул",
    },
    seoDesc: {
      en: 'Turkish carpets explained: hand-knotted in wool or silk, dyed with roots and plants, patterned with motifs that speak of protection, abundance and home.',
      de: 'Türkische Teppiche erklärt: von Hand geknüpft aus Wolle oder Seide, gefärbt mit Wurzeln und Pflanzen, gemustert mit Motiven, die von Schutz, Fülle und Heimat erzählen.',
      zh: '土耳其地毯详解：以羊毛或丝线手工打结，用根茎与植物染色，纹样诉说着守护、丰饶与家园。',
      tr: 'Türk halıları anlatılıyor: yün ya da ipekten elle düğümlenir, kök ve bitkilerle boyanır; motifleri korumayı, bereketi ve yuvayı anlatır.',
      ru: "Турецкие ковры: связанные вручную из шерсти или шёлка, окрашенные корнями и растениями, с узорами-мотивами, говорящими о защите, изобилии и доме.",
    },
    body: {
      en: [
        'A hand-knotted carpet is thousands — sometimes millions — of individual knots tied on a loom, in wool or silk. The work of months or years sits in a single piece, and no two are ever alike.',
        'Anatolia has woven carpets for centuries, from the flat kilims of nomads to the court carpets of the Ottoman palace. Their motifs are a language of their own — signs for protection, abundance and home, passed from weaver to weaver.',
        'The tour includes a carpet presentation where guests learn to read that language — knots, natural dyes and motifs — with real pieces in their hands.',
      ],
      de: [
        'Ein handgeknüpfter Teppich besteht aus Tausenden — manchmal Millionen — einzelner Knoten, die an einem Webstuhl aus Wolle oder Seide geknüpft werden. In einem einzigen Stück steckt die Arbeit von Monaten oder Jahren, und keine zwei sind je gleich.',
        'Anatolien webt seit Jahrhunderten Teppiche, von den flachen Kilims der Nomaden bis zu den Hofteppichen des osmanischen Palastes. Ihre Motive sind eine eigene Sprache — Zeichen für Schutz, Fülle und Heimat, von Weberin zu Weberin weitergegeben.',
        'Die Tour umfasst eine Teppichpräsentation, bei der Gäste diese Sprache lesen lernen — Knoten, Naturfarben und Motive — mit echten Stücken in den Händen.',
      ],
      zh: [
        '一张手工打结地毯由成千上万——有时是数百万——个绳结组成，在织机上以羊毛或丝线织就。一件作品凝聚着数月乃至数年的心血，而世上没有两张完全相同。',
        '安纳托利亚织毯已有数百年历史，从游牧民族的平织基里姆到奥斯曼宫廷地毯。纹样自成一种语言——象征守护、丰饶与家园的符号，在织工之间代代相传。',
        '行程中包含一场专门的地毯讲解，客人可以亲手触摸真品，学习读懂这门语言——绳结、天然染料与纹样。',
      ],
      tr: [
        'El dokuması bir halı, tezgahta yün ya da ipekle atılmış binlerce — bazen milyonlarca — tek tek düğümden oluşur. Tek bir parçada ayların, yılların emeği vardır ve hiçbiri diğerinin aynısı değildir.',
        'Anadolu yüzyıllardır halı dokur; göçerlerin düz kilimlerinden Osmanlı sarayının halılarına. Motifleri başlı başına bir dildir — korumayı, bereketi ve yuvayı anlatan işaretler, dokuyucudan dokuyucuya aktarılır.',
        'Turda, misafirlerin bu dili okumayı öğrendiği bir halı tanıtımı vardır — düğümler, kök boyalar ve motifler, gerçek parçalar ellerindeyken.',
      ],
      ru: [
       "Ковёр ручной работы — это тысячи, иногда миллионы, отдельных узлов, завязанных на станке, из шерсти или шёлка. Работа месяцев или лет заключена в одном изделии, и никакие два никогда не бывают одинаковыми.",
       "Анатолия ткала ковры веками, от плоских килимов кочевников до дворцовых ковров османского дворца. Их мотивы — язык сам по себе — знаки защиты, изобилия и дома, передаваемые от ткача к ткачу.",
       "Тур включает презентацию ковров, где гости учатся читать этот язык — узлы, натуральные красители и мотивы — с настоящими изделиями в руках."
      ],
    },
  },
  {
    id: 'iznik-tiles',
    img: '/img/gal-tiles.webp',
    img2: '/img/di-iznik-workshop.webp',
    title: {
      en: 'Why are İznik tiles so blue?',
      de: 'Warum sind İznik-Fliesen so blau?',
      zh: '伊兹尼克瓷砖为何如此之蓝？',
      tr: 'İznik çinileri neden bu kadar mavi?',
      ru: "Почему изникская плитка такая синяя?",
    },
    teaser: {
      en: 'Cobalt, turquoise and a famous raised red — the tiles of the imperial mosques.',
      de: 'Kobalt, Türkis und ein berühmtes erhabenes Rot — die Fliesen der kaiserlichen Moscheen.',
      zh: '钴蓝、绿松石与著名的凸红——皇家清真寺的瓷砖。',
      tr: 'Kobalt, turkuaz ve meşhur kabarık kırmızı — imparatorluk camilerinin çinileri.',
      ru: "Кобальт, бирюза и знаменитый приподнятый красный — плитка императорских мечетей.",
    },
    seoTitle: {
      en: 'İznik Tiles & Pottery: The Blue of the Mosques | Discover Istanbul',
      de: 'İznik-Fliesen & Keramik: Das Blau der Moscheen | Istanbul entdecken',
      zh: '伊兹尼克瓷砖与陶器：清真寺的蓝色 | 探索伊斯坦布尔',
      tr: "İznik Çinileri ve Seramiği: Camilerin Mavisi | İstanbul'u Keşfedin",
      ru: "Изникская плитка и керамика: синь мечетей | Открыть Стамбул",
    },
    seoDesc: {
      en: 'İznik ceramics explained: quartz-rich pottery painted under the glaze in cobalt, turquoise and raised red — and the 20,000 handmade tiles inside the Blue Mosque.',
      de: 'İznik-Keramik erklärt: quarzreiche Ware, unter der Glasur in Kobalt, Türkis und erhabenem Rot bemalt — und die 20.000 handgemachten Fliesen in der Blauen Moschee.',
      zh: '伊兹尼克陶瓷详解：富含石英的陶胎，釉下绘以钴蓝、绿松石与凸红——以及蓝色清真寺内的两万块手工瓷砖。',
      tr: 'İznik seramiği anlatılıyor: kuvarsça zengin hamur, sır altında kobalt, turkuaz ve kabarık kırmızı — ve Sultanahmet Camii\u2019ndeki 20.000 el yapımı çini.',
      ru: "Изникская керамика: богатая кварцем керамика, расписанная под глазурью в кобальт, бирюзу и приподнятый красный, — и 20 000 плиток ручной работы внутри Голубой мечети.",
    },
    body: {
      en: [
        'In the 16th century the potters of İznik, a lakeside town southeast of Istanbul, perfected a quartz-rich ceramic painted beneath the glaze — first in deep cobalt blue, then turquoise and green, and finally a raised coral red that no other workshop could fire. The imperial court ordered their work by the thousand, for mosques and palaces across the empire.',
        'The Blue Mosque alone holds more than 20,000 handmade İznik tiles, in over fifty different tulip designs. Workshops in İznik and Kütahya still paint plates, bowls and tile panels by hand today — and in the Grand Bazaar, the ceramic shops are where the tour\u2019s guests meet the patterns up close.',
      ],
      de: [
        'Im 16. Jahrhundert vollendeten die Töpfer von İznik, einer Seestadt südöstlich von Istanbul, eine quarzreiche Keramik, die unter der Glasur bemalt wird — zuerst in tiefem Kobaltblau, dann Türkis und Grün und schließlich in einem erhabenen Korallenrot, das keine andere Werkstatt brennen konnte. Der kaiserliche Hof bestellte ihre Arbeiten zu Tausenden, für Moscheen und Paläste im ganzen Reich.',
        'Allein die Blaue Moschee besitzt mehr als 20.000 handgemachte İznik-Fliesen in über fünfzig verschiedenen Tulpenmustern. Werkstätten in İznik und Kütahya bemalen Teller, Schalen und Fliesentafeln bis heute von Hand — und im Großen Basar sind die Keramikgeschäfte der Ort, an dem die Gäste der Tour die Muster aus der Nähe erleben.',
      ],
      zh: [
        '16 世纪，伊斯坦布尔东南湖畔小镇伊兹尼克的陶工完善了一种富含石英的陶瓷：釉下彩绘，先是深邴蓝，继而绿松石与绿色，最后是一种其他作坊烧不出的凸起珊瑚红。皇家宫廷成千上万地订购它们，用于帝国各地的清真寺与宫殿。',
        '仅蓝色清真寺一处，就有两万多块手工伊兹尼克瓷砖，五十多种郁金香纹样。如今伊兹尼克与屈塔希亚的作坊仍在手工绘制盘、碗与瓷砖画板——在大巴扎，陶瓷店正是行程中客人近距离接触这些纹样的地方。',
      ],
      tr: [
        "16. yüzyılda, İstanbul'un güneydoğusundaki göl kıyısı kasabası İznik'in çömlekçileri, sır altında boyanan kuvarsça zengin bir seramiği mükemmelleştirdi — önce derin kobalt mavisi, sonra turkuaz ve yeşil, sonunda da başka hiçbir atölyenin pişiremediği kabarık mercan kırmızısı. Saray, işlerini imparatorluğun dört yanındaki camiler ve saraylar için binlerce sipariş etti.",
        "Yalnızca Sultanahmet Camii'nde, elliden fazla farklı lale deseninde 20.000'den fazla el yapımı İznik çinisi vardır. İznik ve Kütahya atölyeleri bugün hâlâ tabak, kâse ve çini panoları elle boyar — Kapalıçarşı'da seramik dükkânları, turun misafirlerinin desenlerle yakından tanıştığı yerdir.",
      ],
      ru: [
       "В XVI веке гончары Изника, города у озера к юго-востоку от Стамбула, усовершенствовали керамику, богатую кварцем, расписанную под глазурью, — сначала глубоким кобальтово-синим, затем бирюзовым и зелёным и, наконец, приподнятым кораллово-красным, который никакая другая мастерская не могла обжечь. Императорский двор заказывал их работу тысячами, для мечетей и дворцов по всей империи.",
       "Одна только Голубая мечеть хранит более 20 000 изникских плиток ручной работы в более чем пятидесяти различных узорах тюльпанов. Мастерские в Изнике и Кютахье до сих пор расписывают вручную тарелки, чаши и плиточные панели — а на Гранд-базаре керамические магазины — это место, где гости тура встречают узоры вблизи."
      ],
    },
  },
  {
    id: 'bazaar-gold',
    img: '/img/gal-bazaar-gold.webp',
    img2: '/img/di-goldsmith.webp',
    title: {
      en: 'Why is the Grand Bazaar full of gold?',
      de: 'Warum ist der Große Basar voller Gold?',
      zh: '大巴扎为何满是黄金？',
      tr: 'Kapalıçarşı neden altınla dolu?',
      ru: "Почему Гранд-базар полон золота?",
    },
    teaser: {
      en: 'Goldsmiths have worked the bazaar\u2019s streets since its first stone hall rose.',
      de: 'Goldschmiede arbeiten in den Gassen des Basars, seit seine erste Steinhalle stand.',
      zh: '自巴扎第一座石厅建起，金匠们就在它的街道上工作。',
      tr: 'Çarşının ilk taş hanı yükseldiğinden beri kuyumcular sokaklarında çalışır.',
      ru: "Ювелиры работают на улицах базара с тех пор, как поднялся его первый каменный зал.",
    },
    seoTitle: {
      en: 'Gold of the Grand Bazaar: The Kuyumcu Goldsmiths | Discover Istanbul',
      de: 'Das Gold des Großen Basars: Die Kuyumcu-Goldschmiede | Istanbul entdecken',
      zh: '大巴扎的黄金：kuyumcu 金匠 | 探索伊斯坦布尔',
      tr: "Kapalıçarşı'nın Altını: Kuyumcular | İstanbul'u Keşfedin",
      ru: "Золото Гранд-базара: ювелиры-куюмджу | Открыть Стамбул",
    },
    seoDesc: {
      en: 'Bazaar gold explained: the bedesten where valuables were stored, streets of kuyumcu goldsmiths, and how gold is priced by weight plus the maker\u2019s work.',
      de: 'Basar-Gold erklärt: der Bedesten, in dem Wertsachen lagerten, Gassen voller Kuyumcu-Goldschmiede — und wie Gold nach Gewicht plus Handwerksarbeit berechnet wird.',
      zh: '巴扎黄金详解：存放贵重物品的 bedesten 石厅、满街的 kuyumcu 金匠，以及黄金如何按重量加手工费计价。',
      tr: 'Çarşı altını anlatılıyor: kıymetli eşyanın saklandığı bedesten, kuyumcu sokakları ve altının ağırlık artı işçilikle fiyatlanması.',
      ru: "Золото базара: бедестен, где хранились ценности, улицы ювелиров-куюмджу и то, как золото оценивается по весу плюс работа мастера.",
    },
    body: {
      en: [
        'Gold has been traded in the Grand Bazaar since its core, the stone bedesten, rose in 1455–1461 — the vaulted hall where merchants locked away their most valuable goods. Around it grew whole streets of kuyumcu, goldsmiths, and the trade never left: gold and jewellery still fill street after street of the bazaar\u2019s sixty-one.',
        'A piece is priced by its weight in gold plus the craftsman\u2019s work, and the shopkeeper will weigh it in front of you on request. In the small ateliers in and around the bazaar, jewellers still make and repair by hand — on the tour, the gold streets are where guests see how Istanbul buys gold for weddings, gifts and savings.',
      ],
      de: [
        'Gold wird im Großen Basar gehandelt, seit sein Kern, der steinerne Bedesten, 1455–1461 entstand — die gewölbte Halle, in der Händler ihre wertvollsten Waren einschlossen. Um ihn herum wuchsen ganze Gassen von Kuyumcu, Goldschmieden, und das Handwerk ging nie fort: Gold und Schmuck füllen bis heute Gasse um Gasse der einundsechzig des Basars.',
        'Ein Stück wird nach seinem Goldgewicht plus der Arbeit des Handwerkers berechnet, und der Händler wiegt es auf Wunsch vor Ihren Augen. In den kleinen Ateliers im und um den Basar fertigen und reparieren Juweliere noch von Hand — auf der Tour sind die Goldgassen der Ort, an dem Gäste sehen, wie Istanbul Gold für Hochzeiten, Geschenke und Ersparnisse kauft.',
      ],
      zh: [
        '自大巴扎的核心——石砌 bedesten 于 1455–1461 年建起以来，黄金就在这里交易：那是商人们锁存最贵重货物的拱顶大厅。在它周围，一整条街一整条街的 kuyumcu（金匠）成长起来，这门生意从未离开：黄金与珠宝至今仍填满巴扎六十一条街道中的许多条。',
        '一件金饰按黄金重量加工匠的手工费计价，只要您要求，店主会当面称给您看。在巴扎内外的小作坊里，珠宝匠仍在手工制作与修理——在行程中，黄金街正是客人了解伊斯坦布尔人如何为婚礼、礼物与储蓄购买黄金的地方。',
      ],
      tr: [
        "Kapalıçarşı'da altın, çekirdeği olan taş bedestenin 1455–1461'de yükselmesinden beri alınıp satılır — tüccarların en kıymetli mallarını kilitlediği kubbeli han. Çevresinde kuyumcu sokakları büyüdü ve bu ticaret hiç gitmedi: altın ve mücevher, çarşının altmış bir sokağının pek çoğunu hâlâ doldurur.",
        'Bir parça, altın ağırlığı artı ustanın işçiliğiyle fiyatlanır; isterseniz dükkân sahibi önünüzde tartar. Çarşının içindeki ve çevresindeki küçük atölyelerde kuyumcular hâlâ elle üretir ve onarır — turda altın sokakları, misafirlerin İstanbul\u2019un düğün, hediye ve birikim için altını nasıl aldığını gördüğü yerdir.',
      ],
      ru: [
       "Золото торгуется на Гранд-базаре с тех пор, как поднялось его ядро — каменный бедестен в 1455–1461 годах, сводчатый зал, где купцы запирали свои самые ценные товары. Вокруг него выросли целые улицы куюмджу — ювелиров, и торговля никогда не уходила: золото и ювелирные изделия до сих пор заполняют улицу за улицей из шестидесяти одной улицы базара.",
       "Изделие оценивается по его весу в золоте плюс работа мастера, и продавец взвесит его перед вами по запросу. В маленьких ателье в базаре и вокруг него ювелиры до сих пор делают и ремонтируют вручную — на туре золотые улицы — это место, где гости видят, как Стамбул покупает золото на свадьбы, подарки и сбережения."
      ],
    },
  },
  {
    id: 'saffron',
    img: '/img/di-saffron.webp',
    img2: '/img/di-saffron-hands.webp',
    title: {
      en: 'Why is saffron so precious?',
      de: 'Warum ist Safran so kostbar?',
      zh: '藏红花为何如此珍贵？',
      tr: 'Safran neden bu kadar değerli?',
      ru: "Почему шафран так драгоценен?",
    },
    teaser: {
      en: 'Three red threads in every flower, gathered by hand.',
      de: 'Drei rote Fäden in jeder Blüte, von Hand geerntet.',
      zh: '每朵花只有三根红色花丝，全靠手工采摘。',
      tr: 'Her çiçekte üç kırmızı tel, hepsi elle toplanır.',
      ru: "Три красные нити в каждом цветке, собранные вручную.",
    },
    seoTitle: {
      en: 'Saffron: The Spice of Safranbolu | Discover Istanbul',
      de: 'Safran: Das Gewürz von Safranbolu | Istanbul entdecken',
      zh: '藏红花：萨夫兰博卢的香料 | 探索伊斯坦布尔',
      tr: "Safran: Safranbolu'nun Baharatı | İstanbul'u Keşfedin",
      ru: "Шафран: специя Сафранболу | Открыть Стамбул",
    },
    seoDesc: {
      en: 'Saffron explained: three hand-picked threads per crocus flower, a harvest of patience — and the Black Sea town of Safranbolu that carries its name.',
      de: 'Safran erklärt: drei handgepflückte Fäden pro Krokusblüte, eine Ernte der Geduld — und die Schwarzmeerstadt Safranbolu, die seinen Namen trägt.',
      zh: '藏红花详解：每朵番红花只有三根花丝，全靠手工采摘，是一场耐心的收获——以及以它命名的黑海小镇萨夫兰博卢。',
      tr: "Safran anlatılıyor: her çiğdem çiçeğinde elle toplanan üç tel, sabır isteyen bir hasat — ve adını ondan alan Karadeniz kasabası Safranbolu.",
      ru: "Шафран: три собранные вручную нити с каждого цветка крокуса, урожай терпения — и черноморский город Сафранболу, который носит его имя.",
    },
    body: {
      en: [
        'Saffron is the dried red stigma of a small purple crocus. Each flower offers just three threads, and they must be picked by hand, so it takes well over a hundred thousand flowers to make a single kilogram — which is why saffron ranks among the most expensive spices on earth.',
        'In Türkiye, saffron belongs to Safranbolu, the Black Sea town that takes its name from the flower and still gathers the harvest each autumn. A pinch is enough: it perfumes rice and desserts with a deep gold colour and a honeyed, earthy scent.',
        'At the Spice Bazaar, guests see the real threads up close — and learn how to tell them from the imitations.',
      ],
      de: [
        'Safran ist die getrocknete rote Narbe eines kleinen violetten Krokus. Jede Blüte gibt nur drei Fäden her, und sie müssen von Hand gepflückt werden — für ein einziges Kilogramm braucht es weit über hunderttausend Blüten. Darum zählt Safran zu den teuersten Gewürzen der Welt.',
        'In der Türkei gehört Safran zu Safranbolu, der Schwarzmeerstadt, die ihren Namen von der Blüte trägt und die Ernte bis heute jeden Herbst einbringt. Eine Prise genügt: Sie gibt Reis und Desserts eine tiefe Goldfarbe und einen honigartigen, erdigen Duft.',
        'Im Gewürzbasar sehen Gäste die echten Fäden aus der Nähe — und lernen, sie von Imitationen zu unterscheiden.',
      ],
      zh: [
        '藏红花取自紫色小番红花的红色柱头，晒干而成。每朵花只有三根花丝，必须手工采摘——要凑齐一公斤，需要十几万朵花。这正是它位列世界上最昂贵香料之列的原因。',
        '在土耳其，藏红花属于萨夫兰博卢——这座黑海小镇以这种花命名，至今每年秋天仍在收获。只需一小撮，就能为米饭和甜点染上深金色，带来蜜一般的泥土香气。',
        '在香料巴扎，客人可以近距离看到真正的花丝——并学会如何分辨仿冒品。',
      ],
      tr: [
        'Safran, küçük mor bir çiğdemin kurutulmuş kırmızı tepeciğidir. Her çiçek yalnızca üç tel verir ve bunlar elle toplanmak zorundadır; tek bir kilo için yüz binden fazla çiçek gerekir. Safranın dünyanın en pahalı baharatları arasında olmasının sebebi budur.',
        "Türkiye'de safran, adını bu çiçekten alan ve hasadı hâlâ her sonbahar toplayan Karadeniz kasabası Safranbolu'nundur. Bir tutamı yeter: pilava ve tatlılara derin bir altın rengi ve balımsı, topraksı bir koku verir.",
        "Mısır Çarşısı'nda misafirler gerçek telleri yakından görür — taklitlerinden nasıl ayırt edileceğini de öğrenir.",
      ],
      ru: [
       "Шафран — это высушенное красное рыльце маленького фиолетового крокуса. Каждый цветок предлагает всего три нити, и их нужно собирать вручную, поэтому нужно значительно больше ста тысяч цветков, чтобы сделать один килограмм, — вот почему шафран входит в число самых дорогих специй на земле.",
       "В Турции шафран принадлежит Сафранболу, черноморскому городу, который берёт своё имя от цветка и до сих пор собирает урожай каждую осень. Щепотки достаточно: она ароматизирует рис и десерты глубоким золотым цветом и медовым, землистым ароматом.",
       "На Египетском базаре гости видят настоящие нити вблизи — и учатся отличать их от имитаций."
      ],
    },
  },
  {
    id: 'bazaar-spices',
    img: '/img/di-spices.webp',
    img2: '/img/di-spices-scale.webp',
    title: {
      en: 'What are the spice mounds of the bazaars?',
      de: 'Was sind die Gewürzhügel der Basare?',
      zh: '巴扎里的香料堆是什么？',
      tr: 'Çarşıların baharat tepeleri nedir?',
      ru: "Что такое горки специй на базарах?",
    },
    teaser: {
      en: 'Pul biber, sumac, isot — colour first, then the tasting.',
      de: 'Pul Biber, Sumach, Isot — erst die Farbe, dann das Probieren.',
      zh: '辣椒片、漆树粉、isot——先看颜色，再品尝。',
      tr: 'Pul biber, sumak, isot — önce renk, sonra tadım.',
      ru: "Пул бибер, сумах, исот — сначала цвет, потом дегустация.",
    },
    seoTitle: {
      en: 'Spices of the Bazaars: Pul Biber, Sumac & Isot | Discover Istanbul',
      de: 'Gewürze der Basare: Pul Biber, Sumach & Isot | Istanbul entdecken',
      zh: '巴扎的香料：辣椒片、漆树粉与 isot | 探索伊斯坦布尔',
      tr: "Çarşıların Baharatları: Pul Biber, Sumak ve İsot | İstanbul'u Keşfedin",
      ru: "Специи базаров: пул бибер, сумах и исот | Открыть Стамбул",
    },
    seoDesc: {
      en: 'Bazaar spices explained: the colourful mounds of the Spice Bazaar (opened 1664) — pul biber, isot, sumac and dried herbs, sold by weight and tasted first.',
      de: 'Basar-Gewürze erklärt: die farbigen Hügel des Gewürzbasars (eröffnet 1664) — Pul Biber, Isot, Sumach und getrocknete Kräuter, nach Gewicht verkauft und zuerst probiert.',
      zh: '巴扎香料详解：香料巴扎（1664 年开业）色彩斑斓的香料堆——辣椒片、isot、漆树粉与干香草，按重量出售，先尝后买。',
      tr: 'Çarşı baharatları anlatılıyor: Mısır Çarşısı\u2019nın (1664) rengârenk tepeleri — pul biber, isot, sumak ve kuru otlar; tartıyla satılır, önce tadılır.',
      ru: "Специи базаров: красочные горки Египетского базара (открыт в 1664 году) — пул бибер, исот, сумах и сушёные травы, продающиеся на вес и сначала пробующиеся.",
    },
    body: {
      en: [
        'The mounds are a spice shop\u2019s wealth, piled into cones: red pul biber flakes, dark isot from Urfa, purple sumac, dried mint and thyme, and teas of a dozen kinds. Their home is the Spice Bazaar — the Mısır Çarşısı, opened in 1664 as part of the New Mosque complex, whose shop rents once paid for the mosque\u2019s upkeep.',
        'Spices here are sold by weight and tasted before buying — a pinch offered on the palm is the shopkeeper\u2019s invitation. The tour\u2019s Spice Bazaar stop is a tasting stop: guests try, compare, and only then decide what goes into the suitcase.',
      ],
      de: [
        'Die Hügel sind der Reichtum eines Gewürzgeschäfts, zu Kegeln gehäuft: rote Pul-Biber-Flocken, dunkler Isot aus Urfa, violetter Sumach, getrocknete Minze und Thymian und Tees in einem Dutzend Sorten. Ihr Zuhause ist der Gewürzbasar — der Mısır Çarşısı, 1664 als Teil des Komplexes der Neuen Moschee eröffnet, dessen Ladenmieten einst den Unterhalt der Moschee bezahlten.',
        'Gewürze werden hier nach Gewicht verkauft und vor dem Kauf probiert — eine Prise auf der Handfläche ist die Einladung des Händlers. Der Gewürzbasar-Stopp der Tour ist ein Probier-Stopp: Gäste kosten, vergleichen und entscheiden erst dann, was in den Koffer kommt.',
      ],
      zh: [
        '这些香料堆是香料店的财富，堆成圆锥：红色的辣椒片、乌尔法深色 isot、紫色漆树粉、干薄荷与百里香，还有十几种茶。它们之家是香料巴扎——Mısır Çarşısı，1664 年作为新清真寺建筑群的一部分开业，其店铺租金曾用于清真寺的维护。',
        '这里的香料按重量出售，买前先尝——店主把一小撮放在您掌心，就是邀请。在行程中，香料巴扎这一站是品尝站：客人先尝、比较，然后才决定什么装进行李箱。',
      ],
      tr: [
        "Tepeler, bir baharatçının servetidir; koniler hâlinde yığılır: kırmızı pul biber, Urfa'nın koyu isotu, mor sumak, kuru nane ve kekik, bir düzine çeşit çay. Evleri Mısır Çarşısı'dır — 1664'te Yeni Cami külliyesinin parçası olarak açılan, dükkân kiraları bir zamanlar caminin bakımını karşılayan çarşı.",
        "Baharat burada tartıyla satılır ve almadan önce tadılır — avuca uzatılan bir tutam, dükkân sahibinin davetidir. Turun Mısır Çarşısı durağı bir tadım durağıdır: misafirler tadar, karşılaştırır, ancak ondan sonra bavula ne gireceğine karar verir.",
      ],
      ru: [
       "Горки — это богатство лавки специй, насыпанные конусами: красные хлопья пул бибер, тёмный исот из Урфы, фиолетовый сумах, сушёная мята и тимьян и чаи дюжины видов. Их дом — Египетский базар, Мысыр Чаршысы, открытый в 1664 году как часть комплекса Новой мечети, чья арендная плата магазинов когда-то оплачивала содержание мечети.",
       "Специи здесь продаются на вес и пробуются перед покупкой — щепотка, предложенная на ладони, — приглашение продавца. Остановка тура на Египетском базаре — дегустационная остановка: гости пробуют, сравнивают и только потом решают, что отправится в чемодан."
      ],
    },
  },
  {
    id: 'turkish-baklava',
    img: '/img/di-baklava.webp',
    img2: '/img/di-baklava-tray.webp',
    title: {
      en: 'What is Turkish baklava?',
      de: 'Was ist türkische Baklava?',
      zh: '什么是土耳其果仁蜜饼？',
      tr: 'Türk baklavası nedir?',
      ru: "Что такое турецкая пахлава?",
    },
    teaser: {
      en: "Forty layers of filo, pistachio and syrup — the sultan's dessert.",
      de: 'Vierzig Schichten Filoteig, Pistazie und Sirup — das Dessert des Sultans.',
      zh: '四十层酥皮、开心果与糖浆——苏丹的甜点。',
      tr: 'Kırk kat yufka, fıstık ve şerbet — sultanın tatlısı.',
      ru: "Сорок слоёв фило, фисташка и сироп — десерт султана.",
    },
    seoTitle: {
      en: 'What Is Turkish Baklava? | Discover Istanbul',
      de: 'Was ist türkische Baklava? | Istanbul entdecken',
      zh: '什么是土耳其果仁蜜饼？| 探索伊斯坦布尔',
      tr: "Türk Baklavası Nedir? | İstanbul'u Keşfedin",
      ru: "Что такое турецкая пахлава? | Открыть Стамбул",
    },
    seoDesc: {
      en: "Baklava explained: paper-thin filo, pistachio and syrup, perfected in the Ottoman palace kitchens — and why Gaziantep's version is the most prized.",
      de: 'Baklava erklärt: hauchdünner Filoteig, Pistazie und Sirup, vollendet in den Küchen des osmanischen Palastes — und warum die Version aus Gaziantep als die beste gilt.',
      zh: '果仁蜜饼详解：薄如纸的酥皮、开心果与糖浆，在奥斯曼宫廷厨房中臻于完美——以及为何加济安泰普的版本最负盛名。',
      tr: "Baklava anlatılıyor: incecik yufka, fıstık ve şerbet; Osmanlı saray mutfağında mükemmelleşti — Gaziantep'inkinin neden en makbulü olduğunu da.",
      ru: "Пахлава: тончайшее, как бумага, фило, фисташка и сироп, усовершенствованные в дворцовых кухнях османов, — и почему версия из Газиантепа самая ценимая.",
    },
    body: {
      en: [
        'Layers of paper-thin filo pastry are brushed with butter, scattered with crushed pistachio or walnut, baked until crisp and soaked in a light syrup. The top shatters; beneath, it stays tender — sweet, but never heavy when it is made well.',
        "Baklava was perfected in the palace kitchens of the Ottoman sultans in Istanbul. The most prized version comes from Gaziantep in the southeast, a city famous for its vivid green pistachios — baklava lovers judge a shop by the colour of its crumb.",
      ],
      de: [
        'Hauchdünne Filoteigblätter werden mit Butter bestrichen, mit zerstoßener Pistazie oder Walnuss bestreut, knusprig gebacken und in leichtem Sirup getränkt. Oben zersplittert sie, unten bleibt sie zart — süß, aber nie schwer, wenn sie gut gemacht ist.',
        'Vollendet wurde Baklava in den Palastküchen der osmanischen Sultane in Istanbul. Die begehrteste Version stammt aus Gaziantep im Südosten, berühmt für seine leuchtend grünen Pistazien — Kenner beurteilen ein Geschäft an der Farbe der Füllung.',
      ],
      zh: [
        '薄如纸的酥皮层层刷上黄油，撒上碎开心果或核桃，烤至酥脆，再浸入清淡的糖浆。表面一咬即碎，内里却保持柔嫩——做得好时，甜而不腻。',
        '果仁蜜饼在伊斯坦布尔奥斯曼苏丹的宫廷厨房中臻于完美。最负盛名的版本来自东南部的加济安泰普，那里以色泽鲜绿的开心果闻名——懂行的人看馅料的颜色，就能判断一家店的水准。',
      ],
      tr: [
        'İncecik yufka katları tereyağıyla yağlanır, dövülmüş fıstık ya da ceviz serpilir, çıtır çıtır kızartılıp hafif bir şerbete batırılır. Üstü dağılır, altı yumuşak kalır — iyi yapıldığında tatlıdır ama asla ağır değildir.',
        "Baklava, İstanbul'da Osmanlı sultanlarının saray mutfağında mükemmelleşti. En makbulü, canlı yeşil fıstığıyla ünlü Gaziantep'ten gelir — baklava meraklıları bir dükkânı, içinin renginden tanır.",
      ],
      ru: [
       "Слои тончайшего, как бумага, теста фило смазываются маслом, посыпаются дроблёной фисташкой или грецким орехом, запекаются до хруста и пропитываются лёгким сиропом. Верхняя часть крошится; под ней она остаётся нежной — сладкая, но никогда не тяжёлая, когда сделана хорошо.",
       "Пахлава была усовершенствована в дворцовых кухнях османских султанов в Стамбуле. Самая ценимая версия происходит из Газиантепа на юго-востоке, города, знаменитого своими яркозелёными фисташками, — любители пахлавы судят о магазине по цвету его крошки."
      ],
    },
  },
  {
    id: 'turkish-coffee',
    img: '/img/di-coffee.webp',
    img2: '/img/di-coffee-sand.webp',
    title: {
      en: 'What makes Turkish coffee different?',
      de: 'Was macht türkischen Kaffee anders?',
      zh: '土耳其咖啡有何不同？',
      tr: 'Türk kahvesini farklı kılan ne?',
      ru: "Что делает турецкий кофе другим?",
    },
    teaser: {
      en: 'Slow-brewed in a copper cezve — thick, intense, unfiltered.',
      de: 'Langsam im Kupfer-Cezve gekocht — stark, intensiv, ungefiltert.',
      zh: '在铜壶 cezve 中慢煮——浓厚、强烈、不滤渣。',
      tr: 'Bakır cezvede ağır ağır — yoğun, köpüklü, telvesiyle.',
      ru: "Медленно сваренный в медной джезве — густой, интенсивный, нефильтрованный.",
    },
    seoTitle: {
      en: 'Turkish Coffee: The Cezve and the Ritual | Discover Istanbul',
      de: 'Türkischer Kaffee: Cezve und Ritual | Istanbul entdecken',
      zh: '土耳其咖啡：铜壶与仪式 | 探索伊斯坦布尔',
      tr: "Türk Kahvesi: Cezve ve Ritüel | İstanbul'u Keşfedin",
      ru: "Турецкий кофе: джезве и ритуал | Открыть Стамбул",
    },
    seoDesc: {
      en: 'Turkish coffee explained: finely ground, simmered in a cezve, served unfiltered — and why UNESCO listed its culture as Intangible Cultural Heritage in 2013.',
      de: 'Türkischer Kaffee erklärt: fein gemahlen, im Cezve gekocht, ungefiltert serviert — und warum die UNESCO seine Kultur 2013 in die Liste des immateriellen Kulturerbes aufnahm.',
      zh: '土耳其咖啡详解：研磨极细，在 cezve 中慢煮，不滤渣直接上桌——以及为何联合国教科文组织于 2013 年将其文化列入非物质文化遗产名录。',
      tr: "Türk kahvesi anlatılıyor: incecik öğütülür, cezvede pişer, telvesiyle sunulur — UNESCO'nun 2013'te kültürünü neden Somut Olmayan Kültürel Miras listesine aldığını da.",
      ru: "Турецкий кофе: мелко молотый, сваренный в джезве, подающийся нефильтрованным, — и почему ЮНЕСКО внесла его культуру в список нематериального культурного наследия в 2013 году.",
    },
    body: {
      en: [
        'The coffee is ground to a powder, simmered slowly with water in a small copper pot called a cezve, and poured unfiltered into a tiny cup, where the grounds settle. The result is thick and intense, and it is always served with something sweet beside it.',
        'Coffee houses spread across Istanbul from the 16th century onward, and the ritual around the drink runs deep — in 2013 UNESCO added Turkish coffee culture to its Intangible Cultural Heritage list.',
        'On the tour, the bazaar stops are where guests meet the real thing — coffee fresh from the cezve, with a piece of lokum on the side.',
      ],
      de: [
        'Der Kaffee wird zu Pulver gemahlen, mit Wasser in einem kleinen Kupfertopf, dem Cezve, langsam gekocht und ungefiltert in eine winzige Tasse gegossen, wo sich der Satz absetzt. Das Ergebnis ist dick und intensiv — und es gibt immer etwas Süßes dazu.',
        'Kaffeehäuser verbreiteten sich ab dem 16. Jahrhundert in ganz Istanbul, und das Ritual um das Getränk sitzt tief — 2013 nahm die UNESCO die türkische Kaffeekultur in ihre Liste des immateriellen Kulturerbes auf.',
        'Auf der Tour erleben Gäste an den Basar-Stationen das Original — Kaffee frisch aus dem Cezve, mit einem Stück Lokum daneben.',
      ],
      zh: [
        '咖啡被研磨成粉，在一只叫 cezve 的小铜壶中加水慢煮，然后不滤渣直接倒入小杯，让咖啡渣沉淀杯底。口感浓厚强烈，旁边总要配一点甜食。',
        '咖啡馆自 16 世纪起遍布伊斯坦布尔，围绕这杯咖啡的仪式源远流长——2013 年，联合国教科文组织将土耳其咖啡文化列入非物质文化遗产名录。',
        '在行程中，巴扎的停留正是客人品尝正宗风味的地方——咖啡刚从 cezve 中煮好，旁边配一块土耳其软糖。',
      ],
      tr: [
        'Kahve toz hâline gelene kadar öğütülür, cezve denen küçük bakır kapta suyla ağır ağır pişirilir ve telvesiyle küçücük fincana konur; telve dibe çöker. Sonuç yoğun ve güçlüdür; yanında her zaman tatlı bir şey ikram edilir.',
        "Kahvehaneler 16. yüzyıldan itibaren İstanbul'a yayıldı ve bu içeceğin etrafındaki ritüel kökleşti — UNESCO, 2013'te Türk kahvesi kültürünü Somut Olmayan Kültürel Miras listesine aldı.",
        'Turda çarşı durakları, gerçeğiyle tanışılan yerlerdir — cezveden taze kahve, yanında bir parça lokumla.',
      ],
      ru: [
       "Кофе мелется в порошок, медленно варится с водой в маленьком медном сосуде, называемом джезве, и наливается нефильтрованным в крошечную чашку, где гуща оседает. Результат — густой и интенсивный, и он всегда подаётся с чем-нибудь сладким рядом.",
       "Кофейни распространились по Стамбулу с XVI века и далее, и ритуал вокруг напитка уходит глубоко — в 2013 году ЮНЕСКО добавила культуру турецкого кофе в свой список нематериального культурного наследия.",
       "На туре остановки на базарах — это место, где гости встречают настоящее — кофе прямо из джезвы, с кусочком лукума сбоку."
      ],
    },
  },
  {
    id: 'turkish-delight',
    img: '/img/di-turkish-delight.webp',
    img2: '/img/di-lokum-box.webp',
    title: {
      en: 'What is Turkish delight (lokum)?',
      de: 'Was ist Turkish Delight (Lokum)?',
      zh: '什么是土耳其软糖（lokum）？',
      tr: 'Lokum nedir?',
      ru: "Что такое лукум (Turkish delight)?",
    },
    teaser: {
      en: 'Soft, jewel-like cubes — the sweet Istanbul gave the world.',
      de: 'Weiche, juwelenartige Würfel — die Süßigkeit, die Istanbul der Welt schenkte.',
      zh: '柔软如宝石的方块——伊斯坦布尔送给世界的甜点。',
      tr: "Yumuşacık, mücevher gibi küpler — İstanbul'un dünyaya armağanı.",
      ru: "Мягкие, похожие на драгоценные камни кубики — сладость, которую Стамбул дал миру.",
    },
    seoTitle: {
      en: "Turkish Delight (Lokum): Hacı Bekir's Sweet | Discover Istanbul",
      de: 'Turkish Delight (Lokum): Hacı Bekirs Süßigkeit | Istanbul entdecken',
      zh: '土耳其软糖（lokum）：哈吉·贝基尔的甜点 | 探索伊斯坦布尔',
      tr: "Lokum: Hacı Bekir'in Tatlısı | İstanbul'u Keşfedin",
      ru: "Лукум (Turkish delight): сладость Хаджи Бекира | Открыть Стамбул",
    },
    seoDesc: {
      en: 'Lokum explained: rosewater, mastic and pomegranate cubes that took shape in Istanbul in the late 18th century, in the shop of the confectioner Hacı Bekir.',
      de: 'Lokum erklärt: Würfel mit Rosenwasser, Mastix und Granatapfel, die im späten 18. Jahrhundert in Istanbul Form annahmen — im Geschäft des Zuckerbäckers Hacı Bekir.',
      zh: '软糖详解：玫瑰水、乳香与石榴风味的方块，18 世纪末在伊斯坦布尔成形——出自糖果师哈吉·贝基尔之店。',
      tr: "Lokum anlatılıyor: gül suyu, sakız ve nar aromalı küpler; 18. yüzyılın sonlarında İstanbul'da, şekerci Hacı Bekir'in dükkânında bugünkü hâlini aldı.",
      ru: "Лукум: кубики с розовой водой, мастикой и гранатом, принявшие форму в Стамбуле в конце XVIII века, в магазине кондитера Хаджи Бекира.",
    },
    body: {
      en: [
        'Lokum is a soft, jewel-like sweet: a gently set gel dusted with powdered sugar, flavoured with rosewater, mastic or pomegranate, often studded with nuts. The texture is the whole point — tender, chewy, and slowly melting.',
        'It took its modern form in Istanbul in the late 18th century, in the shop of Hacı Bekir, the confectioner whose name is still linked to it. Travellers carried boxes of it home, and the world learned its name in English: Turkish delight.',
        "In the Spice Bazaar, the tour's tasting stop lets guests try lokum as it should be — fresh, soft, and cut to order.",
      ],
      de: [
        'Lokum ist eine weiche, juwelenartige Süßigkeit: ein zart gesetztes Gelee, mit Puderzucker bestäubt, aromatisiert mit Rosenwasser, Mastix oder Granatapfel, oft mit Nüssen. Die Textur ist alles — zart, kaubar, langsam schmelzend.',
        'Seine moderne Form erhielt Lokum im späten 18. Jahrhundert in Istanbul, im Geschäft von Hacı Bekir, dem Zuckerbäcker, dessen Name bis heute damit verbunden ist. Reisende trugen es in Schachteln nach Hause, und die Welt lernte es als Turkish Delight kennen.',
        'Im Gewürzbasar probieren Gäste auf der Tour Lokum so, wie es sein soll — frisch, weich und auf Wunsch geschnitten.',
      ],
      zh: [
        '软糖是一种柔软如宝石的甜点：轻轻凝固的胶体裹上糖粉，以玫瑰水、乳香或石榴调味，常嵌着坚果。口感就是它的一切——柔嫩、有嚼劲、慢慢融化。',
        '它在 18 世纪末的伊斯坦布尔成形，出自糖果师哈吉·贝基尔之店，他的名字至今与软糖相连。旅行者把一盒盒软糖带回家，世界便以英文记住了它：Turkish delight。',
        '在香料巴扎，行程中的品尝站让客人尝到软糖应有的样子——新鲜、柔软、现切现包。',
      ],
      tr: [
        'Lokum yumuşak, mücevher gibi bir tatlıdır: pudra şekerine bulanmış, gül suyu, sakız ya da narla aromalandırılmış, çoğu zaman fındık fıstıklı, nazikçe tutmuş bir pelte. Bütün mesele kıvamındadır — yumuşak, çiğnenebilir, ağızda yavaşça eriyen.',
        "Bugünkü hâlini 18. yüzyılın sonlarında İstanbul'da, adı hâlâ onunla anılan şekerci Hacı Bekir'in dükkânında aldı. Yolcular kutu kutu evlerine taşıdı; dünya onu İngilizce adıyla tanıdı: Turkish delight.",
        "Mısır Çarşısı'nda turun tadım durağı, misafirlere lokumu olması gerektiği gibi denetir — taze, yumuşak ve sipariş üzerine kesilmiş.",
      ],
      ru: [
       "Лукум — это мягкая, похожая на драгоценный камень сладость: нежно застывший гель, присыпанный сахарной пудрой, ароматизированный розовой водой, мастикой или гранатом, часто с орехами внутри. Текстура — вся суть: нежная, тягучая и медленно тающая.",
       "Он принял свою современную форму в Стамбуле в конце XVIII века, в магазине Хаджи Бекира, кондитера, чьё имя до сих пор связано с ним. Путешественники везли коробки его домой, и мир узнал его имя по-английски: Turkish delight.",
       "На Египетском базаре дегустационная остановка тура позволяет гостям попробовать лукум таким, каким он должен быть, — свежим, мягким и нарезанным на заказ."
      ],
    },
  },
  {
    id: 'turkish-tea',
    img: '/img/di-turkish-tea.webp',
    img2: '/img/di-tea-pour.webp',
    title: {
      en: 'How do the Turks drink their tea?',
      de: 'Wie trinken die Türken ihren Tee?',
      zh: '土耳其人如何喝茶？',
      tr: 'Türkler çayını nasıl içer?',
      ru: "Как турки пьют свой чай?",
    },
    teaser: {
      en: 'Strong, in a tulip glass, all day long.',
      de: 'Stark, im Tulpenglas, den ganzen Tag.',
      zh: '浓烈，用郁金香杯，从早喝到晚。',
      tr: 'Demli, ince belli bardakta, gün boyu.',
      ru: "Крепкий, в стакане-тюльпане, весь день напролёт.",
    },
    seoTitle: {
      en: 'Turkish Tea: The Tulip Glass Ritual | Discover Istanbul',
      de: 'Türkischer Tee: Das Ritual im Tulpenglas | Istanbul entdecken',
      zh: '土耳其茶：郁金香杯的仪式 | 探索伊斯坦布尔',
      tr: "Türk Çayı: İnce Belli Bardak Ritüeli | İstanbul'u Keşfedin",
      ru: "Турецкий чай: ритуал стакана-тюльпана | Открыть Стамбул",
    },
    seoDesc: {
      en: "Turkish tea explained: brewed in a stacked çaydanlık, poured into a tulip-shaped glass, grown around Rize — the drink that keeps Türkiye's day moving.",
      de: 'Türkischer Tee erklärt: im gestapelten Çaydanlık gebrüht, ins Tulpenglas gegossen, angebaut rund um Rize — das Getränk, das den türkischen Tag in Gang hält.',
      zh: '土耳其茶详解：在双层茶壶 çaydanlık 中冲泡，倒入郁金香形玻璃杯，茶叶产自里泽周边——让土耳其的一天运转的饮品。',
      tr: "Türk çayı anlatılıyor: çaydanlıkta demlenir, ince belli bardağa konur, Rize çevresinde yetişir — Türkiye'nin gününü döndüren içecek.",
      ru: "Турецкий чай: заваренный в двухъярусном чайданлыке, наливаемый в стакан в форме тюльпана, выращенный вокруг Ризе, — напиток, который держит день Турции в движении.",
    },
    body: {
      en: [
        'Turkish tea is made in a stacked double pot, the çaydanlık — water boiling below, strong tea steeping above — then poured into a small tulip-shaped glass and topped up with hot water to each drinker\u2019s taste. No milk; sugar cubes only, if any.',
        'Most of the leaf grows around Rize, on the rainy Black Sea coast. Tea is the rhythm of the day in Türkiye — offered in shops, bazaars, offices and on ferries — and refusing a glass is harder than accepting one.',
      ],
      de: [
        'Türkischer Tee wird in einem gestapelten Doppeltopf gebrüht, dem Çaydanlık — unten kocht Wasser, oben zieht starker Tee —, dann in ein kleines Tulpenglas gegossen und nach Geschmack mit heißem Wasser aufgefüllt. Keine Milch; höchstens Zuckerwürfel.',
        'Der größte Teil des Tees wächst rund um Rize an der regnerischen Schwarzmeerküste. Tee ist der Rhythmus des Tages in der Türkei — angeboten in Geschäften, Basaren, Büros und auf Fähren — und ein Glas abzulehnen ist schwerer, als es anzunehmen.',
      ],
      zh: [
        '土耳其茶用一种叫 çaydanlık 的双层茶壶冲泡——下层烧水，上层浓茶——然后倒入小巧的郁金香形玻璃杯，再按各人口味加热水稀释。不加奶；顶多加方糖。',
        '大部分茶叶产自多雨的黑海沿岸城市里泽周边。茶是土耳其日常的节奏——商店、巴扎、办公室和渡轮上都会奉茶——拒绝一杯，比接受一杯更难。',
      ],
      tr: [
        'Türk çayı, üst üste oturan çaydanlıkta demlenir — altta su kaynar, üstte dem yoğunlaşır — sonra ince belli bardağa konur ve herkesin zevkine göre sıcak suyla açılır. Süt yok; istenirse sadece kesme şeker.',
        "Yaprağın çoğu, yağmurlu Karadeniz kıyısındaki Rize çevresinde yetişir. Çay, Türkiye'de günün ritmidir — dükkânlarda, çarşılarda, ofislerde ve vapurlarda ikram edilir — ve bir bardağı geri çevirmek, kabul etmekten zordur.",
      ],
      ru: [
       "Турецкий чай готовится в двухъярусном чайнике, чайданлыке, — вода кипит внизу, крепкий чай настаивается наверху, — затем наливается в маленький стакан в форме тюльпана и доливается горячей водой по вкусу каждого пьющего. Без молока; сахар в кубиках только, если вообще.",
       "Большая часть листа растёт вокруг Ризе, на дождливом черноморском побережье. Чай — это ритм дня в Турции — его предлагают в магазинах, на базарах, в офисах и на паромах, — и отказаться от стакана труднее, чем принять его."
      ],
    },
  },
  {
    id: 'iskender-and-doner',
    img: '/img/di-iskender.webp',
    img2: '/img/di-doner-spit.webp',
    title: {
      en: "İskender and döner: what's the story?",
      de: 'İskender und Döner: Was steckt dahinter?',
      zh: '伊斯肯德尔与 döner：背后有什么故事？',
      tr: 'İskender ve döner: Hikâyesi ne?',
      ru: "Искендер и дёнер: в чём история?",
    },
    teaser: {
      en: 'Döner over buttered pide, born in Bursa in 1867.',
      de: 'Döner auf gebuttertem Pide, geboren 1867 in Bursa.',
      zh: '黄油皮塔饼上的 döner，1867 年诞生于布尔萨。',
      tr: 'Tereyağlı pidenin üzerinde döner; 1867, Bursa doğumlu.',
      ru: "Дёнер на пиде с маслом, рождённый в Бурсе в 1867 году.",
    },
    seoTitle: {
      en: 'İskender & Döner: The Bursa Original | Discover Istanbul',
      de: 'İskender & Döner: Das Original aus Bursa | Istanbul entdecken',
      zh: '伊斯肯德尔与 döner：布尔萨的原创 | 探索伊斯坦布尔',
      tr: "İskender ve Döner: Bursa'nın Klasiği | İstanbul'u Keşfedin",
      ru: "Искендер и дёнер: оригинал из Бурсы | Открыть Стамбул",
    },
    seoDesc: {
      en: "İskender explained: döner laid over buttered pide with tomato sauce and browned butter, created in Bursa in 1867 by İskender Efendi — Türkiye's most loved plate.",
      de: 'İskender erklärt: Döner auf gebuttertem Pide mit Tomatensauce und gebräunter Butter, 1867 in Bursa von İskender Efendi geschaffen — der beliebteste Teller der Türkei.',
      zh: '伊斯肯德尔详解：döner 铺在黄油皮塔饼上，淋上番茄酱与焦黄油，1867 年由布尔萨的伊斯肯德尔师傅创制——土耳其最受欢迎的一盘菜。',
      tr: "İskender anlatılıyor: tereyağlı pidenin üzerinde döner, domates sosu ve kızgın tereyağı; 1867'de Bursa'da İskender Efendi'nin yarattığı, Türkiye'nin en sevilen tabağı.",
      ru: "Искендер: дёнер, выложенный на пиде с маслом, с томатным соусом и топлёным маслом, созданный в Бурсе в 1867 году Искендером Эфенди, — самое любимое блюдо Турции.",
    },
    body: {
      en: [
        'Döner is seasoned meat stacked on a vertical spit, roasting as it turns, shaved off in thin slices. İskender takes that same döner and lays it over pieces of buttered pide bread, under a ladle of tomato sauce and sizzling browned butter, with a cool spoon of yogurt at the side.',
        'The dish was created in Bursa in 1867 by İskender Efendi, whose family still serves it in the same city. Ask Turks which plate a visitor must try first, and İskender is the answer you will hear most.',
      ],
      de: [
        'Döner ist gewürztes Fleisch, auf einem senkrechten Spieß geschichtet, das sich drehend röstet und in dünnen Scheiben abgeschnitten wird. İskender legt denselben Döner auf Stücke gebutterten Pide-Brots, unter einer Kelle Tomatensauce und brutzelnd gebräunter Butter, mit einem kühlen Löffel Joghurt daneben.',
        'Geschaffen wurde das Gericht 1867 in Bursa von İskender Efendi, dessen Familie es bis heute in derselben Stadt serviert. Fragen Sie Türken, welchen Teller ein Besucher zuerst probieren muss, hören Sie am häufigsten: İskender.',
      ],
      zh: [
        'Döner 是把调味肉层层叠在竖直的烤叉上，边转边烤，再削成薄片。伊斯肯德尔则把同样的 döner 铺在抹了黄油的皮塔饼上，浇上番茄酱和滋滋作响的焦黄油，旁边配一勺清凉的酸奶。',
        '这道菜于 1867 年由布尔萨的伊斯肯德尔师傅创制，他的家族至今仍在同一座城市经营。问土耳其人客人最先该尝哪道菜，最常听到的答案就是伊斯肯德尔。',
      ],
      tr: [
        "Döner, dik bir şişe dizilmiş terbiyeli etin döne döne kızarıp ince ince kesilmesidir. İskender, aynı döneri tereyağlı pide parçalarının üzerine yatırır; üstüne domates sosu ve kızgın tereyağı, yanına da serin bir kaşık yoğurt.",
        "Bu yemek 1867'de Bursa'da İskender Efendi tarafından yaratıldı; ailesi hâlâ aynı şehirde servis ediyor. Türklere bir misafirin önce hangi tabağı tatması gerektiğini sorun, en çok duyacağınız cevap İskender olur.",
      ],
      ru: [
       "Дёнер — это приправленное мясо, нанизанное на вертикальный вертел, жарящееся по мере вращения и срезаемое тонкими ломтиками. Искендер берёт тот же дёнер и выкладывает его на кусочки пиде с маслом, под половник томатного соуса и шипящее топлёное масло, с прохладной ложкой йогурта сбоку.",
       "Блюдо было создано в Бурсе в 1867 году Искендером Эфенди, чья семья до сих пор подаёт его в том же городе. Спросите турок, какое блюдо посетитель должен попробовать первым, и Искендер — ответ, который вы услышите чаще всего."
      ],
    },
  },
  {
    id: 'ayran',
    img: '/img/di-ayran.webp',
    img2: '/img/di-ayran-pour.webp',
    title: {
      en: 'What is ayran?',
      de: 'Was ist Ayran?',
      zh: '什么是 ayran（咸酸奶）？',
      tr: 'Ayran nedir?',
      ru: "Что такое айран?",
    },
    teaser: {
      en: 'Yogurt, water and salt — the cool answer to a hot kebab.',
      de: 'Joghurt, Wasser und Salz — die kühle Antwort auf einen heißen Kebab.',
      zh: '酸奶、水和盐——热乎烤肉的清凉搭档。',
      tr: 'Yoğurt, su ve tuz — sıcak kebabın serin cevabı.',
      ru: "Йогурт, вода и соль — прохладный ответ горячему кебабу.",
    },
    seoTitle: {
      en: "Ayran: Türkiye's Yogurt Drink | Discover Istanbul",
      de: 'Ayran: Das Joghurtgetränk der Türkei | Istanbul entdecken',
      zh: 'Ayran：土耳其的酸奶饮品 | 探索伊斯坦布尔',
      tr: "Ayran: Türkiye'nin Yoğurt İçeceği | İstanbul'u Keşfedin",
      ru: "Айран: йогуртовый напиток Турции | Открыть Стамбул",
    },
    seoDesc: {
      en: "Ayran explained: yogurt, water and a pinch of salt, whisked frothy and served ice cold — the everyday drink of the Turkish table, and the kebab's best friend.",
      de: 'Ayran erklärt: Joghurt, Wasser und eine Prise Salz, schaumig geschlagen und eiskalt serviert — das Alltagsgetränk des türkischen Tisches und der beste Freund des Kebabs.',
      zh: 'Ayran 详解：酸奶、水和一撮盐，搅打至起泡，冰镇上桌——土耳其餐桌的日常饮品，也是烤肉的最佳搭档。',
      tr: 'Ayran anlatılıyor: yoğurt, su ve bir tutam tuz; köpürene kadar çırpılır, buz gibi servis edilir — Türk sofrasının günlük içeceği ve kebabın en iyi dostu.',
      ru: "Айран: йогурт, вода и щепотка соли, взбитые до пены и подающиеся ледяными, — повседневный напиток турецкого стола и лучший друг кебаба.",
    },
    body: {
      en: [
        'Ayran is only three things — yogurt, water and a pinch of salt — whisked until frothy and served ice cold. That is all it is, and beside a hot, rich kebab it is close to perfect: cool, tangy and cleansing.',
        'It is the everyday drink of the Turkish table, at home and in the humblest lokanta alike, and it is often called the national drink. A copper cup of ayran, foaming at the rim, is a small ceremony in itself.',
      ],
      de: [
        'Ayran besteht aus nur drei Dingen — Joghurt, Wasser und einer Prise Salz —, schaumig geschlagen und eiskalt serviert. Das ist alles, und neben einem heißen, kräftigen Kebab ist er nahezu perfekt: kühl, säuerlich und erfrischend.',
        'Er ist das Alltagsgetränk des türkischen Tisches, zu Hause wie in der bescheidensten Lokanta, und wird oft das Nationalgetränk genannt. Ein Kupferbecher Ayran, am Rand schäumend, ist eine kleine Zeremonie für sich.',
      ],
      zh: [
        'Ayran 只有三样东西——酸奶、水和一撮盐——搅打至起泡，冰镇上桌。仅此而已，但配上滚烫浓郁的烤肉，近乎完美：清凉、微酸、解腻。',
        '它是土耳其餐桌的日常饮品，无论在家还是在最朴素的小餐馆，常被称为国民饮料。一只铜杯盛着 ayran，杯沿泛着泡沫，本身就是一个小小的仪式。',
      ],
      tr: [
        'Ayran yalnızca üç şeydir — yoğurt, su ve bir tutam tuz — köpürene kadar çırpılır, buz gibi servis edilir. Hepsi budur; sıcak ve yağlı bir kebabın yanında neredeyse kusursuzdur: serin, ekşimsi ve ferahlatıcı.',
        "Türk sofrasının, evde de en mütevazı lokantada da günlük içeceğidir ve çoğu zaman millî içecek diye anılır. Kenarı köpüklü bir bakır bardak ayran, başlı başına küçük bir törendir.",
      ],
      ru: [
       "Айран — это всего три вещи: йогурт, вода и щепотка соли, взбитые до пены и подающиеся ледяными. Это всё, чем он является, — а рядом с горячим, насыщенным кебабом он близок к совершенству: прохладный, кисловатый и очищающий.",
       "Это повседневный напиток турецкого стола, дома и в самой скромной локанте, и его часто называют национальным напитком. Медная чашка айрана, пенящегося у краёв, — сама по себе маленькая церемония."
      ],
    },
  },
  {
    id: 'mimar-sinan',
    img: '/img/di-suleymaniye.webp',
    img2: '/img/tour-bluemosque.webp',
    title: {
      en: 'Who was Mimar Sinan?',
      de: 'Wer war Mimar Sinan?',
      zh: '米马尔·锡南是谁？',
      tr: 'Mimar Sinan kimdi?',
      ru: "Кто такой Мимар Синан?",
    },
    teaser: {
      en: "Three sultans, fifty years, 300 buildings — one man drew Istanbul's skyline.",
      de: 'Drei Sultane, fünfzig Jahre, 300 Bauten — ein Mann zeichnete Istanbuls Skyline.',
      zh: '三位苏丹、五十年、三百多座建筑——一个人绘就了伊斯坦布尔的天际线。',
      tr: "Üç padişah, elli yıl, 300 yapı — İstanbul'un silüetini tek adam çizdi.",
      ru: "Три султана, пятьдесят лет, 300 зданий — один человек нарисовал линию горизонта Стамбула.",
    },
    seoTitle: {
      en: 'Mimar Sinan: The Grand Architect of the Ottomans | Discover Istanbul',
      de: 'Mimar Sinan: Der Großarchitekt der Osmanen | Istanbul entdecken',
      zh: '米马尔·锡南：奥斯曼的大建筑师 | 探索伊斯坦布尔',
      tr: "Mimar Sinan: Osmanlı'nın Büyük Mimarı | İstanbul'u Keşfedin",
      ru: "Мимар Синан: великий архитектор османов | Открыть Стамбул",
    },
    seoDesc: {
      en: 'Mimar Sinan explained: the Grand Architect who served three sultans for fifty years, built the Süleymaniye and the Selimiye, and trained the man who raised the Blue Mosque.',
      de: 'Mimar Sinan erklärt: der Großarchitekt, der drei Sultanen fünfzig Jahre diente, die Süleymaniye und die Selimiye baute und den Erbauer der Blauen Moschee ausbildete.',
      zh: '米马尔·锡南详解：这位大建筑师为三位苏丹效力五十年，建起苏莱曼尼耶与塞利米耶，并培养了蓝色清真寺的建造者。',
      tr: 'Mimar Sinan anlatılıyor: üç padişaha elli yıl hizmet eden, Süleymaniye ile Selimiye’yi inşa eden ve Sultanahmet’in mimarını yetiştiren büyük mimar.',
      ru: "Мимар Синан: великий архитектор, который служил трём султанам пятьдесят лет, построил Сулеймание и Селимие и обучил человека, поднявшего Голубую мечеть.",
    },
    body: {
      en: [
        "Stand anywhere on the Golden Horn and the skyline answers with one name: Mimar Sinan. For half a century he was the empire's chief architect, serving Süleyman the Magnificent, Selim II and Murad III, and posterity knows him simply as the Grand Sinan. Under his direction rose more than 300 structures — mosques, palaces, schools, baths and tombs.",
        'His most famous Istanbul work is the Süleymaniye (1550–1557), the great domed complex above the Golden Horn. His influence outlived him in his students: he ran the imperial building office as a school, and his apprentice Sedefkâr Mehmed Agha went on to raise the Sultanahmet — the Blue Mosque facing Hagia Sophia.',
        "The path there was improbable. Sinan was born around 1488 in Ağırnas, a small town near Kayseri, to Christian parents — Greek or Armenian; the record is not certain — and was christened Joseph. He began in his father's trades, stonemasonry and carpentry, before being sent to Constantinople in 1512 to train as an officer in the Janissary Corps. He converted to Islam, and soldiering became his engineering school: campaigns taught him fortifications, roads, bridges and aqueducts, and he rose to Janissary commander.",
        'At about fifty he was appointed to the post, and he kept it for nearly fifty years, until his death in 1588. The crowning work came late: the Selimiye Mosque in Edirne (1568–1575), which Sinan himself regarded as his masterpiece — and which the centuries since have not contradicted.',
      ],
      de: [
        'Wo man auch am Goldenen Horn steht — die Skyline antwortet mit einem Namen: Mimar Sinan. Ein halbes Jahrhundert war er der oberste Baumeister des Reiches, im Dienst von Süleyman dem Prächtigen, Selim II. und Murad III.; die Nachwelt kennt ihn schlicht als den Großen Sinan. Unter seiner Leitung entstanden mehr als 300 Bauwerke: Moscheen, Paläste, Schulen, Bäder und Grabmäler.',
        'Sein berühmtestes Istanbuler Werk ist die Süleymaniye (1550–1557), der große Kuppelkomplex über dem Goldenen Horn. Sein Einfluss überlebte ihn in seinen Schülern: Er führte das kaiserliche Bauamt wie eine Schule, und sein Lehrling Sedefkâr Mehmed Agha errichtete später die Sultanahmet-Moschee — die Blaue Moschee gegenüber der Hagia Sophia.',
        'Der Weg dorthin war unwahrscheinlich. Sinan wurde um 1488 in Ağırnas geboren, einem kleinen Ort nahe Kayseri, als Sohn christlicher Eltern — Griechen oder Armenier, die Überlieferung ist nicht sicher — und auf den Namen Joseph getauft. Er begann im Handwerk seines Vaters, als Steinmetz und Zimmermann, bevor er 1512 nach Konstantinopel geschickt wurde, um im Janitscharenkorps zum Offizier ausgebildet zu werden. Er trat zum Islam über, und das Soldatenleben wurde seine Ingenieurschule: Feldzüge lehrten ihn Festungen, Straßen, Brücken und Aquädukte, und er stieg zum Janitscharenkommandanten auf.',
        'Mit etwa fünfzig wurde er in das Amt berufen und behielt es fast fünfzig Jahre, bis zu seinem Tod 1588. Das krönende Werk kam spät: die Selimiye-Moschee in Edirne (1568–1575), die Sinan selbst als sein Meisterwerk ansah — und der die Jahrhunderte seither nicht widersprochen haben.',
      ],
      zh: [
        '无论站在金角湾何处，天际线都会以一个名字作答：米马尔·锡南。半个世纪里，他是帝国的首席建筑师，先后为苏莱曼大帝、塞利姆二世与穆拉德三世效力，后世只称他为“大锡南”。在他主持下建起的建筑超过三百座：清真寺、宫殿、学校、浴场与陵墓。',
        '他在伊斯坦布尔最著名的作品是苏莱曼尼耶（1550–1557），这座宏伟的穹顶建筑群俯瞰金角湾。他的影响通过学生延续：他把皇家建筑署办成一所学校，学徒塞德夫卡尔·穆罕默德阿迦后来建成了苏丹艾哈迈德清真寺——与圣索菲亚大教堂隔广场相望的蓝色清真寺。',
        '他的道路并不寻常。锡南约 1488 年出生在开塞利附近的小镇阿厄尔纳斯，父母是基督徒——希腊人还是亚美尼亚人，史载并不确定——他受洗时名为约瑟夫。他先随父亲做石匠与木匠，1512 年被送往君士坦丁堡，在禁卫军中受训成为军官。他改信伊斯兰教，军旅生涯成了他的工程学校：征战教会他筑城、修路、造桥与引水渠，他一路升至禁卫军指挥官。',
        '约五十岁时，他登上这一职位，此后近五十年未曾离开，直至 1588 年去世。巅峰之作来得最晚：埃迪尔内的塞利米耶清真寺（1568–1575），锡南本人视之为杰作——此后数个世纪也无人提出异议。',
      ],
      tr: [
        "Haliç'in neresinde durursanız durun, silüet tek bir isimle cevap verir: Mimar Sinan. Yarım yüzyıl boyunca imparatorluğun baş mimarıydı; Kanuni Sultan Süleyman'a, II. Selim'e ve III. Murad'a hizmet etti, sonraki kuşaklar onu kısaca Büyük Sinan diye andı. Onun yönetiminde 300'den fazla yapı yükseldi: camiler, saraylar, okullar, hamamlar ve türbeler.",
        "İstanbul'daki en ünlü eseri, Haliç'in üzerinde yükselen büyük kubbeli Süleymaniye'dir (1550–1557). Etkisi, öğrencileriyle kendisinden sonra da yaşadı: Sarayın yapı dairesini bir okul gibi yönetti; çırağı Sedefkâr Mehmed Ağa, Ayasofya'nın karşısındaki Sultanahmet Camii'ni inşa etti.",
        "Oraya giden yol hiç de düz değildi. Sinan, 1488 dolaylarında Kayseri yakınlarındaki Ağırnas'ta, Hristiyan bir ailenin çocuğu olarak doğdu — Rum mu Ermeni mi, kayıtlar kesin değil — ve vaftizde adı Yusuf (Joseph) kondu. Babasının meslekleriyle, taş ustalığı ve marangozlukla başladı; 1512'de Yeniçeri Ocağı'nda subay eğitimi almak üzere İstanbul'a gönderildi. İslam'ı kabul etti ve askerlik onun mühendislik okulu oldu: seferler ona surları, yolları, köprüleri ve su kemerlerini öğretti; yeniçeri komutanlığına kadar yükseldi.",
        "Elli yaşına yakın baş mimarlığa atandı ve görevi 1588'deki ölümüne kadar, neredeyse elli yıl sürdürdü. Taç eseri geç geldi: Edirne'deki Selimiye Camii (1568–1575); Sinan'ın kendisi onu başyapıtı sayardı — o günden beri geçen yüzyıllar da aksini söylemedi.",
      ],
      ru: [
       "Встаньте в любом месте на Золотом Роге, и линия горизонта ответит одним именем: Мимар Синан. Полвека он был главным архитектором империи, служа Сулейману Великолепному, Селиму II и Мураду III, и потомки знают его просто как Великого Синана. Под его руководством поднялось более 300 сооружений — мечети, дворцы, школы, бани и гробницы.",
       "Его самая знаменитая стамбульская работа — Сулеймание (1550–1557), великий купольный комплекс над Золотым Рогом. Его влияние пережило его в его учениках: он управлял императорским строительным ведомством как школой, и его ученик Седефкар Мехмед Ага пошёл дальше и поднял Султанахмет — Голубую мечеть лицом к Айя-Софии.",
       "Путь туда был невероятным. Синан родился около 1488 года в Агырнасе, маленьком городе близ Кайсери, в христианской семье — греческой или армянской; запись не определённа — и был крещён как Иосиф. Он начал с ремёсел своего отца, каменщика и плотника, прежде чем в 1512 году его отправили в Константинополь обучаться на офицера в янычарском корпусе. Он принял ислам, и солдатская служба стала его инженерной школой: кампании научили его укреплениям, дорогам, мостам и акведукам, и он поднялся до командира янычар.",
       "Примерно в пятьдесят он был назначен на пост и сохранял его почти пятьдесят лет, до своей смерти в 1588 году. Венчающая работа пришла поздно: мечеть Селимие в Эдирне (1568–1575), которую сам Синан считал своим шедевром, — и века с тех пор не противоречили."
      ],
    },
  },
  {
    id: 'mosques-of-istanbul',
    img: '/img/di-mosques.webp',
    img2: '/img/gal-hs-mosaic1.webp',
    // One photo per mosque, at its own section (Ergin, 2026-12-01).
    // Paragraph indices are identical in all four locales: Hagia
    // Sophia starts at 1, Rüstem Pasha at 4, the New Mosque at 7 and
    // Ortaköy at 10. All four photos are Wikimedia Commons (CC/FAL).
    sectionImgs: {
      1: {
        src: '/img/di-mosque-hagia-sophia.webp',
        credit: {
          author: 'Arild Vågen',
          licence: 'CC BY-SA 3.0',
          licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
          sourceUrl:
            'https://commons.wikimedia.org/wiki/File:Hagia_Sophia_February_2013_02.jpg',
        },
        alt: {
          en: 'Hagia Sophia at dusk, Istanbul',
          de: 'Die Hagia Sophia in der Abenddämmerung, Istanbul',
          zh: '黄昏时分的圣索菲亚大教堂，伊斯坦布尔',
          tr: 'Akşam alacakaranlığında Ayasofya, İstanbul',
          ru: "Айя-София в сумерках, Стамбул",
        },
      },
      4: {
        src: '/img/di-mosque-rustem-pasha.webp',
        credit: {
          author: 'Alvesgaspar',
          licence: 'CC BY-SA 4.0',
          licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          sourceUrl:
            'https://commons.wikimedia.org/wiki/File:Rustem_pacha_mosque_Istanbul_July_2022-1.jpg',
        },
        alt: {
          en: 'Inside Rüstem Pasha Mosque — İznik tiles beneath the dome',
          de: 'Im Inneren der Rüstem-Pascha-Moschee — İznik-Fliesen unter der Kuppel',
          zh: '吕斯泰姆帕夏清真寺内部——穹顶之下的伊兹尼克瓷砖',
          tr: "Rüstem Paşa Camii'nin içi — kubbenin altında İznik çinileri",
          ru: "Внутри мечети Рустема Паши — изникская плитка под куполом",
        },
      },
      7: {
        src: '/img/di-mosque-new-mosque.webp',
        credit: {
          author: 'Till Niermann',
          licence: 'CC BY 3.0',
          licenceUrl: 'https://creativecommons.org/licenses/by/3.0/',
          sourceUrl:
            'https://commons.wikimedia.org/wiki/File:New_Mosque,_Istanbul,_from_Bosphorus.jpg',
        },
        alt: {
          en: 'The New Mosque (Yeni Cami) on the Eminönü waterfront',
          de: 'Die Neue Moschee (Yeni Cami) an der Uferpromenade von Eminönü',
          zh: '埃米诺努水岸边的新清真寺（耶尼清真寺）',
          tr: "Eminönü kıyısında Yeni Cami",
          ru: "Новая мечеть (Йени Джами) на набережной Эминёню",
        },
      },
      10: {
        src: '/img/di-mosque-ortakoy.webp',
        credit: {
          author: 'A.Savin',
          licence: 'Free Art License',
          licenceUrl: 'http://artlibre.org/licence/lal/en/',
          sourceUrl:
            'https://commons.wikimedia.org/wiki/File:Istanbul_asv2020-02_img61_Ortak%C3%B6y_Mosque.jpg',
        },
        alt: {
          en: 'Ortaköy Mosque on the Bosphorus, with the bridge behind',
          de: 'Die Ortaköy-Moschee am Bosporus, dahinter die Brücke',
          zh: '博斯普鲁斯岸边的奥塔科伊清真寺，身后是大桥',
          tr: "Boğaz kıyısında Ortaköy Camii, arkasında köprü",
          ru: "Мечеть Ортакёй на Босфоре, с мостом позади",
        },
      },
    },
    title: {
      en: 'The great mosques of Istanbul',
      de: 'Die großen Moscheen von Istanbul',
      zh: '伊斯坦布尔的伟大清真寺',
      tr: "İstanbul'un büyük camileri",
      ru: "Великие мечети Стамбула",
    },
    teaser: {
      en: 'Hagia Sophia, Rüstem Pasha, the New Mosque and Ortaköy — four masterpieces, four centuries of faith in stone.',
      de: 'Hagia Sophia, Rüstem Pasha, die Neue Moschee und Ortaköy — vier Meisterwerke, vier Jahrhunderte Glaube in Stein.',
      zh: '圣索菲亚、吕斯泰姆帕夏、新清真寺与奥塔科伊——四座杰作，四个世纪的石头信仰。',
      tr: 'Ayasofya, Rüstem Paşa, Yeni Cami ve Ortaköy — dört şaheser, taşta dört yüzyıllık inanç.',
      ru: "Айя-София, Рустем Паша, Новая мечеть и Ортакёй — четыре шедевра, четыре века веры в камне.",
    },
    seoTitle: {
      en: "Istanbul's Great Mosques: Hagia Sophia to Ortaköy | Discover Istanbul",
      de: 'Die großen Moscheen Istanbuls: Von der Hagia Sophia bis Ortaköy | Istanbul entdecken',
      zh: '伊斯坦布尔的伟大清真寺：从圣索菲亚到奥塔科伊 | 探索伊斯坦布尔',
      tr: "İstanbul'un Büyük Camileri: Ayasofya'dan Ortaköy'e | İstanbul'u Keşfedin",
      ru: "Великие мечети Стамбула: от Айя-Софии до Ортакёй | Открыть Стамбул",
    },
    seoDesc: {
      en: 'Four great mosques of Istanbul in one guide: Hagia Sophia, the tile-covered Rüstem Pasha, the New Mosque of two queen mothers, and Ortaköy on the Bosphorus — plus how to visit them.',
      de: 'Vier große Moscheen Istanbuls in einem Führer: Hagia Sophia, die fliesenbedeckte Rüstem-Pascha-Moschee, die Neue Moschee zweier Sultaninnen und Ortaköy am Bosporus — samt Besuchstipps.',
      zh: '一篇文章看懂伊斯坦布尔四座伟大清真寺：圣索菲亚、满墙瓷砖的吕斯泰姆帕夏清真寺、两位皇太后的新清真寺，以及博斯普鲁斯岸边的奥塔科伊清真寺——附参观须知。',
      tr: "İstanbul'un dört büyük camisi tek yazıda: Ayasofya, çinileriyle ünlü Rüstem Paşa, iki valide sultanın Yeni Camisi ve Boğaz kıyısındaki Ortaköy — ziyaret adabıyla birlikte.",
      ru: "Четыре великие мечети Стамбула в одном гиде: Айя-София, покрытая плиткой мечеть Рустема Паши, Новая мечеть двух королев-матерей и Ортакёй на Босфоре — плюс то, как их посетить.",
    },
    body: {
      en: [
        "Istanbul counts more than 3,000 mosques, and its grandest were never just prayer halls. A sultan's mosque anchored a whole külliye — a complex with a school, a hospital, a soup kitchen and a market around it, charity built in stone. Two of the greatest, the Blue Mosque and the Süleymaniye, have their own entries among the places above; this article walks through four more that complete the picture.",
        "Hagia Sophia — the eldest of them all — began as a church. Emperor Justinian I ordered it in 532, and the Greek geometers Anthemius of Tralles and Isidore of Miletus raised it in under six years, setting a vast dome on pendentives for the first time at this scale. It stood on the first of the city's seven hills, at the peninsula's tip, ringed on three sides by water.",
        'In 1453 Mehmed the Conqueror made it his imperial mosque, and the centuries layered it: four minarets, a mihrab and minbar, ablution fountains, a library and a soup kitchen, while Sinan — called in under Murad III — braced domes and walls that earthquakes kept cracking. The tombs of five sultans rest in its grounds.',
        'It served as a museum from 1935 until 2020, when it returned to worship; today both of its lives are visible at once — Byzantine mosaics in the galleries, great calligraphic roundels in the nave. Give it time: no building in Istanbul carries more history per square metre.',
        "Rüstem Pasha Mosque hides in plain sight in Eminönü, a few steps from the Spice Bazaar, raised above a row of shops. Its patron was Rüstem Pasha, Süleyman the Magnificent's grand vizier and son-in-law, one of the richest and most capable statesmen of the empire.",
        "Sinan designed it, and it rose in 1561–1563, completed after the pasha's death with the sultan's blessing. From outside it is compact and almost modest — the surprise waits within.",
        'Inside, İznik tiles cover nearly every surface, among the finest ensembles of the craft anywhere: deep blues, turquoise and a famous raised red, in floral designs that climb the walls like a garden. Long closed for restoration, the mosque reopened to worshippers in 2021, its colours fresh again.',
        "The New Mosque (Yeni Cami) closes the Golden Horn at Eminönü, and its story begins with a woman. Safiye Sultan, wife of Murad III and mother of Mehmed III, commissioned it in 1597 — the first imperial mosque ordered by a valide sultan — and Davut Ağa, a pupil of Sinan, drew the plans.",
        "Politics stopped the work in 1603; the shell decayed, then burned in the Great Fire of 1660. A second queen mother, Turhan Hatice, took up the project that same year, finished the mosque by 1663 — and built the Spice Bazaar beside it to support its upkeep, making the bazaar part of the mosque's own külliye.",
        'Count its silhouette: 66 domes and semi-domes stacked like a pyramid, two minarets, and an interior on four great piers, tiled in blue, green and white İznik ware around a gilded mihrab. The royal tombs behind it hold Turhan, her son Mehmed IV and five later sultans.',
        "Ortaköy Mosque — formally the Büyük Mecidiye — belongs to another age entirely. It stands on the pier square of Ortaköy, right on the Bosphorus shore, where the neighbourhood comes to drink tea and watch the water.",
        "Sultan Abdülmecid I commissioned it in the 1850s, and the Balyan family — Garabet and his son Nikoğos, the Armenian architects of Dolmabahçe Palace — completed it around 1854–1856. Where Sinan's mosques are stone logic, this one is European taste in Ottoman dress: neo-baroque curves, carved stone relief and tall windows in two rows that pour light inside.",
        'A single dome and two slender minarets, no larger than a neighbourhood mosque — yet few sights in Istanbul are photographed more: white stone against blue water, with the first Bosphorus bridge rising behind it. Come at sunset, when the façade turns gold.',
        'Visiting any of them asks a little care. Entry is free, and all are open to visitors outside the five daily prayers — Friday noon is the busiest hour to avoid. Dress modestly, cover shoulders and knees, and women are asked to cover their hair; scarves are often available at the door. Shoes come off at the entrance, voices stay low, and photographs should never capture people at prayer. A small donation at the door is gladly received.',
      ],
      de: [
        'Istanbul zählt mehr als 3.000 Moscheen, und seine größten waren nie bloße Gebetshäuser. Die Moschee eines Sultans verankerte eine ganze Külliye — einen Komplex mit Schule, Spital, Armenküche und Markt, Wohltätigkeit in Stein gebaut. Zwei der größten, die Blaue Moschee und die Süleymaniye, haben oben bei den Orten ihre eigenen Einträge; dieser Artikel führt durch vier weitere, die das Bild vervollständigen.',
        'Die Hagia Sophia — die älteste von allen — begann als Kirche. Kaiser Justinian I. gab sie 532 in Auftrag, und die griechischen Geometer Anthemios von Tralleis und Isidor von Milet errichteten sie in weniger als sechs Jahren und setzten erstmals in dieser Größe eine gewaltige Kuppel auf Pendentifs. Sie stand auf dem ersten der sieben Hügel der Stadt, an der Spitze der Halbinsel, auf drei Seiten von Wasser umgeben.',
        '1453 machte Mehmed der Eroberer sie zu seiner kaiserlichen Moschee, und die Jahrhunderte legten ihre Schichten darüber: vier Minarette, Mihrab und Minbar, Waschbrunnen, eine Bibliothek und eine Armenküche, während Sinan — unter Murad III. gerufen — Kuppeln und Mauern verstärkte, die Erdbeben immer wieder rissen. In ihrem Gelände ruhen die Gräber von fünf Sultanen.',
        'Von 1935 bis 2020 diente sie als Museum, dann kehrte sie zum Gotteshaus zurück; heute sind beide Leben zugleich sichtbar — byzantinische Mosaiken in den Galerien, große Kalligrafie-Rundschilde im Hauptraum. Nehmen Sie sich Zeit: Kein Bauwerk Istanbuls trägt mehr Geschichte pro Quadratmeter.',
        'Die Rüstem-Pascha-Moschee versteckt sich in Eminönü vor aller Augen, wenige Schritte vom Gewürzbasar, über einer Reihe von Läden erhöht. Ihr Stifter war Rüstem Pascha, Großwesir und Schwiegersohn Süleymans des Prächtigen, einer der reichsten und fähigsten Staatsmänner des Reiches.',
        'Sinan entwarf sie, und sie entstand 1561–1563, vollendet nach dem Tod des Paschas mit dem Segen des Sultans. Von außen ist sie kompakt und fast bescheiden — die Überraschung wartet im Inneren.',
        'Innen bedecken İznik-Fliesen fast jede Fläche, eines der feinsten Ensembles dieser Kunst überhaupt: tiefe Blaus, Türkis und ein berühmtes erhabenes Rot, in floralen Mustern, die wie ein Garten die Wände hinaufwachsen. Lange für eine Restaurierung geschlossen, öffnete die Moschee 2021 wieder für Gläubige, ihre Farben frisch wie neu.',
        'Die Neue Moschee (Yeni Cami) schließt das Goldene Horn bei Eminönü ab, und ihre Geschichte beginnt mit einer Frau. Safiye Sultan, Gattin Murads III. und Mutter Mehmeds III., gab sie 1597 in Auftrag — die erste kaiserliche Moschee, die eine Valide Sultan stiftete — und Davut Ağa, ein Schüler Sinans, zeichnete die Pläne.',
        'Die Politik stoppte die Arbeiten 1603; die Hülle verfiel und verbrannte im Großen Brand von 1660. Eine zweite Königinmutter, Turhan Hatice, griff das Projekt noch im selben Jahr auf, vollendete die Moschee bis 1663 — und baute daneben den Gewürzbasar, dessen Einnahmen ihren Unterhalt zahlen sollten; so wurde der Basar Teil ihrer eigenen Külliye.',
        'Zählen Sie ihre Silhouette: 66 Kuppeln und Halbkuppeln, pyramidenförmig gestapelt, zwei Minarette und ein Innenraum auf vier großen Pfeilern, gefliest in blauem, grünem und weißem İznik um einen vergoldeten Mihrab. In den Königsgräbern dahinter ruhen Turhan, ihr Sohn Mehmed IV. und fünf spätere Sultane.',
        'Die Ortaköy-Moschee — offiziell Büyük Mecidiye — gehört ganz einer anderen Epoche an. Sie steht auf dem Uferplatz von Ortaköy, direkt am Bosporusufer, wo das Viertel Tee trinkt und aufs Wasser schaut.',
        'Sultan Abdülmecid I. gab sie in den 1850er Jahren in Auftrag, und die Familie Balyan — Garabet und sein Sohn Nikoğos, die armenischen Architekten des Dolmabahçe-Palasts — vollendete sie um 1854–1856. Wo Sinans Moscheen steinerne Logik sind, ist diese europäischer Geschmack in osmanischem Gewand: neobarocke Schwünge, geschnitzte Steinreliefs und hohe Fenster in zwei Reihen, die Licht ins Innere fluten.',
        'Eine einzige Kuppel und zwei schlanke Minarette, nicht größer als eine Viertelsmoschee — und doch werden wenige Anblicke Istanbuls öfter fotografiert: weißer Stein vor blauem Wasser, dahinter die erste Bosporusbrücke. Kommen Sie zum Sonnenuntergang, wenn die Fassade golden wird.',
        'Wer sie besucht, braucht ein wenig Rücksicht. Der Eintritt ist frei, und alle sind außerhalb der fünf täglichen Gebete für Besucher geöffnet — der Freitagmittag ist die Stunde, die man meiden sollte. Kleiden Sie sich bescheiden, bedecken Sie Schultern und Knie; Frauen werden gebeten, ihr Haar zu bedecken, Tücher liegen oft am Eingang bereit. Schuhe bleiben draußen, Stimmen leise, und Fotos sollten niemals Betende abbilden. Eine kleine Spende am Eingang ist willkommen.',
      ],
      zh: [
        '伊斯坦布尔有 3000 多座清真寺，而其中最宏伟的从来不只是礼拜场所。苏丹的清真寺是一座库里耶建筑群的核心——学校、医院、施粥所与市场环绕四周，是用石头建成的慈善。这其中最伟大的两座——蓝色清真寺与苏莱曼尼耶清真寺——在上方的景点栏目中有各自的条目；这篇文章带您走完另外四座，补全整幅图景。',
        '圣索菲亚——它们中最年长的一位——最初是一座教堂。532 年，查士丁尼一世下令建造，希腊几何学家特拉勒斯的安提米乌斯与米利都的伊西多尔在不到六年内将它建成，首次以如此规模把巨大的穹顶架在帆拱之上。它矗立在城市七座山丘的第一座上，位于半岛尖端，三面环水。',
        '1453 年，征服者穆罕默德把它改为自己的皇家清真寺，此后几个世纪层层叠加：四座宣礼塔、米哈拉布与宣礼台、净洗喷泉、图书馆与施粥所；而锡南——在穆拉德三世时期受召——加固了屡被地震震裂的穹顶与墙体。五位苏丹的陵墓安息在它的庭院范围内。',
        '1935 年至 2020 年，它作为博物馆开放，之后重新成为礼拜场所；今天，它的两种生命同时可见——楼廊里的拜占庭马赛克，正厅中巨大的书法圆牌。在这里多停留一会儿：伊斯坦布尔没有哪座建筑，每平方米承载的历史比它更多。',
        '吕斯泰姆帕夏清真寺就藏在埃米诺努的眼皮底下，离香料巴扎只有几步，建在一排商铺之上。它的捐建者是吕斯泰姆帕夏——苏莱曼大帝的大维齐尔与女婿，帝国最富有、最能干的政治家之一。',
        '锡南为它做了设计，清真寺于 1561–1563 年建成，在帕夏去世后经苏丹批准续建完成。从外面看，它紧凑而近乎朴素——惊喜在里面等着。',
        '内部，伊兹尼克瓷砖覆盖了几乎每一面墙，是这门工艺最精美的组合之一：深蓝、青绿与著名的凸起红，花卉纹样如花园般爬满墙壁。它曾长期关闭修复，2021 年重新向礼拜者开放，色彩焕然一新。',
        '新清真寺（Yeni Cami）坐落在埃米诺努、金角湾的尽头，它的故事始于一位女性。穆拉德三世之妻、穆罕默德三世之母萨菲耶苏丹后于 1597 年下令建造——这是第一座由皇太后下令兴建的皇家清真寺——锡南的弟子达武德阿迦绘制了图纸。',
        '1603 年，政治纷争使工程停顿；建筑外壳日渐破败，又在 1660 年的大火中焚毁。第二位皇太后图尔汗·哈提婕在同年接手这一工程，于 1663 年建成清真寺——并在旁边建起香料巴扎，用它的收入维持清真寺的开支，使巴扎成为清真寺库里耶的一部分。',
        '数一数它的轮廓：66 座穹顶与半穹顶如金字塔般层叠，两座宣礼塔，内部由四根巨柱支撑，蓝色、绿色与白色的伊兹尼克瓷砖环绕着镀金的米哈拉布。它后面的皇家陵墓群安葬着图尔汗、她的儿子穆罕默德四世以及后来的五位苏丹。',
        '奥塔科伊清真寺——正式名称为大迈吉迪耶清真寺——完全属于另一个时代。它立在奥塔科伊的码头广场上，就在博斯普鲁斯岸边，是街区居民喝茶看水的地方。',
        '1850 年代，苏丹阿卜杜勒迈吉德一世下令建造，巴尔扬家族——多尔玛巴赫切宫的亚美尼亚建筑师加拉贝特与儿子尼科戈斯——在 1854–1856 年前后将它建成。如果说锡南的清真寺是石头的逻辑，这一座则是穿着奥斯曼外衣的欧洲趣味：新巴洛克的曲线、雕刻的石浮雕，以及两排高窗把光线倾泻进内部。',
        '一座穹顶、两座纤细的宣礼塔，规模不过是一座街区清真寺——然而伊斯坦布尔很少有景象比它被拍得更多：白石映着蓝水，身后升起第一座博斯普鲁斯大桥。日落时来吧，那时它的立面会变成金色。',
        '参观任何一座清真寺，都需要一点体贴。入场免费，每日五次礼拜之外都对游客开放——周五中午是最该避开的时段。请穿着端庄，遮住肩膀与膝盖；女士请包头巾，门口通常备有头巾。进门脱鞋，保持低声，拍照时切勿拍到正在礼拜的人。门口的小额捐赠会受到欢迎。',
      ],
      tr: [
        "İstanbul 3.000'den fazla camiye ev sahipliği yapar ve en görkemlileri hiçbir zaman yalnızca ibadethaneler olmadı. Bir sultanın camisi, bütün bir külliyeyi demirlerdi — çevresinde okulu, hastanesi, imareti ve çarşısıyla, taşa işlenmiş bir hayır eseri. En büyüklerinden ikisi, Sultanahmet ve Süleymaniye, yukarıdaki yerler arasında kendi maddelerine sahip; bu yazı, tabloyu tamamlayan dört tanesini daha dolaşıyor.",
        "Ayasofya — hepsinin en yaşlısı — hayata bir kilise olarak başladı. I. Justinianus 532'de emrini verdi; Yunan geometriciler Trallesli Anthemius ile Miletli Isidore, dev kubbeyi ilk kez bu ölçekte pandantifler üzerine oturtarak onu altı yıldan kısa sürede yükseltti. Şehrin yedi tepesinin ilkinde, yarımadanın ucunda, üç yanı suyla çevrili duruyordu.",
        "1453'te Fatih Sultan Mehmed onu imparatorluk camisine çevirdi ve yüzyıllar katmanlarını ekledi: dört minare, mihrap ve minber, şadırvanlar, bir kütüphane ve bir imaret; depremlerin sürekli çatlattığı kubbe ve duvarları ise III. Murad döneminde çağrılan Sinan güçlendirdi. Beş sultanın türbesi, arazisi içinde yatıyor.",
        "1935'ten 2020'ye kadar müze olarak hizmet verdi, sonra ibadete döndü; bugün iki hayatı da aynı anda görünür — galerilerde Bizans mozaikleri, ana mekânda dev hat levhaları. Ona zaman ayırın: İstanbul'da metrekare başına daha fazla tarih taşıyan yapı yoktur.",
        "Rüstem Paşa Camii, Eminönü'nde, Mısır Çarşısı'na birkaç adım mesafede, bir dükkân sırasının üzerinde yükselerek göz önünde saklanır. Banisi, Kanuni Sultan Süleyman'ın sadrazamı ve damadı olan Rüstem Paşa'ydı — imparatorluğun en zengin ve en yetenekli devlet adamlarından biri.",
        "Onu Sinan tasarladı; 1561–1563'te yükseldi ve Paşa'nın ölümünden sonra sultanın onayıyla tamamlandı. Dışarıdan kompakt ve neredeyse sadedir — sürpriz içeride bekler.",
        "İçeride İznik çinileri neredeyse her yüzeyi kaplar; bu zanaatın en seçkin topluluklarından biri: derin maviler, turkuaz ve ünlü kabarık kırmızı, duvarları bir bahçe gibi saran çiçek desenleriyle. Uzun süre restorasyonda kapalı kalan cami, 2021'de ibadete yeniden açıldı; renkleri taptaze.",
        "Yeni Cami, Eminönü'nde Haliç'i kapatır ve hikâyesi bir kadınla başlar. III. Murad'ın eşi ve III. Mehmed'in annesi Safiye Sultan, 1597'de emrini verdi — bir valide sultanın yaptırdığı ilk imparatorluk camisi — ve planları Sinan'ın öğrencisi Davut Ağa çizdi.",
        "Siyaset, işi 1603'te durdurdu; kabuk çürüdü, ardından 1660'taki Büyük Yangın'da yandı. İkinci bir valide sultan, Turhan Hatice, projeyi aynı yıl devraldı, camiyi 1663'te bitirdi — ve giderlerini karşılaması için yanına Mısır Çarşısı'nı yaptırdı; böylece çarşı, caminin kendi külliyesinin parçası oldu.",
        "Silüetini sayın: piramit gibi dizilmiş 66 kubbe ve yarım kubbe, iki minare ve dört büyük ayak üzerinde, yaldızlı mihrabın çevresinde mavi, yeşil ve beyaz İznik çinileriyle kaplı bir iç mekân. Ardındaki hanedan türbelerinde Turhan, oğlu IV. Mehmed ve sonraki beş sultan yatar.",
        "Ortaköy Camii — resmî adıyla Büyük Mecidiye — bambaşka bir çağa aittir. Ortaköy'ün iskele meydanında, tam Boğaz kıyısında durur; mahallenin çay içip suyu seyrettiği yerdedir.",
        "Sultan Abdülmecid 1850'lerde emrini verdi; Dolmabahçe Sarayı'nın Ermeni mimarları Balyan ailesi — Garabet ve oğlu Nikoğos — onu 1854–1856 dolaylarında tamamladı. Sinan'ın camileri taşın mantığıysa, bu, Osmanlı giysili Avrupa zevkidir: neo-barok kıvrımlar, oyma taş kabartmalar ve içeri ışık döken iki sıra yüksek pencere.",
        "Tek kubbe ve iki ince minare; bir mahalle camisinden büyük değil — ama İstanbul'da daha çok fotoğraflanan manzara azdır: mavi suyun önünde beyaz taş, arkasında yükselen ilk Boğaz köprüsü. Gün batımında gelin; cephesi altına döner.",
        "Herhangi birini ziyaret etmek biraz özen ister. Giriş ücretsizdir ve hepsi, günde beş vakit namazın dışında ziyaretçilere açıktır — kaçınılacak en yoğun saat cuma öğlesidir. Ölçülü giyinin, omuz ve dizleri örtün; kadınlardan saçlarını örtmeleri istenir, kapıda çoğu zaman eşarp bulunur. Ayakkabılar girişte çıkarılır, sesler alçak tutulur ve fotoğraflar, ibadet edenleri asla çekmemelidir. Kapıda küçük bir bağış memnuniyetle karşılanır.",
      ],
      ru: [
       "В Стамбуле насчитывается более 3 000 мечетей, и его величайшие никогда не были просто молитвенными залами. Мечеть султана закрепляла целую кюллие — комплекс со школой, больницей, бесплатной столовой и рынком вокруг неё, благотворительность, построенную в камне. Две из величайших, Голубая мечеть и Сулеймание, имеют собственные записи среди мест выше; эта статья проходит по ещё четырём, которые завершают картину.",
       "Айя-София — старейшая из них всех — началась как церковь. Император Юстиниан I приказал построить её в 532 году, и греческие геометры Антемий из Траллеса и Исидор из Милета подняли её менее чем за шесть лет, впервые в таком масштабе установив огромный купол на парусах. Она стояла на первом из семи холмов города, на оконечности полуострова, окружённая водой с трёх сторон.",
       "В 1453 году Мехмед Завоеватель сделал её своей султанской мечетью, и века наслаивали её: четыре минарета, михраб и минбар, фонтаны для омовения, библиотека и бесплатная столовая, в то время как Синан — призванный при Мураде III — укреплял купола и стены, которые землетрясения продолжали трескать. Гробницы пяти султанов покоятся на её территории.",
       "Она служила музеем с 1935 по 2020 год, когда вернулась к богослужению; сегодня обе её жизни видны одновременно — византийские мозаики в галереях, великие каллиграфические медальоны в нефе. Дайте ей время: ни одно здание в Стамбуле не несёт больше истории на квадратный метр.",
       "Мечеть Рустема Паши прячется на виду в Эминёню, в нескольких шагах от Египетского базара, поднятая над рядом магазинов. Её покровителем был Рустем Паша, великий визирь и зять Сулеймана Великолепного, один из самых богатых и способных государственных деятелей империи.",
       "Синан спроектировал её, и она поднялась в 1561–1563 годах, завершённая после смерти паши с благословения султана. Снаружи она компактна и почти скромна — сюрприз ждёт внутри.",
       "Внутри изникская плитка покрывает почти каждую поверхность, среди лучших ансамблей ремесла где бы то ни было: глубокая синь, бирюза и знаменитый приподнятый красный, в цветочных узорах, которые поднимаются по стенам, как сад. Долго закрытая на реставрацию, мечеть вновь открылась для верующих в 2021 году, её цвета снова свежи.",
       "Новая мечеть (Йени Джами) закрывает Золотой Рог в Эминёню, и её история начинается с женщины. Сафие Султан, жена Мурада III и мать Мехмеда III, заказала её в 1597 году — первую султанскую мечеть, заказанную валиде-султан, — и Давут Ага, ученик Синана, нарисовал планы.",
       "Политика остановила работу в 1603 году; оболочка разрушалась, затем сгорела в Великом пожаре 1660 года. Вторая королева-мать, Турхан Хатидже, взялась за проект в том же году, завершила мечеть к 1663 году — и построила рядом Египетский базар, чтобы поддерживать её содержание, сделав базар частью собственной кюллие мечети.",
       "Сосчитайте её силуэт: 66 куполов и полукуполов, сложенных как пирамида, два минарета и интерьер на четырёх великих столпах, выложенный синей, зелёной и белой изникской плиткой вокруг позолоченного михраба. В королевских гробницах позади неё покоятся Турхан, её сын Мехмед IV и пять более поздних султанов.",
       "Мечеть Ортакёй — формально Бююк Меджидие — принадлежит совершенно другой эпохе. Она стоит на площади пирса Ортакёй, прямо на берегу Босфора, куда окрестности приходят пить чай и смотреть на воду.",
       "Султан Абдулмеджид I заказал её в 1850-х годах, и семья Бальян — Гарабет и его сын Никогос, армянские архитекторы дворца Долмабахче, — завершила её около 1854–1856 годов. Где мечети Синана — каменная логика, эта — европейский вкус в османском одеянии: необарочные изгибы, резной каменный рельеф и высокие окна в два ряда, которые заливают внутрь свет.",
       "Один купол и два стройных минарета, не больше соседской мечети, — и всё же мало видов в Стамбуле фотографируют больше: белый камень на фоне синей воды, с первым мостом через Босфор, поднимающимся позади. Приходите на закате, когда фасад становится золотым.",
       "Посещение любой из них требует немного заботы. Вход бесплатный, и все открыты для посетителей вне пяти ежедневных молитв — полуденная пятница — самый загруженный час, которого следует избегать. Одевайтесь скромно, закрывайте плечи и колени, а женщин просят покрывать волосы; платки часто доступны у двери. Обувь снимается у входа, голоса остаются тихими, а фотографии никогда не должны захватывать людей на молитве. Небольшое пожертвование у двери принимается с благодарностью."
      ],
    },
  },
];
