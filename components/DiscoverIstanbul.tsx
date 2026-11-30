import Link from 'next/link';
import { DISCOVER_PLACES, DISCOVER_UI } from '@/data/discover';
import type { Locale } from '@/data/tours';

// Discover Istanbul (Ergin, 2026-11-30): browsing-only section that
// replaces the old meeting-point block's spot on the homepage — four
// Old City places with a photo and a short introduction each. No
// booking buttons inside the entries by design; the builder above
// does the selling. The section is the teaser for the full Discover
// Istanbul page (city facts + Turkish-culture articles), linked
// from the heading area.
export default function DiscoverIstanbul({ locale }: { locale: Locale }) {
  const u = DISCOVER_UI[locale];
  return (
    <section className="disc-sec" id="discover" aria-label={u.title}>
      <div className="wrap">
        <div className="disc-head">
          <h2 className="sec">{u.title}</h2>
          <Link className="disc-more" href={`/${locale}/discover-istanbul`}>
            <span>{u.pageLink}</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
        <p className="disc-sub">{u.sub}</p>
        <div className="disc-grid">
          {DISCOVER_PLACES.map((p) => (
            <Link
              className="disc-card"
              key={p.id}
              href={`/${locale}/discover-istanbul/place/${p.id}`}
            >
              <img src={p.img} alt={p.name[locale]} loading="lazy" />
              <div className="disc-body">
                <h3>{p.name[locale]}</h3>
                <p>{p.text[locale]}</p>
                <span className="di-card-cue">
                  <span>{u.cardCta}</span>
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
  );
}
