import type { Locale } from './tours';
import { UNESCO_COFFEE_ICH_URL, UNESCO_HISTORIC_AREAS_URL } from './links';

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
    sub: 'Eight corners of the Old City and the Golden Horn. Get to know them before you build your tour.',
    pageLink: 'More about Istanbul',
    cardCta: 'Discover',
  },
  de: {
    title: 'Istanbul entdecken',
    sub: 'Acht Orte in der Altstadt und am Goldenen Horn. Lernen Sie sie kennen, bevor Sie Ihre Tour zusammenstellen.',
    pageLink: 'Mehr über Istanbul',
    cardCta: 'Entdecken',
  },
  zh: {
    title: '探索伊斯坦布尔',
    sub: '老城和金角湾一共有八处景点。规划行程前，先认识一下它们。',
    pageLink: '了解更多伊斯坦布尔',
    cardCta: '探索',
  },
  tr: {
    title: "İstanbul'u Keşfedin",
    sub: "Eski Şehir ve Haliç'in sekiz köşesi: turunuzu kurmadan önce onları tanıyın.",
    pageLink: 'İstanbul hakkında daha fazlası',
    cardCta: 'Keşfet',
  },
  ru: {
   "cardCta": "Открыть",
   "pageLink": "Подробнее о Стамбуле",
   "sub": "Восемь уголков Старого города и Золотого Рога. Познакомьтесь с ними, прежде чем собирать свой тур.",
   "title": "Открыть Стамбул"
  },
  "fr": {
   "cardCta": "Découvrir",
   "pageLink": "En savoir plus sur Istanbul",
   "sub": "Huit coins de la vieille ville et de la Corne d'Or. Apprenez à les connaître avant de construire votre visite.",
   "title": "Découvrir Istanbul"
  }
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
  // Wave 7 (theme 7, internal linking): leads for the contextual
  // tour links in the place/article foot. seeOnTour introduces the
  // tours that visit a place; seeTour introduces the tour that
  // matches a culture article. The anchor itself is always the tour
  // name from data/tours.ts, so the same destination keeps the same
  // anchor text site-wide.
  seeOnTour: string;
  seeTour: string;
  // Wave 8 (theme 8, digital PR): the source line on place pages.
  // sourceLabel introduces it ("Source:"), sourceLinkText is the
  // anchor to the UNESCO listing. Only the places UNESCO names
  // explicitly get the line (see PLACE_UNESCO_IDS below).
  sourceLabel: string;
  sourceLinkText: string;
  // Wave 9 (theme 9, AI search visibility): the label for the visible
  // "Last updated" line in the article/place foot ("Last updated").
  updatedLabel: string;
}

// Wave 8 (theme 8, digital PR): the four places UNESCO's "Historic
// Areas of Istanbul" listing (whc.unesco.org/en/list/356, verified
// live 2026-12-08) names explicitly: Hagia Sophia, Topkapi Palace,
// the Blue Mosque and the Hippodrome (both on the Sultanahmet page),
// and the Süleymaniye Mosque complex. The other four places get no
// line rather than a forced one: the listing mentions "monumental
// cisterns" as a building type but never names the Basilica Cistern,
// names the Archaeological Park area but not the museum, and never
// mentions the Grand Bazaar or the Galata Tower.
export const PLACE_UNESCO_IDS = [
  'hagia-sophia',
  'topkapi',
  'sultanahmet',
  'suleymaniye',
];

export const DISCOVER_PAGE: Record<Locale, DiscoverPageCopy> = {
  en: {
    home: 'Home',
    intro:
      'Before you walk it, get to know it: the city, its strait and its great sights, in a few unhurried minutes.',
    factsTitle: 'Istanbul at a glance',
    facts: [
      { value: '≈ 31 km', label: 'The Bosphorus, from the Black Sea to the Sea of Marmara' },
      { value: '≈ 16 million', label: "people call Istanbul home: Türkiye's largest city" },
      { value: '2', label: 'continents in one city: Europe and Asia' },
      { value: '3', label: 'empires made it their capital: Roman, Byzantine and Ottoman' },
      { value: '1453', label: 'The Conquest of Istanbul' },
      { value: '537 AD', label: 'Hagia Sophia was completed' },
    ],
    historyTitle: 'From Byzantium to Istanbul',
    history: [
      'The city began as Byzantium, a Greek settlement of the 7th century BCE. In 330 CE the Roman emperor Constantine made it his capital, first calling it New Rome, then Constantinople, after himself. For almost 1,600 years it remained an imperial capital: Roman and Byzantine first, then Ottoman, after the conquest of 1453.',
      "In 1923 Ankara became the capital of the new Republic of Türkiye, and in 1930 the city's name was officially changed to Istanbul. Two numbers give its scale: it spreads over some 5,343 km² between two seas, the Black Sea to the north, the Sea of Marmara to the south, and it is the largest city in Europe.",
    ],
    placesTitle: 'Eight places to begin',
    placesSub:
      'From the Old City to the Golden Horn: eight sights that together tell the whole story.',
    cultureTitle: 'Turkish culture, in small bites',
    cultureSub:
      'Short reads on the tastes and crafts you will meet in the bazaars: from baklava to ayran.',
    backToIndex: 'Back to Discover Istanbul',
    ctaLine: 'Seen enough to start dreaming? Put these places into a day of your own.',
    ctaLink: 'Plan your day',
    seeOnTour: 'See this place on a tour:',
    seeTour: 'Experience it with a guide:',
    sourceLabel: 'Source:',
    sourceLinkText: 'UNESCO World Heritage: Historic Areas of Istanbul',
    updatedLabel: 'Last updated',
  },
  de: {
    home: 'Startseite',
    intro:
      'Lernen Sie die Stadt kennen, bevor Sie durch sie laufen: ihre Meerenge und ihre großen Sehenswürdigkeiten, in wenigen ruhigen Minuten.',
    factsTitle: 'Istanbul auf einen Blick',
    facts: [
      { value: '≈ 31 km', label: 'Der Bosporus, vom Schwarzen Meer bis zum Marmarameer' },
      { value: '≈ 16 Mio.', label: 'Menschen leben in Istanbul, der größten Stadt der Türkei' },
      { value: '2', label: 'Kontinente in einer Stadt: Europa und Asien' },
      { value: '3', label: 'Reiche machten sie zu ihrer Hauptstadt: Rom, Byzanz und die Osmanen' },
      { value: '1453', label: 'Die Eroberung von Istanbul' },
      { value: '537 n. Chr.', label: 'wurde die Hagia Sophia vollendet' },
    ],
    historyTitle: 'Von Byzanz nach Istanbul',
    history: [
      'Die Stadt begann als Byzanz, eine griechische Siedlung aus dem 7. Jahrhundert v. Chr. Im Jahr 330 machte der römische Kaiser Konstantin sie zu seiner Hauptstadt, erst nannte er sie Neues Rom, dann, nach sich selbst, Konstantinopel. Fast 1.600 Jahre blieb sie Kaiserstadt: zuerst römisch und byzantinisch, nach der Eroberung von 1453 dann osmanisch.',
      '1923 wurde Ankara Hauptstadt der neuen Republik Türkei, und 1930 bekam die Stadt offiziell den Namen Istanbul. Zwei Zahlen zeigen ihre Größe: Sie erstreckt sich über rund 5.343 km² zwischen zwei Meeren, dem Schwarzen Meer im Norden und dem Marmarameer im Süden, und ist die größte Stadt Europas.',
    ],
    placesTitle: 'Acht Orte für den Anfang',
    placesSub:
      'Von der Altstadt bis zum Goldenen Horn: acht Sehenswürdigkeiten, die zusammen die ganze Geschichte erzählen.',
    cultureTitle: 'Türkische Kultur in kleinen Häppchen',
    cultureSub:
      'Kurze Texte über die Aromen und Handwerke, die Ihnen in den Basaren begegnen, von Baklava bis Ayran.',
    backToIndex: 'Zurück zu Istanbul entdecken',
    ctaLine: 'Genug gesehen? Stellen Sie sich aus diesen Orten Ihren eigenen Tag zusammen.',
    ctaLink: 'Ihren Tag planen',
    seeOnTour: 'Diesen Ort auf einer Tour erleben:',
    seeTour: 'Mit einem Guide erleben:',
    sourceLabel: 'Quelle:',
    sourceLinkText: 'UNESCO-Welterbe: Historische Bereiche von Istanbul',
    updatedLabel: 'Zuletzt aktualisiert',
  },
  zh: {
    home: '首页',
    intro: '出发前，先花几分钟认识一下这座城市，它的海峡和主要景点。',
    factsTitle: '伊斯坦布尔速览',
    facts: [
      { value: '约 31 公里', label: '博斯普鲁斯海峡，北起黑海，南至马尔马拉海' },
      { value: '约 1600 万', label: '人住在这里，是土耳其最大的城市' },
      { value: '2', label: '大洲同城：欧洲与亚洲' },
      { value: '3', label: '个帝国先后定都于此：罗马、拜占庭和奥斯曼' },
      { value: '1453 年', label: '征服伊斯坦布尔' },
      { value: '公元 537 年', label: '圣索菲亚大教堂竣工之年' },
    ],
    historyTitle: '从拜占庭到伊斯坦布尔',
    history: [
      '这座城市最早叫拜占庭，是公元前 7 世纪的一处希腊定居点。公元 330 年，罗马皇帝君士坦丁定都于此，先叫新罗马，后来用自己的名字改叫君士坦丁堡。此后近 1,600 年，这里一直是帝国首都，先是罗马和拜占庭，1453 年被征服后属于奥斯曼。',
      '1923 年，安卡拉成为土耳其共和国的首都。1930 年，这座城市正式改名伊斯坦布尔。它的规模可以看两个数字：面积约 5,343 平方公里，夹在两片海之间，北边是黑海，南边是马尔马拉海，也是欧洲最大的城市。',
    ],
    placesTitle: '从这八处开始',
    placesSub: '从老城到金角湾，八处景点合起来，就是这座城市的完整故事。',
    cultureTitle: '小品土耳其文化',
    cultureSub: '几篇短文，介绍您在巴扎会遇到的味道和手艺，从果仁蜜饼到咸酸奶。',
    backToIndex: '返回探索伊斯坦布尔',
    ctaLine: '看得差不多了？把这些地方排进您自己的一天里。',
    ctaLink: '规划您的一天',
    seeOnTour: '跟着行程来看看这里：',
    seeTour: '跟着导游去体验：',
    sourceLabel: '来源：',
    sourceLinkText: '联合国教科文组织世界遗产：伊斯坦布尔历史区',
    updatedLabel: '最后更新',
  },
  tr: {
    home: 'Ana Sayfa',
    intro:
      "Yürümeden önce tanıyın: şehri, Boğaz'ını ve büyük eserlerini birkaç sakin dakikada.",
    factsTitle: 'Bir Bakışta İstanbul',
    facts: [
      { value: '≈ 31 km', label: "Boğaz, Karadeniz'den Marmara'ya" },
      { value: '≈ 16 milyon', label: "insan İstanbul'u evi sayıyor: Türkiye'nin en büyük şehri" },
      { value: '2', label: 'kıta tek şehirde: Avrupa ve Asya' },
      { value: '3', label: 'imparatorluğa başkentlik yaptı: Roma, Bizans ve Osmanlı' },
      { value: '1453', label: "İstanbul'un Fethi" },
      { value: 'MS 537', label: "Ayasofya'nın tamamlandığı yıl" },
    ],
    historyTitle: "Bizans'tan İstanbul'a",
    history: [
      "Şehir, MÖ 7. yüzyılda bir Yunan yerleşimi olan Bizans olarak başladı. MS 330'da Roma imparatoru Konstantin burayı başkenti yaptı, önce Yeni Roma dedi, sonra kendi adıyla Konstantinopolis. Neredeyse 1.600 yıl imparatorluk başkenti kaldı: önce Roma ve Bizans, 1453'teki fetihten sonra da Osmanlı.",
      "1923'te Ankara, yeni Türkiye Cumhuriyeti'nin başkenti oldu; 1930'da şehrin adı resmen İstanbul olarak değişti. İki rakam ölçeğini anlatır: kuzeyde Karadeniz, güneyde Marmara Denizi arasında yaklaşık 5.343 km²'ye yayılır ve Avrupa'nın en büyük şehridir.",
    ],
    placesTitle: 'Başlamak için sekiz yer',
    placesSub:
      "Eski Şehir'den Haliç'e: birlikte bütün hikâyeyi anlatan sekiz eser.",
    cultureTitle: 'Küçük lokmalarla Türk kültürü',
    cultureSub:
      'Çarşılarda karşılaşacağınız tatlar ve zanaatlar üzerine kısa yazılar: baklavadan ayrana.',
    backToIndex: "İstanbul'u Keşfedin sayfasına dön",
    ctaLine: 'Hayal etmeye yetecek kadar gördünüz mü? Bu yerleri kendi gününüze yerleştirin.',
    ctaLink: 'Gününüzü planlayın',
    seeOnTour: 'Bu yeri bir turla görün:',
    seeTour: 'Rehberle yaşayın:',
    sourceLabel: 'Kaynak:',
    sourceLinkText: "UNESCO Dünya Mirası: İstanbul'un Tarihi Alanları",
    updatedLabel: 'Son güncelleme',
  },
  ru: {
   "backToIndex": "Назад к «Открыть Стамбул»",
   "ctaLine": "Уже присмотрели места? Соберите из них собственный день в Стамбуле.",
   "ctaLink": "Спланировать ваш день",
   "seeOnTour": "Увидеть это место в туре:",
   "seeTour": "Посмотреть с гидом:",
   "sourceLabel": "Источник:",
   "sourceLinkText": "Всемирное наследие ЮНЕСКО: Исторические районы Стамбула",
   "updatedLabel": "Последнее обновление",
   "cultureSub": "Короткие заметки о вкусах и ремёслах, которые встретятся вам на базарах: от пахлавы до айрана.",
   "cultureTitle": "Турецкая культура: понемногу",
   "facts": [
    {
     "label": "Босфор: от Чёрного моря до Мраморного моря",
     "value": "≈ 31 км"
    },
    {
     "label": "человек живёт в Стамбуле, крупнейшем городе Турции",
     "value": "≈ 16 миллионов"
    },
    {
     "label": "континента в одном городе: Европа и Азия",
     "value": "2"
    },
    {
     "label": "империи сделали его своей столицей: Римская, Византийская, Османская",
     "value": "3"
    },
    {
     "label": "Завоевание Стамбула",
     "value": "1453"
    },
    {
     "label": "Айя-Софию достроили",
     "value": "537 г. н. э."
    }
   ],
   "factsTitle": "Стамбул вкратце",
   "history": [
    "Город начинался как Византий, греческое поселение VII века до н. э. В 330 году н. э. римский император Константин сделал его своей столицей и назвал сначала Новым Римом, а потом Константинополем, в честь себя. Почти 1 600 лет город оставался столицей империй: сначала римской и византийской, а после завоевания 1453 года османской.",
    "В 1923 году столицей новой Турецкой Республики стала Анкара, а в 1930 году город официально переименовали в Стамбул. О его масштабе говорят два числа: он раскинулся примерно на 5 343 км² между двумя морями, Чёрным на севере и Мраморным на юге, и это крупнейший город Европы."
   ],
   "historyTitle": "От Византия до Стамбула",
   "home": "Главная",
   "intro": "Прежде чем гулять по городу, познакомьтесь с ним: сам город, его пролив и его главные места, за несколько спокойных минут.",
   "placesSub": "От Старого города до Золотого Рога: восемь мест, которые вместе рассказывают всю историю.",
   "placesTitle": "Восемь мест для начала"
  },
  "fr": {
   "backToIndex": "Retour à Découvrir Istanbul",
   "ctaLine": "Vous en avez assez vu pour commencer à rêver ? Mettez ces lieux dans une journée à vous.",
   "ctaLink": "Planifiez votre journée",
   "seeOnTour": "Voir ce lieu en visite :",
   "seeTour": "Le vivre avec un guide :",
   "sourceLabel": "Source :",
   "sourceLinkText": "Patrimoine mondial de l'UNESCO : Zones historiques d'Istanbul",
   "updatedLabel": "Dernière mise à jour",
   "cultureSub": "De courtes lectures sur les goûts et les métiers que vous rencontrerez dans les bazars : du baklava à l'ayran.",
   "cultureTitle": "La culture turque, en petites bouchées",
   "facts": [
    {
     "label": "Le Bosphore, de la mer Noire à la mer de Marmara",
     "value": "≈ 31 km"
    },
    {
     "label": "de personnes habitent Istanbul : la plus grande ville de Turquie",
     "value": "≈ 16 millions"
    },
    {
     "label": "continents dans une seule ville : l'Europe et l'Asie",
     "value": "2"
    },
    {
     "label": "empires en ont fait leur capitale : romain, byzantin et ottoman",
     "value": "3"
    },
    {
     "label": "La conquête d'Istanbul",
     "value": "1453"
    },
    {
     "label": "Sainte-Sophie a été achevée",
     "value": "537 ap. J.-C."
    }
   ],
   "factsTitle": "Istanbul en un coup d'œil",
   "history": [
    "La ville a commencé comme Byzance, une colonie grecque du VIIe siècle av. J.-C. En 330, l'empereur romain Constantin en fit sa capitale, l'appelant d'abord Nouvelle Rome, puis Constantinople, d'après son propre nom. Pendant près de 1 600 ans, elle resta une capitale impériale : romaine et byzantine d'abord, puis ottomane, après la conquête de 1453.",
    "En 1923, Ankara devint la capitale de la nouvelle République de Turquie, et en 1930 le nom de la ville fut officiellement changé en Istanbul. Deux chiffres donnent son échelle : elle s'étend sur quelque 5 343 km² entre deux mers, la mer Noire au nord, la mer de Marmara au sud, et c'est la plus grande ville d'Europe."
   ],
   "historyTitle": "De Byzance à Istanbul",
   "home": "Accueil",
   "intro": "Avant de la parcourir à pied, apprenez à la connaître : la ville, son détroit et ses grands sites, en quelques minutes sans se presser.",
   "placesSub": "De la vieille ville à la Corne d'Or : huit sites qui, ensemble, racontent toute l'histoire.",
   "placesTitle": "Huit lieux pour commencer"
  }
};

export const DISCOVER_PLACES: DiscoverPlace[] = [
  {
    id: 'topkapi',
    img: '/img/tour-topkapi-private.webp',
    name: {
      en: 'Topkapı Palace',
      de: 'Topkapi-Palast',
      zh: '托普卡帕宫',
      tr: 'Topkapı Sarayı',
      ru: "Дворец Топкапы",
      "fr": "Palais de Topkapi"
    },
    text: {
      en: 'Home of the Ottoman sultans for nearly 400 years, shaded courtyards, a glittering treasury and the Harem, high above the Bosphorus.',
      de: 'Fast 400 Jahre lang Sitz der osmanischen Sultane: schattige Höfe, eine Schatzkammer voller Juwelen und der Harem, hoch über dem Bosporus.',
      zh: '奥斯曼苏丹住了近 400 年的地方：有树荫的庭院、珍宝馆和后宫，位置高，能俯瞰博斯普鲁斯海峡。',
      tr: "Osmanlı sultanlarının yaklaşık 400 yıl evi: gölgeli avlular, ünlü Hazinesi ve Harem, Boğaz'ın tam üzerinde.",
      ru: "Почти 400 лет здесь жили османские султаны: тенистые дворы, сверкающая Сокровищница и Гарем высоко над Босфором.",
      "fr": "Demeure des sultans ottomans pendant près de 400 ans, cours ombragées, un trésor scintillant et le Harem, bien au-dessus du Bosphore."
    },
    seoTitle: {
      en: 'Topkapı Palace: Home of the Ottoman Sultans | Discover Istanbul',
      de: 'Topkapi-Palast: Sitz der osmanischen Sultane | Istanbul entdecken',
      zh: '托普卡帕宫：奥斯曼苏丹的居所 | 探索伊斯坦布尔',
      tr: "Topkapı Sarayı: Osmanlı Sultanlarının Evi | İstanbul'u Keşfedin",
      ru: "Дворец Топкапы: дом османских султанов | Открыть Стамбул",
      "fr": "Palais de Topkapi : la demeure des sultans ottomans | Découvrir Istanbul"
    },
    seoDesc: {
      en: 'Home of the Ottoman sultans for nearly 400 years, shaded courtyards, a glittering treasury and the Harem, high above the Bosphorus.',
      de: 'Fast 400 Jahre lang Sitz der osmanischen Sultane: schattige Höfe, eine Schatzkammer voller Juwelen und der Harem, hoch über dem Bosporus.',
      zh: '奥斯曼苏丹住了近 400 年的地方：有树荫的庭院、珍宝馆和后宫，位置高，能俯瞰博斯普鲁斯海峡。',
      tr: "Osmanlı sultanlarının yaklaşık 400 yıl evi: gölgeli avlular, ünlü Hazinesi ve Harem, Boğaz'ın tam üzerinde.",
      ru: "Почти 400 лет здесь жили османские султаны: тенистые дворы, сверкающая Сокровищница и Гарем высоко над Босфором.",
      "fr": "Demeure des sultans ottomans pendant près de 400 ans, cours ombragées, un trésor scintillant et le Harem, bien au-dessus du Bosphore."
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
      "fr": "Sainte-Sophie"
    },
    text: {
      en: 'Raised in 537 and still standing beneath its immense dome, cathedral, mosque and marvel, fifteen centuries in the making.',
      de: 'Erbaut 537, fünfzehn Jahrhunderte alt, und noch immer steht man staunend unter ihrer gewaltigen Kuppel: Kathedrale, Moschee, Wunderwerk.',
      zh: '建于 537 年，大穹顶至今还在。它做过大教堂，也做过清真寺，历史跨越十五个世纪。',
      tr: "537'de yapıldı; önce katedral, sonra cami oldu. Dev kubbesi ve on beş yüzyıllık hikâyesi hâlâ ayakta.",
      ru: "Построена в 537 году и до сих пор стоит под своим огромным куполом. Собор, мечеть и чудо, которое создавалось пятнадцать веков.",
      "fr": "Élevée en 537 et toujours debout sous son immense coupole, cathédrale, mosquée et merveille, quinze siècles en devenir."
    },
    seoTitle: {
      en: 'Hagia Sophia: Cathedral, Mosque and Marvel | Discover Istanbul',
      de: 'Hagia Sophia: Kathedrale, Moschee und Wunderwerk | Istanbul entdecken',
      zh: '圣索菲亚大教堂：大教堂、清真寺与奇迹 | 探索伊斯坦布尔',
      tr: "Ayasofya: Katedral, Cami ve Mucize | İstanbul'u Keşfedin",
      ru: "Айя-София: собор, мечеть и чудо | Открыть Стамбул",
      "fr": "Sainte-Sophie : cathédrale, mosquée et merveille | Découvrir Istanbul"
    },
    seoDesc: {
      en: 'Raised in 537 and still standing beneath its immense dome, cathedral, mosque and marvel, fifteen centuries in the making.',
      de: 'Erbaut 537, fünfzehn Jahrhunderte alt, und noch immer steht man staunend unter ihrer gewaltigen Kuppel: Kathedrale, Moschee, Wunderwerk.',
      zh: '建于 537 年，大穹顶至今还在。它做过大教堂，也做过清真寺，历史跨越十五个世纪。',
      tr: "537'de yapıldı; önce katedral, sonra cami oldu. Dev kubbesi ve on beş yüzyıllık hikâyesi hâlâ ayakta.",
      ru: "Построена в 537 году и до сих пор стоит под своим огромным куполом. Собор, мечеть и чудо, которое создавалось пятнадцать веков.",
      "fr": "Élevée en 537 et toujours debout sous son immense coupole, cathédrale, mosquée et merveille, quinze siècles en devenir."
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
      "fr": "Sultanahmet (Mosquée bleue)"
    },
    text: {
      en: "Built for Sultan Ahmed I in 1609–1616, facing Hagia Sophia across the square, six minarets, and an interior lined with over 20,000 blue İznik tiles in more than 50 tulip designs. Its architect, Sedefkâr Mehmed Ağa, was a pupil of Sinan, and he combined Byzantine and Islamic forms in one cascading crown of five main domes and eight smaller ones. It rose on the site of the Byzantine emperors' Great Palace, beside the Hippodrome, as Ahmed reasserted Ottoman power after a hard war with Persia. Inside, look for the finely carved marble mihrab, the canopied minbar and light falling through stained glass once gifted by Venice. Ahmed's tomb, a madrasa and an infirmary complete its külliye; after dark, floodlights bathe the domes in blue, the colour that gave it its famous name.",
      de: 'Erbaut 1609–1616 für Sultan Ahmed I., der Hagia Sophia über den Platz gegenüber: sechs Minarette und ein Inneres mit über 20.000 blauen İznik-Fliesen in mehr als 50 Tulpenmustern. Ihr Architekt Sedefkâr Mehmed Ağa, ein Schüler Sinans, verband byzantinische und islamische Formen zu einer Kaskade aus fünf Hauptkuppeln und acht kleineren. Sie steht auf dem Gelände des Großen Palasts der byzantinischen Kaiser, neben dem Hippodrom. Ahmed wollte mit ihr nach einem harten Krieg mit Persien die osmanische Macht neu bekräftigen. Im Inneren fallen der fein geschnitzte Marmor-Mihrab, die überdachte Minbar und das Licht durch die Glasfenster auf, einst ein Geschenk Venedigs. Ahmeds Grab, eine Medrese und ein Spital vervollständigen ihre Külliye. Nach Einbruch der Dunkelheit tauchen Flutlichter die Kuppeln in Blau, die Farbe, der sie ihren berühmten Namen verdankt.',
      zh: '苏丹艾哈迈德清真寺在 1609 到 1616 年为苏丹艾哈迈德一世而建，和圣索菲亚隔着广场相望。它有六座宣礼塔，内部有两万多块蓝色伊兹尼克瓷砖，郁金香纹样超过 50 种。建筑师塞德夫卡尔·穆罕默德阿迦是锡南的学生。他把拜占庭和伊斯兰的形式结合起来，做了五座主穹顶和八座小穹顶，一层叠一层。清真寺建在拜占庭皇帝大宫殿的旧址上，紧挨着竞技场。和波斯打完一场苦战后，艾哈迈德用它重申奥斯曼的权威。进去后请留意雕刻精细的大理石米哈拉布、带华盖的宣礼台，还有透过威尼斯赠送的彩色玻璃照进来的光。艾哈迈德的陵墓、经学院和医院组成完整的库里耶建筑群。到了夜里，灯光把穹顶照成蓝色，这就是“蓝色清真寺”这个名字的由来。',
      tr: "Sultan I. Ahmed için 1609–1616'da yapıldı; meydanın karşısında Ayasofya'ya bakar, altı minare ve 50'den fazla lale desenine sahip 20.000'den fazla mavi İznik çinisiyle kaplı bir iç mekân. Mimarı, Sinan'ın öğrencisi Sedefkâr Mehmed Ağa, Bizans ve İslam biçimlerini beş ana kubbe ve sekiz küçük kubbeden oluşan basamaklı bir taçta birleştirdi. Cami, Bizans imparatorlarının Büyük Saray'ının arazisinde, Hipodrom'un yanında yükseldi; Ahmed, İran'la zorlu bir savaşın ardından Osmanlı gücünü yeniden göstermek istiyordu. İçeride ince oymalı mermer mihrap, kubbeli minber ve bir zamanlar Venedik'in hediyesi olan vitraylardan düşen ışık dikkat çeker. Ahmed'in türbesi, medrese ve darüşşifa, külliyesini tamamlar; akşam ışıklandırmada kubbeler maviye döner; caminin 'Mavi Cami' adının geldiği renk de budur.",
      ru: "Мечеть построили для султана Ахмеда I в 1609–1616 годах. Она стоит лицом к Айя-Софии через площадь: шесть минаретов, а внутри больше 20 000 синих изникских плиток с тюльпанами, узоров больше пятидесяти. Архитектор Седефкар Мехмед Ага, ученик Синана, соединил византийские и исламские формы в каскад из пяти главных куполов и восьми малых. Мечеть выросла на месте Большого дворца византийских императоров, рядом с Ипподромом, когда Ахмед заново утверждал османскую мощь после тяжёлой войны с Персией. Внутри обратите внимание на тонко вырезанный мраморный михраб, минбар с балдахином и свет, который падает сквозь витражи, когда-то подаренные Венецией. Кюллие мечети дополняют гробница Ахмеда, медресе и больница. А после темноты прожекторы окрашивают купола в синий цвет, тот самый, что дал мечети её знаменитое имя.",
      "fr": "Construite pour le sultan Ahmed Ier en 1609–1616, face à Sainte-Sophie de l'autre côté de la place, six minarets, et un intérieur tapissé de plus de 20 000 carreaux bleus d'İznik dans plus de 50 motifs de tulipes. Son architecte, Sedefkâr Mehmed Ağa, était un élève de Sinan, et il a combiné les formes byzantines et islamiques en une couronne en cascade de cinq coupoles principales et huit plus petites. Elle s'est élevée sur le site du Grand Palais des empereurs byzantins, à côté de l'Hippodrome, alors qu'Ahmed réaffirmait la puissance ottomane après une dure guerre contre la Perse. À l'intérieur, cherchez le mihrab en marbre finement sculpté, le minbar à baldaquin et la lumière tombant à travers des vitraux autrefois offerts par Venise. Le tombeau d'Ahmed, une médersa et un hospice complètent son külliye ; après la tombée de la nuit, des projecteurs baignent les coupoles de bleu, la couleur qui lui a donné son nom célèbre."
    },
    seoTitle: {
      en: "Sultanahmet: Istanbul's Blue Mosque | Discover Istanbul",
      de: 'Sultanahmet: Die Blaue Moschee von Istanbul | Istanbul entdecken',
      zh: '苏丹艾哈迈德清真寺：伊斯坦布尔的蓝色清真寺 | 探索伊斯坦布尔',
      tr: "Sultanahmet Camii: İstanbul'un Mavi Camisi | İstanbul'u Keşfedin",
      ru: "Султанахмет: Голубая мечеть Стамбула | Открыть Стамбул",
      "fr": "Sultanahmet : la Mosquée bleue d'Istanbul | Découvrir Istanbul"
    },
    seoDesc: {
      en: 'Built for Sultan Ahmed I in 1609–1616, facing Hagia Sophia across the square, six minarets and an interior lined with over 20,000 blue İznik tiles.',
      de: 'Erbaut 1609–1616 für Sultan Ahmed I., der Hagia Sophia über den Platz gegenüber: sechs Minarette und über 20.000 blaue İznik-Fliesen im Inneren.',
      zh: '1609–1616 年为苏丹艾哈迈德一世而建，与圣索菲亚隔广场相望：六座宣礼塔，内部饰有两万多块蓝色伊兹尼克瓷砖。',
      tr: "Sultan I. Ahmed için 1609–1616'da yapıldı; meydanın karşısında Ayasofya'ya bakar, altı minare ve 20.000'den fazla mavi İznik çinisiyle kaplı bir iç mekân.",
      ru: "Построена для султана Ахмеда I в 1609–1616 годах, стоит лицом к Айя-Софии через площадь. Шесть минаретов, а внутри больше 20 000 синих изникских плиток.",
      "fr": "Construite pour le sultan Ahmed Ier en 1609–1616, face à Sainte-Sophie de l'autre côté de la place, six minarets et un intérieur tapissé de plus de 20 000 carreaux bleus d'İznik."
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
      "fr": "Citerne Basilique"
    },
    text: {
      en: 'An underground forest of 336 marble columns from the age of Justinian, standing in cool, still water beneath the Old City.',
      de: 'Ein Wald aus 336 Marmorsäulen aus der Zeit Justinians, unterirdisch, in kühlem, stillem Wasser unter der Altstadt.',
      zh: '查士丁尼时代的地下蓄水池：336 根大理石柱立在老城下面的水中，又凉快又安静。',
      tr: "Justinianus döneminden yeraltında bir dünya: Eski Şehir'in altında, serin ve durgun suda duran 336 mermer sütun.",
      ru: "Подземный лес из 336 мраморных колонн эпохи Юстиниана. Они стоят в прохладной тихой воде под Старым городом.",
      "fr": "Une forêt souterraine de 336 colonnes de marbre de l'époque de Justinien, debout dans une eau fraîche et immobile sous la vieille ville."
    },
    seoTitle: {
      en: "Basilica Cistern: Justinian's Sunken Palace | Discover Istanbul",
      de: 'Basilika-Zisterne: Justinians versunkener Palast | Istanbul entdecken',
      zh: '地下水宫：查士丁尼的沉没宫殿 | 探索伊斯坦布尔',
      tr: "Yerebatan Sarnıcı: Justinianus'un Batık Sarayı | İstanbul'u Keşfedin",
      ru: "Цистерна Базилика: затонувший дворец Юстиниана | Открыть Стамбул",
      "fr": "Citerne Basilique : le palais englouti de Justinien | Découvrir Istanbul"
    },
    seoDesc: {
      en: 'An underground forest of 336 marble columns from the age of Justinian, standing in cool, still water beneath the Old City.',
      de: 'Ein Wald aus 336 Marmorsäulen aus der Zeit Justinians, unterirdisch, in kühlem, stillem Wasser unter der Altstadt.',
      zh: '查士丁尼时代的地下蓄水池：336 根大理石柱立在老城下面的水中，又凉快又安静。',
      tr: "Justinianus döneminden yeraltında bir dünya: Eski Şehir'in altında, serin ve durgun suda duran 336 mermer sütun.",
      ru: "Подземный лес из 336 мраморных колонн эпохи Юстиниана. Они стоят в прохладной тихой воде под Старым городом.",
      "fr": "Une forêt souterraine de 336 colonnes de marbre de l'époque de Justinien, debout dans une eau fraîche et immobile sous la vieille ville."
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
      "fr": "Musée d'archéologie"
    },
    text: {
      en: "In the gardens below Topkapı: the empire's first museum, opened in 1891, a million artefacts, and Osman Hamdi Bey's Alexander Sarcophagus.",
      de: 'In den Gärten unterhalb des Topkapi-Palastes: das erste Museum des Reiches, eröffnet 1891, mit einer Million Artefakten und Osman Hamdi Beys Alexander-Sarkophag.',
      zh: '博物馆在托普卡帕宫下面的花园里，是帝国第一座博物馆，1891 年开放。馆里有一百万件文物，还有奥斯曼·哈姆迪贝伊发掘的亚历山大石棺。',
      tr: "Topkapı'nın altındaki bahçelerde: imparatorluğun ilk müzesi, 1891'de açıldı, bir milyon eser ve Osman Hamdi Bey'in İskender Lahdi.",
      ru: "В садах под Топкапы. Первый музей империи, открыт в 1891 году: миллион экспонатов и саркофаг Александра работы Османа Хамди Бея.",
      "fr": "Dans les jardins en contrebas de Topkapi : le premier musée de l'empire, ouvert en 1891, un million d'objets, et le sarcophage d'Alexandre d'Osman Hamdi Bey."
    },
    seoTitle: {
      en: 'Istanbul Archaeology Museum: A Million Artefacts | Discover Istanbul',
      de: 'Archäologisches Museum Istanbul: Eine Million Artefakte | Istanbul entdecken',
      zh: '伊斯坦布尔考古博物馆：一百万件文物 | 探索伊斯坦布尔',
      tr: "İstanbul Arkeoloji Müzesi: Bir Milyon Eser | İstanbul'u Keşfedin",
      ru: "Стамбульский археологический музей: миллион экспонатов | Открыть Стамбул",
      "fr": "Musée d'archéologie d'Istanbul : un million d'objets | Découvrir Istanbul"
    },
    seoDesc: {
      en: "In the gardens below Topkapı: the empire's first museum, opened in 1891, a million artefacts, and Osman Hamdi Bey's Alexander Sarcophagus.",
      de: 'In den Gärten unterhalb des Topkapi-Palastes: das erste Museum des Reiches, eröffnet 1891, mit einer Million Artefakten und Osman Hamdi Beys Alexander-Sarkophag.',
      zh: '博物馆在托普卡帕宫下面的花园里，是帝国第一座博物馆，1891 年开放。馆里有一百万件文物，还有奥斯曼·哈姆迪贝伊发掘的亚历山大石棺。',
      tr: "Topkapı'nın altındaki bahçelerde: imparatorluğun ilk müzesi, 1891'de açıldı, bir milyon eser ve Osman Hamdi Bey'in İskender Lahdi.",
      ru: "В садах под Топкапы. Первый музей империи, открыт в 1891 году: миллион экспонатов и саркофаг Александра работы Османа Хамди Бея.",
      "fr": "Dans les jardins en contrebas de Topkapi : le premier musée de l'empire, ouvert en 1891, un million d'objets, et le sarcophage d'Alexandre d'Osman Hamdi Bey."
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
      "fr": "Tour de Galata"
    },
    text: {
      en: "The Genoese raised this stone tower in 1348, then the city's tallest, at nearly 63 metres. Its observation deck still owns the view over the Golden Horn.",
      de: 'Die Genueser errichteten diesen Steinturm 1348, mit fast 63 Metern damals der höchste der Stadt. Von seiner Aussichtsplattform geht der Blick bis heute über das Goldene Horn.',
      zh: '这座石塔是热那亚人 1348 年建的，近 63 米高，是当时全城最高的建筑。从观景台到现在还能看金角湾。',
      tr: "Cenevizliler bu taş kuleyi 1348'de yükseltti, yaklaşık 63 metresiyle o zaman şehrin en yükseğiydi. Seyir terası bugün de Haliç'e en güzel bakan yerlerden biridir.",
      ru: "Эту каменную башню генуэзцы построили в 1348 году, и тогда она была самой высокой в городе: почти 63 метра. Со смотровой площадки до сих пор открывается лучший вид на Золотой Рог.",
      "fr": "Les Génois ont élevé cette tour de pierre en 1348, alors la plus haute de la ville, à près de 63 mètres. Sa terrasse d'observation domine toujours la vue sur la Corne d'Or."
    },
    seoTitle: {
      en: 'Galata Tower: The Genoese Tower of 1348 | Discover Istanbul',
      de: 'Galataturm: Der Genueser Turm von 1348 | Istanbul entdecken',
      zh: '加拉塔塔：1348 年的热那亚石塔 | 探索伊斯坦布尔',
      tr: "Galata Kulesi: 1348'in Ceneviz Kulesi | İstanbul'u Keşfedin",
      ru: "Галатская башня: генуэзская башня 1348 года | Открыть Стамбул",
      "fr": "Tour de Galata : la tour génoise de 1348 | Découvrir Istanbul"
    },
    seoDesc: {
      en: "The Genoese raised this stone tower in 1348, then the city's tallest, at nearly 63 metres. Its observation deck still owns the view over the Golden Horn.",
      de: 'Die Genueser errichteten diesen Steinturm 1348, mit fast 63 Metern damals der höchste der Stadt. Von seiner Aussichtsplattform geht der Blick bis heute über das Goldene Horn.',
      zh: '这座石塔是热那亚人 1348 年建的，近 63 米高，是当时全城最高的建筑。从观景台到现在还能看金角湾。',
      tr: "Cenevizliler bu taş kuleyi 1348'de yükseltti, yaklaşık 63 metresiyle o zaman şehrin en yükseğiydi. Seyir terası bugün de Haliç'e en güzel bakan yerlerden biridir.",
      ru: "Эту каменную башню генуэзцы построили в 1348 году, и тогда она была самой высокой в городе: почти 63 метра. Со смотровой площадки до сих пор открывается лучший вид на Золотой Рог.",
      "fr": "Les Génois ont élevé cette tour de pierre en 1348, alors la plus haute de la ville, à près de 63 mètres. Sa terrasse d'observation domine toujours la vue sur la Corne d'Or."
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
      "fr": "Mosquée Süleymaniye"
    },
    text: {
      en: "Sinan built the Süleymaniye in 1550–1557 for Süleyman the Magnificent, crowning the third hill above the Golden Horn. Its dome climbs 47 metres over the prayer hall, carried by two great semi-domes, while four minarets mark the corners of a courtyard columned in marble, granite and porphyry. Behind the qibla wall rest the domed mausoleums of Süleyman and his wife Hürrem, the patron and the most powerful woman of his age, buried within sight of the city they ruled. For 462 years this was Istanbul's largest mosque, until the Çamlıca Mosque surpassed it in 2019. Fire in 1660, an earthquake in 1766 and a wartime blaze all scarred it; the full restoration came only in 1956. Sinan counted it among his masterpieces, stand on its terrace at dusk, and the whole Golden Horn agrees.",
      de: 'Sinan erbaute die Süleymaniye 1550–1557 für Süleyman den Prächtigen. Sie krönt den dritten Hügel über dem Goldenen Horn. Ihre Kuppel steigt 47 Meter über die Gebetshalle, getragen von zwei großen Halbkuppeln. Vier Minarette markieren die Ecken eines Hofes, dessen Säulen aus Marmor, Granit und Porphyr bestehen. Hinter der Qibla-Wand liegen die Grabmäler Süleymans und seiner Frau Hürrem, des Stifters und der mächtigsten Frau ihres Zeitalters, begraben mit Blick auf die Stadt, die sie regierten. 462 Jahre lang war sie Istanbuls größte Moschee, bis die Çamlıca-Moschee sie 2019 übertraf. Ein Brand 1660, ein Erdbeben 1766 und ein Feuer im Ersten Weltkrieg hinterließen ihre Spuren, vollständig restauriert wurde sie erst 1956. Sinan zählte sie zu seinen Meisterwerken. Stehen Sie in der Abenddämmerung auf ihrer Terrasse, und Sie verstehen, warum.',
      zh: '苏莱曼尼耶清真寺是锡南在 1550 到 1557 年为苏莱曼大帝建的，立在金角湾上方的第三座山丘上。穹顶高出祈祷大厅 47 米，由两座大半穹顶托着。四座宣礼塔立在庭院四角，院里的石柱用大理石、花岗岩和斑岩做成。朝向墙后面是苏莱曼和妻子许蕾姆的陵墓，两个人葬在这里，能望见他们统治过的城市。462 年里，它一直是伊斯坦布尔最大的清真寺，直到 2019 年才被查姆利贾清真寺超过。1660 年的火灾、1766 年的地震和一战期间的大火都损坏过它，直到 1956 年才全面修复。锡南把这座清真寺算作自己的代表作。黄昏时站在它的平台上看金角湾，您多半会同意。',
      tr: "Sinan, Süleymaniye'yi 1550–1557'de Kanuni Sultan Süleyman için yaptı; cami, Haliç'in üzerindeki üçüncü tepeyi taçlandırır. Kubbesi, iki büyük yarım kubbenin taşıdığı ibadet mekânının üzerinde 47 metre yükselir; dört minare, sütunları mermer, granit ve porfir olan avlunun köşelerini işaretler. Kıble duvarının ardında Süleyman ile eşi Hürrem'in kubbeli türbeleri yatar; ikisi de yönettikleri şehre bakarak gömülüdür. 462 yıl boyunca İstanbul'un en büyük camisiydi; 2019'da Çamlıca Camisi onu geçti. 1660 yangını, 1766 depremi ve Dünya Savaşı'ndaki bir yangın onu yaraladı; tam restorasyonu ancak 1956'da geldi. Sinan onu şaheserleri arasında sayardı; gün batımında terasında durursanız nedenini anlarsınız.",
      ru: "Сулеймание Синан построил в 1550–1557 годах для Сулеймана Великолепного, и мечеть увенчала третий холм над Золотым Рогом. Купол поднимается на 47 метров над молитвенным залом и опирается на два больших полукупола, а четыре минарета отмечают углы двора, вымощенного мрамором, гранитом и порфиром. За стеной киблы стоят купольные мавзолеи Сулеймана и его жены Хюррем, самой влиятельной женщины своей эпохи. Отсюда виден город, которым они правили. 462 года Сулеймание оставалась самой большой мечетью Стамбула, пока в 2019 году её не превзошла мечеть Чамлыджа. Пожар 1660 года, землетрясение 1766 года и ещё один пожар во время войны оставили на ней следы, а полная реставрация прошла только в 1956 году. Синан считал её одним из своих шедевров. Встаньте на её террасе в сумерках, и весь Золотой Рог с ним согласится.",
      "fr": "Sinan a construit la Süleymaniye en 1550–1557 pour Soliman le Magnifique, couronnant la troisième colline au-dessus de la Corne d'Or. Sa coupole s'élève à 47 mètres au-dessus de la salle de prière, portée par deux grandes demi-coupoles, tandis que quatre minarets marquent les coins d'une cour à colonnes de marbre, de granit et de porphyre. Derrière le mur de la qibla reposent les mausolées à coupole de Soliman et de son épouse Hürrem, le commanditaire et la femme la plus puissante de son époque, enterrés à vue de la ville qu'ils ont gouvernée. Pendant 462 ans, ce fut la plus grande mosquée d'Istanbul, jusqu'à ce que la mosquée de Çamlıca la dépasse en 2019. Un incendie en 1660, un tremblement de terre en 1766 et un incendie en temps de guerre l'ont marquée ; la restauration complète n'est venue qu'en 1956. Sinan la comptait parmi ses chefs-d'œuvre ; tenez-vous sur sa terrasse au crépuscule, et toute la Corne d'Or est d'accord."
    },
    seoTitle: {
      en: "Süleymaniye Mosque: Sinan's Crown Above the Golden Horn | Discover Istanbul",
      de: 'Süleymaniye-Moschee: Sinans Krone über dem Goldenen Horn | Istanbul entdecken',
      zh: '苏莱曼尼耶清真寺：锡南在金角湾上方的大作 | 探索伊斯坦布尔',
      tr: "Süleymaniye Camii: Sinan'ın Haliç Üzerindeki Tacı | İstanbul'u Keşfedin",
      ru: "Мечеть Сулеймание: корона Синана над Золотым Рогом | Открыть Стамбул",
      "fr": "Mosquée Süleymaniye : la couronne de Sinan au-dessus de la Corne d'Or | Découvrir Istanbul"
    },
    seoDesc: {
      en: "Sinan built the Süleymaniye in 1550–1557 for Süleyman the Magnificent, a dome climbing 47 metres above the Golden Horn, and for 462 years Istanbul's largest mosque.",
      de: 'Sinan erbaute die Süleymaniye 1550–1557 für Süleyman den Prächtigen: eine Kuppel, die 47 Meter über dem Goldenen Horn aufsteigt, und 462 Jahre lang Istanbuls größte Moschee.',
      zh: '锡南在 1550 到 1557 年为苏莱曼大帝建了这座清真寺。穹顶高 47 米，俯瞰金角湾。它做了伊斯坦布尔最大的清真寺，长达 462 年。',
      tr: "Sinan, Süleymaniye'yi 1550–1557'de Kanuni Sultan Süleyman için yaptı, Haliç'in üzerinde 47 metre yükselen bir kubbe ve 462 yıl boyunca İstanbul'un en büyük camisi.",
      ru: "Синан построил Сулеймание в 1550–1557 годах для Сулеймана Великолепного. Купол поднимается на 47 метров над Золотым Рогом, а мечеть 462 года оставалась самой большой в Стамбуле.",
      "fr": "Sinan a construit la Süleymaniye en 1550–1557 pour Soliman le Magnifique, une coupole s'élevant à 47 mètres au-dessus de la Corne d'Or, et pendant 462 ans la plus grande mosquée d'Istanbul."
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
      "fr": "Grand Bazar"
    },
    text: {
      en: "One of the world's oldest covered markets, trading since 1461: 61 streets of carpets, ceramics, jewellery and spice.",
      de: 'Einer der ältesten überdachten Märkte der Welt, seit 1461, 61 Gassen mit Teppichen, Keramik, Schmuck und Gewürzen.',
      zh: '世界上最古老的有顶市场之一，从 1461 年营业到现在。这里有 61 条街道，到处是地毯、陶瓷、珠宝和香料。',
      tr: "1461'den beri ticaretin sürdüğü, dünyanın en eski kapalı çarşılarından biri, halı, seramik, mücevher ve baharatla dolu 61 sokak.",
      ru: "Один из старейших крытых рынков мира, торговля здесь идёт с 1461 года: 61 улица ковров, керамики, ювелирных изделий и специй.",
      "fr": "L'un des plus anciens marchés couverts du monde, en activité depuis 1461 : 61 rues de tapis, de céramiques, de bijoux et d'épices."
    },
    seoTitle: {
      en: 'Grand Bazaar: 61 Streets of Trade Since 1461 | Discover Istanbul',
      de: 'Großer Basar: 61 Gassen Handel seit 1461 | Istanbul entdecken',
      zh: '大巴扎：自 1461 年贸易至今的 61 条街道 | 探索伊斯坦布尔',
      tr: "Kapalıçarşı: 1461'den Beri Ticaretin 61 Sokağı | İstanbul'u Keşfedin",
      ru: "Гранд-базар: 61 улица торговли с 1461 года | Открыть Стамбул",
      "fr": "Grand Bazar : 61 rues de commerce depuis 1461 | Découvrir Istanbul"
    },
    seoDesc: {
      en: "One of the world's oldest covered markets, trading since 1461: 61 streets of carpets, ceramics, jewellery and spice.",
      de: 'Einer der ältesten überdachten Märkte der Welt, seit 1461, 61 Gassen mit Teppichen, Keramik, Schmuck und Gewürzen.',
      zh: '世界上最古老的有顶市场之一，从 1461 年营业到现在。这里有 61 条街道，到处是地毯、陶瓷、珠宝和香料。',
      tr: "1461'den beri ticaretin sürdüğü, dünyanın en eski kapalı çarşılarından biri, halı, seramik, mücevher ve baharatla dolu 61 sokak.",
      ru: "Один из старейших крытых рынков мира, торговля здесь идёт с 1461 года: 61 улица ковров, керамики, ювелирных изделий и специй.",
      "fr": "L'un des plus anciens marchés couverts du monde, en activité depuis 1461 : 61 rues de tapis, de céramiques, de bijoux et d'épices."
    },
    gallery: ['/img/gal-bazaar-gold.webp', '/img/gal-tiles.webp'],
  },
];

// Tour pages link to their place pages (wave 1, 2026-12-08): the place
// pages are the site's stuck set in Google (Discovered but not crawled),
// and every indexing study this wave agrees the fix is a contextual link
// from an already-indexed page, not another sitemap entry. Only tours
// with a real matching place page are listed; food-tour, bosphorus-yacht
// and traditional-handicrafts have no place page, so they link none
// rather than a wrong one. Full/half-day link the places they visit.
export const TOUR_PLACES: Record<string, string[]> = {
  'full-day-istanbul': ['hagia-sophia', 'topkapi', 'grand-bazaar'],
  'half-day-istanbul': ['hagia-sophia', 'topkapi'],
  'hagia-sophia': ['hagia-sophia'],
  'topkapi-palace': ['topkapi'],
  'topkapi-night': ['topkapi'],
  'basilica-cistern': ['basilica-cistern'],
  'sultanahmet-hippodrome': ['sultanahmet'],
  'bazaars-tour': ['grand-bazaar'],
};

// Wave 7 (theme 7, internal linking): each culture article links to
// the one tour that genuinely covers its subject, so the Discover
// articles (depth 1-2, indexed) pass readers and crawlers on to the
// money pages. Matches come from the site's own copy only:
//  - the Traditional Handicrafts presentation covers carpet, Iznik
//    tiles and pottery, and coffee/tea (see data/tours.ts);
//  - the Grand + Spice Bazaars tour covers the bazaar trades
//    (gold, spices, saffron, lokum);
//  - the Food Tour covers the food and drink topics;
//  - the Full-Day tour visits Hagia Sophia and the Sultanahmet
//    Mosque, the two mosques the mosques article centres on.
// Two articles have NO match and link to no tour rather than a
// forced one: mimar-sinan (Sinan's buildings are not on any tour's
// published itinerary) and istanbul-in-winter (a seasonal overview
// with no single tour to point at).
export const ARTICLE_TOUR: Record<string, string> = {
  'turkish-carpets': 'traditional-handicrafts',
  'iznik-tiles': 'traditional-handicrafts',
  'turkish-coffee': 'traditional-handicrafts',
  'turkish-tea': 'traditional-handicrafts',
  'bazaar-gold': 'bazaars-tour',
  'bazaar-spices': 'bazaars-tour',
  saffron: 'bazaars-tour',
  'turkish-delight': 'bazaars-tour',
  'turkish-baklava': 'food-tour',
  'iskender-and-doner': 'food-tour',
  ayran: 'food-tour',
  'mosques-of-istanbul': 'full-day-istanbul',
};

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
  // Wave 9 (theme 9, AI search visibility): the article's cited source,
  // rendered as a "Source:" line in the article foot (Princeton/KDD
  // 2024 "Cite Sources" method: the single strongest citation tactic,
  // and low-ranked pages gain most). url is a verified live page;
  // text is the anchor, authored per locale. An article with no
  // verified source gets no line rather than a forced one.
  source?: { url: string; text: Record<Locale, string> };
}

export const CULTURE_TOPICS: CultureTopic[] = [
  {
    id: 'turkish-carpets',
    img: '/img/tour-carpet.webp',
    // Wave 9 (theme 9, AI search visibility): cited source, verified
    // live 2026-12-08 (HTTP 200; "knot" in the body). The article's
    // knot-count and dye facts trace to this page.
    source: {
      url: 'https://en.wikipedia.org/wiki/Turkish_carpet',
      text: {
        en: 'Wikipedia: Turkish carpet',
        de: 'Wikipedia: Türkischer Teppich',
        zh: '维基百科：土耳其地毯',
        tr: 'Vikipedi: Türk halısı',
        ru: 'Википедия: Турецкий ковёр',
        fr: 'Wikipédia : Tapis turc',
      },
    },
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
      "fr": "Qu'est-ce qui rend un tapis turc spécial ?"
    },
    teaser: {
      en: 'Millions of knots: each carpet a story in wool and silk.',
      de: 'Millionen von Knoten: jeder Teppich eine Geschichte aus Wolle und Seide.',
      zh: '数百万个绳结：每张地毯都是羊毛与丝线织成的故事。',
      tr: 'Milyonlarca düğüm: her halı, yün ve ipekten bir hikâye.',
      ru: "Миллионы узлов, и в каждом ковре своя история, в шерсти и шёлке.",
      "fr": "Des millions de nœuds : chaque tapis, une histoire en laine et en soie."
    },
    seoTitle: {
      en: 'Turkish Carpets: Knots, Dyes and Motifs | Discover Istanbul',
      de: 'Türkische Teppiche: Knoten, Farben und Motive | Istanbul entdecken',
      zh: '土耳其地毯：绳结、染料与纹样 | 探索伊斯坦布尔',
      tr: "Türk Halıları: Düğüm, Boya ve Motif | İstanbul'u Keşfedin",
      ru: "Турецкие ковры: узлы, красители и мотивы | Открыть Стамбул",
      "fr": "Tapis turcs : nœuds, teintures et motifs | Découvrir Istanbul"
    },
    seoDesc: {
      en: 'Turkish carpets explained: hand-knotted in wool or silk, dyed with roots and plants, patterned with motifs that speak of protection, abundance and home.',
      de: 'Türkische Teppiche erklärt: von Hand geknüpft aus Wolle oder Seide, gefärbt mit Wurzeln und Pflanzen, gemustert mit Motiven, die von Schutz, Fülle und Heimat erzählen.',
      zh: '土耳其地毯详解：用羊毛或丝线手工打结，用根茎和植物染色，纹样讲的是守护、丰饶和家。',
      tr: 'Türk halıları: yün ya da ipekten elle düğümlenir, kök ve bitkilerle boyanır; motifleri korumayı, bereketi ve yuvayı anlatır.',
      ru: "Турецкие ковры ткут вручную из шерсти или шёлка, красят корнями и растениями, а их узоры рассказывают о защите, изобилии и доме.",
      "fr": "Les tapis turcs expliqués : noués main en laine ou en soie, teints avec des racines et des plantes, ornés de motifs qui parlent de protection, d'abondance et de foyer."
    },
    body: {
      en: [
        'A hand-knotted carpet is thousands, sometimes millions, of individual knots tied on a loom, in wool or silk. The work of months or years sits in a single piece, and no two are ever alike.',
        'Anatolia has woven carpets for centuries, from the flat kilims of nomads to the court carpets of the Ottoman palace. Their motifs are a language of their own, signs for protection, abundance and home, passed from weaver to weaver.',
        'The tour includes a carpet presentation where guests learn to read that language, knots, natural dyes and motifs, with real pieces in their hands.',
      ],
      de: [
        'Ein handgeknüpfter Teppich besteht aus Tausenden, manchmal Millionen, einzelner Knoten, die an einem Webstuhl aus Wolle oder Seide geknüpft werden. In einem einzigen Stück steckt die Arbeit von Monaten oder Jahren, und keine zwei sind je gleich.',
        'Anatolien webt seit Jahrhunderten Teppiche, von den flachen Kilims der Nomaden bis zu den Hofteppichen des osmanischen Palastes. Ihre Motive sind eine eigene Sprache, Zeichen für Schutz, Fülle und Heimat, von Weberin zu Weberin weitergegeben.',
        'Zur Tour gehört eine Teppichpräsentation, bei der die Gäste diese Sprache lesen lernen: Knoten, Naturfarben und Motive, mit echten Stücken in den Händen.',
      ],
      zh: [
        '一张手工打结的地毯有成千上万个结，有时有几百万个。地毯在织机上用羊毛或丝线织成。一张要做几个月，甚至几年，世上没有两张完全一样。',
        '安纳托利亚织毯已有几百年历史，从游牧民族的平织基里姆到奥斯曼宫廷地毯。纹样自成一种语言。守护、丰饶和家的符号，在织工之间一代代传下来。',
        '行程里有一场专门的地毯讲解。客人可以亲手摸真地毯，学着读懂这门语言：结、天然染料和纹样。',
      ],
      tr: [
        'El dokuması bir halı, tezgahta yün ya da ipekle atılmış binlerce, bazen milyonlarca, tek tek düğümden oluşur. Tek bir parçada ayların, yılların emeği vardır ve hiçbiri diğerinin aynısı değildir.',
        'Anadolu yüzyıllardır halı dokur; göçerlerin düz kilimlerinden Osmanlı sarayının halılarına. Motifleri başlı başına bir dildir: korumayı, bereketi ve yuvayı anlatan işaretler dokuyucudan dokuyucuya aktarılır.',
        'Turda bir halı tanıtımı da var: misafirler gerçek parçaları ellerine alıp düğümleri, kök boyaları ve motifleri okumayı öğrenir.',
      ],
      ru: [
       "Ковёр ручной работы: это тысячи, а иногда миллионы отдельных узлов из шерсти или шёлка, завязанных на станке. В одном изделии месяцы или годы работы, и двух одинаковых ковров не бывает.",
       "В Анатолии ковры ткут веками: от плоских килимов кочевников до дворцовых ковров османских султанов. Их узоры: отдельный язык, знаки защиты, изобилия и дома, которые передаются от ткача к ткачу.",
       "В тур входит презентация ковров, где гости учатся читать этот язык: узлы, натуральные красители и узоры, держа в руках настоящие изделия."
      ],
      "fr": [
       "Un tapis noué main, ce sont des milliers, parfois des millions, de nœuds individuels noués sur un métier à tisser, en laine ou en soie. Le travail de mois ou d'années tient dans une seule pièce, et il n'y en a jamais deux pareils.",
       "L'Anatolie tisse des tapis depuis des siècles, des kilims plats des nomades aux tapis de cour du palais ottoman. Leurs motifs sont un langage à part entière, des signes de protection, d'abondance et de foyer, transmis de tisserand en tisserand.",
       "La visite comprend une présentation de tapis où les invités apprennent à lire ce langage, nœuds, teintures naturelles et motifs, avec de vraies pièces entre les mains."
      ]
    },
  },
  {
    id: 'iznik-tiles',
    img: '/img/gal-tiles.webp',
    // Wave 9 (theme 9, AI search visibility): cited source, verified
    // live 2026-12-08 (HTTP 200; "cobalt" in the body). The article's
    // cobalt-blue and 16th-century facts trace to this page.
    source: {
      url: 'https://en.wikipedia.org/wiki/%C4%B0znik_pottery',
      text: {
        en: 'Wikipedia: İznik pottery',
        de: 'Wikipedia: İznik-Keramik',
        zh: '维基百科：伊兹尼克陶器',
        tr: 'Vikipedi: İznik çinisi',
        ru: 'Википедия: Изникская керамика',
        fr: 'Wikipédia : Poterie d’İznik',
      },
    },
    img2: '/img/di-iznik-workshop.webp',
    title: {
      en: 'Why are İznik tiles so blue?',
      de: 'Warum sind İznik-Fliesen so blau?',
      zh: '伊兹尼克瓷砖为何如此之蓝？',
      tr: 'İznik çinileri neden bu kadar mavi?',
      ru: "Почему изникская плитка такая синяя?",
      "fr": "Pourquoi les carreaux d'İznik sont-ils si bleus ?"
    },
    teaser: {
      en: 'Cobalt, turquoise and a famous raised red: the tiles of the imperial mosques.',
      de: 'Kobalt, Türkis und ein berühmtes erhabenes Rot: die Fliesen der kaiserlichen Moscheen.',
      zh: '钴蓝、绿松石与著名的凸红：皇家清真寺的瓷砖。',
      tr: 'Kobalt, turkuaz ve meşhur kabarık kırmızı: imparatorluk camilerinin çinileri.',
      ru: "Кобальт, бирюза и знаменитый выпуклый красный: плитка султанских мечетей.",
      "fr": "Cobalt, turquoise et un célèbre rouge en relief : les carreaux des mosquées impériales."
    },
    seoTitle: {
      en: 'İznik Tiles & Pottery: The Blue of the Mosques | Discover Istanbul',
      de: 'İznik-Fliesen & Keramik: Das Blau der Moscheen | Istanbul entdecken',
      zh: '伊兹尼克瓷砖与陶器：清真寺的蓝色 | 探索伊斯坦布尔',
      tr: "İznik Çinileri ve Seramiği: Camilerin Mavisi | İstanbul'u Keşfedin",
      ru: "Изникская плитка и керамика: синь мечетей | Открыть Стамбул",
      "fr": "Carreaux et poterie d'İznik : le bleu des mosquées | Découvrir Istanbul"
    },
    seoDesc: {
      en: 'İznik ceramics explained: quartz-rich pottery painted under the glaze in cobalt, turquoise and raised red, and the 20,000 handmade tiles inside the Blue Mosque.',
      de: 'İznik-Keramik erklärt: quarzreiche Ware, unter der Glasur in Kobalt, Türkis und erhabenem Rot bemalt, und die 20.000 handgemachten Fliesen in der Blauen Moschee.',
      zh: '伊兹尼克陶瓷详解：陶胎富含石英，釉下画钴蓝、绿松石和凸红。蓝色清真寺里有两万块这样的手工瓷砖。',
      tr: 'İznik seramiği: kuvarsça zengin hamur, sır altında kobalt, turkuaz ve kabarık kırmızı; bir de Sultanahmet Camii\u2019ndeki 20.000 el yapımı çini.',
      ru: "Изникская керамика: изделия с высоким содержанием кварца расписывают под глазурью в кобальт, бирюзу и выпуклый красный. А внутри Голубой мечети 20 000 плиток ручной работы.",
      "fr": "La céramique d'İznik expliquée : une poterie riche en quartz, peinte sous la glaçure en cobalt, turquoise et rouge en relief, et les 20 000 carreaux faits main à l'intérieur de la Mosquée bleue."
    },
    body: {
      en: [
        'In the 16th century the potters of İznik, a lakeside town southeast of Istanbul, perfected a quartz-rich ceramic painted beneath the glaze, first in deep cobalt blue, then turquoise and green, and finally a raised coral red that no other workshop could fire. The imperial court ordered their work by the thousand, for mosques and palaces across the empire.',
        'The Blue Mosque alone holds more than 20,000 handmade İznik tiles, in over fifty different tulip designs. Workshops in İznik and Kütahya still paint plates, bowls and tile panels by hand today, and in the Grand Bazaar, the ceramic shops are where the tour\u2019s guests meet the patterns up close.',
      ],
      de: [
        'Im 16. Jahrhundert brachten die Töpfer von İznik, einer Stadt am See südöstlich von Istanbul, eine quarzreiche Keramik zur Vollendung, die unter der Glasur bemalt wird: zuerst in tiefem Kobaltblau, dann in Türkis und Grün und schließlich in einem erhabenen Korallenrot, das keine andere Werkstatt brennen konnte. Der kaiserliche Hof bestellte ihre Arbeiten zu Tausenden, für Moscheen und Paläste im ganzen Reich.',
        'Allein die Blaue Moschee besitzt mehr als 20.000 handgemachte İznik-Fliesen in über fünfzig verschiedenen Tulpenmustern. Werkstätten in İznik und Kütahya bemalen Teller, Schalen und Fliesentafeln bis heute von Hand, und im Großen Basar sind die Keramikgeschäfte der Ort, an dem die Gäste der Tour die Muster aus der Nähe erleben.',
      ],
      zh: [
        '16 世纪，伊兹尼克的陶工把一种富含石英的陶瓷做成熟了。伊兹尼克是伊斯坦布尔东南边湖畔的一座小镇。做法是釉下彩绘，颜色先有深钴蓝，后来有绿松石和绿色，最后还有一种别的作坊烧不出来的凸起珊瑚红。皇家宫廷大批订购，用在帝国各地的清真寺和宫殿。',
        '光蓝色清真寺一处，就有两万多块手工伊兹尼克瓷砖，郁金香纹样五十多种。现在伊兹尼克和屈塔希亚的作坊还在手工画盘子、碗和瓷砖画板。行程走到大巴扎的陶瓷店，客人可以近距离看这些纹样。',
      ],
      tr: [
        "16. yüzyılda, İstanbul'un güneydoğusundaki göl kıyısı kasabası İznik'in çömlekçileri, sır altında boyanan kuvarsça zengin seramiği kusursuz hâle getirdi: önce derin kobalt mavisi, sonra turkuaz ve yeşil, sonunda da başka hiçbir atölyenin pişiremediği kabarık mercan kırmızısı. Saray, işlerinden imparatorluğun dört yanındaki camiler ve saraylar için binlerce sipariş verdi.",
        "Yalnızca Sultanahmet Camii'nde, elliden fazla farklı lale deseninde 20.000'den fazla el yapımı İznik çinisi vardır. İznik ve Kütahya atölyeleri bugün hâlâ tabak, kâse ve çini panoları elle boyar; Kapalıçarşı'daki seramik dükkânları, turun misafirlerinin desenleri yakından gördüğü yerdir.",
      ],
      ru: [
       "В XVI веке гончары Изника, города у озера к юго-востоку от Стамбула, довели до совершенства керамику с высоким содержанием кварца. Её расписывали под глазурью: сначала глубоким кобальтово-синим, потом бирюзовым и зелёным, а в конце появился выпуклый кораллово-красный, который не умела обжигать никакая другая мастерская. Султанский двор заказывал такие изделия тысячами, для мечетей и дворцов по всей империи.",
       "В одной только Голубой мечети больше 20 000 изникских плиток ручной работы, а узоров тюльпанов там больше пятидесяти. Мастерские в Изнике и Кютахье до сих пор расписывают вручную тарелки, чаши и панно, а на Гранд-базаре гости тура видят эти узоры совсем вблизи, в керамических лавках."
      ],
      "fr": [
       "Au XVIe siècle, les potiers d'İznik, une ville au bord d'un lac au sud-est d'Istanbul, ont perfectionné une céramique riche en quartz, peinte sous la glaçure, d'abord en bleu cobalt profond, puis en turquoise et en vert, et enfin en un rouge corail en relief qu'aucun autre atelier ne savait cuire. La cour impériale commandait leur travail par milliers, pour les mosquées et les palais de tout l'empire.",
       "La Mosquée bleue à elle seule renferme plus de 20 000 carreaux d'İznik faits main, dans plus de cinquante motifs de tulipes différents. Les ateliers d'İznik et de Kütahya peignent encore aujourd'hui assiettes, bols et panneaux de carreaux à la main, et au Grand Bazar, les boutiques de céramique sont l'endroit où les invités de la visite rencontrent les motifs de près."
      ]
    },
  },
  {
    id: 'bazaar-gold',
    img: '/img/gal-bazaar-gold.webp',
    // Wave 9 (theme 9, AI search visibility): cited source, verified
    // live 2026-12-08 (HTTP 200; "1455" and "61" in the body). The
    // article's bedesten dates (1455-1461) and 61 streets trace to it.
    source: {
      url: 'https://en.wikipedia.org/wiki/Grand_Bazaar,_Istanbul',
      text: {
        en: 'Wikipedia: Grand Bazaar, Istanbul',
        de: 'Wikipedia: Großer Basar, Istanbul',
        zh: '维基百科：大巴扎，伊斯坦布尔',
        tr: 'Vikipedi: Kapalıçarşı, İstanbul',
        ru: 'Википедия: Гранд-базар, Стамбул',
        fr: 'Wikipédia : Grand Bazar, Istanbul',
      },
    },
    img2: '/img/di-goldsmith.webp',
    title: {
      en: 'Why is the Grand Bazaar full of gold?',
      de: 'Warum ist der Große Basar voller Gold?',
      zh: '大巴扎为何满是黄金？',
      tr: 'Kapalıçarşı neden altınla dolu?',
      ru: "Почему Гранд-базар полон золота?",
      "fr": "Pourquoi le Grand Bazar est-il plein d'or ?"
    },
    teaser: {
      en: 'Goldsmiths have worked the bazaar\u2019s streets since its first stone hall rose.',
      de: 'Goldschmiede arbeiten in den Gassen des Basars, seit seine erste Steinhalle stand.',
      zh: '自巴扎第一座石厅建起，金匠们就在它的街道上工作。',
      tr: 'Çarşının ilk taş hanı yükseldiğinden beri kuyumcular sokaklarında çalışır.',
      ru: "Ювелиры работают на улицах базара с тех пор, как построили его первый каменный зал.",
      "fr": "Les orfèvres travaillent dans les rues du bazar depuis que sa première halle de pierre s'est élevée."
    },
    seoTitle: {
      en: 'Gold of the Grand Bazaar: The Kuyumcu Goldsmiths | Discover Istanbul',
      de: 'Das Gold des Großen Basars: Die Kuyumcu-Goldschmiede | Istanbul entdecken',
      zh: '大巴扎的黄金：kuyumcu 金匠 | 探索伊斯坦布尔',
      tr: "Kapalıçarşı'nın Altını: Kuyumcular | İstanbul'u Keşfedin",
      ru: "Золото Гранд-базара: ювелиры-куюмджу | Открыть Стамбул",
      "fr": "L'or du Grand Bazar : les orfèvres kuyumcu | Découvrir Istanbul"
    },
    seoDesc: {
      en: 'Bazaar gold explained: the bedesten where valuables were stored, streets of kuyumcu goldsmiths, and how gold is priced by weight plus the maker\u2019s work.',
      de: 'Basar-Gold erklärt: der Bedesten, in dem Wertsachen lagerten, Gassen voller Kuyumcu-Goldschmiede, und wie Gold nach Gewicht plus Handwerksarbeit berechnet wird.',
      zh: '巴扎黄金详解：存放贵重物品的 bedesten 石厅、满街的 kuyumcu 金匠，以及黄金如何按重量加手工费计价。',
      tr: 'Çarşı altını: kıymetli eşyanın saklandığı bedesten, kuyumcu sokakları ve altın fiyatının ağırlık artı işçilikle hesabı.',
      ru: "Золото базара: бедестен, где хранили ценности, улицы ювелиров-куюмджу и то, как цена складывается из веса золота и работы мастера.",
      "fr": "L'or du bazar expliqué : le bedesten où l'on gardait les objets de valeur, des rues d'orfèvres kuyumcu, et comment l'or se paie au poids plus le travail de l'artisan."
    },
    body: {
      en: [
        'Gold has been traded in the Grand Bazaar since its core, the stone bedesten, rose in 1455–1461, the vaulted hall where merchants locked away their most valuable goods. Around it grew whole streets of kuyumcu, goldsmiths, and the trade never left: gold and jewellery still fill street after street of the bazaar\u2019s sixty-one.',
        'A piece is priced by its weight in gold plus the craftsman\u2019s work, and the shopkeeper will weigh it in front of you on request. In the small ateliers in and around the bazaar, jewellers still make and repair by hand, on the tour, the gold streets are where guests see how Istanbul buys gold for weddings, gifts and savings.',
      ],
      de: [
        'Gold wird im Großen Basar gehandelt, seit sein Kern entstand, der steinerne Bedesten von 1455–1461, die gewölbte Halle, in der Händler ihre wertvollsten Waren einschlossen. Um ihn herum wuchsen ganze Gassen von Kuyumcu, den Goldschmieden, und das Handwerk ist nie weggegangen: Gold und Schmuck füllen bis heute Gasse um Gasse, alle einundsechzig des Basars.',
        'Berechnet wird ein Stück nach seinem Goldgewicht plus der Arbeit des Handwerkers, und der Händler wiegt es auf Wunsch vor Ihren Augen. In den kleinen Ateliers im und um den Basar fertigen und reparieren Juweliere noch von Hand. Auf der Tour sind die Goldgassen der Ort, an dem die Gäste sehen, wie Istanbul Gold kauft: für Hochzeiten, Geschenke und als Ersparnis.',
      ],
      zh: [
        '大巴扎的核心是石砌的 bedesten，建于 1455 到 1461 年。从那时起，黄金就在这里买卖。那是一座拱顶大厅，商人把最贵重的货物锁在里面。周围一条街接一条街，全是 kuyumcu（金匠）。这门生意一直没离开过，黄金和珠宝到现在还摆满巴扎六十一条街道里的很多条。',
        '一件金饰的价格，按黄金重量加上工匠的手工费算。您要求的话，店主会当面称给您看。巴扎内外的小作坊里，珠宝匠还在手工做首饰、修首饰。行程走到黄金街，客人能了解伊斯坦布尔人怎么为婚礼、礼物和储蓄买黄金。',
      ],
      tr: [
        "Kapalıçarşı'da altın, çekirdeği olan taş bedestenin 1455–1461'de yükselmesinden beri alınıp satılır; bedesten, tüccarların en kıymetli mallarını kilitlediği kubbeli handır. Çevresinde kuyumcu sokakları büyüdü ve bu ticaret hiç bitmedi: altın ve mücevher, çarşının altmış bir sokağının pek çoğunu hâlâ doldurur.",
        'Bir parça, altın ağırlığı artı ustanın işçiliğiyle fiyatlanır; isterseniz dükkân sahibi önünüzde tartar. Çarşının içindeki ve çevresindeki küçük atölyelerde kuyumcular hâlâ elle üretir ve onarır, turda altın sokaklarında misafirler, İstanbul’un düğün, hediye ve birikim için altını nasıl aldığını görür.',
      ],
      ru: [
       "Золотом на Гранд-базаре торгуют с тех пор, как появилось его ядро: каменный бедестен 1455–1461 годов, сводчатый зал, где купцы запирали самые ценные товары. Вокруг него выросли целые улицы куюмджу, ювелиров, и торговля отсюда никогда не уходила: золото и украшения до сих пор заполняют улицу за улицей, а всего их на базаре шестьдесят одна.",
       "Цена изделия складывается из веса золота и работы мастера, и по вашей просьбе продавец взвесит его прямо при вас. В маленьких ателье на базаре и вокруг него ювелиры до сих пор всё делают и чинят вручную. На туре золотые улицы покажут, как Стамбул покупает золото: на свадьбы, в подарок и как сбережения."
      ],
      "fr": [
       "L'or se négocie au Grand Bazar depuis que son cœur, le bedesten de pierre, s'est élevé en 1455–1461, la halle voûtée où les marchands enfermaient leurs biens les plus précieux. Autour ont poussé des rues entières de kuyumcu, les orfèvres, et le commerce n'est jamais parti : l'or et les bijoux remplissent encore rue après rue des soixante et une rues du bazar.",
       "Une pièce se paie à son poids en or plus le travail de l'artisan, et le boutiquier la pèsera devant vous sur demande. Dans les petits ateliers dans le bazar et autour, les bijoutiers fabriquent et réparent encore à la main ; pendant la visite, les rues de l'or sont l'endroit où les invités voient comment Istanbul achète l'or pour les mariages, les cadeaux et l'épargne."
      ]
    },
  },
  {
    id: 'saffron',
    img: '/img/di-saffron.webp',
    // Wave 9 (theme 9, AI search visibility): cited source, verified
    // live 2026-12-08 (HTTP 200; "150,000" in the body). The article's
    // "well over a hundred thousand flowers per kilogram" traces to it.
    source: {
      url: 'https://en.wikipedia.org/wiki/Saffron',
      text: {
        en: 'Wikipedia: Saffron',
        de: 'Wikipedia: Safran',
        zh: '维基百科：藏红花',
        tr: 'Vikipedi: Safran',
        ru: 'Википедия: Шафран',
        fr: 'Wikipédia : Safran',
      },
    },
    img2: '/img/di-saffron-hands.webp',
    title: {
      en: 'Why is saffron so precious?',
      de: 'Warum ist Safran so kostbar?',
      zh: '藏红花为何如此珍贵？',
      tr: 'Safran neden bu kadar değerli?',
      ru: "Почему шафран так драгоценен?",
      "fr": "Pourquoi le safran est-il si précieux ?"
    },
    teaser: {
      en: 'Three red threads in every flower, gathered by hand.',
      de: 'Drei rote Fäden in jeder Blüte, von Hand geerntet.',
      zh: '每朵花只有三根红色花丝，全靠手工采摘。',
      tr: 'Her çiçekte üç kırmızı tel, hepsi elle toplanır.',
      ru: "Три красные нити в каждом цветке, собранные вручную.",
      "fr": "Trois fils rouges dans chaque fleur, cueillis à la main."
    },
    seoTitle: {
      en: 'Saffron: The Spice of Safranbolu | Discover Istanbul',
      de: 'Safran: Das Gewürz von Safranbolu | Istanbul entdecken',
      zh: '藏红花：萨夫兰博卢的香料 | 探索伊斯坦布尔',
      tr: "Safran: Safranbolu'nun Baharatı | İstanbul'u Keşfedin",
      ru: "Шафран: специя Сафранболу | Открыть Стамбул",
      "fr": "Safran : l'épice de Safranbolu | Découvrir Istanbul"
    },
    seoDesc: {
      en: 'Saffron explained: three hand-picked threads per crocus flower, a harvest of patience, and the Black Sea town of Safranbolu that carries its name.',
      de: 'Safran erklärt: drei handgepflückte Fäden pro Krokusblüte, eine Ernte der Geduld, und die Schwarzmeerstadt Safranbolu, die seinen Namen trägt.',
      zh: '藏红花详解：每朵番红花只有三根花丝，全靠手工采摘，采收很费耐心。还有一座以它命名的黑海小镇，萨夫兰博卢。',
      tr: "Safran: her çiğdem çiçeğinde elle toplanan üç tel, sabır isteyen bir hasat ve adını ondan alan Karadeniz kasabası Safranbolu.",
      ru: "Шафран: всего три нити с каждого цветка крокуса, и все собраны вручную. Урожай терпения и черноморский город Сафранболу, который носит его имя.",
      "fr": "Le safran expliqué : trois fils cueillis à la main par fleur de crocus, une récolte de patience, et la ville de la mer Noire, Safranbolu, qui porte son nom."
    },
    body: {
      en: [
        'Saffron is the dried red stigma of a small purple crocus. Each flower offers just three threads, and they must be picked by hand, so it takes well over a hundred thousand flowers to make a single kilogram, which is why saffron ranks among the most expensive spices on earth.',
        'In Türkiye, saffron belongs to Safranbolu, the Black Sea town that takes its name from the flower and still gathers the harvest each autumn. A pinch is enough: it perfumes rice and desserts with a deep gold colour and a honeyed, earthy scent.',
        'At the Spice Bazaar, guests see the real threads up close, and learn how to tell them from the imitations.',
      ],
      de: [
        'Safran ist die getrocknete rote Narbe eines kleinen violetten Krokus. Jede Blüte gibt nur drei Fäden her, und sie müssen von Hand gepflückt werden, für ein einziges Kilogramm braucht es weit über hunderttausend Blüten. Darum zählt Safran zu den teuersten Gewürzen der Welt.',
        'In der Türkei gehört Safran zu Safranbolu, der Schwarzmeerstadt, die ihren Namen von der Blüte trägt und die Ernte bis heute jeden Herbst einbringt. Eine Prise genügt: Sie gibt Reis und Desserts eine tiefe Goldfarbe und einen honigartigen, erdigen Duft.',
        'Im Gewürzbasar sehen Gäste die echten Fäden aus der Nähe, und lernen, sie von Imitationen zu unterscheiden.',
      ],
      zh: [
        '藏红花取自紫色小番红花的红色柱头，晒干而成。每朵花只有三根花丝，必须手工采摘。凑齐一公斤，要十几万朵花。它是世界上最贵的香料之一，原因就在这里。',
        '在土耳其，说到藏红花就想到萨夫兰博卢。这座黑海小镇以这种花命名，到现在每年秋天还在采收。只要一小撮，就能把米饭和甜点染成深金色，带一点蜜一样的泥土香。',
        '在香料巴扎，客人可以近距离看真正的花丝，也能学会怎么分辨假货。',
      ],
      tr: [
        'Safran, küçük mor bir çiğdemin kurutulmuş kırmızı tepeciğidir. Her çiçek yalnızca üç tel verir ve bunlar elle toplanmak zorundadır; tek bir kilo için yüz binden fazla çiçek gerekir. Safranın dünyanın en pahalı baharatları arasında olmasının sebebi budur.',
        "Türkiye'de safran, adını bu çiçekten alan ve hasadı hâlâ her sonbahar toplayan Karadeniz kasabası Safranbolu'nundur. Bir tutamı yeter: pilava ve tatlılara derin bir altın rengi ve balımsı, topraksı bir koku verir.",
        "Mısır Çarşısı'nda misafirler gerçek telleri yakından görür, taklitlerinden nasıl ayırt edileceğini de öğrenir.",
      ],
      ru: [
       "Шафран: это высушенные красные рыльца маленького фиолетового крокуса. Каждый цветок даёт всего три нити, и собирать их нужно вручную. На один килограмм уходит заметно больше ста тысяч цветков, поэтому шафран и входит в число самых дорогих специй на земле.",
       "В Турции шафран связан с Сафранболу, черноморским городом, который получил имя от этого цветка и до сих пор собирает урожай каждую осень. Щепотки хватает: она даёт рису и десертам глубокий золотой цвет и медовый, землистый аромат.",
       "На Египетском базаре гости увидят настоящие нити вблизи и научатся отличать их от подделок."
      ],
      "fr": [
       "Le safran est le stigmate rouge séché d'un petit crocus violet. Chaque fleur n'offre que trois fils, et il faut les cueillir à la main, si bien qu'il faut bien plus de cent mille fleurs pour faire un seul kilogramme, ce qui explique pourquoi le safran compte parmi les épices les plus chères du monde.",
       "En Turquie, le safran appartient à Safranbolu, la ville de la mer Noire qui tire son nom de la fleur et qui récolte encore chaque automne. Une pincée suffit : il parfume le riz et les desserts d'une couleur dorée profonde et d'un parfum miellé et terreux.",
       "Au Marché aux épices, les invités voient les vrais fils de près, et apprennent à les distinguer des imitations."
      ]
    },
  },
  {
    id: 'bazaar-spices',
    img: '/img/di-spices.webp',
    // Wave 9 (theme 9, AI search visibility): cited source, read in
    // full live 2026-12-08. It says construction began in the last
    // months of 1660 after the Great Fire, the New Mosque completed
    // 1660-1665; the article's "opened in 1664" is the commonly
    // published date and does not contradict it, so the text stands.
    source: {
      url: 'https://en.wikipedia.org/wiki/Spice_Bazaar',
      text: {
        en: 'Wikipedia: Spice Bazaar',
        de: 'Wikipedia: Gewürzbasar',
        zh: '维基百科：香料巴扎',
        tr: 'Vikipedi: Mısır Çarşısı',
        ru: 'Википедия: Египетский базар',
        fr: 'Wikipédia : Marché aux épices',
      },
    },
    img2: '/img/di-spices-scale.webp',
    title: {
      en: 'What are the spice mounds of the bazaars?',
      de: 'Was sind die Gewürzhügel der Basare?',
      zh: '巴扎里的香料堆是什么？',
      tr: 'Çarşıların baharat tepeleri nedir?',
      ru: "Что такое горки специй на базарах?",
      "fr": "Que sont les monticules d'épices des bazars ?"
    },
    teaser: {
      en: 'Pul biber, sumac, isot: colour first, then the tasting.',
      de: 'Pul Biber, Sumach, Isot: erst die Farbe, dann das Probieren.',
      zh: '辣椒片、漆树粉、isot：先看颜色，再品尝。',
      tr: 'Pul biber, sumak, isot: önce renk, sonra tadım.',
      ru: "Пул бибер, сумах, исот: сначала цвет, потом дегустация.",
      "fr": "Pul biber, sumac, isot : la couleur d'abord, puis la dégustation."
    },
    seoTitle: {
      en: 'Spices of the Bazaars: Pul Biber, Sumac & Isot | Discover Istanbul',
      de: 'Gewürze der Basare: Pul Biber, Sumach & Isot | Istanbul entdecken',
      zh: '巴扎的香料：辣椒片、漆树粉与 isot | 探索伊斯坦布尔',
      tr: "Çarşıların Baharatları: Pul Biber, Sumak ve İsot | İstanbul'u Keşfedin",
      ru: "Специи базаров: пул бибер, сумах и исот | Открыть Стамбул",
      "fr": "Épices des bazars : pul biber, sumac et isot | Découvrir Istanbul"
    },
    seoDesc: {
      en: 'Bazaar spices explained: the colourful mounds of the Spice Bazaar (opened 1664), pul biber, isot, sumac and dried herbs, sold by weight and tasted first.',
      de: 'Basar-Gewürze erklärt: die farbigen Hügel des Gewürzbasars (eröffnet 1664), Pul Biber, Isot, Sumach und getrocknete Kräuter, nach Gewicht verkauft und zuerst probiert.',
      zh: '巴扎香料详解：香料巴扎（1664 年开业）里一堆堆颜色鲜明的香料：辣椒片、isot、漆树粉和干香草，按重量卖，先尝后买。',
      tr: 'Çarşı baharatları: Mısır Çarşısı\u2019nın (1664) rengârenk tepeleri, pul biber, isot, sumak ve kuru otlar; tartıyla satılır, önce tadılır.',
      ru: "Специи базаров: яркие горки Египетского базара (открыт в 1664 году), пул бибер, исот, сумах и сушёные травы. Всё продаётся на вес, а сначала вам дадут попробовать.",
      "fr": "Les épices des bazars expliquées : les monticules colorés du Marché aux épices (ouvert en 1664), pul biber, isot, sumac et herbes séchées, vendus au poids et goûtés d'abord."
    },
    body: {
      en: [
        'The mounds are a spice shop\u2019s wealth, piled into cones: red pul biber flakes, dark isot from Urfa, purple sumac, dried mint and thyme, and teas of a dozen kinds. Their home is the Spice Bazaar, the Mısır Çarşısı, opened in 1664 as part of the New Mosque complex, whose shop rents once paid for the mosque\u2019s upkeep.',
        'Spices here are sold by weight and tasted before buying, a pinch offered on the palm is the shopkeeper\u2019s invitation. The tour\u2019s Spice Bazaar stop is a tasting stop: guests try, compare, and only then decide what goes into the suitcase.',
      ],
      de: [
        'Die Hügel sind der ganze Reichtum eines Gewürzgeschäfts, zu Kegeln aufgehäuft: rote Pul-Biber-Flocken, dunkler Isot aus Urfa, violetter Sumach, getrocknete Minze und Thymian und Tees in einem Dutzend Sorten. Ihr Zuhause ist der Gewürzbasar, der Mısır Çarşısı, 1664 als Teil des Komplexes der Neuen Moschee eröffnet. Seine Ladenmieten zahlten einst den Unterhalt der Moschee.',
        'Gewürze werden hier nach Gewicht verkauft und vor dem Kauf probiert, eine Prise auf der Handfläche ist die Einladung des Händlers. Der Halt im Gewürzbasar ist auf der Tour ein Probier-Halt: Die Gäste kosten, vergleichen und entscheiden erst dann, was in den Koffer kommt.',
      ],
      zh: [
        '香料堆是香料店的招牌，堆成一个个圆锥：红色的辣椒片、乌尔法的深色 isot、紫色漆树粉、干薄荷和百里香，还有十几种茶。它们都在香料巴扎，也就是 Mısır Çarşısı。巴扎 1664 年开业，是新清真寺建筑群的一部分，当年店铺的租金用来维护清真寺。',
        '这里的香料按重量卖，买前可以先尝。店主把一小撮放在您手心，就是请您尝的意思。行程里香料巴扎这一站就是品尝站，客人先尝、再比，最后决定买什么带走。',
      ],
      tr: [
        "Tepeler, bir baharatçının servetidir; koniler hâlinde yığılır: kırmızı pul biber, Urfa'nın koyu isotu, mor sumak, kuru nane ve kekik, bir düzine çeşit çay. Bu tepelerin evi Mısır Çarşısı'dır: 1664'te Yeni Cami külliyesinin parçası olarak açıldı, dükkân kiraları bir zamanlar caminin bakımını karşılardı.",
        "Baharat burada tartıyla satılır, almadan önce tadılır; avuca uzatılan bir tutam, dükkân sahibinin davetidir. Turun Mısır Çarşısı durağı bir tadım durağıdır: misafirler tadar, karşılaştırır, bavula ne gireceğine ancak ondan sonra karar verir.",
      ],
      ru: [
       "Горки: богатство лавки специй, насыпанное конусами. Красные хлопья пул бибер, тёмный исот из Урфы, фиолетовый сумах, сушёная мята и тимьян, чаи дюжины видов. Их дом: Египетский базар, Мысыр Чаршысы. Его открыли в 1664 году как часть комплекса Новой мечети, а арендная плата лавок когда-то шла на содержание мечети.",
       "Специи здесь продают на вес и перед покупкой дают попробовать: щепотка на ладони: приглашение продавца. Остановка тура на Египетском базаре как раз дегустационная: гости пробуют, сравнивают и только потом решают, что полетит в чемодане домой."
      ],
      "fr": [
       "Les monticules sont la richesse d'une boutique d'épices, empilés en cônes : flocons rouges de pul biber, isot sombre d'Urfa, sumac pourpre, menthe et thym séchés, et des thés d'une douzaine de sortes. Leur maison est le Marché aux épices, le Mısır Çarşısı, ouvert en 1664 comme partie du complexe de la Mosquée neuve, dont les loyers des boutiques payaient autrefois l'entretien de la mosquée.",
       "Ici, les épices se vendent au poids et se goûtent avant l'achat ; une pincée offerte sur la paume est l'invitation du boutiquier. L'arrêt au Marché aux épices pendant la visite est un arrêt de dégustation : les invités goûtent, comparent, et décident seulement ensuite ce qui part dans la valise."
      ]
    },
  },
  {
    id: 'turkish-baklava',
    img: '/img/di-baklava.webp',
    // Wave 9 (theme 9, AI search visibility): cited source, verified
    // live 2026-12-08 (HTTP 200; "Gaziantep" in the body). The
    // article's Gaziantep origin facts trace to this page.
    source: {
      url: 'https://en.wikipedia.org/wiki/Baklava',
      text: {
        en: 'Wikipedia: Baklava',
        de: 'Wikipedia: Baklava',
        zh: '维基百科：果仁蜜饼',
        tr: 'Vikipedi: Baklava',
        ru: 'Википедия: Пахлава',
        fr: 'Wikipédia : Baklava',
      },
    },
    img2: '/img/di-baklava-tray.webp',
    title: {
      en: 'What is Turkish baklava?',
      de: 'Was ist türkische Baklava?',
      zh: '什么是土耳其果仁蜜饼？',
      tr: 'Türk baklavası nedir?',
      ru: "Что такое турецкая пахлава?",
      "fr": "Qu'est-ce que le baklava turc ?"
    },
    teaser: {
      en: "Forty layers of filo, pistachio and syrup: the sultan's dessert.",
      de: 'Vierzig Schichten Filoteig, Pistazie und Sirup: das Dessert des Sultans.',
      zh: '四十层酥皮、开心果与糖浆：苏丹的甜点。',
      tr: 'Kırk kat yufka, fıstık ve şerbet: sultanın tatlısı.',
      ru: "Сорок слоёв фило, фисташка и сироп: десерт султана.",
      "fr": "Quarante couches de filo, de pistache et de sirop : le dessert du sultan."
    },
    seoTitle: {
      en: 'What Is Turkish Baklava? | Discover Istanbul',
      de: 'Was ist türkische Baklava? | Istanbul entdecken',
      zh: '什么是土耳其果仁蜜饼？| 探索伊斯坦布尔',
      tr: "Türk Baklavası Nedir? | İstanbul'u Keşfedin",
      ru: "Что такое турецкая пахлава? | Открыть Стамбул",
      "fr": "Qu'est-ce que le baklava turc ? | Découvrir Istanbul"
    },
    seoDesc: {
      en: "Baklava explained: paper-thin filo, pistachio and syrup, perfected in the Ottoman palace kitchens, and why Gaziantep's version is the most prized.",
      de: 'Baklava erklärt: hauchdünner Filoteig, Pistazie und Sirup, vollendet in den Küchen des osmanischen Palastes, und warum die Version aus Gaziantep als die beste gilt.',
      zh: '果仁蜜饼详解：薄得像纸的酥皮、开心果和糖浆。它在奥斯曼宫廷厨房里做到了最好。这一篇也讲加济安泰普的版本为什么最有名。',
      tr: "Baklava: incecik yufka, fıstık ve şerbet. Osmanlı saray mutfağında bugünkü hâlini aldı; Gaziantep'inkinin neden en makbulü olduğunu da anlatıyoruz.",
      ru: "Пахлава: тончайшее, как бумага, тесто фило, фисташка и сироп. Рецепт довели до совершенства в дворцовых кухнях османов, а самой ценной считается пахлава из Газиантепа.",
      "fr": "Le baklava expliqué : un filo fin comme du papier, de la pistache et du sirop, perfectionné dans les cuisines du palais ottoman, et pourquoi la version de Gaziantep est la plus prisée."
    },
    body: {
      en: [
        'Layers of paper-thin filo pastry are brushed with butter, scattered with crushed pistachio or walnut, baked until crisp and soaked in a light syrup. The top shatters; beneath, it stays tender, sweet, but never heavy when it is made well.',
        "Baklava was perfected in the palace kitchens of the Ottoman sultans in Istanbul. The most prized version comes from Gaziantep in the southeast, a city famous for its vivid green pistachios. Baklava lovers judge a shop by the colour of its crumb.",
      ],
      de: [
        'Hauchdünne Filoteigblätter werden mit Butter bestrichen, mit zerstoßener Pistazie oder Walnuss bestreut, knusprig gebacken und in leichtem Sirup getränkt. Oben zersplittert sie, unten bleibt sie zart, süß, aber nie schwer, wenn sie gut gemacht ist.',
        'Zur Vollendung gebracht wurde die Baklava in den Palastküchen der osmanischen Sultane in Istanbul. Die begehrteste Version stammt aus Gaziantep im Südosten, berühmt für seine leuchtend grünen Pistazien. Kenner beurteilen ein Geschäft an der Farbe der Füllung.',
      ],
      zh: [
        '酥皮薄得像纸，一层层刷上黄油，撒上碎开心果或核桃，烤到酥脆，再浸进清淡的糖浆。表面一咬就碎，里面还是软的。做得好，甜但不腻。',
        '果仁蜜饼是在伊斯坦布尔奥斯曼苏丹的宫廷厨房里做到最好的。最有名的版本来自东南部的加济安泰普，那里的开心果颜色鲜绿。懂行的人看一眼馅料的颜色，就知道一家店做得怎么样。',
      ],
      tr: [
        'İncecik yufka katları tereyağıyla yağlanır, dövülmüş fıstık ya da ceviz serpilir, çıtır çıtır kızartılıp hafif bir şerbete batırılır. Üstü dağılır, altı yumuşak kalır, iyi yapıldığında tatlıdır ama asla ağır değildir.',
        "Baklava, İstanbul'da Osmanlı sultanlarının saray mutfağında bugünkü hâlini aldı. En makbulü, canlı yeşil fıstığıyla ünlü Gaziantep'ten gelir; baklava meraklıları bir dükkânı içinin renginden tanır.",
      ],
      ru: [
       "Слои тончайшего, как бумага, теста фило смазывают маслом, посыпают дроблёной фисташкой или грецким орехом, запекают до хруста и пропитывают лёгким сиропом. Сверху пахлава крошится, а внутри остаётся нежной. Сладкая, но, если сделана хорошо, совсем не тяжёлая.",
       "Пахлаву довели до совершенства в дворцовых кухнях османских султанов в Стамбуле. Самая ценимая версия родом из Газиантепа на юго-востоке, города, знаменитого ярко-зелёными фисташками. Любители пахлавы судят о лавке по цвету её крошки."
      ],
      "fr": [
       "Des couches de pâte filo fine comme du papier sont badigeonnées de beurre, parsemées de pistache ou de noix concassée, cuites jusqu'à devenir croustillantes et trempées dans un sirop léger. Le dessus se brise ; en dessous, il reste tendre, doux, mais jamais lourd quand il est bien fait.",
       "Le baklava a été perfectionné dans les cuisines du palais des sultans ottomans à Istanbul. La version la plus prisée vient de Gaziantep, dans le sud-est, une ville célèbre pour ses pistaches d'un vert vif. Les amateurs de baklava jugent une boutique à la couleur de sa mie."
      ]
    },
  },
  {
    id: 'turkish-coffee',
    img: '/img/di-coffee.webp',
    // Wave 9 (theme 9, AI search visibility): cited source, verified
    // live 2026-12-08 (HTTP 200). The article's UNESCO 2013
    // inscription claim traces to this listing; the URL is the shared
    // constant in data/links.ts.
    source: {
      url: UNESCO_COFFEE_ICH_URL,
      text: {
        en: 'UNESCO Intangible Cultural Heritage: Turkish coffee culture and tradition',
        de: 'UNESCO Immaterielles Kulturerbe: Türkische Kaffeekultur',
        zh: '联合国教科文组织非物质文化遗产：土耳其咖啡文化',
        tr: 'UNESCO Somut Olmayan Kültürel Miras: Türk kahvesi kültürü',
        ru: 'Нематериальное культурное наследие ЮНЕСКО: культура турецкого кофе',
        fr: 'Patrimoine culturel immatériel de l’UNESCO : culture du café turc',
      },
    },
    img2: '/img/di-coffee-sand.webp',
    title: {
      en: 'What makes Turkish coffee different?',
      de: 'Was macht türkischen Kaffee anders?',
      zh: '土耳其咖啡有何不同？',
      tr: 'Türk kahvesini farklı kılan ne?',
      ru: "Чем турецкий кофе отличается от другого?",
      "fr": "Qu'est-ce qui rend le café turc différent ?"
    },
    teaser: {
      en: 'Slow-brewed in a copper cezve: thick, intense, unfiltered.',
      de: 'Langsam im Kupfer-Cezve gekocht: stark, intensiv, ungefiltert.',
      zh: '在铜壶 cezve 中慢煮：浓厚、强烈、不滤渣。',
      tr: 'Bakır cezvede ağır ağır: yoğun, köpüklü, telvesiyle.',
      ru: "Медленно сваренный в медной джезве: густой, интенсивный, нефильтрованный.",
      "fr": "Préparé lentement dans un cezve en cuivre : épais, intense, non filtré."
    },
    seoTitle: {
      en: 'Turkish Coffee: The Cezve and the Ritual | Discover Istanbul',
      de: 'Türkischer Kaffee: Cezve und Ritual | Istanbul entdecken',
      zh: '土耳其咖啡：铜壶与仪式 | 探索伊斯坦布尔',
      tr: "Türk Kahvesi: Cezve ve Ritüel | İstanbul'u Keşfedin",
      ru: "Турецкий кофе: джезве и ритуал | Открыть Стамбул",
      "fr": "Café turc : le cezve et le rituel | Découvrir Istanbul"
    },
    seoDesc: {
      en: 'Turkish coffee explained: finely ground, simmered in a cezve, served unfiltered, and why UNESCO listed its culture as Intangible Cultural Heritage in 2013.',
      de: 'Türkischer Kaffee erklärt: fein gemahlen, im Cezve gekocht, ungefiltert serviert, und warum die UNESCO seine Kultur 2013 in die Liste des immateriellen Kulturerbes aufnahm.',
      zh: '土耳其咖啡详解：咖啡磨得极细，在 cezve 里慢煮，不滤渣直接上桌。还有联合国教科文组织为什么在 2013 年把土耳其咖啡文化列入非物质文化遗产名录。',
      tr: "Türk kahvesi: incecik öğütülür, cezvede pişer, telvesiyle sunulur. UNESCO'nun 2013'te kültürünü neden Somut Olmayan Kültürel Miras listesine aldığını da anlatıyoruz.",
      ru: "Турецкий кофе мелют очень мелко, варят в джезве и подают нефильтрованным. А ещё о том, почему в 2013 году ЮНЕСКО внесла его культуру в список нематериального культурного наследия.",
      "fr": "Le café turc expliqué : finement moulu, mijoté dans un cezve, servi non filtré, et pourquoi l'UNESCO a inscrit sa culture au patrimoine culturel immatériel en 2013."
    },
    body: {
      en: [
        'The coffee is ground to a powder, simmered slowly with water in a small copper pot called a cezve, and poured unfiltered into a tiny cup, where the grounds settle. The result is thick and intense, and it is always served with something sweet beside it.',
        'Coffee houses spread across Istanbul from the 16th century onward, and the ritual around the drink runs deep, in 2013 UNESCO added Turkish coffee culture to its Intangible Cultural Heritage list.',
        'On the tour, the bazaar stops are where guests meet the real thing, coffee fresh from the cezve, with a piece of lokum on the side.',
      ],
      de: [
        'Der Kaffee wird zu Pulver gemahlen, mit Wasser in einem kleinen Kupfertopf, dem Cezve, langsam gekocht und ungefiltert in eine winzige Tasse gegossen, wo sich der Satz absetzt. Das Ergebnis ist dick und intensiv, und es gibt immer etwas Süßes dazu.',
        'Kaffeehäuser verbreiteten sich ab dem 16. Jahrhundert in ganz Istanbul, und das Ritual rund um das Getränk sitzt tief. 2013 nahm die UNESCO die türkische Kaffeekultur in ihre Liste des immateriellen Kulturerbes auf.',
        'Auf der Tour erleben Gäste an den Basar-Stationen das Original, Kaffee frisch aus dem Cezve, mit einem Stück Lokum daneben.',
      ],
      zh: [
        '咖啡豆磨成粉，在一只叫 cezve 的小铜壶里加水慢煮，然后不滤渣，直接倒进小杯，让咖啡渣沉在杯底。味道很浓，旁边总要配一点甜的。',
        '咖啡馆从 16 世纪起遍布伊斯坦布尔，围着这杯咖啡有一套老规矩。2013 年，联合国教科文组织把土耳其咖啡文化列入非物质文化遗产名录。',
        '行程停在巴扎时，客人可以尝一杯刚用 cezve 煮好的咖啡，旁边配一块土耳其软糖。',
      ],
      tr: [
        'Kahve toz hâline gelene kadar öğütülür, cezve denen küçük bakır kapta suyla ağır ağır pişirilir ve telvesiyle küçücük fincana konur; telve dibe çöker. Sonuç yoğun ve güçlüdür; yanında her zaman tatlı bir şey ikram edilir.',
        "Kahvehaneler 16. yüzyıldan itibaren İstanbul'a yayıldı, içeceğin etrafındaki ritüel de kökleşti. UNESCO, 2013'te Türk kahvesi kültürünü Somut Olmayan Kültürel Miras listesine aldı.",
        'Turda çarşı duraklarında gerçeğini tadarsınız: cezveden taze kahve, yanında bir parça lokum.',
      ],
      ru: [
       "Кофе мелют в порошок, медленно варят с водой в маленькой медной джезве и нефильтрованным наливают в крошечную чашку, где оседает гуща. Получается густой, насыщенный напиток, и к нему всегда подают что-нибудь сладкое.",
       "Кофейни распространялись по Стамбулу начиная с XVI века, а ритуал вокруг напитка уходит корнями глубоко. В 2013 году ЮНЕСКО добавила культуру турецкого кофе в свой список нематериального культурного наследия.",
       "На туре остановка на базарах: место, где гости пробуют настоящий кофе, прямо из джезвы и с кусочком лукума рядом."
      ],
      "fr": [
       "Le café est moulu en poudre, mijoté lentement avec de l'eau dans un petit pot en cuivre appelé cezve, et versé non filtré dans une minuscule tasse, où le marc se dépose. Le résultat est épais et intense, et il est toujours servi avec quelque chose de sucré à côté.",
       "Les cafés se sont répandus dans tout Istanbul à partir du XVIe siècle, et le rituel autour de la boisson est profond ; en 2013, l'UNESCO a ajouté la culture du café turc à sa liste du patrimoine culturel immatériel.",
       "Pendant la visite, les arrêts dans les bazars sont l'endroit où les invités rencontrent le vrai café, frais du cezve, avec un morceau de loukoum à côté."
      ]
    },
  },
  {
    id: 'turkish-delight',
    img: '/img/di-turkish-delight.webp',
    // Wave 9 (theme 9, AI search visibility): cited source, verified
    // live 2026-12-08 (HTTP 200; "Bekir" in the body). The article's
    // Hacı Bekir origin facts trace to this page.
    source: {
      url: 'https://en.wikipedia.org/wiki/Turkish_delight',
      text: {
        en: 'Wikipedia: Turkish delight',
        de: 'Wikipedia: Turkish Delight',
        zh: '维基百科：土耳其软糖',
        tr: 'Vikipedi: Lokum',
        ru: 'Википедия: Лукум',
        fr: 'Wikipédia : Loukoum',
      },
    },
    img2: '/img/di-lokum-box.webp',
    title: {
      en: 'What is Turkish delight (lokum)?',
      de: 'Was ist Turkish Delight (Lokum)?',
      zh: '什么是土耳其软糖（lokum）？',
      tr: 'Lokum nedir?',
      ru: "Что такое лукум (Turkish delight)?",
      "fr": "Qu'est-ce que le loukoum ?"
    },
    teaser: {
      en: 'Soft, jewel-like cubes: the sweet Istanbul gave the world.',
      de: 'Weiche, juwelenartige Würfel: die Süßigkeit, die Istanbul der Welt schenkte.',
      zh: '柔软如宝石的方块：伊斯坦布尔送给世界的甜点。',
      tr: "Yumuşacık, mücevher gibi küpler: İstanbul'un dünyaya armağanı.",
      ru: "Мягкие кубики, похожие на драгоценные камни: сладость, которую Стамбул подарил миру.",
      "fr": "Des cubes tendres, comme des joyaux : le bonbon qu'Istanbul a donné au monde."
    },
    seoTitle: {
      en: "Turkish Delight (Lokum): Hacı Bekir's Sweet | Discover Istanbul",
      de: 'Turkish Delight (Lokum): Hacı Bekirs Süßigkeit | Istanbul entdecken',
      zh: '土耳其软糖（lokum）：哈吉·贝基尔的甜点 | 探索伊斯坦布尔',
      tr: "Lokum: Hacı Bekir'in Tatlısı | İstanbul'u Keşfedin",
      ru: "Лукум (Turkish delight): сладость Хаджи Бекира | Открыть Стамбул",
      "fr": "Loukoum : le bonbon de Hacı Bekir | Découvrir Istanbul"
    },
    seoDesc: {
      en: 'Lokum explained: rosewater, mastic and pomegranate cubes that took shape in Istanbul in the late 18th century, in the shop of the confectioner Hacı Bekir.',
      de: 'Lokum erklärt: Würfel mit Rosenwasser, Mastix und Granatapfel, die im späten 18. Jahrhundert in Istanbul Form annahmen, im Geschäft des Zuckerbäckers Hacı Bekir.',
      zh: '软糖详解：用玫瑰水、乳香或石榴调味的方块。它在 18 世纪末的伊斯坦布尔成形，出自糖果师哈吉·贝基尔的店。',
      tr: "Lokum: gül suyu, sakız ve nar aromalı küpler; 18. yüzyılın sonlarında İstanbul'da, şekerci Hacı Bekir'in dükkânında bugünkü hâlini aldı.",
      ru: "Лукум: кубики с розовой водой, мастикой и гранатом. Свою форму он принял в Стамбуле в конце XVIII века, в магазине кондитера Хаджи Бекира.",
      "fr": "Le loukoum expliqué : des cubes à l'eau de rose, au mastic et à la grenade, qui ont pris forme à Istanbul à la fin du XVIIIe siècle, dans la boutique du confiseur Hacı Bekir."
    },
    body: {
      en: [
        'Lokum is a soft, jewel-like sweet: a gently set gel dusted with powdered sugar, flavoured with rosewater, mastic or pomegranate, often studded with nuts. The texture is the whole point, tender, chewy, and slowly melting.',
        'It took its modern form in Istanbul in the late 18th century, in the shop of Hacı Bekir, the confectioner whose name is still linked to it. Travellers carried boxes of it home, and the world learned its name in English: Turkish delight.',
        "In the Spice Bazaar, the tour's tasting stop lets guests try lokum as it should be, fresh, soft, and cut to order.",
      ],
      de: [
        'Lokum ist eine weiche Süßigkeit, die aussieht wie kleine Juwelen: ein zart gesetztes Gelee, mit Puderzucker bestäubt, aromatisiert mit Rosenwasser, Mastix oder Granatapfel, oft mit Nüssen. Alles ist die Konsistenz: zart, kaubar, langsam schmelzend.',
        'Seine moderne Form erhielt Lokum im späten 18. Jahrhundert in Istanbul, im Geschäft von Hacı Bekir, dem Zuckerbäcker, dessen Name bis heute damit verbunden ist. Reisende trugen es in Schachteln nach Hause, und die Welt lernte es als Turkish Delight kennen.',
        'Im Gewürzbasar probieren Gäste auf der Tour Lokum so, wie es sein soll, frisch, weich und auf Wunsch geschnitten.',
      ],
      zh: [
        '软糖是一种软软的甜点，像宝石一样。凝固的胶体裹上糖粉，用玫瑰水、乳香或石榴调味，里面常有坚果。吃的就是口感：软，有嚼劲，在嘴里慢慢化开。',
        '它在 18 世纪末的伊斯坦布尔成形，出自糖果师哈吉·贝基尔的店，他的名字到现在还和软糖连在一起。旅行者一盒盒把它带回家，英语世界就记住了这个名字：Turkish delight。',
        '在香料巴扎的品尝站，客人能尝到软糖该有的样子：新鲜、柔软、现切现包。',
      ],
      tr: [
        'Lokum yumuşak, mücevher gibi bir tatlıdır: pudra şekerine bulanmış, gül suyu, sakız ya da narla aromalandırılmış, çoğu zaman fındık fıstıklı, nazikçe tutmuş bir pelte. Bütün mesele kıvamındadır: yumuşak, çiğnenebilir, ağızda yavaşça eriyen.',
        "Bugünkü hâlini 18. yüzyılın sonlarında İstanbul'da, adı hâlâ onunla anılan şekerci Hacı Bekir'in dükkânında aldı. Yolcular kutu kutu evlerine taşıdı; dünya onu İngilizce adıyla tanıdı: Turkish delight.",
        "Mısır Çarşısı'ndaki tadım durağında lokumu olması gerektiği gibi tadarsınız: taze, yumuşak ve sipariş üzerine kesilmiş.",
      ],
      ru: [
       "Лукум: мягкая сладость, похожая на драгоценный камень. Нежно застывший гель присыпают сахарной пудрой и ароматизируют розовой водой, мастикой или гранатом, а внутрь часто кладут орехи. Главное здесь текстура: нежная, тягучая, медленно тающая.",
       "Современную форму лукум принял в Стамбуле в конце XVIII века, в магазине Хаджи Бекира, кондитера, чьё имя связано с ним до сих пор. Путешественники везли коробки домой, и мир узнал его английское имя: Turkish delight.",
       "На Египетском базаре у тура дегустационная остановка: гости пробуют лукум таким, каким он и должен быть, свежим, мягким и нарезанным при вас."
      ],
      "fr": [
       "Le loukoum est un bonbon tendre, comme un joyau : un gel doucement pris, saupoudré de sucre glace, parfumé à l'eau de rose, au mastic ou à la grenade, souvent parsemé de noix. La texture est tout l'enjeu : tendre, moelleuse, et fondant lentement.",
       "Il a pris sa forme moderne à Istanbul à la fin du XVIIIe siècle, dans la boutique de Hacı Bekir, le confiseur dont le nom lui reste lié. Les voyageurs en rapportaient des boîtes chez eux, et le monde a appris son nom en anglais : Turkish delight.",
       "Au Marché aux épices, l'arrêt de dégustation de la visite permet aux invités de goûter le loukoum comme il doit être : frais, tendre, et coupé à la commande."
      ]
    },
  },
  {
    id: 'turkish-tea',
    img: '/img/di-turkish-tea.webp',
    // Wave 9 (theme 9, AI search visibility): cited source, verified
    // live 2026-12-08 (HTTP 200; "Rize" in the body). The article's
    // Rize tea-growing facts trace to this page.
    source: {
      url: 'https://en.wikipedia.org/wiki/Turkish_tea',
      text: {
        en: 'Wikipedia: Turkish tea',
        de: 'Wikipedia: Türkischer Tee',
        zh: '维基百科：土耳其茶',
        tr: 'Vikipedi: Türk çayı',
        ru: 'Википедия: Турецкий чай',
        fr: 'Wikipédia : Thé turc',
      },
    },
    img2: '/img/di-tea-pour.webp',
    title: {
      en: 'How do the Turks drink their tea?',
      de: 'Wie trinken die Türken ihren Tee?',
      zh: '土耳其人如何喝茶？',
      tr: 'Türkler çayını nasıl içer?',
      ru: "Как турки пьют свой чай?",
      "fr": "Comment les Turcs boivent-ils leur thé ?"
    },
    teaser: {
      en: 'Strong, in a tulip glass, all day long.',
      de: 'Stark, im Tulpenglas, den ganzen Tag.',
      zh: '浓烈，用郁金香杯，从早喝到晚。',
      tr: 'Demli, ince belli bardakta, gün boyu.',
      ru: "Крепкий, в стакане-тюльпане, весь день напролёт.",
      "fr": "Fort, dans un verre en forme de tulipe, toute la journée."
    },
    seoTitle: {
      en: 'Turkish Tea: The Tulip Glass Ritual | Discover Istanbul',
      de: 'Türkischer Tee: Das Ritual im Tulpenglas | Istanbul entdecken',
      zh: '土耳其茶：郁金香杯的仪式 | 探索伊斯坦布尔',
      tr: "Türk Çayı: İnce Belli Bardak Ritüeli | İstanbul'u Keşfedin",
      ru: "Турецкий чай: ритуал стакана-тюльпана | Открыть Стамбул",
      "fr": "Thé turc : le rituel du verre en tulipe | Découvrir Istanbul"
    },
    seoDesc: {
      en: "Turkish tea explained: brewed in a stacked çaydanlık, poured into a tulip-shaped glass, grown around Rize, the drink that keeps Türkiye's day moving.",
      de: 'Türkischer Tee erklärt: im gestapelten Çaydanlık gebrüht, ins Tulpenglas gegossen, angebaut rund um Rize, das Getränk, das den türkischen Tag in Gang hält.',
      zh: '土耳其茶详解：用双层茶壶 çaydanlık 冲泡，倒进郁金香形玻璃杯，茶叶产自里泽周边。这是土耳其人一天离不开的饮品。',
      tr: "Türk çayı: çaydanlıkta demlenir, ince belli bardağa konur, Rize çevresinde yetişir; Türkiye'de günü döndüren içecek.",
      ru: "Турецкий чай заваривают в двухъярусном чайданлыке и наливают в стакан в форме тюльпана. Лист выращивают вокруг Ризе, а сам напиток держит в движении весь день Турции.",
      "fr": "Le thé turc expliqué : préparé dans un çaydanlık à deux étages, versé dans un verre en forme de tulipe, cultivé autour de Rize, la boisson qui fait avancer la journée de la Turquie."
    },
    body: {
      en: [
        'Turkish tea is made in a stacked double pot, the çaydanlık, water boiling below, strong tea steeping above, then poured into a small tulip-shaped glass and topped up with hot water to each drinker\u2019s taste. No milk; sugar cubes only, if any.',
        'Most of the leaf grows around Rize, on the rainy Black Sea coast. Tea is the rhythm of the day in Türkiye, offered in shops, bazaars, offices and on ferries, and refusing a glass is harder than accepting one.',
      ],
      de: [
        'Türkischer Tee wird in einem gestapelten Doppeltopf gebrüht, dem Çaydanlık: Unten kocht Wasser, oben zieht starker Tee. Dann wird er in ein kleines Tulpenglas gegossen und nach Geschmack mit heißem Wasser aufgefüllt. Keine Milch, höchstens Zuckerwürfel.',
        'Der größte Teil des Tees wächst rund um Rize an der regnerischen Schwarzmeerküste. Tee ist der Rhythmus des Tages in der Türkei, angeboten in Geschäften, Basaren, Büros und auf Fähren, und ein Glas abzulehnen ist schwerer, als es anzunehmen.',
      ],
      zh: [
        '土耳其茶用 çaydanlık 冲泡，这是一种双层茶壶：下层烧水，上层是浓茶。倒进小巧的郁金香形玻璃杯，再按个人口味加热水稀释。不加奶，最多加方糖。',
        '大部分茶叶产自多雨的黑海沿岸城市里泽周边。茶就是土耳其日常的节奏。商店、巴扎、办公室和渡轮上都有人请您喝茶。拒绝一杯茶，比接受一杯还难。',
      ],
      tr: [
        'Türk çayı, üst üste oturan çaydanlıkta demlenir: altta su kaynar, üstte dem yoğunlaşır; sonra ince belli bardağa konur ve herkesin zevkine göre sıcak suyla açılır. Süt yok; istenirse sadece kesme şeker.',
        "Yaprağın çoğu, yağmurlu Karadeniz kıyısındaki Rize çevresinde yetişir. Çay, Türkiye'de günün ritmidir: dükkânlarda, çarşılarda, ofislerde ve vapurlarda ikram edilir; bir bardağı geri çevirmek, kabul etmekten zordur.",
      ],
      ru: [
       "Турецкий чай готовят в двухъярусном чайнике, чайданлыке: внизу кипит вода, наверху настаивается крепкая заварка. Потом чай наливают в маленький стакан в форме тюльпана и доливают горячей водой по вкусу того, кто пьёт. Молоко не добавляют, а сахар, если и кладут, то в кубиках.",
       "Большую часть листа выращивают вокруг Ризе, на дождливом черноморском побережье. Чай задаёт ритм дня в Турции: его предлагают в магазинах, на базарах, в офисах и на паромах, и отказаться от стакана труднее, чем принять его."
      ],
      "fr": [
       "Le thé turc se prépare dans une double bouilloire empilée, le çaydanlık, l'eau bouillant en bas, le thé fort infusant en haut, puis versé dans un petit verre en forme de tulipe et complété d'eau chaude au goût de chacun. Pas de lait ; des morceaux de sucre seulement, s'il y en a.",
       "La plupart des feuilles poussent autour de Rize, sur la côte pluvieuse de la mer Noire. Le thé est le rythme de la journée en Turquie, offert dans les boutiques, les bazars, les bureaux et sur les ferries, et refuser un verre est plus difficile que de l'accepter."
      ]
    },
  },
  {
    id: 'iskender-and-doner',
    img: '/img/di-iskender.webp',
    // Wave 9 (theme 9, AI search visibility): cited source, read in
    // full live 2026-12-08. Primary source: the family itself, "İskender
    // Efendi opened his first shop in 1867". The article's 1867 origin
    // fact traces to this page.
    source: {
      url: 'https://iskender.com/tarihce/?lang=en',
      text: {
        en: 'Kebapçı İskender: History',
        de: 'Kebapçı İskender: Geschichte',
        zh: 'Kebapçı İskender：历史',
        tr: 'Kebapçı İskender: Tarihçe',
        ru: 'Кебапчи Искендер: история',
        fr: 'Kebapçı İskender : Histoire',
      },
    },
    img2: '/img/di-doner-spit.webp',
    title: {
      en: "İskender and döner: what's the story?",
      de: 'İskender und Döner: Was steckt dahinter?',
      zh: '伊斯肯德尔与 döner：背后有什么故事？',
      tr: 'İskender ve döner: Hikâyesi ne?',
      ru: "Искендер и дёнер: в чём история?",
      "fr": "İskender et döner : quelle est l'histoire ?"
    },
    teaser: {
      en: 'Döner over buttered pide, born in Bursa in 1867.',
      de: 'Döner auf gebuttertem Pide, geboren 1867 in Bursa.',
      zh: '黄油皮塔饼上的 döner，1867 年诞生于布尔萨。',
      tr: 'Tereyağlı pidenin üzerinde döner; 1867, Bursa doğumlu.',
      ru: "Дёнер на пиде с маслом, рождённый в Бурсе в 1867 году.",
      "fr": "Du döner sur un pide beurré, né à Bursa en 1867."
    },
    seoTitle: {
      en: 'İskender & Döner: The Bursa Original | Discover Istanbul',
      de: 'İskender & Döner: Das Original aus Bursa | Istanbul entdecken',
      zh: '伊斯肯德尔与 döner：布尔萨的原创 | 探索伊斯坦布尔',
      tr: "İskender ve Döner: Bursa'nın Klasiği | İstanbul'u Keşfedin",
      ru: "Искендер и дёнер: оригинал из Бурсы | Открыть Стамбул",
      "fr": "İskender et döner : l'original de Bursa | Découvrir Istanbul"
    },
    seoDesc: {
      en: "İskender explained: döner laid over buttered pide with tomato sauce and browned butter, created in Bursa in 1867 by İskender Efendi, Türkiye's most loved plate.",
      de: 'İskender erklärt: Döner auf gebuttertem Pide mit Tomatensauce und gebräunter Butter, 1867 in Bursa von İskender Efendi geschaffen, der beliebteste Teller der Türkei.',
      zh: '伊斯肯德尔详解：döner 铺在黄油皮塔饼上，淋上番茄酱与焦黄油，1867 年由布尔萨的伊斯肯德尔师傅创制：土耳其最受欢迎的一盘菜。',
      tr: "İskender: tereyağlı pidenin üzerinde döner, domates sosu ve kızgın tereyağı; 1867'de Bursa'da İskender Efendi'nin yarattığı, Türkiye'nin en sevilen tabağı.",
      ru: "Искендер: дёнер, выложенный на пиде с маслом, под томатным соусом и топлёным маслом. Блюдо создал в Бурсе в 1867 году Искендер Эфенди, и это самое любимое блюдо Турции.",
      "fr": "L'İskender expliqué : du döner déposé sur un pide beurré avec une sauce tomate et du beurre doré, créé à Bursa en 1867 par İskender Efendi, l'assiette la plus aimée de Turquie."
    },
    body: {
      en: [
        'Döner is seasoned meat stacked on a vertical spit, roasting as it turns, shaved off in thin slices. İskender takes that same döner and lays it over pieces of buttered pide bread, under a ladle of tomato sauce and sizzling browned butter, with a cool spoon of yogurt at the side.',
        'The dish was created in Bursa in 1867 by İskender Efendi, whose family still serves it in the same city. Ask Turks which plate a visitor must try first, and İskender is the answer you will hear most.',
      ],
      de: [
        'Döner ist gewürztes Fleisch, auf einem senkrechten Spieß geschichtet, das sich drehend röstet und in dünnen Scheiben abgeschnitten wird. İskender legt denselben Döner auf Stücke gebutterten Pide-Brots, unter einer Kelle Tomatensauce und brutzelnd gebräunter Butter, mit einem kühlen Löffel Joghurt daneben.',
        'Erfunden wurde das Gericht 1867 in Bursa von İskender Efendi, dessen Familie es bis heute in derselben Stadt serviert. Fragen Sie Türken, welchen Teller ein Besucher zuerst probieren muss, hören Sie am häufigsten: İskender.',
      ],
      zh: [
        'Döner 是把调味肉一层层叠在竖直的烤叉上，边转边烤，再削成薄片。伊斯肯德尔是把同样的 döner 铺在抹了黄油的皮塔饼上，淋上番茄酱和烧热的黄油，旁边配一勺清凉的酸奶。',
        '这道菜是布尔萨的伊斯肯德尔师傅 1867 年创制的，他的家族到现在还在同一座城市经营。问土耳其人，客人最先该尝哪道菜，最常听到的答案就是伊斯肯德尔。',
      ],
      tr: [
        "Döner, dik bir şişe dizilmiş terbiyeli etin döne döne kızarıp ince ince kesilmesidir. İskender, aynı döneri tereyağlı pide parçalarının üzerine yatırır; üstüne domates sosu ve kızgın tereyağı, yanına da serin bir kaşık yoğurt.",
        "Bu yemeği 1867'de Bursa'da İskender Efendi çıkardı; ailesi hâlâ aynı şehirde servis ediyor. Türklere bir misafirin önce hangi tabağı tatması gerektiğini sorun, en çok duyacağınız cevap İskender olur.",
      ],
      ru: [
       "Дёнер: приправленное мясо на вертикальном вертеле. Оно жарится, пока вертел вращается, и срезается тонкими ломтиками. Для искендера тот же дёнер выкладывают на кусочки пиде с маслом, щедро поливают томатным соусом и шипящим топлёным маслом, а рядом кладут прохладную ложку йогурта.",
       "Блюдо создал в Бурсе в 1867 году Искендер Эфенди, и его семья до сих пор подаёт его в том же городе. Спросите турок, какое блюдо гостю стоит попробовать первым, и чаще всего услышите: искендер."
      ],
      "fr": [
       "Le döner est une viande assaisonnée empilée sur une broche verticale, rôtissant pendant qu'elle tourne, tranchée en fines lamelles. L'İskender prend ce même döner et le dépose sur des morceaux de pain pide beurré, sous une louche de sauce tomate et de beurre doré grésillant, avec une cuillerée fraîche de yaourt à côté.",
       "Le plat a été créé à Bursa en 1867 par İskender Efendi, dont la famille le sert encore dans la même ville. Demandez aux Turcs quelle assiette un visiteur doit goûter en premier, et İskender est la réponse que vous entendrez le plus."
      ]
    },
  },
  {
    id: 'ayran',
    img: '/img/di-ayran.webp',
    // Wave 9 (theme 9, AI search visibility): cited source, verified
    // live 2026-12-08 (HTTP 200; "yogurt" in the body). The article's
    // yogurt, water and salt facts trace to this page.
    source: {
      url: 'https://en.wikipedia.org/wiki/Ayran',
      text: {
        en: 'Wikipedia: Ayran',
        de: 'Wikipedia: Ayran',
        zh: '维基百科：咸酸奶',
        tr: 'Vikipedi: Ayran',
        ru: 'Википедия: Айран',
        fr: 'Wikipédia : Ayran',
      },
    },
    img2: '/img/di-ayran-pour.webp',
    title: {
      en: 'What is ayran?',
      de: 'Was ist Ayran?',
      zh: '什么是 ayran（咸酸奶）？',
      tr: 'Ayran nedir?',
      ru: "Что такое айран?",
      "fr": "Qu'est-ce que l'ayran ?"
    },
    teaser: {
      en: 'Yogurt, water and salt: the cool answer to a hot kebab.',
      de: 'Joghurt, Wasser und Salz: die kühle Antwort auf einen heißen Kebab.',
      zh: '酸奶、水和盐：热乎烤肉的清凉搭档。',
      tr: 'Yoğurt, su ve tuz: sıcak kebabın serin cevabı.',
      ru: "Йогурт, вода и соль: прохладный ответ горячему кебабу.",
      "fr": "Yaourt, eau et sel : la réponse fraîche à un kebab chaud."
    },
    seoTitle: {
      en: "Ayran: Türkiye's Yogurt Drink | Discover Istanbul",
      de: 'Ayran: Das Joghurtgetränk der Türkei | Istanbul entdecken',
      zh: 'Ayran：土耳其的酸奶饮品 | 探索伊斯坦布尔',
      tr: "Ayran: Türkiye'nin Yoğurt İçeceği | İstanbul'u Keşfedin",
      ru: "Айран: йогуртовый напиток Турции | Открыть Стамбул",
      "fr": "Ayran : la boisson au yaourt de la Turquie | Découvrir Istanbul"
    },
    seoDesc: {
      en: "Ayran explained: yogurt, water and a pinch of salt, whisked frothy and served ice cold, the everyday drink of the Turkish table, and the kebab's best friend.",
      de: 'Ayran erklärt: Joghurt, Wasser und eine Prise Salz, schaumig geschlagen und eiskalt serviert, das Alltagsgetränk des türkischen Tisches und der beste Freund des Kebabs.',
      zh: 'Ayran 详解：酸奶、水和一撮盐，搅打到起泡，冰镇上桌。它是土耳其餐桌的日常饮品，配烤肉最合适。',
      tr: 'Ayran: yoğurt, su ve bir tutam tuz; köpürene kadar çırpılır, buz gibi servis edilir. Türk sofrasının günlük içeceği, kebabın en iyi dostu.',
      ru: "Айран: йогурт, вода и щепотка соли. Всё взбивают до пены и подают ледяным. Повседневный напиток турецкого стола и лучший друг кебаба.",
      "fr": "L'ayran expliqué : du yaourt, de l'eau et une pincée de sel, fouettés jusqu'à mousser et servis glacés, la boisson quotidienne de la table turque, et le meilleur ami du kebab."
    },
    body: {
      en: [
        'Ayran is only three things, yogurt, water and a pinch of salt, whisked until frothy and served ice cold. That is all it is, and beside a hot, rich kebab it is close to perfect: cool, tangy and cleansing.',
        'It is the everyday drink of the Turkish table, at home and in the humblest lokanta alike, and it is often called the national drink. A copper cup of ayran, foaming at the rim, is a small ceremony in itself.',
      ],
      de: [
        'Ayran besteht aus nur drei Dingen: Joghurt, Wasser und einer Prise Salz, schaumig geschlagen und eiskalt serviert. Das ist alles, und neben einem heißen, kräftigen Kebab ist er nahezu perfekt: kühl, säuerlich und erfrischend.',
        'Er ist das Alltagsgetränk des türkischen Tisches, zu Hause wie in der bescheidensten Lokanta, und wird oft das Nationalgetränk genannt. Ein Kupferbecher Ayran, am Rand schäumend, ist eine kleine Zeremonie für sich.',
      ],
      zh: [
        'Ayran 只有三样东西：酸奶、水和一撮盐，搅打到起泡，冰镇上桌。就这些，但配上滚烫的烤肉正合适：清凉、微酸、解腻。',
        '它是土耳其餐桌的日常饮品，在家吃、在最朴素的小餐馆吃都有，常被称为国民饮料。用铜杯装 ayran，杯口泛着泡沫，这本身就是个小仪式。',
      ],
      tr: [
        'Ayran yalnızca üç şeydir: yoğurt, su ve bir tutam tuz. Köpürene kadar çırpılır, buz gibi servis edilir. Hepsi budur; sıcak ve yağlı bir kebabın yanında neredeyse kusursuzdur: serin, ekşimsi ve ferahlatıcı.',
        "Türk sofrasının, evde de en mütevazı lokantada da günlük içeceğidir ve çoğu zaman millî içecek diye anılır. Kenarı köpüklü bir bakır bardak ayran, başlı başına küçük bir törendir.",
      ],
      ru: [
       "В айране всего три вещи: йогурт, вода и щепотка соли. Всё взбивают до пены и подают ледяным. Это всё, а рядом с горячим, насыщенным кебабом он близок к совершенству: прохладный, кисловатый, освежающий.",
       "Это повседневный напиток турецкого стола, его пьют дома и в самой скромной локанте, а ещё его часто называют национальным напитком. Медная чашка айрана с пеной у краёв: сама по себе маленькая церемония."
      ],
      "fr": [
       "L'ayran, ce ne sont que trois choses : du yaourt, de l'eau et une pincée de sel, fouettés jusqu'à mousser et servis glacés. C'est tout, et à côté d'un kebab chaud et riche, il est proche de la perfection : frais, acidulé et purifiant.",
       "C'est la boisson quotidienne de la table turque, à la maison comme dans la plus humble lokanta, et on l'appelle souvent la boisson nationale. Une coupe en cuivre d'ayran, moussant au bord, est une petite cérémonie en soi."
      ]
    },
  },
  {
    id: 'mimar-sinan',
    img: '/img/di-suleymaniye.webp',
    // Wave 9 (theme 9, AI search visibility): cited source, verified
    // live 2026-12-08 (HTTP 200; "300" in the body). The article's
    // 300+ structures and three sultans facts trace to this page.
    source: {
      url: 'https://en.wikipedia.org/wiki/Mimar_Sinan',
      text: {
        en: 'Wikipedia: Mimar Sinan',
        de: 'Wikipedia: Mimar Sinan',
        zh: '维基百科：米马尔·锡南',
        tr: 'Vikipedi: Mimar Sinan',
        ru: 'Википедия: Мимар Синан',
        fr: 'Wikipédia : Mimar Sinan',
      },
    },
    img2: '/img/tour-bluemosque.webp',
    title: {
      en: 'Who was Mimar Sinan?',
      de: 'Wer war Mimar Sinan?',
      zh: '米马尔·锡南是谁？',
      tr: 'Mimar Sinan kimdi?',
      ru: "Кто такой Мимар Синан?",
      "fr": "Qui était Mimar Sinan ?"
    },
    teaser: {
      en: "Three sultans, fifty years, 300 buildings: one man drew Istanbul's skyline.",
      de: 'Drei Sultane, fünfzig Jahre, 300 Bauten: ein Mann zeichnete Istanbuls Skyline.',
      zh: '三位苏丹，五十年，三百多座建筑。伊斯坦布尔的天际线，是一个人画出来的。',
      tr: "Üç padişah, elli yıl, 300 yapı: İstanbul'un silüetini tek adam çizdi.",
      ru: "Три султана, пятьдесят лет, 300 зданий, один человек нарисовал линию горизонта Стамбула.",
      "fr": "Trois sultans, cinquante ans, 300 bâtiments : un seul homme a dessiné la silhouette d'Istanbul."
    },
    seoTitle: {
      en: 'Mimar Sinan: The Grand Architect of the Ottomans | Discover Istanbul',
      de: 'Mimar Sinan: Der Großarchitekt der Osmanen | Istanbul entdecken',
      zh: '米马尔·锡南：奥斯曼的大建筑师 | 探索伊斯坦布尔',
      tr: "Mimar Sinan: Osmanlı'nın Büyük Mimarı | İstanbul'u Keşfedin",
      ru: "Мимар Синан: великий архитектор османов | Открыть Стамбул",
      "fr": "Mimar Sinan : le grand architecte des Ottomans | Découvrir Istanbul"
    },
    seoDesc: {
      en: 'Mimar Sinan explained: the Grand Architect who served three sultans for fifty years, built the Süleymaniye and the Selimiye, and trained the man who raised the Blue Mosque.',
      de: 'Mimar Sinan erklärt: der Großarchitekt, der drei Sultanen fünfzig Jahre diente, die Süleymaniye und die Selimiye baute und den Erbauer der Blauen Moschee ausbildete.',
      zh: '米马尔·锡南详解：这位大建筑师为三位苏丹效力五十年，建起苏莱曼尼耶与塞利米耶，并培养了蓝色清真寺的建造者。',
      tr: 'Mimar Sinan: üç padişaha elli yıl hizmet eden, Süleymaniye ile Selimiye’yi inşa eden ve Sultanahmet’in mimarını yetiştiren büyük mimar.',
      ru: "Мимар Синан: великий архитектор, который пятьдесят лет служил трём султанам, построил Сулеймание и Селимие и выучил человека, который потом построил Голубую мечеть.",
      "fr": "Mimar Sinan expliqué : le grand architecte qui a servi trois sultans pendant cinquante ans, construit la Süleymaniye et la Selimiye, et formé l'homme qui a élevé la Mosquée bleue."
    },
    body: {
      en: [
        "Stand anywhere on the Golden Horn and the skyline answers with one name: Mimar Sinan. For half a century he was the empire's chief architect, serving Süleyman the Magnificent, Selim II and Murad III, and posterity knows him simply as the Grand Sinan. Under his direction rose more than 300 structures, mosques, palaces, schools, baths and tombs.",
        'His most famous Istanbul work is the Süleymaniye (1550–1557), the great domed complex above the Golden Horn. His influence outlived him in his students: he ran the imperial building office as a school, and his apprentice Sedefkâr Mehmed Agha went on to raise the Sultanahmet, the Blue Mosque facing Hagia Sophia.',
        "The path there was improbable. Sinan was born around 1488 in Ağırnas, a small town near Kayseri, to Christian parents, Greek or Armenian; the record is not certain, and was christened Joseph. He began in his father's trades, stonemasonry and carpentry, before being sent to Constantinople in 1512 to train as an officer in the Janissary Corps. He converted to Islam, and soldiering became his engineering school: campaigns taught him fortifications, roads, bridges and aqueducts, and he rose to Janissary commander.",
        'At about fifty he was appointed to the post, and he kept it for nearly fifty years, until his death in 1588. The crowning work came late: the Selimiye Mosque in Edirne (1568–1575), which Sinan himself regarded as his masterpiece, and which the centuries since have not contradicted.',
      ],
      de: [
        'Wo man auch am Goldenen Horn steht, die Skyline antwortet mit einem Namen: Mimar Sinan. Ein halbes Jahrhundert war er der oberste Baumeister des Reiches, im Dienst von Süleyman dem Prächtigen, Selim II. und Murad III.; die Nachwelt kennt ihn schlicht als den Großen Sinan. Unter seiner Leitung entstanden mehr als 300 Bauwerke: Moscheen, Paläste, Schulen, Bäder und Grabmäler.',
        'Sein berühmtestes Istanbuler Werk ist die Süleymaniye (1550–1557), der große Kuppelkomplex über dem Goldenen Horn. Sein Einfluss überlebte ihn in seinen Schülern: Er führte das kaiserliche Bauamt wie eine Schule, und sein Lehrling Sedefkâr Mehmed Agha errichtete später die Sultanahmet-Moschee, die Blaue Moschee gegenüber der Hagia Sophia.',
        'Der Weg dorthin war unwahrscheinlich. Sinan wurde um 1488 in Ağırnas geboren, einem kleinen Ort nahe Kayseri, als Sohn christlicher Eltern, Griechen oder Armenier, die Überlieferung ist da nicht sicher, und auf den Namen Joseph getauft. Er begann im Handwerk seines Vaters, als Steinmetz und Zimmermann, bevor er 1512 nach Konstantinopel geschickt wurde, um im Janitscharenkorps zum Offizier ausgebildet zu werden. Er trat zum Islam über, und das Soldatenleben wurde seine Ingenieurschule: Feldzüge lehrten ihn Festungen, Straßen, Brücken und Aquädukte, und er stieg zum Kommandanten der Janitscharen auf.',
        'Mit etwa fünfzig wurde er in das Amt berufen und behielt es fast fünfzig Jahre, bis zu seinem Tod 1588. Das krönende Werk kam spät: die Selimiye-Moschee in Edirne (1568–1575), die Sinan selbst als sein Meisterwerk ansah, und der die Jahrhunderte seither nicht widersprochen haben.',
      ],
      zh: [
        '站在金角湾任何地方看天际线，答案都是一个名字：米马尔·锡南。半个世纪里，他是帝国的首席建筑师，先后为苏莱曼大帝、塞利姆二世和穆拉德三世做事，后人只叫他“大锡南”。他主持建的建筑超过三百座，有清真寺、宫殿、学校、浴场和陵墓。',
        '他在伊斯坦布尔最有名的作品是苏莱曼尼耶（1550 到 1557 年），这座大穹顶建筑群俯瞰金角湾。他的影响靠学生传下去：他把皇家建筑署办成了一所学校，学徒塞德夫卡尔·穆罕默德阿迦后来建了苏丹艾哈迈德清真寺，就是和圣索菲亚隔广场相望的蓝色清真寺。',
        '他的路走得不寻常。锡南约 1488 年出生在开塞利附近的小镇阿厄尔纳斯，父母是基督徒，是希腊人还是亚美尼亚人，史料说法不一。他受洗时叫约瑟夫，先跟父亲做石匠和木匠，1512 年被送到君士坦丁堡，在禁卫军里受训做军官。他改信伊斯兰教。军旅生涯成了他的工程学校：打仗教会他筑城、修路、造桥和引水渠。他一路升到禁卫军指挥官。',
        '快五十岁时，他当上首席建筑师，此后近五十年都在这个位置上，直到 1588 年去世。他最好的作品来得最晚：埃迪尔内的塞利米耶清真寺（1568 到 1575 年）。锡南本人把它看作自己的代表作，几百年里没人反对。',
      ],
      tr: [
        "Haliç'in neresinde durursanız durun, silüet tek bir isimle cevap verir: Mimar Sinan. Yarım yüzyıl boyunca imparatorluğun baş mimarıydı; Kanuni Sultan Süleyman'a, II. Selim'e ve III. Murad'a hizmet etti, sonraki kuşaklar onu kısaca Büyük Sinan diye andı. Onun yönetiminde 300'den fazla yapı yükseldi: camiler, saraylar, okullar, hamamlar ve türbeler.",
        "İstanbul'daki en ünlü eseri, Haliç'in üzerinde yükselen büyük kubbeli Süleymaniye'dir (1550–1557). Etkisi, öğrencileriyle kendisinden sonra da yaşadı: Sarayın yapı dairesini bir okul gibi yönetti; çırağı Sedefkâr Mehmed Ağa, Ayasofya'nın karşısındaki Sultanahmet Camii'ni inşa etti.",
        "Oraya giden yol hiç de düz değildi. Sinan, 1488 dolaylarında Kayseri yakınlarındaki Ağırnas'ta, Hristiyan bir ailenin çocuğu olarak doğdu, Rum mu Ermeni mi, kayıtlar kesin değil, ve vaftizde adı Yusuf (Joseph) kondu. Babasının meslekleriyle, taş ustalığı ve marangozlukla başladı; 1512'de Yeniçeri Ocağı'nda subay eğitimi almak üzere İstanbul'a gönderildi. İslam'ı kabul etti ve askerlik onun mühendislik okulu oldu: seferler ona surları, yolları, köprüleri ve su kemerlerini öğretti; yeniçeri komutanlığına kadar yükseldi.",
        "Elli yaşına yakın baş mimarlığa atandı ve görevi 1588'deki ölümüne kadar, neredeyse elli yıl sürdürdü. En büyük eseri geç geldi: Edirne'deki Selimiye Camii (1568–1575); Sinan'ın kendisi onu başyapıtı sayardı, o günden beri geçen yüzyıllar da aksini söylemedi.",
      ],
      ru: [
       "Встаньте в любом месте у Золотого Рога, и силуэт города ответит одним именем: Мимар Синан. Полвека он был главным архитектором империи и служил Сулейману Великолепному, Селиму II и Мураду III, а потомки знают его просто как Великого Синана. Под его руководством построили больше 300 сооружений: мечети, дворцы, школы, бани и гробницы.",
       "Самая знаменитая его работа в Стамбуле: Сулеймание (1550–1557), большой купольный комплекс над Золотым Рогом. Его влияние пережило его в учениках: султанское строительное ведомство он вёл как школу, а его ученик Седефкар Мехмед Ага потом построил Султанахмет, Голубую мечеть напротив Айя-Софии.",
       "Путь у него был невероятный. Синан родился около 1488 года в Агырнасе, маленьком городе близ Кайсери, в христианской семье, греческой или армянской: записи расходятся. Крестили его как Иосифа. Он начал с ремёсел отца, каменщика и плотника, а в 1512 году его отправили в Константинополь учиться на офицера в янычарском корпусе. Он принял ислам, и солдатская служба стала его инженерной школой: походы научили его укреплениям, дорогам, мостам и акведукам, а дослужился он до командира янычар.",
       "Пост он получил примерно в пятьдесят и сохранял его почти пятьдесят лет, до самой смерти в 1588 году. Главная работа пришла поздно: мечеть Селимие в Эдирне (1568–1575). Сам Синан считал её своим шедевром, и века с тех пор с ним не спорили."
      ],
      "fr": [
       "Tenez-vous n'importe où sur la Corne d'Or et la silhouette répond par un seul nom : Mimar Sinan. Pendant un demi-siècle, il fut l'architecte en chef de l'empire, au service de Soliman le Magnifique, de Sélim II et de Mourad III, et la postérité le connaît simplement comme le Grand Sinan. Sous sa direction se sont élevés plus de 300 ouvrages : mosquées, palais, écoles, bains et tombeaux.",
       "Son œuvre la plus célèbre à Istanbul est la Süleymaniye (1550–1557), le grand complexe à coupole au-dessus de la Corne d'Or. Son influence lui a survécu dans ses élèves : il dirigeait le bureau impérial des bâtiments comme une école, et son apprenti Sedefkâr Mehmed Agha a ensuite élevé Sultanahmet, la Mosquée bleue face à Sainte-Sophie.",
       "Le chemin jusque-là était improbable. Sinan est né vers 1488 à Ağırnas, une petite ville près de Kayseri, de parents chrétiens, grecs ou arméniens ; le document n'est pas certain, et il fut baptisé Joseph. Il commença dans les métiers de son père, la taille de pierre et la charpente, avant d'être envoyé à Constantinople en 1512 pour se former comme officier dans le corps des janissaires. Il se convertit à l'islam, et le métier de soldat devint son école d'ingénieur : les campagnes lui apprirent les fortifications, les routes, les ponts et les aqueducs, et il s'éleva jusqu'à commander les janissaires.",
       "À environ cinquante ans, il fut nommé au poste, et il le garda près de cinquante ans, jusqu'à sa mort en 1588. L'œuvre couronnante vint tard : la mosquée Selimiye à Edirne (1568–1575), que Sinan lui-même considérait comme son chef-d'œuvre, et que les siècles depuis n'ont pas contredite."
      ]
    },
  },
  {
    id: 'mosques-of-istanbul',
    img: '/img/di-mosques.webp',
    // Wave 9 (theme 9, AI search visibility): cited source, the same
    // UNESCO listing already cited on the four place pages (verified
    // live wave 8; curl returns 403 bot-protection, the live page
    // loads). The article's World Heritage facts trace to it; the URL
    // is the shared constant in data/links.ts.
    source: {
      url: UNESCO_HISTORIC_AREAS_URL,
      text: {
        en: 'UNESCO World Heritage: Historic Areas of Istanbul',
        de: 'UNESCO-Welterbe: Historische Bereiche von Istanbul',
        zh: '联合国教科文组织世界遗产：伊斯坦布尔历史区',
        tr: "UNESCO Dünya Mirası: İstanbul'un Tarihi Alanları",
        ru: 'Всемирное наследие ЮНЕСКО: Исторические районы Стамбула',
        fr: 'Patrimoine mondial de l’UNESCO : Zones historiques d’Istanbul',
      },
    },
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
          "fr": "Sainte-Sophie au crépuscule, Istanbul"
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
          en: 'Inside Rüstem Pasha Mosque: İznik tiles beneath the dome',
          de: 'Im Inneren der Rüstem-Pascha-Moschee: İznik-Fliesen unter der Kuppel',
          zh: '吕斯泰姆帕夏清真寺内部：穹顶之下的伊兹尼克瓷砖',
          tr: "Rüstem Paşa Camii'nin içi: kubbenin altında İznik çinileri",
          ru: "Внутри мечети Рустема Паши: изникская плитка под куполом",
          "fr": "À l'intérieur de la mosquée Rüstem Pacha : carreaux d'İznik sous la coupole"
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
          "fr": "La Mosquée neuve (Yeni Cami) sur le front de mer d'Eminönü"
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
          "fr": "La mosquée d'Ortaköy sur le Bosphore, avec le pont derrière"
        },
      },
    },
    title: {
      en: 'The great mosques of Istanbul',
      de: 'Die großen Moscheen von Istanbul',
      zh: '伊斯坦布尔的伟大清真寺',
      tr: "İstanbul'un büyük camileri",
      ru: "Великие мечети Стамбула",
      "fr": "Les grandes mosquées d'Istanbul"
    },
    teaser: {
      en: 'Hagia Sophia, Rüstem Pasha, the New Mosque and Ortaköy, four masterpieces, four centuries of faith in stone.',
      de: 'Hagia Sophia, Rüstem Pasha, die Neue Moschee und Ortaköy, vier Meisterwerke, vier Jahrhunderte Glaube in Stein.',
      zh: '圣索菲亚、吕斯泰姆帕夏、新清真寺和奥塔科伊：四座清真寺，四个世纪。',
      tr: 'Ayasofya, Rüstem Paşa, Yeni Cami ve Ortaköy: dört şaheser, taşta dört yüzyıllık inanç.',
      ru: "Айя-София, Рустем Паша, Новая мечеть и Ортакёй: четыре шедевра и четыре века веры в камне.",
      "fr": "Sainte-Sophie, Rüstem Pacha, la Mosquée neuve et Ortaköy, quatre chefs-d'œuvre, quatre siècles de foi dans la pierre."
    },
    seoTitle: {
      en: "Istanbul's Great Mosques: Hagia Sophia to Ortaköy | Discover Istanbul",
      de: 'Die großen Moscheen Istanbuls: Von der Hagia Sophia bis Ortaköy | Istanbul entdecken',
      zh: '伊斯坦布尔的伟大清真寺：从圣索菲亚到奥塔科伊 | 探索伊斯坦布尔',
      tr: "İstanbul'un Büyük Camileri: Ayasofya'dan Ortaköy'e | İstanbul'u Keşfedin",
      ru: "Великие мечети Стамбула: от Айя-Софии до Ортакёй | Открыть Стамбул",
      "fr": "Les grandes mosquées d'Istanbul : de Sainte-Sophie à Ortaköy | Découvrir Istanbul"
    },
    seoDesc: {
      en: 'Four great mosques of Istanbul in one guide: Hagia Sophia, the tile-covered Rüstem Pasha, the New Mosque of two queen mothers, and Ortaköy on the Bosphorus, plus how to visit them.',
      de: 'Vier große Moscheen Istanbuls in einem Führer: Hagia Sophia, die fliesenbedeckte Rüstem-Pascha-Moschee, die Neue Moschee zweier Sultaninnen und Ortaköy am Bosporus, samt Besuchstipps.',
      zh: '一篇文章看懂伊斯坦布尔四座重要清真寺：圣索菲亚、满墙瓷砖的吕斯泰姆帕夏清真寺、两位皇太后建的新清真寺，还有博斯普鲁斯岸边的奥塔科伊清真寺。附参观须知。',
      tr: "İstanbul'un dört büyük camisi tek yazıda: Ayasofya, çinileriyle ünlü Rüstem Paşa, iki valide sultanın Yeni Camisi ve Boğaz kıyısındaki Ortaköy, ziyaret adabıyla birlikte.",
      ru: "Четыре великие мечети Стамбула в одном гиде: Айя-София, облицованная плиткой мечеть Рустема Паши, Новая мечеть двух матерей султанов и Ортакёй на Босфоре. Плюс как их посетить.",
      "fr": "Quatre grandes mosquées d'Istanbul en un seul guide : Sainte-Sophie, la Rüstem Pacha couverte de carreaux, la Mosquée neuve de deux reines mères, et Ortaköy sur le Bosphore, plus comment les visiter."
    },
    body: {
      en: [
        "Istanbul counts more than 3,000 mosques, and its grandest were never just prayer halls. A sultan's mosque anchored a whole külliye, a complex with a school, a hospital, a soup kitchen and a market around it, charity built in stone. Two of the greatest, the Blue Mosque and the Süleymaniye, have their own entries among the places above; this article walks through four more that complete the picture.",
        "Hagia Sophia, the eldest of them all, began as a church. Emperor Justinian I ordered it in 532, and the Greek geometers Anthemius of Tralles and Isidore of Miletus raised it in under six years, setting a vast dome on pendentives for the first time at this scale. It stood on the first of the city's seven hills, at the peninsula's tip, ringed on three sides by water.",
        'In 1453 Mehmed the Conqueror made it his imperial mosque, and the centuries layered it: four minarets, a mihrab and minbar, ablution fountains, a library and a soup kitchen, while Sinan, called in under Murad III, braced domes and walls that earthquakes kept cracking. The tombs of five sultans rest in its grounds.',
        'It served as a museum from 1935 until 2020, when it returned to worship; today both of its lives are visible at once, Byzantine mosaics in the galleries, great calligraphic roundels in the nave. Give it time: no building in Istanbul carries more history per square metre.',
        "Rüstem Pasha Mosque hides in plain sight in Eminönü, a few steps from the Spice Bazaar, raised above a row of shops. Its patron was Rüstem Pasha, Süleyman the Magnificent's grand vizier and son-in-law, one of the richest and most capable statesmen of the empire.",
        "Sinan designed it, and it rose in 1561–1563, completed after the pasha's death with the sultan's blessing. From outside it is compact and almost modest, the surprise waits within.",
        'Inside, İznik tiles cover nearly every surface, among the finest ensembles of the craft anywhere: deep blues, turquoise and a famous raised red, in floral designs that climb the walls like a garden. Long closed for restoration, the mosque reopened to worshippers in 2021, its colours fresh again.',
        "The New Mosque (Yeni Cami) closes the Golden Horn at Eminönü, and its story begins with a woman. Safiye Sultan, wife of Murad III and mother of Mehmed III, commissioned it in 1597, the first imperial mosque ordered by a valide sultan, and Davut Ağa, a pupil of Sinan, drew the plans.",
        "Politics stopped the work in 1603; the shell decayed, then burned in the Great Fire of 1660. A second queen mother, Turhan Hatice, took up the project that same year, finished the mosque by 1663, and built the Spice Bazaar beside it to support its upkeep, making the bazaar part of the mosque's own külliye.",
        'Count its silhouette: 66 domes and semi-domes stacked like a pyramid, two minarets, and an interior on four great piers, tiled in blue, green and white İznik ware around a gilded mihrab. The royal tombs behind it hold Turhan, her son Mehmed IV and five later sultans.',
        "Ortaköy Mosque, formally the Büyük Mecidiye, belongs to another age entirely. It stands on the pier square of Ortaköy, right on the Bosphorus shore, where the neighbourhood comes to drink tea and watch the water.",
        "Sultan Abdülmecid I commissioned it in the 1850s, and the Balyan family, Garabet and his son Nikoğos, the Armenian architects of Dolmabahçe Palace, completed it around 1854–1856. Where Sinan's mosques are stone logic, this one is European taste in Ottoman dress: neo-baroque curves, carved stone relief and tall windows in two rows that pour light inside.",
        'A single dome and two slender minarets, no larger than a neighbourhood mosque, yet few sights in Istanbul are photographed more: white stone against blue water, with the first Bosphorus bridge rising behind it. Come at sunset, when the façade turns gold.',
        'Visiting any of them asks a little care. Entry is free, and all are open to visitors outside the five daily prayers, Friday noon is the busiest hour to avoid. Dress modestly, cover shoulders and knees, and women are asked to cover their hair; scarves are often available at the door. Shoes come off at the entrance, voices stay low, and photographs should never capture people at prayer. A small donation at the door is gladly received.',
      ],
      de: [
        'Istanbul zählt mehr als 3.000 Moscheen, und seine größten waren nie nur Gebetshäuser. Die Moschee eines Sultans trug eine ganze Külliye, einen Komplex mit Schule, Spital, Armenküche und Markt, Wohltätigkeit in Stein gebaut. Zwei der größten, die Blaue Moschee und die Süleymaniye, haben oben bei den Orten ihre eigenen Einträge. Dieser Artikel führt durch vier weitere, die das Bild vervollständigen.',
        'Die Hagia Sophia, die älteste von allen, begann als Kirche. Kaiser Justinian I. gab sie 532 in Auftrag, und die griechischen Geometer Anthemios von Tralleis und Isidor von Milet errichteten sie in weniger als sechs Jahren und setzten erstmals in dieser Größe eine gewaltige Kuppel auf Pendentifs. Sie stand auf dem ersten der sieben Hügel der Stadt, an der Spitze der Halbinsel, auf drei Seiten von Wasser umgeben.',
        '1453 machte Mehmed der Eroberer sie zu seiner kaiserlichen Moschee, und die Jahrhunderte legten ihre Schichten darüber: vier Minarette, Mihrab und Minbar, Waschbrunnen, eine Bibliothek und eine Armenküche, während Sinan, unter Murad III. gerufen, Kuppeln und Mauern verstärkte, die Erdbeben immer wieder rissen. In ihrem Gelände ruhen die Gräber von fünf Sultanen.',
        'Von 1935 bis 2020 diente sie als Museum, dann wurde sie wieder Gotteshaus. Heute sind beide Leben zugleich sichtbar: byzantinische Mosaiken in den Galerien, große Kalligrafie-Rundschilde im Hauptraum. Nehmen Sie sich Zeit, kein Bauwerk Istanbuls trägt mehr Geschichte pro Quadratmeter.',
        'Die Rüstem-Pascha-Moschee versteckt sich in Eminönü vor aller Augen, wenige Schritte vom Gewürzbasar, über einer Reihe von Läden erhöht. Ihr Stifter war Rüstem Pascha, Großwesir und Schwiegersohn Süleymans des Prächtigen, einer der reichsten und fähigsten Staatsmänner des Reiches.',
        'Sinan entwarf sie, und sie entstand 1561–1563, vollendet nach dem Tod des Paschas mit dem Segen des Sultans. Von außen ist sie kompakt und fast bescheiden, die Überraschung wartet im Inneren.',
        'Innen bedecken İznik-Fliesen fast jede Fläche, eines der feinsten Ensembles dieser Kunst überhaupt: tiefes Blau, Türkis und ein berühmtes erhabenes Rot, in floralen Mustern, die wie ein Garten die Wände hinaufwachsen. Lange für eine Restaurierung geschlossen, öffnete die Moschee 2021 wieder für Gläubige, mit Farben frisch wie neu.',
        'Die Neue Moschee (Yeni Cami) schließt das Goldene Horn bei Eminönü ab, und ihre Geschichte beginnt mit einer Frau. Safiye Sultan, Gattin Murads III. und Mutter Mehmeds III., gab sie 1597 in Auftrag, die erste kaiserliche Moschee, die eine Valide Sultan stiftete, und Davut Ağa, ein Schüler Sinans, zeichnete die Pläne.',
        'Die Politik stoppte die Arbeiten 1603, die Hülle verfiel und verbrannte im Großen Brand von 1660. Eine zweite Königinmutter, Turhan Hatice, griff das Projekt noch im selben Jahr auf, vollendete die Moschee bis 1663 und baute daneben den Gewürzbasar, dessen Einnahmen ihren Unterhalt zahlen sollten. So wurde der Basar Teil ihrer eigenen Külliye.',
        'Zählen Sie ihre Silhouette: 66 Kuppeln und Halbkuppeln, pyramidenförmig gestapelt, zwei Minarette und ein Innenraum auf vier großen Pfeilern, gefliest in blauem, grünem und weißem İznik um einen vergoldeten Mihrab. In den Königsgräbern dahinter ruhen Turhan, ihr Sohn Mehmed IV. und fünf spätere Sultane.',
        'Die Ortaköy-Moschee, offiziell Büyük Mecidiye, gehört ganz einer anderen Epoche an. Sie steht auf dem Uferplatz von Ortaköy, direkt am Bosporusufer, wo das Viertel Tee trinkt und aufs Wasser schaut.',
        'Sultan Abdülmecid I. gab sie in den 1850er Jahren in Auftrag, und die Familie Balyan, Garabet und sein Sohn Nikoğos, die armenischen Architekten des Dolmabahçe-Palasts, vollendete sie um 1854–1856. Wo Sinans Moscheen steinerne Logik sind, ist diese europäischer Geschmack in osmanischem Gewand: neobarocke Schwünge, geschnitzte Steinreliefs und hohe Fenster in zwei Reihen, die Licht ins Innere fluten.',
        'Eine einzige Kuppel und zwei schlanke Minarette, nicht größer als eine Viertelsmoschee, und doch werden wenige Anblicke Istanbuls öfter fotografiert: weißer Stein vor blauem Wasser, dahinter die erste Bosporusbrücke. Kommen Sie zum Sonnenuntergang, wenn die Fassade golden wird.',
        'Wer sie besucht, braucht ein wenig Rücksicht. Der Eintritt ist frei, und alle sind außerhalb der fünf täglichen Gebetszeiten für Besucher geöffnet. Der Freitagmittag ist die Stunde, die man meiden sollte. Kleiden Sie sich bescheiden und bedecken Sie Schultern und Knie. Frauen werden gebeten, ihr Haar zu bedecken, Tücher liegen oft am Eingang bereit. Schuhe bleiben draußen, Stimmen leise, und Fotos sollten niemals Betende zeigen. Eine kleine Spende am Eingang ist willkommen.',
      ],
      zh: [
        '伊斯坦布尔有 3,000 多座清真寺，其中最宏伟的几座从来不只是礼拜场所。苏丹的清真寺是一座库里耶建筑群的中心，周围有学校、医院、施粥所和市场，是用石头做成的慈善。最有名的两座，蓝色清真寺和苏莱曼尼耶清真寺，在上面的景点栏目里有各自的条目。这一篇带您看另外四座，把整幅图补全。',
        '圣索菲亚是它们中最老的一座，最早是教堂。532 年，查士丁尼一世下令建造。希腊几何学家特拉勒斯的安提米乌斯和米利都的伊西多尔用不到六年把它建成，第一次以这么大的规模把大穹顶架在帆拱上。它立在城市七座山丘的第一座上，在半岛尖端，三面环水。',
        '1453 年，征服者穆罕默德把它改成自己的皇家清真寺。此后几个世纪，一样样加上去：四座宣礼塔、米哈拉布和宣礼台、净洗喷泉、图书馆和施粥所。锡南在穆拉德三世时期受召，加固了多次被地震震裂的穹顶和墙体。五位苏丹的陵墓就在它的庭院范围里。',
        '1935 年到 2020 年，它作为博物馆开放，后来重新成为礼拜场所。今天，两种样子能同时看到：楼廊里是拜占庭马赛克，正厅里挂着巨大的书法圆牌。在这里多待一会儿。论历史密度，伊斯坦布尔没有哪座建筑比得上它。',
        '吕斯泰姆帕夏清真寺就藏在埃米诺努，离香料巴扎只有几步，建在一排商铺上面。捐建者是吕斯泰姆帕夏，苏莱曼大帝的大维齐尔和女婿，也是帝国最富有、最能干的政治家之一。',
        '锡南为它做了设计，清真寺于 1561–1563 年建成，在帕夏去世后经苏丹批准续建完成。从外面看，它紧凑而近乎朴素：惊喜在里面等着。',
        '里面，伊兹尼克瓷砖几乎盖满每一面墙，是这门手艺最好的组合之一：深蓝、青绿和有名的凸起红，花纹像花园一样爬满墙。它关了很久做修复，2021 年重新向礼拜者开放，颜色焕然一新。',
        '新清真寺（Yeni Cami）在埃米诺努，金角湾的尽头。它的故事从一位女性开始。1597 年，穆拉德三世的妻子、穆罕默德三世的母亲萨菲耶苏丹后下令建造。这是第一座由皇太后下令建的皇家清真寺，图纸是锡南的学生达武德阿迦画的。',
        '1603 年，政治纷争使工程停顿；建筑外壳日渐破败，又在 1660 年的大火中焚毁。第二位皇太后图尔汗·哈提婕在同年接手这一工程，于 1663 年建成清真寺，并在旁边建起香料巴扎，用它的收入维持清真寺的开支，使巴扎成为清真寺库里耶的一部分。',
        '数一数它的轮廓：66 座穹顶和半穹顶像金字塔一样一层层叠着，两座宣礼塔，内部由四根巨柱撑着，蓝色、绿色和白色的伊兹尼克瓷砖围着镀金的米哈拉布。它后面的皇家陵墓群里，葬着图尔汗、她的儿子穆罕默德四世和后来的五位苏丹。',
        '奥塔科伊清真寺的正式名字是大迈吉迪耶清真寺，完全是另一个时代的建筑。它立在奥塔科伊的码头广场上，就在博斯普鲁斯岸边，是街区居民喝茶看水的地方。',
        '1850 年代，苏丹阿卜杜勒迈吉德一世下令建造。巴尔扬家族，就是多尔玛巴赫切宫的亚美尼亚建筑师加拉贝特和他的儿子尼科戈斯，在 1854 到 1856 年前后把它建成。如果说锡南的清真寺讲的是石头的逻辑，这一座就是穿着奥斯曼外衣的欧洲趣味：新巴洛克的曲线、雕刻的石浮雕，还有两排高窗，把光洒进内部。',
        '一座穹顶，两座纤细的宣礼塔，规模只是一座街区清真寺。但伊斯坦布尔很少有景象被拍得比它更多：白石映着蓝水，身后升起第一座博斯普鲁斯大桥。日落时来，它的立面会变成金色。',
        '参观任何一座清真寺，都要多一点体贴。入场免费，每天五次礼拜之外都对游客开放，周五中午最不适合去。请穿得端庄，遮住肩膀和膝盖。女士请包头巾，门口通常有头巾可借。进门脱鞋，小声说话，拍照不要拍到正在礼拜的人。门口的小额捐赠会受欢迎。',
      ],
      tr: [
        "İstanbul 3.000'den fazla camiye ev sahipliği yapar ve en görkemlileri hiçbir zaman yalnızca ibadethaneler olmadı. Bir sultanın camisi, bütün bir külliyenin merkeziydi: çevresinde okulu, hastanesi, imareti ve çarşısıyla, taşa işlenmiş bir hayır eseri. En büyüklerinden ikisi, Sultanahmet ve Süleymaniye, yukarıdaki yerler arasında kendi yazılarına sahip; burada tabloyu tamamlayan dört tanesine daha bakıyoruz.",
        "Ayasofya, hepsinin en yaşlısı, kilise olarak başladı. I. Justinianus 532'de emrini verdi; Yunan geometriciler Trallesli Anthemius ile Miletli Isidore, dev kubbeyi ilk kez bu ölçekte pandantifler üzerine oturtarak onu altı yıldan kısa sürede yükseltti. Şehrin yedi tepesinin ilkinde, yarımadanın ucunda, üç yanı suyla çevrili duruyordu.",
        "1453'te Fatih Sultan Mehmed onu imparatorluk camisine çevirdi ve yüzyıllar katmanlarını ekledi: dört minare, mihrap ve minber, şadırvanlar, bir kütüphane ve bir imaret; depremlerin sürekli çatlattığı kubbe ve duvarları ise III. Murad döneminde çağrılan Sinan güçlendirdi. Beş sultanın türbesi bahçesindedir.",
        "1935'ten 2020'ye kadar müze olarak hizmet verdi, sonra ibadete döndü; bugün iki hayatı da aynı anda görünür, galerilerde Bizans mozaikleri, ana mekânda dev hat levhaları. Ona zaman ayırın: İstanbul'da metrekare başına daha fazla tarih taşıyan yapı yoktur.",
        "Rüstem Paşa Camii, Eminönü'nde, Mısır Çarşısı'na birkaç adım mesafede, bir dükkân sırasının üzerinde, herkesin gözü önünde durur. Banisi, Kanuni Sultan Süleyman'ın sadrazamı ve damadı olan Rüstem Paşa'ydı, imparatorluğun en zengin ve en yetenekli devlet adamlarından biri.",
        "Onu Sinan tasarladı; 1561–1563'te yükseldi ve Paşa'nın ölümünden sonra sultanın onayıyla tamamlandı. Dışarıdan derli toplu ve neredeyse sadedir; asıl sürpriz içeridedir.",
        "İçeride İznik çinileri neredeyse her yüzeyi kaplar; bu zanaatın en seçkin topluluklarından biri: derin maviler, turkuaz ve ünlü kabarık kırmızı, duvarları bir bahçe gibi saran çiçek desenleriyle. Uzun süre restorasyonda kapalı kalan cami, 2021'de ibadete yeniden açıldı; renkleri taptaze.",
        "Yeni Cami, Eminönü'nde Haliç'i kapatır ve hikâyesi bir kadınla başlar. III. Murad'ın eşi ve III. Mehmed'in annesi Safiye Sultan, 1597'de emrini verdi, bir valide sultanın yaptırdığı ilk imparatorluk camisi, ve planları Sinan'ın öğrencisi Davut Ağa çizdi.",
        "Siyaset, işi 1603'te durdurdu; kabuk çürüdü, ardından 1660'taki Büyük Yangın'da yandı. İkinci bir valide sultan, Turhan Hatice, projeyi aynı yıl devraldı, camiyi 1663'te bitirdi, ve giderlerini karşılaması için yanına Mısır Çarşısı'nı yaptırdı; böylece çarşı, caminin kendi külliyesinin parçası oldu.",
        "Silüetine bakın: piramit gibi dizilmiş 66 kubbe ve yarım kubbe, iki minare ve dört büyük ayak üzerinde, yaldızlı mihrabın çevresinde mavi, yeşil ve beyaz İznik çinileriyle kaplı bir iç mekân. Ardındaki hanedan türbelerinde Turhan, oğlu IV. Mehmed ve sonraki beş sultan yatar.",
        "Ortaköy Camii, resmî adıyla Büyük Mecidiye, bambaşka bir çağa aittir. Ortaköy'ün iskele meydanında, tam Boğaz kıyısında durur; mahallenin çay içip suyu seyrettiği yerdedir.",
        "Sultan Abdülmecid 1850'lerde emrini verdi; Dolmabahçe Sarayı'nın Ermeni mimarları Balyan ailesi, Garabet ve oğlu Nikoğos, onu 1854–1856 dolaylarında tamamladı. Sinan'ın camileri taşın mantığıysa, bu, Osmanlı giysili Avrupa zevkidir: neo-barok kıvrımlar, oyma taş kabartmalar ve içeri ışık döken iki sıra yüksek pencere.",
        "Tek kubbe ve iki ince minare; bir mahalle camisinden büyük değil, ama İstanbul'da daha çok fotoğraflanan manzara azdır: mavi suyun önünde beyaz taş, arkasında yükselen ilk Boğaz köprüsü. Gün batımında gelin; cephesi altına döner.",
        "Herhangi birini ziyaret etmek biraz özen ister. Giriş ücretsizdir ve hepsi, günde beş vakit namazın dışında ziyaretçilere açıktır, kaçınılacak en yoğun saat cuma öğlesidir. Ölçülü giyinin, omuz ve dizleri örtün; kadınlardan saçlarını örtmeleri istenir, kapıda çoğu zaman eşarp bulunur. Ayakkabılar girişte çıkarılır, içeride alçak sesle konuşulur; ibadet edenleri fotoğraflamayın. Kapıdaki bağış kutusuna küçük bir bağış bırakabilirsiniz.",
      ],
      ru: [
       "В Стамбуле больше 3 000 мечетей, и главные из них никогда не были просто молитвенными залами. Вокруг султанской мечети вырастала целая кюллие: комплекс со школой, больницей, бесплатной столовой и рынком. Благотворительность, построенная в камне. У двух главных мечетей, Голубой и Сулеймание, есть собственные записи среди мест выше, а эта статья проходит по ещё четырём, которые дополняют картину.",
       "Айя-София, старейшая из них, начиналась как церковь. Император Юстиниан I приказал построить её в 532 году, и греческие геометры Антемий из Траллеса и Исидор из Милета возвели её меньше чем за шесть лет, впервые в таком масштабе поставив огромный купол на паруса. Она стояла на первом из семи холмов города, на самом кончике полуострова, окружённая водой с трёх сторон.",
       "В 1453 году Мехмед Завоеватель сделал её своей султанской мечетью, и века добавляли своё: четыре минарета, михраб и минбар, фонтаны для омовения, библиотеку и бесплатную столовую. А Синан, призванный при Мураде III, укреплял купола и стены, которые землетрясения всё продолжали трескать. На её территории покоятся гробницы пяти султанов.",
       "С 1935 по 2020 год она была музеем, а потом вернулась к богослужению. Сегодня обе её жизни видны одновременно: византийские мозаики в галереях и большие каллиграфические медальоны в нефе. Не торопитесь здесь: ни в одном здании Стамбула нет столько истории на квадратный метр.",
       "Мечеть Рустема Паши прячется у всех на виду в Эминёню, в нескольких шагах от Египетского базара, над рядом лавок. Заказчиком был Рустем Паша, великий визирь и зять Сулеймана Великолепного, один из самых богатых и способных государственных деятелей империи.",
       "Спроектировал её Синан, а построили в 1561–1563 годах и завершили уже после смерти паши, с благословения султана. Снаружи она компактная и почти скромная, сюрприз ждёт внутри.",
       "Внутри изникская плитка покрывает почти каждую поверхность, и это один из лучших ансамблей этого ремесла вообще: глубокая синь, бирюза и знаменитый выпуклый красный в цветочных узорах, которые поднимаются по стенам, как сад. Мечеть долго была закрыта на реставрацию и снова открылась для верующих в 2021 году, цвета снова свежие.",
       "Новая мечеть (Йени Джами) стоит у Золотого Рога в Эминёню, и её история начинается с женщины. Сафие Султан, жена Мурада III и мать Мехмеда III, заказала её в 1597 году. Это была первая султанская мечеть, заказанная валиде-султан, а планы начертил Давут Ага, ученик Синана.",
       "Политика остановила работы в 1603 году: недострой разрушался, а потом сгорел в Великом пожаре 1660 года. В том же году за проект взялась вторая валиде-султан, Турхан Хатидже. Она завершила мечеть к 1663 году и построила рядом Египетский базар, чтобы его доходы шли на содержание мечети. Так базар стал частью её кюллие.",
       "Посчитайте её силуэт: 66 куполов и полукуполов, сложенных пирамидой, два минарета. Внутри, на четырёх больших столпах, синяя, зелёная и белая изникская плитка вокруг позолоченного михраба. В гробницах позади мечети покоятся Турхан, её сын Мехмед IV и пять более поздних султанов.",
       "Мечеть Ортакёй, официально Бююк Меджидие, принадлежит совсем другой эпохе. Она стоит на причальной площади Ортакёй, прямо на берегу Босфора, куда весь район приходит пить чай и смотреть на воду.",
       "Заказал её в 1850-х годах султан Абдулмеджид I, а завершила около 1854–1856 годов семья Бальян: Гарабет и его сын Никогос, армянские архитекторы дворца Долмабахче. Если мечети Синана: каменная логика, то эта: европейский вкус в османском одеянии. Необарочные изгибы, резной каменный рельеф и высокие окна в два ряда, которые заливают внутрь свет.",
       "Один купол и два стройных минарета, по размеру не больше районной мечети. И всё же мало видов в Стамбуле фотографируют чаще: белый камень на фоне синей воды, а позади поднимается первый мост через Босфор. Приходите на закате, когда фасад становится золотым.",
       "К посещению любой из них стоит отнестись внимательно. Вход бесплатный, и все открыты для посетителей вне времени пяти ежедневных молитв. Полуденная молитва в пятницу: самый загруженный час, его лучше избегать. Одевайтесь скромно, закрывайте плечи и колени, женщин просят покрывать волосы: платки часто можно взять у двери. Обувь снимают у входа, говорят тихо, а фотографировать молящихся не следует. Небольшое пожертвование у двери примут с благодарностью."
      ],
      "fr": [
       "Istanbul compte plus de 3 000 mosquées, et ses plus grandes n'ont jamais été de simples salles de prière. La mosquée d'un sultan ancrait tout un külliye, un complexe avec une école, un hôpital, une soupe populaire et un marché autour, la charité bâtie en pierre. Deux des plus grandes, la Mosquée bleue et la Süleymaniye, ont leurs propres entrées parmi les lieux ci-dessus ; cet article en parcourt quatre autres qui complètent le tableau.",
       "Sainte-Sophie, la plus ancienne de toutes, a commencé comme une église. L'empereur Justinien Ier l'a commandée en 532, et les géomètres grecs Anthémius de Tralles et Isidore de Milet l'ont élevée en moins de six ans, posant une vaste coupole sur des pendentifs pour la première fois à cette échelle. Elle se tenait sur la première des sept collines de la ville, à la pointe de la péninsule, entourée d'eau sur trois côtés.",
       "En 1453, Mehmed le Conquérant en fit sa mosquée impériale, et les siècles l'ont stratifiée : quatre minarets, un mihrab et un minbar, des fontaines d'ablutions, une bibliothèque et une soupe populaire, tandis que Sinan, appelé sous Mourad III, renforçait les coupoles et les murs que les tremblements de terre fissuraient sans cesse. Les tombeaux de cinq sultans reposent dans son enceinte.",
       "Elle a servi de musée de 1935 à 2020, quand elle est revenue au culte ; aujourd'hui, ses deux vies sont visibles en même temps, des mosaïques byzantines dans les galeries, de grands médaillons calligraphiques dans la nef. Donnez-lui du temps : aucun bâtiment à Istanbul ne porte plus d'histoire par mètre carré.",
       "La mosquée Rüstem Pacha se cache à la vue de tous à Eminönü, à quelques pas du Marché aux épices, élevée au-dessus d'une rangée de boutiques. Son commanditaire était Rüstem Pacha, grand vizir et gendre de Soliman le Magnifique, l'un des hommes d'État les plus riches et les plus capables de l'empire.",
       "Sinan l'a dessinée, et elle s'est élevée en 1561–1563, achevée après la mort du pacha avec la bénédiction du sultan. De l'extérieur, elle est compacte et presque modeste ; la surprise attend à l'intérieur.",
       "À l'intérieur, les carreaux d'İznik couvrent presque chaque surface, parmi les plus beaux ensembles de cet art qui soient : des bleus profonds, du turquoise et un célèbre rouge en relief, dans des motifs floraux qui grimpent le long des murs comme un jardin. Longtemps fermée pour restauration, la mosquée a rouvert aux fidèles en 2021, ses couleurs fraîches à nouveau.",
       "La Mosquée neuve (Yeni Cami) ferme la Corne d'Or à Eminönü, et son histoire commence par une femme. Safiye Sultan, épouse de Mourad III et mère de Mehmed III, l'a commandée en 1597, la première mosquée impériale commandée par une valide sultan, et Davut Ağa, un élève de Sinan, en a dessiné les plans.",
       "La politique a arrêté les travaux en 1603 ; la coquille s'est dégradée, puis a brûlé dans le Grand Incendie de 1660. Une seconde reine mère, Turhan Hatice, a repris le projet la même année, achevé la mosquée en 1663, et construit le Marché aux épices à côté pour financer son entretien, faisant du bazar une partie du külliye de la mosquée elle-même.",
       "Comptez sa silhouette : 66 coupoles et demi-coupoles empilées comme une pyramide, deux minarets, et un intérieur sur quatre grands piliers, carrelé de faïence d'İznik bleue, verte et blanche autour d'un mihrab doré. Les tombeaux royaux derrière renferment Turhan, son fils Mehmed IV et cinq sultans ultérieurs.",
       "La mosquée d'Ortaköy, formellement la Büyük Mecidiye, appartient à une tout autre époque. Elle se tient sur la place du quai d'Ortaköy, juste au bord du Bosphore, là où le quartier vient boire le thé et regarder l'eau.",
       "Le sultan Abdülmecid Ier l'a commandée dans les années 1850, et la famille Balyan, Garabet et son fils Nikoğos, les architectes arméniens du palais de Dolmabahçe, l'ont achevée vers 1854–1856. Là où les mosquées de Sinan sont une logique de pierre, celle-ci est le goût européen en habit ottoman : courbes néo-baroques, relief de pierre sculptée et de hautes fenêtres en deux rangées qui déversent la lumière à l'intérieur.",
       "Une seule coupole et deux minarets élancés, pas plus grande qu'une mosquée de quartier, et pourtant peu de vues à Istanbul sont photographiées davantage : la pierre blanche contre l'eau bleue, avec le premier pont du Bosphore s'élevant derrière elle. Venez au coucher du soleil, quand la façade devient dorée.",
       "Visiter l'une d'elles demande un peu de soin. L'entrée est gratuite, et toutes sont ouvertes aux visiteurs en dehors des cinq prières quotidiennes ; le vendredi à midi est l'heure la plus chargée à éviter. Habillez-vous modestement, couvrez épaules et genoux, et les femmes sont priées de se couvrir les cheveux ; des foulards sont souvent disponibles à la porte. Les chaussures s'enlèvent à l'entrée, les voix restent basses, et les photographies ne doivent jamais saisir des personnes en prière. Un petit don à la porte est reçu avec plaisir."
      ]
    },
  },
  {
    // Winter guide for French visitors (2026-12-04, cycle 7): FR is the
    // full article; the other locales carry the same verified facts in
    // shorter form. Facts: Feb 2025 French visitors 51,160
    // (atourguideinconstantinople.org, from Ministry of Culture and
    // Tourism data); Dec 2025 total 1,494,276 foreign entries, Jan 2025
    // 1,268,660, up 8.8% YoY; winter weather from the Turkish State
    // Meteorological Service via alystours (Dec 11.8/6.5, Jan 9.6/4.2,
    // Feb 10.2/4.2, sunset about 17:30); BYZIST guide fee per group
    // 3h EUR 180, 6h EUR 235, max 8 people, Four Seasons meeting point,
    // 25% deposit; Topkapi closed Tuesdays, Grand Bazaar closed Sundays.
    // No Dec/Jan French figure exists publicly, so none is quoted.
    id: 'istanbul-in-winter',
    img: '/img/di-mosque-hagia-sophia.webp',
    img2: '/img/di-grand-bazaar.webp',
    title: {
      en: 'Istanbul in winter: the city without the crowds',
      de: 'Istanbul im Winter: die Stadt ohne die Massen',
      zh: '冬天的伊斯坦布尔：没有人群的城市',
      tr: 'Kışın İstanbul: kalabalıksız şehir',
      ru: 'Стамбул зимой: город без толп',
      "fr": "Istanbul en hiver : la ville sans la foule"
    },
    teaser: {
      en: '51,160 French visitors in February, shorter queues and covered bazaars: winter is Istanbul’s quiet season.',
      de: '51.160 französische Besucher im Februar, kürzere Schlangen und überdachte Basare: Der Winter ist Istanbuls ruhige Jahreszeit.',
      zh: '二月有 51,160 名法国游客，队伍更短，巴扎有顶：冬天是伊斯坦布尔最安静的季节。',
      tr: 'Şubatta 51.160 Fransız ziyaretçi, daha kısa kuyruklar ve kapalı çarşılar: kış, İstanbul’un sakin mevsimidir.',
      ru: '51 160 французских гостей в феврале, очереди короче, а базары под крышей: зима, спокойный сезон Стамбула.',
      "fr": "51 160 visiteurs français en février, des files plus courtes et des bazars couverts : l'hiver est la saison calme d'Istanbul."
    },
    seoTitle: {
      en: 'Istanbul in Winter: Weather, Queues and Visits | Discover Istanbul',
      de: 'Istanbul im Winter: Wetter, Wartezeiten und Besuche | Istanbul entdecken',
      zh: '冬天的伊斯坦布尔：天气、排队与参观 | 探索伊斯坦布尔',
      tr: "Kışın İstanbul: Hava, Kuyruklar ve Ziyaretler | İstanbul'u Keşfedin",
      ru: 'Стамбул зимой: погода, очереди и визиты | Открыть Стамбул',
      "fr": "Istanbul en hiver : météo, files d'attente et visites | Découvrir Istanbul"
    },
    seoDesc: {
      en: 'Istanbul in winter explained: February brought 51,160 French visitors in 2025, the queues are shorter, the bazaars are covered, and a private guide costs per group, not per person.',
      de: 'Istanbul im Winter erklärt: Im Februar 2025 kamen 51.160 französische Besucher, die Schlangen sind kürzer, die Basare überdacht, und ein privater Guide kostet pro Gruppe, nicht pro Person.',
      zh: '冬天游伊斯坦布尔详解：2025 年 2 月有 51,160 名法国游客，队伍更短，巴扎有顶，私人导游按团收费，不是按人收费。',
      tr: 'Kışın İstanbul: Şubat 2025’te 51.160 Fransız ziyaretçi geldi, kuyruklar daha kısa, çarşılar kapalı ve özel rehber kişi başı değil grup başı ücretlendirilir.',
      ru: 'Стамбул зимой: в феврале 2025 года приехали 51 160 французских гостей, очереди короче, базары под крышей, а частный гид оплачивается за группу, а не с человека.',
      "fr": "Istanbul en hiver expliqué : en février 2025, 51 160 visiteurs français sont venus, les files sont plus courtes, les bazars sont couverts, et un guide privé se paie par groupe, pas par personne."
    },
    body: {
      en: [
        'Winter is Istanbul’s quiet season. February 2025 brought 51,160 French visitors to the city, according to Ministry of Tourism data, and December 2025 saw 1,494,276 foreign entries in total. January 2025, with 1,268,660 entries, was the fastest-growing month of the year, up 8.8%. The city never stops in winter, it just moves more slowly.',
        'The weather stays mild for a winter. December averages 11.8 degrees by day and 6.5 at night; January 9.6 and 4.2; February 10.2 and 4.2. December is the wettest of the three, January the coldest, February the driest. The sun sets around 17:30, so plan your visits for the morning and keep the covered bazaars for the afternoon. Rain falls on about 15 to 16 days in December, 16 in January and 14 in February.',
        'Queues are shorter than in high season at Hagia Sophia, Topkapi and the Basilica Cistern, and the interiors are warm. Start inside: Hagia Sophia, Topkapi Palace, closed on Tuesdays, the Basilica Cistern underground, the Archaeology Museum, Suleymaniye and Galata Tower, then walk under the vaults of the Grand Bazaar, closed on Sundays, and the Spice Bazaar.',
        'A private guide costs per group, not per person: 3 hours €180, 6 hours €235, for your whole group of up to 8 people. The meeting point is in front of the Four Seasons Hotel in Sultanahmet, and you book by WhatsApp with a 25% deposit. The Topkapi night programme is a summer visit, not a winter one, so do not count on it in winter. If you like visiting without the crush, winter is your season, and a guide who knows the Old City by heart will save you the hours the sun does not give you.',
      ],
      de: [
        'Der Winter ist Istanbuls ruhige Jahreszeit. Im Februar 2025 kamen 51.160 französische Besucher in die Stadt, nach den Daten des Tourismusministeriums, und der Dezember 2025 zählte insgesamt 1.494.276 ausländische Einreisen. Der Januar 2025 war mit 1.268.660 Einreisen der am schnellsten wachsende Monat des Jahres, ein Plus von 8,8 %. Die Stadt steht im Winter nie still, sie bewegt sich nur langsamer.',
        'Das Wetter bleibt mild für einen Winter. Im Dezember liegt die mittlere Temperatur bei 11,8 Grad am Tag und 6,5 in der Nacht, im Januar bei 9,6 und 4,2, im Februar bei 10,2 und 4,2. Der Dezember ist der feuchteste der drei Monate, der Januar der kälteste, der Februar der trockenste. Die Sonne geht gegen 17:30 Uhr unter, also planen Sie Ihre Besuche für den Vormittag und die überdachten Basare für den Nachmittag. Regen fällt an etwa 15 bis 16 Tagen im Dezember, 16 im Januar und 14 im Februar.',
        'Die Schlangen sind kürzer als in der Hochsaison, an der Hagia Sophia, im Topkapi und in der Basilika-Zisterne, und drinnen ist es warm. Beginnen Sie innen: Hagia Sophia, Topkapi-Palast, dienstags geschlossen, die Basilika-Zisterne unter der Erde, das Archäologische Museum, Süleymaniye und der Galata-Turm, dann unter den Gewölben des Großen Basars, sonntags geschlossen, und des Gewürzbasars.',
        'Ein privater Guide kostet pro Gruppe, nicht pro Person: 3 Stunden 180 €, 6 Stunden 235 €, für Ihre ganze Gruppe bis zu 8 Personen. Treffpunkt ist vor dem Four Seasons Hotel in Sultanahmet, und Sie buchen per WhatsApp mit 25 % Anzahlung. Das Topkapi-Nachtprogramm ist eine Sommerveranstaltung, keine für den Winter, also rechnen Sie im Winter nicht damit. Wenn Sie gern ohne Gedränge besuchen, ist der Winter Ihre Jahreszeit, und ein Guide, der die Altstadt auswendig kennt, spart Ihnen die Stunden, die die Sonne Ihnen nicht gibt.',
      ],
      zh: [
        '冬天是伊斯坦布尔最安静的季节。根据土耳其旅游部的数据，2025 年 2 月有 51,160 名法国游客来到这座城市；2025 年 12 月外国入境总数为 1,494,276 人次。2025 年 1 月入境 1,268,660 人次，是全年增长最快的月份，同比增长 8.8%。这座城市冬天从不停摆，只是节奏慢了下来。',
        '冬天的天气还算温和。12 月白天平均 11.8 度，夜间 6.5 度；1 月 9.6 度和 4.2 度；2 月 10.2 度和 4.2 度。12 月是三个月里最潮湿的，1 月最冷，2 月最干燥。日落大约在 17:30，请把参观安排在上午，下午留给有顶的巴扎。12 月约有 15 到 16 个雨天，1 月 16 个，2 月 14 个。',
        '圣索菲亚、托普卡帕宫和地下水宫的队伍比旺季短，室内也暖和。先看室内：圣索菲亚、托普卡帕宫（周二闭馆）、地下水宫、考古博物馆、苏莱曼尼耶清真寺和加拉塔石塔，再去大巴扎（周日闭馆）和香料巴扎的拱顶下走走。',
        '私人导游按团收费，不是按人收费：3 小时 180 欧元，6 小时 235 欧元，整个团最多 8 人。集合点在苏丹艾哈迈德的四季酒店门前，用 WhatsApp 预订，付 25% 定金。托普卡帕夜游是夏天的项目，不是冬天的，冬天不要指望它。如果您喜欢不拥挤地参观，冬天就是您的季节；一位熟知老城的导游，会帮您省下太阳不给您的那几个小时。',
      ],
      tr: [
        'Kış, İstanbul’un sakin mevsimidir. Turizm Bakanlığı verilerine göre Şubat 2025’te şehre 51.160 Fransız ziyaretçi geldi; Aralık 2025’te toplam yabancı giriş 1.494.276 oldu. 1.268.660 girişle Ocak 2025, yılın en hızlı büyüyen ayıydı, yüzde 8,8 artışla. Şehir kışın hiç durmaz, yalnızca daha yavaş akar.',
        'Hava, kış için ılıman kalır. Aralıkta gündüz ortalama 11,8, gece 6,5 derece; ocakta 9,6 ve 4,2; şubatta 10,2 ve 4,2. Aralık üçün en yağışlısı, ocak en soğuğu, şubat en kurusudur. Güneş 17:30 dolaylarında batar; ziyaretleri sabaha, kapalı çarşıları öğleden sonraya bırakın. Yağmur, aralıkta 15-16 gün, ocakta 16 gün, şubatta 14 gün yağar.',
        'Ayasofya’da, Topkapı’da ve Yerebatan Sarnıcı’nda kuyruklar yüksek sezondan kısadır, içerisi sıcaktır. İçeriden başlayın: Ayasofya, salı günleri kapalı Topkapı Sarayı, yeraltındaki Yerebatan Sarnıcı, Arkeoloji Müzesi, Süleymaniye ve Galata Kulesi; sonra pazar günleri kapalı Kapalıçarşı ile Mısır Çarşısı’nın kubbeleri altında yürüyün.',
        'Özel rehber kişi başı değil, grup başı ücretlendirilir: 3 saat 180 €, 6 saat 235 €, 8 kişiye kadar tüm grubunuz için. Buluşma noktası Sultanahmet’teki Four Seasons Oteli önü; rezervasyon WhatsApp ile, yüzde 25 kapora ile yapılır. Topkapı gece programı bir yaz etkinliğidir, kışın değil; kışın ona güvenmeyin. Kalabalıksız gezmeyi seviyorsanız kış sizin mevsiminizdir; eski şehri avucunun içi gibi bilen bir rehber, güneşin size vermediği saatleri kazandırır.',
      ],
      ru: [
        'Зима, спокойный сезон Стамбула. В феврале 2025 года в город приехали 51 160 французских гостей, по данным Министерства туризма, а в декабре 2025 года общее число иностранных въездов составило 1 494 276. Январь 2025 года, 1 268 660 въездов, стал самым быстрорастущим месяцем года, плюс 8,8 %. Зимой город не останавливается, он просто движется медленнее.',
        'Погода для зимы остаётся мягкой. В декабре в среднем 11,8 днём и 6,5 ночью, в январе 9,6 и 4,2, в феврале 10,2 и 4,2. Декабрь, самый влажный из трёх месяцев, январь, самый холодный, февраль, самый сухой. Солнце садится около 17:30, поэтому планируйте осмотры на утро, а крытые базары оставьте на вторую половину дня. Дождь идёт примерно 15–16 дней в декабре, 16 в январе и 14 в феврале.',
        'Очереди короче, чем в высокий сезон: в Айя-Софии, в Топкапы и в Цистерне Базилика, а внутри тепло. Начните с интерьеров: Айя-София, дворец Топкапы, закрыт по вторникам, подземная Цистерна Базилика, Археологический музей, Сулеймание и Галатская башня, а потом пройдитесь под сводами Гранд-базара, закрыт по воскресеньям, и Египетского базара.',
        'Частный гид оплачивается за группу, а не с человека: 3 часа, 180 евро, 6 часов, 235 евро, для всей вашей группы до 8 человек. Место встречи, перед отелем Four Seasons в Султанахмете, а бронируют через WhatsApp с предоплатой 25 %. Ночная программа Топкапы, это летняя программа, а не зимняя, так что зимой на неё не рассчитывайте. Если вам нравится осматривать город без толпы, зима, ваш сезон, а гид, который знает Старый город как свои пять пальцев, сбережёт вам часы, которых не даёт солнце.',
      ],
      "fr": [
       "L'hiver est la saison calme d'Istanbul. En février 2025, 51 160 visiteurs français sont entrés dans la ville, selon les données du ministère du Tourisme, et décembre 2025 a accueilli 1 494 276 visiteurs étrangers au total. Janvier 2025, avec 1 268 660 entrées, a été le mois qui a le plus progressé dans l'année, en hausse de 8,8 %. La ville ne s'arrête jamais en hiver, elle respire simplement plus lentement.",
       "Le temps reste doux pour un hiver. En décembre, la moyenne est de 11,8 degrés le jour et 6,5 la nuit ; en janvier, 9,6 et 4,2 ; en février, 10,2 et 4,2. Décembre est le plus humide des trois, janvier le plus froid, février le plus sec. Le soleil se couche vers 17h30, alors prévoyez vos visites le matin et gardez les bazars couverts pour l'après-midi.",
       "C'est aussi la saison des files courtes. À Sainte-Sophie, à Topkapi et à la Citerne Basilique, l'attente est plus courte qu'en haute saison, et l'intérieur des monuments se visite au chaud. Les jours de pluie, 15 à 16 en décembre, 16 en janvier et 14 en février, sont faits pour les lieux couverts.",
       "Commencez par les intérieurs : Sainte-Sophie, le palais de Topkapi, fermé le mardi, la Citerne Basilique sous terre, le musée archéologique, Süleymaniye et la tour de Galata. Puis passez sous les voûtes du Grand Bazar, fermé le dimanche, et du Marché aux épices, où les lampes, les tapis et les épices se regardent à l'abri de la pluie.",
       "Avec un guide privé, le prix est par groupe, pas par personne : 3 heures €180, 6 heures €235, pour tout votre groupe jusqu'à 8 personnes. Le rendez-vous est devant l'hôtel Four Seasons, à Sultanahmet, et la demande se fait par WhatsApp avec 25 % d'acompte. Aucun paiement ne passe par le site, juste le plan.",
       "Le soir tombe tôt, vers 17h30, et c'est le moment de ralentir : un thé chaud dans un café de Sultanahmet, puis la vieille ville sous les lumières. Le programme nocturne de Topkapi, lui, est une visite d'été, il ne faut pas compter dessus en hiver.",
       "Si vous aimez visiter sans bousculade, l'hiver est votre saison, et un guide qui connaît la vieille ville par cœur vous fera gagner les heures que le soleil ne vous donne pas."
      ]
    },
  },
];
