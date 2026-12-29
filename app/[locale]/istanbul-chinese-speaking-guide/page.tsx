import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import GuideArticle, { GuideCrossLink, ReviewsBlock, TourPriceTable } from '@/components/GuideArticle';
import { CHINESE_GUIDE_PAGE } from '@/data/guides';
import { LOCALES, type Locale } from '@/data/tours';
import { altFor, ogLocale } from '@/lib/seo';

// Weekly ISR: public pages are prerendered and revalidated
// every 7 days instead of rendering on every request.
export const revalidate = 604800;

// "Best private tour guide in Istanbul" (batch C): the organic answer
// to the query the local pack owns — grounded only in verifiable
// BYZIST facts (licence, 32 years, TÜRSAB 14998, published review
// scores with source links, published per-group prices).
const def = CHINESE_GUIDE_PAGE;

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

export default async function ChineseGuidePage({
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
        [def.reviewsAfter ?? 2]: <ReviewsBlock locale={loc} />,
        [def.priceTableAfter ?? 3]: <TourPriceTable locale={loc} />,
        4: (
          <>
            <GuideCrossLink locale={loc} target="best-private-tour-guide-istanbul" />
            <GuideCrossLink locale={loc} target="how-much-does-a-private-tour-guide-in-istanbul-cost" />
          </>
        ),
      }}
    />
  );
}
