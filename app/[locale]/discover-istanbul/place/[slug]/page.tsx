import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DISCOVER_PAGE, DISCOVER_PLACES, DISCOVER_UI, PLACE_UNESCO_IDS, TOUR_PLACES } from '@/data/discover';
import { UNESCO_HISTORIC_AREAS_URL } from '@/data/links';
import { LOCALES, TOURS, type Locale } from '@/data/tours';
import { SECTION_LASTMOD, altFor, formatUpdatedDate, ogLocale } from '@/lib/seo';
import { articleJsonLd, breadcrumbJsonLd, jsonLdString, touristAttractionJsonLd } from '@/lib/schema';
import AuthorByline from '@/components/AuthorByline';
import ZoomImg from '@/components/ZoomImg';
import { ARIA } from '@/lib/aria';

// Weekly ISR: public pages are prerendered and revalidated
// every 7 days instead of rendering on every request.
export const revalidate = 604800;

// Discover Istanbul place pages (2026-11-30): one real page per
// place under /[locale]/discover-istanbul/place/[slug], mirroring
// the culture article pages — breadcrumb, hero, the place's full
// text, a small gallery of honest site photos of the same place,
// and the same soft "Plan your day" close. No booking controls on
// the page itself; the builder link is the generic closing only.
function findPlace(slug: string) {
  return DISCOVER_PLACES.find((p) => p.id === slug);
}

export const dynamicParams = false;

export function generateStaticParams() {
  return DISCOVER_PLACES.map((place) => ({ slug: place.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!LOCALES.includes(locale as Locale)) return {};
  const place = findPlace(slug);
  if (!place) return {};
  const loc = locale as Locale;
  return {
    title: place.seoTitle[loc],
    description: place.seoDesc[loc],
    alternates: altFor(`/discover-istanbul/place/${slug}`, loc),
    openGraph: { ...ogLocale(loc),
      title: place.seoTitle[loc],
      description: place.seoDesc[loc],
      url: `/${loc}/discover-istanbul/place/${slug}`,
      siteName: 'BYZIST',
      type: 'website',
      images: [place.img],
    },
  };
}

export default async function DiscoverPlacePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!LOCALES.includes(locale as Locale)) notFound();
  const place = findPlace(slug);
  if (!place) notFound();
  const loc = locale as Locale;
  const ui = DISCOVER_UI[loc];
  const copy = DISCOVER_PAGE[loc];
  // Wave 7 (theme 7, internal linking): the reverse of TOUR_PLACES —
  // the tours that visit this place. The place pages sit at click
  // depth 1 (linked from the homepage and the Discover hub), while
  // the tour pages formed a separate island reachable only from each
  // other; this line is the bridge. Places no tour visits
  // (archaeology-museum, galata-tower, suleymaniye) render no line
  // rather than a forced one.
  const placeTours = Object.entries(TOUR_PLACES)
    .filter(([, places]) => places.includes(slug))
    .map(([tourId]) => tourId);

  return (
    <>
      {/* Item 15: Article — author Ergin, same seoTitle/seoDesc/image
          the page itself renders. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            articleJsonLd({
              headline: place.seoTitle[loc],
              description: place.seoDesc[loc],
              image: place.img,
              url: `https://www.byzist.com/${loc}/discover-istanbul/place/${slug}`,
              locale: loc,
              // Wave 9 (theme 9): dateModified matches the visible
              // "Last updated" line below and the sitemap lastmod.
              dateModified: SECTION_LASTMOD.discover,
            }),
          ),
        }}
      />
      {/* Wave 5 (theme 5): TouristAttraction — this page describes
          one fixed place; Aether (2026) notes single attractions are
          better served by TouristAttraction. Fields are the page's
          own visible data (name/text/image from DISCOVER_PLACES). */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            touristAttractionJsonLd({
              name: place.name[loc],
              description: place.text[loc],
              image: place.img,
              url: `https://www.byzist.com/${loc}/discover-istanbul/place/${slug}`,
            }),
          ),
        }}
      />
      {/* Item 16: mirrors the visible breadcrumb row below. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            breadcrumbJsonLd([
              { name: copy.home, url: `https://www.byzist.com/${loc}` },
              { name: ui.title, url: `https://www.byzist.com/${loc}/discover-istanbul` },
              {
                name: place.name[loc],
                url: `https://www.byzist.com/${loc}/discover-istanbul/place/${slug}`,
              },
            ]),
          ),
        }}
      />
      <div className="gp-head">
        <div className="wrap">
          <nav className="crumb" aria-label={ARIA[loc].breadcrumb}>
            <Link href={`/${loc}`}>{copy.home}</Link>
            <span className="crumb-sep" aria-hidden="true" />
            <Link href={`/${loc}/discover-istanbul`}>{ui.title}</Link>
            <span className="crumb-sep" aria-hidden="true" />
            <span className="crumb-current">{place.name[loc]}</span>
          </nav>
        </div>
      </div>

      <article className="di-article">
        <div className="wrap di-article-in">
          <h1>{place.name[loc]}</h1>
          {/* Wave 6 (theme 6): visible byline — Google's "Who": it must be
              self-evident who authored the content. Links to /guide. */}
          <AuthorByline locale={loc} />
          <ZoomImg
            className="di-article-img"
            src={place.img}
            alt={place.name[loc]}
            locale={loc}
          />
          <p>{place.text[loc]}</p>

          {place.gallery.length > 0 ? (
            <div
              className={
                place.gallery.length === 1 ? 'di-gallery one' : 'di-gallery'
              }
            >
              {place.gallery.map((g) => (
                <ZoomImg key={g} src={g} alt={place.name[loc]} locale={loc} loading="lazy" />
              ))}
            </div>
          ) : null}

          <div className="di-article-foot">
            {placeTours.length > 0 ? (
              <p className="di-tour-line">
                {copy.seeOnTour}{' '}
                {placeTours.map((tourId, i) => (
                  <span key={tourId}>
                    {i > 0 ? ' · ' : ''}
                    <Link href={`/${loc}/tours/${tourId}`}>
                      {TOURS[tourId].content[loc].name}
                    </Link>
                  </span>
                ))}
              </p>
            ) : null}
            {/* Wave 8 (theme 8, digital PR): the UNESCO source line.
                Only the four places the listing names explicitly get
                it; the other four render nothing rather than a forced
                link. A cited source raises the page's own chance of
                being cited (inurdemirel, wave 8). */}
            {PLACE_UNESCO_IDS.includes(slug) ? (
              <p className="di-source-line">
                {copy.sourceLabel}{' '}
                <a
                  href={UNESCO_HISTORIC_AREAS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {copy.sourceLinkText}
                </a>
              </p>
            ) : null}
            {/* Wave 9 (theme 9): visible "Last updated", reading the
                same honest per-section date as the sitemap (lib/seo.ts
                SECTION_LASTMOD). Freshness is what RAG engines reward;
                the date moves only when the section's data changes. */}
            <p className="di-source-line">
              {copy.updatedLabel}: {formatUpdatedDate(SECTION_LASTMOD.discover, loc)}
            </p>
            <Link
              className="di-back"
              href={`/${loc}/discover-istanbul`}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 12H5" />
                <path d="M11 18l-6-6 6-6" />
              </svg>
              <span>{copy.backToIndex}</span>
            </Link>
            <p className="di-article-cta-line">{copy.ctaLine}</p>
            <Link href={`/${loc}#builder`} className="gp-btn-primary">
              <span>{copy.ctaLink}</span>
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
