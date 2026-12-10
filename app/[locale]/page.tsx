import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import HomePage from '@/components/HomePage';
import { LOCALES, UI, type Locale } from '@/data/tours';
import { altFor, ogLocale } from '@/lib/seo';
import { getPrices } from '@/lib/prices';
import { jsonLdString, travelAgencyNode, websiteNode } from '@/lib/schema';

export const dynamic = 'force-dynamic';
const HOME_TITLE: Record<Locale, string> = {
  en: 'Private Tour Guide in Istanbul: BYZIST',
  de: 'Privater Reiseführer in Istanbul: BYZIST',
  zh: '伊斯坦布尔私人导游: BYZIST',
  tr: "İstanbul'da Özel Rehber ve Özel Turlar: BYZIST",
  ru: 'Частный гид в Стамбуле: BYZIST',
  fr: 'Guide privé à Istanbul : BYZIST',
};


// Item 19: factual homepage description — guide, credentials, tour range
// and the real entry price computed from data/prices.json (never a
// hand-typed figure). The visible hero slogan on the page is unchanged.
function homeDescription(loc: Locale, fromPrice: string): string {
  switch (loc) {
    case 'de':
      return `Private Istanbul-Touren mit lizenziertem Guide Ergin Karakoyun, 32 Jahre in Sultanahmet, TÜRSAB 14998. Hagia Sophia, Topkapi-Palast, die Basare und eine private Bosporus-Yacht: ab ${fromPrice} pro Gruppe, Treffpunkt vor dem Four Seasons Hotel, Sultanahmet.`;
    case 'zh':
      return `持证导游 Ergin Karakoyun 的伊斯坦布尔私人游，苏丹艾哈迈德 32 年经验，TÜRSAB 14998。圣索菲亚、托普卡帕宫、巴扎与博斯普鲁斯私人游艇：每组 ${fromPrice} 起，集合于苏丹艾哈迈德四季酒店门前。`;
    case 'tr':
      return `Lisanslı rehber Ergin Karakoyun ile özel İstanbul turları, Sultanahmet'te 32 yıl, TÜRSAB 14998. Ayasofya, Topkapı Sarayı, çarşılar ve özel Boğaz yatı: grup başına ${fromPrice} fiyatından başlayan turlar, buluşma Four Seasons Hotel önü, Sultanahmet.`;
    case 'ru':
      return `Частные туры по Стамбулу с лицензированным гидом Эргином Каракоюном, 32 года в Султанахмете, TÜRSAB 14998. Айя-София, дворец Топкапы, базары и частная яхта на Босфоре: от ${fromPrice} за группу, встреча перед отелем Four Seasons, Султанахмет.`;
    case 'fr':
      return `Visites privées d'Istanbul avec le guide agréé Ergin Karakoyun, 32 ans à Sultanahmet, TÜRSAB 14998. Sainte-Sophie, le palais de Topkapi, les bazars et un yacht privé sur le Bosphore : à partir de ${fromPrice} par groupe, rendez-vous devant l'hôtel Four Seasons, Sultanahmet.`;
    default:
      return `Private Istanbul tours with licensed guide Ergin Karakoyun, 32 years in Sultanahmet, TÜRSAB 14998. Hagia Sophia, Topkapi Palace, the bazaars and a private Bosphorus yacht: from ${fromPrice} per group, meeting in front of the Four Seasons Hotel, Sultanahmet.`;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) return {};
  const loc = locale as Locale;
  const priced = getPrices().tours.filter((t) => t.perGroup > 0);
  const minGroup = Math.min(...priced.map((t) => t.perGroup));
  const description = homeDescription(loc, `€${minGroup}`);
  return {
    title: HOME_TITLE[loc],
    description,
    alternates: altFor('', loc),
    openGraph: { ...ogLocale(loc),
      title: HOME_TITLE[loc],
      description,
      url: `/${loc}`,
      siteName: 'BYZIST',
      type: 'website',
      images: [{ url: '/img/hero.webp', width: 1280, height: 720, alt: 'Istanbul Tours: BYZIST' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: HOME_TITLE[loc],
      description,
      images: ['/img/hero.webp'],
    },
  };
}

export default async function LocaleHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) notFound();
  // Sitewide TravelAgency entity (item 11) + WebSite node (item 15)
  // completing the Organization ↔ WebSite ↔ Person graph. Same stable
  // @ids the tour pages reference as provider/publisher.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [travelAgencyNode(), websiteNode()],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <HomePage locale={locale as Locale} prices={getPrices()} />
    </>
  );
}
