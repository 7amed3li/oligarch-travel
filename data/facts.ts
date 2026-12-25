// Tour-page fact blocks (checklist items 41–44, batch C): the price
// table, worth-it capsule, "good to know" list and FAQ rendered on every
// tour page — and mirrored verbatim into FAQPage schema (item 16).
//
// HARD RULE: every number and fact below is interpolated from the same
// objects the page already renders — TourContent, TourPrice
// (data/prices.json), meetingPoint(), NIGHT_STORY and the builder's
// closed-day facts (Topkapi closed Tuesdays, Grand Bazaar closed
// Sundays, both rendered by components/TourBuilder.tsx). The only
// hand-written text is template phrasing and the credentials one-liner,
// whose facts all appear on the /guide page and the tour host card.
import { fmtMoney } from '@/lib/cart';
import pricesJson from '@/data/prices.json';
import { priceText } from '@/lib/seo';
import { NIGHT_STORY, type Locale, type TourContent } from '@/data/tours';
import type { TourPrice } from '@/lib/prices';
import {
  formatGuideFee,
  guideFee,
  isRouteTour,
  routeGuidanceText,
  type GuideFees,
} from '@/lib/routePricing';

export interface FactRow {
  label: string;
  value: string;
}
export interface FaqItem {
  q: string;
  a: string;
}
export interface TourFacts {
  priceTitle: string;
  rows: FactRow[];
  mathLine?: string;
  worthTitle?: string;
  worthText?: string;
  knowTitle: string;
  knowItems: string[];
  faqTitle: string;
  faq: FaqItem[];
}

interface FactsCopy {
  priceTitle: string;
  nightTitle: string;
  worthTitle: string;
  knowTitle: string;
  faqTitle: string;
  guideFee: string;
  yachtStd: string;
  yachtLux: string;
  ticketNormal: string;
  ticketPremium: string;
  ticketFast: string;
  meetingLabel: string;
  deposit: (pct: number) => string;
  credentials: string;
  closedTopkapi: string;
  closedBazaar: string;
  mathLine: (max: number, pp: string) => string;
  yachtMathLine: (max: number, pp: string) => string;
  yachtCostA: (price: string, max: number) => string;
  yachtGuideExtraLabel: string;
  yachtPickupLabel: string;
  worthPriced: (max: number, pp: string) => string;
  worthYacht: (max: number, pp: string, duration: string) => string;
  worthFree: (duration: string) => string;
  qCost: (name: string) => string;
  aCostPlain: (price: string, max: number) => string;
  aCostTicketEur: (normal: string, fast: string) => string;
  aCostTicketTry: (normal: string, premium: string) => string;
  aCostFree: string;
  // Food tour (Ergin, 2026-12-05): a priceless 3-hour block of the
  // guide's hours plus the optional per-person tasting package.
  foodBlockLabel: string;
  foodBlockValue: (fee3: string, fee6: string) => string;
  foodPkgLabel: string;
  foodWorth: string;
  foodCostA: (pkg: string, fee3: string, fee6: string) => string;
  qMeet: string;
  qIncl: string;
  qWhen: string;
  aWhen: (season: string, first: string) => string;
  qBook: string;
  qBookTour: string;
}

const COPY: Record<Locale, FactsCopy> = {
  en: {
    priceTitle: 'How much does this tour cost?',
    nightTitle: 'The night tour at a glance',
    worthTitle: 'Is it worth it?',
    knowTitle: 'Good to know',
    faqTitle: 'Frequently asked questions',
    guideFee: 'Private guide (per group)',
    yachtStd: 'Standard yacht (per group)',
    yachtLux: 'Luxury yacht, drinks included (per group)',
    ticketNormal: 'Entrance ticket (per person)',
    ticketPremium: 'Skip-the-line premium (per ticket)',
    ticketFast: 'Skip-the-line ticket, total (per person)',
    meetingLabel: 'Meeting point',
    deposit: (pct) => `Booking is confirmed with a ${pct}% deposit.`,
    credentials:
      'Your guide is Ergin Karakoyun, licensed professional tourist guide, 32 years in Sultanahmet, founding delegate of the Chamber of Turkey Guides, and the guide in episode 7 of TRT tabii’s “Like a Dream: Istanbul”.',
    closedTopkapi: 'Topkapi Palace is closed on Tuesdays.',
    closedBazaar: 'The Grand Bazaar is closed on Sundays.',
    mathLine: (max, pp) => `For a full group of ${max}, that is ${pp} per person for the guide.`,
    worthPriced: (max, pp) =>
      `Worth it when you want the place explained rather than just seen: the fee covers your whole private group, up to ${max} guests with one licensed specialist guide, Ergin Karakoyun (32 years in Sultanahmet, founding delegate of the Chamber of Turkey Guides). Split ${max} ways, the guide fee is ${pp} per person.`,
    worthYacht: (max, pp, duration) =>
      `Worth it when the boat itself is the experience: the price covers the whole private yacht for ${duration}, up to ${max} guests, captain and crew included, and no strangers on board. Split ${max} ways, the standard yacht is ${pp} per person.`,
    yachtMathLine: (max, pp) => `For a full group of ${max}, the standard yacht is ${pp} per person.`,
    yachtCostA: (price, max) =>
      `The private yacht is ${price} per group of up to ${max} guests, not per person. That is the yacht price; a guide on board is an optional extra.`,
    yachtGuideExtraLabel: 'Guide on board (optional extra, per group)',
    yachtPickupLabel: 'Hotel pickup for the yacht (optional extra, per group)',
    worthFree: (duration) =>
      `There is no price to weigh up: the presentation is free, takes ${duration}, and the Turkish coffee or tea is on the house. Family businesses with 50 years of heritage and more show you how the carpets are woven and the İznik tiles are made.`,
    qCost: (name) => `How much does the ${name} cost?`,
    aCostPlain: (price, max) =>
      `The private guide fee is ${price}, one price for your whole group of up to ${max} guests, not per person.`,
    aCostTicketEur: (normal, fast) =>
      `Entrance tickets are separate: ${normal} per person, or ${fast} per person with the skip-the-line premium included.`,
    aCostTicketTry: (normal, premium) =>
      `Entrance tickets are separate: ${normal} per person, plus a ${premium} skip-the-line premium per ticket if you want fast entry.`,
    aCostFree: 'It’s free: no guide fee, no ticket, nothing to pay.',
    foodBlockLabel: 'Your guide time',
    foodBlockValue: (fee3, fee6) => `A 3-hour block of your private tour: 3 hours ${fee3} or 6 hours ${fee6} per group`,
    foodPkgLabel: 'Tasting package (optional, per person)',
    foodWorth:
      'Worth it when you want the eating organised for you: one payment covers the ferry both ways and every tasting on the route, and Ergin picks the stops he trusts after 32 years around these markets. Just as happy browsing and paying as you go? The guiding is the same, and the route does not change.',
    foodCostA: (pkg, fee3, fee6) =>
      `My guiding comes out of your private tour hours, 3 hours ${fee3} or 6 hours ${fee6} per group, so the food tour itself adds nothing. The tasting package is optional at ${pkg} per person and covers the ferry both ways and all the tastings. Without it, you buy what you like at each stop and pay there.`,
    qMeet: 'Where do we meet?',
    qIncl: 'What is included?',
    qWhen: 'When does the night tour run?',
    aWhen: (season, first) =>
      `On ${season} each season. Ergin Karakoyun guided on the very first night, ${first}, and has run this tour every season since.`,
    qBook: 'How do I book the night tour?',
    qBookTour: 'How do I book this tour?',
  },
  de: {
    priceTitle: 'Was kostet diese Tour?',
    nightTitle: 'Die Nachttour auf einen Blick',
    worthTitle: 'Lohnt es sich?',
    knowTitle: 'Gut zu wissen',
    faqTitle: 'Häufige Fragen',
    guideFee: 'Privater Guide (pro Gruppe)',
    yachtStd: 'Standard-Yacht (pro Gruppe)',
    yachtLux: 'Luxus-Yacht, Getränke inklusive (pro Gruppe)',
    ticketNormal: 'Eintrittsticket (pro Person)',
    ticketPremium: 'Ohne-Anstehen-Aufschlag (pro Ticket)',
    ticketFast: 'Ticket ohne Anstehen, gesamt (pro Person)',
    meetingLabel: 'Treffpunkt',
    deposit: (pct) => `Die Buchung wird mit einer Anzahlung von ${pct}% bestätigt.`,
    credentials:
      'Ihr Guide ist Ergin Karakoyun, lizenzierter Guide, 32 Jahre in Sultanahmet, Gründungsdelegierter der türkischen Guide-Kammer und der Guide aus Folge 7 der TRT-tabii-Serie “Like a Dream: Istanbul”.',
    closedTopkapi: 'Der Topkapi-Palast ist dienstags geschlossen.',
    closedBazaar: 'Der Große Basar ist sonntags geschlossen.',
    mathLine: (max, pp) =>
      `Bei voller Gruppe (${max} Gäste) sind das ${pp} pro Person für den Guide.`,
    worthPriced: (max, pp) =>
      `Es lohnt sich, wenn Sie den Ort erklärt bekommen möchten, statt ihn nur anzusehen: Die Gebühr gilt für Ihre ganze private Gruppe, bis zu ${max} Gäste, mit einem lizenzierten Spezialisten, Ergin Karakoyun (32 Jahre in Sultanahmet, Gründungsdelegierter der türkischen Guide-Kammer). Auf ${max} Gäste verteilt sind das ${pp} pro Person.`,
    worthYacht: (max, pp, duration) =>
      `Es lohnt sich, wenn das Boot selbst das Erlebnis ist: Der Preis gilt für die ganze private Yacht für ${duration}, bis zu ${max} Gäste, Kapitän und Crew inklusive, keine Fremden an Bord. Auf ${max} Gäste verteilt kostet die Standard-Yacht ${pp} pro Person.`,
    yachtMathLine: (max, pp) =>
      `Bei voller Gruppe (${max} Gäste) kostet die Standard-Yacht ${pp} pro Person.`,
    yachtCostA: (price, max) =>
      `Die private Yacht kostet ${price} pro Gruppe bis ${max} Gäste, nicht pro Person. Das ist der Yachtpreis; ein Guide an Bord ist ein optionales Extra.`,
    yachtGuideExtraLabel: 'Guide an Bord (optionales Extra, pro Gruppe)',
    yachtPickupLabel: 'Hotelabholung für die Yacht (optionales Extra, pro Gruppe)',
    worthFree: (duration) =>
      `Hier gibt es keinen Preis abzuwägen: Die Präsentation ist kostenlos, dauert ${duration}, und türkischer Kaffee oder Tee geht aufs Haus. Familienbetriebe mit über 50 Jahren Tradition zeigen Ihnen, wie die Teppiche gewebt und die İznik-Fliesen gefertigt werden.`,
    qCost: () => 'Was kostet diese Tour?',
    aCostPlain: (price, max) =>
      `Die Gebühr für den privaten Guide beträgt ${price}. Das ist ein Preis für Ihre ganze Gruppe von bis zu ${max} Gästen, nicht pro Person.`,
    aCostTicketEur: (normal, fast) =>
      `Dazu kommen die Eintrittstickets: ${normal} pro Person, oder ${fast} pro Person inklusive Aufschlag für den Einlass ohne Anstehen.`,
    aCostTicketTry: (normal, premium) =>
      `Dazu kommen die Eintrittstickets: ${normal} pro Person, plus ${premium} Aufschlag pro Ticket, wenn Sie ohne Anstehen hineinkommen möchten.`,
    aCostFree: 'Sie ist kostenlos: keine Guide-Gebühr, kein Ticket, nichts zu zahlen.',
    foodBlockLabel: 'Ihre Zeit mit dem Guide',
    foodBlockValue: (fee3, fee6) => `Ein 3-Stunden-Block Ihrer privaten Tour: 3 Stunden ${fee3} oder 6 Stunden ${fee6} pro Gruppe`,
    foodPkgLabel: 'Verkostungspaket (optional, pro Person)',
    foodWorth:
      'Es lohnt sich, wenn Sie das Essen gern organisiert haben: Eine Zahlung deckt die Fähre hin und zurück und jede Verkostung auf der Route, und Ergin wählt die Stationen, denen er nach 32 Jahren an diesen Märkten vertraut. Sie stöbern lieber selbst und zahlen unterwegs? Die Führung bleibt dieselbe, und die Route ändert sich nicht.',
    foodCostA: (pkg, fee3, fee6) =>
      `Meine Führung geht von Ihren Stunden der privaten Tour ab, 3 Stunden ${fee3} oder 6 Stunden ${fee6} pro Gruppe, die Food-Tour selbst kostet also nichts extra. Das Verkostungspaket ist optional für ${pkg} pro Person und deckt die Fähre hin und zurück und alle Verkostungen. Ohne Paket kaufen Sie an jeder Station, was Ihnen gefällt, und zahlen vor Ort.`,
    qMeet: 'Wo treffen wir uns?',
    qIncl: 'Was ist enthalten?',
    qWhen: 'Wann findet die Nachttour statt?',
    aWhen: (season, first) =>
      `Die Tour findet ${season} statt, in jeder Saison. Ergin Karakoyun war in der allerersten Nacht am ${first} als Guide dabei und leitet diese Tour seitdem in jeder Saison.`,
    qBook: 'Wie buche ich die Nachttour?',
    qBookTour: 'Wie buche ich diese Tour?',
  },
  zh: {
    priceTitle: '这趟行程多少钱？',
    nightTitle: '夜游一览',
    worthTitle: '值得吗？',
    knowTitle: '实用信息',
    faqTitle: '常见问题',
    guideFee: '私人导游（每组）',
    yachtStd: '标准游艇（每组）',
    yachtLux: '豪华游艇，含饮品（每组）',
    ticketNormal: '门票（每人）',
    ticketPremium: '免排队附加费（每张票）',
    ticketFast: '免排队门票，总价（每人）',
    meetingLabel: '集合地点',
    deposit: (pct) => `付 ${pct}% 定金后，预订就确认了。`,
    credentials:
      '带团的是 Ergin Karakoyun，持证专业导游，在苏丹艾哈迈德区带团 32 年，是土耳其导游协会创始代表。他还出演了 TRT tabii 剧集《Like a Dream: Istanbul》第 7 集。',
    closedTopkapi: '托普卡帕宫每周二闭馆。',
    closedBazaar: '大巴扎每周日关闭。',
    mathLine: (max, pp) => `满团 ${max} 人时，导游费平摊下来每人 ${pp}。`,
    worthPriced: (max, pp) =>
      `想听讲解，不想只是走马观花，就值得。费用按组算，您的团最多 ${max} 人，全程由持证导游 Ergin Karakoyun 带队。他在苏丹艾哈迈德区带团 32 年，是土耳其导游协会创始代表。${max} 人平摊，导游费每人 ${pp}。`,
    worthYacht: (max, pp, duration) =>
      `如果您想坐的就是这艘船，那就值得。价格包含整艘私人游艇，时长 ${duration}，最多 ${max} 人，船长和船员都在，船上没有外人。${max} 人平摊，标准游艇每人 ${pp}。`,
    yachtMathLine: (max, pp) => `满团 ${max} 人时，标准游艇平摊下来每人 ${pp}。`,
    yachtCostA: (price, max) =>
      `私人游艇每组 ${price}，最多 ${max} 人，不是按人算。这是游艇的价格；导游上船是可选附加项。`,
    yachtGuideExtraLabel: '导游上船（可选附加项，每组）',
    yachtPickupLabel: '游艇酒店接送（可选附加项，每组）',
    worthFree: (duration) =>
      `不用算值不值。展示免费，时长 ${duration}，土耳其咖啡或茶免费请您喝。有 50 多年历史的家族作坊会现场演示地毯怎么织、伊兹尼克瓷砖怎么做。`,
    qCost: () => '这趟行程多少钱？',
    aCostPlain: (price, max) =>
      `私人导游费是 ${price}，按组收费，您的团最多 ${max} 人，不是按人算。`,
    aCostTicketEur: (normal, fast) =>
      `门票另算：每人 ${normal}；想免排队，每人 ${fast}，已含免排队附加费。`,
    aCostTicketTry: (normal, premium) =>
      `门票另算：每人 ${normal}；想快速入场，每张票另加 ${premium} 免排队附加费。`,
    aCostFree: '免费。没有导游费，也不用买门票，什么都不用付。',
    foodBlockLabel: '您的导游时间',
    foodBlockValue: (fee3, fee6) => `私人行程中的 3 小时整段：3 小时每组 ${fee3}，6 小时每组 ${fee6}`,
    foodPkgLabel: '品尝套餐（可选，每人）',
    foodWorth:
      '如果您想把吃这件事交给我安排，它就值：一次付款包含往返渡轮和沿途的每一次品尝，站点都是 Ergin 在这些市场跑了 32 年信得过的店。喜欢自己边逛边买、边走边付也完全可以，导览一样，路线不变。',
    foodCostA: (pkg, fee3, fee6) =>
      `我的导游服务从您的私人行程时长里出，3 小时每组 ${fee3}，6 小时每组 ${fee6}，所以美食之旅本身不另收费。品尝套餐是可选的，每人 ${pkg}，包含往返渡轮和全部品尝。不加套餐，就在每一站买自己喜欢的，当场付款。`,
    qMeet: '在哪里集合？',
    qIncl: '包含什么？',
    qWhen: '夜游什么时候举行？',
    aWhen: (season, first) =>
      `每季都在${season}举行。Ergin Karakoyun 在首夜（${first}）带队，此后每季都带这条夜游路线。`,
    qBook: '夜游如何预订？',
    qBookTour: '这个行程如何预订？',
  },
  tr: {
    priceTitle: 'Bu tur ne kadar?',
    nightTitle: 'Gece turu özeti',
    worthTitle: 'Değer mi?',
    knowTitle: 'Bilmekte fayda var',
    faqTitle: 'Sık sorulan sorular',
    guideFee: 'Özel rehber (grup başına)',
    yachtStd: 'Standart yat (grup başına)',
    yachtLux: 'Lüks yat, içecekler dahil (grup başına)',
    ticketNormal: 'Giriş bileti (kişi başı)',
    ticketPremium: 'Hızlı giriş farkı (bilet başı)',
    ticketFast: 'Hızlı giriş bileti, toplam (kişi başı)',
    meetingLabel: 'Buluşma noktası',
    deposit: (pct) => `Rezervasyon %${pct} kapora ile onaylanır.`,
    credentials:
      'Rehberiniz Ergin Karakoyun, lisanslı profesyonel turist rehberi, Sultanahmet’te 32 yıl, Türkiye Rehberler Odası kurucu delegesi ve TRT tabii’nin “Like a Dream: Istanbul” dizisinin 7. bölümündeki rehber.',
    closedTopkapi: 'Topkapı Sarayı salı günleri kapalıdır.',
    closedBazaar: 'Kapalıçarşı pazar günleri kapalıdır.',
    mathLine: (max, pp) => `Grup ${max} kişi dolarsa rehber ücreti kişi başı ${pp} olur.`,
    worthPriced: (max, pp) =>
      `Mekânı bir de anlatanından dinlemek istiyorsanız değer: ücret tüm özel grubunuzu kapsar, lisanslı uzman rehber Ergin Karakoyun (Sultanahmet’te 32 yıl, Türkiye Rehberler Odası kurucu delegesi) ile en fazla ${max} kişi. ${max} kişiye bölündüğünde rehber ücreti kişi başı ${pp} olur.`,
    worthYacht: (max, pp, duration) =>
      `Asıl mesele teknenin kendisiyse değer: fiyat, ${duration} boyunca tüm özel yatı kapsar, en fazla ${max} kişi, kaptan ve mürettebat dahil, teknede yabancı yok. ${max} kişiye bölündüğünde standart yat kişi başı ${pp} olur.`,
    yachtMathLine: (max, pp) => `Grup ${max} kişi dolarsa standart yat kişi başı ${pp} olur.`,
    yachtCostA: (price, max) =>
      `Özel yat, en fazla ${max} kişilik grup başına ${price}; kişi başı değildir. Bu yatın fiyatıdır; rehberin tekneye katılması isteğe bağlı bir ekstradır.`,
    yachtGuideExtraLabel: 'Rehber teknede (isteğe bağlı ekstra, grup başına)',
    yachtPickupLabel: 'Yat için otelden alma (isteğe bağlı ekstra, grup başına)',
    worthFree: (duration) =>
      `Fiyatı düşünecek bir şey yok: sunum ücretsiz, ${duration} sürer, Türk kahvesi veya çay ikramımızdır, 50 yıl ve üzeri mirasa sahip aile işletmeleri halıların nasıl dokunduğunu ve İznik çinilerinin nasıl yapıldığını gösterir.`,
    qCost: (name) => `${name} ne kadar?`,
    aCostPlain: (price, max) =>
      `Özel rehber ücreti ${price}, kişi başı değil, en fazla ${max} kişilik tüm grubunuz için tek fiyat.`,
    aCostTicketEur: (normal, fast) =>
      `Giriş biletleri ayrıdır: kişi başı ${normal}, veya hızlı giriş farkı dahil kişi başı ${fast}.`,
    aCostTicketTry: (normal, premium) =>
      `Giriş biletleri ayrıdır: kişi başı ${normal}; hızlı giriş isterseniz bilet başına ${premium} fark eklenir.`,
    aCostFree: 'Ücretsizdir: rehber ücreti yok, bilet yok, ödenecek bir şey yok.',
    foodBlockLabel: 'Rehberinizle süreniz',
    foodBlockValue: (fee3, fee6) => `Özel turunuzda 3 saatlik blok: grup başına 3 saat ${fee3} veya 6 saat ${fee6}`,
    foodPkgLabel: 'Tadım paketi (isteğe bağlı, kişi başı)',
    foodWorth:
      'Yeme içme işi organize olsun isterseniz değer: tek ödeme gidiş dönüş vapuru ve rota üzerindeki bütün tadımları kapsar; durakları da Ergin bu çarşılarda geçirdiği 32 yılın güveniyle seçer. Kendiniz gezip yedikçe ödemeyi mi seversiniz? Rehberlik aynı, rota değişmez.',
    foodCostA: (pkg, fee3, fee6) =>
      `Rehberliğim özel tur saatlerinizin içinden gider, grup başına 3 saat ${fee3} veya 6 saat ${fee6}; yani yemek turunun kendisi ek bir ücret getirmez. Tadım paketi isteğe bağlıdır, kişi başı ${pkg}; gidiş dönüş vapuru ve bütün tadımları kapsar. Paketsiz, her durakta beğendiğinizi kendiniz alır, orada ödersiniz.`,
    qMeet: 'Nerede buluşuyoruz?',
    qIncl: 'Neler dahil?',
    qWhen: 'Gece turu ne zaman yapılır?',
    aWhen: (season, first) =>
      `Her sezon ${season}. İlk gece ${first} idi; Ergin Karakoyun o gece rehberlik yaptı, o günden beri de her sezon bu turu yapıyor.`,
    qBook: 'Gece turuna nasıl rezervasyon yapılır?',
    qBookTour: 'Bu tura nasıl rezervasyon yapılır?',
  },
  ru: {
    priceTitle: 'Сколько стоит этот тур?',
    nightTitle: 'Ночной тур вкратце',
    worthTitle: 'Стоит ли тур своих денег?',
    knowTitle: 'Полезно знать',
    faqTitle: 'Часто задаваемые вопросы',
    guideFee: 'Частный гид (за группу)',
    yachtStd: 'Стандартная яхта (за группу)',
    yachtLux: 'Яхта класса люкс, напитки включены (за группу)',
    ticketNormal: 'Входной билет (с человека)',
    ticketPremium: 'Надбавка за проход без очереди (за билет)',
    ticketFast: 'Билет без очереди, итого (с человека)',
    meetingLabel: 'Место встречи',
    deposit: (pct) => `Бронирование подтверждается депозитом в размере ${pct}%.`,
    credentials:
      'Ваш гид: Эргин Каракоюн, лицензированный профессиональный гид. Он работает в Султанахмете уже 32 года, является делегатом-основателем Палаты гидов Турции и появляется в 7-й серии сериала TRT tabii «Like a Dream: Istanbul».',
    closedTopkapi: 'Дворец Топкапы закрыт по вторникам.',
    closedBazaar: 'Гранд-базар закрыт по воскресеньям.',
    mathLine: (max, pp) => `Если группа полная, ${max} человек, услуги гида обойдутся в ${pp} с человека.`,
    worthPriced: (max, pp) =>
      `Стоит, если вы хотите, чтобы вам место объяснили, а не просто показали. Цена покрывает всю вашу частную группу, до ${max} гостей, с лицензированным гидом и специалистом Эргином Каракоюном (32 года в Султанахмете, делегат-основатель Палаты гидов Турции). Если разделить её на ${max} человек, получится ${pp} с человека за гида.`,
    worthYacht: (max, pp, duration) =>
      `Стоит, если главное впечатление для вас: сама прогулка на лодке. Цена покрывает всю частную яхту на ${duration}, до ${max} гостей, капитан и экипаж включены, посторонних на борту не будет. Если разделить её на ${max} человек, стандартная яхта обойдётся в ${pp} с человека.`,
    yachtMathLine: (max, pp) => `Если группа полная, ${max} человек, стандартная яхта обойдётся в ${pp} с человека.`,
    yachtCostA: (price, max) =>
      `Частная яхта стоит ${price} за группу до ${max} гостей, а не с человека. Это цена яхты; гид на борту: необязательная дополнительная услуга.`,
    yachtGuideExtraLabel: 'Гид на борту (необязательная услуга, за группу)',
    yachtPickupLabel: 'Трансфер из отеля к яхте (необязательная услуга, за группу)',
    worthFree: (duration) =>
      `Взвешивать тут нечего: презентация бесплатна и занимает ${duration}, а турецкий кофе или чай вам предложат за счёт заведения. Семейные предприятия, которые работают уже больше 50 лет, покажут, как ткут ковры и делают изникскую плитку.`,
    qCost: (name) => `Сколько стоит ${name.charAt(0).toLowerCase() + name.slice(1)}?`,
    aCostPlain: (price, max) =>
      `Услуги частного гида стоят ${price}. Это одна цена за всю вашу группу, до ${max} гостей, а не с человека.`,
    aCostTicketEur: (normal, fast) =>
      `Входные билеты оплачиваются отдельно: ${normal} с человека или ${fast} с человека с включённой надбавкой за проход без очереди.`,
    aCostTicketTry: (normal, premium) =>
      `Входные билеты оплачиваются отдельно: ${normal} с человека. Если хотите пройти без очереди, добавьте ${premium} за билет.`,
    aCostFree: 'Это бесплатно: ни платы за гида, ни билета, платить не нужно ничего.',
    foodBlockLabel: 'Ваше время с гидом',
    foodBlockValue: (fee3, fee6) => `Блок на 3 часа в вашем частном туре: 3 часа ${fee3} или 6 часов ${fee6} за группу`,
    foodPkgLabel: 'Дегустационный пакет (по желанию, с человека)',
    foodWorth:
      'Имеет смысл, если вы хотите, чтобы еда была организована за вас: один платёж покрывает паром туда и обратно и все дегустации по маршруту, а остановки Эргин выбирает те, которым доверяет после 32 лет на этих рынках. Любите смотреть сами и платить по ходу? Экскурсия та же, и маршрут не меняется.',
    foodCostA: (pkg, fee3, fee6) =>
      `Мои услуги гида идут из часов вашего частного тура, 3 часа ${fee3} или 6 часов ${fee6} за группу, поэтому сам гастрономический тур ничего не добавляет. Дегустационный пакет необязателен, ${pkg} с человека, и покрывает паром туда и обратно и все дегустации. Без него вы покупаете то, что нравится, на каждой остановке и платите на месте.`,
    qMeet: 'Где мы встречаемся?',
    qIncl: 'Что включено?',
    qWhen: 'Когда проходит ночной тур?',
    aWhen: (season, first) =>
      `${season}. Эргин Каракоюн работал гидом в самую первую ночь, ${first}, и с тех пор проводит этот тур каждый сезон.`,
    qBook: 'Как забронировать ночной тур?',
    qBookTour: 'Как забронировать этот тур?',
  },
  fr: {
    priceTitle: 'Combien coûte cette visite ?',
    nightTitle: 'La visite nocturne en un coup d’œil',
    worthTitle: 'Est-ce que ça vaut le coup ?',
    knowTitle: 'Bon à savoir',
    faqTitle: 'Questions fréquentes',
    guideFee: 'Guide privé (par groupe)',
    yachtStd: 'Yacht standard (par groupe)',
    yachtLux: 'Yacht de luxe, boissons incluses (par groupe)',
    ticketNormal: 'Billet d’entrée (par personne)',
    ticketPremium: 'Supplément coupe-file (par billet)',
    ticketFast: 'Billet coupe-file, total (par personne)',
    meetingLabel: 'Point de rendez-vous',
    deposit: (pct) => `La réservation est confirmée par un acompte de ${pct} %.`,
    credentials:
      'Votre guide est Ergin Karakoyun, guide touristique professionnel agréé, 32 ans à Sultanahmet, délégué fondateur de la Chambre des guides de Turquie, et le guide dans l’épisode 7 de « Like a Dream: Istanbul » sur TRT tabii.',
    closedTopkapi: 'Le palais de Topkapi est fermé le mardi.',
    closedBazaar: 'Le Grand Bazar est fermé le dimanche.',
    mathLine: (max, pp) => `Pour un groupe complet de ${max}, cela fait ${pp} par personne pour le guide.`,
    worthPriced: (max, pp) =>
      `Ça vaut le coup quand vous voulez que le lieu vous soit expliqué plutôt que simplement vu : les frais couvrent tout votre groupe privé, jusqu’à ${max} invités avec un guide spécialiste agréé, Ergin Karakoyun (32 ans à Sultanahmet, délégué fondateur de la Chambre des guides de Turquie). Divisés en ${max}, les frais de guide font ${pp} par personne.`,
    worthYacht: (max, pp, duration) =>
      `Ça vaut le coup quand le bateau lui-même est l’expérience : le prix couvre tout le yacht privé pour ${duration}, jusqu’à ${max} invités, capitaine et équipage inclus, et aucun inconnu à bord. Divisés en ${max}, le yacht standard fait ${pp} par personne.`,
    yachtMathLine: (max, pp) => `Pour un groupe complet de ${max}, le yacht standard fait ${pp} par personne.`,
    yachtCostA: (price, max) =>
      `Le yacht privé coûte ${price} par groupe de ${max} invités maximum, et non par personne. C'est le prix du yacht ; un guide à bord est un extra optionnel.`,
    yachtGuideExtraLabel: 'Guide à bord (extra optionnel, par groupe)',
    yachtPickupLabel: 'Prise en charge à l’hôtel pour le yacht (extra optionnel, par groupe)',
    worthFree: (duration) =>
      `Il n’y a pas de prix à peser : la présentation est gratuite, dure ${duration}, et le café ou le thé turc est offert par la maison. Des entreprises familiales avec 50 ans d’héritage et plus vous montrent comment les tapis sont tissés et comment les carreaux d’İznik sont fabriqués.`,
    qCost: (name) => `Combien coûte ${name} ?`,
    aCostPlain: (price, max) =>
      `Les frais de guide privé sont de ${price}, un seul prix pour tout votre groupe de ${max} invités maximum, et non par personne.`,
    aCostTicketEur: (normal, fast) =>
      `Les billets d’entrée sont séparés : ${normal} par personne, ou ${fast} par personne avec le supplément coupe-file inclus.`,
    aCostTicketTry: (normal, premium) =>
      `Les billets d’entrée sont séparés : ${normal} par personne, plus un supplément coupe-file de ${premium} par billet si vous voulez une entrée rapide.`,
    aCostFree: 'C’est gratuit : pas de frais de guide, pas de billet, rien à payer.',
    foodBlockLabel: 'Votre temps avec le guide',
    foodBlockValue: (fee3, fee6) => `Un bloc de 3 heures dans votre visite privée : 3 heures ${fee3} ou 6 heures ${fee6} par groupe`,
    foodPkgLabel: 'Forfait dégustation (optionnel, par personne)',
    foodWorth:
      'Il vaut le coup si vous voulez que les dégustations soient organisées pour vous : un seul paiement couvre le ferry aller-retour et chaque dégustation du parcours, et Ergin choisit les arrêts auxquels il fait confiance après 32 ans dans ces marchés. Vous préférez flâner et payer au fur et à mesure ? La visite guidée est la même, et le parcours ne change pas.',
    foodCostA: (pkg, fee3, fee6) =>
      `Mes services de guide sortent des heures de votre visite privée, 3 heures ${fee3} ou 6 heures ${fee6} par groupe, la visite gastronomique elle-même n'ajoute donc rien. Le forfait dégustation est optionnel, à ${pkg} par personne, et couvre le ferry aller-retour et toutes les dégustations. Sans lui, vous achetez ce qui vous plaît à chaque arrêt et vous payez sur place.`,
    qMeet: 'Où nous retrouvons-nous ?',
    qIncl: 'Qu’est-ce qui est inclus ?',
    qWhen: 'Quand a lieu la visite nocturne ?',
    aWhen: (season, first) =>
      `${season}. Ergin Karakoyun a guidé lors de la toute première nuit, le ${first}, et mène cette visite chaque saison depuis.`,
    qBook: 'Comment réserver la visite nocturne ?',
    qBookTour: 'Comment réserver cette visite ?',
  },
};

// Which tour pages carry which closed-day fact (builder-sourced):
// Topkapi Palace itself + the full-day tour whose route includes it;
// the combined bazaars tour (the Grand Bazaar closes on Sundays).
const CLOSED_DAY: Record<string, 'topkapi' | 'bazaar'> = {
  'topkapi-palace': 'topkapi',
  'full-day-istanbul': 'topkapi',
  'bazaars-tour': 'bazaar',
};

export function tourFacts(args: {
  locale: Locale;
  slug: string;
  content: TourContent;
  price: TourPrice;
  meeting: string;
  seasonal: boolean;
  requestOnly?: boolean;
  requestBadge?: string;
  depositPercent: number;
  guideFees?: GuideFees;
}): TourFacts {
  const { locale: loc, slug, content: c, price: tp, meeting, seasonal, depositPercent, guideFees } = args;
  const requestOnly = args.requestOnly ?? false;
  const copy = COPY[loc];
  const max = tp.maxGuests;
  // Food tour (Ergin, 2026-12-05): a priceless 3-hour block of the
  // guide's hours with an optional tasting package. It is NOT a free
  // tour: the free-tour copy would promise "nothing to pay", which is
  // wrong while the package exists and the hours are paid.
  const isFood =
    !!tp.tastingPackage && tp.perGroup === 0 && tp.perPerson === 0 && !seasonal && !requestOnly;
  const routeTour = isRouteTour(slug);
  const isFree = !routeTour && tp.perGroup === 0 && tp.perPerson === 0 && !seasonal && !requestOnly && !isFood;
  const routeShare = (() => {
    const three = formatGuideFee(loc, guideFee(3, guideFees) / max);
    const six = formatGuideFee(loc, guideFee(6, guideFees) / max);
    const templates: Record<Locale, string> = {
      en: `${three} for 3 hours or ${six} for 6 hours`,
      de: `${three} für 3 Stunden oder ${six} für 6 Stunden`,
      zh: `3 小时每人 ${three}，6 小时每人 ${six}`,
      tr: `3 saat için ${three} veya 6 saat için ${six}`,
      ru: `${three} за 3 часа или ${six} за 6 часов`,
      fr: `${three} pour 3 heures ou ${six} pour 6 heures`,
    };
    return templates[loc];
  })();
  const perPersonShare = routeTour
    ? routeShare
    : tp.perGroup > 0
      ? fmtMoney(tp.currency, tp.perGroup / max, loc)
      : '';

  // ---- price table rows ----
  const rows: FactRow[] = [];
  if (seasonal) {
    for (const f of NIGHT_STORY[loc].facts) rows.push({ label: f.k, value: f.v });
  } else if (requestOnly) {
    rows.push({ label: copy.guideFee, value: args.requestBadge ?? '' });
  } else if (slug === 'bosphorus-yacht' && tp.luxuryGroup) {
    rows.push({ label: copy.yachtStd, value: `${fmtMoney(tp.currency, tp.perGroup, loc)}` });
    rows.push({ label: copy.yachtLux, value: `${fmtMoney(tp.currency, tp.luxuryGroup, loc)}` });
    const extras = (pricesJson as any).builder?.yachtExtras ?? {};
    if (extras.guideOnBoard) {
      rows.push({ label: copy.yachtGuideExtraLabel, value: fmtMoney('EUR', extras.guideOnBoard, loc) });
    }
    if (extras.hotelPickup) {
      rows.push({ label: copy.yachtPickupLabel, value: fmtMoney('EUR', extras.hotelPickup, loc) });
    }
  } else if (isFood) {
    // The guide price table row for the food tour (Ergin, 2026-12-05):
    // the 3-hour block and the optional package, never a tour price.
    rows.push({
      label: copy.foodBlockLabel,
      value: copy.foodBlockValue(
        formatGuideFee(loc, guideFee(3, guideFees)),
        formatGuideFee(loc, guideFee(6, guideFees)),
      ),
    });
    rows.push({
      label: copy.foodPkgLabel,
      value: fmtMoney(tp.tastingPackage!.currency, tp.tastingPackage!.amount, loc),
    });
  } else {
    rows.push({ label: copy.guideFee, value: priceText(loc, tp, guideFees) });
  }
  if (!seasonal && !requestOnly && tp.ticket) {
    const t = tp.ticket;
    rows.push({ label: copy.ticketNormal, value: fmtMoney(t.currency, t.amount, loc) });
    rows.push({ label: copy.ticketPremium, value: fmtMoney('EUR', t.premium, loc) });
    if (t.currency === 'EUR') {
      rows.push({ label: copy.ticketFast, value: fmtMoney('EUR', t.amount + t.premium, loc) });
    }
  }

  // ---- good to know ----
  const knowItems: string[] = [`${copy.meetingLabel}: ${meeting}`];
  if (!seasonal && !requestOnly && !isFree && !isFood) knowItems.push(copy.deposit(depositPercent));
  const closed = CLOSED_DAY[slug];
  if (closed === 'topkapi') knowItems.push(copy.closedTopkapi);
  if (closed === 'bazaar') knowItems.push(copy.closedBazaar);
  knowItems.push(copy.credentials);

  // ---- FAQ (visible; mirrored verbatim into FAQPage schema) ----
  const faq: FaqItem[] = [];
  if (requestOnly) {
    faq.push({ q: copy.qBookTour, a: c.note });
  } else if (seasonal) {
    const facts = NIGHT_STORY[loc].facts;
    const season = facts.find((f) => ['Season', 'Saison', '季节', 'Sezon', 'Сезон'].includes(f.k))?.v ?? '';
    const first = facts[0]?.v ?? '';
    faq.push({ q: copy.qWhen, a: copy.aWhen(season, first) });
    faq.push({ q: copy.qBook, a: c.note });
  } else {
    let a = isFood
      ? copy.foodCostA(
          fmtMoney(tp.tastingPackage!.currency, tp.tastingPackage!.amount, loc),
          formatGuideFee(loc, guideFee(3, guideFees)),
          formatGuideFee(loc, guideFee(6, guideFees)),
        )
      : slug === 'bosphorus-yacht'
        ? copy.yachtCostA(priceText(loc, tp, guideFees), max)
      : isFree
        ? copy.aCostFree
        : routeTour
          ? routeGuidanceText(loc, guideFees)
          : copy.aCostPlain(priceText(loc, tp, guideFees), max);
    if (tp.ticket) {
      const t = tp.ticket;
      a +=
        ' ' +
        (t.currency === 'EUR'
          ? copy.aCostTicketEur(fmtMoney(t.currency, t.amount, loc), fmtMoney('EUR', t.amount + t.premium, loc))
          : copy.aCostTicketTry(fmtMoney(t.currency, t.amount, loc), fmtMoney('EUR', t.premium, loc)));
    }
    faq.push({ q: copy.qCost(c.name), a });
  }
  faq.push({ q: copy.qMeet, a: meeting });
  faq.push({ q: copy.qIncl, a: c.included.join(' · ') });

  return {
    priceTitle: seasonal ? copy.nightTitle : copy.priceTitle,
    rows,
    mathLine:
      !seasonal && (routeTour || tp.perGroup > 0)
        ? slug === 'bosphorus-yacht'
          ? copy.yachtMathLine(max, perPersonShare)
          : copy.mathLine(max, perPersonShare)
        : undefined,
    worthTitle: seasonal || requestOnly ? undefined : copy.worthTitle,
    worthText: seasonal || requestOnly
      ? undefined
      : isFood
        ? copy.foodWorth
        : isFree
          ? copy.worthFree(c.duration)
          : slug === 'bosphorus-yacht'
            ? copy.worthYacht(max, perPersonShare, c.duration)
            : copy.worthPriced(max, perPersonShare),
    knowTitle: copy.knowTitle,
    knowItems,
    faqTitle: copy.faqTitle,
    faq,
  };
}
