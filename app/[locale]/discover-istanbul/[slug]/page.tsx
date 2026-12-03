import { Fragment } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CULTURE_TOPICS, DISCOVER_PAGE, DISCOVER_UI } from '@/data/discover';
import { LOCALES, type Locale } from '@/data/tours';
import { altFor } from '@/lib/seo';
import { articleJsonLd, breadcrumbJsonLd, jsonLdString } from '@/lib/schema';
import ZoomImg from '@/components/ZoomImg';

export const dynamic = 'force-dynamic';

// Turkish Culture article pages (Ergin, 2026-11-30): one real page
// per topic under /[locale]/discover-istanbul/[slug], each with its
// own meta title/description and canonical — the blog layer that
// exists to be found on Google. Copy lives in CULTURE_TOPICS.
function findTopic(slug: string) {
  return CULTURE_TOPICS.find((t) => t.id === slug);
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
    openGraph: {
      title: topic.seoTitle[loc],
      description: topic.seoDesc[loc],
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
          <nav className="crumb" aria-label="Breadcrumb">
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

          <div className="di-article-foot">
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
