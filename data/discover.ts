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

export const DISCOVER_UI: Record<Locale, { title: string; sub: string }> = {
  en: {
    title: 'Discover Istanbul',
    sub: 'Four corners of the Old City, each a few minutes from the next — get to know them before you build your tour.',
  },
  de: {
    title: 'Istanbul entdecken',
    sub: 'Vier Ecken der Altstadt, nur wenige Minuten voneinander entfernt — lernen Sie sie kennen, bevor Sie Ihre Tour zusammenstellen.',
  },
  zh: {
    title: '探索伊斯坦布尔',
    sub: '老城的四个角落，彼此相距仅几分钟——在规划您的旅程之前，先来认识它们。',
  },
  tr: {
    title: "İstanbul'u Keşfedin",
    sub: "Eski Şehir'in birbirine birkaç dakika uzaklıktaki dört köşesi — turunuzu kurmadan önce onları tanıyın.",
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
