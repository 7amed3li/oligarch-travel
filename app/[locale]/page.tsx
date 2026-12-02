import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import HomePage from '@/components/HomePage';
import { LOCALES, UI, type Locale } from '@/data/tours';
import { altFor } from '@/lib/seo';
import { getPrices } from '@/lib/prices';
import { jsonLdString, travelAgencyNode } from '@/lib/schema';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) return {};
  const loc = locale as Locale;
  return {
    title: `${UI[loc].hero_title} — BYZIST`,
    description: UI[loc].hero_sub,
    alternates: altFor('', loc),
    openGraph: {
      title: `${UI[loc].hero_title} — BYZIST`,
      description: UI[loc].hero_sub,
      url: `/${loc}`,
      siteName: 'BYZIST',
      type: 'website',
      images: [{ url: '/img/hero.webp', width: 1280, height: 720, alt: 'Istanbul Tours — BYZIST' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${UI[loc].hero_title} — BYZIST`,
      description: UI[loc].hero_sub,
      images: ['/img/hero.webp'],
    },
  };
}

export default async function LocaleHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) notFound();
  // Sitewide TravelAgency entity (item 11) — same stable @id the tour
  // pages reference as provider.
  const jsonLd = { '@context': 'https://schema.org', ...travelAgencyNode() };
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
