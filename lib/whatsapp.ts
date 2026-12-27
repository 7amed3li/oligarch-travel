import { SEASONAL_TOURS, TOURS, type Locale } from '@/data/tours';
import pricesJson from '@/data/prices.json';
import { formatGuideFee, guideFee, isRouteTour } from '@/lib/routePricing';

// One WhatsApp entry greeting per locale, shared by every wa.me link on
// the site so no entry point opens an empty chat (cycle 231 batch).
// On a tour page the prefill names that tour and its published price
// (cycle 251 batch), so Ergin sees what the visitor is asking about.
export const WA_NUMBER = '905553255565';

export const WA_GREETING: Record<Locale, string> = {
  en: 'Hello Ergin! I am visiting your website and have a question about Istanbul tours.',
  de: 'Hallo Ergin! Ich bin auf Ihrer Website und habe eine Frage zu Ihren Istanbul-Touren.',
  zh: 'Ergin 您好！我在看您的网站，想咨询伊斯坦布尔私人游。',
  tr: 'Merhaba Ergin! Sitenizi inceliyorum, İstanbul turları hakkında bir sorum var.',
  ru: 'Здравствуйте, Эргин! Я на вашем сайте, у меня вопрос о турах по Стамбулу.',
  fr: "Bonjour Ergin ! Je suis sur votre site et j'ai une question sur vos visites d'Istanbul.",
};

export function waGreetingUrl(locale: Locale): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_GREETING[locale])}`;
}

const WA_TOUR_TEMPLATE: Record<Locale, (name: string, price: string) => string> = {
  en: (name, price) => `Hello Ergin! I am interested in ${name} (${price}). Is my date available?`,
  de: (name, price) => `Hallo Ergin! Ich interessiere mich für ${name} (${price}). Ist mein Termin verfügbar?`,
  zh: (name, price) => `Ergin 您好！我想咨询${name}（${price}）。请问我的日期有空吗？`,
  tr: (name, price) => `Merhaba Ergin! ${name} ile ilgileniyorum (${price}). Tarihim müsait mi?`,
  ru: (name, price) => `Здравствуйте, Эргин! Меня интересует ${name} (${price}). Свободна ли моя дата?`,
  fr: (name, price) => `Bonjour Ergin ! Je suis intéressé par ${name} (${price}). Ma date est-elle disponible ?`,
};

// Published price phrase per tour type, figures from data/prices.json.
function waTourPrice(locale: Locale, slug: string): string {
  const fee = (amount: number) => formatGuideFee(locale, amount);
  const guide: Record<Locale, string> = {
    en: `3 hours ${fee(guideFee(3))} or 6 hours ${fee(guideFee(6))} per group`,
    de: `3 Stunden ${fee(guideFee(3))} oder 6 Stunden ${fee(guideFee(6))} pro Gruppe`,
    zh: `3 小时每组 ${fee(guideFee(3))}，6 小时每组 ${fee(guideFee(6))}`,
    tr: `grup başına 3 saat ${fee(guideFee(3))} veya 6 saat ${fee(guideFee(6))}`,
    ru: `3 часа ${fee(guideFee(3))} или 6 часов ${fee(guideFee(6))} за группу`,
    fr: `3 heures ${fee(guideFee(3))} ou 6 heures ${fee(guideFee(6))} par groupe`,
  };
  if (isRouteTour(slug)) return guide[locale];
  const tp = (pricesJson as any).tours.find((t: any) => t.id === slug);
  if (slug === 'food-tour' && tp?.tastingPackage) {
    const pkg: Record<Locale, string> = {
      en: `guide ${guide.en}, optional tasting package ${fee(tp.tastingPackage.amount)} per person`,
      de: `Guide ${guide.de}, optionales Verkostungspaket ${fee(tp.tastingPackage.amount)} pro Person`,
      zh: `导游 ${guide.zh}，可选品尝套餐每人 ${fee(tp.tastingPackage.amount)}`,
      tr: `rehber ${guide.tr}, isteğe bağlı tadım paketi kişi başı ${fee(tp.tastingPackage.amount)}`,
      ru: `гид ${guide.ru}, необязательный дегустационный пакет ${fee(tp.tastingPackage.amount)} с человека`,
      fr: `guide ${guide.fr}, forfait dégustation optionnel ${fee(tp.tastingPackage.amount)} par personne`,
    };
    return pkg[locale];
  }
  if (tp?.luxuryGroup) {
    const yacht: Record<Locale, string> = {
      en: `standard ${fee(tp.perGroup)} per group, luxury ${fee(tp.luxuryGroup)} per group with drinks included`,
      de: `Standard ${fee(tp.perGroup)} pro Gruppe, Luxus ${fee(tp.luxuryGroup)} pro Gruppe mit Getränken`,
      zh: `标准游艇每组 ${fee(tp.perGroup)}，豪华游艇每组 ${fee(tp.luxuryGroup)}，含饮品`,
      tr: `standart grup başına ${fee(tp.perGroup)}, içecekler dahil lüks grup başına ${fee(tp.luxuryGroup)}`,
      ru: `стандартная ${fee(tp.perGroup)} за группу, люкс ${fee(tp.luxuryGroup)} за группу с напитками`,
      fr: `standard ${fee(tp.perGroup)} par groupe, luxe ${fee(tp.luxuryGroup)} par groupe avec boissons incluses`,
    };
    return yacht[locale];
  }
  if (SEASONAL_TOURS.includes(slug)) {
    const onRequest: Record<Locale, string> = {
      en: 'price on request',
      de: 'Preis auf Anfrage',
      zh: '价格面议',
      tr: 'fiyat sorularak verilir',
      ru: 'цена по запросу',
      fr: 'prix sur demande',
    };
    return onRequest[locale];
  }
  if (tp?.perGroup > 0) return fee(tp.perGroup);
  if (tp?.perPerson > 0) return fee(tp.perPerson);
  const free: Record<Locale, string> = {
    en: 'free',
    de: 'kostenlos',
    zh: '免费',
    tr: 'ücretsiz',
    ru: 'бесплатно',
    fr: 'gratuit',
  };
  return free[locale];
}

export function waTourUrl(locale: Locale, slug: string): string {
  const tour = TOURS[slug];
  if (!tour) return waGreetingUrl(locale);
  const text = WA_TOUR_TEMPLATE[locale](
    tour.content[locale].name,
    waTourPrice(locale, slug),
  );
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

/** Tour-aware WhatsApp URL for a pathname (/en/tours/food-tour) or a
 *  locale-relative segment (tours/food-tour); generic greeting elsewhere. */
export function waUrlForPath(locale: Locale, path: string): string {
  const m = path.match(/(?:^|\/)tours\/([a-z0-9-]+)\/?$/);
  return m ? waTourUrl(locale, m[1]) : waGreetingUrl(locale);
}
