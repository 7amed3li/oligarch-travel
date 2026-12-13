import type { Locale } from '@/data/tours';

// Accessible names for chrome controls, authored per locale so screen
// readers on non-English pages never hear English labels (cycle 75, F23).
export const ARIA: Record<
  Locale,
  {
    currency: string;
    language: string;
    toggleMenu: string;
    mobileNav: string;
    topStrip: string;
    quickActions: string;
    footer: string;
    breadcrumb: string;
    close: string;
    previousPhoto: string;
    nextPhoto: string;
    zoom: string;
    tourMap: string;
    countryCode: string;
    contactWhatsApp: string;
    chatWhatsApp: string;
    heroAlt: string;
    waTooltip: string;
  }
> = {
  en: {
    currency: 'Currency',
    language: 'Language',
    toggleMenu: 'Toggle navigation menu',
    mobileNav: 'Mobile navigation',
    topStrip: 'Istanbul: date, time and weather',
    quickActions: 'Quick actions',
    footer: 'Footer',
    breadcrumb: 'Breadcrumb',
    close: 'Close',
    previousPhoto: 'Previous photo',
    nextPhoto: 'Next photo',
    zoom: 'Zoom',
    tourMap: 'Tour map',
    countryCode: 'Country code',
    contactWhatsApp: 'Contact Ergin on WhatsApp',
    chatWhatsApp: 'Chat with Ergin Karakoyun on WhatsApp',
    heroAlt: 'Hagia Sophia and the Bosphorus at dusk: aerial view',
    waTooltip: 'Online · Licensed Istanbul Guide',
  },
  de: {
    currency: 'Währung',
    language: 'Sprache',
    toggleMenu: 'Navigationsmenü öffnen oder schließen',
    mobileNav: 'Mobile Navigation',
    topStrip: 'Istanbul: Datum, Uhrzeit und Wetter',
    quickActions: 'Schnellzugriff',
    footer: 'Fußzeile',
    breadcrumb: 'Brotkrümelnavigation',
    close: 'Schließen',
    previousPhoto: 'Vorheriges Foto',
    nextPhoto: 'Nächstes Foto',
    zoom: 'Vergrößern',
    tourMap: 'Tourkarte',
    countryCode: 'Ländervorwahl',
    contactWhatsApp: 'Ergin per WhatsApp kontaktieren',
    chatWhatsApp: 'Mit Ergin Karakoyun auf WhatsApp chatten',
    heroAlt: 'Hagia Sophia und der Bosporus in der Abenddämmerung: Luftaufnahme',
    waTooltip: 'Online · Lizenzierter Istanbul-Führer',
  },
  zh: {
    currency: '货币',
    language: '语言',
    toggleMenu: '打开或关闭导航菜单',
    mobileNav: '移动端导航',
    topStrip: '伊斯坦布尔：日期、时间和天气',
    quickActions: '快捷操作',
    footer: '页脚',
    breadcrumb: '面包屑导航',
    close: '关闭',
    previousPhoto: '上一张照片',
    nextPhoto: '下一张照片',
    zoom: '放大',
    tourMap: '行程地图',
    countryCode: '国家代码',
    contactWhatsApp: '通过 WhatsApp 联系 Ergin',
    chatWhatsApp: '在 WhatsApp 上与 Ergin Karakoyun 聊天',
    heroAlt: '黄昏时分的圣索菲亚大教堂与博斯普鲁斯海峡：航拍图',
    waTooltip: '在线 · 伊斯坦布尔持证导游',
  },
  tr: {
    currency: 'Para birimi',
    language: 'Dil',
    toggleMenu: 'Gezinme menüsünü aç veya kapat',
    mobileNav: 'Mobil gezinme',
    topStrip: 'İstanbul: tarih, saat ve hava durumu',
    quickActions: 'Hızlı işlemler',
    footer: 'Alt bilgi',
    breadcrumb: 'Sayfa yolu',
    close: 'Kapat',
    previousPhoto: 'Önceki fotoğraf',
    nextPhoto: 'Sonraki fotoğraf',
    zoom: 'Büyüt',
    tourMap: 'Tur haritası',
    countryCode: 'Ülke kodu',
    contactWhatsApp: "WhatsApp'tan Ergin'e ulaşın",
    chatWhatsApp: "WhatsApp'ta Ergin Karakoyun ile sohbet edin",
    heroAlt: 'Alacakaranlıkta Ayasofya ve Boğaz: havadan görünüm',
    waTooltip: 'Çevrimiçi · Lisanslı İstanbul Rehberi',
  },
  ru: {
    currency: 'Валюта',
    language: 'Язык',
    toggleMenu: 'Открыть или закрыть меню навигации',
    mobileNav: 'Мобильная навигация',
    topStrip: 'Стамбул: дата, время и погода',
    quickActions: 'Быстрые действия',
    footer: 'Подвал сайта',
    breadcrumb: 'Навигационная цепочка',
    close: 'Закрыть',
    previousPhoto: 'Предыдущее фото',
    nextPhoto: 'Следующее фото',
    zoom: 'Увеличить',
    tourMap: 'Карта тура',
    countryCode: 'Код страны',
    contactWhatsApp: 'Связаться с Эргином в WhatsApp',
    chatWhatsApp: 'Написать Эргину Каракоюну в WhatsApp',
    heroAlt: 'Айя-София и Босфор в сумерках: вид с воздуха',
    waTooltip: 'Онлайн · Лицензированный гид по Стамбулу',
  },
  fr: {
    currency: 'Devise',
    language: 'Langue',
    toggleMenu: 'Ouvrir ou fermer le menu de navigation',
    mobileNav: 'Navigation mobile',
    topStrip: "Istanbul : date, heure et météo",
    quickActions: 'Actions rapides',
    footer: 'Pied de page',
    breadcrumb: "Fil d'Ariane",
    close: 'Fermer',
    previousPhoto: 'Photo précédente',
    nextPhoto: 'Photo suivante',
    zoom: 'Zoomer',
    tourMap: 'Carte de la visite',
    countryCode: 'Indicatif du pays',
    contactWhatsApp: 'Contacter Ergin sur WhatsApp',
    chatWhatsApp: 'Discuter avec Ergin Karakoyun sur WhatsApp',
    heroAlt: "Sainte-Sophie et le Bosphore au crépuscule : vue aérienne",
    waTooltip: "En ligne · Guide agréé à Istanbul",
  },
};
