import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  CULTURE_TOPICS,
  DISCOVER_PAGE,
  DISCOVER_PLACES,
  DISCOVER_UI,
} from '@/data/discover';
import { LOCALES, type Locale } from '@/data/tours';
import { altFor, ogLocale } from '@/lib/seo';
import { breadcrumbJsonLd, jsonLdString, touristDestinationJsonLd } from '@/lib/schema';
import { ARIA } from '@/lib/aria';

// Weekly ISR: public pages are prerendered and revalidated
// every 7 days instead of rendering on every request.
export const revalidate = 604800;

// Discover Istanbul (Ergin, 2026-11-30): a page that introduces and
// summarises Istanbul itself — the strait, the scale, the sights —
// so a visitor stays, reads and gets to know the city. Structure:
// hero → Istanbul at a glance (facts) → the four places → Turkish
// Culture article cards (each links to its own article page) → one
// soft line back to the tour builder. No prices, no booking form.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) return {};
  const loc = locale as Locale;
  const title = DISCOVER_UI[loc].title;
  const description = DISCOVER_PAGE[loc].intro;
  return {
    title: `${title} | BYZIST`,
    description,
    alternates: altFor('/discover-istanbul', loc),
    openGraph: { ...ogLocale(loc),
      title,
      description,
      url: `/${loc}/discover-istanbul`,
      siteName: 'BYZIST',
      type: 'website',
      images: ['/img/tour-hs-guided.webp'],
    },
  };
}

export default async function DiscoverIstanbulPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) notFound();
  const loc = locale as Locale;
  const ui = DISCOVER_UI[loc];
  const copy = DISCOVER_PAGE[loc];

  return (
    <>
      {/* Wave 5 (theme 5): TouristDestination — the hub introduces
          Istanbul and visibly lists all eight places with links;
          Tourism Tribe (2026): a destination links its attractions
          with includesAttraction. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            touristDestinationJsonLd({
              locale: loc,
              description: copy.intro,
              places: DISCOVER_PLACES.map((p) => ({
                name: p.name[loc],
                url: `https://www.byzist.com/${loc}/discover-istanbul/place/${p.id}`,
              })),
            }),
          ),
        }}
      />
      {/* Item 16: mirrors the visible breadcrumb in the hero below. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            breadcrumbJsonLd([
              { name: copy.home, url: `https://www.byzist.com/${loc}` },
              { name: ui.title, url: `https://www.byzist.com/${loc}/discover-istanbul` },
            ]),
          ),
        }}
      />
      {/* Hero, Hagia Sophia under a navy scrim, title + intro. */}
      <section className="di-hero">
        {/* Wave 11 (theme 11, Core Web Vitals): this image is the LCP
            element of the Discover hub, so it renders through next/image
            with priority + sizes instead of a plain img: right-sized
            AVIF/WebP per viewport, preloaded in the head. Fill matches the
            existing .di-hero-bg absolute-fill CSS; nothing visible changes. */}
        <Image
          className="di-hero-bg"
          src="/img/tour-hs-guided.webp"
          alt={ui.title}
          fill
          priority
          sizes="100vw"
        />
        <div className="di-hero-scrim" aria-hidden="true" />
        <div className="wrap di-hero-in">
          <nav className="crumb di-crumb" aria-label={ARIA[loc].breadcrumb}>
            <Link href={`/${loc}`}>{copy.home}</Link>
            <span className="crumb-sep" aria-hidden="true" />
            <span className="di-crumb-current">{ui.title}</span>
          </nav>
          <h1>{ui.title}</h1>
          <p className="di-intro">{copy.intro}</p>
        </div>
      </section>

      {/* Istanbul at a glance, the facts block. */}
      <section className="di-facts-sec">
        <div className="wrap">
          <h2 className="sec">{copy.factsTitle}</h2>
          <div className="di-facts">
            {copy.facts.map((f) => (
              <div className="di-fact" key={f.label}>
                <span className="di-fact-value">{f.value}</span>
                <span className="di-fact-label">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* From Byzantium to Istanbul, the city's story in short. */}
      <section className="di-history-sec">
        <div className="wrap">
          <h2 className="sec">{copy.historyTitle}</h2>
          <div className="di-history">
            {copy.history.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* The places, fuller presentation of the homepage cards. */}
      <section className="di-places-sec">
        <div className="wrap">
          <h2 className="sec">{copy.placesTitle}</h2>
          <p className="disc-sub">{copy.placesSub}</p>
          <div className="di-places">
            {DISCOVER_PLACES.map((p) => (
              <Link
                className="di-place"
                key={p.id}
                href={`/${loc}/discover-istanbul/place/${p.id}`}
              >
                <img src={p.img} alt={p.name[loc]} loading="lazy" />
                <div className="di-place-body">
                  <h3>{p.name[loc]}</h3>
                  <p>{p.text[loc]}</p>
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
      </section>

      {/* Turkish Culture, article cards linking to the blog pages. */}
      <section className="di-culture-sec">
        <div className="wrap">
          <h2 className="sec">{copy.cultureTitle}</h2>
          <p className="disc-sub">{copy.cultureSub}</p>
          <div className="di-topics">
            {CULTURE_TOPICS.map((t) => (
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
      </section>

      {/* Soft close, one line, one link back to the builder. */}
      <section className="di-cta-sec">
        <div className="wrap di-cta">
          <p>{copy.ctaLine}</p>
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
      </section>
    </>
  );
}
