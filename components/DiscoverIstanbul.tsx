import { DISCOVER_PLACES, DISCOVER_UI } from '@/data/discover';
import type { Locale } from '@/data/tours';

// Discover Istanbul (Ergin, 2026-11-30): browsing-only section that
// replaces the old meeting-point block's spot on the homepage — four
// Old City places with a photo and a short introduction each. No
// booking buttons inside the entries by design; the builder above
// does the selling.
export default function DiscoverIstanbul({ locale }: { locale: Locale }) {
  const u = DISCOVER_UI[locale];
  return (
    <section className="disc-sec" id="discover" aria-label={u.title}>
      <div className="wrap">
        <h2 className="sec">{u.title}</h2>
        <p className="disc-sub">{u.sub}</p>
        <div className="disc-grid">
          {DISCOVER_PLACES.map((p) => (
            <article className="disc-card" key={p.id}>
              <img src={p.img} alt={p.name[locale]} loading="lazy" />
              <div className="disc-body">
                <h3>{p.name[locale]}</h3>
                <p>{p.text[locale]}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
