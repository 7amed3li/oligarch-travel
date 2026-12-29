import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import GuideArticle, {
  BookingLinks,
  DirectVsPlatformTable,
  GuideCrossLink,
} from '@/components/GuideArticle';
import { BOOK_DIRECT_PAGE } from '@/data/guides';
import { LOCALES, type Locale } from '@/data/tours';
import { altFor, ogLocale } from '@/lib/seo';

// Weekly ISR: public pages are prerendered and revalidated
// every 7 days instead of rendering on every request.
export const revalidate = 604800;

// "Book direct vs booking platforms": the honest comparison of the
// same private tour bought on byzist.com vs through a marketplace —
// per-group prices from data/prices.json, the platform column derived
// in the open from the stated 25–30% commission range, and a genuine
// "when a platform is better" section.
const def = BOOK_DIRECT_PAGE;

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

export default async function BookDirectPage({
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
        1: <DirectVsPlatformTable locale={loc} />,
        4: (
          <>
            <GuideCrossLink locale={loc} target="is-a-private-tour-guide-in-istanbul-worth-it" />
            <GuideCrossLink locale={loc} target="best-private-tour-guide-istanbul" />
            <BookingLinks locale={loc} />
          </>
        ),
      }}
    />
  );
}
