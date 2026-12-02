// Tour content + UI strings (EN/DE/ZH) — extracted from the verified dossier data.
// Prices do NOT live here: they live in data/prices.json and are editable in /admin.
export type Locale = 'en' | 'de' | 'zh' | 'tr' | 'ru';
export const LOCALES: Locale[] = ['en', 'de', 'zh', 'tr', 'ru'];
export const VIDEO_URL = '/img/hero-video.webm';
export interface TourContent { name: string; tagline: string; intro: string; duration: string; group: string; desc: string; included: string[]; not_included: string[]; note: string; }
export interface TourDef { img: string; meeting?: Record<Locale, string>; content: Record<Locale, TourContent>; }
export const TOUR_ORDER: string[] = ["full-day-istanbul", "half-day-istanbul", "hagia-sophia", "topkapi-palace", "basilica-cistern", "sultanahmet-hippodrome", "bazaars-tour", "bosphorus-yacht", "topkapi-night", "traditional-handicrafts"];
// Seasonal tours: shown in the menu and on their own page, but NOT bookable
// and shown without a price (badge + note instead). Never offered in the
// hero SearchBar options or as a second tour in AddToBooking.
export const SEASONAL_TOURS: string[] = ['topkapi-night'];
export const TOURS: Record<string, TourDef> = {
 "hagia-sophia": {
  "img": "tour-hs-guided.webp",
  "content": {
   "en": {
    "name": "Hagia Sophia Tour",
    "tagline": "One hour inside the great church-mosque, with the guide who knows it best.",
    "intro": "Built in 537 as the world's greatest cathedral, Hagia Sophia was the spiritual heart of Byzantium for nearly a thousand years before becoming an Ottoman imperial mosque. Its vast dome and golden mosaics still leave visitors speechless.",
    "duration": "1 hour",
    "group": "Private group, up to 8 guests",
    "desc": "Hagia Sophia with a private licensed guide for your party only — the great dome, the Upper Gallery mosaics and the Deësis, explained by a Byzantine and Ottoman specialist with 32 years in Sultanahmet. Add the skip-the-line entrance ticket below with one click, or bring your own. After the tour you are free to stay inside until closing time.",
    "included": [
     "Private licensed guide for your party only",
     "Flexible start time, arranged with your guide",
     "Stay inside after the tour until closing time"
    ],
    "not_included": [
     "Entrance ticket — add it below, or buy your own",
     "Hotel pickup and drop-off",
     "Gratuities"
    ],
    "note": "One price per group of up to 8 guests. Children aged 0–6 enter free — please bring a valid passport for them."
   },
   "de": {
    "name": "Hagia-Sophia-Tour",
    "tagline": "Eine Stunde in der großen Kirchenmoschee — mit dem Guide, der sie am besten kennt.",
    "intro": "537 als größte Kathedrale der Welt erbaut, war die Hagia Sophia fast tausend Jahre das geistige Herz von Byzanz, bevor sie zur osmanischen Kaisermoschee wurde. Ihre gewaltige Kuppel und die goldenen Mosaike lassen Besucher bis heute staunen.",
    "duration": "1 Stunde",
    "group": "Private Gruppe, bis zu 8 Gäste",
    "desc": "Die Hagia Sophia mit einem privaten, lizenzierten Guide nur für Ihre Gruppe — die große Kuppel, die Mosaiken der Oberen Galerie und die Deësis, erklärt von einem Byzanz- und Osmanen-Spezialisten mit 32 Jahren Erfahrung in Sultanahmet. Fügen Sie unten mit einem Klick das Eintrittsticket ohne Anstehen hinzu oder bringen Sie Ihr eigenes mit. Nach der Tour können Sie bis zur Schließung im Inneren bleiben.",
    "included": [
     "Privater lizenzierter Guide nur für Ihre Gruppe",
     "Flexibler Beginn, mit Ihrem Guide abgestimmt",
     "Nach der Tour bis zur Schließung bleiben"
    ],
    "not_included": [
     "Eintrittsticket — unten hinzufügen oder selbst kaufen",
     "Hotelabholung und Rücktransfer",
     "Trinkgelder"
    ],
    "note": "Ein Preis pro Gruppe von bis zu 8 Gästen. Kinder von 0–6 Jahren haben freien Eintritt — bitte bringen Sie einen gültigen Reisepass für sie mit."
   },
   "zh": {
    "name": "圣索菲亚大教堂之旅",
    "tagline": "在这座伟大的教堂-清真寺内参观一小时，由最了解它的导游为您讲解。",
    "intro": "圣索菲亚大教堂建于 537 年，曾是世界上最大的教堂，近千年间一直是拜占庭的精神中心，后来成为奥斯曼帝国清真寺。它宏伟的穹顶和金色镶嵌画至今仍令游客叹为观止。",
    "duration": "1 小时",
    "group": "私人团，最多 8 人",
    "desc": "由私人持证导游专为您的团队讲解圣索菲亚大教堂——宏伟的穹顶、上层画廊的镶嵌画与《代伊西斯》，由一位在苏丹艾哈迈德区执业 32 年的拜占庭与奥斯曼文化专家为您解读。在下方一键添加免排队门票，或自备门票。导览结束后，您可以继续停留在馆内直至闭馆。",
    "included": [
     "专为您的团队服务的私人持证导游",
     "开始时间灵活，与导游协商",
     "导览结束后可停留至闭馆"
    ],
    "not_included": [
     "门票——可在下方添加，或自行购买",
     "酒店接送",
     "小费"
    ],
    "note": "每组一个价格，最多 8 人。0–6 岁儿童免费入场——请携带其有效护照。"
   },
   "tr": {
    "name": "Ayasofya Turu",
    "tagline": "Lisanslı rehberinizle Üst Galeri'de bir saat — tüm hikâyesiyle.",
    "intro": "537 yılında dünyanın en büyük katedrali olarak inşa edilen Ayasofya, yaklaşık bin yıl Bizans'ın ruhani kalbi oldu, sonra Osmanlı'nın en önemli camisine dönüştü. Devasa kubbesi ve altın mozaikleri bugün hâlâ görenleri büyülüyor.",
    "duration": "1 saat",
    "group": "Özel grup, en fazla 8 kişi",
    "desc": "Rehberiniz sizi bilet gişesinin yanındaki buluşma noktasında karşılar ve Üst Galeri'ye götürür: İmparator Locası, VI. Leon mozaiği, Viking grafitisi ve kubbenin 55 metreden süzülen ışığı. Turdan sonra kapanış saatine kadar içeride kalabilirsiniz.",
    "included": [
     "Lisanslı uzman rehber",
     "Özel grup — en fazla 8 kişi",
     "Tur sonrası kapanışa kadar içeride kalma"
    ],
    "not_included": [
     "Giriş bileti (isterseniz aşağıdan ekleyin)",
     "Otelden alma ve bırakma",
     "Bahşişler"
    ],
    "note": "Turu rezerve edin; biletlerinizi de isterseniz ekleyin — hızlı giriş bileti kişi başı normal fiyat + €2,50'dir."
   },
   "ru": {
    "desc": "Айя-София с частным лицензированным гидом только для вашей компании — великий купол, мозаики Верхней галереи и «Деисус» в рассказе специалиста по Византии и Османской империи с 32-летним опытом работы в Султанахмете. Добавьте входной билет без очереди ниже в один клик или приходите со своим. После экскурсии вы можете оставаться внутри до закрытия.",
    "duration": "1 час",
    "group": "Частная группа, до 8 гостей",
    "included": [
     "Частный лицензированный гид только для вашей группы",
     "Гибкое время начала, по согласованию с гидом",
     "После экскурсии можно остаться внутри до закрытия"
    ],
    "intro": "Построенная в 537 году как величайший собор мира, Айя-София почти тысячу лет была духовным сердцем Византии, а затем стала султанской мечетью Османской империи. Её огромный купол и золотые мозаики до сих пор оставляют посетителей без слов.",
    "name": "Экскурсия по Айя-Софии",
    "not_included": [
     "Входной билет — добавьте ниже или купите свой",
     "Трансфер из отеля и обратно",
     "Чаевые"
    ],
    "note": "Одна цена за группу до 8 гостей. Дети от 0 до 6 лет проходят бесплатно — пожалуйста, возьмите для них действующий паспорт.",
    "tagline": "Один час внутри великой церкви-мечети — с гидом, который знает её лучше всех."
   }
  }
 },
 "topkapi-palace": {
  "img": "tour-topkapi-private.webp",
  "content": {
   "en": {
    "name": "Topkapi Palace Tour",
    "tagline": "The palace and the Harem with your own private guide.",
    "intro": "For nearly 400 years Topkapi Palace was the home of the Ottoman sultans and the seat of their government. Behind its gates lie the Imperial Treasury, the sacred relics, and the Harem — a small city of courtyards, kiosks and secrets above the Bosphorus.",
    "duration": "2 hours",
    "group": "Private group, up to 8 guests",
    "desc": "A private tour of Topkapi Palace and its Harem with a licensed guide. Walk the courtyards, the treasury and the Harem quarters where the Ottoman sultans lived and ruled for nearly 400 years. Add the skip-the-line entrance ticket below with one click, or bring your own.",
    "included": [
     "Private licensed live guide",
     "Harem section included in the tour route"
    ],
    "not_included": [
     "Entrance ticket — add it below, or buy your own",
     "Hotel pickup and drop-off",
     "Gratuities"
    ],
    "note": "One price per group of up to 8 guests."
   },
   "de": {
    "name": "Topkapi-Palast-Tour",
    "tagline": "Der Palast und der Harem mit Ihrem eigenen privaten Guide.",
    "intro": "Fast 400 Jahre war der Topkapi-Palast Wohnsitz der osmanischen Sultane und Sitz der Regierung. Hinter seinen Toren warten die Schatzkammer, die heiligen Reliquien und der Harem — eine kleine Stadt aus Höfen, Kiosken und Geheimnissen über dem Bosporus.",
    "duration": "2 Stunden",
    "group": "Private Gruppe, bis zu 8 Gäste",
    "desc": "Eine private Führung durch den Topkapi-Palast und seinen Harem mit einem lizenzierten Guide. Spazieren Sie durch die Höfe, die Schatzkammer und die Haremsgemächer, in denen die osmanischen Sultane fast 400 Jahre lebten und regierten. Fügen Sie unten mit einem Klick das Eintrittsticket ohne Anstehen hinzu oder bringen Sie Ihr eigenes mit.",
    "included": [
     "Privater lizenzierter Live-Guide",
     "Harem-Bereich ist Teil der Tourroute"
    ],
    "not_included": [
     "Eintrittsticket — unten hinzufügen oder selbst kaufen",
     "Hotelabholung und Rücktransfer",
     "Trinkgelder"
    ],
    "note": "Ein Preis pro Gruppe von bis zu 8 Gästen."
   },
   "zh": {
    "name": "托普卡珀皇宫之旅",
    "tagline": "与您的私人导游参观皇宫与后宫。",
    "intro": "近 400 年来，托普卡帕宫一直是奥斯曼苏丹的居所和帝国政府的所在地。宫门之内有帝国宝库、神圣遗物和后宫——一座位于博斯普鲁斯海峡之上的庭院与秘密之城。",
    "duration": "2 小时",
    "group": "私人团，最多 8 人",
    "desc": "由持证导游带领的托普卡珀皇宫及后宫私人导览。漫步于庭院、珍宝馆和后宫——奥斯曼苏丹近 400 年生活与统治之地。在下方一键添加免排队门票，或自备门票。",
    "included": [
     "私人持证真人导游",
     "行程包含后宫区域"
    ],
    "not_included": [
     "门票——可在下方添加，或自行购买",
     "酒店接送",
     "小费"
    ],
    "note": "每组一个价格，最多 8 人。"
   },
   "tr": {
    "name": "Topkapı Sarayı Turu",
    "tagline": "İki saat boyunca saray avluları, Harem ve hazine daireleri.",
    "intro": "Topkapı Sarayı, yaklaşık 400 yıl boyunca Osmanlı sultanlarının evi ve devletin yönetim merkeziydi. Kapılarının ardında Hazine, kutsal emanetler ve sırlarla dolu Harem sizi bekliyor.",
    "duration": "2 saat",
    "group": "Özel grup, en fazla 8 kişi",
    "desc": "Rehberinizle sarayın dört avlusunu gezin: Bab-ı Hümayun, mutfaklar ve porselenler, Silahlar Bölümü, Hazine ve Harem (ana bilet dahilse). Kalabalığı atlatmak için en sakin giriş saatini seçiyoruz.",
    "included": [
     "Lisanslı uzman rehber",
     "Özel grup — en fazla 8 kişi",
     "Sizin temponuza göre esnek rota"
    ],
    "not_included": [
     "Giriş bileti (isterseniz aşağıdan ekleyin)",
     "Otelden alma ve bırakma",
     "Bahşişler"
    ],
    "note": "Turu rezerve edin; biletlerinizi de isterseniz ekleyin — hızlı giriş bileti kişi başı normal fiyat + €2,50'dir."
   },
   "ru": {
    "desc": "Частная экскурсия по дворцу Топкапы и его Гарему с лицензированным гидом. Пройдите по дворам, сокровищнице и покоям Гарема, где османские султаны жили и правили почти 400 лет. Добавьте входной билет без очереди ниже в один клик или приходите со своим.",
    "duration": "2 часа",
    "group": "Частная группа, до 8 гостей",
    "included": [
     "Частный лицензированный гид",
     "Раздел Гарема включён в маршрут экскурсии"
    ],
    "intro": "Почти 400 лет дворец Топкапы был домом османских султанов и резиденцией их правительства. За его воротами — Императорская сокровищница, священные реликвии и Гарем: маленький город дворов, павильонов и тайн над Босфором.",
    "name": "Экскурсия по дворцу Топкапы",
    "not_included": [
     "Входной билет — добавьте ниже или купите свой",
     "Трансфер из отеля и обратно",
     "Чаевые"
    ],
    "note": "Одна цена за группу до 8 гостей.",
    "tagline": "Дворец и Гарем — с вашим собственным частным гидом."
   }
  }
 },
 "basilica-cistern": {
  "img": "tour-cistern.webp",
  "content": {
   "en": {
    "name": "Basilica Cistern Tour",
    "tagline": "The underground palace of columns, Medusa heads and still water.",
    "intro": "Hidden beneath the streets of Sultanahmet, this vast underground water palace was built by Emperor Justinian in the 6th century. Walk between 336 marble columns rising from the water — and find the two mysterious Medusa heads.",
    "duration": "45 minutes",
    "group": "Private group, up to 8 guests",
    "desc": "Descend into Justinian's great underground cistern — 336 marble columns rising from the water, the famous Medusa heads, and one of the most atmospheric places in Istanbul. Your private guide brings the Byzantine engineering and the legends to life in 45 minutes. Add the skip-the-line entrance ticket below with one click, or bring your own.",
    "included": [
     "Private licensed live guide"
    ],
    "not_included": [
     "Entrance ticket — add it below, or buy your own",
     "Hotel pickup and drop-off",
     "Gratuities"
    ],
    "note": "One price per group of up to 8 guests."
   },
   "de": {
    "name": "Basilika-Zisterne-Tour (Yerebatan)",
    "tagline": "Der unterirdische Palast aus Säulen, Medusenhäuptern und stillem Wasser.",
    "intro": "Verborgen unter den Straßen von Sultanahmet liegt diese riesige unterirdische Wasserkathedrale, erbaut im 6. Jahrhundert von Kaiser Justinian. Gehen Sie zwischen 336 Marmorsäulen, die aus dem Wasser ragen — und finden Sie die zwei geheimnisvollen Medusenhäupter.",
    "duration": "45 Minuten",
    "group": "Private Gruppe, bis zu 8 Gäste",
    "desc": "Steigen Sie hinab in Justinians große unterirdische Zisterne — 336 Marmorsäulen, die aus dem Wasser ragen, die berühmten Medusenhäupter und einer der stimmungsvollsten Orte Istanbuls. Ihr privater Guide erweckt die byzantinische Ingenieurskunst und die Legenden in 45 Minuten zum Leben. Fügen Sie unten mit einem Klick das Eintrittsticket ohne Anstehen hinzu oder bringen Sie Ihr eigenes mit.",
    "included": [
     "Privater lizenzierter Live-Guide"
    ],
    "not_included": [
     "Eintrittsticket — unten hinzufügen oder selbst kaufen",
     "Hotelabholung und Rücktransfer",
     "Trinkgelder"
    ],
    "note": "Ein Preis pro Gruppe von bis zu 8 Gästen."
   },
   "zh": {
    "name": "地下水宫之旅",
    "tagline": "由石柱、美杜莎头像与静水组成的地下宫殿。",
    "intro": "这座巨大的地下蓄水池隐藏在苏丹艾哈迈德的街道之下，由查士丁尼皇帝于 6 世纪建造。在 336 根从水中升起的大理石柱之间漫步，寻找两颗神秘的美杜莎头像。",
    "duration": "45 分钟",
    "group": "私人团，最多 8 人",
    "desc": "走进查士丁尼大帝的地下蓄水池——336 根大理石柱从水中升起，著名的美杜莎头像，这里是伊斯坦布尔最具氛围感的地方之一。您的私人导游将在 45 分钟内为您讲述拜占庭工程与传说。在下方一键添加免排队门票，或自备门票。",
    "included": [
     "私人持证真人导游"
    ],
    "not_included": [
     "门票——可在下方添加，或自行购买",
     "酒店接送",
     "小费"
    ],
    "note": "每组一个价格，最多 8 人。"
   },
   "tr": {
    "name": "Yerebatan Sarnıcı Turu",
    "tagline": "Medusa başlarının ve yeraltı sarayının 45 dakikalık hikâyesi.",
    "intro": "Sultanahmet'in sokaklarının altında saklı bu dev yeraltı sarnıcı, 6. yüzyılda İmparator Justinianus tarafından yaptırıldı. Suyun içinden yükselen 336 mermer sütunun arasında yürüyün ve iki gizemli Medusa başını bulun.",
    "duration": "45 dakika",
    "group": "Özel grup, en fazla 8 kişi",
    "desc": "Bizans'ın en büyük sarnıcına inin: 336 sütun, iki Medusa başı ve suda yüzen balıkların sessizliği. Rehberiniz sarnıcın neden ve nasıl yapıldığını ve hangi filmlerde göründüğünü anlatır.",
    "included": [
     "Lisanslı uzman rehber",
     "Özel grup — en fazla 8 kişi"
    ],
    "not_included": [
     "Giriş bileti (isterseniz aşağıdan ekleyin)",
     "Otelden alma ve bırakma"
    ],
    "note": "Turu rezerve edin; biletlerinizi de isterseniz ekleyin — hızlı giriş bileti kişi başı normal fiyat + €2,50'dir."
   },
   "ru": {
    "desc": "Спуститесь в огромное подземное водохранилище Юстиниана — 336 мраморных колонн, поднимающихся из воды, знаменитые головы Медузы и одно из самых атмосферных мест Стамбула. Ваш частный гид за 45 минут оживит византийскую инженерию и легенды. Добавьте входной билет без очереди ниже в один клик или приходите со своим.",
    "duration": "45 минут",
    "group": "Частная группа, до 8 гостей",
    "included": [
     "Частный лицензированный гид"
    ],
    "intro": "Под улицами Султанахмета скрыт огромный подземный водный дворец, построенный императором Юстинианом в VI веке. Пройдите между 336 мраморными колоннами, поднимающимися из воды, — и найдите две загадочные головы Медузы.",
    "name": "Экскурсия в Цистерну Базилику",
    "not_included": [
     "Входной билет — добавьте ниже или купите свой",
     "Трансфер из отеля и обратно",
     "Чаевые"
    ],
    "note": "Одна цена за группу до 8 гостей.",
    "tagline": "Подземный дворец колонн, голов Медузы и тихой воды."
   }
  }
 },
 "sultanahmet-hippodrome": {
  "img": "tour-bluemosque.webp",
  "meeting": {
   "en": "In front of the Four Seasons Hotel, Sultanahmet",
   "de": "Vor dem Four Seasons Hotel, Sultanahmet",
   "zh": "苏丹艾哈迈德区四季酒店门前",
   "tr": "Sultanahmet'teki Four Seasons Oteli önü",
   "ru": "Перед отелем Four Seasons, Султанахмет"
  },
  "content": {
   "en": {
    "name": "Sultanahmet & Hippodrome Tour",
    "tagline": "The Blue Mosque and the ancient Hippodrome, where the city began.",
    "intro": "The Hippodrome was the beating heart of Byzantine Constantinople, where emperors watched chariot races with 100,000 spectators. Today the Egyptian Obelisk, the Serpent Column and the German Fountain still stand in the square beside the Blue Mosque.",
    "duration": "About 45 minutes",
    "group": "Private group, up to 8 guests",
    "desc": "A short, rich walk through the heart of old Constantinople: the Sultanahmet (Blue) Mosque with its six minarets and İznik tiles, and the Hippodrome — the Egyptian Obelisk, the Serpent Column and the German Fountain — with the stories of the empire that built them. There is no entrance ticket for this tour; the mosque entry is free. We meet in front of the Four Seasons Hotel in Sultanahmet.",
    "included": [
     "Private licensed live guide",
     "Blue Mosque entry — free"
    ],
    "not_included": [
     "Hotel pickup and drop-off",
     "Gratuities"
    ],
    "note": "Modest dress is required for the mosque. Meeting point: in front of the Four Seasons Hotel, Sultanahmet."
   },
   "de": {
    "name": "Sultanahmet & Hippodrom-Tour",
    "tagline": "Die Blaue Moschee und das antike Hippodrom — wo die Stadt begann.",
    "intro": "Das Hippodrom war das schlagende Herz des byzantinischen Konstantinopel, wo Kaiser vor 100.000 Zuschauern Wagenrennen sahen. Heute stehen der Ägyptische Obelisk, die Schlangensäule und der Deutsche Brunnen noch immer auf dem Platz neben der Blauen Moschee.",
    "duration": "Etwa 45 Minuten",
    "group": "Private Gruppe, bis zu 8 Gäste",
    "desc": "Ein kurzer, reicher Spaziergang durch das Herz des alten Konstantinopel: die Sultanahmet-Moschee (Blaue Moschee) mit ihren sechs Minaretten und İznik-Fliesen und das Hippodrom — der Ägyptische Obelisk, die Schlangensäule und der Deutsche Brunnen — mit den Geschichten des Reiches, das sie erbaute. Für diese Tour gibt es kein Eintrittsticket; der Moscheeeintritt ist frei. Treffpunkt ist vor dem Four Seasons Hotel in Sultanahmet.",
    "included": [
     "Privater lizenzierter Live-Guide",
     "Eintritt in die Blaue Moschee — kostenlos"
    ],
    "not_included": [
     "Hotelabholung und Rücktransfer",
     "Trinkgelder"
    ],
    "note": "Für die Moschee ist angemessene Kleidung erforderlich. Treffpunkt: vor dem Four Seasons Hotel, Sultanahmet."
   },
   "zh": {
    "name": "苏丹艾哈迈德与竞技场之旅",
    "tagline": "蓝色清真寺与古竞技场——这座城市开始的地方。",
    "intro": "竞技场曾是拜占庭君士坦丁堡的心脏，皇帝们曾在此与十万名观众一起观看战车比赛。如今，埃及方尖碑、蛇柱和德国喷泉仍矗立在蓝色清真寺旁的广场上。",
    "duration": "约 45 分钟",
    "group": "私人团，最多 8 人",
    "desc": "一次短暂而丰富的漫步，穿越古君士坦丁堡的心脏：拥有六座宣礼塔与伊兹尼克瓷砖的苏丹艾哈迈德清真寺（蓝色清真寺），以及竞技场——埃及方尖碑、蛇柱与德国喷泉——并聆听建造它们的帝国的故事。本行程无需门票；清真寺免费入场。我们在苏丹艾哈迈德区四季酒店门前集合。",
    "included": [
     "私人持证真人导游",
     "蓝色清真寺入场——免费"
    ],
    "not_included": [
     "酒店接送",
     "小费"
    ],
    "note": "进入清真寺需着装得体。集合点：苏丹艾哈迈德区四季酒店门前。"
   },
   "tr": {
    "name": "Sultanahmet ve Hipodrom Turu",
    "tagline": "Sultanahmet Camii ve antik Hipodrom — meydanın tamamı 45 dakikada.",
    "intro": "Hippodrom, Bizans Konstantinopolis'inin kalbiydi; imparatorlar burada 100.000 seyirciyle araba yarışlarını izlerdi. Bugün Mısır Dikilitaşı, Yılanlı Sütun ve Alman Çeşmesi, Sultanahmet Camii'nin yanında hâlâ ayakta.",
    "duration": "Yaklaşık 45 dakika",
    "group": "Özel grup, en fazla 8 kişi",
    "desc": "Buluşma: Sultanahmet'teki Four Seasons Oteli'nin önü. Oradan Sultanahmet Camii'ne (altı minare, 20.000'den fazla İznik çinisi) ve antik Hipodrom'a yürüyoruz: Dikilitaş, Yılanlı Sütun ve Alman Çeşmesi. Bu tur için bilet gerekmez.",
    "included": [
     "Lisanslı uzman rehber",
     "Özel grup — en fazla 8 kişi",
     "Bilet gerekmez — tüm duraklar ücretsiz"
    ],
    "not_included": [
     "Otelden alma ve bırakma",
     "Bahşişler"
    ],
    "note": "Buluşma noktası: Sultanahmet Four Seasons Oteli önü."
   },
   "ru": {
    "desc": "Короткая, насыщенная прогулка по сердцу старого Константинополя: мечеть Султанахмет (Голубая мечеть) с шестью минаретами и изникской плиткой и Ипподром — Египетский обелиск, Змеиная колонна и Немецкий фонтан — с историями империи, которая их построила. Для этого тура входной билет не нужен; вход в мечеть бесплатный. Мы встречаемся перед отелем Four Seasons в Султанахмете.",
    "duration": "Около 45 минут",
    "group": "Частная группа, до 8 гостей",
    "included": [
     "Частный лицензированный гид",
     "Вход в Голубую мечеть — бесплатно"
    ],
    "intro": "Ипподром был бьющимся сердцем византийского Константинополя, где императоры смотрели гонки колесниц вместе со 100 000 зрителей. Сегодня Египетский обелиск, Змеиная колонна и Немецкий фонтан по-прежнему стоят на площади рядом с Голубой мечетью.",
    "name": "Экскурсия по Султанахмету и Ипподрому",
    "not_included": [
     "Трансфер из отеля и обратно",
     "Чаевые"
    ],
    "note": "Для мечети требуется скромная одежда. Место встречи: перед отелем Four Seasons, Султанахмет.",
    "tagline": "Голубая мечеть и древний Ипподром, где начался город."
   }
  }
 },
 "full-day-istanbul": {
  "img": "tour-istanbul-day.webp",
  "meeting": {
   "en": "Arranged with your guide when you book",
   "de": "Wird bei der Buchung mit Ihrem Guide vereinbart",
   "zh": "预订时与导游商定",
   "tr": "Rezervasyonda rehberinizle kararlaştırılır",
   "ru": "Согласовывается с вашим гидом при бронировании"
  },
  "content": {
   "en": {
    "name": "Full-Day Istanbul City Tour",
    "tagline": "A full day, built around what you want to see.",
    "intro": "One day, the whole story of Istanbul: from Byzantium to the Ottomans, at your pace with your private guide. Hagia Sophia, Topkapi, the Cistern and the Hippodrome — the city's greatest sights woven into a single route.",
    "duration": "Up to 6 hours (full day)",
    "group": "Private group, up to 8 guests",
    "desc": "One private guide for a full day, and an itinerary built around you. The classic route links Hagia Sophia, the Blue Mosque, the Hippodrome, Topkapi Palace and the Grand Bazaar — or the day goes wherever your interests lead. You decide the route together with your guide when you meet and during the day.",
    "included": [
     "Private licensed guide for up to 6 hours",
     "Fully flexible itinerary, decided with your guide on the day"
    ],
    "not_included": [
     "Entrance tickets",
     "Food and drinks",
     "Transport",
     "Personal expenses"
    ],
    "note": "One price per group of up to 8 guests."
   },
   "de": {
    "name": "Ganztägige Istanbul-Stadttour",
    "tagline": "Ein ganzer Tag, gebaut um das, was Sie sehen möchten.",
    "intro": "Ein Tag, die ganze Geschichte Istanbuls: von Byzanz zu den Osmanen, in Ihrem Tempo mit Ihrem privaten Guide. Hagia Sophia, Topkapi, die Zisterne und das Hippodrom — die größten Sehenswürdigkeiten der Stadt auf einer Route.",
    "duration": "Bis zu 6 Stunden (ganzer Tag)",
    "group": "Private Gruppe, bis zu 8 Gäste",
    "desc": "Ein privater Guide für einen ganzen Tag und eine Route, die sich ganz nach Ihnen richtet. Die klassische Route verbindet Hagia Sophia, Blaue Moschee, Hippodrom, Topkapi-Palast und den Großen Basar — oder der Tag führt Sie, wohin Ihre Interessen Sie ziehen. Die Route entscheiden Sie gemeinsam mit Ihrem Guide beim Treffen und im Laufe des Tages.",
    "included": [
     "Privater lizenzierter Guide für bis zu 6 Stunden",
     "Vollständig flexible Route, am Tag selbst mit Ihrem Guide entschieden"
    ],
    "not_included": [
     "Eintrittstickets",
     "Essen und Getränke",
     "Transport",
     "Persönliche Ausgaben"
    ],
    "note": "Ein Preis pro Gruppe von bis zu 8 Gästen."
   },
   "zh": {
    "name": "伊斯坦布尔全日城市之旅",
    "tagline": "一整天，围绕您想看的景点安排。",
    "intro": "一天读完伊斯坦布尔的全部故事：从拜占庭到奥斯曼，由您的私人导游把握节奏。圣索菲亚、托普卡帕宫、地下水宫和竞技场——这座城市最伟大的景点，一条路线全部串联。",
    "duration": "最长 6 小时（全天）",
    "group": "私人团，最多 8 人",
    "desc": "一位私人导游陪伴一整天，行程围绕您而定。经典路线串联圣索菲亚大教堂、蓝色清真寺、竞技场、托普卡珀皇宫和大巴扎——或者这一天完全由您的兴趣决定。见面时以及当天行程中，您都可以与导游一起决定路线。",
    "included": [
     "最长 6 小时的私人持证导游",
     "完全灵活的行程，当天与导游共同决定"
    ],
    "not_included": [
     "门票",
     "餐饮",
     "交通",
     "个人开支"
    ],
    "note": "每组一个价格，最多 8 人。"
   },
   "tr": {
    "name": "Tam Gün İstanbul Turu",
    "tagline": "Altı saate kadar özel gününüz — rota aynı gün rehberinizle birlikte belirlenir.",
    "intro": "Bir günde İstanbul'un bütün hikâyesi: Bizans'tan Osmanlı'ya, temponuzu özel rehberiniz belirler. Ayasofya, Topkapı, Yerebatan ve Hippodrom — şehrin en büyük eserleri tek bir rotada.",
    "duration": "En fazla 6 saat",
    "group": "Özel grup, en fazla 8 kişi",
    "desc": "Şehri kendi temponuzda gezin: rehberiniz günün rotasını sizinle birlikte çizer — Ayasofya, Topkapı, Yerebatan, Kapalıçarşı ve Boğaz kıyısı arasından seçim sizin. Biletler, yemek, içecek, ulaşım ve kişisel harcamalar dahil değildir; rehberiniz her durakta en hızlı girişi ve en doğru sırayı ayarlar.",
    "included": [
     "6 saate kadar lisanslı uzman rehber",
     "Özel grup — en fazla 8 kişi",
     "Günün akışına göre esnek rota"
    ],
    "not_included": [
     "Giriş biletleri",
     "Yemek ve içecekler",
     "Ulaşım",
     "Kişisel harcamalar"
    ],
    "note": "Biletler dahil değildir — hangi duraklarda bilet gerektiğini rehberiniz gün içinde söyler; isterseniz biletleri diğer turlarımızdan da ekleyebilirsiniz."
   },
   "ru": {
    "desc": "Один частный гид на весь день и маршрут, построенный вокруг вас. Классический маршрут связывает Айя-Софию, Голубую мечеть, Ипподром, дворец Топкапы и Гранд-базар — или день пойдёт туда, куда ведут ваши интересы. Маршрут вы решаете вместе с гидом при встрече и в течение дня.",
    "duration": "До 6 часов (весь день)",
    "group": "Частная группа, до 8 гостей",
    "included": [
     "Частный лицензированный гид до 6 часов",
     "Полностью гибкий маршрут, который вы определяете с гидом в день тура"
    ],
    "intro": "Один день — вся история Стамбула: от Византии до Османской империи, в вашем темпе и с вашим частным гидом. Айя-София, Топкапы, Цистерна и Ипподром — величайшие достопримечательности города, сплетённые в единый маршрут.",
    "name": "Обзорная экскурсия по Стамбулу на весь день",
    "not_included": [
     "Входные билеты",
     "Еда и напитки",
     "Транспорт",
     "Личные расходы"
    ],
    "note": "Одна цена за группу до 8 гостей.",
    "tagline": "Целый день, построенный вокруг того, что вы хотите увидеть."
   }
  }
 },
 "half-day-istanbul": {
  "img": "tour-hs-private.webp",
  "meeting": {
   "en": "Arranged with your guide when you book",
   "de": "Wird bei der Buchung mit Ihrem Guide vereinbart",
   "zh": "预订时与导游商定",
   "tr": "Rezervasyonda rehberinizle kararlaştırılır",
   "ru": "Согласовывается с вашим гидом при бронировании"
  },
  "content": {
   "en": {
    "name": "Half-Day Istanbul City Tour",
    "tagline": "The Old City essentials in three hours.",
    "intro": "Three hours in the heart of the Old City: Hagia Sophia, the Blue Mosque and the Hippodrome with your private guide — Istanbul's essential route at an easy pace.",
    "duration": "3 hours (half day)",
    "group": "Private group, up to 8 guests",
    "desc": "A private guide for three hours in the Sultanahmet district. The classic route links Hagia Sophia, the Blue Mosque and the Hippodrome, and the route can flex around what you want to see most. You decide the details together with your guide when you meet.",
    "included": [
     "Private licensed guide for 3 hours",
     "Flexible Old City route, decided with your guide on the day"
    ],
    "not_included": [
     "Entrance tickets",
     "Food and drinks",
     "Transport",
     "Personal expenses"
    ],
    "note": "One price per group of up to 8 guests."
   },
   "de": {
    "name": "Halbtägige Istanbul-Stadttour",
    "tagline": "Die Höhepunkte der Altstadt in drei Stunden.",
    "intro": "Drei Stunden im Herzen der Altstadt: Hagia Sophia, Blaue Moschee und Hippodrom mit Ihrem privaten Guide — Istanbuls wichtigste Route in entspanntem Tempo.",
    "duration": "3 Stunden (halber Tag)",
    "group": "Private Gruppe, bis zu 8 Gäste",
    "desc": "Ein privater Guide für drei Stunden im Sultanahmet-Viertel. Die klassische Route verbindet Hagia Sophia, Blaue Moschee und Hippodrom, und die Route richtet sich flexibel nach dem, was Sie am meisten sehen möchten. Die Details entscheiden Sie gemeinsam mit Ihrem Guide beim Treffen.",
    "included": [
     "Privater lizenzierter Guide für 3 Stunden",
     "Flexible Altstadt-Route, am Tag selbst mit Ihrem Guide entschieden"
    ],
    "not_included": [
     "Eintrittstickets",
     "Essen und Getränke",
     "Transport",
     "Persönliche Ausgaben"
    ],
    "note": "Ein Preis pro Gruppe von bis zu 8 Gästen."
   },
   "zh": {
    "name": "伊斯坦布尔半日城市之旅",
    "tagline": "三小时走完老城精华。",
    "intro": "三小时，老城核心：圣索菲亚、蓝色清真寺和竞技场，由您的私人导游陪同——伊斯坦布尔最经典的路线，节奏轻松。",
    "duration": "3 小时（半天）",
    "group": "私人团，最多 8 人",
    "desc": "一位私人导游，在苏丹艾哈迈德区陪伴您三小时。经典路线串联圣索菲亚大教堂、蓝色清真寺和竞技场，行程也可根据您最想看的景点灵活调整。见面时，您与导游一起决定细节。",
    "included": [
     "3 小时的私人持证导游",
     "灵活的老城行程，当天与导游共同决定"
    ],
    "not_included": [
     "门票",
     "餐饮",
     "交通",
     "个人开支"
    ],
    "note": "每组一个价格，最多 8 人。"
   },
   "tr": {
    "name": "Yarım Gün İstanbul Turu",
    "tagline": "Tarihi Yarımada'nın özü üç saatte.",
    "intro": "Üç saat, Tarihi Yarımada'nın kalbi: Ayasofya, Sultanahmet Camii ve Hippodrom özel rehberinizle — İstanbul'un en temel rotası, rahat bir tempoda.",
    "duration": "3 saat (yarım gün)",
    "group": "Özel grup, en fazla 8 kişi",
    "desc": "Sultanahmet'te üç saat boyunca özel rehber. Klasik rota Ayasofya, Sultanahmet Camii ve Hippodrom'u birbirine bağlar; rota, en çok görmek istediklerinize göre esneyebilir. Ayrıntıları buluştuğunuzda rehberinizle birlikte kararlaştırırsınız.",
    "included": [
     "3 saat özel lisanslı rehber",
     "Esnek Tarihi Yarımada rotası, aynı gün rehberinizle belirlenir"
    ],
    "not_included": [
     "Giriş biletleri",
     "Yiyecek ve içecekler",
     "Ulaşım",
     "Kişisel harcamalar"
    ],
    "note": "En fazla 8 kişilik grup için tek fiyat."
   },
   "ru": {
    "desc": "Частный гид на три часа в районе Султанахмет. Классический маршрут связывает Айя-Софию, Голубую мечеть и Ипподром, и маршрут может подстраиваться под то, что вы хотите увидеть больше всего. Детали вы решаете вместе с гидом при встрече.",
    "duration": "3 часа (полдня)",
    "group": "Частная группа, до 8 гостей",
    "included": [
     "Частный лицензированный гид на 3 часа",
     "Гибкий маршрут по Старому городу, который вы определяете с гидом в день тура"
    ],
    "intro": "Три часа в сердце Старого города: Айя-София, Голубая мечеть и Ипподром с вашим частным гидом — главный маршрут Стамбула в лёгком темпе.",
    "name": "Обзорная экскурсия по Стамбулу на полдня",
    "not_included": [
     "Входные билеты",
     "Еда и напитки",
     "Транспорт",
     "Личные расходы"
    ],
    "note": "Одна цена за группу до 8 гостей.",
    "tagline": "Главное в Старом городе — за три часа."
   }
  }
 },
 "bazaars-tour": {
  "img": "tour-bazaars.webp",
  "content": {
   "en": {
    "name": "Grand Bazaar & Spice Bazaar",
    "tagline": "Two legendary markets, with a guide who knows how they work.",
    "intro": "The Grand Bazaar is one of the oldest covered markets on earth — 61 streets and more than 4,000 shops, trading since 1461. A few minutes away, the Spice Bazaar fills the air with saffron, Turkish delight and freshly ground coffee.",
    "duration": "2.5–4 hours, depending on your pace",
    "group": "Private group, up to 8 guests",
    "desc": "A guided walk through the Grand Bazaar — one of the world's oldest covered markets — and the Spice Bazaar, with your guide explaining how to read quality, how bargaining works, and which workshops still produce by hand.",
    "included": [
     "Private licensed live guide"
    ],
    "not_included": [
     "Personal shopping",
     "Food and drinks",
     "Hotel pickup and drop-off"
    ],
    "note": "One price per group of up to 8 guests. Duration depends on your pace and shopping."
   },
   "de": {
    "name": "Großer Basar & Gewürzbasar",
    "tagline": "Zwei legendäre Märkte — mit einem Guide, der weiß, wie sie funktionieren.",
    "intro": "Der Große Basar ist einer der ältesten überdachten Märkte der Welt — 61 Straßen und über 4.000 Geschäfte, Handel seit 1461. Wenige Minuten entfernt füllt der Gewürzbasar die Luft mit Safran, Lokum und frisch gemahlenem Kaffee.",
    "duration": "2,5–4 Stunden, je nach Ihrem Tempo",
    "group": "Private Gruppe, bis zu 8 Gäste",
    "desc": "Ein geführter Spaziergang durch den Großen Basar — einen der ältesten überdachten Märkte der Welt — und den Gewürzbasar. Ihr Guide erklärt Ihnen, wie man Qualität erkennt, wie das Handeln funktioniert und welche Werkstätten noch von Hand produzieren.",
    "included": [
     "Privater lizenzierter Live-Guide"
    ],
    "not_included": [
     "Persönliche Einkäufe",
     "Essen und Getränke",
     "Hotelabholung und Rücktransfer"
    ],
    "note": "Ein Preis pro Gruppe von bis zu 8 Gästen. Die Dauer hängt von Ihrem Tempo und Ihren Einkäufen ab."
   },
   "zh": {
    "name": "大巴扎与香料市场",
    "tagline": "两个传奇市场，由一位深谙其道的导游为您讲解。",
    "intro": "大巴扎是世界上最古老的有顶市场之一——61 条街道、4000 多家店铺，自 1461 年以来贸易不断。几分钟外的香料巴扎则弥漫着藏红花、土耳其软糖和现磨咖啡的香气。",
    "duration": "2.5–4 小时，取决于您的节奏",
    "group": "私人团，最多 8 人",
    "desc": "在导游带领下漫步大巴扎——世界上最古老的有顶市场之一——以及香料市场。导游会为您讲解如何辨别品质、如何讨价还价，以及哪些作坊仍在手工制作。",
    "included": [
     "私人持证真人导游"
    ],
    "not_included": [
     "个人购物",
     "餐饮",
     "酒店接送"
    ],
    "note": "每组一个价格，最多 8 人。时长取决于您的节奏与购物时间。"
   },
   "tr": {
    "name": "Kapalıçarşı ve Mısır Çarşısı Turu",
    "tagline": "İki tarihi çarşı, tek tur — 2,5 ila 4 saat arasında pazarlık ve keşif.",
    "intro": "Kapalıçarşı, 1461'den beri ticaretin sürdüğü, dünyanın en eski kapalı çarşılarından biri: 61 sokak, 4.000'den fazla dükkân. Birkaç dakika ötede Mısır Çarşısı; safran, lokum ve taze kahve kokularıyla dolu.",
    "duration": "2,5–4 saat",
    "group": "Özel grup, en fazla 8 kişi",
    "desc": "Dünyanın en eski kapalı çarşısından başlayın: kuyumcular, halıcılar, antikacılar ve 4.000 dükkân. Sonra Mısır Çarşısı'na inin — baharatlar, lokumlar ve 17. yüzyıldan kalan kokular. Rehberiniz sizi gerçek ustaların dükkânlarına götürür, pazarlıkta yanınızda olur.",
    "included": [
     "Lisanslı uzman rehber",
     "Özel grup — en fazla 8 kişi",
     "Güvenilir usta dükkânlarına yönlendirme"
    ],
    "not_included": [
     "Alışveriş harcamalarınız",
     "Otelden alma ve bırakma"
    ],
    "note": "Süre, grubun temposuna göre 2,5–4 saat arasında değişir."
   },
   "ru": {
    "desc": "Прогулка с гидом по Гранд-базару — одному из старейших крытых рынков мира — и Египетскому базару: ваш гид объяснит, как оценивать качество, как устроен торг и какие мастерские до сих пор работают вручную.",
    "duration": "2,5–4 часа, в зависимости от вашего темпа",
    "group": "Частная группа, до 8 гостей",
    "included": [
     "Частный лицензированный гид"
    ],
    "intro": "Гранд-базар — один из старейших крытых рынков на земле: 61 улица и более 4 000 магазинов, торговля ведётся с 1461 года. В нескольких минутах ходьбы Египетский базар наполняет воздух ароматами шафрана, лукума и свежемолотого кофе.",
    "name": "Экскурсия по Гранд-базару и Египетскому базару",
    "not_included": [
     "Личные покупки",
     "Еда и напитки",
     "Трансфер из отеля и обратно"
    ],
    "note": "Одна цена за группу до 8 гостей. Продолжительность зависит от вашего темпа и покупок.",
    "tagline": "Два легендарных рынка — с гидом, который знает, как они устроены."
   }
  }
 },
 "bosphorus-yacht": {
  "img": "tour-bosphorus-yacht-v2.webp",
  "content": {
   "en": {
    "name": "Private Bosphorus Yacht Tour",
    "tagline": "Two hours on the water between two continents — for your group only.",
    "intro": "The Bosphorus is Istanbul's true main street — palaces, fortresses and wooden mansions line its shores where two continents meet. From the water you see the city the way sultans did: domes and minarets sliding past, bridge to bridge.",
    "duration": "2 hours",
    "group": "Private group, up to 8 guests",
    "desc": "Your own private yacht on the Bosphorus for two hours: palaces, waterfront mansions and the bridges between Europe and Asia, with your licensed guide on board. Choose the standard yacht, or the luxury yacht with drinks included.",
    "included": [
     "Private yacht for 2 hours",
     "Captain and crew",
     "Luxury class: drinks included"
    ],
    "not_included": [
     "Transport to and from the pier",
     "Gratuities"
    ],
    "note": "Choose your yacht class when you book: standard or luxury (drinks included)."
   },
   "de": {
    "name": "Private Bosporus-Yachttour",
    "tagline": "Zwei Stunden auf dem Wasser zwischen zwei Kontinenten — nur für Ihre Gruppe.",
    "intro": "Der Bosporus ist Istanbuls eigentliche Hauptstraße — Paläste, Festungen und Holzvillen säumen seine Ufer, wo zwei Kontinente sich treffen. Sehen Sie die Stadt wie die Sultane: Kuppeln und Minarette, die Brücke für Brücke vorüberziehen.",
    "duration": "2 Stunden",
    "group": "Private Gruppe, bis zu 8 Gäste",
    "desc": "Ihre eigene private Yacht auf dem Bosporus für zwei Stunden: Paläste, Ufervillen und die Brücken zwischen Europa und Asien — mit Ihrem lizenzierten Guide an Bord. Wählen Sie die Standard-Yacht oder die Luxus-Yacht mit inklusive Getränken.",
    "included": [
     "Private Yacht für 2 Stunden",
     "Kapitän und Crew",
     "Luxus-Klasse: Getränke inklusive"
    ],
    "not_included": [
     "Transfer zum und vom Anleger",
     "Trinkgelder"
    ],
    "note": "Wählen Sie Ihre Yacht-Klasse bei der Buchung: Standard oder Luxus (Getränke inklusive)."
   },
   "zh": {
    "name": "博斯普鲁斯海峡私人游艇之旅",
    "tagline": "在两大洲之间的水面上航行两小时——专属您的团队。",
    "intro": "博斯普鲁斯海峡是伊斯坦布尔真正的主街——两大洲在此交汇，宫殿、城堡和木制大宅沿岸排列。从水上看这座城市，就像苏丹们曾经看到的那样：一座座穹顶和宣礼塔从桥边滑过。",
    "duration": "2 小时",
    "group": "私人团，最多 8 人",
    "desc": "专属您的私人游艇，在博斯普鲁斯海峡航行两小时：宫殿、滨水豪宅与连接欧亚的桥梁，持证导游随船同行。您可以选择标准游艇，或含饮品的豪华游艇。",
    "included": [
     "2 小时私人游艇",
     "船长与船员",
     "豪华级：包含饮品"
    ],
    "not_included": [
     "往返码头的交通",
     "小费"
    ],
    "note": "预订时请选择游艇等级：标准或豪华（含饮品）。"
   },
   "tr": {
    "name": "Özel Boğaz Yat Turu",
    "tagline": "İki saatlik özel yat — standart veya içecekler dahil lüks seçenek.",
    "intro": "Boğaz, İstanbul'un asıl caddesidir; iki kıtanın buluştuğu kıyılarında saraylar, kaleler ve yalılar sıralanır. Şehri sultanların gördüğü gibi görün: köprüden köprüye kubbeler ve minareler.",
    "duration": "2 saat",
    "group": "Özel yat, en fazla 7–8 kişi",
    "desc": "Boğaz'ı kendi yatınızdan görün: Dolmabahçe, Çırağan, Ortaköy Camii, Rumeli Hisarı ve köprülerin altından geçiş. Standart yat €500; lüks yat €700 ve içecekler dahildir. Kalkış noktası rezervasyonda teyit edilir.",
    "included": [
     "2 saat özel yat",
     "Kaptan ve mürettebat",
     "Lüks seçenekte içecekler"
    ],
    "not_included": [
     "Standart seçenekte yiyecek ve içecekler",
     "Otele transfer"
    ],
    "note": "Fiyat yatın tamamı içindir (en fazla 7–8 kişi). Kalkış noktası rezervasyonda teyit edilir."
   },
   "ru": {
    "desc": "Ваша собственная частная яхта на Босфоре на два часа: дворцы, прибрежные особняки и мосты между Европой и Азией, с лицензированным гидом на борту. Выберите стандартную яхту или яхту класса люкс с включёнными напитками.",
    "duration": "2 часа",
    "group": "Частная группа, до 8 гостей",
    "included": [
     "Частная яхта на 2 часа",
     "Капитан и экипаж",
     "Класс люкс: напитки включены"
    ],
    "intro": "Босфор — настоящая главная улица Стамбула: вдоль его берегов, где встречаются два континента, стоят дворцы, крепости и деревянные особняки. С воды вы видите город так, как его видели султаны: купола и минареты проплывают мимо, от моста к мосту.",
    "name": "Прогулка на яхте по Босфору",
    "not_included": [
     "Транспорт до пирса и обратно",
     "Чаевые"
    ],
    "note": "Выберите класс яхты при бронировании: стандарт или люкс (напитки включены).",
    "tagline": "Два часа на воде между двумя континентами — только для вашей группы."
   }
  }
 },
 "topkapi-night": {
  "img": "tour-topkapi-night.webp",
  "content": {
   "en": {
    "name": "Topkapi Palace Night Tour",
    "tagline": "The palace after dark, in the silence of history",
    "intro": "When the crowds leave and the lights come on, Topkapi Palace changes completely. Ergin Karakoyun led the palace's very first Night Museum programme — and he has run this night tour, the first of its kind, since the first season in 2024.",
    "duration": "Evening",
    "group": "Guided group",
    "desc": "After we meet, we take a short walk through the Historic Peninsula so the palace's setting makes sense: the Hippodrome, the Blue Mosque and Hagia Sophia from outside, the German Fountain, the Hürrem Sultan Hamam and the Fountain of Ahmed III, all with expert narration. Then we enter Topkapi Palace and visit its most important sections, including the Harem, under the night lights — the world of the Ottoman dynasty, its government and Istanbul's unique history, told by a specialist.",
    "included": [
     "Guiding by Ergin Karakoyun, professional tourist guide and Byzantium–Ottoman history expert",
     "Personal audio-guide listening system for the tour",
     "Topkapi Palace Night Museum entrance ticket + Harem entrance ticket",
     "Reservation and entry organisation handled for you",
     "Welcome and treats at the Hürrem Sultan Hamamı Cafe as part of the welcome programme"
    ],
    "not_included": [
     "Transport to the meeting point",
     "Personal expenses"
    ],
    "note": "Seasonal programme: June to September. Bookings cannot be made yet — the season starts in June and the price will be announced then."
   },
   "de": {
    "name": "Topkapi-Palast Nachttour",
    "tagline": "Der Palast bei Nacht — in der Stille der Geschichte",
    "intro": "Wenn die Menschenmengen gehen und die Lichter angehen, verwandelt sich der Topkapi-Palast vollständig. Ergin Karakoyun führte das allererste Nachtmuseum-Programm des Palastes — und führt diese Nachttour, die erste ihrer Art, seit der ersten Saison 2024.",
    "duration": "Abends",
    "group": "Geführte Gruppe",
    "desc": "Nach dem Treffen unternehmen wir einen kurzen Spaziergang über die Historische Halbinsel, damit die Lage des Palastes verständlich wird: das Hippodrom, die Blaue Moschee und die Hagia Sophia von außen, der Deutsche Brunnen, das Hürrem-Sultan-Hamam und der Ahmed-III.-Brunnen, alles mit fachkundiger Erklärung. Danach betreten wir den Topkapi-Palast und besuchen seine wichtigsten Bereiche einschließlich des Harems im Nachtlicht — die Welt der osmanischen Dynastie, ihrer Staatsführung und Istanbuls einzigartige Geschichte, erzählt von einem Spezialisten.",
    "included": [
     "Führung durch Ergin Karakoyun, professioneller Reiseleiter und Experte für byzantinisch-osmanische Geschichte",
     "Persönliches Audio-Guide-Hörsystem für die Tour",
     "Eintrittsticket Topkapi-Palast Nachtmuseum + Eintritt Harem",
     "Reservierung und Einlass werden für Sie organisiert",
     "Begrüßung und Bewirtung im Hürrem Sultan Hamamı Cafe im Rahmen des Begrüßungsprogramms"
    ],
    "not_included": [
     "Anfahrt zum Treffpunkt",
     "Persönliche Ausgaben"
    ],
    "note": "Saisonprogramm: Juni bis September. Eine Buchung ist noch nicht möglich — die Saison beginnt im Juni, der Preis wird dann bekannt gegeben."
   },
   "zh": {
    "name": "托普卡帕宫夜游",
    "tagline": "夜幕下的宫殿——在历史的寂静中",
    "intro": "当人群散去、灯光亮起，托普卡帕宫会完全变一个模样。Ergin Karakoyun 曾为宫殿首个夜间博物馆项目担任导览，并自 2024 年首个季节起一直带领这条首创的夜游路线。",
    "duration": "夜间",
    "group": "导览团",
    "desc": "集合后，我们先在历史半岛短途步行，帮助您理解宫殿的历史与地理位置：竞技场、蓝色清真寺（外观）、圣索菲亚大教堂（外观）、德国喷泉、许蕾姆苏丹浴场和艾哈迈德三世喷泉，全程由专家讲解。随后进入托普卡帕宫，在夜色灯光下参观包括后宫在内的最重要区域——由专家为您讲述奥斯曼王朝的生活、国家治理和伊斯坦布尔独特的历史。",
    "included": [
     "由专业导游、拜占庭—奥斯曼历史专家 Ergin Karakoyun 全程导览",
     "全程个人导览收听系统（语音导览设备）",
     "托普卡帕宫夜间博物馆门票 + 后宫门票",
     "代为办理预约与入场手续",
     "在许蕾姆苏丹浴场咖啡厅举行的欢迎仪式及茶点招待"
    ],
    "not_included": [
     "前往集合点的交通",
     "个人消费"
    ],
    "note": "季节性项目：6 月至 9 月。目前尚无法预订——季节将于 6 月开始，价格届时公布。"
   },
   "tr": {
    "name": "Topkapı Sarayı Gece Turu",
    "tagline": "Tarihin sessizliğinde eşsiz bir Topkapı deneyimi",
    "intro": "Kalabalık çekilip ışıklar yandığında Topkapı Sarayı bambaşka bir yere dönüşür. Sarayın ilk Gece Müzeciliği programında rehberlik yapan Ergin Karakoyun, bu gece turunu ilk sezondan, 2024'ten beri yapıyor.",
    "duration": "Akşam",
    "group": "Rehberli grup",
    "desc": "Buluşmanın ardından, sarayın tarihî ve coğrafi konumunu daha iyi anlamak için kısa bir Tarihi Yarımada yürüyüşü yapıyoruz: Hipodrom, Sultanahmet Camii (dışarıdan), Alman Çeşmesi, Ayasofya (dışarıdan), Hürrem Sultan Hamamı ve III. Ahmet Çeşmesi uzman anlatımı eşliğinde tanıtılıyor. Ardından Topkapı Sarayı'na geçerek Harem dahil sarayın en önemli bölümlerini gece ışıkları altında ziyaret ediyor; Osmanlı hanedanının yaşamını, devlet yönetimini ve İstanbul'un eşsiz tarihini uzman anlatımıyla keşfediyoruz.",
    "included": [
     "Bizans–Osmanlı tarihi uzmanı, profesyonel turist rehberi Ergin Karakoyun eşliğinde rehberlik ve teknik destek",
     "Tur boyunca kullanılacak kişisel rehber dinleme sistemi (audio guide cihazı)",
     "Topkapı Sarayı Gece Müzeciliği giriş bileti + Harem Bölümü giriş bileti",
     "Rezervasyon ve giriş işlemlerinin organizasyonu",
     "Hürrem Sultan Hamamı Cafe'de gerçekleştirilen karşılama programı kapsamında karşılama ve ikramlar"
    ],
    "not_included": [
     "Buluşma noktasına ulaşım",
     "Kişisel harcamalar"
    ],
    "note": "Sezonluk program: Haziran–Eylül. Şimdilik rezervasyon yapılamıyor — sezon Haziran'da başlayacak, fiyat o zaman duyurulacak."
   },
   "ru": {
    "desc": "После встречи мы совершим короткую прогулку по Историческому полуострову, чтобы окружение дворца стало понятным: Ипподром, Голубая мечеть и Айя-София снаружи, Немецкий фонтан, хамам Хюррем Султан и фонтан Ахмеда III — всё с экспертным рассказом. Затем мы входим во дворец Топкапы и посещаем его важнейшие разделы, включая Гарем, при ночном освещении — мир османской династии, её правления и уникальной истории Стамбула в рассказе специалиста.",
    "duration": "Вечер",
    "group": "Группа с гидом",
    "included": [
     "Экскурсию ведёт Эргин Каракоюн, профессиональный туристический гид и эксперт по истории Византии и Османской империи",
     "Персональная аудиосистема для прослушивания экскурсии",
     "Входной билет «Ночной музей» дворца Топкапы + входной билет в Гарем",
     "Бронирование и организация входа берём на себя",
     "Приветствие и угощение в кафе хамама Хюррем Султан в рамках приветственной программы"
    ],
    "intro": "Когда толпы уходят и зажигаются огни, дворец Топкапы полностью меняется. Эргин Каракоюн вёл самую первую программу «Ночной музей» во дворце — и проводит этот ночной тур, первый в своём роде, с первого сезона в 2024 году.",
    "name": "Ночная экскурсия во дворец Топкапы",
    "not_included": [
     "Транспорт до места встречи",
     "Личные расходы"
    ],
    "note": "Сезонная программа: с июня по сентябрь. Бронирование пока недоступно — сезон начинается в июне, и цена будет объявлена тогда.",
    "tagline": "Дворец после наступления темноты, в тишине истории"
   }
  }
 },
 "traditional-handicrafts": {
  "img": "tour-carpet.webp",
  "content": {
   "en": {
    "name": "Traditional Turkish Handicrafts",
    "tagline": "Carpets and İznik tiles, made by families who gave their lives to the craft.",
    "intro": "Istanbul's traditional crafts live on in family workshops that have practised them for generations — hand-knotted carpets, İznik tiles and pottery painted by hand. Sit down with a Turkish coffee or tea and watch the masters at work, with no obligation to buy.",
    "duration": "About 30 minutes",
    "group": "Private group, up to 8 guests",
    "desc": "If you would like to buy a carpet or İznik tiles, we take you to traditional handicraft centres run by family businesses with 50 years of heritage and more, who have devoted their lives to this craft. Watch the weaving and the pottery being made, with Turkish coffee or tea on us. About 30 minutes — completely free.",
    "included": [
     "Handicraft centre visit with live demonstrations",
     "Turkish coffee or tea",
     "Completely free — no obligation to buy"
    ],
    "not_included": [
     "Anything you choose to buy"
    ],
    "note": "A free extra alongside your tour. The centre is chosen to suit your budget."
   },
   "de": {
    "name": "Traditionelles türkisches Kunsthandwerk",
    "tagline": "Teppiche und İznik-Fliesen von Familien, die ihr Leben diesem Handwerk gewidmet haben.",
    "intro": "Istanbuls traditionelles Handwerk lebt in Familienwerkstätten weiter, die es seit Generationen ausüben — handgeknüpfte Teppiche, İznik-Fliesen und handbemalte Keramik. Sehen Sie den Meistern bei einem türkischen Kaffee oder Tee zu, ganz ohne Kaufverpflichtung.",
    "duration": "Etwa 30 Minuten",
    "group": "Private Gruppe, bis zu 8 Gäste",
    "desc": "Wenn Sie einen Teppich oder İznik-Fliesen kaufen möchten, bringen wir Sie zu traditionellen Kunsthandwerkszentren von Familienbetrieben mit 50 Jahren Tradition und mehr, die ihr Leben diesem Handwerk gewidmet haben. Sehen Sie zu, wie gewebt und getöpfert wird — mit türkischem Kaffee oder Tee auf unsere Einladung. Etwa 30 Minuten — völlig kostenlos.",
    "included": [
     "Besuch eines Kunsthandwerkszentrums mit Live-Vorführungen",
     "Türkischer Kaffee oder Tee",
     "Völlig kostenlos — keine Kaufverpflichtung"
    ],
    "not_included": [
     "Alles, was Sie kaufen möchten"
    ],
    "note": "Ein kostenloses Extra zu Ihrer Tour. Das Zentrum wird passend zu Ihrem Budget gewählt."
   },
   "zh": {
    "name": "土耳其传统手工艺",
    "tagline": "地毯与伊兹尼克瓷砖，出自将一生奉献给这门手艺的家族之手。",
    "intro": "伊斯坦布尔的传统手工艺在世代经营的家族作坊中延续——手工编织地毯、伊兹尼克瓷砖和手绘陶器。喝一杯土耳其咖啡或茶，看大师们工作，绝无购买义务。",
    "duration": "约 30 分钟",
    "group": "私人团，最多 8 人",
    "desc": "如果您想购买地毯或伊兹尼克瓷砖，我们会带您前往由拥有 50 年以上传承的家族企业经营的传统手工艺中心——他们将一生奉献给了这门手艺。观看编织与陶艺制作的过程，并享用我们请您的土耳其咖啡或茶。约 30 分钟——完全免费。",
    "included": [
     "参观手工艺中心并观看现场演示",
     "土耳其咖啡或茶",
     "完全免费——无购买义务"
    ],
    "not_included": [
     "您选择购买的任何物品"
    ],
    "note": "作为行程的免费附加项。中心会根据您的预算选择。"
   },
   "tr": {
    "name": "Geleneksel Türk El Sanatları",
    "tagline": "Ücretsiz 30 dakikalık sunum — halı ve İznik çinilerinin ustalarından.",
    "intro": "İstanbul'un geleneksel el sanatları, kuşaklardır bu işi yapan aile atölyelerinde yaşıyor: el dokuması halılar, İznik çinileri ve elde boyanmış seramikler. Bir kahve ya da çay eşliğinde ustaları iş başında izleyin; satın alma zorunluluğu yok.",
    "duration": "Yaklaşık 30 dakika",
    "group": "Ücretsiz sunum",
    "desc": "Halı veya çini almak istiyorsanız, sizi bu işine yıllarını vermiş ailelerin ürettiği el sanatları merkezlerine götürüyoruz. Halı dokumacılığının ve İznik çini üretiminin nasıl yapıldığını ustalarından görün; kahve ve çay ikramımızdır. Merkezler en az 50 yıllık deneyime ve mirasa sahip aile işletmeleridir; mekân bütçenize göre seçilir.",
    "included": [
     "Ücretsiz sunum — yaklaşık 30 dakika",
     "Canlı halı dokuma ve çini yapımı gösterimi",
     "Kahve ve çay ikramı",
     "En az 50 yıllık aile işletmeleri"
    ],
    "not_included": [
     "Satın alma zorunluluğu yoktur"
    ],
    "note": "Bu sunum ücretsizdir — alışveriş tamamen sizin isteğinize bağlıdır."
   },
   "ru": {
    "desc": "Если вы хотели бы купить ковёр или изникскую плитку, мы отведём вас в центры традиционных ремёсел, которыми управляют семейные предприятия с наследием в 50 лет и более, посвятившие свою жизнь этому ремеслу. Посмотрите, как ткут и изготавливают керамику, за чашкой турецкого кофе или чая за наш счёт. Около 30 минут — совершенно бесплатно.",
    "duration": "Около 30 минут",
    "group": "Частная группа, до 8 гостей",
    "included": [
     "Посещение центра ремёсел с живыми демонстрациями",
     "Турецкий кофе или чай",
     "Совершенно бесплатно — без обязательства покупать"
    ],
    "intro": "Традиционные ремёсла Стамбула живут в семейных мастерских, которые практикуют их поколениями, — ковры ручной работы, изникская плитка и керамика, расписанная вручную. Сядьте с чашкой турецкого кофе или чая и посмотрите, как работают мастера, без всякого обязательства покупать.",
    "name": "Презентация традиционных турецких ремёсел",
    "not_included": [
     "Всё, что вы решите купить"
    ],
    "note": "Бесплатное дополнение к вашему туру. Центр подбирается под ваш бюджет.",
    "tagline": "Ковры и изникская плитка, созданные семьями, отдавшими ремеслу свою жизнь."
   }
  }
 }
};
export const UI: Record<Locale, any> = {
 "en": {
  "nav_tours": "Tours",
  "nav_about": "Your Guide",
  "nav_reviews": "Reviews",
  "nav_contact": "Contact",
  "booking": "Booking",
  "book_now": "Book now",
  "see_tours": "See the tours",
  "hero_kicker": "BYZIST · Istanbul Old City",
  "hero_title": "Discover Istanbul with Ergin Karakoyun",
  "free": "Free",
  "add_ticket": "Add entrance tickets",
  "skip_note": "Skip-the-line tickets only: normal price + €2.50 per ticket.",
  "tickets_word": "ticket",
  "free_word": "Free",
  "details_link": "View details",
  "tickets_available": "Skip-the-line tickets available",
  "add_other": "Add another tour too",
  "tier_label": "Yacht Tier",
  "tier_standard": "Standard Yacht — €500 (2 hrs)",
  "tier_luxury": "Luxury Yacht — €700 (2 hrs, drinks included)",
  "hero_sub": "32 years of experience. One city. One guide.",
  "tours_title": "Istanbul Tours",
  "menu_word": "Menu",
  "menu_hint": "Select first: tour date, number of guests and tour language — then add your tours below. Ticket prices are calculated automatically.",
  "select_details": "Please select tour details",
  "grp_byzantine": "Byzantine Istanbul",
  "grp_ottoman": "Ottoman Istanbul",
  "grp_shopping": "Shopping & Handicrafts",
  "grp_bosphorus": "Bosphorus",
  "grp_fullday": "Full-Day Istanbul",
  "discover_title": "Meet your guide",
  "discover_sub": "Ergin Karakoyun, licensed heritage specialist · Since 1995",
  "hero_topline": "From Byzantium to Istanbul — BYZIST",
  "footer_form": "Contact form",
  "form_title": "Contact Ergin",
  "form_sub": "Send a message — it reaches Ergin directly, and his email address is never shown.",
  "form_name": "Your name",
  "form_reach": "Your phone or email",
  "form_msg": "Your message",
  "form_send": "Send message",
  "form_note": "Delivered by email — no WhatsApp needed.",
  "form_sending": "Sending…",
  "form_sent": "Thank you — your message has been sent. Ergin will reply to the contact you gave.",
  "form_error": "Sorry, sending failed. Please try again.",
  "full_details": "Full details",
  "covered_full_day": "Already covered by your Full-Day tour",
  "fullday_note": "The Full-Day tour covers the single-site tours — adding it removes them from your booking automatically.",
  "skip_add": "Add skip-the-line ticket",
  "tours_sub": "Every tour is one flat price for your group (up to 8 people). Need entrance tickets? Add them per person when you book — always the skip-the-line ticket at the normal price + €2.50.",
  "why_title": "Why book direct",
  "why": [
   [
    "Book direct — no platform commission",
    "You book with the guide himself, not a marketplace. The price you see is the price you pay."
   ],
   [
    "Confirmed personally on WhatsApp",
    "Every booking lands on Ergin’s WhatsApp. He confirms it himself and meets you at the meeting point."
   ],
   [
    "Licensed & local",
    "A licensed professional guide and founding delegate of the Chamber of Turkey Guides. Operated by Oligarch Tour, TÜRSAB travel agency licence No. 14988."
   ]
  ],
  "about_title": "Your guide: Ergin Karakoyun",
  "about_paras": [
   "Ergin Karakoyun is a licensed professional tourist guide who has worked in Istanbul’s Old City for 32 years. He is a founding delegate of the Chamber of Turkey Guides and specialises in Byzantine and Ottoman heritage — Hagia Sophia, Topkapi Palace and the Sultanahmet district.",
   "Ergin guides personally in English, German and Chinese. His fellow freelance guides cover nine languages in total, and every tour is led by a licensed guide."
  ],
  "about_facts": [
   "32 years guiding",
   "Licensed professional guide",
   "Guides in English · Deutsch · 中文",
   "Founding delegate, Chamber of Turkey Guides"
  ],
  "reviews_title": "What guests say",
  "view_on": "View on {platform}",
  "guide_short": "Your Guide",
  "stats": [
   "4.7 / 5 · 58 reviews on TripAdvisor",
   "5.0 · Hagia Sophia Private Tour — 25 reviews on Viator",
   "Viator Badge of Excellence",
   "4.86 · Topkapi tour — 36 reviews on Airbnb"
  ],
  "quotes": [
   [
    "Ergin was a wonderful, knowledgeable guide. He was very entertaining and accommodating.",
    "Guest review, TripAdvisor"
   ],
   [
    "Impresses with incredible historical knowledge and wit.",
    "Guest review, TripAdvisor"
   ]
  ],
  "contact_title": "Contact & meeting point",
  "meeting": "You will find us every day, 09:00–17:00, in front of the Four Seasons Hotel Istanbul at Sultanahmet, Tevkifhane Sk. No:1 — in the heart of the Old Town, a few minutes from Hagia Sophia and the Blue Mosque.",
  "meeting_label": "Meeting point",
  "discover_label": "Discover Istanbul",
  "phone_label": "WhatsApp / Phone",
  "email_label": "Email",
  "instagram_label": "Instagram",
  "footer_line": "BYZIST — Byzantine & Ottoman tours in Istanbul. Operated by Oligarch Tour, TÜRSAB licence No. 14988.",
    "legal_line": "Book direct here and get your confirmation personally on WhatsApp.",
  "per_person": "/ person",
  "per_group": "/ group",
  "plus_per_person": "+ {p} / person",
  "duration": "Duration",
  "group_size": "Group",
  "facts": "Good to know",
  "included": "Included",
  "not_included": "Not included",
  "date": "Date",
  "guests": "Guests",
  "tour_lang": "Tour language",
  "night_badge": "June – September · Bookings not open yet — starts in June",
  "who_is": "Who is Ergin Karakoyun?",
  "tabii_title": "As seen on TRT tabii",
  "tabii_text": "Ergin appears in TRT's tabii series 'Like a Dream: Istanbul' — guests ask him about it all the time. Tap the picture to see more, right here.",
  "tabii_bts": "Behind the scenes — Ergin in Episode 7, Büyükada",
  "tabii_watch": "Watch on tabii",
  "tabii_modal_text": "Ergin appears in Episode 7 (Büyükada) of TRT's tabii series 'Like a Dream: Istanbul'. Watching runs on tabii — the button opens the series page there.",
  "chan_kicker": "BEST WHATSAPP CHANNEL",
  "chan_sub": "Up-to-date information from Istanbul's Historic Peninsula.",
  "chan_btn": "Follow the channel",
  "chan_headline": "FOLLOW BEFORE YOU EXPLORE ISTANBUL!",
  "chan_intro": "The up-to-date information you need while planning your Istanbul trip is here:",
  "chan_items": ["Museums and mosques", "Visiting hours and entry information", "Temporary closures", "Official announcements", "Latest news from the Historic Peninsula"],
  "chan_tag": "FOLLOW • STAY UP TO DATE • SHARE",
  "tursab_text": "All tours are operated by Oligarch Tour, a member of TÜRSAB — the Association of Turkish Travel Agencies. Licence No. 14988.",
  "add_to_booking": "Add to booking",
  "added": "Added ✓",
  "your_booking": "Your booking",
  "empty_cart": "Your booking is empty. Add a tour to begin.",
  "add_another": "Add another tour",
  "choose_tour": "Choose a tour",
  "add": "Add",
  "remove": "Remove",
  "total": "Total",
  "deposit": "Deposit to confirm (25%)",
  "remainder": "Due on the day",
  "your_name": "Your name",
  "your_phone": "Your phone / WhatsApp",
  "cc_search": "Search country or code",
  "cc_nomatch": "No match",
  "confirm": "Confirm booking via WhatsApp",
  "booking_note": "No card payment online. Your booking opens in WhatsApp with everything filled in — Ergin confirms personally, and the deposit is arranged with him there.",
  "items_in_booking": "in your booking",
  "view_booking": "View booking",
  "price_from": "from",
  "start_booking": "Search",
  "sec_popular": "Most popular",
  "sec_more": "Topkapi Palace & private days",
  "reviews_word": "reviews",
  "badge": "Badge of Excellence"
 },
 "de": {
  "nav_tours": "Touren",
  "nav_about": "Ihr Guide",
  "nav_reviews": "Bewertungen",
  "nav_contact": "Kontakt",
  "booking": "Buchung",
  "book_now": "Jetzt buchen",
  "see_tours": "Touren ansehen",
  "hero_kicker": "BYZIST · Istanbuls Altstadt",
  "hero_title": "Entdecken Sie Istanbul mit Ergin Karakoyun",
  "free": "Kostenlos",
  "add_ticket": "Eintrittstickets hinzufügen",
  "skip_note": "Nur Skip-the-Line-Tickets: Normalpreis + €2,50 pro Ticket.",
  "tickets_word": "Ticket",
  "free_word": "Kostenlos",
  "details_link": "Details ansehen",
  "tickets_available": "Skip-the-Line-Tickets verfügbar",
  "add_other": "Eine weitere Tour hinzufügen",
  "tier_label": "Yacht-Option",
  "tier_standard": "Standard-Yacht — 500 € (2 Std.)",
  "tier_luxury": "Luxus-Yacht — 700 € (2 Std., inkl. Getränke)",
  "hero_sub": "32 Jahre Erfahrung. Eine Stadt. Ein Guide.",
  "tours_title": "Istanbul-Touren",
  "menu_word": "Menü",
  "menu_hint": "Wählen Sie zuerst: Tourdatum, Gästezahl und Tour-Sprache — dann fügen Sie unten Ihre Touren hinzu. Ticketpreise werden automatisch berechnet.",
  "select_details": "Bitte wählen Sie die Tourdetails",
  "grp_byzantine": "Byzantinisches Istanbul",
  "grp_ottoman": "Osmanisches Istanbul",
  "grp_shopping": "Shopping & Handwerk",
  "grp_bosphorus": "Bosporus",
  "grp_fullday": "Ganztägiges Istanbul",
  "discover_title": "Lernen Sie Ihren Guide kennen",
  "discover_sub": "Ergin Karakoyun, lizenzierter Heritage-Spezialist · Seit 1995",
  "hero_topline": "Von Byzanz nach Istanbul — BYZIST",
  "footer_form": "Kontaktformular",
  "form_title": "Ergin kontaktieren",
  "form_sub": "Senden Sie eine Nachricht — sie erreicht Ergin direkt, und seine E-Mail-Adresse wird nie gezeigt.",
  "form_name": "Ihr Name",
  "form_reach": "Ihre Telefonnummer oder E-Mail",
  "form_msg": "Ihre Nachricht",
  "form_send": "Nachricht senden",
  "form_note": "Wird per E-Mail zugestellt — kein WhatsApp nötig.",
  "form_sending": "Wird gesendet…",
  "form_sent": "Vielen Dank — Ihre Nachricht wurde gesendet. Ergin antwortet an den von Ihnen angegebenen Kontakt.",
  "form_error": "Senden leider fehlgeschlagen. Bitte versuchen Sie es erneut.",
  "full_details": "Alle Details",
  "covered_full_day": "Bereits durch Ihre Ganztagestour abgedeckt",
  "fullday_note": "Die Ganztagestour umfasst die einzelnen Sehenswürdigkeiten — beim Hinzufügen werden sie automatisch aus Ihrer Buchung entfernt.",
  "skip_add": "Skip-the-Line-Ticket hinzufügen",
  "tours_sub": "Jede Tour hat einen Festpreis für Ihre Gruppe (bis 8 Personen). Eintrittstickets gefällig? Fügen Sie sie bei der Buchung pro Person hinzu — immer Skip-the-Line zum Normalpreis + €2,50.",
  "why_title": "Warum direkt buchen",
  "why": [
   [
    "Direkt buchen — keine Plattformprovision",
    "Sie buchen beim Guide selbst, nicht über einen Marktplatz. Der Preis, den Sie sehen, ist der Preis, den Sie zahlen."
   ],
   [
    "Persönliche Bestätigung per WhatsApp",
    "Jede Buchung landet auf Ergins WhatsApp. Er bestätigt sie persönlich und trifft Sie am Treffpunkt."
   ],
   [
    "Lizenziert & vor Ort",
    "Ein lizenzierter professioneller Guide und Gründungsdelegierter der türkischen Guides-Kammer. Betrieben von Oligarch Tour, TÜRSAB-Reisebürolizenz Nr. 14988."
   ]
  ],
  "about_title": "Ihr Guide: Ergin Karakoyun",
  "about_paras": [
   "Ergin Karakoyun ist ein lizenzierter professioneller Touristenguide, der seit 32 Jahren in Istanbuls Altstadt arbeitet. Er ist Gründungsdelegierter der Kammer der türkischen Touristenguides und auf byzantinisches und osmanisches Erbe spezialisiert — Hagia Sophia, Topkapi-Palast und das Sultanahmet-Viertel.",
   "Ergin führt persönlich auf Englisch, Deutsch und Chinesisch. Seine freiberuflichen Guide-Kollegen decken insgesamt neun Sprachen ab, und jede Tour wird von einem lizenzierten Guide geleitet."
  ],
  "about_facts": [
   "Über 32 Jahre Erfahrung",
   "Lizenzierter professioneller Guide",
   "Führungen auf English · Deutsch · 中文",
   "Gründungsdelegierter der Guides-Kammer"
  ],
  "reviews_title": "Was Gäste sagen",
  "view_on": "Auf {platform} ansehen",
  "guide_short": "Ihr Guide",
  "stats": [
   "4,7 / 5 · 58 Bewertungen auf TripAdvisor",
   "5,0 · Private Tour Hagia Sophia — 25 Bewertungen auf Viator",
   "Viator Badge of Excellence",
   "4,86 · Topkapi-Tour — 36 Bewertungen auf Airbnb"
  ],
  "quotes": [
   [
    "Ergin war ein wunderbarer, sachkundiger Guide. Er war sehr unterhaltsam und zuvorkommend.",
    "Gästebewertung, TripAdvisor"
   ],
   [
    "Beeindruckt mit unglaublichem historischen Wissen und Witz.",
    "Gästebewertung, TripAdvisor"
   ]
  ],
  "contact_title": "Kontakt & Treffpunkt",
  "meeting": "Sie finden uns täglich von 09:00 bis 17:00 Uhr vor dem Four Seasons Hotel Istanbul at Sultanahmet, Tevkifhane Sk. Nr. 1 — im Herzen der Altstadt, wenige Minuten von Hagia Sophia und Blauer Moschee.",
  "meeting_label": "Treffpunkt",
  "discover_label": "Istanbul entdecken",
  "phone_label": "WhatsApp / Telefon",
  "email_label": "E-Mail",
  "instagram_label": "Instagram",
  "footer_line": "BYZIST — Byzanz- und Osmanen-Touren in Istanbul. Betrieben von Oligarch Tour, TÜRSAB-Lizenz Nr. 14988.",
    "legal_line": "Buchen Sie direkt hier und erhalten Sie Ihre Bestätigung persönlich per WhatsApp.",
  "per_person": "/ Person",
  "per_group": "/ Gruppe",
  "plus_per_person": "+ {p} / Person",
  "duration": "Dauer",
  "group_size": "Gruppe",
  "facts": "Gut zu wissen",
  "included": "Inklusive",
  "not_included": "Nicht inklusive",
  "date": "Datum",
  "guests": "Gäste",
  "tour_lang": "Tour-Sprache",
  "night_badge": "Juni – September · Buchung noch nicht möglich — Start im Juni",
  "who_is": "Wer ist Ergin Karakoyun?",
  "tabii_title": "Bekannt aus TRT tabii",
  "tabii_text": "Ergin ist in der tabii-Serie 'Like a Dream: Istanbul' von TRT zu sehen — Gäste fragen ihn ständig danach. Tippen Sie auf das Bild, um hier mehr zu sehen.",
  "tabii_bts": "Hinter den Kulissen — Ergin in Folge 7, Büyükada",
  "tabii_watch": "Auf tabii ansehen",
  "tabii_modal_text": "Ergin ist in Folge 7 (Büyükada) der tabii-Serie 'Like a Dream: Istanbul' von TRT zu sehen. Das Ansehen läuft über tabii — der Button öffnet dort die Serienseite.",
  "chan_kicker": "BESTER WHATSAPP-KANAL",
  "chan_sub": "Aktuelle Informationen von der Historischen Halbinsel Istanbuls.",
  "chan_btn": "Kanal folgen",
  "chan_headline": "FOLGEN SIE, BEVOR SIE ISTANBUL ENTDECKEN!",
  "chan_intro": "Die aktuellen Informationen, die Sie zur Planung Ihrer Istanbul-Reise brauchen, finden Sie hier:",
  "chan_items": ["Museen und Moscheen", "Öffnungszeiten und Eintrittsinformationen", "Vorübergehende Schließungen", "Offizielle Ankündigungen", "Aktuelle Nachrichten von der Historischen Halbinsel"],
  "chan_tag": "FOLGEN • AKTUELL BLEIBEN • TEILEN",
  "tursab_text": "Alle Touren werden von Oligarch Tour durchgeführt, einem Mitglied von TÜRSAB — dem Verband türkischer Reisebüros. Lizenz Nr. 14988.",
  "add_to_booking": "Zur Buchung hinzufügen",
  "added": "Hinzugefügt ✓",
  "your_booking": "Ihre Buchung",
  "empty_cart": "Ihre Buchung ist leer. Fügen Sie eine Tour hinzu, um zu beginnen.",
  "add_another": "Weitere Tour hinzufügen",
  "choose_tour": "Tour wählen",
  "add": "Hinzufügen",
  "remove": "Entfernen",
  "total": "Gesamt",
  "deposit": "Anzahlung zur Bestätigung (25 %)",
  "remainder": "Am Tag der Tour fällig",
  "your_name": "Ihr Name",
  "your_phone": "Ihre Telefonnummer / WhatsApp",
  "cc_search": "Land oder Vorwahl suchen",
  "cc_nomatch": "Kein Treffer",
  "confirm": "Buchung per WhatsApp bestätigen",
  "booking_note": "Keine Kartenzahlung online. Ihre Buchung öffnet sich in WhatsApp mit allen Angaben — Ergin bestätigt persönlich, und die Anzahlung wird dort mit ihm vereinbart.",
  "items_in_booking": "in Ihrer Buchung",
  "view_booking": "Buchung ansehen",
  "price_from": "ab",
  "start_booking": "Suchen",
  "sec_popular": "Am beliebtesten",
  "sec_more": "Topkapi-Palast & private Tage",
  "reviews_word": "Bewertungen",
  "badge": "Badge of Excellence"
 },
 "zh": {
  "nav_tours": "导览与门票",
  "nav_about": "您的导游",
  "nav_reviews": "游客评价",
  "nav_contact": "联系方式",
  "booking": "预订",
  "book_now": "立即预订",
  "see_tours": "查看导览",
  "hero_kicker": "BYZIST · 伊斯坦布尔老城",
  "hero_title": "与 Ergin Karakoyun 一起探索伊斯坦布尔",
  "free": "免费",
  "add_ticket": "添加门票",
  "skip_note": "仅售免排队票：正常票价 + 每张 €2.50。",
  "tickets_word": "门票",
  "free_word": "免费",
  "details_link": "查看详情",
  "tickets_available": "可加免排队门票",
  "add_other": "再加一条线路",
  "tier_label": "游艇级别",
  "tier_standard": "标准游艇——500 欧元（2 小时）",
  "tier_luxury": "豪华游艇——700 欧元（2 小时含饮品）",
  "hero_sub": "32 年经验。一座城市。一位导游。",
  "tours_title": "伊斯坦布尔之旅",
  "menu_word": "菜单",
  "menu_hint": "请先选择：行程日期、人数和导览语言——然后在下方添加您的行程。门票价格会自动计算。",
  "select_details": "请选择行程详情",
  "grp_byzantine": "拜占庭伊斯坦布尔",
  "grp_ottoman": "奥斯曼伊斯坦布尔",
  "grp_shopping": "购物与手工艺",
  "grp_bosphorus": "博斯普鲁斯海峡",
  "grp_fullday": "伊斯坦布尔全日游",
  "discover_title": "认识您的导游",
  "discover_sub": "Ergin Karakoyun，持证文化遗产专家 · 自1995年以来",
  "hero_topline": "从拜占庭到伊斯坦布尔 — BYZIST",
  "footer_form": "联系表单",
  "form_title": "联系 Ergin",
  "form_sub": "发送消息——直接送达 Ergin，且不会显示他的电子邮件地址。",
  "form_name": "您的姓名",
  "form_reach": "您的电话或电子邮件",
  "form_msg": "您的留言",
  "form_send": "发送消息",
  "form_note": "通过电子邮件送达——无需 WhatsApp。",
  "form_sending": "发送中…",
  "form_sent": "谢谢——您的消息已发送。Ergin 会通过您留下的联系方式回复。",
  "form_error": "发送失败，请重试。",
  "full_details": "完整详情",
  "covered_full_day": "已包含在您的全日游中",
  "fullday_note": "全日游涵盖各单项景点——添加后会自动从预订中移除这些单项行程。",
  "skip_add": "添加免排队票",
  "tours_sub": "每条线路为整团一口价（最多 8 人）。需要门票？预订时按人添加 — 均为免排队票，正常票价 + €2.50。",
  "why_title": "为什么直接预订",
  "why": [
   [
    "直接预订——无平台佣金",
    "您直接向导游本人预订，而不是通过平台。所见价格即所付价格。"
   ],
   [
    "通过 WhatsApp 本人确认",
    "每个预订都会发送到 Ergin 的 WhatsApp。他亲自确认，并在集合点与您会合。"
   ],
   [
    "持证本地导游",
    "持证专业导游，土耳其导游协会创始代表。由 Oligarch Tour 运营，TÜRSAB 旅行社许可证编号 14988。"
   ]
  ],
  "about_title": "您的导游：Ergin Karakoyun",
  "about_paras": [
   "Ergin Karakoyun 是一位持证专业旅游导游，在伊斯坦布尔老城工作了 32 年。他是土耳其导游协会的创始代表，专精拜占庭与奥斯曼文化遗产——圣索菲亚大教堂、托普卡珀皇宫和苏丹艾哈迈德区。",
   "Ergin 本人以英语、德语和中文进行导览。他的自由导游团队共涵盖九种语言，每一次导览都由持证导游带领。"
  ],
  "about_facts": [
   "32 年导览经验",
   "持证专业导游",
   "以英语 · 德语 · 中文导览",
   "导游协会创始代表"
  ],
  "reviews_title": "游客怎么说",
  "view_on": "在 {platform} 查看",
  "guide_short": "您的导游",
  "stats": [
   "4.7 / 5 · TripAdvisor 上 58 条评价",
   "5.0 · 圣索菲亚私人导览——Viator 上 25 条评价",
   "Viator 卓越徽章",
   "4.86 · 托普卡珀导览——Airbnb 上 36 条评价"
  ],
  "quotes": [
   [
    "Ergin 是一位出色、博学的导游。他非常风趣，也很体贴。",
    "游客评价，TripAdvisor"
   ],
   [
    "他渊博的历史知识和风趣的讲解令人印象深刻。",
    "游客评价，TripAdvisor"
   ]
  ],
  "contact_title": "联系方式与集合点",
  "meeting": "每天 09:00–17:00，我们在苏丹艾哈迈德的伊斯坦布尔四季酒店门前等您（Tevkifhane Sk. No:1）——位于老城中心，距圣索菲亚大教堂和蓝色清真寺仅几分钟。",
  "meeting_label": "集合点",
  "discover_label": "探索伊斯坦布尔",
  "phone_label": "WhatsApp / 电话",
  "email_label": "电子邮箱",
  "instagram_label": "Instagram",
  "footer_line": "BYZIST——伊斯坦布尔拜占庭与奥斯曼主题导览。由 Oligarch Tour 运营，TÜRSAB 许可证编号 14988。",
    "legal_line": "在此直接预订，并通过 WhatsApp 获得本人确认。",
  "per_person": "/ 人",
  "per_group": "/ 组",
  "plus_per_person": "+ {p} / 人",
  "duration": "时长",
  "group_size": "团队",
  "facts": "须知",
  "included": "包含",
  "not_included": "不包含",
  "date": "日期",
  "guests": "人数",
  "tour_lang": "导览语言",
  "night_badge": "6 月 – 9 月 · 暂未开放预订 — 6 月开始",
  "who_is": "Ergin Karakoyun 是谁？",
  "tabii_title": "在 TRT tabii 平台亮相",
  "tabii_text": "Ergin 出演了 TRT 旗下 tabii 平台的剧集《Like a Dream: Istanbul》，客人们经常向他问起。点击图片即可在此查看更多。",
  "tabii_bts": "幕后花絮——Ergin 出演第 7 集(大岛)",
  "tabii_watch": "在 tabii 上观看",
  "tabii_modal_text": "Ergin 出演了 TRT 旗下 tabii 剧集《Like a Dream: Istanbul》第 7 集(大岛)。观看在 tabii 上进行——点击按钮将在 tabii 打开剧集页面。",
  "chan_kicker": "最佳 WHATSAPP 频道",
  "chan_sub": "来自伊斯坦布尔历史半岛的最新信息。",
  "chan_btn": "关注频道",
  "chan_headline": "探索伊斯坦布尔之前,先关注!",
  "chan_intro": "规划伊斯坦布尔之旅所需的最新信息都在这里:",
  "chan_items": ["博物馆与清真寺", "开放时间与入场信息", "临时关闭通知", "官方公告", "历史半岛最新消息"],
  "chan_tag": "关注 • 保持更新 • 分享",
  "tursab_text": "所有行程均由 Oligarch Tour 运营，该公司是土耳其旅行社协会 TÜRSAB 的成员。许可证号 14988。",
  "add_to_booking": "加入预订",
  "added": "已加入 ✓",
  "your_booking": "您的预订",
  "empty_cart": "您的预订是空的。添加一项导览开始预订。",
  "add_another": "再添加一项导览",
  "choose_tour": "选择导览",
  "add": "添加",
  "remove": "删除",
  "total": "总计",
  "deposit": "确认预订的定金（25%）",
  "remainder": "活动当天支付",
  "your_name": "您的姓名",
  "your_phone": "您的电话 / WhatsApp",
  "cc_search": "搜索国家或区号",
  "cc_nomatch": "无匹配结果",
  "confirm": "通过 WhatsApp 确认预订",
  "booking_note": "无需在线刷卡付款。您的预订将在 WhatsApp 中打开，所有信息已填写完毕——Ergin 会亲自确认，定金也在那里与他商定。",
  "items_in_booking": "在您的预订中",
  "view_booking": "查看预订",
  "price_from": "起",
  "start_booking": "搜索",
  "sec_popular": "最受欢迎",
  "sec_more": "托普卡珀皇宫与私人一日游",
  "reviews_word": "条评价",
  "badge": "卓越徽章"
 },
 "tr": {
   "nav_tours": "Turlar",
   "nav_about": "Rehberiniz",
   "nav_reviews": "Yorumlar",
   "nav_contact": "İletişim",
   "booking": "Rezervasyon",
   "book_now": "Hemen Rezerve Et",
   "see_tours": "Turları Gör",
   "hero_kicker": "BYZIST · Tarihi Yarımada",
   "hero_title": "İstanbul'u Ergin Karakoyun ile Keşfedin",
   "free": "Ücretsiz",
   "add_ticket": "Giriş biletlerini ekle",
   "skip_note": "Yalnızca hızlı giriş bileti satılır: normal fiyat + bilet başı €2,50.",
   "tickets_word": "bilet",
   "free_word": "Ücretsiz",
   "details_link": "Detayları gör",
   "tickets_available": "Hızlı giriş bileti eklenebilir",
   "add_other": "Başka bir tur da ekle",
   "tier_label": "Yat Seçeneği",
   "tier_standard": "Standart Yat — 500 € (2 Saat)",
   "tier_luxury": "Lüks Yat — 700 € (2 Saat, İçecekler Dahil)",
   "hero_sub": "32 yıllık deneyim. Tek şehir. Tek rehber.",
   "tours_title": "İstanbul Turları",
   "menu_word": "Menü",
   "menu_hint": "Önce seçin: tur tarihi, kişi sayısı ve tur dili — sonra turlarınızı aşağıdan ekleyin. Bilet fiyatları otomatik hesaplanır.",
   "select_details": "Lütfen tur detaylarını seçin",
   "grp_byzantine": "Bizans İstanbul'u",
   "grp_ottoman": "Osmanlı İstanbul'u",
   "grp_shopping": "Alışveriş ve El Sanatları",
   "grp_bosphorus": "Boğaz",
   "grp_fullday": "Tam Gün İstanbul",
   "discover_title": "Rehberinizle tanışın",
   "discover_sub": "Ergin Karakoyun, lisanslı kültür mirası uzmanı · 1995'ten beri",
   "hero_topline": "Bizans'tan İstanbul'a — BYZIST",
   "footer_form": "İletişim formu",
   "form_title": "Ergin'e Ulaşın",
   "form_sub": "Mesaj gönderin — e-posta adresi hiç görünmeden doğrudan Ergin'e ulaşır.",
   "form_name": "Adınız",
   "form_reach": "Telefonunuz veya e-postanız",
   "form_msg": "Mesajınız",
   "form_send": "Mesajı Gönder",
   "form_note": "E-posta ile iletilir — WhatsApp gerekmez.",
   "form_sending": "Gönderiliyor…",
   "form_sent": "Teşekkürler — mesajınız gönderildi. Ergin, bıraktığınız iletişimden size dönecektir.",
   "form_error": "Gönderilemedi, lütfen tekrar deneyin.",
   "full_details": "Tüm detaylar",
   "covered_full_day": "Tam Gün Turu'nuz zaten kapsıyor",
   "fullday_note": "Tam Gün Turu tekil mekan turlarını kapsar — eklediğinizde bunlar rezervasyonunuzdan otomatik kaldırılır.",
   "skip_add": "Hızlı giriş bileti ekle",
   "tours_sub": "Her tur, grubunuz için tek fiyattır (en fazla 8 kişi). Giriş bileti mi lazım? Rezervasyonda kişi başı ekleyin — hepsi hızlı giriş biletidir: normal fiyat + €2,50.",
   "why_title": "Neden Doğrudan Rezervasyon?",
   "why": [
     [
       "Aracısız — Komisyonsuz",
       "Pazaryeri platformları yerine doğrudan rehberden rezervasyon yapın. Gördüğünüz fiyat ödeyeceğiniz fiyattır."
     ],
     [
       "WhatsApp ile Kişisel Onay",
       "Her rezervasyon doğrudan Ergin'in WhatsApp hattına düşer. Kendisi bizzat teyit eder ve buluşma noktasında sizi karşılar."
     ],
     [
       "Lisanslı ve Yerel Rehber",
       "Lisanslı profesyonel turist rehberi, Türkiye Rehberler Odası kurucu delegesi. Oligarch Tour tarafından işletilmektedir — TÜRSAB Belge No: 14988."
     ]
   ],
   "about_title": "Rehberiniz: Ergin Karakoyun",
   "about_paras": [
     "Ergin Karakoyun, İstanbul'un Tarihi Yarımadası'nda 32 yıldır çalışan lisanslı profesyonel bir turist rehberidir. Türkiye Rehberler Odası kurucu delegesi olup Bizans ve Osmanlı mirası — Ayasofya, Topkapı Sarayı ve Sultanahmet bölgesinde uzmandır.",
     "Ergin bizzat İngilizce, Almanca ve Çince turlar düzenlemektedir. Serbest çalışan rehber ekibi toplam dokuz dili kapsamakta olup, her tura lisanslı bir rehber liderlik eder."
   ],
   "about_facts": [
     "32 yıllık rehberlik deneyimi",
     "Lisanslı profesyonel rehber",
     "İngilizce · Almanca · Çince rehberlik",
     "Rehberler Odası Kurucu Delegesi"
   ],
   "reviews_title": "Misafirlerimiz Ne Diyor?",
   "view_on": "{platform} üzerinde gör",
   "guide_short": "Rehberiniz",
   "stats": [
     "4,7 / 5 · TripAdvisor'da 58 yorum",
     "5,0 · Ayasofya Özel Turu — Viator'da 25 yorum",
     "Viator Mükemmellik Rozeti (Badge of Excellence)",
     "4,86 · Topkapı Turu — Airbnb'de 36 yorum"
   ],
   "quotes": [
     [
       "Ergin harika ve son derece bilgili bir rehberdi. Çok eğlenceli ve yardımseverdi.",
       "Misafir Yorumu, TripAdvisor"
     ],
     [
       "İnanılmaz tarih bilgisi ve samimi anlatımıyla bizi büyüledi.",
       "Misafir Yorumu, TripAdvisor"
     ]
   ],
   "contact_title": "İletişim & Buluşma Noktası",
   "meeting": "Bizi her gün 09:00–17:00 arasında Four Seasons Hotel Istanbul at Sultanahmet önünde bulabilirsiniz: Tevkifhane Sk. No:1 — Tarihi Yarımada'nın kalbinde, Ayasofya ve Sultanahmet Camii'ne birkaç dakika.",
   "meeting_label": "Buluşma Noktası",
   "discover_label": "İstanbul'u Keşfet",
   "phone_label": "WhatsApp / Telefon",
   "email_label": "E-posta",
   "instagram_label": "Instagram",
   "footer_line": "BYZIST — İstanbul'da Bizans ve Osmanlı turları. Oligarch Tour tarafından işletilmektedir, TÜRSAB Belge No: 14988.",
   "legal_line": "Doğrudan buradan rezerve edin, teyidinizi WhatsApp üzerinden bizzat alın.",
   "per_person": "/ kişi",
   "per_group": "/ grup",
   "plus_per_person": "+ {p} / kişi",
   "duration": "Süre",
   "group_size": "Grup",
   "facts": "Faydalı Bilgiler",
   "included": "Dahil Olanlar",
   "not_included": "Dahil Olmayanlar",
   "date": "Tarih",
   "guests": "Kişi Sayısı",
   "tour_lang": "Tur Dili",
   "night_badge": "Haziran – Eylül · Rezervasyon henüz yapılamıyor — Haziran'da başlıyor",
   "who_is": "Ergin Karakoyun Kimdir?",
   "tabii_title": "TRT tabii'de yer aldı",
   "tabii_text": "Ergin, TRT'nin tabii dizisi 'Like a Dream: Istanbul'da yer alıyor; misafirlerin en çok sorduğu konulardan biri bu. Daha fazlası için resme dokunun.",
   "tabii_bts": "Kamera arkası — Ergin 7. bölümde, Büyükada",
   "tabii_watch": "tabii'de izle",
   "tabii_modal_text": "Ergin, TRT'nin tabii dizisi 'Like a Dream: Istanbul'un 7. bölümünde (Büyükada) yer alıyor. İzleme tabii üzerinden — buton dizinin tabii sayfasını açar.",
   "chan_kicker": "EN İYİ WHATSAPP KANALI",
   "chan_sub": "İstanbul'un Tarihi Yarımadası'ndan güncel bilgiler.",
   "chan_btn": "Kanalı takip et",
   "chan_headline": "İSTANBUL'U KEŞFETMEDEN ÖNCE TAKİP EDİN!",
   "chan_intro": "İstanbul gezinizi planlarken ihtiyacınız olan güncel bilgiler burada:",
   "chan_items": ["Müzeler ve camiler", "Ziyaret saatleri ve giriş bilgileri", "Geçici kapanışlar", "Resmî duyurular", "Tarihi Yarımada'dan güncel haberler"],
   "chan_tag": "TAKİP EDİN • GÜNCEL KALIN • PAYLAŞIN",
   "tursab_text": "Tüm turlar, TÜRSAB — Türkiye Seyahat Acentaları Birliği üyesi Oligarch Tour tarafından düzenlenmektedir. Belge No: 14988.",
   "add_to_booking": "Rezervasyona Ekle",
   "added": "Eklendi ✓",
   "your_booking": "Rezervasyonunuz",
   "empty_cart": "Rezervasyon sepetiniz boş. Başlamak için bir tur ekleyin.",
   "add_another": "Başka bir tur ekle",
   "choose_tour": "Tur Seçin",
   "add": "Ekle",
   "remove": "Kaldır",
   "total": "Toplam",
   "deposit": "Onay için ön ödeme (%25)",
   "remainder": "Tur günü ödenecek kalan tutar",
   "your_name": "Adınız Soyadınız",
   "your_phone": "Telefon Numaranız / WhatsApp",
   "cc_search": "Ülke veya kod ara",
   "cc_nomatch": "Sonuç yok",
   "confirm": "Rezervasyonu WhatsApp ile Onayla",
   "booking_note": "Siteden kredi kartı ödemesi alınmaz. Rezervasyon özetiniz WhatsApp üzerinden Ergin'e iletilir; kendisi bizzat teyit eder ve ön ödeme orada kararlaştırılır.",
   "items_in_booking": "rezervasyonunuzda",
   "view_booking": "Rezervasyonu Gör",
   "price_from": "başlayan fiyatlarla",
   "start_booking": "Ara",
   "sec_popular": "En Popüler Turlar",
   "sec_more": "Topkapı Sarayı & Özel Günlük Turlar",
   "reviews_word": "Yorum",
   "badge": "Mükemmellik Rozeti"
 },
 "ru": {
  "about_facts": [
   "32 года работы гидом",
   "Лицензированный профессиональный гид",
   "Экскурсии на английском · Deutsch · 中文",
   "Делегат-основатель Палаты гидов Турции"
  ],
  "about_paras": [
   "Эргин Каракоюн — лицензированный профессиональный туристический гид, который работает в Старом городе Стамбула уже 32 года. Он является делегатом-основателем Палаты гидов Турции и специализируется на наследии Византии и Османской империи — Айя-София, дворец Топкапы и район Султанахмет.",
   "Эргин лично проводит экскурсии на английском, немецком и китайском языках. Его коллеги — внештатные гиды — охватывают в общей сложности девять языков, и каждый тур ведёт лицензированный гид."
  ],
  "about_title": "Ваш гид: Эргин Каракоюн",
  "add": "Добавить",
  "add_another": "Добавить ещё один тур",
  "add_other": "Добавить ещё один тур",
  "add_ticket": "Добавить входные билеты",
  "add_to_booking": "Добавить в бронирование",
  "added": "Добавлено ✓",
  "badge": "Знак отличия",
  "book_now": "Забронировать",
  "booking": "Бронирование",
  "booking_note": "Онлайн-оплата картой не требуется. Ваше бронирование откроется в WhatsApp со всеми заполненными данными — Эргин подтвердит лично, и депозит вы согласуете с ним там.",
  "cc_nomatch": "Нет совпадений",
  "cc_search": "Поиск страны или кода",
  "chan_btn": "Подписаться на канал",
  "chan_headline": "ПОДПИШИТЕСЬ, ПРЕЖДЕ ЧЕМ ИССЛЕДОВАТЬ СТАМБУЛ!",
  "chan_intro": "Актуальная информация, которая нужна при планировании поездки в Стамбул, — здесь:",
  "chan_items": [
   "Музеи и мечети",
   "Часы посещения и информация о входе",
   "Временные закрытия",
   "Официальные объявления",
   "Последние новости Исторического полуострова"
  ],
  "chan_kicker": "ЛУЧШИЙ КАНАЛ В WHATSAPP",
  "chan_sub": "Актуальная информация с Исторического полуострова Стамбула.",
  "chan_tag": "ПОДПИСКА • БУДЬТЕ В КУРСЕ • ДЕЛИТЕСЬ",
  "choose_tour": "Выберите тур",
  "confirm": "Подтвердить бронирование через WhatsApp",
  "contact_title": "Контакты и место встречи",
  "covered_full_day": "Уже охвачено вашим туром на весь день",
  "date": "Дата",
  "deposit": "Депозит для подтверждения (25%)",
  "details_link": "Подробнее",
  "discover_label": "Открыть Стамбул",
  "discover_sub": "Эргин Каракоюн, лицензированный специалист по наследию · С 1995 года",
  "discover_title": "Познакомьтесь с вашим гидом",
  "duration": "Продолжительность",
  "email_label": "Email",
  "empty_cart": "Ваше бронирование пусто. Добавьте тур, чтобы начать.",
  "facts": "Полезно знать",
  "footer_form": "Форма связи",
  "footer_line": "BYZIST — туры по Византии и Османской империи в Стамбуле. Организатор: Oligarch Tour, лицензия TÜRSAB № 14988.",
  "form_error": "К сожалению, отправка не удалась. Пожалуйста, попробуйте ещё раз.",
  "form_msg": "Ваше сообщение",
  "form_name": "Ваше имя",
  "form_note": "Доставляется по email — WhatsApp не нужен.",
  "form_reach": "Ваш телефон или email",
  "form_send": "Отправить сообщение",
  "form_sending": "Отправка…",
  "form_sent": "Спасибо — ваше сообщение отправлено. Эргин ответит по указанным вами контактам.",
  "form_sub": "Отправьте сообщение — оно приходит напрямую Эргину, а его email нигде не показывается.",
  "form_title": "Написать Эргину",
  "free": "Бесплатно",
  "free_word": "Бесплатно",
  "full_details": "Все детали",
  "fullday_note": "Тур на весь день охватывает туры по отдельным объектам — его добавление автоматически убирает их из вашего бронирования.",
  "group_size": "Группа",
  "grp_bosphorus": "Босфор",
  "grp_byzantine": "Византийский Стамбул",
  "grp_fullday": "Стамбул на весь день",
  "grp_ottoman": "Османский Стамбул",
  "grp_shopping": "Покупки и ремёсла",
  "guests": "Гости",
  "guide_short": "Ваш гид",
  "hero_kicker": "BYZIST · Старый город Стамбула",
  "hero_sub": "32 года опыта. Один город. Один гид.",
  "hero_title": "Откройте Стамбул с Эргином Каракоюном",
  "hero_topline": "От Византии до Стамбула — BYZIST",
  "included": "Включено",
  "instagram_label": "Instagram",
  "items_in_booking": "в вашем бронировании",
  "legal_line": "Бронируйте напрямую здесь и получайте подтверждение лично в WhatsApp.",
  "meeting": "Вы найдёте нас каждый день с 09:00 до 17:00 перед отелем Four Seasons Istanbul в Султанахмете, ул. Tevkifhane Sk. No:1, — в сердце Старого города, в нескольких минутах от Айя-Софии и Голубой мечети.",
  "meeting_label": "Место встречи",
  "menu_hint": "Сначала выберите: дату тура, количество гостей и язык тура — затем добавьте туры ниже. Цены билетов рассчитываются автоматически.",
  "menu_word": "Меню",
  "nav_about": "Ваш гид",
  "nav_contact": "Контакты",
  "nav_reviews": "Отзывы",
  "nav_tours": "Туры",
  "night_badge": "Июнь – сентябрь · Бронирование пока закрыто — начало в июне",
  "not_included": "Не включено",
  "per_group": "/ группа",
  "per_person": "/ человек",
  "phone_label": "WhatsApp / Телефон",
  "plus_per_person": "+ {p} / человек",
  "price_from": "от",
  "quotes": [
   [
    "Эргин был замечательным, знающим гидом. Он был очень занимательным и внимательным.",
    "Отзыв гостя, TripAdvisor"
   ],
   [
    "Впечатляет невероятными историческими знаниями и остроумием.",
    "Отзыв гостя, TripAdvisor"
   ]
  ],
  "remainder": "Оплата в день тура",
  "remove": "Убрать",
  "reviews_title": "Что говорят гости",
  "reviews_word": "отзывов",
  "sec_more": "Дворец Топкапы и частные дни",
  "sec_popular": "Самые популярные",
  "see_tours": "Смотреть туры",
  "select_details": "Пожалуйста, выберите детали тура",
  "skip_add": "Добавить билет без очереди",
  "skip_note": "Только билеты без очереди: обычная цена + €2,50 за билет.",
  "start_booking": "Поиск",
  "stats": [
   "4,7 / 5 · 58 отзывов на TripAdvisor",
   "5,0 · Частный тур по Айя-Софии — 25 отзывов на Viator",
   "Знак отличия Viator",
   "4,86 · Тур по Топкапы — 36 отзывов на Airbnb"
  ],
  "tabii_bts": "За кулисами — Эргин в 7-й серии, Бююкада",
  "tabii_modal_text": "Эргин появляется в 7-й серии (Бююкада) сериала TRT tabii «Like a Dream: Istanbul». Просмотр идёт на tabii — кнопка открывает страницу сериала там.",
  "tabii_text": "Эргин появляется в сериале TRT tabii «Like a Dream: Istanbul» — гости спрашивают его об этом постоянно. Нажмите на картинку, чтобы увидеть больше, прямо здесь.",
  "tabii_title": "Как видели на TRT tabii",
  "tabii_watch": "Смотреть на tabii",
  "tickets_available": "Доступны билеты без очереди",
  "tickets_word": "билет",
  "tier_label": "Класс яхты",
  "tier_luxury": "Яхта класса люкс — €700 (2 часа, напитки включены)",
  "tier_standard": "Стандартная яхта — €500 (2 часа)",
  "total": "Итого",
  "tour_lang": "Язык тура",
  "tours_sub": "Каждый тур — одна фиксированная цена за вашу группу (до 8 человек). Нужны входные билеты? Добавьте их при бронировании из расчёта на человека — всегда билет без очереди по обычной цене + €2,50.",
  "tours_title": "Туры по Стамбулу",
  "tursab_text": "Все туры организует Oligarch Tour, член TÜRSAB — Ассоциации турецких туристических агентств. Лицензия № 14988.",
  "view_booking": "Смотреть бронирование",
  "view_on": "Смотреть на {platform}",
  "who_is": "Кто такой Эргин Каракоюн?",
  "why": [
   [
    "Бронируйте напрямую — без комиссии платформ",
    "Вы бронируете у самого гида, а не на торговой площадке. Цена, которую вы видите, — это цена, которую вы платите."
   ],
   [
    "Личное подтверждение в WhatsApp",
    "Каждое бронирование приходит в WhatsApp Эргину. Он подтверждает его сам и встречает вас в месте встречи."
   ],
   [
    "Лицензированный и местный",
    "Лицензированный профессиональный гид и делегат-основатель Палаты гидов Турции. Организатор: Oligarch Tour, лицензия туристического агентства TÜRSAB № 14988."
   ]
  ],
  "why_title": "Почему бронировать напрямую",
  "your_booking": "Ваше бронирование",
  "your_name": "Ваше имя",
  "your_phone": "Ваш телефон / WhatsApp"
 }
};
export const TRUST: Record<Locale, [string, string, (string | null)?, [string, string[]][]?][]> = {"en":[["4.7 / 5","TripAdvisor · 58 reviews","/img/logo-tripadvisor.svg"],["Badge of Excellence","Viator","/img/logo-viator.png"],["4.86","Airbnb · 36 reviews","/img/logo-airbnb.svg"],["Licensed","Professional tourist guide","/img/logo-iro.png"],["Founding Delegate","Chamber of Turkey Guides","/img/logo-tureb.png"],["32 Years","of Experience","/img/icon-medal.svg"],["Official · 5 Languages","German · English · Chinese · Russian · Turkish",null,[["German",["de"]],["English",["us"]],["Chinese",["zh"]],["Russian",["ru"]],["Turkish",["tr"]]]]],"de":[["4,7 / 5","TripAdvisor · 58 Bewertungen","/img/logo-tripadvisor.svg"],["Badge of Excellence","Viator","/img/logo-viator.png"],["4,86","Airbnb · 36 Bewertungen","/img/logo-airbnb.svg"],["Lizenziert","Professioneller Touristenguide","/img/logo-iro.png"],["Gründungsdelegierter","Kammer der türkischen Guides","/img/logo-tureb.png"],["32 Jahre","Erfahrung","/img/icon-medal.svg"],["Offiziell · 5 Sprachen","Deutsch · Englisch · Chinesisch · Russisch · Türkisch",null,[["Deutsch",["de"]],["Englisch",["us"]],["Chinesisch",["zh"]],["Russisch",["ru"]],["Türkisch",["tr"]]]]],"zh":[["4.7 / 5","TripAdvisor · 58 条评价","/img/logo-tripadvisor.svg"],["卓越徽章","Viator","/img/logo-viator.png"],["4.86","Airbnb · 36 条评价","/img/logo-airbnb.svg"],["持证导游","专业旅游导游","/img/logo-iro.png"],["创始代表","土耳其导游协会","/img/logo-tureb.png"],["32 年","经验","/img/icon-medal.svg"],["官方 · 5 种语言","德语 · 英语 · 中文 · 俄语 · 土耳其语",null,[["德语",["de"]],["英语",["us"]],["中文",["zh"]],["俄语",["ru"]],["土耳其语",["tr"]]]]],"tr":[["4,7 / 5","TripAdvisor · 58 yorum","/img/logo-tripadvisor.svg"],["Mükemmellik Rozeti","Viator","/img/logo-viator.png"],["4,86","Airbnb · 36 yorum","/img/logo-airbnb.svg"],["Lisanslı","Profesyonel Turist Rehberi","/img/logo-iro.png"],["Kurucu Delege","Türkiye Rehberler Odası","/img/logo-tureb.png"],["32 Yıllık","Deneyim","/img/icon-medal.svg"],["Resmî · 5 Dil","Almanca · İngilizce · Çince · Rusça · Türkçe",null,[["Almanca",["de"]],["İngilizce",["us"]],["Çince",["zh"]],["Rusça",["ru"]],["Türkçe",["tr"]]]]],
"ru": [
 [
  "4,7 / 5",
  "TripAdvisor · 58 отзывов",
  "/img/logo-tripadvisor.svg"
 ],
 [
  "Знак отличия",
  "Viator",
  "/img/logo-viator.png"
 ],
 [
  "4,86",
  "Airbnb · 36 отзывов",
  "/img/logo-airbnb.svg"
 ],
 [
  "Лицензированный",
  "Профессиональный туристический гид",
  "/img/logo-iro.png"
 ],
 [
  "Делегат-основатель",
  "Палата гидов Турции",
  "/img/logo-tureb.png"
 ],
 [
  "32 года",
  "опыта",
  "/img/icon-medal.svg"
 ],
 [
  "Официально · 5 языков",
  "Немецкий · Английский · Китайский · Русский · Турецкий",
  null,
  [
   [
    "Немецкий",
    [
     "de"
    ]
   ],
   [
    "Английский",
    [
     "us"
    ]
   ],
   [
    "Китайский",
    [
     "zh"
    ]
   ],
   [
    "Русский",
    [
     "ru"
    ]
   ],
   [
    "Турецкий",
    [
     "tr"
    ]
   ]
  ]
 ]
]};
export const RATINGS: Record<string, any> = {
 "hagia-sophia": {
  "en": "5.0 (25 reviews) · Viator",
  "de": "5,0 (25 Bewertungen) · Viator",
  "zh": "5.0（25 条评价）· Viator",
  "tr": "5,0 (25 yorum) · Viator",
  "ru": "5,0 (25 отзывов) · Viator"
 },
 "topkapi-palace": {
  "en": "4.86 (36 reviews) · Airbnb",
  "de": "4,86 (36 Bewertungen) · Airbnb",
  "zh": "4.86（36 条评价）· Airbnb",
  "tr": "4,86 (36 yorum) · Airbnb",
  "ru": "4,86 (36 отзывов) · Airbnb"
 },
 "basilica-cistern": {
  "en": "4.7 (58 reviews) · TripAdvisor",
  "de": "4,7 (58 Bewertungen) · TripAdvisor",
  "zh": "4.7（58 条评价）· TripAdvisor",
  "tr": "4,7 (58 yorum) · TripAdvisor",
  "ru": "4,7 (58 отзывов) · TripAdvisor"
 },
 "sultanahmet-hippodrome": {
  "en": "4.7 (58 reviews) · TripAdvisor",
  "de": "4,7 (58 Bewertungen) · TripAdvisor",
  "zh": "4.7（58 条评价）· TripAdvisor",
  "tr": "4,7 (58 yorum) · TripAdvisor",
  "ru": "4,7 (58 отзывов) · TripAdvisor"
 },
 "full-day-istanbul": {
  "en": "4.7 (58 reviews) · TripAdvisor",
  "de": "4,7 (58 Bewertungen) · TripAdvisor",
  "zh": "4.7（58 条评价）· TripAdvisor",
  "tr": "4,7 (58 yorum) · TripAdvisor",
  "ru": "4,7 (58 отзывов) · TripAdvisor"
 },
 "half-day-istanbul": {
  "en": "4.7 (58 reviews) · TripAdvisor",
  "de": "4,7 (58 Bewertungen) · TripAdvisor",
  "zh": "4.7（58 条评价）· TripAdvisor",
  "tr": "4,7 (58 yorum) · TripAdvisor",
  "ru": "4,7 (58 отзывов) · TripAdvisor"
 },
 "bazaars-tour": {
  "en": "4.7 (58 reviews) · TripAdvisor",
  "de": "4,7 (58 Bewertungen) · TripAdvisor",
  "zh": "4.7（58 条评价）· TripAdvisor",
  "tr": "4,7 (58 yorum) · TripAdvisor",
  "ru": "4,7 (58 отзывов) · TripAdvisor"
 },
 "bosphorus-yacht": {
  "en": "4.7 (58 reviews) · TripAdvisor",
  "de": "4,7 (58 Bewertungen) · TripAdvisor",
  "zh": "4.7（58 条评价）· TripAdvisor",
  "tr": "4,7 (58 yorum) · TripAdvisor",
  "ru": "4,7 (58 отзывов) · TripAdvisor"
 },
 "traditional-handicrafts": {
  "en": "4.7 (58 reviews) · TripAdvisor",
  "de": "4,7 (58 Bewertungen) · TripAdvisor",
  "zh": "4.7（58 条评价）· TripAdvisor",
  "tr": "4,7 (58 yorum) · TripAdvisor",
  "ru": "4,7 (58 отзывов) · TripAdvisor"
 }
};
export const MEETING_DEFAULT: Record<Locale, string> = {"en": "In front of the Four Seasons Hotel, Tevkifhane Sk. No:1, Sultanahmet", "de": "Vor dem Four Seasons Hotel, Tevkifhane Sk. Nr. 1, Sultanahmet", "zh": "四季酒店门前，Tevkifhane Sk. No:1, Sultanahmet", "tr": "Four Seasons Hotel önü, Tevkifhane Sk. No:1, Sultanahmet",
"ru": "Перед отелем Four Seasons, ул. Tevkifhane Sk. No:1, Султанахмет"};
export const MEETING_OVERRIDE: Record<string, Record<Locale, string>> = {};
export const TOUR_GALLERY: Record<string, string[]> = {
  'hagia-sophia': ['tour-hs-guided.webp', 'gal-hs-mosaic1.webp', 'gal-hs-mosaic2.webp', 'tour-hs-private.webp'],
  'basilica-cistern': ['tour-cistern.webp', 'gal-cistern-columns.webp', 'gal-cistern-medusa.webp'],
  'sultanahmet-hippodrome': ['tour-bluemosque.webp', 'gal-hippodrome-obelisk.webp'],
  'topkapi-palace': ['tour-topkapi-private.webp', 'gal-topkapi-gate.webp', 'tour-topkapi-night.webp'],
  'topkapi-night': ['night-gate-dusk.webp', 'night-tour-1.webp', 'night-tour-2.webp', 'night-tour-3.webp', 'night-tour-4.webp', 'night-tour-5.webp', 'night-tour-6.webp', 'night-harem-canopy.webp', 'night-kizlar-agasi.webp', 'night-kitchen.webp', 'night-model-gate.webp', 'night-treasury-pistols.webp', 'night-nadir-throne.webp', 'night-sacred-relics.webp', 'tour-topkapi-night.webp', 'tour-topkapi-private.webp'],
  'bazaars-tour': ['bazaar-rooftop-ergin.webp', 'tour-bazaars.webp', 'bazaar-rooftops-view.webp', 'grand-bazaar-gate.webp', 'bazaar-gold-window.webp', 'bazaar-gold-bangles.webp', 'gal-bazaar-gold.webp', 'bazaar-lokum-shop.webp', 'spice-bazaar-arcade.webp', 'spice-bazaar-haremsaray.webp', 'tour-carpet.webp'],
  'bosphorus-yacht': ['tour-bosphorus-yacht-v2.webp', 'yacht-rumeli.webp', 'yacht-aerial.webp', 'yacht-kucuksu.webp', 'yacht-sunset.webp', 'yacht-upper-deck.webp', 'yacht-saloon.webp', 'yacht-dining.webp', 'yacht-night-dinner.webp', 'yacht-aft-deck.webp', 'yacht-flybridge.webp', 'gal-bosphorus-bridge.webp'],
  'traditional-handicrafts': ['tour-carpet.webp', 'gal-tiles.webp', 'gal-bazaar-gold.webp'],
  'full-day-istanbul': ['tour-istanbul-day.webp', 'tour-hs-private.webp', 'tour-topkapi-private.webp', 'tour-bluemosque.webp'],
};
// Batch E: factual per-image, per-locale alt text for the real photos of
// the yacht Boat Bosphorus (Ergin's own photos, added 2026-12-02). Only
// what each photo actually shows is named — the yacht, the Bosphorus and
// the landmarks visible in frame. Consumed by TourHeroGallery (hero +
// lightbox alt) and the image sitemap (image:title).
export const TOUR_IMAGE_ALT: Record<
  string,
  Record<string, Record<Locale, string>>
> = {
  'bosphorus-yacht': {
    'yacht-rumeli.webp': {
      en: 'The private yacht Boat Bosphorus on the Bosphorus in front of Rumeli Fortress, Istanbul',
      de: 'Die Privatyacht Boat Bosphorus auf dem Bosporus vor der Festung Rumeli Hisarı, Istanbul',
      zh: '私人游艇 Boat Bosphorus 号在博斯普鲁斯海峡鲁梅利城堡前航行，伊斯坦布尔',
      tr: "Özel yat Boat Bosphorus, İstanbul Boğazı'nda Rumeli Hisarı önünde",
      ru: 'Частная яхта Boat Bosphorus на Босфоре перед крепостью Румели-Хисары, Стамбул',
    },
    'yacht-aerial.webp': {
      en: 'Aerial view of the private yacht Boat Bosphorus cruising the Bosphorus, Istanbul',
      de: 'Luftaufnahme der Privatyacht Boat Bosphorus auf dem Bosporus, Istanbul',
      zh: '俯瞰私人游艇 Boat Bosphorus 号航行于博斯普鲁斯海峡，伊斯坦布尔',
      tr: "Özel yat Boat Bosphorus'un İstanbul Boğazı'nda havadan görünümü",
      ru: 'Вид сверху на частную яхту Boat Bosphorus, идущую по Босфору, Стамбул',
    },
    'yacht-kucuksu.webp': {
      en: 'The yacht Boat Bosphorus passing Küçüksu Pavilion on the Asian shore of the Bosphorus',
      de: 'Die Yacht Boat Bosphorus passiert den Küçüksu-Pavillon am asiatischen Ufer des Bosporus',
      zh: '游艇 Boat Bosphorus 号驶过博斯普鲁斯海峡亚洲岸边的库曲克苏亭',
      tr: "Boat Bosphorus yatı, Boğaz'ın Anadolu yakasında Küçüksu Kasrı önünden geçerken",
      ru: 'Яхта Boat Bosphorus проходит мимо павильона Кючюксу на азиатском берегу Босфора',
    },
    'yacht-sunset.webp': {
      en: 'Sunset over the Bosphorus from the bow of the yacht Boat Bosphorus',
      de: 'Sonnenuntergang über dem Bosporus vom Bug der Yacht Boat Bosphorus',
      zh: '从 Boat Bosphorus 号游艇船头看博斯普鲁斯海峡的日落',
      tr: "Boat Bosphorus yatının pruvasından Boğaz'da gün batımı",
      ru: 'Закат над Босфором с носа яхты Boat Bosphorus',
    },
    'yacht-upper-deck.webp': {
      en: 'Upper deck lounge of the private yacht Boat Bosphorus, Bosphorus, Istanbul',
      de: 'Lounge auf dem Oberdeck der Privatyacht Boat Bosphorus, Bosporus, Istanbul',
      zh: '私人游艇 Boat Bosphorus 号的上层甲板休息区，博斯普鲁斯海峡',
      tr: "Özel yat Boat Bosphorus'un üst güverte oturma alanı, İstanbul Boğazı",
      ru: 'Зона отдыха на верхней палубе частной яхты Boat Bosphorus, Босфор, Стамбул',
    },
    'yacht-saloon.webp': {
      en: 'Interior saloon of the private yacht Boat Bosphorus',
      de: 'Innensalon der Privatyacht Boat Bosphorus',
      zh: '私人游艇 Boat Bosphorus 号的室内沙龙',
      tr: "Özel yat Boat Bosphorus'un iç salonu",
      ru: 'Внутренний салон частной яхты Boat Bosphorus',
    },
    'yacht-dining.webp': {
      en: 'Dining area inside the private yacht Boat Bosphorus',
      de: 'Essbereich im Inneren der Privatyacht Boat Bosphorus',
      zh: '私人游艇 Boat Bosphorus 号内的用餐区',
      tr: "Özel yat Boat Bosphorus'un iç yemek alanı",
      ru: 'Обеденная зона внутри частной яхты Boat Bosphorus',
    },
    'yacht-night-dinner.webp': {
      en: 'Dinner table set on deck aboard the yacht Boat Bosphorus at night on the Bosphorus',
      de: 'Gedeckter Abendessen-Tisch an Deck der Yacht Boat Bosphorus bei Nacht auf dem Bosporus',
      zh: '夜晚博斯普鲁斯海峡上，Boat Bosphorus 号游艇甲板上布置好的餐桌',
      tr: "Gece Boğaz'da Boat Bosphorus yatının güvertesinde hazırlanmış akşam yemeği masası",
      ru: 'Накрытый к ужину стол на палубе яхты Boat Bosphorus ночью на Босфоре',
    },
    'yacht-aft-deck.webp': {
      en: 'Aft deck seating of the yacht Boat Bosphorus at sunset on the Bosphorus',
      de: 'Sitzbereich am Heck der Yacht Boat Bosphorus bei Sonnenuntergang auf dem Bosporus',
      zh: '日落时分，Boat Bosphorus 号游艇后甲板的座位区，博斯普鲁斯海峡',
      tr: "Gün batımında Boat Bosphorus yatının kıç güverte oturma alanı, Boğaz",
      ru: 'Сидячие места на кормовой палубе яхты Boat Bosphorus на закате, Босфор',
    },
    'yacht-flybridge.webp': {
      en: 'Flybridge helm of the private yacht Boat Bosphorus',
      de: 'Steuerstand auf der Flybridge der Privatyacht Boat Bosphorus',
      zh: '私人游艇 Boat Bosphorus 号的飞桥驾驶台',
      tr: "Özel yat Boat Bosphorus'un flybridge dümen mahalli",
      ru: 'Рулевая рубка на флайбридже частной яхты Boat Bosphorus',
    },
  },
  // Batch E follow-up (2026-12-02): real frames from the Topkapi Palace
  // night opening — architecture and artefacts only, the approved set.
  'topkapi-night': {
    'night-gate-dusk.webp': {
      en: 'Bab-ı Selam, the Gate of Salutation at Topkapi Palace, at dusk during the night tour',
      de: 'Bab-ı Selam, das Tor der Begrüßung im Topkapi-Palast, in der Abenddämmerung während der Nachttour',
      zh: '夜游时分黄昏中的托普卡帕宫致敬之门（Bab-ı Selam）',
      tr: "Gece turunda alacakaranlıkta Topkapı Sarayı'nın Bab-ı Selam kapısı",
      ru: 'Врата Баб-ы Селам во дворце Топкапы в сумерках во время ночной экскурсии',
    },
    'night-harem-canopy.webp': {
      en: 'Canopied bed in the Harem of Topkapi Palace, seen on the night tour',
      de: 'Baldachinbett im Harem des Topkapi-Palastes, zu sehen auf der Nachttour',
      zh: '夜游中所见的托普卡帕宫后宫带华盖的床',
      tr: "Gece turunda görülen Topkapı Sarayı Harem'inde sayvanlı yatak",
      ru: 'Кровать с балдахином в гареме дворца Топкапы во время ночной экскурсии',
    },
    'night-kizlar-agasi.webp': {
      en: 'Figure of the Kızlar Ağası in the Harem of Topkapi Palace, night tour',
      de: 'Figur des Kızlar Ağası im Harem des Topkapi-Palastes, Nachttour',
      zh: '托普卡帕宫后宫中黑人太监总管（Kızlar Ağası）的人像，夜游',
      tr: "Gece turunda Topkapı Sarayı Harem'inde Kızlar Ağası figürü",
      ru: 'Фигура кызлар-аги в гареме дворца Топкапы, ночная экскурсия',
    },
    'night-kitchen.webp': {
      en: 'Figure in the palace kitchens of Topkapi Palace, seen on the night tour',
      de: 'Figur in den Palastküchen des Topkapi-Palastes, zu sehen auf der Nachttour',
      zh: '夜游中所见的托普卡帕宫宫廷厨房中的人物模型',
      tr: 'Gece turunda görülen Topkapı Sarayı mutfaklarında bir figür',
      ru: 'Фигура в дворцовых кухнях Топкапы во время ночной экскурсии',
    },
    'night-model-gate.webp': {
      en: 'Scale model of a Topkapi Palace gate, with guide Ergin Karakoyun behind it, on the night tour',
      de: 'Modell eines Tores des Topkapi-Palastes, dahinter Guide Ergin Karakoyun, auf der Nachttour',
      zh: '托普卡帕宫大门的比例模型，其后是导游 Ergin Karakoyun，夜游',
      tr: 'Gece turunda bir Topkapı Sarayı kapısının maketi, arkasında rehber Ergin Karakoyun',
      ru: 'Макет ворот дворца Топкапы, за ним гид Эргин Каракоюн, ночная экскурсия',
    },
    'night-treasury-pistols.webp': {
      en: 'Ornate pistols in the Treasury of Topkapi Palace, seen on the night tour',
      de: 'Verzierte Pistolen in der Schatzkammer des Topkapi-Palastes, zu sehen auf der Nachttour',
      zh: '夜游中所见的托普卡帕宫珍宝馆内的华丽手枪',
      tr: 'Gece turunda görülen Topkapı Sarayı Hazine bölümündeki süslü tabancalar',
      ru: 'Украшенные пистолеты в Сокровищнице дворца Топкапы во время ночной экскурсии',
    },
    'night-nadir-throne.webp': {
      en: 'The Nadir Shah throne in the Treasury of Topkapi Palace, seen on the night tour',
      de: 'Der Nadir-Schah-Thron in der Schatzkammer des Topkapi-Palastes, zu sehen auf der Nachttour',
      zh: '夜游中所见的托普卡帕宫珍宝馆内的纳迪尔沙王座',
      tr: 'Gece turunda görülen Topkapı Sarayı Hazine bölümündeki Nadir Şah tahtı',
      ru: 'Трон Надир-шаха в Сокровищнице дворца Топкапы во время ночной экскурсии',
    },
    'night-sacred-relics.webp': {
      en: 'In the Sacred Relics section of Topkapi Palace during the night tour',
      de: 'In der Abteilung der Heiligen Reliquien des Topkapi-Palastes während der Nachttour',
      zh: '夜游期间的托普卡帕宫圣物展区',
      tr: 'Gece turunda Topkapı Sarayı Kutsal Emanetler bölümünde',
      ru: 'В отделе Священных реликвий дворца Топкапы во время ночной экскурсии',
    },
  },
  // Batch E follow-up (2026-12-02): real frames from the Grand Bazaar
  // and the Spice Bazaar — the approved set (the lokum-shop frame is
  // used with its left edge cropped, as cleared).
  'bazaars-tour': {
    'bazaar-rooftop-ergin.webp': {
      en: 'Guide Ergin Karakoyun standing on the rooftops of the Grand Bazaar, Istanbul',
      de: 'Guide Ergin Karakoyun auf den Dächern des Großen Basars, Istanbul',
      zh: '导游 Ergin Karakoyun 站在大巴扎的屋顶上，伊斯坦布尔',
      tr: "Rehber Ergin Karakoyun, İstanbul Kapalıçarşı'nın çatılarında",
      ru: 'Гид Эргин Каракоюн на крышах Гранд-базара, Стамбул',
    },
    'bazaar-rooftops-view.webp': {
      en: 'View across the tiled rooftops of the Grand Bazaar, Istanbul',
      de: 'Blick über die Ziegeldächer des Großen Basars, Istanbul',
      zh: '俯瞰大巴扎的瓦片屋顶，伊斯坦布尔',
      tr: "İstanbul Kapalıçarşı'nın kiremit çatılarından görünüm",
      ru: 'Вид на черепичные крыши Гранд-базара, Стамбул',
    },
    'grand-bazaar-gate.webp': {
      en: 'One of the historic gates of the Grand Bazaar, Istanbul',
      de: 'Eines der historischen Tore des Großen Basars, Istanbul',
      zh: '大巴扎的历史大门之一，伊斯坦布尔',
      tr: "İstanbul Kapalıçarşı'nın tarihi kapılarından biri",
      ru: 'Одни из исторических ворот Гранд-базара, Стамбул',
    },
    'bazaar-gold-window.webp': {
      en: 'Gold jewellery in a shop window at the Grand Bazaar, Istanbul',
      de: 'Goldschmuck in einem Schaufenster im Großen Basar, Istanbul',
      zh: '大巴扎一家店铺橱窗里的金饰，伊斯坦布尔',
      tr: "İstanbul Kapalıçarşı'da bir dükkân vitrininde altın takılar",
      ru: 'Золотые украшения в витрине магазина на Гранд-базаре, Стамбул',
    },
    'bazaar-gold-bangles.webp': {
      en: "Gold bangles at a jeweller's in the Grand Bazaar, Istanbul",
      de: 'Goldarmreifen bei einem Juwelier im Großen Basar, Istanbul',
      zh: '大巴扎一家珠宝店里的金手镯，伊斯坦布尔',
      tr: "İstanbul Kapalıçarşı'da bir kuyumcuda altın bilezikler",
      ru: 'Золотые браслеты у ювелира на Гранд-базаре, Стамбул',
    },
    'bazaar-lokum-shop.webp': {
      en: 'Turkish delight (lokum) on display at a bazaar shop in Istanbul',
      de: 'Türkischer Honig (Lokum) in einem Basargeschäft in Istanbul',
      zh: '伊斯坦布尔一家巴扎店铺里陈列的土耳其软糖（lokum）',
      tr: "İstanbul'da bir çarşı dükkânında sergilenen lokumlar",
      ru: 'Рахат-лукум на витрине базарного магазина в Стамбуле',
    },
    'spice-bazaar-arcade.webp': {
      en: 'The vaulted arcade of the Spice Bazaar (Egyptian Bazaar), Istanbul',
      de: 'Die gewölbte Arkade des Gewürzbasars (Ägyptischer Basar), Istanbul',
      zh: '香料巴扎（埃及巴扎）的拱形长廊，伊斯坦布尔',
      tr: "İstanbul Mısır Çarşısı'nın tonozlu galerisi",
      ru: 'Сводчатая аркада Рынка специй (Египетского базара), Стамбул',
    },
    'spice-bazaar-haremsaray.webp': {
      en: 'A shopfront inside the Spice Bazaar (Egyptian Bazaar), Istanbul',
      de: 'Ein Geschäft im Gewürzbasar (Ägyptischer Basar), Istanbul',
      zh: '香料巴扎（埃及巴扎）内的一家店铺，伊斯坦布尔',
      tr: "İstanbul Mısır Çarşısı'nda bir dükkân",
      ru: 'Магазин внутри Рынка специй (Египетского базара), Стамбул',
    },
  },
};
export const TOUR_GROUPS: { key: string; ids: string[] }[] = [
  { key: 'grp_fullday', ids: ['full-day-istanbul', 'half-day-istanbul'] },
  { key: 'grp_byzantine', ids: ['hagia-sophia', 'basilica-cistern', 'sultanahmet-hippodrome'] },
  { key: 'grp_ottoman', ids: ['topkapi-palace', 'topkapi-night'] },
  { key: 'grp_shopping', ids: ['bazaars-tour', 'traditional-handicrafts'] },
  { key: 'grp_bosphorus', ids: ['bosphorus-yacht'] },
];
export function meetingPoint(locale: Locale, tourId: string): string {
  const own = TOURS[tourId]?.meeting?.[locale];
  if (own) return own;
  return (MEETING_OVERRIDE[tourId] && MEETING_OVERRIDE[tourId][locale]) || MEETING_DEFAULT[locale];
}

export interface NightStory {
  kicker: string;
  title: string;
  paras: string[];
  facts: { k: string; v: string }[];
  filmTitle: string;
  filmPlay: string;
  filmCaption: string;
  pressNote: string;
  natgeoTitle: string;
  natgeoPlay: string;
  natgeoCaption: string;
  sources: string;
  meta: string;
}

// First-night story for the Topkapi Palace Night Tour page. Every dated
// fact is from the Presidency of National Palaces (Milli Saraylar)
// announcements and the season reports, researched 2026-11-24
// (~/workspace/research_notes/topkapi-night-first-tour-research-20261124-1748).
// The "Ergin guided on the first night" claim is Ergin's own, evidenced by
// the Ministry film embedded in the block; no press source names him.
export const NIGHT_STORY: Record<Locale, NightStory> = {
  en: {
    kicker: 'A first in a century',
    title: 'The first night: 29 June 2024',
    paras: [
      'Topkapı Palace became a museum in 1924 — and for a hundred years its gates closed before dark. That changed on Saturday, 29 June 2024, when the Presidency of National Palaces opened the palace at night for the first time: two groups, entering at 21:00 and 22:00, walking the courtyards and the Harem under the lights until 23:00.',
      "Ergin Karakoyun guided on that first night — the Ministry of Culture and Tourism's film of the evening, made with SICPA, shows him leading his group through the palace; watch it below. He has run this night tour every season since: in 2025 from 21 June, and in 2026 on Saturdays from 13 June to 19 September, 20:30–22:30 — 31,870 visitors across 15 nights.",
      'The night visit has its own ticket, sold separately from the daytime ticket, and the Harem is part of the night route — together with the Divan, the Sacred Relics, the Treasury and the fourth-courtyard terraces. Each group is limited to 300 visitors, which is why the palace feels almost empty.',
    ],
    facts: [
      { k: 'First night', v: '29 June 2024' },
      { k: 'Season', v: 'Saturdays, June–September' },
      { k: 'Entry', v: 'Two groups per night' },
      { k: 'Ticket', v: 'Separate night ticket, Harem included' },
    ],
    filmTitle: 'VISITING TOPKAPI PALACE AT NIGHT',
    filmPlay: 'Play the film of the first night',
    filmCaption:
      'The first night museum tour at Topkapı Palace, filmed for the Ministry of Culture and Tourism with SICPA. Ergin appears from 0:25.',
    pressNote: "Ergin Karakoyun served as a guide for journalists and visitors during the first 'Night Museum' program at Topkapı Palace, held on June 29, 2024.",
    natgeoTitle: 'Ergin on National Geographic, 1996',
    natgeoPlay: 'Play the National Geographic video',
    natgeoCaption: 'Broadcast on the National Geographic Channel in 1996 — Ergin guiding at Topkapı Palace.',
    sources: 'Sources: Presidency of National Palaces (Milli Saraylar) announcements, millisaraylar.gov.tr — information last verified 24 November 2026.',
    meta: "Topkapı Palace Night Tour with the guide of the very first night, 29 June 2024 — the Harem and Treasury after dark, Saturdays June–September. The original night tour, since the first night.",
  },
  de: {
    kicker: 'Eine Premiere seit einem Jahrhundert',
    title: 'Die erste Nacht: 29. Juni 2024',
    paras: [
      'Der Topkapi-Palast wurde 1924 zum Museum — und hundert Jahre lang schlossen seine Tore vor Einbruch der Dunkelheit. Das änderte sich am Samstag, dem 29. Juni 2024, als die Verwaltung der Nationalpaläste (Milli Saraylar) den Palast erstmals bei Nacht öffnete: zwei Gruppen, Einlass um 21:00 und 22:00 Uhr, die Höfe und den Harem im Lichterschein bis 23:00 Uhr.',
      'Ergin Karakoyun führte in dieser ersten Nacht — der Film des Ministeriums für Kultur und Tourismus über jenen Abend, entstanden mit SICPA, zeigt ihn, wie er seine Gruppe durch den Palast führt; sehen Sie ihn unten. Diese Nachttour führt er seitdem in jeder Saison: 2025 ab dem 21. Juni, und 2026 samstags vom 13. Juni bis 19. September, 20:30–22:30 Uhr — 31.870 Besucher an 15 Abenden.',
      'Der Nachtbesuch hat ein eigenes Ticket, getrennt vom Tagesticket, und der Harem ist Teil der Nacht-Route — zusammen mit dem Divan, den Heiligen Reliquien, der Schatzkammer und den Terrassen des vierten Hofs. Jede Gruppe ist auf 300 Besucher begrenzt; deshalb fühlt sich der Palast fast leer an.',
    ],
    facts: [
      { k: 'Erste Nacht', v: '29. Juni 2024' },
      { k: 'Saison', v: 'Samstags, Juni–September' },
      { k: 'Einlass', v: 'Zwei Gruppen pro Nacht' },
      { k: 'Ticket', v: 'Separates Nachtticket, Harem inklusive' },
    ],
    filmTitle: 'TOPKAPI-PALAST BEI NACHT',
    filmPlay: 'Film der ersten Nacht abspielen',
    filmCaption:
      'Die erste Nachtmuseum-Tour im Topkapi-Palast, gefilmt für das Ministerium für Kultur und Tourismus mit SICPA. Ergin ist ab 0:25 zu sehen.',
    pressNote: 'Ergin Karakoyun war beim ersten „Nachtmuseum“-Programm im Topkapı-Palast am 29. Juni 2024 als Guide für Journalisten und Besucher tätig.',
    natgeoTitle: 'Ergin auf National Geographic, 1996',
    natgeoPlay: 'National-Geographic-Video abspielen',
    natgeoCaption: '1996 im National Geographic Channel ausgestrahlt — Ergin als Guide im Topkapi-Palast.',
    sources: 'Quellen: Mitteilungen der Verwaltung der Nationalpaläste (Milli Saraylar), millisaraylar.gov.tr — Angaben zuletzt geprüft am 24. November 2026.',
    meta: 'Topkapi-Palast Nachttour mit dem Guide der allerersten Nacht, 29. Juni 2024 — Harem und Schatzkammer nach Einbruch der Dunkelheit, samstags Juni–September. Die originale Nachttour, seit der ersten Nacht.',
  },
  zh: {
    kicker: '百年来的首次',
    title: '首次夜间开放：2024 年 6 月 29 日',
    paras: [
      '托普卡帕宫于 1924 年成为博物馆——此后一百年间，它的大门总在天黑前关闭。2024 年 6 月 29 日星期六，这一惯例被打破：国家宫殿管理局（Milli Saraylar）首次在夜间开放宫殿——两批参观者分别于 21:00 和 22:00 入场，在灯光下漫步庭院与后宫，直至 23:00。',
      'Ergin Karakoyun 正是首夜的导游之一——文化和旅游部为当晚制作的影片（与 SICPA 合作）记录了他带领团队参观宫殿的画面，请在下方观看。自那以后，他每个季节都带领这条夜游路线：2025 年自 6 月 21 日起，2026 年在 6 月 13 日至 9 月 19 日的每个星期六 20:30–22:30 举行——15 个夜晚共接待 31,870 名参观者。',
      '夜间参观使用单独的门票，与日间门票分开出售，后宫包含在夜间路线中——此外还有帝国议会厅、圣物馆、珍宝馆和第四庭院的露台。每组参观者上限为 300 人，因此宫殿显得格外宁静。',
    ],
    facts: [
      { k: '首夜', v: '2024 年 6 月 29 日' },
      { k: '季节', v: '6 月至 9 月的星期六' },
      { k: '入场', v: '每晚两组' },
      { k: '门票', v: '单独的夜间门票，含后宫' },
    ],
    filmTitle: '夜访托普卡珀宫',
    filmPlay: '播放首夜影片',
    filmCaption: '托普卡帕宫首个夜间博物馆之旅，由文化和旅游部与 SICPA 合作拍摄。Ergin 从 0:25 开始出现。',
    pressNote: '2024年6月29日,在托普卡珀宫首个“夜博物馆”项目中,Ergin Karakoyun 担任记者与游客的导游。',
    natgeoTitle: 'Ergin 登上国家地理频道，1996',
    natgeoPlay: '播放国家地理视频',
    natgeoCaption: '1996 年在国家地理频道播出——Ergin 在托普卡帕宫担任导游。',
    sources: '来源：国家宫殿管理局（Milli Saraylar）公告，millisaraylar.gov.tr——信息最后核实于 2026 年 11 月 24 日。',
    meta: '托普卡帕宫夜游——由 2024 年 6 月 29 日首夜的导游带领：夜幕下的后宫与珍宝馆，6 月至 9 月每周六。自首夜以来的原创夜游。',
  },
  tr: {
    kicker: 'Yüzyılda bir ilk',
    title: 'İlk gece: 29 Haziran 2024',
    paras: [
      "Topkapı Sarayı 1924'te müze oldu — ve yüz yıl boyunca kapıları hava kararmadan kapandı. Bu, 29 Haziran 2024 Cumartesi günü değişti: Millî Saraylar Başkanlığı sarayı ilk kez gece açtı — 21:00 ve 22:00'de giren iki grup, 23:00'e kadar avluları ve Harem'i ışıklar altında gezdi.",
      "Ergin Karakoyun o ilk gecede rehberlik yaptı — Kültür ve Turizm Bakanlığı'nın o akşama dair filmi (SICPA iş birliğiyle) onu grubunu sarayda gezdirirken gösteriyor; aşağıda izleyebilirsiniz. Bu gece turunu o ilk sezondan beri her sezon yapıyor: 2025'te 21 Haziran'dan itibaren, 2026'da 13 Haziran – 19 Eylül arasında cumartesileri 20:30–22:30 — 15 gecede 31.870 ziyaretçi.",
      "Gece ziyareti, gündüz biletinden ayrı satılan kendi biletine sahip ve Harem gece rotasına dahil — Dîvân, Mukaddes Emanetler, Hazine ve dördüncü avlu teraslarıyla birlikte. Her grup 300 ziyaretçiyle sınırlı; sarayın neredeyse boş hissedilmesinin sebebi bu.",
    ],
    facts: [
      { k: 'İlk gece', v: '29 Haziran 2024' },
      { k: 'Sezon', v: 'Cumartesileri, Haziran–Eylül' },
      { k: 'Giriş', v: 'Gece başına iki grup' },
      { k: 'Bilet', v: 'Ayrı gece bileti, Harem dahil' },
    ],
    filmTitle: "GECE TOPKAPI SARAYI'NI ZİYARET",
    filmPlay: 'İlk gecenin filmini oynat',
    filmCaption: "Topkapı Sarayı'ndaki ilk gece müze turu; Kültür ve Turizm Bakanlığı için SICPA ile çekildi. Ergin 0:25'ten itibaren görünüyor.",
    pressNote: "Ergin Karakoyun, 29 Haziran 2024'te düzenlenen ilk 'Gece Müzesi' programında Topkapı Sarayı'nda gazeteciler ve ziyaretçiler için rehberlik yaptı.",
    natgeoTitle: "Ergin National Geographic'te, 1996",
    natgeoPlay: 'National Geographic videosunu oynat',
    natgeoCaption: "1996'da National Geographic Kanalı'nda yayınlandı — Ergin, Topkapı Sarayı'nda rehberlik yaparken.",
    sources: 'Kaynaklar: Millî Saraylar Başkanlığı duyuruları, millisaraylar.gov.tr — bilgiler son olarak 24 Kasım 2026 tarihinde doğrulandı.',
    meta: 'Topkapı Sarayı Gece Turu, ilk gecenin (29 Haziran 2024) rehberiyle — karanlıkta Harem ve Hazine, Haziran–Eylül cumartesileri. İlk geceden beri yapılan orijinal gece turu.',
  },
  ru: {
   "facts": [
    {
     "k": "Первая ночь",
     "v": "29 июня 2024 года"
    },
    {
     "k": "Сезон",
     "v": "По субботам, июнь–сентябрь"
    },
    {
     "k": "Вход",
     "v": "Две группы за ночь"
    },
    {
     "k": "Билет",
     "v": "Отдельный ночной билет, Гарем включён"
    }
   ],
   "filmCaption": "Первый ночной музейный тур во дворце Топкапы, снятый для Министерства культуры и туризма совместно с SICPA. Эргин появляется с 0:25.",
   "filmPlay": "Смотреть фильм о первой ночи",
   "filmTitle": "ПОСЕЩЕНИЕ ДВОРЦА ТОПКАПЫ НОЧЬЮ",
   "kicker": "Впервые за столетие",
   "meta": "Ночная экскурсия во дворец Топкапы с гидом самой первой ночи, 29 июня 2024 года, — Гарем и Сокровищница после наступления темноты, по субботам с июня по сентябрь. Оригинальный ночной тур — с самой первой ночи.",
   "natgeoCaption": "Трансляция на канале National Geographic в 1996 году — Эргин проводит экскурсию во дворце Топкапы.",
   "natgeoPlay": "Смотреть видео National Geographic",
   "natgeoTitle": "Эргин на National Geographic, 1996",
   "paras": [
    "Дворец Топкапы стал музеем в 1924 году — и сто лет его ворота закрывались до наступления темноты. Всё изменилось в субботу, 29 июня 2024 года, когда Управление национальных дворцов впервые открыло дворец ночью: две группы, входящие в 21:00 и 22:00, гуляли по дворам и Гарему при свете огней до 23:00.",
    "Эргин Каракоюн работал гидом в ту первую ночь — фильм Министерства культуры и туризма о том вечере, снятый совместно с SICPA, показывает, как он ведёт свою группу по дворцу; посмотрите его ниже. С тех пор он проводит этот ночной тур каждый сезон: в 2025 году — с 21 июня, а в 2026 году — по субботам с 13 июня по 19 сентября, с 20:30 до 22:30; 31 870 посетителей за 15 ночей.",
    "Для ночного посещения действует собственный билет, продающийся отдельно от дневного, а Гарем входит в ночной маршрут — вместе с Диваном, Священными реликвиями, Сокровищницей и террасами четвёртого двора. Каждая группа ограничена 300 посетителями, поэтому дворец кажется почти пустым."
   ],
   "pressNote": "Эргин Каракоюн был гидом для журналистов и гостей первой программы «Ночной музей» во дворце Топкапы, состоявшейся 29 июня 2024 года.",
   "sources": "Источники: объявления Управления национальных дворцов (Milli Saraylar), millisaraylar.gov.tr — информация последний раз проверена 24 ноября 2026 года.",
   "title": "Первая ночь: 29 июня 2024 года"
  },
};
