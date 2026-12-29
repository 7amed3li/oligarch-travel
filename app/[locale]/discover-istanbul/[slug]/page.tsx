import { Fragment } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ARTICLE_TOUR, CULTURE_TOPICS, DISCOVER_PAGE, DISCOVER_UI } from '@/data/discover';
import { LOCALES, TOURS, type Locale } from '@/data/tours';
import { SECTION_LASTMOD, altFor, formatUpdatedDate, ogLocale } from '@/lib/seo';
import { articleJsonLd, breadcrumbJsonLd, jsonLdString } from '@/lib/schema';
import AuthorByline from '@/components/AuthorByline';
import ZoomImg from '@/components/ZoomImg';
import { ARIA } from '@/lib/aria';

// Weekly ISR: public pages are prerendered and revalidated
// every 7 days instead of rendering on every request.
export const revalidate = 604800;

// Turkish Culture article pages (Ergin, 2026-11-30): one real page
// per topic under /[locale]/discover-istanbul/[slug], each with its
// own meta title/description and canonical — the blog layer that
// exists to be found on Google. Copy lives in CULTURE_TOPICS.
function findTopic(slug: string) {
  return CULTURE_TOPICS.find((t) => t.id === slug);
}

// Related reading at the foot of each culture article: three sibling
// topics chosen by subject (bazaar crafts, food and drink, architecture
// and seasons), rendered with the Discover index's own card pattern.
// Every topic appears in at least two other articles' lists, so each
// article carries contextual links from its neighbours, not only the
// index and the footer.
const CULTURE_RELATED: Record<string, string[]> = {
  'turkish-carpets': ['iznik-tiles', 'bazaar-gold', 'bazaar-spices'],
  'iznik-tiles': ['turkish-carpets', 'mimar-sinan', 'mosques-of-istanbul'],
  'bazaar-gold': ['bazaar-spices', 'saffron', 'turkish-carpets'],
  saffron: ['bazaar-spices', 'bazaar-gold', 'turkish-delight'],
  'bazaar-spices': ['saffron', 'bazaar-gold', 'turkish-coffee'],
  'turkish-baklava': ['turkish-delight', 'turkish-coffee', 'turkish-tea'],
  'turkish-coffee': ['turkish-tea', 'turkish-baklava', 'bazaar-spices'],
  'turkish-delight': ['turkish-baklava', 'turkish-coffee', 'saffron'],
  'turkish-tea': ['turkish-coffee', 'ayran', 'iskender-and-doner'],
  'iskender-and-doner': ['ayran', 'turkish-tea', 'turkish-baklava'],
  ayran: ['iskender-and-doner', 'turkish-tea', 'turkish-baklava'],
  'mimar-sinan': ['mosques-of-istanbul', 'iznik-tiles', 'istanbul-in-winter'],
  'mosques-of-istanbul': ['mimar-sinan', 'iznik-tiles', 'istanbul-in-winter'],
  'istanbul-in-winter': ['mosques-of-istanbul', 'mimar-sinan', 'turkish-coffee'],
};

export const dynamicParams = false;

export function generateStaticParams() {
  return CULTURE_TOPICS.map((t) => ({ slug: t.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!LOCALES.includes(locale as Locale)) return {};
  const topic = findTopic(slug);
  if (!topic) return {};
  const loc = locale as Locale;
  return {
    title: topic.seoTitle[loc],
    description: topic.seoDesc[loc],
    alternates: altFor(`/discover-istanbul/${slug}`, loc),
    openGraph: { ...ogLocale(loc),
      title: topic.seoTitle[loc],
      description: topic.seoDesc[loc],
      url: `/${loc}/discover-istanbul/${slug}`,
      siteName: 'BYZIST',
      type: 'website',
      ...(topic.img ? { images: [topic.img] } : {}),
    },
  };
}

export default async function CultureArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!LOCALES.includes(locale as Locale)) notFound();
  const topic = findTopic(slug);
  if (!topic) notFound();
  const loc = locale as Locale;
  const ui = DISCOVER_UI[loc];
  const copy = DISCOVER_PAGE[loc];
  const related = (CULTURE_RELATED[slug] ?? [])
    .map((id) => findTopic(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  // Wave 7 (theme 7, internal linking): the one tour that covers
  // this article's subject (ARTICLE_TOUR in data/discover.ts).
  // Articles are the site's indexed content layer; until now they
  // linked only to each other, the hub and the guide page, never to
  // a tour. Two articles have no match and render no line.
  const articleTour = ARTICLE_TOUR[slug];

  return (
    <>
      {/* Item 15: Article — author Ergin, same seoTitle/seoDesc/image
          the page itself renders. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            articleJsonLd({
              headline: topic.seoTitle[loc],
              description: topic.seoDesc[loc],
              image: topic.img,
              url: `https://www.byzist.com/${loc}/discover-istanbul/${slug}`,
              locale: loc,
              // Wave 9 (theme 9): dateModified matches the visible
              // "Last updated" line below and the sitemap lastmod.
              dateModified: SECTION_LASTMOD.discover,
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
                name: topic.title[loc],
                url: `https://www.byzist.com/${loc}/discover-istanbul/${slug}`,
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
            <span className="crumb-current">{topic.title[loc]}</span>
          </nav>
        </div>
      </div>

      <article className="di-article">
        <div className="wrap di-article-in">
          <h1>{topic.title[loc]}</h1>
          {/* Wave 6 (theme 6): visible byline — Google's "Who": it must be
              self-evident who authored the content. Links to /guide. */}
          <AuthorByline locale={loc} />
          {topic.img ? (
            <ZoomImg
              className="di-article-img"
              src={topic.img}
              alt={topic.title[loc]}
              locale={loc}
            />
          ) : null}
          {topic.body[loc].map((para, i) => (
            <Fragment key={i}>
              {topic.sectionImgs?.[i] ? (
                <figure className="di-article-fig">
                  <ZoomImg
                    className="di-article-img"
                    src={topic.sectionImgs[i].src}
                    alt={topic.sectionImgs[i].alt[loc]}
                    locale={loc}
                  />
                  {topic.sectionImgs[i].credit ? (
                    <figcaption className="di-article-credit">
                      Photo:{' '}
                      <a
                        href={topic.sectionImgs[i].credit!.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {topic.sectionImgs[i].credit!.author}
                      </a>
                      ,{' '}
                      <a
                        href={topic.sectionImgs[i].credit!.licenceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {topic.sectionImgs[i].credit!.licence}
                      </a>
                    </figcaption>
                  ) : null}
                </figure>
              ) : null}
              <p>{para}</p>
              {i === 0 && topic.img2 ? (
                <ZoomImg
                  className="di-article-img"
                  src={topic.img2}
                  alt={topic.title[loc]}
                  locale={loc}
                />
              ) : null}
            </Fragment>
          ))}

          {related.length ? (
            <div className="di-related">
              <h2 className="di-related-title">{copy.cultureTitle}</h2>
              <div className="di-topics di-related-grid">
                {related.map((t) => (
                  <Link
                    className="di-topic"
                    key={t.id}
                    href={`/${loc}/discover-istanbul/${t.id}`}
                  >
                    {t.img ? (
                      <img src={t.img} alt={t.title[loc]} loading="lazy" />
                    ) : null}
                    <div className="di-topic-body">
                      <h3>{t.title[loc]}</h3>
                      <p>{t.teaser[loc]}</p>
                      <span className="di-card-cue">
                        <span>{ui.cardCta}</span>
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14" />
                          <path d="M13 6l6 6-6 6" />
                        </svg>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          <div className="di-article-foot">
            {articleTour ? (
              <p className="di-tour-line">
                {copy.seeTour}{' '}
                <Link href={`/${loc}/tours/${articleTour}`}>
                  {TOURS[articleTour].content[loc].name}
                </Link>
              </p>
            ) : null}
            {/* Wave 9 (theme 9, AI search visibility): the cited source
                line (Princeton/KDD 2024 "Cite Sources" method: citing
                sources is the strongest citation tactic, and low-ranked
                pages gain most). Only articles with a verified source
                get the line; istanbul-in-winter has none and renders
                nothing rather than a forced link. */}
            {topic.source ? (
              <p className="di-source-line">
                {copy.sourceLabel}{' '}
                <a
                  href={topic.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {topic.source.text[loc]}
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
