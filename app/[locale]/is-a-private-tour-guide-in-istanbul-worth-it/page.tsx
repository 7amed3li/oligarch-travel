import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import GuideArticle, { GuideCrossLink, SplitTable } from '@/components/GuideArticle';
import { WORTH_IT_PAGE } from '@/data/guides';
import { LOCALES, type Locale } from '@/data/tours';
import { altFor, ogLocale } from '@/lib/seo';

// Weekly ISR: public pages are prerendered and revalidated
// every 7 days instead of rendering on every request.
export const revalidate = 604800;

// "Is a private tour guide in Istanbul worth it?" (batch C): the
// answer-first editorial the AI engines and organic results cite —
// honest pros/cons with price maths computed from data/prices.json,
// including when a private guide is NOT worth it.
const def = WORTH_IT_PAGE;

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

export default async function WorthItPage({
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
        [def.splitTableAfter ?? 0]: <SplitTable locale={loc} />,
        4: (
          <>
            <GuideCrossLink locale={loc} target="book-direct-vs-platforms" />
            <GuideCrossLink locale={loc} target="best-private-tour-guide-istanbul" />
            <GuideCrossLink locale={loc} target="how-much-does-a-private-tour-guide-in-istanbul-cost" />
          </>
        ),
      }}
    />
  );
}
