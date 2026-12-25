import type { Locale } from '@/data/tours';

// One WhatsApp entry greeting per locale, shared by every wa.me link on
// the site so no entry point opens an empty chat (cycle 231 batch).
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
