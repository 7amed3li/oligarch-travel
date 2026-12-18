// Tour content + UI strings (EN/DE/ZH) — extracted from the verified dossier data.
// Prices do NOT live here: they live in data/prices.json and are editable in /admin.
export type Locale = 'en' | 'de' | 'zh' | 'tr' | 'ru' | 'fr';
export const LOCALES: Locale[] = ['en', 'de', 'zh', 'tr', 'ru', 'fr'];
export const VIDEO_URL = '/img/hero-video.webm';
export interface TourContent { name: string; tagline: string; intro: string; duration: string; group: string; desc: string; included: string[]; not_included: string[]; note: string; }
export interface TourDef { img: string; meeting?: Record<Locale, string>; content: Record<Locale, TourContent>; }
export const TOUR_ORDER: string[] = ["full-day-istanbul", "half-day-istanbul", "hagia-sophia", "topkapi-palace", "basilica-cistern", "sultanahmet-hippodrome", "bazaars-tour", "food-tour", "bosphorus-yacht", "topkapi-night", "traditional-handicrafts"];
// Seasonal tours: shown in the menu and on their own page, but NOT bookable
// and shown without a price (badge + note instead). Never offered in the
// hero SearchBar options or as a second tour in AddToBooking.
export const SEASONAL_TOURS: string[] = ['topkapi-night'];
// Request-only tours: shown in the menu and on their own page, with no
// published price (a "price on request" badge + note instead), and never
// offered in the hero SearchBar options or as a second tour in
// AddToBooking. The price is set by Ergin per request.
// EMPTY since 2026-12-05: the food tour left this list when Ergin made
// it a real product (a 3-hour block of his hours plus the optional
// €49 pp tasting package). The mechanism stays for future tours.
export const REQUEST_ONLY_TOURS: string[] = [];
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
    "desc": "Hagia Sophia with a private licensed guide for your party only: the great dome, the Upper Gallery mosaics and the Deësis, explained by a Byzantine and Ottoman specialist with 32 years in Sultanahmet. Choose the skip-the-line entrance ticket in the builder, or bring your own. After the tour you are free to stay inside until closing time.",
    "included": [
     "Private licensed guide for your party only",
     "Flexible start time, arranged with your guide",
     "Stay inside after the tour until closing time"
    ],
    "not_included": [
     "Entrance ticket: choose it in the builder, or buy your own",
     "Hotel pickup and drop-off",
     "Gratuities"
    ],
    "note": "This route is arranged inside your chosen 3-hour or 6-hour private tour. Children aged 0–6 enter free; please bring a valid passport for them."
   },
   "de": {
    "name": "Hagia-Sophia-Tour",
    "tagline": "Eine Stunde in der großen Kirchenmoschee, mit dem Guide, der sie kennt wie kein zweiter.",
    "intro": "Erbaut 537 als größte Kathedrale der Welt, war die Hagia Sophia fast tausend Jahre lang das geistige Zentrum von Byzanz, bevor sie osmanische Kaisermoschee wurde. Ihre gewaltige Kuppel und ihre goldenen Mosaiken beeindrucken bis heute jeden, der hineinkommt.",
    "duration": "1 Stunde",
    "group": "Private Gruppe, bis 8 Gäste",
    "desc": "Die Hagia Sophia nur für Ihre Gruppe, mit privatem, lizenziertem Guide: die große Kuppel, die Mosaiken der Oberen Galerie und die Deësis, erklärt von einem Spezialisten für Byzanz und die Osmanen mit 32 Jahren Erfahrung in Sultanahmet. Das Ticket ohne Anstehen wählen Sie im Baukasten, oder Sie bringen Ihr eigenes mit. Nach der Tour bleiben Sie einfach drinnen, bis geschlossen wird.",
    "included": [
     "Privater lizenzierter Guide nur für Ihre Gruppe",
     "Startzeit nach Absprache mit Ihrem Guide",
     "Danach bis zur Schließung drinnen bleiben"
    ],
    "not_included": [
     "Eintrittsticket: im Baukasten wählen oder selbst kaufen",
     "Hotelabholung und Rücktransfer",
     "Trinkgelder"
    ],
    "note": "Diese Route stellen wir in Ihrer gewählten privaten Tour über 3 oder 6 Stunden zusammen. Kinder von 0–6 Jahren kommen kostenlos hinein, bitte bringen Sie für sie einen gültigen Reisepass mit."
   },
   "zh": {
    "name": "圣索菲亚大教堂之旅",
    "tagline": "一小时参观这座大教堂兼清真寺，由熟悉它的导游讲解。",
    "intro": "圣索菲亚大教堂建于 537 年，曾是世界上最大的教堂，近千年间一直是拜占庭的精神中心，后来成为奥斯曼帝国清真寺。巨大的穹顶和金色镶嵌画保存至今，依然十分壮观。",
    "duration": "1 小时",
    "group": "私人团，最多 8 人",
    "desc": "私人持证导游只带您的团，讲解圣索菲亚大教堂的穹顶、上层画廊的镶嵌画和《代伊西斯》。导游在苏丹艾哈迈德区带团 32 年，专长是拜占庭和奥斯曼文化。免排队门票可在行程定制中选择，也可以自带。导览结束后，您可以留在馆内，直到闭馆。",
    "included": [
     "私人持证导游，只带您的团",
     "开始时间灵活，与导游协商",
     "导览结束后可停留至闭馆"
    ],
    "not_included": [
     "门票：可在行程定制中选择，或自行购买",
     "酒店接送",
     "小费"
    ],
    "note": "这条路线会安排进您选择的 3 小时或 6 小时私人行程。0–6 岁儿童免费入场：请携带其有效护照。"
   },
   "tr": {
    "name": "Ayasofya Turu",
    "tagline": "Lisanslı rehberinizle Üst Galeri'de bir saat: tüm hikâyesiyle.",
    "intro": "537 yılında dünyanın en büyük katedrali olarak inşa edilen Ayasofya, yaklaşık bin yıl Bizans'ın ruhani kalbi oldu, sonra Osmanlı'nın en önemli camisine dönüştü. Devasa kubbesi ve altın mozaikleri bugün de ilk günkü gibi duruyor.",
    "duration": "1 saat",
    "group": "Özel grup, en fazla 8 kişi",
    "desc": "Rehberiniz sizi bilet gişesinin yanındaki buluşma noktasında karşılar ve Üst Galeri'ye götürür: İmparator Locası, VI. Leon mozaiği, Viking grafitisi ve kubbenin 55 metreden süzülen ışığı. Turdan sonra kapanış saatine kadar içeride kalabilirsiniz.",
    "included": [
     "Lisanslı uzman rehber",
     "Özel grup: en fazla 8 kişi",
     "Tur sonrası kapanışa kadar içeride kalma"
    ],
    "not_included": [
     "Giriş bileti (isterseniz rota oluşturucuda seçin)",
     "Otelden alma ve bırakma",
     "Bahşişler"
    ],
    "note": "Bu rotayı 3 veya 6 saatlik özel turunuzun içinde düzenleriz; biletlerinizi isterseniz ekleyin, hızlı giriş bileti kişi başı normal fiyat + €2,50'dir."
   },
   "ru": {
    "desc": "Айя-Софию вам покажет частный лицензированный гид, и только вашей группе. Вы увидите огромный купол, мозаики верхней галереи и «Деисус», а рассказывать будет специалист по Византии и Османской империи, который работает в Султанахмете уже 32 года. Билет без очереди можно выбрать в конструкторе маршрута, а можно прийти со своим. После экскурсии оставайтесь внутри хоть до закрытия.",
    "duration": "1 час",
    "group": "Частная группа, до 8 гостей",
    "included": [
     "Частный лицензированный гид только для вашей группы",
     "Время начала можно сдвинуть, договоритесь с гидом",
     "После экскурсии можно остаться внутри до закрытия"
    ],
    "intro": "Айя-Софию построили в 537 году, и тогда это был крупнейший собор мира. Почти тысячу лет она оставалась духовным центром Византии, а потом стала главной мечетью Османской империи. Огромный купол и золотые мозаики впечатляют до сих пор.",
    "name": "Экскурсия по Айя-Софии",
    "not_included": [
     "Входной билет: можно выбрать в конструкторе маршрута или купить самостоятельно",
     "Трансфер из отеля и обратно",
     "Чаевые"
    ],
    "note": "Этот маршрут мы организуем внутри выбранного вами частного тура на 3 или 6 часов. Дети до 6 лет проходят бесплатно, для них возьмите действующий загранпаспорт.",
    "tagline": "Час внутри Айя-Софии с гидом, который знает её лучше всех."
   },
   "fr": {
    "desc": "Sainte-Sophie avec un guide agréé privé, pour votre groupe uniquement : la grande coupole, les mosaïques de la galerie supérieure et la Déisis, expliquées par un spécialiste de Byzance et des Ottomans qui travaille à Sultanahmet depuis 32 ans. Choisissez le billet d'entrée coupe-file dans le constructeur, ou apportez le vôtre. Après la visite, vous pouvez rester à l'intérieur jusqu'à la fermeture.",
    "duration": "1 heure",
    "group": "Groupe privé, jusqu'à 8 personnes",
    "included": [
     "Guide agréé privé, pour votre groupe uniquement",
     "Heure de début flexible, à convenir avec votre guide",
     "Restez à l'intérieur après la visite jusqu'à la fermeture"
    ],
    "intro": "Construite en 537 comme la plus grande cathédrale du monde, Sainte-Sophie a été le cœur spirituel de Byzance pendant près de mille ans avant de devenir une mosquée impériale ottomane. Son immense coupole et ses mosaïques dorées laissent encore les visiteurs sans voix.",
    "name": "Visite privée de Sainte-Sophie",
    "not_included": [
     "Billet d'entrée : choisissez-le dans le constructeur ou achetez le vôtre",
     "Prise en charge et retour à l'hôtel",
     "Pourboires"
    ],
    "note": "Ce parcours est organisé dans la visite privée de 3 ou 6 heures que vous choisissez. Les enfants de 0 à 6 ans entrent gratuitement ; pensez à apporter un passeport en cours de validité pour eux.",
    "tagline": "Une heure à l'intérieur de la grande église-mosquée, avec le guide qui la connaît le mieux."
   }
  }
 },
 "topkapi-palace": {
  "img": "tour-topkapi-private.webp",
  "content": {
   "en": {
    "name": "Topkapi Palace Tour",
    "tagline": "The palace and the Harem with your own private guide.",
    "intro": "For nearly 400 years Topkapi Palace was the home of the Ottoman sultans and the seat of their government. Behind its gates lie the Imperial Treasury, the sacred relics, and the Harem, a small city of courtyards, kiosks and secrets above the Bosphorus.",
    "duration": "2 hours",
    "group": "Private group, up to 8 guests",
    "desc": "A private tour of Topkapi Palace and its Harem with a licensed guide. Walk the courtyards, the treasury and the Harem quarters where the Ottoman sultans lived and ruled for nearly 400 years. Choose the skip-the-line entrance ticket in the builder, or bring your own.",
    "included": [
     "Private licensed live guide",
     "Harem section included in the tour route"
    ],
    "not_included": [
     "Entrance ticket: choose it in the builder, or buy your own",
     "Hotel pickup and drop-off",
     "Gratuities"
    ],
    "note": "This route is arranged inside your chosen 3-hour or 6-hour private tour."
   },
   "de": {
    "name": "Topkapi-Palast-Tour",
    "tagline": "Palast und Harem mit Ihrem privaten Guide.",
    "intro": "Fast 400 Jahre lang lebten und regierten die osmanischen Sultane im Topkapi-Palast. Hinter seinen Toren liegen die Schatzkammer, die Heiligen Reliquien und der Harem, eine kleine Stadt aus Höfen und Kiosken hoch über dem Bosporus.",
    "duration": "2 Stunden",
    "group": "Private Gruppe, bis 8 Gäste",
    "desc": "Private Führung durch den Palast und den Harem, mit lizenziertem Guide. Sie gehen durch die Höfe, die Schatzkammer und die Haremsgemächer, in denen die Sultane fast 400 Jahre lang lebten und regierten. Das Ticket ohne Anstehen wählen Sie im Baukasten, oder Sie bringen Ihr eigenes mit.",
    "included": [
     "Privater, lizenzierter Guide, der Sie persönlich führt",
     "Der Harem gehört zur Route"
    ],
    "not_included": [
     "Eintrittsticket: im Baukasten wählen oder selbst kaufen",
     "Hotelabholung und Rücktransfer",
     "Trinkgelder"
    ],
    "note": "Diese Route stellen wir in Ihrer gewählten privaten Tour über 3 oder 6 Stunden zusammen."
   },
   "zh": {
    "name": "托普卡帕宫之旅",
    "tagline": "与您的私人导游参观皇宫与后宫。",
    "intro": "近 400 年，托普卡帕宫是奥斯曼苏丹的住处，也是帝国政府所在地。宫里有帝国宝库、圣物馆和后宫，庭院一重接一重，俯瞰博斯普鲁斯海峡。",
    "duration": "2 小时",
    "group": "私人团，最多 8 人",
    "desc": "持证导游带您做托普卡帕宫和后宫的私人参观。庭院、珍宝馆和后宫都走一遍，这里是奥斯曼苏丹近 400 年生活和统治的地方。免排队门票可在行程定制中选择，也可以自带。",
    "included": [
     "私人持证导游（真人带队）",
     "行程包含后宫区域"
    ],
    "not_included": [
     "门票：可在行程定制中选择，或自行购买",
     "酒店接送",
     "小费"
    ],
    "note": "这条路线会安排进您选择的 3 小时或 6 小时私人行程。"
   },
   "tr": {
    "name": "Topkapı Sarayı Turu",
    "tagline": "İki saat boyunca saray avluları, Harem ve hazine daireleri.",
    "intro": "Topkapı Sarayı, yaklaşık 400 yıl boyunca Osmanlı sultanlarının evi ve devletin yönetim merkeziydi. Kapıların ardında Hazine, kutsal emanetler ve Harem vardır.",
    "duration": "2 saat",
    "group": "Özel grup, en fazla 8 kişi",
    "desc": "Rehberinizle sarayın dört avlusunu gezin: Bab-ı Hümayun, mutfaklar ve porselenler, Silahlar Bölümü, Hazine ve Harem (ana bilet dahilse). Kalabalığı atlatmak için en sakin giriş saatini seçiyoruz.",
    "included": [
     "Lisanslı uzman rehber",
     "Özel grup: en fazla 8 kişi",
     "Sizin temponuza göre esnek rota"
    ],
    "not_included": [
     "Giriş bileti (isterseniz rota oluşturucuda seçin)",
     "Otelden alma ve bırakma",
     "Bahşişler"
    ],
    "note": "Bu rotayı 3 veya 6 saatlik özel turunuzun içinde düzenleriz; biletlerinizi isterseniz ekleyin, hızlı giriş bileti kişi başı normal fiyat + €2,50'dir."
   },
   "ru": {
    "desc": "Частная экскурсия по Топкапы и Гарему с лицензированным гидом. Вы пройдёте по дворам, заглянете в Сокровищницу и в покои Гарема, где османские султаны жили и правили страной почти 400 лет. Билет без очереди можно выбрать в конструкторе маршрута, а можно прийти со своим.",
    "duration": "2 часа",
    "group": "Частная группа, до 8 гостей",
    "included": [
     "Частный лицензированный гид",
     "Гарем входит в маршрут экскурсии"
    ],
    "intro": "Почти 400 лет Топкапы был домом османских султанов и центром управления империей. За его стенами скрываются Императорская сокровищница, священные реликвии и Гарем: целый городок из дворов и павильонов над Босфором.",
    "name": "Экскурсия по дворцу Топкапы",
    "not_included": [
     "Входной билет: можно выбрать в конструкторе маршрута или купить самостоятельно",
     "Трансфер из отеля и обратно",
     "Чаевые"
    ],
    "note": "Этот маршрут мы организуем внутри выбранного вами частного тура на 3 или 6 часов.",
    "tagline": "Дворец и Гарем с вашим частным гидом."
   },
   "fr": {
    "desc": "Une visite privée du palais de Topkapi et de son Harem avec un guide agréé. Parcourez les cours, le trésor et les appartements du Harem, là où les sultans ottomans ont vécu et régné pendant près de 400 ans. Choisissez le billet d'entrée coupe-file dans le constructeur, ou apportez le vôtre.",
    "duration": "2 heures",
    "group": "Groupe privé, jusqu'à 8 personnes",
    "included": [
     "Guide agréé privé, en personne",
     "La section du Harem est incluse dans le parcours de la visite"
    ],
    "intro": "Pendant près de 400 ans, le palais de Topkapi a été la demeure des sultans ottomans et le siège de leur gouvernement. Derrière ses portes se trouvent le Trésor impérial, les reliques sacrées et le Harem, une petite ville de cours, de kiosques et de secrets au-dessus du Bosphore.",
    "name": "Visite privée du palais de Topkapi",
    "not_included": [
     "Billet d'entrée : choisissez-le dans le constructeur ou achetez le vôtre",
     "Prise en charge et retour à l'hôtel",
     "Pourboires"
    ],
    "note": "Ce parcours est organisé dans la visite privée de 3 ou 6 heures que vous choisissez.",
    "tagline": "Le palais et le Harem avec votre propre guide privé."
   }
  }
 },
 "basilica-cistern": {
  "img": "tour-cistern.webp",
  "content": {
   "en": {
    "name": "Basilica Cistern Tour",
    "tagline": "The underground palace of columns, Medusa heads and still water.",
    "intro": "Hidden beneath the streets of Sultanahmet, this vast underground water palace was built by Emperor Justinian in the 6th century. Walk between 336 marble columns rising from the water, and find the two mysterious Medusa heads.",
    "duration": "45 minutes",
    "group": "Private group, up to 8 guests",
    "desc": "Descend into Justinian's great underground cistern: 336 marble columns rising from the water, the famous Medusa heads, and one of the most atmospheric places in Istanbul. In 45 minutes your guide explains how the Byzantines built it, and the legends that came with it. Choose the skip-the-line entrance ticket in the builder, or bring your own.",
    "included": [
     "Private licensed live guide"
    ],
    "not_included": [
     "Entrance ticket: choose it in the builder, or buy your own",
     "Hotel pickup and drop-off",
     "Gratuities"
    ],
    "note": "This route is arranged inside your chosen 3-hour or 6-hour private tour."
   },
   "de": {
    "name": "Basilika-Zisterne-Tour (Yerebatan)",
    "tagline": "Der unterirdische Palast aus Säulen, Medusenhäuptern und stillem Wasser.",
    "intro": "Unter den Straßen von Sultanahmet liegt diese riesige unterirdische Zisterne, im 6. Jahrhundert unter Kaiser Justinian erbaut. Sie gehen zwischen 336 Marmorsäulen hindurch, die aus dem Wasser ragen, bis zu den zwei Medusenhäuptern am hinteren Ende.",
    "duration": "45 Minuten",
    "group": "Private Gruppe, bis 8 Gäste",
    "desc": "Hinab in Justinians große Zisterne: 336 Marmorsäulen im Wasser, die berühmten Medusenhäupter, dazu einer der stimmungsvollsten Orte der Stadt. In 45 Minuten erklärt Ihr privater Guide, wie die Byzantiner das gebaut haben, und erzählt die Legenden dazu. Das Ticket ohne Anstehen wählen Sie im Baukasten, oder Sie bringen Ihr eigenes mit.",
    "included": [
     "Privater, lizenzierter Guide, der Sie persönlich führt"
    ],
    "not_included": [
     "Eintrittsticket: im Baukasten wählen oder selbst kaufen",
     "Hotelabholung und Rücktransfer",
     "Trinkgelder"
    ],
    "note": "Diese Route stellen wir in Ihrer gewählten privaten Tour über 3 oder 6 Stunden zusammen."
   },
   "zh": {
    "name": "地下水宫之旅",
    "tagline": "像地下宫殿一样的水宫：石柱、静水和两尊美杜莎头像。",
    "intro": "这座巨大的地下蓄水池隐藏在苏丹艾哈迈德的街道之下，由查士丁尼皇帝于 6 世纪建造。在 336 根从水中升起的大理石柱之间漫步，寻找两颗神秘的美杜莎头像。",
    "duration": "45 分钟",
    "group": "私人团，最多 8 人",
    "desc": "走进查士丁尼大帝的地下蓄水池，336 根大理石柱从水中升起，著名的美杜莎头像，这里的气氛很特别。私人导游用 45 分钟给您讲拜占庭的工程和传说。免排队门票可在行程定制中选择，或自备门票。",
    "included": [
     "私人持证导游（真人带队）"
    ],
    "not_included": [
     "门票：可在行程定制中选择，或自行购买",
     "酒店接送",
     "小费"
    ],
    "note": "这条路线会安排进您选择的 3 小时或 6 小时私人行程。"
   },
   "tr": {
    "name": "Yerebatan Sarnıcı Turu",
    "tagline": "Medusa başlarının ve yeraltı sarayının 45 dakikalık hikâyesi.",
    "intro": "Sultanahmet'in sokaklarının altında saklı bu dev yeraltı sarnıcı, 6. yüzyılda İmparator Justinianus tarafından yaptırıldı. Suyun içinden 336 mermer sütun yükselir; iki Medusa başı da sizi en dipte bekler.",
    "duration": "45 dakika",
    "group": "Özel grup, en fazla 8 kişi",
    "desc": "Bizans'ın en büyük sarnıcına inin: 336 sütun, iki Medusa başı ve suda yüzen balıkların sessizliği. Rehberiniz sarnıcın neden ve nasıl yapıldığını ve hangi filmlerde göründüğünü anlatır.",
    "included": [
     "Lisanslı uzman rehber",
     "Özel grup: en fazla 8 kişi"
    ],
    "not_included": [
     "Giriş bileti (isterseniz rota oluşturucuda seçin)",
     "Otelden alma ve bırakma"
    ],
    "note": "Bu rotayı 3 veya 6 saatlik özel turunuzun içinde düzenleriz; biletlerinizi isterseniz ekleyin, hızlı giriş bileti kişi başı normal fiyat + €2,50'dir."
   },
   "ru": {
    "desc": "Вы спуститесь в огромное подземное водохранилище времён Юстиниана: 336 мраморных колонн поднимаются прямо из воды, рядом знаменитые головы Медузы. Это одно из самых необычных мест Стамбула, а частный гид за 45 минут расскажет, как строили цистерну и какие легенды с ней связаны. Билет без очереди можно выбрать в конструкторе маршрута, а можно прийти со своим.",
    "duration": "45 минут",
    "group": "Частная группа, до 8 гостей",
    "included": [
     "Частный лицензированный гид"
    ],
    "intro": "Под улицами Султанахмета прячется огромный подземный дворец воды, который император Юстиниан построил в VI веке. Пройдите между 336 мраморными колоннами и найдите две загадочные головы Медузы.",
    "name": "Экскурсия по Цистерне Базилике",
    "not_included": [
     "Входной билет: можно выбрать в конструкторе маршрута или купить самостоятельно",
     "Трансфер из отеля и обратно",
     "Чаевые"
    ],
    "note": "Этот маршрут мы организуем внутри выбранного вами частного тура на 3 или 6 часов.",
    "tagline": "Подземный дворец: колонны, головы Медузы и тихая вода."
   },
   "fr": {
    "desc": "Descendez dans la grande citerne souterraine de Justinien : 336 colonnes de marbre surgissant de l'eau, les célèbres têtes de Méduse, et l'un des lieux les plus chargés d'atmosphère d'Istanbul. En 45 minutes, votre guide vous explique comment les Byzantins l'ont construite, et les légendes qui l'accompagnent. Choisissez le billet d'entrée coupe-file dans le constructeur, ou apportez le vôtre.",
    "duration": "45 minutes",
    "group": "Groupe privé, jusqu'à 8 personnes",
    "included": [
     "Guide agréé privé, en personne"
    ],
    "intro": "Cachée sous les rues de Sultanahmet, cette immense citerne souterraine a été construite par l'empereur Justinien au VIe siècle. Marchez entre 336 colonnes de marbre qui surgissent de l'eau, et trouvez les deux mystérieuses têtes de Méduse.",
    "name": "Visite privée de la Citerne Basilique",
    "not_included": [
     "Billet d'entrée : choisissez-le dans le constructeur ou achetez le vôtre",
     "Prise en charge et retour à l'hôtel",
     "Pourboires"
    ],
    "note": "Ce parcours est organisé dans la visite privée de 3 ou 6 heures que vous choisissez.",
    "tagline": "Le palais souterrain fait de colonnes, de têtes de Méduse et d'eau immobile."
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
   "ru": "Перед отелем Four Seasons, Султанахмет",
   "fr": "Devant l'hôtel Four Seasons, Sultanahmet"
  },
  "content": {
   "en": {
    "name": "Sultanahmet & Hippodrome Tour",
    "tagline": "The Blue Mosque and the ancient Hippodrome, where the city began.",
    "intro": "The Hippodrome was the beating heart of Byzantine Constantinople, where emperors watched chariot races with 100,000 spectators. Today the Egyptian Obelisk, the Serpent Column and the German Fountain still stand in the square beside the Blue Mosque.",
    "duration": "About 45 minutes",
    "group": "Private group, up to 8 guests",
    "desc": "A short, rich walk through old Constantinople: the Sultanahmet (Blue) Mosque with its six minarets and İznik tiles, and the Hippodrome, the Egyptian Obelisk, the Serpent Column and the German Fountain, with the stories of the empire that built them. There is no entrance ticket for this tour; the mosque entry is free. We meet in front of the Four Seasons Hotel in Sultanahmet.",
    "included": [
     "Private licensed live guide",
     "Blue Mosque entry: free"
    ],
    "not_included": [
     "Hotel pickup and drop-off",
     "Gratuities"
    ],
    "note": "Modest dress is required for the mosque. Meeting point: in front of the Four Seasons Hotel, Sultanahmet."
   },
   "de": {
    "name": "Sultanahmet & Hippodrom-Tour",
    "tagline": "Blaue Moschee und antikes Hippodrom, dort, wo die Stadt begann.",
    "intro": "Im Hippodrom schauten die Kaiser vor 100.000 Zuschauern den Wagenrennen zu, es war das Herz des byzantinischen Konstantinopel. Heute stehen der Ägyptische Obelisk, die Schlangensäule und der Deutsche Brunnen noch immer auf dem Platz, gleich neben der Blauen Moschee.",
    "duration": "Etwa 45 Minuten",
    "group": "Private Gruppe, bis 8 Gäste",
    "desc": "Ein kurzer Spaziergang, der es in sich hat, mitten durch das alte Konstantinopel: die Blaue Moschee mit ihren sechs Minaretten und İznik-Fliesen, dazu das Hippodrom mit Ägyptischem Obelisken, Schlangensäule und Deutschem Brunnen, samt den Geschichten des Reiches, das all das gebaut hat. Ein Eintrittsticket brauchen Sie hier nicht, der Eintritt in die Moschee ist frei. Treffpunkt: vor dem Four Seasons Hotel in Sultanahmet.",
    "included": [
     "Privater, lizenzierter Guide, der Sie persönlich führt",
     "Eintritt in die Blaue Moschee: kostenlos"
    ],
    "not_included": [
     "Hotelabholung und Rücktransfer",
     "Trinkgelder"
    ],
    "note": "Bitte kleiden Sie sich für die Moschee angemessen. Treffpunkt: vor dem Four Seasons Hotel, Sultanahmet."
   },
   "zh": {
    "name": "苏丹艾哈迈德与竞技场之旅",
    "tagline": "蓝色清真寺与古竞技场：这座城市开始的地方。",
    "intro": "竞技场曾是拜占庭君士坦丁堡的心脏，皇帝们曾在此与十万名观众一起观看战车比赛。如今，埃及方尖碑、蛇柱和德国喷泉仍矗立在蓝色清真寺旁的广场上。",
    "duration": "约 45 分钟",
    "group": "私人团，最多 8 人",
    "desc": "一次短暂而丰富的漫步，穿越古君士坦丁堡的心脏：拥有六座宣礼塔与伊兹尼克瓷砖的苏丹艾哈迈德清真寺（蓝色清真寺），以及竞技场，埃及方尖碑、蛇柱与德国喷泉，并聆听建造它们的帝国的故事。本行程无需门票；清真寺免费入场。我们在苏丹艾哈迈德区四季酒店门前集合。",
    "included": [
     "私人持证导游（真人带队）",
     "蓝色清真寺入场：免费"
    ],
    "not_included": [
     "酒店接送",
     "小费"
    ],
    "note": "进入清真寺需着装得体。集合点：苏丹艾哈迈德区四季酒店门前。"
   },
   "tr": {
    "name": "Sultanahmet ve Hipodrom Turu",
    "tagline": "Sultanahmet Camii ve antik Hipodrom: meydanın tamamı 45 dakikada.",
    "intro": "Hippodrom, Bizans Konstantinopolis'inin kalbiydi; imparatorlar burada 100.000 seyirciyle araba yarışlarını izlerdi. Bugün Mısır Dikilitaşı, Yılanlı Sütun ve Alman Çeşmesi, Sultanahmet Camii'nin yanında hâlâ ayakta.",
    "duration": "Yaklaşık 45 dakika",
    "group": "Özel grup, en fazla 8 kişi",
    "desc": "Buluşma: Sultanahmet'teki Four Seasons Oteli'nin önü. Oradan Sultanahmet Camii'ne (altı minare, 20.000'den fazla İznik çinisi) ve antik Hipodrom'a yürüyoruz: Dikilitaş, Yılanlı Sütun ve Alman Çeşmesi. Bu tur için bilet gerekmez.",
    "included": [
     "Lisanslı uzman rehber",
     "Özel grup: en fazla 8 kişi",
     "Bilet gerekmez: tüm duraklar ücretsiz"
    ],
    "not_included": [
     "Otelden alma ve bırakma",
     "Bahşişler"
    ],
    "note": "Buluşma noktası: Sultanahmet Four Seasons Oteli önü."
   },
   "ru": {
    "desc": "Короткая и насыщенная прогулка по сердцу старого Константинополя. Вы увидите Голубую мечеть с шестью минаретами и изникской плиткой, а на Ипподроме: Египетский обелиск, Змеиную колонну и Немецкий фонтан, и услышите, какая империя всё это построила. Билет для этого тура не нужен, вход в мечеть бесплатный. Встречаемся перед отелем Four Seasons в Султанахмете.",
    "duration": "Около 45 минут",
    "group": "Частная группа, до 8 гостей",
    "included": [
     "Частный лицензированный гид",
     "Вход в Голубую мечеть: бесплатно"
    ],
    "intro": "Ипподром был сердцем византийского Константинополя: здесь императоры вместе со ста тысячами зрителей смотрели гонки колесниц. Египетский обелиск, Змеиная колонна и Немецкий фонтан стоят на площади до сих пор, рядом с Голубой мечетью.",
    "name": "Экскурсия по Султанахмету и Ипподрому",
    "not_included": [
     "Трансфер из отеля и обратно",
     "Чаевые"
    ],
    "note": "Для мечети требуется скромная одежда. Место встречи: перед отелем Four Seasons, Султанахмет.",
    "tagline": "Голубая мечеть и древний Ипподром, с которых начался город."
   },
   "fr": {
    "desc": "Une courte promenade, riche en histoire, dans la vieille Constantinople : la mosquée de Sultanahmet (la Mosquée bleue) avec ses six minarets et ses faïences d'Iznik, et l'Hippodrome, l'obélisque égyptien, la colonne serpentine et la fontaine allemande, avec les récits de l'empire qui les a construits. Cette visite ne demande aucun billet d'entrée ; l'entrée de la mosquée est gratuite. Nous nous retrouvons devant l'hôtel Four Seasons, à Sultanahmet.",
    "duration": "Environ 45 minutes",
    "group": "Groupe privé, jusqu'à 8 personnes",
    "included": [
     "Guide agréé privé, en personne",
     "Entrée de la Mosquée bleue : gratuite"
    ],
    "intro": "L'Hippodrome était le cœur battant de la Constantinople byzantine, où les empereurs regardaient les courses de chars devant 100 000 spectateurs. Aujourd'hui, l'obélisque égyptien, la colonne serpentine et la fontaine allemande se dressent encore sur la place, à côté de la Mosquée bleue.",
    "name": "Visite privée de Sultanahmet et de l'Hippodrome",
    "not_included": [
     "Prise en charge et retour à l'hôtel",
     "Pourboires"
    ],
    "note": "Une tenue décente est exigée pour la mosquée. Point de rendez-vous : devant l'hôtel Four Seasons, Sultanahmet.",
    "tagline": "La Mosquée bleue et l'antique Hippodrome, là où la ville a commencé."
   }
  }
 },
 "full-day-istanbul": {
  "img": "tour-istanbul-day.webp",
  "meeting": {
   "en": "In front of the Four Seasons Hotel, Sultanahmet",
   "de": "Vor dem Four Seasons Hotel, Sultanahmet",
   "zh": "苏丹艾哈迈德区四季酒店门前",
   "tr": "Sultanahmet'teki Four Seasons Oteli önü",
   "ru": "Перед отелем Four Seasons, Султанахмет",
   "fr": "Devant l'hôtel Four Seasons, Sultanahmet"
  },
  "content": {
   "en": {
    "name": "Full-Day Istanbul City Tour",
    "tagline": "Six private hours, built around what you want to see.",
    "intro": "Choose 6 private hours for the whole story of Istanbul: from Byzantium to the Ottomans, at your pace with your private guide. Hagia Sophia, Topkapi, the Cistern and the Hippodrome, the city's greatest sights in a single route.",
    "duration": "6 hours",
    "group": "Private group, up to 8 guests",
    "desc": "Choose the 6-hour private tour for this route, with an itinerary built around you. The classic route links Hagia Sophia, the Blue Mosque, the Hippodrome, Topkapi Palace and the Grand Bazaar, or the hours go wherever your interests lead. You decide the route together with your guide when you meet and during the tour.",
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
    "note": "This route is arranged inside your chosen 3-hour or 6-hour private tour."
   },
   "de": {
    "name": "Ganztägige Istanbul-Stadttour",
    "tagline": "Sechs private Stunden, geplant um das, was Sie sehen möchten.",
    "intro": "Wählen Sie 6 private Stunden für die ganze Geschichte der Stadt, von Byzanz bis zu den Osmanen, in Ihrem Tempo und mit Ihrem privaten Guide. Hagia Sophia, Topkapi, Zisterne und Hippodrom: die großen Sehenswürdigkeiten der Altstadt auf einer Route.",
    "duration": "6 Stunden",
    "group": "Private Gruppe, bis 8 Gäste",
    "desc": "Wählen Sie für diese Route die private Tour über 6 Stunden, und die Route richtet sich nach Ihnen. Klassisch geht es über Hagia Sophia, Blaue Moschee, Hippodrom, Topkapi-Palast und Großen Basar, oder die Stunden führen Sie ganz woandershin. Was genau drankommt, besprechen Sie beim Treffen mit Ihrem Guide und unterwegs.",
    "included": [
     "Privater lizenzierter Guide für bis zu 6 Stunden",
     "Route ganz flexibel, am Tag selbst mit Ihrem Guide festgelegt"
    ],
    "not_included": [
     "Eintrittstickets",
     "Essen und Getränke",
     "Transport",
     "Persönliche Ausgaben"
    ],
    "note": "Diese Route stellen wir in Ihrer gewählten privaten Tour über 3 oder 6 Stunden zusammen."
   },
   "zh": {
    "name": "伊斯坦布尔全日城市之旅",
    "tagline": "6 小时私人行程，围绕您想看的景点安排。",
    "intro": "选择 6 小时私人行程，看伊斯坦布尔的主要故事：从拜占庭到奥斯曼，节奏由私人导游把握。圣索菲亚、托普卡帕宫、地下水宫和竞技场，主要景点一条路线走完。",
    "duration": "6 小时",
    "group": "私人团，最多 8 人",
    "desc": "这条路线请选择 6 小时私人行程，行程围绕您而定。经典路线串联圣索菲亚大教堂、蓝色清真寺、竞技场、托普卡帕宫和大巴扎，或者这些小时完全由您的兴趣决定。见面时以及行程中，您都可以与导游一起决定路线。",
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
    "note": "这条路线会安排进您选择的 3 小时或 6 小时私人行程。"
   },
   "tr": {
    "name": "Tam Gün İstanbul Turu",
    "tagline": "Altı saate kadar özel gününüz: rota aynı gün rehberinizle birlikte belirlenir.",
    "intro": "Bir günde İstanbul'un bütün hikâyesi: Bizans'tan Osmanlı'ya, tempo size kalır, rehberiniz yanınızda. Ayasofya, Topkapı, Yerebatan ve Hippodrom, şehrin en büyük eserleri tek bir rotada.",
    "duration": "En fazla 6 saat",
    "group": "Özel grup, en fazla 8 kişi",
    "desc": "Şehri kendi temponuzda gezin: rehberiniz günün rotasını sizinle birlikte çizer, Ayasofya, Topkapı, Yerebatan, Kapalıçarşı ve Boğaz kıyısı arasından seçim sizin. Biletler, yemek, içecek, ulaşım ve kişisel harcamalar dahil değildir; rehberiniz her durakta en hızlı girişi ve en doğru sırayı ayarlar.",
    "included": [
     "6 saate kadar lisanslı uzman rehber",
     "Özel grup: en fazla 8 kişi",
     "Günün akışına göre esnek rota"
    ],
    "not_included": [
     "Giriş biletleri",
     "Yemek ve içecekler",
     "Ulaşım",
     "Kişisel harcamalar"
    ],
    "note": "Bu rota, seçtiğiniz 3 veya 6 saatlik özel turun içinde düzenlenir. Biletler dahil değildir; hangi duraklarda bilet gerektiğini rehberiniz tur sırasında söyler."
   },
   "ru": {
    "desc": "Для этого маршрута выберите частный тур на 6 часов, а сам маршрут строится вокруг вас. Классический вариант соединяет Айя-Софию, Голубую мечеть, Ипподром, дворец Топкапы и Гранд-базар, но часы могут пойти и туда, куда поведут ваши интересы. Маршрут вы обсудите с гидом при встрече и сможете менять его по ходу тура.",
    "duration": "6 часов",
    "group": "Частная группа, до 8 гостей",
    "included": [
     "Частный лицензированный гид до 6 часов",
     "Полностью гибкий маршрут: вы составите его с гидом в день тура"
    ],
    "intro": "Выберите 6 частных часов для всей истории Стамбула, от Византии до Османской империи, в вашем темпе и с частным гидом. Айя-София, Топкапы, Цистерна Базилика и Ипподром: главные места города в одном маршруте.",
    "name": "Обзорная экскурсия по Стамбулу на весь день",
    "not_included": [
     "Входные билеты",
     "Еда и напитки",
     "Транспорт",
     "Личные расходы"
    ],
    "note": "Этот маршрут мы организуем внутри выбранного вами частного тура на 3 или 6 часов.",
    "tagline": "Шесть частных часов вокруг того, что хотите увидеть именно вы."
   },
   "fr": {
    "desc": "Pour ce parcours, choisissez la visite privée de 6 heures, avec un itinéraire construit autour de vous. Le parcours classique relie Sainte-Sophie, la Mosquée bleue, l'Hippodrome, le palais de Topkapi et le Grand Bazar, ou les heures vont là où vos envies vous mènent. Vous décidez du parcours avec votre guide, à votre rencontre et au fil de la visite.",
    "duration": "6 heures",
    "group": "Groupe privé, jusqu'à 8 personnes",
    "included": [
     "Guide agréé privé jusqu'à 6 heures",
     "Itinéraire entièrement flexible, décidé avec votre guide le jour même"
    ],
    "intro": "Choisissez 6 heures privées pour toute l'histoire d'Istanbul : de Byzance aux Ottomans, à votre rythme, avec votre guide privé. Sainte-Sophie, Topkapi, la Citerne et l'Hippodrome, les plus grands sites de la ville en un seul parcours.",
    "name": "Visite privée d'Istanbul : la journée complète",
    "not_included": [
     "Billets d'entrée",
     "Repas et boissons",
     "Transport",
     "Dépenses personnelles"
    ],
    "note": "Ce parcours est organisé dans la visite privée de 3 ou 6 heures que vous choisissez.",
    "tagline": "Six heures privées, construites autour de ce que vous voulez voir."
   }
  }
 },
 "half-day-istanbul": {
  "img": "tour-hs-private.webp",
  "meeting": {
   "en": "In front of the Four Seasons Hotel, Sultanahmet",
   "de": "Vor dem Four Seasons Hotel, Sultanahmet",
   "zh": "苏丹艾哈迈德区四季酒店门前",
   "tr": "Sultanahmet'teki Four Seasons Oteli önü",
   "ru": "Перед отелем Four Seasons, Султанахмет",
   "fr": "Devant l'hôtel Four Seasons, Sultanahmet"
  },
  "content": {
   "en": {
    "name": "Half-Day Istanbul City Tour",
    "tagline": "The Old City essentials in three hours.",
    "intro": "Three hours in the Old City: Hagia Sophia, the Blue Mosque and the Hippodrome with your private guide, Istanbul's essential route at an easy pace.",
    "duration": "3 hours",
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
    "note": "This route is arranged inside your chosen 3-hour or 6-hour private tour."
   },
   "de": {
    "name": "Halbtägige Istanbul-Stadttour",
    "tagline": "Die Höhepunkte der Altstadt in drei Stunden.",
    "intro": "Drei Stunden mitten in der Altstadt: Hagia Sophia, Blaue Moschee und Hippodrom mit Ihrem privaten Guide, die wichtigste Route der Stadt, ganz ohne Hetze.",
    "duration": "3 Stunden",
    "group": "Private Gruppe, bis 8 Gäste",
    "desc": "Drei Stunden mit privatem Guide in Sultanahmet. Die klassische Route verbindet Hagia Sophia, Blaue Moschee und Hippodrom, lässt sich aber anpassen an das, was Sie am meisten interessiert. Die Details besprechen Sie beim Treffen mit Ihrem Guide.",
    "included": [
     "Privater lizenzierter Guide für 3 Stunden",
     "Altstadt-Route flexibel, am Tag selbst mit Ihrem Guide festgelegt"
    ],
    "not_included": [
     "Eintrittstickets",
     "Essen und Getränke",
     "Transport",
     "Persönliche Ausgaben"
    ],
    "note": "Diese Route stellen wir in Ihrer gewählten privaten Tour über 3 oder 6 Stunden zusammen."
   },
   "zh": {
    "name": "伊斯坦布尔半日城市之旅",
    "tagline": "三小时走完老城精华。",
    "intro": "三小时，老城核心：圣索菲亚、蓝色清真寺和竞技场，由您的私人导游陪同：伊斯坦布尔最经典的路线，节奏轻松。",
    "duration": "3 小时",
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
    "note": "这条路线会安排进您选择的 3 小时或 6 小时私人行程。"
   },
   "tr": {
    "name": "Yarım Gün İstanbul Turu",
    "tagline": "Tarihi Yarımada'nın özü üç saatte.",
    "intro": "Üç saat, Tarihi Yarımada'nın kalbi: Ayasofya, Sultanahmet Camii ve Hippodrom özel rehberinizle, İstanbul'un en temel rotası, rahat bir tempoda.",
    "duration": "3 saat",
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
    "note": "Bu rota, seçtiğiniz 3 veya 6 saatlik özel turun içinde düzenlenir."
   },
   "ru": {
    "desc": "Частный гид на три часа по Султанахмету. Классический маршрут соединяет Айя-Софию, Голубую мечеть и Ипподром, но его можно подстроить под то, что вам интереснее всего. Детали обсудите с гидом при встрече.",
    "duration": "3 часа",
    "group": "Частная группа, до 8 гостей",
    "included": [
     "Частный лицензированный гид на 3 часа",
     "Гибкий маршрут по Старому городу: вы составите его с гидом в день тура"
    ],
    "intro": "Три часа в самом сердце Старого города: Айя-София, Голубая мечеть и Ипподром с частным гидом. Главный маршрут Стамбула в спокойном темпе.",
    "name": "Обзорная экскурсия по Стамбулу на полдня",
    "not_included": [
     "Входные билеты",
     "Еда и напитки",
     "Транспорт",
     "Личные расходы"
    ],
    "note": "Этот маршрут мы организуем внутри выбранного вами частного тура на 3 или 6 часов.",
    "tagline": "Главное в Старом городе за три часа."
   },
   "fr": {
    "desc": "Un guide privé pour trois heures dans le quartier de Sultanahmet. Le parcours classique relie Sainte-Sophie, la Mosquée bleue et l'Hippodrome, et il peut s'adapter à ce que vous voulez voir en priorité. Vous décidez des détails avec votre guide, à votre rencontre.",
    "duration": "3 heures",
    "group": "Groupe privé, jusqu'à 8 personnes",
    "included": [
     "Guide agréé privé pour 3 heures",
     "Parcours flexible dans la vieille ville, décidé avec votre guide le jour même"
    ],
    "intro": "Trois heures dans la vieille ville : Sainte-Sophie, la Mosquée bleue et l'Hippodrome avec votre guide privé, le parcours essentiel d'Istanbul, à un rythme tranquille.",
    "name": "Visite privée d'Istanbul : la demi-journée",
    "not_included": [
     "Billets d'entrée",
     "Repas et boissons",
     "Transport",
     "Dépenses personnelles"
    ],
    "note": "Ce parcours est organisé dans la visite privée de 3 ou 6 heures que vous choisissez.",
    "tagline": "L'essentiel de la vieille ville en trois heures."
   }
  }
 },
 "bazaars-tour": {
  "img": "tour-bazaars.webp",
  "content": {
   "en": {
    "name": "Grand Bazaar & Spice Bazaar",
    "tagline": "Two legendary markets, with a guide who knows how they work.",
    "intro": "The Grand Bazaar is one of the oldest covered markets on earth, 61 streets and more than 4,000 shops, trading since 1461. A few minutes away, the Spice Bazaar fills the air with saffron, Turkish delight and freshly ground coffee.",
    "duration": "2.5–4 hours, depending on your pace",
    "group": "Private group, up to 8 guests",
    "desc": "A guided walk through the Grand Bazaar, one of the world's oldest covered markets, and the Spice Bazaar, with your guide explaining how to read quality, how bargaining works, and which workshops still produce by hand.",
    "included": [
     "Private licensed live guide"
    ],
    "not_included": [
     "Personal shopping",
     "Food and drinks",
     "Hotel pickup and drop-off"
    ],
    "note": "This route is arranged inside your chosen 3-hour or 6-hour private tour. Duration depends on your pace and shopping."
   },
   "de": {
    "name": "Großer Basar & Gewürzbasar",
    "tagline": "Zwei Märkte mit Geschichte, mit einem Guide, der sich dort auskennt.",
    "intro": "Der Große Basar, einer der ältesten überdachten Märkte der Welt: 61 Gassen, über 4.000 Geschäfte, gehandelt wird hier seit 1461. Wenige Minuten weiter duftet der Gewürzbasar nach Safran, Lokum und frisch gemahlenem Kaffee.",
    "duration": "2,5–4 Stunden, je nach Ihrem Tempo",
    "group": "Private Gruppe, bis 8 Gäste",
    "desc": "Geführter Gang durch den Großen Basar und den Gewürzbasar. Ihr Guide zeigt Ihnen, woran Sie Qualität erkennen, wie das Handeln hier funktioniert und in welchen Werkstätten noch von Hand gearbeitet wird.",
    "included": [
     "Privater, lizenzierter Guide, der Sie persönlich führt"
    ],
    "not_included": [
     "Persönliche Einkäufe",
     "Essen und Getränke",
     "Hotelabholung und Rücktransfer"
    ],
    "note": "Diese Route stellen wir in Ihrer gewählten privaten Tour über 3 oder 6 Stunden zusammen. Wie lange es dauert, hängt von Ihrem Tempo und Ihren Einkäufen ab."
   },
   "zh": {
    "name": "大巴扎与香料市场",
    "tagline": "两个有名的老市场，跟着熟悉这里的导游慢慢逛。",
    "intro": "大巴扎是世界上最古老的有顶市场之一，有 61 条街道、4000 多家店铺，从 1461 年营业到现在。几分钟外的香料巴扎则弥漫着藏红花、土耳其软糖和现磨咖啡的香气。",
    "duration": "2.5–4 小时，取决于您的节奏",
    "group": "私人团，最多 8 人",
    "desc": "导游带您逛大巴扎和香料市场。大巴扎是世界上最古老的有顶市场之一。路上会讲怎么辨别品质、怎么砍价，还有哪些作坊还在手工制作。",
    "included": [
     "私人持证导游（真人带队）"
    ],
    "not_included": [
     "个人购物",
     "餐饮",
     "酒店接送"
    ],
    "note": "这条路线会安排进您选择的 3 小时或 6 小时私人行程。时长取决于您的节奏与购物时间。"
   },
   "tr": {
    "name": "Kapalıçarşı ve Mısır Çarşısı Turu",
    "tagline": "İki tarihi çarşı, tek tur: 2,5 ila 4 saat arasında pazarlık ve keşif.",
    "intro": "Kapalıçarşı, 1461'den beri ticaretin sürdüğü, dünyanın en eski kapalı çarşılarından biri: 61 sokak, 4.000'den fazla dükkân. Birkaç dakika ötede Mısır Çarşısı; safran, lokum ve taze kahve kokularıyla dolu.",
    "duration": "2,5–4 saat",
    "group": "Özel grup, en fazla 8 kişi",
    "desc": "Dünyanın en eski kapalı çarşısından başlayın: kuyumcular, halıcılar, antikacılar ve 4.000 dükkân. Sonra Mısır Çarşısı'na inin, baharatlar, lokumlar ve 17. yüzyıldan kalan kokular. Rehberiniz sizi gerçek ustaların dükkânlarına götürür, pazarlıkta yanınızda olur.",
    "included": [
     "Lisanslı uzman rehber",
     "Özel grup: en fazla 8 kişi",
     "Güvenilir usta dükkânlarına yönlendirme"
    ],
    "not_included": [
     "Alışveriş harcamalarınız",
     "Otelden alma ve bırakma"
    ],
    "note": "Süre, grubun temposuna göre 2,5–4 saat arasında değişir."
   },
   "ru": {
    "desc": "Прогулка с гидом по Гранд-базару, одному из старейших крытых рынков мира, и по Египетскому базару. Гид объяснит, как оценивать качество, как принято торговаться и какие мастерские до сих пор работают вручную.",
    "duration": "2,5–4 часа, в зависимости от вашего темпа",
    "group": "Частная группа, до 8 гостей",
    "included": [
     "Частный лицензированный гид"
    ],
    "intro": "Гранд-базар: 61 улица и больше 4 000 магазинов, торговля здесь идёт с 1461 года. В нескольких минутах ходьбы Египетский базар, где пахнет шафраном, лукумом и свежемолотым кофе.",
    "name": "Экскурсия по Гранд-базару и Египетскому базару",
    "not_included": [
     "Личные покупки",
     "Еда и напитки",
     "Трансфер из отеля и обратно"
    ],
    "note": "Этот маршрут мы организуем внутри выбранного вами частного тура на 3 или 6 часов. Продолжительность зависит от вашего темпа и покупок.",
    "tagline": "Два знаменитых рынка с гидом, который знает, как они устроены."
   },
   "fr": {
    "desc": "Une promenade guidée dans le Grand Bazar, l'un des plus anciens marchés couverts du monde, et dans le Marché aux épices, votre guide vous expliquant comment reconnaître la qualité, comment fonctionne le marchandage, et quels ateliers produisent encore à la main.",
    "duration": "2,5 à 4 heures, selon votre rythme",
    "group": "Groupe privé, jusqu'à 8 personnes",
    "included": [
     "Guide agréé privé, en personne"
    ],
    "intro": "Le Grand Bazar est l'un des plus anciens marchés couverts de la planète : 61 rues et plus de 4 000 boutiques, où l'on commerce depuis 1461. À quelques minutes, le Marché aux épices emplit l'air de safran, de loukoums et de café fraîchement moulu.",
    "name": "Visite privée du Grand Bazar et du Marché aux épices",
    "not_included": [
     "Achats personnels",
     "Repas et boissons",
     "Prise en charge et retour à l'hôtel"
    ],
    "note": "Ce parcours est organisé dans la visite privée de 3 ou 6 heures que vous choisissez. La durée dépend de votre rythme et de vos achats.",
    "tagline": "Deux marchés légendaires, avec un guide qui sait comment ils fonctionnent."
   }
  }
 },
 "food-tour": {
  "img": "spice-bazaar-arcade.webp",
  "meeting": {
   "en": "In front of the Spice Bazaar, Eminönü",
   "de": "Vor dem Gewürzbasar, Eminönü",
   "zh": "香料巴扎门前，埃米诺努",
   "tr": "Mısır Çarşısı önü, Eminönü",
   "ru": "Перед Рынком специй, Эминёню",
   "fr": "Devant le Marché aux épices, Eminönü"
  },
  "content": {
   "en": {
    "name": "Istanbul Food Tour: Spice Bazaar and Kadıköy Market",
    "tagline": "Two markets, two continents, and a table's worth of tastings in between.",
    "intro": "The Spice Bazaar in Eminönü has sold saffron, dried fruit and Turkish delight since the 1660s, and Istanbul still does its real food shopping across the water in Kadıköy. This tour joins the two: you taste your way through the first market, cross the Bosphorus by ferry, and finish among the market streets where the city's own cooks buy their ingredients.",
    "duration": "3 hours",
    "group": "Private group, up to 8 guests",
    "desc": "We start at the Spice Bazaar, among the spice pyramids, dried fruits, nuts and lokum, and your guide explains what goes into a Turkish kitchen and how to judge quality before you buy. Then the ferry from Eminönü carries us to Kadıköy on the Asian side: fishmongers, pickle shops, delicatessens, bakeries and sweet shops, street after street of them. Along the way you taste Turkish delight, dried fruits and nuts, cheeses, cured meats, preserved fish, pickled vegetables, seasonal fruit, spices and a Turkish coffee; taken together, the tastings take the place of a meal. The tour ends in Kadıköy, and your guide will point you to the right ferry back, or onward to your next stop.",
    "included": [
     "Private licensed guide for your party only",
     "Both sides of the city in one route: the Spice Bazaar, the ferry crossing and Kadıköy Market"
    ],
    "not_included": [
     "Tastings and the ferry crossing, unless you add the tasting package",
     "Personal shopping",
     "Hotel pickup and drop-off"
    ],
    "note": "The food tour takes 3 hours of your time with me, inside the hours you booked, and my guiding is already paid in those hours, so the tour itself adds no price. The tasting package is optional at €49 per person and covers the ferry both ways and every tasting on the route. Without it, you simply buy what you like at each stop and pay there. If anyone in your group has dietary restrictions, write them in your request so I can plan the tastings around them."
   },
   "de": {
    "name": "Istanbul Food-Tour: Gewürzbasar und Kadıköy-Markt",
    "tagline": "Zwei Märkte, zwei Kontinente und dazwischen ein Tisch voller Kostproben.",
    "intro": "Der Gewürzbasar in Eminönü verkauft seit den 1660er Jahren Safran, Trockenfrüchte und Lokum, und seinen echten Lebensmitteleinkauf erledigt Istanbul bis heute drüben in Kadıköy. Diese Tour verbindet beides: Sie kosten sich durch den ersten Markt, setzen mit der Fähre über den Bosporus und enden in den Marktgassen, in denen die Köche der Stadt ihre Zutaten kaufen.",
    "duration": "3 Stunden",
    "group": "Private Gruppe, bis 8 Gäste",
    "desc": "Wir beginnen im Gewürzbasar, zwischen Gewürzpyramiden, Trockenfrüchten, Nüssen und Lokum, und Ihr Guide erklärt, was in eine türkische Küche gehört und woran Sie Qualität erkennen, bevor Sie kaufen. Dann bringt uns die Fähre von Eminönü nach Kadıköy auf die asiatische Seite: Fischhändler, Läden für Eingelegtes, Delikatessen, Bäckereien und Süßwaren, Gasse für Gasse. Unterwegs kosten Sie Lokum, Trockenfrüchte und Nüsse, Käse, getrocknetes Fleisch, eingelegten Fisch, eingelegtes Gemüse, Obst der Saison, Gewürze und einen türkischen Kaffee; zusammengenommen ersetzen die Kostproben eine Mahlzeit. Die Tour endet in Kadıköy, und Ihr Guide zeigt Ihnen die passende Fähre zurück oder den Weg zu Ihrem nächsten Ziel.",
    "included": [
     "Privater lizenzierter Guide nur für Ihre Gruppe",
     "Beide Seiten der Stadt auf einer Route: Gewürzbasar, Überfahrt mit der Fähre und Kadıköy-Markt"
    ],
    "not_included": [
     "Verkostungen und die Überfahrt mit der Fähre, sofern Sie nicht das Verkostungspaket dazubuchen",
     "Persönliche Einkäufe",
     "Hotelabholung und Rücktransfer"
    ],
    "note": "Die Food-Tour nimmt 3 Stunden Ihrer Zeit mit mir, innerhalb der gebuchten Stunden, und meine Führung ist in diesen Stunden bereits bezahlt, die Tour selbst kostet also nichts extra. Das Verkostungspaket ist optional für 49 € pro Person und deckt die Fähre hin und zurück und alle Verkostungen auf der Route. Ohne Paket kaufen Sie an jeder Station, was Ihnen gefällt, und zahlen vor Ort. Wenn jemand in Ihrer Gruppe bestimmte Dinge nicht essen darf, schreiben Sie es in Ihre Anfrage, damit ich die Verkostungen danach planen kann."
   },
   "zh": {
    "name": "伊斯坦布尔美食之旅：香料巴扎与卡德柯伊市场",
    "tagline": "两个市场，两个大洲，中间是一路吃过去的品尝。",
    "intro": "埃米诺努的香料巴扎从 17 世纪 60 年代起就出售藏红花、干果和土耳其软糖，而伊斯坦布尔人真正买菜的地方，至今仍在海峡对岸的卡德柯伊。这条路线把两边连起来：您先在第一个市场一路品尝，再乘渡轮穿过博斯普鲁斯海峡，最后走进这座城市的厨师们买食材的市场街道。",
    "duration": "3 小时",
    "group": "私人团，最多 8 人",
    "desc": "我们从香料巴扎开始，在香料堆、干果、坚果和软糖之间，导游会讲土耳其厨房里用什么、买之前怎么辨别品质。然后从埃米诺努乘渡轮到亚洲一侧的卡德柯伊：鱼店、腌菜店、熟食店、面包房和甜品店，一条街接着一条街。一路上您会品尝土耳其软糖、干果和坚果、奶酪、腌制肉类、腌鱼、腌菜、时令水果、香料和一杯土耳其咖啡；这些品尝加起来，可以顶一顿饭。行程在卡德柯伊结束，导游会告诉您回程渡轮怎么乘，或者怎么去下一个目的地。",
    "included": [
     "私人持证导游，只带您的团",
     "一条路线走遍城市两岸：香料巴扎、博斯普鲁斯渡轮和卡德柯伊市场"
    ],
    "not_included": [
     "品尝和渡轮，除非您加上品尝套餐",
     "个人购物",
     "酒店接送"
    ],
    "note": "美食之旅占您和我在一起的 3 小时，就在您预订的时长之内，我的导游服务已经包含在这些小时里，所以这段行程本身不另收费。品尝套餐是可选的，每人 49 欧元，包含往返渡轮和沿途的每一次品尝。不加套餐，就在每一站买自己喜欢的，当场付款。如果团里有人有饮食限制，请写在请求里，我好提前按限制安排品尝。"
   },
   "tr": {
    "name": "İstanbul Yemek Turu: Mısır Çarşısı ve Kadıköy Pazarı",
    "tagline": "İki çarşı, iki kıta, arada bir sofra dolusu tadım.",
    "intro": "Eminönü'ndeki Mısır Çarşısı 1660'lardan beri safran, kuru meyve ve lokum satar; İstanbul asıl mutfak alışverişini hâlâ karşıda, Kadıköy'de yapar. Bu tur ikisini birbirine bağlar: ilk çarşıda tadarak ilerlersiniz, vapurla Boğaz'ı geçersiniz ve şehrin aşçılarının malzeme aldığı pazar sokaklarında bitirirsiniz.",
    "duration": "3 saat",
    "group": "Özel grup, en fazla 8 kişi",
    "desc": "Mısır Çarşısı'nda başlıyoruz: baharat yığınları, kuru meyveler, kuruyemişler ve lokumlar arasında rehberiniz Türk mutfağına neyin girdiğini ve almadan önce kalitenin nasıl anlaşılacağını anlatır. Sonra Eminönü'nden vapura binip Asya yakasındaki Kadıköy'e geçiyoruz: balıkçılar, turşucular, şarküteriler, fırınlar ve tatlıcılar, sokak sokak. Yol boyunca lokum, kuru meyve ve kuruyemiş, peynirler, kuru etler, salamura balık, turşular, mevsim meyveleri, baharatlar ve bir Türk kahvesi tadarsınız; tadımların toplamı bir öğünün yerini tutar. Tur Kadıköy'de biter, rehberiniz dönüş vapurunu ya da bir sonraki durağınıza gidişi gösterir.",
    "included": [
     "Lisanslı özel rehber, sadece sizin grubunuz için",
     "Şehrin iki yakası tek rotada: Mısır Çarşısı, Boğaz vapuru ve Kadıköy Pazarı"
    ],
    "not_included": [
     "Tadımlar ve vapur geçişi, tadım paketini eklemezseniz",
     "Kişisel alışveriş",
     "Otelden alma ve bırakma"
    ],
    "note": "Yemek turu benimle geçireceğiniz sürenin 3 saatini alır, rezervasyon saatlerinizin içinde; rehberliğim bu saatlerin içinde zaten ödenmiştir, yani turun kendisi ek bir ücret getirmez. Tadım paketi isteğe bağlıdır, kişi başı 49 €'dur ve gidiş dönüş vapuru ve rota üzerindeki bütün tadımları kapsar. Paketsiz de her durakta beğendiğinizi kendiniz alır, orada ödersiniz. Grubunuzda beslenme kısıtı olan varsa talebinize yazın, tadımları ona göre planlayayım."
   },
   "ru": {
    "desc": "Начинаем на Рынке специй, среди пирамид пряностей, сухофруктов, орехов и лукума, и ваш гид расскажет, из чего складывается турецкая кухня и как понять качество до покупки. Потом паром из Эминёню везёт нас в Кадыкёй на азиатской стороне: рыбные ряды, лавки солений, деликатесы, пекарни и кондитерские, улица за улицей. По пути вы попробуете лукум, сухофрукты и орехи, сыры, вяленое мясо, маринованную рыбу, соленья, сезонные фрукты, специи и турецкий кофе; вместе эти дегустации заменяют полноценный обед. Тур заканчивается в Кадыкёе, и гид подскажет, каким паромом вернуться или как добраться до следующего места.",
    "duration": "3 часа",
    "group": "Частная группа, до 8 гостей",
    "included": [
     "Частный лицензированный гид только для вашей группы",
     "Оба берега города в одном маршруте: Рынок специй, переправа через Босфор на пароме и рынок Кадыкёй"
    ],
    "intro": "Рынок специй в Эминёню продаёт шафран, сухофрукты и лукум с 1660-х годов, а за настоящими продуктами Стамбул до сих пор ездит через пролив, в Кадыкёй. Этот тур соединяет оба берега: вы пробуете всё по пути через первый рынок, пересекаете Босфор на пароме и заканчиваете прогулку в рыночных улочках, где закупаются повара города.",
    "name": "Гастрономический тур по Стамбулу: Рынок специй и рынок Кадыкёй",
    "not_included": [
     "Дегустации и переправа на пароме, если вы не добавите дегустационный пакет",
     "Личные покупки",
     "Трансфер из отеля и обратно"
    ],
    "note": "Гастрономический тур занимает 3 часа вашего времени со мной, внутри забронированных часов, и мои услуги гида в эти часы уже оплачены, поэтому сам тур ничего не добавляет к цене. Дегустационный пакет необязателен, 49 € с человека, и покрывает паром туда и обратно и все дегустации по маршруту. Без него вы просто покупаете то, что нравится, на каждой остановке и платите на месте. Если у кого-то в вашей группе есть ограничения в еде, напишите о них в запросе, чтобы я спланировал дегустации с их учётом.",
    "tagline": "Два рынка, два континента, а между ними целый стол дегустаций."
   },
   "fr": {
    "desc": "Nous commençons au Marché aux épices, entre les pyramides d'épices, les fruits secs, les noix et les loukoums, et votre guide vous explique ce qui compose une cuisine turque et comment juger la qualité avant d'acheter. Puis le ferry d'Eminönü nous emmène à Kadıköy, sur la rive asiatique : poissonniers, boutiques de légumes marinés, charcuteries, boulangeries et pâtisseries, rue après rue. En chemin, vous goûtez loukoums, fruits secs et noix, fromages, viandes séchées, poisson mariné, légumes marinés, fruits de saison, épices et un café turc ; réunies, ces dégustations tiennent lieu de repas. La visite se termine à Kadıköy, et votre guide vous indiquera le ferry du retour ou la suite de votre route.",
    "duration": "3 heures",
    "group": "Groupe privé, jusqu'à 8 personnes",
    "included": [
     "Guide agréé privé, pour votre groupe uniquement",
     "Les deux rives de la ville en un seul parcours : Marché aux épices, traversée du Bosphore en ferry et marché de Kadıköy"
    ],
    "intro": "Le Marché aux épices, à Eminönü, vend safran, fruits secs et loukoums depuis les années 1660, et c'est encore à Kadıköy, de l'autre côté du Bosphore, qu'Istanbul fait ses vraies courses de cuisine. Cette visite relie les deux : vous goûtez au fil du premier marché, vous traversez le Bosphore en ferry, et vous terminez dans les rues du marché où les cuisiniers de la ville achètent leurs ingrédients.",
    "name": "Visite gastronomique d'Istanbul : Marché aux épices et marché de Kadıköy",
    "not_included": [
     "Les dégustations et la traversée en ferry, sauf si vous ajoutez le forfait dégustation",
     "Achats personnels",
     "Prise en charge et retour à l'hôtel"
    ],
    "note": "La visite gastronomique prend 3 heures de votre temps avec moi, dans les heures réservées, et mes services de guide sont déjà payés dans ces heures, la visite elle-même n'ajoute donc aucun prix. Le forfait dégustation est optionnel, à 49 € par personne, et couvre le ferry aller-retour et toutes les dégustations du parcours. Sans lui, vous achetez simplement ce qui vous plaît à chaque arrêt et vous payez sur place. Si quelqu'un dans votre groupe a des restrictions alimentaires, écrivez-les dans votre demande pour que je prévoie les dégustations en conséquence.",
    "tagline": "Deux marchés, deux continents, et une table de dégustations entre les deux."
   }
  }
 },
 "bosphorus-yacht": {
  "img": "tour-bosphorus-yacht-v2.webp",
  "content": {
   "en": {
    "name": "Private Bosphorus Yacht Tour",
    "tagline": "Two hours on the water between two continents: for your group only.",
    "intro": "The Bosphorus is Istanbul's true main street, palaces, fortresses and wooden mansions line its shores where two continents meet. From the water you see the city the way sultans did: domes and minarets sliding past, bridge to bridge.",
    "duration": "2 hours",
    "group": "Private group, up to 8 guests",
    "desc": "Your own private yacht on the Bosphorus for two hours: palaces, waterfront mansions and the bridges between Europe and Asia. For executives and corporate teams in Istanbul for work or a congress (bleisure and MICE), it is a high-quality cultural break between meetings that does not tire you out, with a flexible private route. Departure is from Cibali, Kadir Has Üniversitesi, on the Golden Horn; the yacht can collect you at your hotel on the water as an extra, and your licensed guide can join on board as an extra. Choose the standard yacht, or the luxury yacht with drinks included.",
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
    "tagline": "Zwei Stunden auf dem Wasser, zwischen zwei Kontinenten, nur Ihre Gruppe an Bord.",
    "intro": "Der Bosporus ist die eigentliche Hauptstraße Istanbuls: Paläste, Festungen und Holzvillen an beiden Ufern, dort, wo Europa und Asien aufeinandertreffen. Sie sehen die Stadt wie einst die Sultane, Kuppeln und Minarette ziehen Brücke für Brücke vorbei.",
    "duration": "2 Stunden",
    "group": "Private Gruppe, bis 8 Gäste",
    "desc": "Ihre eigene Yacht auf dem Bosporus, zwei Stunden lang: Paläste, Ufervillen und die Brücken zwischen Europa und Asien. Für Führungskräfte und Firmenteams, die für Arbeit oder einen Kongress in Istanbul sind (Bleisure und MICE), ist es eine hochwertige kulturelle Pause zwischen Terminen, die nicht anstrengt, mit flexibler privater Route. Abfahrt in Cibali, Kadir Has Üniversitesi, am Goldenen Horn; die Yacht kann Sie als Extra an Ihrem Hotel am Wasser abholen, und Ihr lizenzierter Guide kann als Extra mit an Bord kommen. Sie wählen zwischen Standard-Yacht und Luxus-Yacht mit Getränken inklusive.",
    "included": [
     "Private Yacht für 2 Stunden",
     "Kapitän und Crew",
     "Bei der Luxus-Yacht: Getränke inklusive"
    ],
    "not_included": [
     "Transfer zum und vom Anleger",
     "Trinkgelder"
    ],
    "note": "Bei der Buchung wählen Sie Ihre Yacht: Standard oder Luxus (Getränke inklusive)."
   },
   "zh": {
    "name": "博斯普鲁斯海峡私人游艇之旅",
    "tagline": "在两大洲之间的水面上航行两小时：专属您的团队。",
    "intro": "博斯普鲁斯海峡穿过伊斯坦布尔，两岸是宫殿、城堡和木屋大宅。从水上看，老城的穹顶和宣礼塔一座接一座，从桥边慢慢过去。",
    "duration": "2 小时",
    "group": "私人团，最多 8 人",
    "desc": "专属您的私人游艇，在博斯普鲁斯海峡航行两小时：宫殿、滨水豪宅与连接欧亚的桥梁。对于因工作或会议来到伊斯坦布尔的高管和企业团队（bleisure 与 MICE），这是会议之间高质量又不累的文化体验，路线灵活。从金角湾 Cibali, Kadir Has Üniversitesi 出发；游艇可作为附加服务到您临水的酒店接您，持证导游也可作为附加服务随船同行。您可以选择标准游艇，或含饮品的豪华游艇。",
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
    "tagline": "İki saatlik özel yat: standart veya içecekler dahil lüks seçenek.",
    "intro": "Boğaz, İstanbul'un asıl caddesidir; iki kıtanın buluştuğu kıyılarında saraylar, kaleler ve yalılar sıralanır. Şehri sultanların gördüğü gibi görün: köprüden köprüye kubbeler ve minareler.",
    "duration": "2 saat",
    "group": "Özel yat, en fazla 7–8 kişi",
    "desc": "Boğaz'ı kendi yatınızdan görün: Dolmabahçe, Çırağan, Ortaköy Camii, Rumeli Hisarı ve köprülerin altından geçiş. İş veya kongre için İstanbul’da olan yöneticiler ve kurumsal ekipler (bleisure ve MICE) için toplantı aralarında yüksek kaliteli ama yormayan bir kültür deneyimidir, rota esnektir. Kalkış Haliç Cibali, Kadir Has Üniversitesi önündendir; tekne ek hizmet olarak deniz kenarındaki otelinizden sizi alabilir, rehberiniz de ek hizmet olarak tura katılabilir. Standart yat veya içecekler dahil lüks yat seçebilirsiniz.",
    "included": [
     "2 saat özel yat",
     "Kaptan ve mürettebat",
     "Lüks seçenekte içecekler"
    ],
    "not_included": [
     "Standart seçenekte yiyecek ve içecekler",
     "Otele transfer"
    ],
    "note": "Fiyat yatın tamamı içindir (en fazla 7–8 kişi). Normal kalkış Cibali, Kadir Has Üniversitesi önüdür; otelden alma ve rehberin katılması ek hizmettir."
   },
   "ru": {
    "desc": "Собственная частная яхта на Босфоре на два часа: дворцы, особняки на набережных и мосты между Европой и Азией. Для руководителей и корпоративных команд, приехавших в Стамбул по работе или на конгресс (bleisure и MICE), это качественный культурный перерыв между встречами без усталости, с гибким частным маршрутом. Отправление из Cibali, Kadir Has Üniversitesi, на Золотом Роге; яхта может как дополнительная услуга забрать вас из отеля у воды, а лицензированный гид может присоединиться как дополнительная услуга. Выберите стандартную яхту или яхту класса люкс с напитками.",
    "duration": "2 часа",
    "group": "Частная группа, до 8 гостей",
    "included": [
     "Частная яхта на 2 часа",
     "Капитан и экипаж",
     "Класс люкс: напитки уже включены"
    ],
    "intro": "Босфор: главная улица Стамбула. Вдоль его берегов, где встречаются два континента, стоят дворцы, крепости и деревянные особняки. С воды город выглядит так, как его видели султаны: от моста к мосту мимо проплывают купола и минареты.",
    "name": "Прогулка на яхте по Босфору",
    "not_included": [
     "Транспорт до пирса и обратно",
     "Чаевые"
    ],
    "note": "Выберите класс яхты при бронировании: стандарт или люкс (напитки включены).",
    "tagline": "Два часа на воде между двумя континентами, только для вашей группы."
   },
   "fr": {
    "desc": "Votre propre yacht privé sur le Bosphore pendant deux heures : palais, demeures au bord de l'eau et les ponts entre l'Europe et l'Asie. Pour les dirigeants et les équipes d'entreprise venus à Istanbul pour le travail ou un congrès (bleisure et MICE), c'est une pause culturelle de qualité entre deux réunions, sans fatigue, avec un itinéraire privé flexible. Départ de Cibali, Kadir Has Üniversitesi, sur la Corne d'Or ; le yacht peut venir vous chercher à votre hôtel au bord de l'eau en supplément, et votre guide agréé peut monter à bord en supplément. Choisissez le yacht standard, ou le yacht de luxe avec boissons incluses.",
    "duration": "2 heures",
    "group": "Groupe privé, jusqu'à 8 personnes",
    "included": [
     "Yacht privé pour 2 heures",
     "Capitaine et équipage",
     "Classe luxe : boissons incluses"
    ],
    "intro": "Le Bosphore est la véritable artère d'Istanbul : palais, forteresses et demeures en bois bordent ses rives, là où deux continents se rencontrent. Depuis l'eau, vous voyez la ville comme la voyaient les sultans : coupoles et minarets qui défilent, d'un pont à l'autre.",
    "name": "Croisière privée en yacht sur le Bosphore",
    "not_included": [
     "Transport jusqu'à l'embarcadère et retour",
     "Pourboires"
    ],
    "note": "Choisissez la classe de votre yacht lors de la réservation : standard ou luxe (boissons incluses).",
    "tagline": "Deux heures sur l'eau, entre deux continents : pour votre groupe uniquement."
   }
  }
 },
 "topkapi-night": {
  "img": "tour-topkapi-night.webp",
  "content": {
   "en": {
    "name": "Topkapi Palace Night Tour",
    "tagline": "The palace after dark, in the silence of history",
    "intro": "When the crowds leave and the lights come on, Topkapi Palace changes completely. Ergin Karakoyun led the palace's very first Night Museum programme, and he has run this night tour, the first of its kind, since the first season in 2024.",
    "duration": "Evening",
    "group": "Guided group",
    "desc": "After we meet, we take a short walk through the Historic Peninsula so the palace's setting makes sense: the Hippodrome, the Blue Mosque and Hagia Sophia from outside, the German Fountain, the Hürrem Sultan Hamam and the Fountain of Ahmed III, all with expert narration. Then we enter Topkapi Palace and visit its most important sections, including the Harem, under the night lights: the world of the Ottoman dynasty, its government and Istanbul's history, told by a specialist.",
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
    "note": "Seasonal programme: June to September. Bookings cannot be made yet. The season starts in June and the price will be announced then."
   },
   "de": {
    "name": "Topkapi-Palast Nachttour",
    "tagline": "Der Palast bei Nacht, wenn es still wird",
    "intro": "Wenn die Tagesbesucher weg sind und die Lichter angehen, ist der Topkapi-Palast ein anderer Ort. Ergin Karakoyun führte die allererste Nachtmuseum-Tour des Palastes und leitet diese Nachttour seit der ersten Saison 2024.",
    "duration": "Abends",
    "group": "Geführte Gruppe",
    "desc": "Nach dem Treffen gehen wir kurz über die Historische Halbinsel, damit Sie die Lage des Palastes einordnen können: Hippodrom, Blaue Moschee und Hagia Sophia von außen, Deutscher Brunnen, Hürrem-Sultan-Hamam und Ahmed-III.-Brunnen, alles mit Erklärung. Dann geht es in den Topkapi-Palast, zu seinen wichtigsten Bereichen und in den Harem, im Nachtlicht. Erzählt wird die Welt der osmanischen Dynastie, ihrer Herrschaft und die Geschichte Istanbuls, von einem Spezialisten.",
    "included": [
     "Führung durch Ergin Karakoyun, lizenzierter Guide und Spezialist für byzantinische und osmanische Geschichte",
     "Persönliches Hörsystem für die ganze Tour",
     "Eintrittsticket Topkapi-Palast Nachtmuseum + Eintritt Harem",
     "Reservierung und Einlass sind organisiert",
     "Begrüßung mit Bewirtung im Hürrem Sultan Hamamı Cafe, Teil des Begrüßungsprogramms"
    ],
    "not_included": [
     "Anfahrt zum Treffpunkt",
     "Persönliche Ausgaben"
    ],
    "note": "Saisonprogramm von Juni bis September. Buchbar ist die Tour noch nicht, die Saison startet im Juni, der Preis wird dann bekannt gegeben."
   },
   "zh": {
    "name": "托普卡帕宫夜游",
    "tagline": "夜里的宫殿，安静下来之后",
    "intro": "当人群散去、灯光亮起，托普卡帕宫会完全变一个模样。Ergin Karakoyun 曾为宫殿首个夜间博物馆项目担任导览，并自 2024 年首个季节起一直带领这条首创的夜游路线。",
    "duration": "夜间",
    "group": "导览团",
    "desc": "集合后先在历史半岛走一小段，导游先讲宫殿的历史和位置：竞技场、蓝色清真寺（外观）、圣索菲亚大教堂（外观）、德国喷泉、许蕾姆苏丹浴场和艾哈迈德三世喷泉，全程有专家讲解。然后进托普卡帕宫，在灯光下参观主要区域，包括后宫，听导游讲奥斯曼王朝的生活、宫廷规矩和伊斯坦布尔的历史。",
    "included": [
     "由专业导游、拜占庭， 奥斯曼历史专家 Ergin Karakoyun 全程导览",
     "全程个人导览收听系统（语音导览设备）",
     "托普卡帕宫夜间博物馆门票 + 后宫门票",
     "代为办理预约与入场手续",
     "在许蕾姆苏丹浴场咖啡厅有欢迎茶点"
    ],
    "not_included": [
     "前往集合点的交通",
     "个人消费"
    ],
    "note": "季节性项目：6 月至 9 月。目前尚无法预订：季节将于 6 月开始，价格届时公布。"
   },
   "tr": {
    "name": "Topkapı Sarayı Gece Turu",
    "tagline": "Topkapı Sarayı gece, kalabalık gittikten sonra",
    "intro": "Kalabalık çekilip ışıklar yandığında Topkapı Sarayı bambaşka bir yere dönüşür. Sarayın ilk Gece Müzeciliği programında rehberlik yapan Ergin Karakoyun, bu gece turunu ilk sezondan, 2024'ten beri yapıyor.",
    "duration": "Akşam",
    "group": "Rehberli grup",
    "desc": "Buluşunca önce Tarihi Yarımada'da kısa bir yürüyüş yapıyoruz; sarayın neden buraya kurulduğunu yerinde görmek için: Hipodrom, Sultanahmet Camii (dışarıdan), Alman Çeşmesi, Ayasofya (dışarıdan), Hürrem Sultan Hamamı ve III. Ahmet Çeşmesi. Sonra Topkapı Sarayı'na giriyoruz: Harem dahil en önemli bölümleri gece ışığında geziyoruz. Anlatılanlar Osmanlı hanedanının günlük hayatı, devletin nasıl yönetildiği ve İstanbul'un tarihidir.",
    "included": [
     "Rehberiniz: Bizans ve Osmanlı tarihi uzmanı, profesyonel turist rehberi Ergin Karakoyun",
     "Tur boyunca kullanılacak kişisel rehber dinleme sistemi (audio guide cihazı)",
     "Topkapı Sarayı Gece Müzeciliği giriş bileti + Harem Bölümü giriş bileti",
     "Rezervasyon ve giriş işlemlerinin organizasyonu",
     "Hürrem Sultan Hamamı Cafe'de karşılama ve ikramlar"
    ],
    "not_included": [
     "Buluşma noktasına ulaşım",
     "Kişisel harcamalar"
    ],
    "note": "Sezonluk program: Haziran–Eylül. Şimdilik rezervasyon yapılamıyor, sezon Haziran'da başlayacak, fiyat o zaman duyurulacak."
   },
   "ru": {
    "desc": "Сначала мы немного пройдёмся по Историческому полуострову, чтобы вы поняли, что окружает дворец: Ипподром, Голубая мечеть и Айя-София снаружи, Немецкий фонтан, хамам Хюррем Султан и фонтан Ахмеда III. Гид расскажет о каждом месте. Потом мы войдём в Топкапы и при ночной подсветке пройдём по его главным залам, включая Гарем. Вы услышите, как жила и правила османская династия и чем её история связана со Стамбулом.",
    "duration": "Вечер",
    "group": "Группа с гидом",
    "included": [
     "Экскурсию ведёт Эргин Каракоюн, профессиональный гид и специалист по истории Византии и Османской империи",
     "Личная аудиосистема, чтобы хорошо слышать гида",
     "Входной билет «Ночной музей» дворца Топкапы + входной билет в Гарем",
     "Бронирование и организация входа берём на себя",
     "Приветствие и угощение в кафе хамама Хюррем Султан в рамках приветственной программы"
    ],
    "intro": "Когда толпы расходятся и загораются огни, Топкапы полностью меняется. Эргин Каракоюн вёл самую первую программу «Ночной музей» во дворце и проводит этот тур, первый в своём роде, с самого первого сезона 2024 года.",
    "name": "Ночная экскурсия во дворец Топкапы",
    "not_included": [
     "Транспорт до места встречи",
     "Личные расходы"
    ],
    "note": "Сезонная программа: с июня по сентябрь. Бронирование пока закрыто, сезон начинается в июне, цену объявим тогда.",
    "tagline": "Топкапы ночью: тихо, красиво, без дневных толп"
   },
   "fr": {
    "desc": "Après notre rendez-vous, nous faisons une courte promenade dans la péninsule historique pour que le cadre du palais prenne sens : l'Hippodrome, la Mosquée bleue et Sainte-Sophie depuis l'extérieur, la fontaine allemande, le hammam de Hürrem Sultan et la fontaine d'Ahmed III, le tout avec les commentaires d'un spécialiste. Puis nous entrons dans le palais de Topkapi et visitons ses sections les plus importantes, dont le Harem, sous les lumières de la nuit : le monde de la dynastie ottomane, son gouvernement et l'histoire d'Istanbul, racontés par un spécialiste.",
    "duration": "En soirée",
    "group": "Groupe guidé",
    "included": [
     "Guidage par Ergin Karakoyun, guide touristique professionnel et spécialiste de l'histoire byzantine et ottomane",
     "Système d'écoute personnel avec audioguide pour la visite",
     "Billet d'entrée au musée de nuit du palais de Topkapi + billet d'entrée au Harem",
     "Réservation et organisation de l'entrée prises en charge pour vous",
     "Accueil et gourmandises au café du hammam de Hürrem Sultan, dans le cadre du programme d'accueil"
    ],
    "intro": "Quand la foule s'en va et que les lumières s'allument, le palais de Topkapi change complètement. Ergin Karakoyun a mené le tout premier programme de musée de nuit du palais, et il conduit cette visite nocturne, la première du genre, depuis la première saison en 2024.",
    "name": "Visite nocturne du palais de Topkapi",
    "not_included": [
     "Transport jusqu'au point de rendez-vous",
     "Dépenses personnelles"
    ],
    "note": "Programme saisonnier : de juin à septembre. Les réservations ne sont pas encore ouvertes. La saison commence en juin et le prix sera annoncé à ce moment-là.",
    "tagline": "Le palais après la tombée de la nuit, dans le silence de l'histoire"
   }
  }
 },
 "traditional-handicrafts": {
  "img": "tour-carpet.webp",
  "content": {
   "en": {
    "name": "Traditional Turkish Handicrafts",
    "tagline": "Carpets and İznik tiles, made by families who gave their lives to the craft.",
    "intro": "Istanbul's traditional crafts live on in family workshops that have practised them for generations, hand-knotted carpets, İznik tiles and pottery painted by hand. Sit down with a Turkish coffee or tea and watch the masters at work, with no obligation to buy.",
    "duration": "About 30 minutes",
    "group": "Private group, up to 8 guests",
    "desc": "If you'd like to buy a carpet or İznik tiles, we take you to traditional handicraft centres run by family businesses with 50 years of heritage and more, who have devoted their lives to this craft. Watch the weaving and the pottery being made, with Turkish coffee or tea on us. About 30 minutes, completely free.",
    "included": [
     "Handicraft centre visit with live demonstrations",
     "Turkish coffee or tea",
     "Completely free: no obligation to buy"
    ],
    "not_included": [
     "Anything you choose to buy"
    ],
    "note": "A free extra alongside your tour. The centre is chosen to suit your budget."
   },
   "de": {
    "name": "Traditionelles türkisches Kunsthandwerk",
    "tagline": "Teppiche und İznik-Fliesen von Familien, die ihr Leben diesem Handwerk gewidmet haben.",
    "intro": "Das traditionelle Handwerk Istanbuls lebt in Familienwerkstätten weiter: handgeknüpfte Teppiche, İznik-Fliesen, handbemalte Keramik, alles seit Generationen. Schauen Sie den Meistern bei einem türkischen Kaffee oder Tee über die Schulter, ganz ohne Kaufverpflichtung.",
    "duration": "Etwa 30 Minuten",
    "group": "Private Gruppe, bis 8 Gäste",
    "desc": "Sie möchten einen Teppich oder İznik-Fliesen kaufen? Dann bringen wir Sie in ein traditionelles Handwerkszentrum eines Familienbetriebs mit über 50 Jahren Tradition. Sie sehen, wie gewebt und getöpfert wird, dazu gibt es türkischen Kaffee oder Tee aufs Haus. Etwa 30 Minuten, völlig kostenlos.",
    "included": [
     "Besuch im Handwerkszentrum, mit Vorführungen vor Ort",
     "Türkischer Kaffee oder Tee",
     "Völlig kostenlos: keine Kaufverpflichtung"
    ],
    "not_included": [
     "Alles, was Sie kaufen möchten"
    ],
    "note": "Kostenloses Extra zu Ihrer Tour. Das Zentrum wird nach Ihrem Budget ausgesucht."
   },
   "zh": {
    "name": "土耳其传统手工艺",
    "tagline": "地毯和伊兹尼克瓷砖，出自做了一辈子手艺的家族作坊。",
    "intro": "伊斯坦布尔的传统手工艺在世代经营的家族作坊中延续：手工编织地毯、伊兹尼克瓷砖和手绘陶器。喝一杯土耳其咖啡或茶，看大师们工作，绝无购买义务。",
    "duration": "约 30 分钟",
    "group": "私人团，最多 8 人",
    "desc": "如果您想买地毯或伊兹尼克瓷砖，我们带您去一家传统手工艺中心。经营的家族有 50 多年历史，做了一辈子这门手艺。您可以看编织和陶艺制作的过程，再喝一杯我们请的土耳其咖啡或茶。全程约 30 分钟，完全免费。",
    "included": [
     "参观手工艺中心并观看现场演示",
     "土耳其咖啡或茶",
     "完全免费：无购买义务"
    ],
    "not_included": [
     "您选择购买的任何物品"
    ],
    "note": "可作为行程的免费附加项。去哪家中心，按您的预算来定。"
   },
   "tr": {
    "name": "Geleneksel Türk El Sanatları",
    "tagline": "Ücretsiz 30 dakikalık sunum: halı ve İznik çinilerinin ustalarından.",
    "intro": "İstanbul'un geleneksel el sanatları, kuşaklardır bu işi yapan aile atölyelerinde yaşıyor: el dokuması halılar, İznik çinileri ve elde boyanmış seramikler. Bir kahve ya da çay içerken ustaları iş başında izlersiniz; satın alma zorunluluğu yok.",
    "duration": "Yaklaşık 30 dakika",
    "group": "Ücretsiz sunum",
    "desc": "Halı ya da çini almak isterseniz sizi bu işe yıllarını vermiş ailelerin el sanatları merkezlerine götürürüm. Halının nasıl dokunduğunu, İznik çinisinin nasıl yapıldığını ustasından görürsünüz; kahve ve çay ikramımdır. Merkezler en az 50 yıldır bu işi yapan aile işletmeleridir; hangisine gideceğimiz bütçenize göre seçilir.",
    "included": [
     "Ücretsiz sunum: yaklaşık 30 dakika",
     "Canlı halı dokuma ve çini yapımı gösterimi",
     "Kahve ve çay ikramı",
     "En az 50 yıllık aile işletmeleri"
    ],
    "not_included": [
     "Satın alma zorunluluğu yoktur"
    ],
    "note": "Bu sunum ücretsizdir: alışveriş tamamen sizin isteğinize bağlıdır."
   },
   "ru": {
    "desc": "Если хотите купить ковёр или изникскую плитку, мы отведём вас в центры традиционных ремёсел. Их держат семейные предприятия, которые занимаются этим делом больше 50 лет и посвятили ему всю жизнь. Вы посмотрите, как ткут ковры и делают керамику, а турецкий кофе или чай предложим за наш счёт. Всё займёт около 30 минут и совершенно бесплатно.",
    "duration": "Около 30 минут",
    "group": "Частная группа, до 8 гостей",
    "included": [
     "Посещение центра ремёсел с живыми демонстрациями",
     "Турецкий кофе или чай",
     "Совершенно бесплатно, покупать ничего не нужно"
    ],
    "intro": "Традиционные ремёсла Стамбула живут в семейных мастерских, где ими занимаются поколениями: ковры ручной работы, изникская плитка, расписная керамика. Сядьте с чашкой турецкого кофе или чая и посмотрите, как работают мастера. Покупать ничего не нужно.",
    "name": "Презентация традиционных турецких ремёсел",
    "not_included": [
     "Всё, что вы решите купить"
    ],
    "note": "Бесплатное дополнение к вашему туру. Центр подбирается под ваш бюджет.",
    "tagline": "Ковры и изникская плитка от семей, которые занимаются этим всю жизнь."
   },
   "fr": {
    "desc": "Si vous souhaitez acheter un tapis ou des faïences d'Iznik, nous vous emmenons dans des centres d'artisanat traditionnel tenus par des entreprises familiales fortes de 50 ans d'héritage et plus, qui ont consacré leur vie à ce métier. Regardez le tissage et la poterie se faire, avec un café turc ou un thé offert. Environ 30 minutes, entièrement gratuit.",
    "duration": "Environ 30 minutes",
    "group": "Groupe privé, jusqu'à 8 personnes",
    "included": [
     "Visite d'un centre d'artisanat avec démonstrations en direct",
     "Café turc ou thé",
     "Entièrement gratuit : aucune obligation d'achat"
    ],
    "intro": "L'artisanat traditionnel d'Istanbul vit encore dans des ateliers familiaux qui le pratiquent depuis des générations : tapis noués à la main, faïences et poteries d'Iznik peintes à la main. Asseyez-vous avec un café turc ou un thé et regardez les maîtres travailler, sans aucune obligation d'achat.",
    "name": "Visite privée de l'artisanat traditionnel turc",
    "not_included": [
     "Tout ce que vous choisirez d'acheter"
    ],
    "note": "Un supplément gratuit en marge de votre visite. Le centre est choisi selon votre budget.",
    "tagline": "Tapis et faïences d'Iznik, faits par des familles qui ont consacré leur vie au métier."
   }
  }
 }
};
export const UI: Record<Locale, any> = {
 "en": {
  "nav_tours": "Tours",
  "nav_about": "Your Guide",
  "nav_press": "Press",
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
  "tier_standard": "Standard Yacht: €500 (2 hrs)",
  "tier_luxury": "Luxury Yacht: €700 (2 hrs, drinks included)",
  "hero_sub": "32 years of experience. One city. One guide.",
  "hero_price": "Choose your route: 3 hours {fee3} or 6 hours {fee6} per private group of up to 8.",
  "tours_title": "Istanbul Tours",
  "menu_word": "Menu",
  "menu_hint": "Select first: tour date, number of guests and tour language, then add your tours below. Ticket prices are calculated automatically.",
  "select_details": "Please select tour details",
  "grp_byzantine": "Byzantine Istanbul",
  "grp_ottoman": "Ottoman Istanbul",
  "grp_shopping": "Shopping & Handicrafts",
  "grp_bosphorus": "Bosphorus",
  "grp_fullday": "Full-Day Istanbul",
  "discover_title": "Meet your guide",
  "discover_sub": "Ergin Karakoyun, licensed heritage specialist · Since 1995",
  "hero_topline": "From Byzantium to Istanbul: BYZIST",
  "footer_form": "Contact form",
  "form_title": "Contact Ergin",
  "form_sub": "Send a message and it reaches Ergin directly. His email address is never shown.",
  "form_name": "Your name",
  "form_reach": "Your phone or email",
  "form_msg": "Your message",
  "form_send": "Send message",
  "form_note": "Delivered by email: no WhatsApp needed.",
  "form_sending": "Sending…",
  "form_sent": "Thank you, your message has been sent. Ergin will reply to the contact you gave.",
  "form_error": "Sorry, sending failed. Please try again.",
  "full_details": "Full details",
  "covered_full_day": "Already in your 6-hour route",
  "fullday_note": "These stops can be arranged inside your chosen 3-hour or 6-hour private tour.",
  "skip_add": "Add skip-the-line ticket",
  "tours_sub": "Choose a route, then book 3 or 6 hours for your private group of up to 8. Need entrance tickets? Add them per person when you book, always the skip-the-line ticket at the normal price + €2.50.",
  "why_title": "Why book direct",
  "why": [
   [
    "Book direct: no platform commission",
    "You book with the guide himself, not a marketplace. The price you see is the price you pay."
   ],
   [
    "Confirmed personally on WhatsApp",
    "Every booking lands on Ergin’s WhatsApp. He confirms it himself and meets you at the meeting point."
   ],
   [
    "Licensed & local",
    "A licensed professional guide and founding delegate of the Chamber of Turkey Guides. Operated by Oligarch Tour, TÜRSAB travel agency licence No. 14998."
   ]
  ],
  "about_title": "Your guide: Ergin Karakoyun",
  "about_paras": [
   "Ergin Karakoyun is a licensed professional tourist guide who has worked in Istanbul’s Old City for 32 years. He is a founding delegate of the Chamber of Turkey Guides and specialises in Byzantine and Ottoman heritage, Hagia Sophia, Topkapi Palace and the Sultanahmet district.",
   "Ergin guides personally in English, German, Turkish and Chinese. His fellow freelance guides cover nine languages in total, and every tour is led by a licensed guide."
  ],
  "about_facts": [
   "32 years guiding",
   "Licensed professional guide",
   "Guides in English · Deutsch · Türkçe · 中文",
   "Founding delegate, Chamber of Turkey Guides"
  ],
  "reviews_title": "What guests say",
  "view_on": "View on {platform}",
  "guide_short": "Your Guide",
  "stats": [
   "4.7 / 5 · 58 reviews on TripAdvisor",
   "5.0 · Hagia Sophia Private Tour: 25 reviews on Viator",
   "Viator Badge of Excellence",
   "4.86 · Topkapi tour: 36 reviews on Airbnb"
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
  "meeting": "You will find us every day, 09:00–17:00, in front of the Four Seasons Hotel Istanbul at Sultanahmet, Tevkifhane Sk. No:1, a few minutes from Hagia Sophia and the Blue Mosque.",
  "meeting_label": "Meeting point",
  "discover_label": "Discover Istanbul",
  "phone_label": "WhatsApp / Phone",
  "email_label": "Email",
  "instagram_label": "Istanbul historic peninsula info account",
  "footer_line": "BYZIST, Byzantine & Ottoman tours in Istanbul. Operated by Oligarch Tour, TÜRSAB licence No. 14998.",
  "spelling_line": "BYZIST, spelled B-Y-Z-I-S-T.",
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
  "night_badge": "June – September · Bookings not open yet: starts in June",
  "request_badge": "Price on request",
  "food_block_line": "3-hour block · tasting package +{price} {pp}",
  "food_block_short": "3-hour block of your tour time",
  "food_pkg_title": "Tasting package",
  "food_pkg_line": "The ferry both ways and every tasting on the route: herbs and spices, dried fruits and nuts, Turkish delight, local cheeses, cured meats, preserved fish, pickles, seasonal fruit, and a Turkish coffee to finish.",
  "food_own_line": "Without the package, you buy your own tastings at the stops and pay there.",
  "your_email": "Your email",
  "who_is": "Who is Ergin Karakoyun?",
  "tabii_title": "As seen on TRT tabii",
  "tabii_text": "Ergin appears in TRT's tabii series 'Like a Dream: Istanbul': guests ask him about it all the time. Tap the picture to see more, right here.",
  "tabii_bts": "Behind the scenes: Ergin in Episode 7, Büyükada",
  "tabii_watch": "Watch on tabii",
  "tabii_modal_text": "Ergin appears in Episode 7 (Büyükada) of TRT's tabii series 'Like a Dream: Istanbul'. Watching runs on tabii, the button opens the series page there.",
  "chan_kicker": "BEST WHATSAPP CHANNEL",
  "chan_sub": "Up-to-date information from Istanbul's Historic Peninsula.",
  "chan_btn": "Follow the channel",
  "chan_headline": "FOLLOW BEFORE YOU EXPLORE ISTANBUL!",
  "chan_intro": "The up-to-date information you need while planning your Istanbul trip is here:",
  "chan_items": ["Museums and mosques", "Visiting hours and entry information", "Temporary closures", "Official announcements", "Latest news from the Historic Peninsula"],
  "chan_tag": "FOLLOW • STAY UP TO DATE • SHARE",
  "tursab_text": "All tours are operated by Oligarch Tour, a member of TÜRSAB, the Association of Turkish Travel Agencies. Licence No. 14998.",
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
  "booking_note": "No card payment online. Your booking opens in WhatsApp with everything filled in, Ergin confirms personally, and the deposit is arranged with him there.",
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
  "nav_press": "Presse",
  "nav_reviews": "Bewertungen",
  "nav_contact": "Kontakt",
  "booking": "Buchung",
  "book_now": "Jetzt buchen",
  "see_tours": "Touren ansehen",
  "hero_kicker": "BYZIST · Istanbuls Altstadt",
  "hero_title": "Entdecken Sie Istanbul mit Ergin Karakoyun",
  "free": "Kostenlos",
  "add_ticket": "Eintrittstickets hinzufügen",
  "skip_note": "Nur Tickets ohne Anstehen: Normalpreis + €2,50 pro Ticket.",
  "tickets_word": "Ticket",
  "free_word": "Kostenlos",
  "details_link": "Details ansehen",
  "tickets_available": "Tickets ohne Anstehen verfügbar",
  "add_other": "Eine weitere Tour hinzufügen",
  "tier_label": "Yacht-Option",
  "tier_standard": "Standard-Yacht: 500 € (2 Std.)",
  "tier_luxury": "Luxus-Yacht, 700 € (2 Std., inkl. Getränke)",
  "hero_sub": "32 Jahre Erfahrung. Eine Stadt. Ein Guide.",
  "hero_price": "Wählen Sie Ihre Route: 3 Stunden für {fee3} oder 6 Stunden für {fee6} pro privater Gruppe bis 8 Personen.",
  "tours_title": "Istanbul-Touren",
  "menu_word": "Menü",
  "menu_hint": "Wählen Sie zuerst Datum, Gästezahl und Sprache Ihrer Tour, dann fügen Sie unten Ihre Touren hinzu. Die Ticketpreise rechnet das System automatisch aus.",
  "select_details": "Bitte Tourdetails wählen",
  "grp_byzantine": "Byzantinisches Istanbul",
  "grp_ottoman": "Osmanisches Istanbul",
  "grp_shopping": "Shopping & Handwerk",
  "grp_bosphorus": "Bosporus",
  "grp_fullday": "Ganztägiges Istanbul",
  "discover_title": "Lernen Sie Ihren Guide kennen",
  "discover_sub": "Ergin Karakoyun, lizenzierter Spezialist für das Kulturerbe · Seit 1995",
  "hero_topline": "Von Byzanz bis Istanbul",
  "footer_form": "Kontaktformular",
  "form_title": "Ergin kontaktieren",
  "form_sub": "Schreiben Sie eine Nachricht, sie geht direkt an Ergin. Seine E-Mail-Adresse wird dabei nicht angezeigt.",
  "form_name": "Ihr Name",
  "form_reach": "Ihre Telefonnummer oder E-Mail",
  "form_msg": "Ihre Nachricht",
  "form_send": "Nachricht senden",
  "form_note": "Wird per E-Mail zugestellt: kein WhatsApp nötig.",
  "form_sending": "Wird gesendet…",
  "form_sent": "Danke, Ihre Nachricht ist raus. Ergin antwortet über den Kontakt, den Sie angegeben haben.",
  "form_error": "Das hat leider nicht geklappt. Bitte versuchen Sie es noch einmal.",
  "full_details": "Alle Details",
  "covered_full_day": "Bereits in Ihrer 6-Stunden-Route",
  "fullday_note": "Diese Stationen lassen sich in Ihrer gewählten privaten Tour über 3 oder 6 Stunden zusammenstellen.",
  "skip_add": "Ticket ohne Anstehen hinzufügen",
  "tours_sub": "Wählen Sie Ihre Route und buchen Sie 3 oder 6 Stunden für Ihre private Gruppe bis 8 Personen. Eintrittstickets gefällig? Buchen Sie sie pro Person dazu, immer ohne Anstehen, zum Normalpreis + €2,50.",
  "why_title": "Warum direkt buchen",
  "why": [
   [
    "Direkt buchen: keine Plattformprovision",
    "Sie buchen beim Guide selbst, nicht über einen Marktplatz. Der Preis, den Sie sehen, ist der Preis, den Sie zahlen."
   ],
   [
    "Persönliche Bestätigung per WhatsApp",
    "Jede Buchung landet auf Ergins WhatsApp. Er bestätigt sie persönlich und trifft Sie am Treffpunkt."
   ],
   [
    "Lizenziert & vor Ort",
    "Lizenzierter Guide und Gründungsdelegierter der türkischen Guide-Kammer. Veranstalter: Oligarch Tour, TÜRSAB-Reisebürolizenz Nr. 14998."
   ]
  ],
  "about_title": "Ihr Guide: Ergin Karakoyun",
  "about_paras": [
   "Ergin Karakoyun ist lizenzierter Guide und arbeitet seit 32 Jahren in der Istanbuler Altstadt. Er ist Gründungsdelegierter der Kammer der türkischen Guides und spezialisiert auf das byzantinische und osmanische Erbe: Hagia Sophia, Topkapi-Palast und das Viertel Sultanahmet.",
   "Ergin führt selbst auf Englisch, Deutsch, Türkisch und Chinesisch. Mit seinen freiberuflichen Kollegen kommt das Team auf neun Sprachen, und jede Tour führt ein lizenzierter Guide."
  ],
  "about_facts": [
   "Über 32 Jahre Erfahrung",
   "Lizenzierter professioneller Guide",
   "Führungen auf Englisch · Deutsch · Türkisch · 中文",
   "Gründungsdelegierter der Guides-Kammer"
  ],
  "reviews_title": "Was Gäste sagen",
  "view_on": "Auf {platform} ansehen",
  "guide_short": "Ihr Guide",
  "stats": [
   "4,7 / 5 · 58 Bewertungen auf TripAdvisor",
   "5,0 · Private Tour Hagia Sophia: 25 Bewertungen auf Viator",
   "Viator Badge of Excellence",
   "4,86 · Topkapi-Tour: 36 Bewertungen auf Airbnb"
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
  "meeting": "Sie finden uns täglich von 09:00 bis 17:00 Uhr vor dem Four Seasons Hotel Istanbul in Sultanahmet, Tevkifhane Sk. Nr. 1, mitten in der Altstadt, wenige Minuten von Hagia Sophia und Blauer Moschee.",
  "meeting_label": "Treffpunkt",
  "discover_label": "Istanbul entdecken",
  "phone_label": "WhatsApp / Telefon",
  "email_label": "E-Mail",
  "instagram_label": "Info-Konto zur historischen Halbinsel Istanbuls",
  "footer_line": "BYZIST: Touren zu Byzanz und den Osmanen in Istanbul. Veranstalter ist Oligarch Tour, TÜRSAB-Lizenz Nr. 14998.",
  "spelling_line": "BYZIST, geschrieben B-Y-Z-I-S-T.",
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
  "night_badge": "Juni – September · Buchung noch nicht möglich: Start im Juni",
  "request_badge": "Preis auf Anfrage",
  "food_block_line": "3-Stunden-Block · Verkostungspaket +{price} {pp}",
  "food_block_short": "3-Stunden-Block Ihrer Tourzeit",
  "food_pkg_title": "Verkostungspaket",
  "food_pkg_line": "Die Fähre hin und zurück und jede Verkostung auf der Route: Kräuter und Gewürze, Trockenfrüchte und Nüsse, türkischer Honig, einheimische Käse, Pökelwaren, eingelegter Fisch, Essiggemüse, Obst der Saison und zum Abschluss ein türkischer Kaffee.",
  "food_own_line": "Ohne das Paket kaufen Sie Ihre Verkostungen an den Stationen selbst und zahlen vor Ort.",
  "your_email": "Ihre E-Mail",
  "who_is": "Wer ist Ergin Karakoyun?",
  "tabii_title": "Bekannt aus TRT tabii",
  "tabii_text": "Ergin ist in der TRT-tabii-Serie 'Like a Dream: Istanbul' zu sehen, Gäste sprechen ihn ständig darauf an. Tippen Sie auf das Bild, dann erfahren Sie hier mehr.",
  "tabii_bts": "Hinter den Kulissen: Ergin in Folge 7, Büyükada",
  "tabii_watch": "Auf tabii ansehen",
  "tabii_modal_text": "Ergin ist in Folge 7 (Büyükada) der TRT-tabii-Serie 'Like a Dream: Istanbul' zu sehen. Gespielt wird die Folge bei tabii, der Button öffnet dort die Serienseite.",
  "chan_kicker": "BESTER WHATSAPP-KANAL",
  "chan_sub": "Aktuelles von der Historischen Halbinsel in Istanbul.",
  "chan_btn": "Kanal folgen",
  "chan_headline": "FOLGEN SIE, BEVOR SIE ISTANBUL ENTDECKEN!",
  "chan_intro": "Alles Aktuelle, das Sie für die Planung Ihrer Istanbul-Reise brauchen:",
  "chan_items": ["Museen und Moscheen", "Öffnungszeiten und Infos zum Eintritt", "Vorübergehende Schließungen", "Offizielle Ankündigungen", "Aktuelle Nachrichten von der Historischen Halbinsel"],
  "chan_tag": "FOLGEN • AKTUELL BLEIBEN • TEILEN",
  "tursab_text": "Alle Touren führt Oligarch Tour durch, Mitglied bei TÜRSAB, dem Verband der türkischen Reisebüros. Lizenz Nr. 14998.",
  "add_to_booking": "Zur Buchung hinzufügen",
  "added": "Hinzugefügt ✓",
  "your_booking": "Ihre Buchung",
  "empty_cart": "Noch ist Ihre Buchung leer. Fügen Sie eine Tour hinzu, dann kann es losgehen.",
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
  "booking_note": "Online zahlen Sie nichts per Karte. Ihre Buchung öffnet sich in WhatsApp, mit allen Angaben. Ergin bestätigt persönlich, die Anzahlung vereinbaren Sie dort mit ihm.",
  "items_in_booking": "in Ihrer Buchung",
  "view_booking": "Buchung ansehen",
  "price_from": "ab",
  "start_booking": "Suchen",
  "sec_popular": "Am beliebtesten",
  "sec_more": "Topkapi-Palast und private Tage",
  "reviews_word": "Bewertungen",
  "badge": "Badge of Excellence"
 },
 "zh": {
  "nav_tours": "导览与门票",
  "nav_about": "您的导游",
  "nav_press": "媒体",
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
  "tier_standard": "标准游艇：500 欧元（2 小时）",
  "tier_luxury": "豪华游艇：700 欧元（2 小时含饮品）",
  "hero_sub": "32 年经验。一座城市。一位导游。",
  "hero_price": "先选路线：3 小时 {fee3}，6 小时 {fee6}，每组最多 8 人。",
  "tours_title": "伊斯坦布尔之旅",
  "menu_word": "菜单",
  "menu_hint": "请先选择：行程日期、人数和导览语言：然后在下方添加您的行程。门票价格会自动计算。",
  "select_details": "请选择行程详情",
  "grp_byzantine": "拜占庭伊斯坦布尔",
  "grp_ottoman": "奥斯曼伊斯坦布尔",
  "grp_shopping": "购物与手工艺",
  "grp_bosphorus": "博斯普鲁斯海峡",
  "grp_fullday": "伊斯坦布尔全日游",
  "discover_title": "认识您的导游",
  "discover_sub": "Ergin Karakoyun，持证文化遗产专家 · 从 1995 年至今",
  "hero_topline": "从拜占庭到伊斯坦布尔： BYZIST",
  "footer_form": "联系表单",
  "form_title": "联系 Ergin",
  "form_sub": "消息会直接发给 Ergin，页面上不会显示他的邮箱。",
  "form_name": "您的姓名",
  "form_reach": "您的电话或电子邮件",
  "form_msg": "您的留言",
  "form_send": "发送消息",
  "form_note": "通过电子邮件送达：无需 WhatsApp。",
  "form_sending": "发送中…",
  "form_sent": "谢谢，消息已发送。Ergin 会按您留下的联系方式回复您。",
  "form_error": "发送失败，请重试。",
  "full_details": "完整详情",
  "covered_full_day": "已包含在您的 6 小时路线中",
  "fullday_note": "这些站点可以安排进您选择的 3 小时或 6 小时私人行程。",
  "skip_add": "添加免排队票",
  "tours_sub": "先选路线，再为最多 8 人的私人团预订 3 小时或 6 小时。需要门票？预订时按人添加，均为免排队票，正常票价 + €2.50。",
  "why_title": "为什么直接预订",
  "why": [
   [
    "直接预订：无平台佣金",
    "直接跟导游本人订，不经过平台。页面上的价格就是您要付的价格。"
   ],
   [
    "通过 WhatsApp 本人确认",
    "预订会发到 Ergin 的 WhatsApp，他亲自确认，到时在集合点等您。"
   ],
   [
    "持证本地导游",
    "持证专业导游，土耳其导游协会创始代表。由 Oligarch Tour 运营，TÜRSAB 旅行社许可证编号 14998。"
   ]
  ],
  "about_title": "您的导游：Ergin Karakoyun",
  "about_paras": [
   "Ergin Karakoyun 是持证专业旅游导游，在伊斯坦布尔老城带团 32 年。他是土耳其导游协会创始代表，专长是拜占庭和奥斯曼文化遗产，熟悉圣索菲亚大教堂、托普卡帕宫和苏丹艾哈迈德区。",
   "Ergin 本人用英语、德语、土耳其语和中文带团。他的团队一共有九种语言，每次带团的都是持证导游。"
  ],
  "about_facts": [
   "32 年导览经验",
   "持证专业导游",
   "以英语 · 德语 · 土耳其语 · 中文导览",
   "导游协会创始代表"
  ],
  "reviews_title": "游客怎么说",
  "view_on": "在 {platform} 查看",
  "guide_short": "您的导游",
  "stats": [
   "4.7 / 5 · TripAdvisor 上 58 条评价",
   "5.0 · 圣索菲亚私人导览：Viator 上 25 条评价",
   "Viator 卓越徽章",
   "4.86 · 托普卡帕宫导览：Airbnb 上 36 条评价"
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
  "meeting": "每天 09:00–17:00，我们在苏丹艾哈迈德的伊斯坦布尔四季酒店门前等您（Tevkifhane Sk. No:1），位于老城中心，距圣索菲亚大教堂和蓝色清真寺仅几分钟。",
  "meeting_label": "集合点",
  "discover_label": "探索伊斯坦布尔",
  "phone_label": "WhatsApp / 电话",
  "email_label": "电子邮箱",
  "instagram_label": "伊斯坦布尔历史半岛资讯账号",
  "footer_line": "BYZIST：伊斯坦布尔拜占庭与奥斯曼主题导览。由 Oligarch Tour 运营，TÜRSAB 许可证编号 14998。",
  "spelling_line": "BYZIST，拼写为 B-Y-Z-I-S-T。",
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
  "night_badge": "6 月 – 9 月 · 暂未开放预订： 6 月开始",
  "request_badge": "价格面议",
  "food_block_line": "3 小时整段 · 品尝套餐 +{price}{pp}",
  "food_block_short": "占用您行程时长的 3 小时整段",
  "food_pkg_title": "品尝套餐",
  "food_pkg_line": "往返渡轮和沿途的每一次品尝：香草香料、干果坚果、土耳其软糖、本地奶酪、腌肉、腌鱼、泡菜、时令水果，最后一杯土耳其咖啡。",
  "food_own_line": "不加套餐的话，品尝的东西在每一站自己买、当场付款。",
  "your_email": "您的电子邮箱",
  "who_is": "Ergin Karakoyun 是谁？",
  "tabii_title": "在 TRT tabii 平台亮相",
  "tabii_text": "Ergin 出演了 TRT 旗下 tabii 平台的剧集《Like a Dream: Istanbul》，客人常问起这件事。点图片可以看更多。",
  "tabii_bts": "幕后花絮：Ergin 出演第 7 集（大岛）",
  "tabii_watch": "在 tabii 上观看",
  "tabii_modal_text": "Ergin 出演了 TRT 旗下 tabii 剧集《Like a Dream: Istanbul》第 7 集（大岛）。观看在 tabii 上进行，点击按钮将在 tabii 打开剧集页面。",
  "chan_kicker": "最佳 WHATSAPP 频道",
  "chan_sub": "来自伊斯坦布尔历史半岛的最新信息。",
  "chan_btn": "关注频道",
  "chan_headline": "探索伊斯坦布尔之前，先关注！",
  "chan_intro": "规划伊斯坦布尔之旅所需的最新信息都在这里：",
  "chan_items": ["博物馆与清真寺", "开放时间与入场信息", "临时关闭通知", "官方公告", "历史半岛最新消息"],
  "chan_tag": "关注 • 保持更新 • 分享",
  "tursab_text": "所有行程均由 Oligarch Tour 运营，该公司是土耳其旅行社协会 TÜRSAB 的成员。许可证号 14998。",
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
  "booking_note": "不用在线刷卡。预订会在 WhatsApp 里打开，信息都已填好。Ergin 会亲自确认，定金也在那里跟他谈。",
  "items_in_booking": "在您的预订中",
  "view_booking": "查看预订",
  "price_from": "起",
  "start_booking": "搜索",
  "sec_popular": "最受欢迎",
  "sec_more": "托普卡帕宫与私人一日游",
  "reviews_word": "条评价",
  "badge": "卓越徽章"
 },
 "tr": {
   "nav_tours": "Turlar",
   "nav_about": "Rehberiniz",
  "nav_press": "Basın",
   "nav_reviews": "Yorumlar",
   "nav_contact": "İletişim",
   "booking": "Rezervasyon",
   "book_now": "Hemen Rezerve Et",
   "see_tours": "Turları Gör",
   "hero_kicker": "BYZIST · Tarihi Yarımada",
   "hero_title": "İstanbul'u Ergin Karakoyun ile Gezin",
   "free": "Ücretsiz",
   "add_ticket": "Giriş biletlerini ekle",
   "skip_note": "Yalnızca hızlı giriş bileti satılır: normal fiyat + bilet başı €2,50.",
   "tickets_word": "bilet",
   "free_word": "Ücretsiz",
   "details_link": "Detayları gör",
   "tickets_available": "Hızlı giriş bileti eklenebilir",
   "add_other": "Başka bir tur da ekle",
   "tier_label": "Yat Seçeneği",
   "tier_standard": "Standart Yat: 500 € (2 Saat)",
   "tier_luxury": "Lüks Yat: 700 € (2 Saat, İçecekler Dahil)",
   "hero_sub": "32 yıllık deneyim. Tek şehir. Tek rehber.",
   "hero_price": "Rotanızı seçin: 8 kişiye kadar özel grubunuz için 3 saat {fee3} veya 6 saat {fee6}.",
   "tours_title": "İstanbul Turları",
   "menu_word": "Menü",
   "menu_hint": "Önce seçin: tur tarihi, kişi sayısı ve tur dili, sonra turlarınızı aşağıdan ekleyin. Bilet fiyatları otomatik hesaplanır.",
   "select_details": "Lütfen tur detaylarını seçin",
   "grp_byzantine": "Bizans İstanbul'u",
   "grp_ottoman": "Osmanlı İstanbul'u",
   "grp_shopping": "Alışveriş ve El Sanatları",
   "grp_bosphorus": "Boğaz",
   "grp_fullday": "Tam Gün İstanbul",
   "discover_title": "Rehberinizle tanışın",
   "discover_sub": "Ergin Karakoyun, lisanslı kültür mirası uzmanı · 1995'ten beri",
   "hero_topline": "Bizans'tan İstanbul'a: BYZIST",
   "footer_form": "İletişim formu",
   "form_title": "Ergin'e Ulaşın",
   "form_sub": "Mesaj gönderin: e-posta adresi hiç görünmeden doğrudan Ergin'e ulaşır.",
   "form_name": "Adınız",
   "form_reach": "Telefonunuz veya e-postanız",
   "form_msg": "Mesajınız",
   "form_send": "Mesajı Gönder",
   "form_note": "E-posta ile iletilir: WhatsApp gerekmez.",
   "form_sending": "Gönderiliyor…",
   "form_sent": "Teşekkürler, mesajınız gönderildi. Ergin, bıraktığınız iletişimden size dönecektir.",
   "form_error": "Gönderilemedi, lütfen tekrar deneyin.",
   "full_details": "Tüm detaylar",
   "covered_full_day": "6 saatlik rotanızda zaten var",
   "fullday_note": "Bu duraklar, seçtiğiniz 3 saatlik veya 6 saatlik özel turun içinde düzenlenebilir.",
   "skip_add": "Hızlı giriş bileti ekle",
   "tours_sub": "Rotanızı seçin, sonra en fazla 8 kişilik özel grubunuz için 3 veya 6 saat rezerve edin. Giriş bileti mi lazım? Rezervasyonda kişi başı ekleyin, hepsi hızlı giriş biletidir: normal fiyat + €2,50.",
   "why_title": "Neden Doğrudan Rezervasyon?",
   "why": [
     [
       "Aracısız: Komisyonsuz",
       "Pazaryeri platformları yerine doğrudan rehberden rezervasyon yapın. Gördüğünüz fiyat ödeyeceğiniz fiyattır."
     ],
     [
       "WhatsApp ile Kişisel Onay",
       "Her rezervasyon doğrudan Ergin'in WhatsApp hattına düşer. Kendisi bizzat teyit eder ve buluşma noktasında sizi karşılar."
     ],
     [
       "Lisanslı ve Yerel Rehber",
       "Lisanslı profesyonel turist rehberi, Türkiye Rehberler Odası kurucu delegesi. Oligarch Tour tarafından işletilmektedir, TÜRSAB Belge No: 14998."
     ]
   ],
   "about_title": "Rehberiniz: Ergin Karakoyun",
   "about_paras": [
     "Ergin Karakoyun, İstanbul'un Tarihi Yarımadası'nda 32 yıldır çalışan lisanslı profesyonel bir turist rehberidir. Türkiye Rehberler Odası kurucu delegesi olup Bizans ve Osmanlı mirası, Ayasofya, Topkapı Sarayı ve Sultanahmet bölgesinde uzmandır.",
     "Ergin bizzat İngilizce, Almanca, Türkçe ve Çince turlar düzenlemektedir. Serbest çalışan rehber ekibi toplam dokuz dili kapsamakta olup, her tura lisanslı bir rehber liderlik eder."
   ],
   "about_facts": [
     "32 yıllık rehberlik deneyimi",
     "Lisanslı profesyonel rehber",
     "İngilizce · Almanca · Türkçe · Çince rehberlik",
     "Rehberler Odası Kurucu Delegesi"
   ],
   "reviews_title": "Misafirlerimiz Ne Diyor?",
   "view_on": "{platform} üzerinde gör",
   "guide_short": "Rehberiniz",
   "stats": [
     "4,7 / 5 · TripAdvisor'da 58 yorum",
     "5,0 · Ayasofya Özel Turu: Viator'da 25 yorum",
     "Viator Mükemmellik Rozeti (Badge of Excellence)",
     "4,86 · Topkapı Turu: Airbnb'de 36 yorum"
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
   "meeting": "Her gün 09:00–17:00 arasında Sultanahmet'teki Four Seasons Hotel Istanbul'un önündeyiz: Tevkifhane Sk. No:1. Ayasofya'ya da Sultanahmet Camii'ne de buradan birkaç dakika yürürsünüz.",
   "meeting_label": "Buluşma Noktası",
   "discover_label": "İstanbul'u Keşfet",
   "phone_label": "WhatsApp / Telefon",
   "email_label": "E-posta",
   "instagram_label": "İstanbul Tarihî Yarımada bilgi hesabı",
   "footer_line": "BYZIST, İstanbul'da Bizans ve Osmanlı turları. Oligarch Tour tarafından işletilmektedir, TÜRSAB Belge No: 14998.",
   "spelling_line": "BYZIST, B-Y-Z-I-S-T diye yazılır.",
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
   "night_badge": "Haziran – Eylül · Rezervasyon henüz yapılamıyor: Haziran'da başlıyor",
   "request_badge": "Fiyatı sorunuz",
   "food_block_line": "3 saatlik blok · tadım paketi +{price} {pp}",
   "food_block_short": "Tur saatinizden 3 saatlik blok",
   "food_pkg_title": "Tadım paketi",
   "food_pkg_line": "Gidiş dönüş vapur ve rota üzerindeki bütün tadımlar: baharatlar ve otlar, kuru meyveler ve kuruyemişler, lokum, yerli peynirler, şarküteri etleri, turşu balıkları, turşular, mevsim meyveleri ve kapanışta bir Türk kahvesi.",
   "food_own_line": "Paket olmazsa tadımlıkları her durakta kendiniz alır, orada ödersiniz.",
   "your_email": "E-postanız",
   "who_is": "Ergin Karakoyun Kimdir?",
   "tabii_title": "TRT tabii'de yer aldı",
   "tabii_text": "Ergin, TRT'nin tabii dizisi 'Like a Dream: Istanbul'da da yer alıyor; misafirler en çok bunu soruyor. Ayrıntısı için resme dokunun.",
   "tabii_bts": "Kamera arkası, Ergin 7. bölümde, Büyükada",
   "tabii_watch": "tabii'de izle",
   "tabii_modal_text": "Ergin, TRT'nin tabii dizisi 'Like a Dream: Istanbul'un 7. bölümünde (Büyükada) yer alıyor. İzleme tabii üzerinden, buton dizinin tabii sayfasını açar.",
   "chan_kicker": "EN İYİ WHATSAPP KANALI",
   "chan_sub": "İstanbul'un Tarihi Yarımadası'ndan güncel bilgiler.",
   "chan_btn": "Kanalı takip et",
   "chan_headline": "İSTANBUL'U KEŞFETMEDEN ÖNCE TAKİP EDİN!",
   "chan_intro": "İstanbul gezinizi planlarken ihtiyacınız olan güncel bilgiler burada:",
   "chan_items": ["Müzeler ve camiler", "Ziyaret saatleri ve giriş bilgileri", "Geçici kapanışlar", "Resmî duyurular", "Tarihi Yarımada'dan güncel haberler"],
   "chan_tag": "TAKİP EDİN • GÜNCEL KALIN • PAYLAŞIN",
   "tursab_text": "Tüm turlar, TÜRSAB, Türkiye Seyahat Acentaları Birliği üyesi Oligarch Tour tarafından düzenlenmektedir. Belge No: 14998.",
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
   "Экскурсии на английском · немецком · турецком · 中文",
   "Делегат-основатель Палаты гидов Турции"
  ],
  "about_paras": [
   "Эргин Каракоюн: лицензированный профессиональный гид, который уже 32 года работает в Старом городе Стамбула. Он делегат-основатель Палаты гидов Турции, а его специализация: наследие Византии и Османской империи, Айя-София, дворец Топкапы и весь район Султанахмет.",
   "Эргин сам проводит экскурсии на английском, немецком, турецком и китайском. Его коллеги, лицензированные гиды, вместе с ним покрывают девять языков, и каждый тур ведёт именно лицензированный гид."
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
  "booking_note": "Карта для онлайн-оплаты не нужна. Бронирование откроется в WhatsApp уже со всеми данными, Эргин подтвердит его лично, а депозит вы согласуете с ним прямо там.",
  "cc_nomatch": "Нет совпадений",
  "cc_search": "Поиск страны или кода",
  "chan_btn": "Подписаться на канал",
  "chan_headline": "ПОДПИШИТЕСЬ ПЕРЕД ПОЕЗДКОЙ В СТАМБУЛ!",
  "chan_intro": "Здесь собрано всё актуальное, что пригодится при планировании поездки в Стамбул:",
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
  "covered_full_day": "Уже есть в вашем маршруте на 6 часов",
  "date": "Дата",
  "deposit": "Депозит для подтверждения (25%)",
  "details_link": "Подробнее",
  "discover_label": "Открыть Стамбул",
  "discover_sub": "Эргин Каракоюн, лицензированный специалист по наследию · С 1995 года",
  "discover_title": "Познакомьтесь с вашим гидом",
  "duration": "Продолжительность",
  "email_label": "Email",
  "empty_cart": "В бронировании пока пусто. Добавьте тур, чтобы начать.",
  "facts": "Полезно знать",
  "footer_form": "Форма связи",
  "footer_line": "BYZIST, туры по Византии и Османской империи в Стамбуле. Организатор: Oligarch Tour, лицензия TÜRSAB № 14998.",
  "spelling_line": "BYZIST пишется так: B-Y-Z-I-S-T.",
  "form_error": "К сожалению, отправка не удалась. Пожалуйста, попробуйте ещё раз.",
  "form_msg": "Ваше сообщение",
  "form_name": "Ваше имя",
  "form_note": "Доставляется по email: WhatsApp не нужен.",
  "form_reach": "Ваш телефон или email",
  "form_send": "Отправить сообщение",
  "form_sending": "Отправка…",
  "form_sent": "Спасибо, ваше сообщение отправлено. Эргин ответит по указанным вами контактам.",
  "form_sub": "Напишите сообщение, оно придёт напрямую Эргину. Его email нигде не показывается.",
  "form_title": "Написать Эргину",
  "free": "Бесплатно",
  "free_word": "Бесплатно",
  "full_details": "Все детали",
  "fullday_note": "Эти остановки можно организовать внутри выбранного вами частного тура на 3 или 6 часов.",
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
  "hero_price": "Выберите маршрут: 3 часа за {fee3} или 6 часов за {fee6} за частную группу до 8 человек.",
  "hero_title": "Откройте Стамбул с Эргином Каракоюном",
  "hero_topline": "От Византии до Стамбула: BYZIST",
  "included": "Включено",
  "instagram_label": "Информационный аккаунт исторического полуострова Стамбула",
  "items_in_booking": "в вашем бронировании",
  "legal_line": "Бронируйте напрямую здесь и получайте подтверждение лично в WhatsApp.",
  "meeting": "Нас можно найти каждый день с 09:00 до 17:00 перед отелем Four Seasons Istanbul в Султанахмете, ул. Tevkifhane Sk. No:1. Это сердце Старого города, в нескольких минутах от Айя-Софии и Голубой мечети.",
  "meeting_label": "Место встречи",
  "menu_hint": "Сначала выберите дату тура, число гостей и язык, потом добавляйте туры ниже. Цены билетов посчитаются автоматически.",
  "menu_word": "Меню",
  "nav_about": "Ваш гид",
  "nav_press": "Пресса",
  "nav_contact": "Контакты",
  "nav_reviews": "Отзывы",
  "nav_tours": "Туры",
  "night_badge": "Июнь – сентябрь · Бронирование пока закрыто: начало в июне",
  "request_badge": "Цена по запросу",
  "food_block_line": "Блок на 3 часа · дегустационный пакет +{price} {pp}",
  "food_block_short": "Блок на 3 часа из времени вашего тура",
  "food_pkg_title": "Дегустационный пакет",
  "food_pkg_line": "Паром туда и обратно и все дегустации по маршруту: травы и специи, сухофрукты и орехи, рахат-лукум, местные сыры, вяленое мясо, маринованная рыба, соленья, сезонные фрукты и турецкий кофе в завершение.",
  "food_own_line": "Без пакета дегустации вы покупаете сами на каждой остановке и платите на месте.",
  "your_email": "Ваша эл. почта",
  "not_included": "Не включено",
  "per_group": "/ группа",
  "per_person": "/ человек",
  "phone_label": "WhatsApp / Телефон",
  "plus_per_person": "+ {p} / человек",
  "price_from": "от",
  "quotes": [
   [
    "Эргин: замечательный гид, который очень много знает. С ним было интересно, и он был к нам внимателен.",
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
   "5,0 · Частный тур по Айя-Софии: 25 отзывов на Viator",
   "Знак отличия Viator",
   "4,86 · Тур по Топкапы: 36 отзывов на Airbnb"
  ],
  "tabii_bts": "За кулисами: Эргин в 7-й серии, Бююкада",
  "tabii_modal_text": "Эргин появляется в 7-й серии (Бююкада) сериала TRT tabii «Like a Dream: Istanbul». Просмотр идёт на tabii, кнопка открывает страницу сериала там.",
  "tabii_text": "Эргин появляется в сериале TRT tabii «Like a Dream: Istanbul», и гости постоянно его об этом спрашивают. Нажмите на картинку, чтобы посмотреть подробнее прямо здесь.",
  "tabii_title": "Как видели на TRT tabii",
  "tabii_watch": "Смотреть на tabii",
  "tickets_available": "Доступны билеты без очереди",
  "tickets_word": "билет",
  "tier_label": "Класс яхты",
  "tier_luxury": "Яхта класса люкс: €700 (2 часа, напитки включены)",
  "tier_standard": "Стандартная яхта: €500 (2 часа)",
  "total": "Итого",
  "tour_lang": "Язык тура",
  "tours_sub": "Выберите маршрут, затем забронируйте 3 или 6 часов для вашей частной группы до 8 человек. Нужны входные билеты? Добавьте их при бронировании, цена считается с человека, и это всегда билет без очереди: обычная цена плюс €2,50.",
  "tours_title": "Туры по Стамбулу",
  "tursab_text": "Все туры организует Oligarch Tour, член TÜRSAB, Ассоциации турецких туристических агентств. Лицензия № 14998.",
  "view_booking": "Смотреть бронирование",
  "view_on": "Смотреть на {platform}",
  "who_is": "Кто такой Эргин Каракоюн?",
  "why": [
   [
    "Бронируйте напрямую: без комиссии платформ",
    "Вы бронируете напрямую у гида, а не через торговую площадку. Видите цену, её и платите."
   ],
   [
    "Личное подтверждение в WhatsApp",
    "Каждое бронирование приходит Эргину в WhatsApp. Он сам его подтверждает и сам встречает вас в условленном месте."
   ],
   [
    "Лицензия и местный опыт",
    "Лицензированный профессиональный гид и делегат-основатель Палаты гидов Турции. Организатор: Oligarch Tour, лицензия туристического агентства TÜRSAB № 14998."
   ]
  ],
  "why_title": "Почему бронировать напрямую",
  "your_booking": "Ваше бронирование",
  "your_name": "Ваше имя",
  "your_phone": "Ваш телефон / WhatsApp"
 },
 "fr": {
  "about_facts": [
   "32 ans de guidage",
   "Guide professionnel agréé",
   "Guide en English · Deutsch · Türkçe · 中文",
   "Délégué fondateur, Chambre des guides de Turquie"
  ],
  "about_paras": [
   "Ergin Karakoyun est un guide touristique professionnel agréé qui travaille dans la vieille ville d'Istanbul depuis 32 ans. Il est délégué fondateur de la Chambre des guides de Turquie et se spécialise dans le patrimoine byzantin et ottoman, Sainte-Sophie, le palais de Topkapi et le quartier de Sultanahmet.",
   "Ergin guide personnellement en anglais, en allemand, en turc et en chinois. Ses confrères guides indépendants couvrent neuf langues au total, et chaque visite est menée par un guide agréé."
  ],
  "about_title": "Votre guide : Ergin Karakoyun",
  "add": "Ajouter",
  "add_another": "Ajouter une autre visite",
  "add_other": "Ajouter aussi une autre visite",
  "add_ticket": "Ajouter les billets d'entrée",
  "add_to_booking": "Ajouter à la réservation",
  "added": "Ajouté ✓",
  "badge": "Badge d'excellence",
  "book_now": "Réserver",
  "booking": "Réservation",
  "booking_note": "Aucun paiement par carte en ligne. Votre réservation s'ouvre dans WhatsApp avec tout déjà rempli, Ergin confirme personnellement, et l'acompte s'arrange avec lui là-bas.",
  "cc_nomatch": "Aucun résultat",
  "cc_search": "Rechercher un pays ou un indicatif",
  "chan_btn": "Suivre la chaîne",
  "chan_headline": "SUIVEZ AVANT D'EXPLORER ISTANBUL !",
  "chan_intro": "Les informations à jour dont vous avez besoin pour préparer votre voyage à Istanbul sont ici :",
  "chan_items": [
   "Musées et mosquées",
   "Horaires de visite et informations d'entrée",
   "Fermetures temporaires",
   "Annonces officielles",
   "Dernières nouvelles de la péninsule historique"
  ],
  "chan_kicker": "MEILLEURE CHAÎNE WHATSAPP",
  "chan_sub": "Des informations à jour depuis la péninsule historique d'Istanbul.",
  "chan_tag": "SUIVRE • RESTER À JOUR • PARTAGER",
  "choose_tour": "Choisir une visite",
  "confirm": "Confirmer la réservation via WhatsApp",
  "contact_title": "Contact et point de rendez-vous",
  "covered_full_day": "Déjà dans votre parcours de 6 heures",
  "date": "Date",
  "deposit": "Acompte pour confirmer (25 %)",
  "details_link": "Voir les détails",
  "discover_label": "Découvrir Istanbul",
  "discover_sub": "Ergin Karakoyun, guide agréé spécialiste du patrimoine · Depuis 1995",
  "discover_title": "Rencontrez votre guide",
  "duration": "Durée",
  "email_label": "E-mail",
  "empty_cart": "Votre réservation est vide. Ajoutez une visite pour commencer.",
  "facts": "Bon à savoir",
  "footer_form": "Formulaire de contact",
  "footer_line": "BYZIST, visites byzantines et ottomanes à Istanbul. Exploité par Oligarch Tour, licence TÜRSAB n° 14998.",
  "spelling_line": "BYZIST s'écrit B-Y-Z-I-S-T.",
  "form_error": "Désolé, l'envoi a échoué. Veuillez réessayer.",
  "form_msg": "Votre message",
  "form_name": "Votre nom",
  "form_note": "Envoyé par e-mail : pas besoin de WhatsApp.",
  "form_reach": "Votre téléphone ou votre e-mail",
  "form_send": "Envoyer le message",
  "form_sending": "Envoi…",
  "form_sent": "Merci, votre message a été envoyé. Ergin répondra au contact que vous avez indiqué.",
  "form_sub": "Envoyez un message, il arrive directement à Ergin. Son adresse e-mail n'est jamais affichée.",
  "form_title": "Contacter Ergin",
  "free": "Gratuit",
  "free_word": "Gratuit",
  "full_details": "Tous les détails",
  "fullday_note": "Ces étapes peuvent être organisées dans la visite privée de 3 ou 6 heures que vous choisissez.",
  "group_size": "Groupe",
  "grp_bosphorus": "Bosphore",
  "grp_byzantine": "Istanbul byzantine",
  "grp_fullday": "Istanbul en une journée",
  "grp_ottoman": "Istanbul ottomane",
  "grp_shopping": "Shopping et artisanat",
  "guests": "Participants",
  "guide_short": "Votre guide",
  "hero_kicker": "BYZIST · Vieille ville d'Istanbul",
  "hero_sub": "32 ans d'expérience. Une ville. Un guide.",
  "hero_price": "Choisissez votre parcours : 3 heures pour {fee3} ou 6 heures pour {fee6} par groupe privé jusqu’à 8 personnes.",
  "hero_title": "Découvrez Istanbul avec Ergin Karakoyun",
  "hero_topline": "De Byzance à Istanbul : BYZIST",
  "included": "Inclus",
  "instagram_label": "Compte d'info sur la péninsule historique d'Istanbul",
  "items_in_booking": "dans votre réservation",
  "legal_line": "Réservez ici en direct et recevez votre confirmation personnellement sur WhatsApp.",
  "meeting": "Vous nous trouverez tous les jours, de 09:00 à 17:00, devant l'hôtel Four Seasons Istanbul à Sultanahmet, Tevkifhane Sk. No:1, à quelques minutes de Sainte-Sophie et de la Mosquée bleue.",
  "meeting_label": "Point de rendez-vous",
  "menu_hint": "Choisissez d'abord : la date de la visite, le nombre de participants et la langue de la visite, puis ajoutez vos visites ci-dessous. Les prix des billets sont calculés automatiquement.",
  "menu_word": "Menu",
  "nav_about": "Votre guide",
  "nav_press": "Presse",
  "nav_contact": "Contact",
  "nav_reviews": "Avis",
  "nav_tours": "Visites",
  "night_badge": "Juin – septembre · Réservations pas encore ouvertes : ouverture en juin",
  "request_badge": "Prix sur demande",
  "food_block_line": "Bloc de 3 heures · forfait dégustation +{price} {pp}",
  "food_block_short": "Bloc de 3 heures sur le temps de votre visite",
  "food_pkg_title": "Forfait dégustation",
  "food_pkg_line": "Le ferry aller-retour et toutes les dégustations du parcours : herbes et épices, fruits secs et noix, loukoums, fromages du pays, charcuteries, poissons marinés, pickles, fruits de saison, et un café turc pour finir.",
  "food_own_line": "Sans le forfait, vous achetez vos dégustations à chaque arrêt et vous payez sur place.",
  "your_email": "Votre e-mail",
  "not_included": "Non inclus",
  "per_group": "/ groupe",
  "per_person": "/ personne",
  "phone_label": "WhatsApp / Téléphone",
  "plus_per_person": "+ {p} / personne",
  "price_from": "à partir de",
  "quotes": [
   [
    "Ergin était un guide merveilleux et très savant. Il était aussi très divertissant et arrangeant.",
    "Avis de visiteur, TripAdvisor"
   ],
   [
    "Impressionne par ses incroyables connaissances historiques et son esprit.",
    "Avis de visiteur, TripAdvisor"
   ]
  ],
  "remainder": "À régler le jour même",
  "remove": "Retirer",
  "reviews_title": "Ce que disent les visiteurs",
  "reviews_word": "avis",
  "sec_more": "Palais de Topkapi et journées privées",
  "sec_popular": "Les plus populaires",
  "see_tours": "Voir les visites",
  "select_details": "Veuillez choisir les détails de votre visite",
  "skip_add": "Ajouter le billet coupe-file",
  "skip_note": "Billets coupe-file uniquement : prix normal + €2,50 par billet.",
  "start_booking": "Rechercher",
  "stats": [
   "4,7 / 5 · 58 avis sur TripAdvisor",
   "5,0 · Visite privée de Sainte-Sophie : 25 avis sur Viator",
   "Badge d'excellence Viator",
   "4,86 · Visite de Topkapi : 36 avis sur Airbnb"
  ],
  "tabii_bts": "Dans les coulisses : Ergin dans l'épisode 7, Büyükada",
  "tabii_modal_text": "Ergin apparaît dans l'épisode 7 (Büyükada) de la série tabii de TRT « Like a Dream: Istanbul ». Le visionnage se fait sur tabii, le bouton ouvre la page de la série là-bas.",
  "tabii_text": "Ergin apparaît dans la série tabii de TRT « Like a Dream: Istanbul » : les visiteurs lui en parlent tout le temps. Touchez l'image pour en voir plus, ici même.",
  "tabii_title": "Vu sur TRT tabii",
  "tabii_watch": "Regarder sur tabii",
  "tickets_available": "Billets coupe-file disponibles",
  "tickets_word": "billet",
  "tier_label": "Classe de yacht",
  "tier_luxury": "Yacht de luxe : €700 (2 h, boissons incluses)",
  "tier_standard": "Yacht standard : €500 (2 h)",
  "total": "Total",
  "tour_lang": "Langue de la visite",
  "tours_sub": "Choisissez votre parcours, puis réservez 3 ou 6 heures pour votre groupe privé jusqu’à 8 personnes. Il vous faut des billets d’entrée ? Ajoutez-les par personne lors de la réservation, toujours le billet coupe-file au prix normal + €2,50.",
  "tours_title": "Visites d'Istanbul",
  "tursab_text": "Toutes les visites sont exploitées par Oligarch Tour, membre de TÜRSAB, l'Association des agences de voyage turques. Licence n° 14998.",
  "view_booking": "Voir la réservation",
  "view_on": "Voir sur {platform}",
  "who_is": "Qui est Ergin Karakoyun ?",
  "why": [
   [
    "Réservez en direct : aucune commission de plateforme",
    "Vous réservez auprès du guide lui-même, pas d'une place de marché. Le prix que vous voyez est le prix que vous payez."
   ],
   [
    "Confirmé personnellement sur WhatsApp",
    "Chaque réservation arrive sur le WhatsApp d'Ergin. Il la confirme lui-même et vous retrouve au point de rendez-vous."
   ],
   [
    "Agréé et local",
    "Un guide professionnel agréé et délégué fondateur de la Chambre des guides de Turquie. Exploité par Oligarch Tour, agence de voyage TÜRSAB, licence n° 14998."
   ]
  ],
  "why_title": "Pourquoi réserver en direct",
  "your_booking": "Votre réservation",
  "your_name": "Votre nom",
  "your_phone": "Votre téléphone / WhatsApp"
 }
};
export const TRUST: Record<Locale, [string, string, (string | null)?, [string, string[]][]?][]> = {"en":[["4.7 / 5","TripAdvisor · 58 reviews","/img/logo-tripadvisor.svg"],["Badge of Excellence","Viator","/img/logo-viator.png"],["4.86","Airbnb · 36 reviews","/img/logo-airbnb.svg"],["Licensed","Professional tourist guide","/img/logo-iro.png"],["Founding Delegate","Chamber of Turkey Guides","/img/logo-tureb.png"],["32 Years","of Experience","/img/icon-medal.svg"],["Official · 6 Languages","German · English · Chinese · Russian · Turkish · French",null,[["German",["de"]],["English",["us"]],["Chinese",["zh"]],["Russian",["ru"]],["Turkish",["tr"]],["French",["fr"]]]]],"de":[["4,7 / 5","TripAdvisor · 58 Bewertungen","/img/logo-tripadvisor.svg"],["Badge of Excellence","Viator","/img/logo-viator.png"],["4,86","Airbnb · 36 Bewertungen","/img/logo-airbnb.svg"],["Lizenziert","Lizenzierter Guide","/img/logo-iro.png"],["Gründungsdelegierter","Kammer der türkischen Guides","/img/logo-tureb.png"],["32 Jahre","Erfahrung","/img/icon-medal.svg"],["Offiziell · 6 Sprachen","Deutsch · Englisch · Chinesisch · Russisch · Türkisch · Französisch",null,[["Deutsch",["de"]],["Englisch",["us"]],["Chinesisch",["zh"]],["Russisch",["ru"]],["Türkisch",["tr"]],["Französisch",["fr"]]]]],"zh":[["4.7 / 5","TripAdvisor · 58 条评价","/img/logo-tripadvisor.svg"],["卓越徽章","Viator","/img/logo-viator.png"],["4.86","Airbnb · 36 条评价","/img/logo-airbnb.svg"],["持证导游","专业旅游导游","/img/logo-iro.png"],["创始代表","土耳其导游协会","/img/logo-tureb.png"],["32 年","经验","/img/icon-medal.svg"],["官方 · 6 种语言","德语 · 英语 · 中文 · 俄语 · 土耳其语 · 法语",null,[["德语",["de"]],["英语",["us"]],["中文",["zh"]],["俄语",["ru"]],["土耳其语",["tr"]],["法语",["fr"]]]]],"tr":[["4,7 / 5","TripAdvisor · 58 yorum","/img/logo-tripadvisor.svg"],["Mükemmellik Rozeti","Viator","/img/logo-viator.png"],["4,86","Airbnb · 36 yorum","/img/logo-airbnb.svg"],["Lisanslı","Profesyonel Turist Rehberi","/img/logo-iro.png"],["Kurucu Delege","Türkiye Rehberler Odası","/img/logo-tureb.png"],["32 Yıllık","Deneyim","/img/icon-medal.svg"],["Resmî · 6 Dil","Almanca · İngilizce · Çince · Rusça · Türkçe · Fransızca",null,[["Almanca",["de"]],["İngilizce",["us"]],["Çince",["zh"]],["Rusça",["ru"]],["Türkçe",["tr"]],["Fransızca",["fr"]]]]],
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
  "Официально · 6 языков",
  "Немецкий · Английский · Китайский · Русский · Турецкий · Французский",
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
   ],
   [
    "Французский",
    [
     "fr"
    ]
   ]
  ]
 ]
],
"fr": [
 [
  "4,7 / 5",
  "TripAdvisor · 58 avis",
  "/img/logo-tripadvisor.svg"
 ],
 [
  "Badge d'excellence",
  "Viator",
  "/img/logo-viator.png"
 ],
 [
  "4,86",
  "Airbnb · 36 avis",
  "/img/logo-airbnb.svg"
 ],
 [
  "Agréé",
  "Guide touristique professionnel",
  "/img/logo-iro.png"
 ],
 [
  "Délégué fondateur",
  "Chambre des guides de Turquie",
  "/img/logo-tureb.png"
 ],
 [
  "32 ans",
  "d'expérience",
  "/img/icon-medal.svg"
 ],
 [
  "Officiel · 6 langues",
  "Allemand · Anglais · Chinois · Russe · Turc · Français",
  null,
  [
   [
    "Allemand",
    [
     "de"
    ]
   ],
   [
    "Anglais",
    [
     "us"
    ]
   ],
   [
    "Chinois",
    [
     "zh"
    ]
   ],
   [
    "Russe",
    [
     "ru"
    ]
   ],
   [
    "Turc",
    [
     "tr"
    ]
   ],
   [
    "Français",
    [
     "fr"
    ]
   ]
  ]
 ]
]};
export const TRUST_NOTE: Record<Locale, string> = {
  en: 'Russian and French tours are led by guides Ergin personally chooses.',
  de: 'Touren auf Russisch und Französisch werden von Guides geleitet, die Ergin persönlich auswählt.',
  zh: '俄语和法语团由 Ergin 亲自挑选的导游带领。',
  tr: 'Rusça ve Fransızca turlar, Ergin’in bizzat seçtiği rehberler tarafından yapılır.',
  ru: 'Туры на русском и французском языках ведут гиды, которых Эргин выбирает лично.',
  fr: 'Les visites en russe et en français sont menées par des guides qu’Ergin choisit personnellement.',
};
export const RATINGS: Record<string, any> = {
 "hagia-sophia": {
  "en": "5.0 (25 reviews) · Viator",
  "de": "5,0 (25 Bewertungen) · Viator",
  "zh": "5.0（25 条评价）· Viator",
  "tr": "5,0 (25 yorum) · Viator",
  "ru": "5,0 (25 отзывов) · Viator",
  "fr": "5,0 (25 avis) · Viator"
 },
 "topkapi-palace": {
  "en": "4.86 (36 reviews) · Airbnb",
  "de": "4,86 (36 Bewertungen) · Airbnb",
  "zh": "4.86（36 条评价）· Airbnb",
  "tr": "4,86 (36 yorum) · Airbnb",
  "ru": "4,86 (36 отзывов) · Airbnb",
  "fr": "4,86 (36 avis) · Airbnb"
 },
 "basilica-cistern": {
  "en": "4.7 (58 reviews) · TripAdvisor",
  "de": "4,7 (58 Bewertungen) · TripAdvisor",
  "zh": "4.7（58 条评价）· TripAdvisor",
  "tr": "4,7 (58 yorum) · TripAdvisor",
  "ru": "4,7 (58 отзывов) · TripAdvisor",
  "fr": "4,7 (58 avis) · TripAdvisor"
 },
 "sultanahmet-hippodrome": {
  "en": "4.7 (58 reviews) · TripAdvisor",
  "de": "4,7 (58 Bewertungen) · TripAdvisor",
  "zh": "4.7（58 条评价）· TripAdvisor",
  "tr": "4,7 (58 yorum) · TripAdvisor",
  "ru": "4,7 (58 отзывов) · TripAdvisor",
  "fr": "4,7 (58 avis) · TripAdvisor"
 },
 "full-day-istanbul": {
  "en": "4.7 (58 reviews) · TripAdvisor",
  "de": "4,7 (58 Bewertungen) · TripAdvisor",
  "zh": "4.7（58 条评价）· TripAdvisor",
  "tr": "4,7 (58 yorum) · TripAdvisor",
  "ru": "4,7 (58 отзывов) · TripAdvisor",
  "fr": "4,7 (58 avis) · TripAdvisor"
 },
 "half-day-istanbul": {
  "en": "4.7 (58 reviews) · TripAdvisor",
  "de": "4,7 (58 Bewertungen) · TripAdvisor",
  "zh": "4.7（58 条评价）· TripAdvisor",
  "tr": "4,7 (58 yorum) · TripAdvisor",
  "ru": "4,7 (58 отзывов) · TripAdvisor",
  "fr": "4,7 (58 avis) · TripAdvisor"
 },
 "bazaars-tour": {
  "en": "4.7 (58 reviews) · TripAdvisor",
  "de": "4,7 (58 Bewertungen) · TripAdvisor",
  "zh": "4.7（58 条评价）· TripAdvisor",
  "tr": "4,7 (58 yorum) · TripAdvisor",
  "ru": "4,7 (58 отзывов) · TripAdvisor",
  "fr": "4,7 (58 avis) · TripAdvisor"
 },
 "bosphorus-yacht": {
  "en": "4.7 (58 reviews) · TripAdvisor",
  "de": "4,7 (58 Bewertungen) · TripAdvisor",
  "zh": "4.7（58 条评价）· TripAdvisor",
  "tr": "4,7 (58 yorum) · TripAdvisor",
  "ru": "4,7 (58 отзывов) · TripAdvisor",
  "fr": "4,7 (58 avis) · TripAdvisor"
 },
 "traditional-handicrafts": {
  "en": "4.7 (58 reviews) · TripAdvisor",
  "de": "4,7 (58 Bewertungen) · TripAdvisor",
  "zh": "4.7（58 条评价）· TripAdvisor",
  "tr": "4,7 (58 yorum) · TripAdvisor",
  "ru": "4,7 (58 отзывов) · TripAdvisor",
  "fr": "4,7 (58 avis) · TripAdvisor"
 }
};
export const MEETING_DEFAULT: Record<Locale, string> = {"en": "In front of the Four Seasons Hotel, Tevkifhane Sk. No:1, Sultanahmet", "de": "Vor dem Four Seasons Hotel, Tevkifhane Sk. Nr. 1, Sultanahmet", "zh": "四季酒店门前，Tevkifhane Sk. No:1, Sultanahmet", "tr": "Four Seasons Hotel önü, Tevkifhane Sk. No:1, Sultanahmet",
"ru": "Перед отелем Four Seasons, ул. Tevkifhane Sk. No:1, Султанахмет",
"fr": "Devant l'hôtel Four Seasons, Tevkifhane Sk. No:1, Sultanahmet"};
export const MEETING_OVERRIDE: Record<string, Record<Locale, string>> = {
  'bosphorus-yacht': {
    en: 'Yacht departure: Cibali, Kadir Has Üniversitesi, Haliç (Golden Horn). Hotel pickup by yacht available as an extra.',
    de: 'Abfahrt der Yacht: Cibali, Kadir Has Üniversitesi, Haliç (Goldenes Horn). Abholung am Hotel durch die Yacht als Extra möglich.',
    zh: '游艇出发点：Cibali, Kadir Has Üniversitesi, Haliç（金角湾）。游艇到酒店接您为附加服务。',
    tr: 'Yat kalkış noktası: Cibali, Kadir Has Üniversitesi, Haliç. Teknenin otelden alması ek hizmettir.',
    ru: 'Отправление яхты: Cibali, Kadir Has Üniversitesi, Haliç (Золотой Рог). Яхта может забрать вас из отеля как дополнительная услуга.',
    fr: "Départ du yacht : Cibali, Kadir Has Üniversitesi, Haliç (Corne d'Or). Le yacht peut venir vous chercher à votre hôtel en supplément.",
  },
};
export const TOUR_GALLERY: Record<string, string[]> = {
  'hagia-sophia': ['tour-hs-guided.webp', 'gal-hs-mosaic1.webp', 'gal-hs-mosaic2.webp', 'tour-hs-private.webp'],
  'basilica-cistern': ['tour-cistern.webp', 'gal-cistern-columns.webp', 'gal-cistern-medusa.webp'],
  'sultanahmet-hippodrome': ['tour-bluemosque.webp', 'gal-hippodrome-obelisk.webp'],
  'topkapi-palace': ['tour-topkapi-private.webp', 'gal-topkapi-gate.webp', 'tour-topkapi-night.webp'],
  'topkapi-night': ['night-gate-dusk.webp', 'night-tour-2.webp', 'night-tour-3.webp', 'night-tour-4.webp', 'night-tour-5.webp', 'night-tour-6.webp', 'night-harem-canopy.webp', 'night-kizlar-agasi.webp', 'night-kitchen.webp', 'night-model-gate.webp', 'night-treasury-pistols.webp', 'night-nadir-throne.webp', 'night-sacred-relics.webp', 'tour-topkapi-night.webp', 'tour-topkapi-private.webp'],
  'bazaars-tour': ['bazaar-rooftop-ergin.webp', 'tour-bazaars.webp', 'bazaar-rooftops-view.webp', 'grand-bazaar-gate.webp', 'bazaar-gold-window.webp', 'bazaar-gold-bangles.webp', 'gal-bazaar-gold.webp', 'bazaar-lokum-shop.webp', 'spice-bazaar-arcade.webp', 'spice-bazaar-haremsaray.webp', 'tour-carpet.webp'],
  'food-tour': ['spice-bazaar-arcade.webp', 'di-spices.webp', 'bazaar-lokum-shop.webp', 'guide-bosphorus-ferry.webp', 'di-turkish-delight.webp', 'spice-bazaar-haremsaray.webp'],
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
      "fr": "Le yacht privé Boat Bosphorus sur le Bosphore, devant la forteresse de Rumeli, Istanbul"
    },
    'yacht-aerial.webp': {
      en: 'Aerial view of the private yacht Boat Bosphorus cruising the Bosphorus, Istanbul',
      de: 'Luftaufnahme der Privatyacht Boat Bosphorus auf dem Bosporus, Istanbul',
      zh: '俯瞰私人游艇 Boat Bosphorus 号航行于博斯普鲁斯海峡，伊斯坦布尔',
      tr: "Özel yat Boat Bosphorus'un İstanbul Boğazı'nda havadan görünümü",
      ru: 'Вид сверху на частную яхту Boat Bosphorus, идущую по Босфору, Стамбул',
      "fr": "Vue aérienne du yacht privé Boat Bosphorus naviguant sur le Bosphore, Istanbul"
    },
    'yacht-kucuksu.webp': {
      en: 'The yacht Boat Bosphorus passing Küçüksu Pavilion on the Asian shore of the Bosphorus',
      de: 'Die Yacht Boat Bosphorus fährt am Küçüksu-Pavillon am asiatischen Ufer des Bosporus vorbei',
      zh: '游艇 Boat Bosphorus 号驶过博斯普鲁斯海峡亚洲岸边的库曲克苏亭',
      tr: "Boat Bosphorus yatı, Boğaz'ın Anadolu yakasında Küçüksu Kasrı önünden geçerken",
      ru: 'Яхта Boat Bosphorus проходит мимо павильона Кючюксу на азиатском берегу Босфора',
      "fr": "Le yacht Boat Bosphorus passant devant le pavillon de Küçüksu, sur la rive asiatique du Bosphore"
    },
    'yacht-sunset.webp': {
      en: 'Sunset over the Bosphorus from the bow of the yacht Boat Bosphorus',
      de: 'Sonnenuntergang über dem Bosporus vom Bug der Yacht Boat Bosphorus',
      zh: '从 Boat Bosphorus 号游艇船头看博斯普鲁斯海峡的日落',
      tr: "Boat Bosphorus yatının pruvasından Boğaz'da gün batımı",
      ru: 'Закат над Босфором с носа яхты Boat Bosphorus',
      "fr": "Coucher de soleil sur le Bosphore depuis la proue du yacht Boat Bosphorus"
    },
    'yacht-upper-deck.webp': {
      en: 'Upper deck lounge of the private yacht Boat Bosphorus, Bosphorus, Istanbul',
      de: 'Lounge auf dem Oberdeck der Privatyacht Boat Bosphorus, Bosporus, Istanbul',
      zh: '私人游艇 Boat Bosphorus 号的上层甲板休息区，博斯普鲁斯海峡',
      tr: "Özel yat Boat Bosphorus'un üst güverte oturma alanı, İstanbul Boğazı",
      ru: 'Зона отдыха на верхней палубе частной яхты Boat Bosphorus, Босфор, Стамбул',
      "fr": "Salon du pont supérieur du yacht privé Boat Bosphorus, Bosphore, Istanbul"
    },
    'yacht-saloon.webp': {
      en: 'Interior saloon of the private yacht Boat Bosphorus',
      de: 'Innensalon der Privatyacht Boat Bosphorus',
      zh: '私人游艇 Boat Bosphorus 号的室内沙龙',
      tr: "Özel yat Boat Bosphorus'un iç salonu",
      ru: 'Внутренний салон частной яхты Boat Bosphorus',
      "fr": "Salon intérieur du yacht privé Boat Bosphorus"
    },
    'yacht-dining.webp': {
      en: 'Dining area inside the private yacht Boat Bosphorus',
      de: 'Essbereich im Inneren der Privatyacht Boat Bosphorus',
      zh: '私人游艇 Boat Bosphorus 号内的用餐区',
      tr: "Özel yat Boat Bosphorus'un iç yemek alanı",
      ru: 'Обеденная зона внутри частной яхты Boat Bosphorus',
      "fr": "Espace repas à l'intérieur du yacht privé Boat Bosphorus"
    },
    'yacht-night-dinner.webp': {
      en: 'Dinner table set on deck aboard the yacht Boat Bosphorus at night on the Bosphorus',
      de: 'Gedeckter Tisch fürs Abendessen an Deck der Yacht Boat Bosphorus, nachts auf dem Bosporus',
      zh: '夜晚博斯普鲁斯海峡上，Boat Bosphorus 号游艇甲板上布置好的餐桌',
      tr: "Gece Boğaz'da Boat Bosphorus yatının güvertesinde hazırlanmış akşam yemeği masası",
      ru: 'Накрытый к ужину стол на палубе яхты Boat Bosphorus ночью на Босфоре',
      "fr": "Table dressée pour le dîner sur le pont du yacht Boat Bosphorus, la nuit, sur le Bosphore"
    },
    'yacht-aft-deck.webp': {
      en: 'Aft deck seating of the yacht Boat Bosphorus at sunset on the Bosphorus',
      de: 'Sitzbereich am Heck der Yacht Boat Bosphorus bei Sonnenuntergang auf dem Bosporus',
      zh: '日落时分，Boat Bosphorus 号游艇后甲板的座位区，博斯普鲁斯海峡',
      tr: "Gün batımında Boat Bosphorus yatının kıç güverte oturma alanı, Boğaz",
      ru: 'Сидячие места на кормовой палубе яхты Boat Bosphorus на закате, Босфор',
      "fr": "Assises du pont arrière du yacht Boat Bosphorus au coucher du soleil, sur le Bosphore"
    },
    'yacht-flybridge.webp': {
      en: 'Flybridge helm of the private yacht Boat Bosphorus',
      de: 'Steuerstand auf der Flybridge der Privatyacht Boat Bosphorus',
      zh: '私人游艇 Boat Bosphorus 号的飞桥驾驶台',
      tr: "Özel yat Boat Bosphorus'un flybridge dümen mahalli",
      ru: 'Рулевая рубка на флайбридже частной яхты Boat Bosphorus',
      "fr": "Poste de pilotage du flybridge du yacht privé Boat Bosphorus"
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
      "fr": "Bab-ı Selam, la porte de la Salutation au palais de Topkapi, au crépuscule, pendant la visite nocturne"
    },
    'night-harem-canopy.webp': {
      en: 'Canopied bed in the Harem of Topkapi Palace, seen on the night tour',
      de: 'Baldachinbett im Harem des Topkapi-Palastes, zu sehen auf der Nachttour',
      zh: '夜游中所见的托普卡帕宫后宫带华盖的床',
      tr: "Gece turunda görülen Topkapı Sarayı Harem'inde sayvanlı yatak",
      ru: 'Кровать с балдахином в гареме дворца Топкапы во время ночной экскурсии',
      "fr": "Lit à baldaquin dans le Harem du palais de Topkapi, vu pendant la visite nocturne"
    },
    'night-kizlar-agasi.webp': {
      en: 'Figure of the Kızlar Ağası in the Harem of Topkapi Palace, night tour',
      de: 'Figur des Kızlar Ağası im Harem des Topkapi-Palastes, Nachttour',
      zh: '托普卡帕宫后宫中黑人太监总管（Kızlar Ağası）的人像，夜游',
      tr: "Gece turunda Topkapı Sarayı Harem'inde Kızlar Ağası figürü",
      ru: 'Фигура кызлар-аги в гареме дворца Топкапы, ночная экскурсия',
      "fr": "Figure du Kızlar Ağası dans le Harem du palais de Topkapi, visite nocturne"
    },
    'night-kitchen.webp': {
      en: 'Figure in the palace kitchens of Topkapi Palace, seen on the night tour',
      de: 'Figur in den Palastküchen des Topkapi-Palastes, zu sehen auf der Nachttour',
      zh: '夜游中所见的托普卡帕宫宫廷厨房中的人物模型',
      tr: 'Gece turunda görülen Topkapı Sarayı mutfaklarında bir figür',
      ru: 'Фигура в дворцовых кухнях Топкапы во время ночной экскурсии',
      "fr": "Figure dans les cuisines du palais de Topkapi, vue pendant la visite nocturne"
    },
    'night-model-gate.webp': {
      en: 'Scale model of a Topkapi Palace gate, with guide Ergin Karakoyun behind it, on the night tour',
      de: 'Modell eines Tores des Topkapi-Palastes, dahinter Guide Ergin Karakoyun, auf der Nachttour',
      zh: '托普卡帕宫大门的比例模型，其后是导游 Ergin Karakoyun，夜游',
      tr: 'Gece turunda bir Topkapı Sarayı kapısının maketi, arkasında rehber Ergin Karakoyun',
      ru: 'Макет ворот дворца Топкапы, за ним гид Эргин Каракоюн, ночная экскурсия',
      "fr": "Maquette d'une porte du palais de Topkapi, avec le guide Ergin Karakoyun derrière, pendant la visite nocturne"
    },
    'night-treasury-pistols.webp': {
      en: 'Ornate pistols in the Treasury of Topkapi Palace, seen on the night tour',
      de: 'Verzierte Pistolen in der Schatzkammer des Topkapi-Palastes, zu sehen auf der Nachttour',
      zh: '夜游中所见的托普卡帕宫珍宝馆内的华丽手枪',
      tr: 'Gece turunda görülen Topkapı Sarayı Hazine bölümündeki süslü tabancalar',
      ru: 'Украшенные пистолеты в Сокровищнице дворца Топкапы во время ночной экскурсии',
      "fr": "Pistolets ornés dans le Trésor du palais de Topkapi, vus pendant la visite nocturne"
    },
    'night-nadir-throne.webp': {
      en: 'The Nadir Shah throne in the Treasury of Topkapi Palace, seen on the night tour',
      de: 'Der Nadir-Schah-Thron in der Schatzkammer des Topkapi-Palastes, zu sehen auf der Nachttour',
      zh: '夜游中所见的托普卡帕宫珍宝馆内的纳迪尔沙王座',
      tr: 'Gece turunda görülen Topkapı Sarayı Hazine bölümündeki Nadir Şah tahtı',
      ru: 'Трон Надир-шаха в Сокровищнице дворца Топкапы во время ночной экскурсии',
      "fr": "Le trône de Nadir Shah dans le Trésor du palais de Topkapi, vu pendant la visite nocturne"
    },
    'night-sacred-relics.webp': {
      en: 'In the Sacred Relics section of Topkapi Palace during the night tour',
      de: 'In der Abteilung der Heiligen Reliquien des Topkapi-Palastes während der Nachttour',
      zh: '夜游期间的托普卡帕宫圣物展区',
      tr: 'Gece turunda Topkapı Sarayı Kutsal Emanetler bölümünde',
      ru: 'В отделе Священных реликвий дворца Топкапы во время ночной экскурсии',
      "fr": "Dans la section des reliques sacrées du palais de Topkapi, pendant la visite nocturne"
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
      "fr": "Le guide Ergin Karakoyun debout sur les toits du Grand Bazar, Istanbul"
    },
    'bazaar-rooftops-view.webp': {
      en: 'View across the tiled rooftops of the Grand Bazaar, Istanbul',
      de: 'Blick über die Ziegeldächer des Großen Basars, Istanbul',
      zh: '俯瞰大巴扎的瓦片屋顶，伊斯坦布尔',
      tr: "İstanbul Kapalıçarşı'nın kiremit çatılarından görünüm",
      ru: 'Вид на черепичные крыши Гранд-базара, Стамбул',
      "fr": "Vue sur les toits de tuiles du Grand Bazar, Istanbul"
    },
    'grand-bazaar-gate.webp': {
      en: 'One of the historic gates of the Grand Bazaar, Istanbul',
      de: 'Eines der historischen Tore des Großen Basars, Istanbul',
      zh: '大巴扎的历史大门之一，伊斯坦布尔',
      tr: "İstanbul Kapalıçarşı'nın tarihi kapılarından biri",
      ru: 'Одни из исторических ворот Гранд-базара, Стамбул',
      "fr": "L'une des portes historiques du Grand Bazar, Istanbul"
    },
    'bazaar-gold-window.webp': {
      en: 'Gold jewellery in a shop window at the Grand Bazaar, Istanbul',
      de: 'Goldschmuck in einem Schaufenster im Großen Basar, Istanbul',
      zh: '大巴扎一家店铺橱窗里的金饰，伊斯坦布尔',
      tr: "İstanbul Kapalıçarşı'da bir dükkân vitrininde altın takılar",
      ru: 'Золотые украшения в витрине магазина на Гранд-базаре, Стамбул',
      "fr": "Bijoux en or dans la vitrine d'une boutique du Grand Bazar, Istanbul"
    },
    'bazaar-gold-bangles.webp': {
      en: "Gold bangles at a jeweller's in the Grand Bazaar, Istanbul",
      de: 'Goldarmreifen bei einem Juwelier im Großen Basar, Istanbul',
      zh: '大巴扎一家珠宝店里的金手镯，伊斯坦布尔',
      tr: "İstanbul Kapalıçarşı'da bir kuyumcuda altın bilezikler",
      ru: 'Золотые браслеты у ювелира на Гранд-базаре, Стамбул',
      "fr": "Bracelets en or chez un bijoutier du Grand Bazar, Istanbul"
    },
    'bazaar-lokum-shop.webp': {
      en: 'Turkish delight (lokum) on display at a bazaar shop in Istanbul',
      de: 'Türkischer Honig (Lokum) in einem Basargeschäft in Istanbul',
      zh: '伊斯坦布尔一家巴扎店铺里陈列的土耳其软糖（lokum）',
      tr: "İstanbul'da bir çarşı dükkânında sergilenen lokumlar",
      ru: 'Рахат-лукум на витрине базарного магазина в Стамбуле',
      "fr": "Loukoums exposés dans une boutique de bazar à Istanbul"
    },
    'spice-bazaar-arcade.webp': {
      en: 'The vaulted arcade of the Spice Bazaar (Egyptian Bazaar), Istanbul',
      de: 'Die gewölbte Arkade des Gewürzbasars (Ägyptischer Basar), Istanbul',
      zh: '香料巴扎（埃及巴扎）的拱形长廊，伊斯坦布尔',
      tr: "İstanbul Mısır Çarşısı'nın tonozlu galerisi",
      ru: 'Сводчатая аркада Рынка специй (Египетского базара), Стамбул',
      "fr": "La galerie voûtée du Marché aux épices (Bazar égyptien), Istanbul"
    },
    'spice-bazaar-haremsaray.webp': {
      en: 'A shopfront inside the Spice Bazaar (Egyptian Bazaar), Istanbul',
      de: 'Ein Geschäft im Gewürzbasar (Ägyptischer Basar), Istanbul',
      zh: '香料巴扎（埃及巴扎）内的一家店铺，伊斯坦布尔',
      tr: "İstanbul Mısır Çarşısı'nda bir dükkân",
      ru: 'Магазин внутри Рынка специй (Египетского базара), Стамбул',
      "fr": "Une devanture de boutique à l'intérieur du Marché aux épices (Bazar égyptien), Istanbul"
    },
  },
};
export const TOUR_GROUPS: { key: string; ids: string[] }[] = [
  { key: 'grp_fullday', ids: ['full-day-istanbul', 'half-day-istanbul'] },
  { key: 'grp_byzantine', ids: ['hagia-sophia', 'basilica-cistern', 'sultanahmet-hippodrome'] },
  { key: 'grp_ottoman', ids: ['topkapi-palace', 'topkapi-night'] },
  { key: 'grp_shopping', ids: ['bazaars-tour', 'food-tour', 'traditional-handicrafts'] },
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
      'Topkapı Palace became a museum in 1924, and for a hundred years its gates closed before dark. That changed on Saturday, 29 June 2024, when the Presidency of National Palaces opened the palace at night for the first time: two groups, entering at 21:00 and 22:00, walking the courtyards and the Harem under the lights until 23:00.',
      "Ergin Karakoyun guided on that first night. The Ministry of Culture and Tourism's film of the evening, made with SICPA, shows him leading his group through the palace; watch it below. He has run this night tour every season since: in 2025 from 21 June, and in 2026 on Saturdays from 13 June to 19 September, 20:30–22:30, 31,870 visitors across 15 nights.",
      'The night visit has its own ticket, sold separately from the daytime ticket, and the Harem is part of the night route, together with the Divan, the Sacred Relics, the Treasury and the fourth-courtyard terraces. Each group is limited to 300 visitors, which is why the palace feels almost empty.',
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
    natgeoCaption: 'Broadcast on the National Geographic Channel in 1996, Ergin guiding at Topkapı Palace.',
    sources: 'Sources: Presidency of National Palaces (Milli Saraylar) announcements, millisaraylar.gov.tr, information last verified 24 November 2026.',
    meta: "Topkapı Palace Night Tour with the guide of the very first night (29 June 2024): the Harem and Treasury after dark, Saturdays June–September.",
  },
  de: {
    kicker: 'Eine Premiere seit einem Jahrhundert',
    title: 'Die erste Nacht: 29. Juni 2024',
    paras: [
      'Der Topkapi-Palast wurde 1924 zum Museum, und hundert Jahre lang schlossen seine Tore vor Einbruch der Dunkelheit. Das änderte sich am Samstag, dem 29. Juni 2024, als die Verwaltung der Nationalpaläste (Milli Saraylar) den Palast zum ersten Mal nachts öffnete: zwei Gruppen, Einlass um 21:00 und 22:00 Uhr, Höfe und Harem blieben bis 23:00 Uhr beleuchtet geöffnet.',
      'Ergin Karakoyun war in dieser ersten Nacht als Guide dabei. Der Film des Ministeriums für Kultur und Tourismus über jenen Abend, entstanden mit SICPA, zeigt ihn mit seiner Gruppe im Palast, Sie finden ihn unten. Die Nachttour leitet er seitdem in jeder Saison: 2025 ab dem 21. Juni, 2026 samstags vom 13. Juni bis 19. September, 20:30–22:30 Uhr, 31.870 Besucher an 15 Abenden.',
      'Für die Nacht gibt es ein eigenes Ticket, getrennt vom Tagesticket. Der Harem gehört zur Nacht-Route, dazu Divan, Heilige Reliquien, Schatzkammer und die Terrassen des vierten Hofs. Jede Gruppe ist auf 300 Besucher begrenzt, darum wirkt der Palast fast leer.',
    ],
    facts: [
      { k: 'Erste Nacht', v: '29. Juni 2024' },
      { k: 'Saison', v: 'Samstags, Juni–September' },
      { k: 'Einlass', v: 'Zwei Gruppen pro Nacht' },
      { k: 'Ticket', v: 'Eigenes Nachtticket, Harem inklusive' },
    ],
    filmTitle: 'TOPKAPI-PALAST BEI NACHT',
    filmPlay: 'Film der ersten Nacht abspielen',
    filmCaption:
      'Die erste Nachtmuseum-Tour im Topkapi-Palast, gefilmt für das Ministerium für Kultur und Tourismus mit SICPA. Ergin ist ab 0:25 zu sehen.',
    pressNote: 'Beim ersten „Nachtmuseum“-Programm im Topkapı-Palast am 29. Juni 2024 führte Ergin Karakoyun Journalisten und Besucher.',
    natgeoTitle: 'Ergin auf National Geographic, 1996',
    natgeoPlay: 'National-Geographic-Video abspielen',
    natgeoCaption: '1996 im National Geographic Channel ausgestrahlt, Ergin als Guide im Topkapi-Palast.',
    sources: 'Quellen: Mitteilungen der Verwaltung der Nationalpaläste (Milli Saraylar), millisaraylar.gov.tr, Angaben zuletzt geprüft am 24. November 2026.',
    meta: 'Topkapi-Palast bei Nacht, mit dem Guide der allerersten Nacht am 29. Juni 2024: Harem und Schatzkammer nach Einbruch der Dunkelheit, samstags von Juni bis September. Die Nachttour seit der ersten Nacht.',
  },
  zh: {
    kicker: '百年来的首次',
    title: '首次夜间开放：2024 年 6 月 29 日',
    paras: [
      '托普卡帕宫 1924 年成为博物馆。此后一百年，它的大门总在天黑前关上。2024 年 6 月 29 日星期六，宫殿第一次在夜间开放。国家宫殿管理局（Milli Saraylar）当晚开放宫殿，两批参观者分别在 21:00 和 22:00 入场，在灯光下逛庭院和后宫，直到 23:00。',
      'Ergin Karakoyun 是首夜的导游之一。文化和旅游部为当晚拍了影片（与 SICPA 合作），里面有他带团参观宫殿的画面，请在下方观看。此后他每个季节都带这条夜游路线：2025 年从 6 月 21 日开始，2026 年在 6 月 13 日到 9 月 19 日的每个星期六 20:30–22:30，共 15 个夜晚，接待了 31,870 名参观者。',
      '夜间参观用单独的门票，和日间门票分开卖，后宫包含在夜间路线里。路线还包括帝国议会厅、圣物馆、珍宝馆和第四庭院的露台。每组最多 300 人，所以宫里很安静。',
    ],
    facts: [
      { k: '首夜', v: '2024 年 6 月 29 日' },
      { k: '季节', v: '6 月至 9 月的星期六' },
      { k: '入场', v: '每晚两组' },
      { k: '门票', v: '单独的夜间门票，含后宫' },
    ],
    filmTitle: '夜访托普卡帕宫',
    filmPlay: '播放首夜影片',
    filmCaption: '托普卡帕宫首个夜间博物馆之旅，由文化和旅游部与 SICPA 合作拍摄。Ergin 从 0:25 开始出现。',
    pressNote: '2024年6月29日，在托普卡帕宫首个“夜博物馆”项目中，Ergin Karakoyun 为记者和游客带队参观。',
    natgeoTitle: 'Ergin 登上国家地理频道，1996',
    natgeoPlay: '播放国家地理视频',
    natgeoCaption: '1996 年在国家地理频道播出：Ergin 在托普卡帕宫担任导游。',
    sources: '来源：国家宫殿管理局（Milli Saraylar）公告，millisaraylar.gov.tr：信息最后核实于 2026 年 11 月 24 日。',
    meta: '托普卡帕宫夜游：由 2024 年 6 月 29 日首夜的导游带领：夜幕下的后宫与珍宝馆，6 月至 9 月每周六。自首夜以来的原创夜游。',
  },
  tr: {
    kicker: 'Yüzyılda bir ilk',
    title: 'İlk gece: 29 Haziran 2024',
    paras: [
      "Topkapı Sarayı 1924'te müze oldu ve yüz yıl boyunca kapıları hava kararmadan kapandı. Bu, 29 Haziran 2024 Cumartesi günü değişti: Millî Saraylar Başkanlığı sarayı ilk kez gece açtı, 21:00 ve 22:00'de giren iki grup, 23:00'e kadar avluları ve Harem'i ışıklar altında gezdi.",
      "Ergin Karakoyun o ilk gecede rehberlik yaptı, Kültür ve Turizm Bakanlığı'nın o akşama dair filmi (SICPA iş birliğiyle) onu grubunu sarayda gezdirirken gösteriyor; aşağıda izleyebilirsiniz. Bu gece turunu o ilk sezondan beri her sezon yapıyor: 2025'te 21 Haziran'dan itibaren, 2026'da 13 Haziran – 19 Eylül arasında cumartesileri 20:30–22:30, 15 gecede 31.870 ziyaretçi.",
      "Gece ziyareti, gündüz biletinden ayrı satılan kendi biletine sahip ve Harem gece rotasına dahil, Dîvân, Mukaddes Emanetler, Hazine ve dördüncü avlu teraslarıyla birlikte. Her grup 300 ziyaretçiyle sınırlı; sarayın o kadar boş görünmesinin sebebi bu.",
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
    natgeoCaption: "1996'da National Geographic Kanalı'nda yayınlandı: Ergin, Topkapı Sarayı'nda rehberlik yaparken.",
    sources: 'Kaynaklar: Millî Saraylar Başkanlığı duyuruları, millisaraylar.gov.tr. Bilgiler en son 24 Kasım 2026’da kontrol edildi.',
    meta: 'Topkapı Sarayı Gece Turu, ilk gecenin (29 Haziran 2024) rehberiyle, karanlıkta Harem ve Hazine, Haziran–Eylül cumartesileri. İlk geceden beri yapılan orijinal gece turu.',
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
   "meta": "Ночная экскурсия по дворцу Топкапы с гидом самой первой ночи, 29 июня 2024 года. Гарем и Сокровищница после темноты, по субботам с июня по сентябрь. Тот самый первый ночной тур.",
   "natgeoCaption": "Трансляция на канале National Geographic в 1996 году, Эргин проводит экскурсию во дворце Топкапы.",
   "natgeoPlay": "Смотреть видео National Geographic",
   "natgeoTitle": "Эргин на National Geographic, 1996",
   "paras": [
    "Дворец Топкапы стал музеем в 1924 году, и сто лет его ворота закрывались до наступления темноты. Всё изменилось в субботу, 29 июня 2024 года, когда Управление национальных дворцов впервые открыло дворец ночью: две группы, входящие в 21:00 и 22:00, гуляли по дворам и Гарему при свете огней до 23:00.",
    "Эргин работал гидом в ту самую первую ночь. Фильм Министерства культуры и туризма о том вечере, снятый вместе с SICPA, показывает, как он ведёт группу по дворцу, его можно посмотреть ниже. С тех пор он проводит ночной тур каждый сезон: в 2025 году с 21 июня, а в 2026 году по субботам с 13 июня по 19 сентября, с 20:30 до 22:30. За 15 ночей дворец ночью посетили 31 870 человек.",
    "На ночное посещение нужен отдельный билет, он продаётся отдельно от дневного. В ночной маршрут входит Гарем, а также Диван, Священные реликвии, Сокровищница и террасы четвёртого двора. В каждую группу пускают не больше 300 человек, поэтому во дворце почти пусто."
   ],
   "pressNote": "Эргин Каракоюн был гидом для журналистов и гостей первой программы «Ночной музей» во дворце Топкапы, состоявшейся 29 июня 2024 года.",
   "sources": "Источники: объявления Управления национальных дворцов (Milli Saraylar), millisaraylar.gov.tr, информация проверена 24 ноября 2026 года.",
   "title": "Первая ночь: 29 июня 2024 года"
  },
  "fr": {
   "facts": [
    {
     "k": "Première nuit",
     "v": "29 juin 2024"
    },
    {
     "k": "Saison",
     "v": "Les samedis, de juin à septembre"
    },
    {
     "k": "Entrée",
     "v": "Deux groupes par nuit"
    },
    {
     "k": "Billet",
     "v": "Billet de nuit séparé, Harem inclus"
    }
   ],
   "filmCaption": "La première visite nocturne de musée au palais de Topkapı, filmée pour le ministère de la Culture et du Tourisme avec SICPA. Ergin apparaît à partir de 0:25.",
   "filmPlay": "Regarder le film de la première nuit",
   "filmTitle": "VISITER LE PALAIS DE TOPKAPI LA NUIT",
   "kicker": "Une première depuis un siècle",
   "meta": "Visite nocturne du palais de Topkapı avec le guide de la toute première nuit (29 juin 2024) : le Harem et le Trésor après la tombée de la nuit, les samedis de juin à septembre.",
   "natgeoCaption": "Diffusée sur la chaîne National Geographic en 1996 : Ergin guidant au palais de Topkapı.",
   "natgeoPlay": "Regarder la vidéo National Geographic",
   "natgeoTitle": "Ergin sur National Geographic, 1996",
   "paras": [
    "Le palais de Topkapı est devenu un musée en 1924, et pendant cent ans ses portes se fermaient avant la nuit. Cela a changé le samedi 29 juin 2024, lorsque la Présidence des palais nationaux a ouvert le palais la nuit pour la première fois : deux groupes, entrant à 21h00 et 22h00, parcourant les cours et le Harem sous les lumières jusqu'à 23h00.",
    "Ergin Karakoyun a guidé lors de cette première nuit. Le film de la soirée réalisé par le ministère de la Culture et du Tourisme avec SICPA le montre menant son groupe dans le palais ; regardez-le ci-dessous. Il conduit cette visite nocturne chaque saison depuis : en 2025 à partir du 21 juin, et en 2026 les samedis du 13 juin au 19 septembre, de 20h30 à 22h30, avec 31 870 visiteurs sur 15 nuits.",
    "La visite nocturne a son propre billet, vendu séparément du billet de jour, et le Harem fait partie du parcours de nuit, avec le Divan, les reliques sacrées, le Trésor et les terrasses de la quatrième cour. Chaque groupe est limité à 300 visiteurs, et c'est pour cela que le palais semble presque vide."
   ],
   "pressNote": "Ergin Karakoyun a servi de guide aux journalistes et aux visiteurs lors du premier programme « Musée de nuit » au palais de Topkapı, le 29 juin 2024.",
   "sources": "Sources : annonces de la Présidence des palais nationaux (Milli Saraylar), millisaraylar.gov.tr, informations vérifiées pour la dernière fois le 24 novembre 2026.",
   "title": "La première nuit : le 29 juin 2024"
  }
};
