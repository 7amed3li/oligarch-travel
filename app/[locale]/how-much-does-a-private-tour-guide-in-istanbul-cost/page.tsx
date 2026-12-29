import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import GuideArticle, { GuideCrossLink, SplitTable, TourPriceTable } from '@/components/GuideArticle';
import { COST_PAGE } from '@/data/guides';
import { LOCALES, type Locale } from '@/data/tours';
import { altFor, ogLocale } from '@/lib/seo';

// Weekly ISR: public pages are prerendered and revalidated
// every 7 days instead of rendering on every request.
export const revalidate = 604800;

// "How much does a private tour guide in Istanbul cost?" (wave 12,
// theme 12): the price-intent answer page. The query-surface map's
// row 13 (Istanbul full day private tour price) had no dedicated
// page — competitors win it with an answer-first page and a
// published per-group price table. Every figure comes from
// data/prices.json and data/builder.ts via the shared tables.
const def = COST_PAGE;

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
      images: [def.img],
    },
  };
}

export default async function CostPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) notFound();
  const loc = locale as Locale;
  return (
    <GuideArticle
      locale={loc}
      def={def}
      slots={{
        [def.priceTableAfter ?? 0]: <TourPriceTable locale={loc} />,
        [def.splitTableAfter ?? 2]: <SplitTable locale={loc} />,
        4: (
          <>
            <GuideCrossLink locale={loc} target="is-a-private-tour-guide-in-istanbul-worth-it" />
            <GuideCrossLink locale={loc} target="best-private-tour-guide-istanbul" />
          </>
        ),
      }}
    />
  );
}
