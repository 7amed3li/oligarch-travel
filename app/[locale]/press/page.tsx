import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PressPage from '@/components/PressPage';
import { PRESS_PAGE } from '@/data/press';
import { LOCALES, type Locale } from '@/data/tours';
import { altFor, ogLocale } from '@/lib/seo';

// Weekly ISR: public pages are prerendered and revalidated
// every 7 days instead of rendering on every request.
export const revalidate = 604800;

// Press / media page (SEO sprint wave 8, theme 8: digital PR and
// backlinks). The mention kit as one citable page: the story in one
// paragraph, the facts editors need, how to cite BYZIST, the logo,
// and the WhatsApp contact route. All facts are already published
// on the site; prices render from data/prices.json via the shared
// TourPriceTable.
const def = PRESS_PAGE;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) return {};
  const loc = locale as Locale;
  return {
    title: def.seoTitle[loc],
    description: def.seoDesc[loc],
    alternates: altFor(`/${def.slug}`, loc),
    openGraph: { ...ogLocale(loc),
      title: def.seoTitle[loc],
      description: def.seoDesc[loc],
      url: `/${loc}/${def.slug}`,
      siteName: 'BYZIST',
      type: 'website',
      images: ['/img/byzist-logo.png'],
    },
  };
}

export default async function PressRoutePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) notFound();
  const loc = locale as Locale;
  return <PressPage locale={loc} />;
}
