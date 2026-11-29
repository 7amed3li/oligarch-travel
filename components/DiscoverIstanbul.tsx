'use client';

import { ATTRACTIONS, BUILDER_UI } from '@/data/builder';
import type { Locale } from '@/data/tours';

// Discover Istanbul (Ergin, 2026-11-29): short, simple introductions to
// the historic places, so visitors stay and explore. Each card jumps to
// the tour builder and opens that attraction's card there.
export default function DiscoverIstanbul({ locale }: { locale: Locale }) {
  const u = BUILDER_UI[locale];

  function openInBuilder(id: string) {
    document.getElementById('itinerary')?.scrollIntoView({ behavior: 'smooth' });
    // Let the scroll start, then ask the builder to open the card.
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('byzist:open-attraction', { detail: id }));
    }, 350);
  }

  return (
    <section id="discover" className="di-sec">
      <div className="wrap">
        <h2 className="sec">{u.discover_title}</h2>
        <p className="sec-sub">{u.discover_sub}</p>
        <div className="di-grid">
          {ATTRACTIONS.map((a) => {
            const c = a.content[locale];
            return (
              <article className="di-card" key={a.id}>
                <img src={`/img/${a.img}`} alt={c.name} loading="lazy" width={640} height={400} />
                <div className="di-body">
                  <h3>{c.name}</h3>
                  <p>{c.discover}</p>
                  <button
                    type="button"
                    className="di-cta"
                    onClick={() => openInBuilder(a.id)}
                  >
                    {u.discover_cta}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
