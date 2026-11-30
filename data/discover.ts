import type { Locale } from './tours';

// Discover Istanbul (Ergin, 2026-11-30): a pure browsing section on
// the homepage — photo + a short introduction per place, no booking
// buttons. The list is data-driven so more places can be added later
// (the owner mentioned the Archaeology Museum and a food tour as
// future entries — not added yet). Images reuse the builder's
// attraction photos.
export interface DiscoverPlace {
  id: string;
  img: string;
  name: Record<Locale, string>;
  text: Record<Locale, string>;
}

export const DISCOVER_UI: Record<
  Locale,
  { title: string; sub: string; pageLink: string }
> = {
  en: {
    title: 'Discover Istanbul',
    sub: 'Four corners of the Old City, each a few minutes from the next — get to know them before you build your tour.',
    pageLink: 'More about Istanbul',
  },
  de: {
    title: 'Istanbul entdecken',
    sub: 'Vier Ecken der Altstadt, nur wenige Minuten voneinander entfernt — lernen Sie sie kennen, bevor Sie Ihre Tour zusammenstellen.',
    pageLink: 'Mehr über Istanbul',
  },
  zh: {
    title: '探索伊斯坦布尔',
    sub: '老城的四个角落，彼此相距仅几分钟——在规划您的旅程之前，先来认识它们。',
    pageLink: '了解更多伊斯坦布尔',
  },
  tr: {
    title: "İstanbul'u Keşfedin",
    sub: "Eski Şehir'in birbirine birkaç dakika uzaklıktaki dört köşesi — turunuzu kurmadan önce onları tanıyın.",
    pageLink: 'İstanbul hakkında daha fazlası',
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
    placesTitle: 'Four places to begin',
    placesSub:
      'The heart of the Old City: four sights, each a few minutes from the next, that together tell the whole story.',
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
    placesTitle: 'Vier Orte für den Anfang',
    placesSub:
      'Das Herz der Altstadt: vier Sehenswürdigkeiten, nur wenige Minuten voneinander entfernt, die zusammen die ganze Geschichte erzählen.',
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
    placesTitle: '从这四处开始',
    placesSub: '老城的心脏：四处景观彼此相距仅几分钟，合在一起讲述完整的故事。',
    cultureTitle: '小品土耳其文化',
    cultureSub: '八篇短文，介绍您将在巴扎遇到的味道与工艺——从果仁蜜饼到咸酸奶。',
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
    placesTitle: 'Başlamak için dört yer',
    placesSub:
      "Eski Şehir'in kalbi: birbirine birkaç dakika uzaklıkta, birlikte bütün hikâyeyi anlatan dört eser.",
    cultureTitle: 'Küçük lokmalarla Türk kültürü',
    cultureSub:
      'Çarşılarda karşılaşacağınız tatlar ve zanaatlar üzerine kısa yazılar — baklavadan ayrana.',
    backToIndex: "İstanbul'u Keşfedin sayfasına dön",
    ctaLine: 'Hayal etmeye yetecek kadar gördünüz mü? Bu yerleri kendi gününüze yerleştirin.',
    ctaLink: 'Gününüzü planlayın',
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
    },
    text: {
      en: 'Home of the Ottoman sultans for nearly 400 years — shaded courtyards, a glittering treasury and the Harem, high above the Bosphorus.',
      de: 'Fast 400 Jahre der Sitz der osmanischen Sultane — schattige Höfe, eine glitzernde Schatzkammer und der Harem, hoch über dem Bosporus.',
      zh: '奥斯曼苏丹近 400 年的居所——林荫庭院、璀璨的珍宝馆与后宫，高踞博斯普鲁斯海峡之上。',
      tr: "Osmanlı sultanlarının yaklaşık 400 yıl evi — gölgeli avlular, göz kamaştıran hazine ve Harem, Boğaz'ın tam üzerinde.",
    },
  },
  {
    id: 'hagia-sophia',
    img: '/img/tour-hs-guided.webp',
    name: {
      en: 'Hagia Sophia',
      de: 'Hagia Sophia',
      zh: '圣索菲亚大教堂',
      tr: 'Ayasofya',
    },
    text: {
      en: 'Raised in 537 and still standing beneath its immense dome — cathedral, mosque and marvel, fifteen centuries in the making.',
      de: 'Erbaut 537 und noch immer unter ihrer gewaltigen Kuppel — Kathedrale, Moschee und Wunderwerk, fünfzehn Jahrhunderte alt.',
      zh: '建于 537 年，至今仍耸立于巨大的穹顶之下——大教堂、清真寺与奇迹，跨越十五个世纪。',
      tr: "537'de yükseldi ve dev kubbesinin altında hâlâ ayakta — katedral, cami ve mucize; on beş yüzyıllık bir hikâye.",
    },
  },
  {
    id: 'basilica-cistern',
    img: '/img/tour-cistern.webp',
    name: {
      en: 'Basilica Cistern',
      de: 'Basilika-Zisterne',
      zh: '地下水宫',
      tr: 'Yerebatan Sarnıcı',
    },
    text: {
      en: 'An underground forest of 336 marble columns from the age of Justinian, standing in cool, still water beneath the Old City.',
      de: 'Ein unterirdischer Wald aus 336 Marmorsäulen aus der Zeit Justinians, in kühlem, stillem Wasser unter der Altstadt.',
      zh: '查士丁尼时代的地下世界：336 根大理石柱静静立于老城之下的清凉水面之中。',
      tr: "Justinianus döneminden yeraltında bir dünya: Eski Şehir'in altında, serin ve durgun suda duran 336 mermer sütun.",
    },
  },
  {
    id: 'grand-bazaar',
    img: '/img/gal-bazaar-gold.webp',
    name: {
      en: 'Grand Bazaar',
      de: 'Großer Basar',
      zh: '大巴扎',
      tr: 'Kapalıçarşı',
    },
    text: {
      en: "One of the world's oldest covered markets, trading since 1461 — 61 streets of carpets, ceramics, jewellery and spice.",
      de: 'Einer der ältesten überdachten Märkte der Welt, seit 1461 — 61 Gassen mit Teppichen, Keramik, Schmuck und Gewürzen.',
      zh: '世界上最古老的有顶市场之一，自 1461 年贸易至今——61 条街道，遍布地毯、陶瓷、珠宝与香料。',
      tr: "1461'den beri ticaretin sürdüğü, dünyanın en eski kapalı çarşılarından biri — halı, seramik, mücevher ve baharatla dolu 61 sokak.",
    },
  },
];

// Turkish Culture — the blog layer of Discover Istanbul (Ergin,
// 2026-11-30): each topic is a real article page at
// /[locale]/discover-istanbul/[id], written to be found on Google.
// Append new topics here like blog posts; the index cards, article
// routes and sitemap all read from this list. Photos only where an
// honest site asset exists (img: '' renders a text-led card) — never
// hotlink external images. Where a topic ends with a bazaar line, it
// names the bazaar, never a specific shop.
export interface CultureTopic {
  id: string; // URL slug, English
  img: string;
  title: Record<Locale, string>;
  teaser: Record<Locale, string>;
  seoTitle: Record<Locale, string>;
  seoDesc: Record<Locale, string>;
  body: Record<Locale, string[]>;
}

export const CULTURE_TOPICS: CultureTopic[] = [
  {
    id: 'turkish-baklava',
    img: '',
    title: {
      en: 'What is Turkish baklava?',
      de: 'Was ist türkische Baklava?',
      zh: '什么是土耳其果仁蜜饼？',
      tr: 'Türk baklavası nedir?',
    },
    teaser: {
      en: "Forty layers of filo, pistachio and syrup — the sultan's dessert.",
      de: 'Vierzig Schichten Filoteig, Pistazie und Sirup — das Dessert des Sultans.',
      zh: '四十层酥皮、开心果与糖浆——苏丹的甜点。',
      tr: 'Kırk kat yufka, fıstık ve şerbet — sultanın tatlısı.',
    },
    seoTitle: {
      en: 'What Is Turkish Baklava? | Discover Istanbul',
      de: 'Was ist türkische Baklava? | Istanbul entdecken',
      zh: '什么是土耳其果仁蜜饼？| 探索伊斯坦布尔',
      tr: "Türk Baklavası Nedir? | İstanbul'u Keşfedin",
    },
    seoDesc: {
      en: "Baklava explained: paper-thin filo, pistachio and syrup, perfected in the Ottoman palace kitchens — and why Gaziantep's version is the most prized.",
      de: 'Baklava erklärt: hauchdünner Filoteig, Pistazie und Sirup, vollendet in den Küchen des osmanischen Palastes — und warum die Version aus Gaziantep als die beste gilt.',
      zh: '果仁蜜饼详解：薄如纸的酥皮、开心果与糖浆，在奥斯曼宫廷厨房中臻于完美——以及为何加济安泰普的版本最负盛名。',
      tr: "Baklava anlatılıyor: incecik yufka, fıstık ve şerbet; Osmanlı saray mutfağında mükemmelleşti — Gaziantep'inkinin neden en makbulü olduğunu da.",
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
    },
  },
  {
    id: 'turkish-coffee',
    img: '',
    title: {
      en: 'What makes Turkish coffee different?',
      de: 'Was macht türkischen Kaffee anders?',
      zh: '土耳其咖啡有何不同？',
      tr: 'Türk kahvesini farklı kılan ne?',
    },
    teaser: {
      en: 'Slow-brewed in a copper cezve — thick, intense, unfiltered.',
      de: 'Langsam im Kupfer-Cezve gekocht — stark, intensiv, ungefiltert.',
      zh: '在铜壶 cezve 中慢煮——浓厚、强烈、不滤渣。',
      tr: 'Bakır cezvede ağır ağır — yoğun, köpüklü, telvesiyle.',
    },
    seoTitle: {
      en: 'Turkish Coffee: The Cezve and the Ritual | Discover Istanbul',
      de: 'Türkischer Kaffee: Cezve und Ritual | Istanbul entdecken',
      zh: '土耳其咖啡：铜壶与仪式 | 探索伊斯坦布尔',
      tr: "Türk Kahvesi: Cezve ve Ritüel | İstanbul'u Keşfedin",
    },
    seoDesc: {
      en: 'Turkish coffee explained: finely ground, simmered in a cezve, served unfiltered — and why UNESCO listed its culture as Intangible Cultural Heritage in 2013.',
      de: 'Türkischer Kaffee erklärt: fein gemahlen, im Cezve gekocht, ungefiltert serviert — und warum die UNESCO seine Kultur 2013 in die Liste des immateriellen Kulturerbes aufnahm.',
      zh: '土耳其咖啡详解：研磨极细，在 cezve 中慢煮，不滤渣直接上桌——以及为何联合国教科文组织于 2013 年将其文化列入非物质文化遗产名录。',
      tr: "Türk kahvesi anlatılıyor: incecik öğütülür, cezvede pişer, telvesiyle sunulur — UNESCO'nun 2013'te kültürünü neden Somut Olmayan Kültürel Miras listesine aldığını da.",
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
    },
  },
  {
    id: 'turkish-delight',
    img: '',
    title: {
      en: 'What is Turkish delight (lokum)?',
      de: 'Was ist Turkish Delight (Lokum)?',
      zh: '什么是土耳其软糖（lokum）？',
      tr: 'Lokum nedir?',
    },
    teaser: {
      en: 'Soft, jewel-like cubes — the sweet Istanbul gave the world.',
      de: 'Weiche, juwelenartige Würfel — die Süßigkeit, die Istanbul der Welt schenkte.',
      zh: '柔软如宝石的方块——伊斯坦布尔送给世界的甜点。',
      tr: "Yumuşacık, mücevher gibi küpler — İstanbul'un dünyaya armağanı.",
    },
    seoTitle: {
      en: "Turkish Delight (Lokum): Hacı Bekir's Sweet | Discover Istanbul",
      de: 'Turkish Delight (Lokum): Hacı Bekirs Süßigkeit | Istanbul entdecken',
      zh: '土耳其软糖（lokum）：哈吉·贝基尔的甜点 | 探索伊斯坦布尔',
      tr: "Lokum: Hacı Bekir'in Tatlısı | İstanbul'u Keşfedin",
    },
    seoDesc: {
      en: 'Lokum explained: rosewater, mastic and pomegranate cubes that took shape in Istanbul in the late 18th century, in the shop of the confectioner Hacı Bekir.',
      de: 'Lokum erklärt: Würfel mit Rosenwasser, Mastix und Granatapfel, die im späten 18. Jahrhundert in Istanbul Form annahmen — im Geschäft des Zuckerbäckers Hacı Bekir.',
      zh: '软糖详解：玫瑰水、乳香与石榴风味的方块，18 世纪末在伊斯坦布尔成形——出自糖果师哈吉·贝基尔之店。',
      tr: "Lokum anlatılıyor: gül suyu, sakız ve nar aromalı küpler; 18. yüzyılın sonlarında İstanbul'da, şekerci Hacı Bekir'in dükkânında bugünkü hâlini aldı.",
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
    },
  },
  {
    id: 'saffron',
    img: '',
    title: {
      en: 'Why is saffron so precious?',
      de: 'Warum ist Safran so kostbar?',
      zh: '藏红花为何如此珍贵？',
      tr: 'Safran neden bu kadar değerli?',
    },
    teaser: {
      en: 'Three red threads in every flower, gathered by hand.',
      de: 'Drei rote Fäden in jeder Blüte, von Hand geerntet.',
      zh: '每朵花只有三根红色花丝，全靠手工采摘。',
      tr: 'Her çiçekte üç kırmızı tel, hepsi elle toplanır.',
    },
    seoTitle: {
      en: 'Saffron: The Spice of Safranbolu | Discover Istanbul',
      de: 'Safran: Das Gewürz von Safranbolu | Istanbul entdecken',
      zh: '藏红花：萨夫兰博卢的香料 | 探索伊斯坦布尔',
      tr: "Safran: Safranbolu'nun Baharatı | İstanbul'u Keşfedin",
    },
    seoDesc: {
      en: 'Saffron explained: three hand-picked threads per crocus flower, a harvest of patience — and the Black Sea town of Safranbolu that carries its name.',
      de: 'Safran erklärt: drei handgepflückte Fäden pro Krokusblüte, eine Ernte der Geduld — und die Schwarzmeerstadt Safranbolu, die seinen Namen trägt.',
      zh: '藏红花详解：每朵番红花只有三根花丝，全靠手工采摘，是一场耐心的收获——以及以它命名的黑海小镇萨夫兰博卢。',
      tr: "Safran anlatılıyor: her çiğdem çiçeğinde elle toplanan üç tel, sabır isteyen bir hasat — ve adını ondan alan Karadeniz kasabası Safranbolu.",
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
    },
  },
  {
    id: 'turkish-tea',
    img: '',
    title: {
      en: 'How do the Turks drink their tea?',
      de: 'Wie trinken die Türken ihren Tee?',
      zh: '土耳其人如何喝茶？',
      tr: 'Türkler çayını nasıl içer?',
    },
    teaser: {
      en: 'Strong, in a tulip glass, all day long.',
      de: 'Stark, im Tulpenglas, den ganzen Tag.',
      zh: '浓烈，用郁金香杯，从早喝到晚。',
      tr: 'Demli, ince belli bardakta, gün boyu.',
    },
    seoTitle: {
      en: 'Turkish Tea: The Tulip Glass Ritual | Discover Istanbul',
      de: 'Türkischer Tee: Das Ritual im Tulpenglas | Istanbul entdecken',
      zh: '土耳其茶：郁金香杯的仪式 | 探索伊斯坦布尔',
      tr: "Türk Çayı: İnce Belli Bardak Ritüeli | İstanbul'u Keşfedin",
    },
    seoDesc: {
      en: "Turkish tea explained: brewed in a stacked çaydanlık, poured into a tulip-shaped glass, grown around Rize — the drink that keeps Türkiye's day moving.",
      de: 'Türkischer Tee erklärt: im gestapelten Çaydanlık gebrüht, ins Tulpenglas gegossen, angebaut rund um Rize — das Getränk, das den türkischen Tag in Gang hält.',
      zh: '土耳其茶详解：在双层茶壶 çaydanlık 中冲泡，倒入郁金香形玻璃杯，茶叶产自里泽周边——让土耳其的一天运转的饮品。',
      tr: "Türk çayı anlatılıyor: çaydanlıkta demlenir, ince belli bardağa konur, Rize çevresinde yetişir — Türkiye'nin gününü döndüren içecek.",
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
    },
  },
  {
    id: 'turkish-carpets',
    img: '/img/tour-carpet.webp',
    title: {
      en: 'What makes a Turkish carpet special?',
      de: 'Was macht einen türkischen Teppich besonders?',
      zh: '土耳其地毯有何特别之处？',
      tr: 'Türk halısını özel kılan ne?',
    },
    teaser: {
      en: 'Millions of knots — each carpet a story in wool and silk.',
      de: 'Millionen von Knoten — jeder Teppich eine Geschichte aus Wolle und Seide.',
      zh: '数百万个绳结——每张地毯都是羊毛与丝线织成的故事。',
      tr: 'Milyonlarca düğüm — her halı, yün ve ipekten bir hikâye.',
    },
    seoTitle: {
      en: 'Turkish Carpets: Knots, Dyes and Motifs | Discover Istanbul',
      de: 'Türkische Teppiche: Knoten, Farben und Motive | Istanbul entdecken',
      zh: '土耳其地毯：绳结、染料与纹样 | 探索伊斯坦布尔',
      tr: "Türk Halıları: Düğüm, Boya ve Motif | İstanbul'u Keşfedin",
    },
    seoDesc: {
      en: 'Turkish carpets explained: hand-knotted in wool or silk, dyed with roots and plants, patterned with motifs that speak of protection, abundance and home.',
      de: 'Türkische Teppiche erklärt: von Hand geknüpft aus Wolle oder Seide, gefärbt mit Wurzeln und Pflanzen, gemustert mit Motiven, die von Schutz, Fülle und Heimat erzählen.',
      zh: '土耳其地毯详解：以羊毛或丝线手工打结，用根茎与植物染色，纹样诉说着守护、丰饶与家园。',
      tr: 'Türk halıları anlatılıyor: yün ya da ipekten elle düğümlenir, kök ve bitkilerle boyanır; motifleri korumayı, bereketi ve yuvayı anlatır.',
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
    },
  },
  {
    id: 'iskender-and-doner',
    img: '',
    title: {
      en: "İskender and döner: what's the story?",
      de: 'İskender und Döner: Was steckt dahinter?',
      zh: '伊斯肯德尔与 döner：背后有什么故事？',
      tr: 'İskender ve döner: Hikâyesi ne?',
    },
    teaser: {
      en: 'Döner over buttered pide, born in Bursa in 1867.',
      de: 'Döner auf gebuttertem Pide, geboren 1867 in Bursa.',
      zh: '黄油皮塔饼上的 döner，1867 年诞生于布尔萨。',
      tr: 'Tereyağlı pidenin üzerinde döner; 1867, Bursa doğumlu.',
    },
    seoTitle: {
      en: 'İskender & Döner: The Bursa Original | Discover Istanbul',
      de: 'İskender & Döner: Das Original aus Bursa | Istanbul entdecken',
      zh: '伊斯肯德尔与 döner：布尔萨的原创 | 探索伊斯坦布尔',
      tr: "İskender ve Döner: Bursa'nın Klasiği | İstanbul'u Keşfedin",
    },
    seoDesc: {
      en: "İskender explained: döner laid over buttered pide with tomato sauce and browned butter, created in Bursa in 1867 by İskender Efendi — Türkiye's most loved plate.",
      de: 'İskender erklärt: Döner auf gebuttertem Pide mit Tomatensauce und gebräunter Butter, 1867 in Bursa von İskender Efendi geschaffen — der beliebteste Teller der Türkei.',
      zh: '伊斯肯德尔详解：döner 铺在黄油皮塔饼上，淋上番茄酱与焦黄油，1867 年由布尔萨的伊斯肯德尔师傅创制——土耳其最受欢迎的一盘菜。',
      tr: "İskender anlatılıyor: tereyağlı pidenin üzerinde döner, domates sosu ve kızgın tereyağı; 1867'de Bursa'da İskender Efendi'nin yarattığı, Türkiye'nin en sevilen tabağı.",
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
    },
  },
  {
    id: 'ayran',
    img: '',
    title: {
      en: 'What is ayran?',
      de: 'Was ist Ayran?',
      zh: '什么是 ayran（咸酸奶）？',
      tr: 'Ayran nedir?',
    },
    teaser: {
      en: 'Yogurt, water and salt — the cool answer to a hot kebab.',
      de: 'Joghurt, Wasser und Salz — die kühle Antwort auf einen heißen Kebab.',
      zh: '酸奶、水和盐——热乎烤肉的清凉搭档。',
      tr: 'Yoğurt, su ve tuz — sıcak kebabın serin cevabı.',
    },
    seoTitle: {
      en: "Ayran: Türkiye's Yogurt Drink | Discover Istanbul",
      de: 'Ayran: Das Joghurtgetränk der Türkei | Istanbul entdecken',
      zh: 'Ayran：土耳其的酸奶饮品 | 探索伊斯坦布尔',
      tr: "Ayran: Türkiye'nin Yoğurt İçeceği | İstanbul'u Keşfedin",
    },
    seoDesc: {
      en: "Ayran explained: yogurt, water and a pinch of salt, whisked frothy and served ice cold — the everyday drink of the Turkish table, and the kebab's best friend.",
      de: 'Ayran erklärt: Joghurt, Wasser und eine Prise Salz, schaumig geschlagen und eiskalt serviert — das Alltagsgetränk des türkischen Tisches und der beste Freund des Kebabs.',
      zh: 'Ayran 详解：酸奶、水和一撮盐，搅打至起泡，冰镇上桌——土耳其餐桌的日常饮品，也是烤肉的最佳搭档。',
      tr: 'Ayran anlatılıyor: yoğurt, su ve bir tutam tuz; köpürene kadar çırpılır, buz gibi servis edilir — Türk sofrasının günlük içeceği ve kebabın en iyi dostu.',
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
    },
  },
];
