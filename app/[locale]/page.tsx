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
      return `Private Istanbul-Touren ab ${fromPrice} pro Gruppe bis 8 Personen, mit lizenziertem Guide Ergin Karakoyun, 32 Jahre in Sultanahmet, TÜRSAB 14998. Treffpunkt: Four Seasons Hotel, Sultanahmet.`;
    case 'zh':
      return `伊斯坦布尔私人游每组 ${fromPrice} 起，最多 8 人，持证导游 Ergin Karakoyun，苏丹艾哈迈德 32 年经验，TÜRSAB 14998。集合：苏丹艾哈迈德四季酒店门前。`;
    case 'tr':
      return `Özel İstanbul turları grup başına ${fromPrice} fiyatından başlar, 8 kişiye kadar. Lisanslı rehber Ergin Karakoyun, Sultanahmet'te 32 yıl, TÜRSAB 14998. Buluşma: Four Seasons Hotel önü.`;
    case 'ru':
      return `Частные туры по Стамбулу от ${fromPrice} за группу до 8 человек, лицензированный гид Эргин Каракоюн, 32 года в Султанахмете, TÜRSAB 14998. Встреча: отель Four Seasons.`;
    case 'fr':
      return `Visites privées d'Istanbul à partir de ${fromPrice} par groupe jusqu'à 8 personnes, guide agréé Ergin Karakoyun, 32 ans à Sultanahmet, TÜRSAB 14998. Rendez-vous : Four Seasons.`;
    default:
      return `Private Istanbul tours from ${fromPrice} per group of up to 8, with licensed guide Ergin Karakoyun, 32 years in Sultanahmet, TÜRSAB 14998. Meeting point: Four Seasons Hotel.`;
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
