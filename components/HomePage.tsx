import { profileMetaFor } from '@/data/links';
import TabiiFeature from './TabiiFeature';
import TourBuilder from './TourBuilder';
import HeroVideo from './HeroVideo';
import GuideTeaser from './GuideTeaser';
import WhyBookDirect from './WhyBookDirect';
import TrustTicker from './TrustTicker';
import { TRUST, TRUST_NOTE, UI, VIDEO_URL, type Locale } from '@/data/tours';
import { type PriceConfig } from '@/lib/prices';
import { ARIA } from '@/lib/aria';
import { formatGuideFee } from '@/lib/routePricing';
import { waGreetingUrl } from '@/lib/whatsapp';

function ExternalIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export default function HomePage({ locale, prices }: { locale: Locale; prices: PriceConfig }) {
  const u = UI[locale];
  return (
    <>
      <div className="hero">
        <div className="hero-media">
          <HeroVideo
            poster="/img/hero.webp"
            webmSrc={VIDEO_URL}
            mp4Src="/img/hero-video.mp4"
            alt={ARIA[locale].heroAlt}
          />
          <div className="hero-shade"></div>
        </div>
        <div className="hero-content">
          <div className="wrap hero-wrap">
            <p className="hero-topline">{u.hero_topline}</p>
            <div className="hero-bottom">
              <h1>
                {(() => {
                  const ht = String(u.hero_title);
                  const ni = ht.indexOf('Ergin Karakoyun');
                  if (ni < 0) return ht;
                  return (
                    <>
                      {ht.slice(0, ni)}
                      <span className="hero-name">Ergin Karakoyun</span>
                      {ht.slice(ni + 'Ergin Karakoyun'.length)}
                    </>
                  );
                })()}
              </h1>
              <p className="hero-sub">{u.hero_sub}</p>
              <p className="hero-price">
                {String(u.hero_price || '')
                  .replace('{fee3}', formatGuideFee(locale, prices.builder?.guideFees?.['3'] ?? 0))
                  .replace('{fee6}', formatGuideFee(locale, prices.builder?.guideFees?.['6'] ?? 0))}
              </p>
              <div className="hero-cta">
                <a className="btn accent" href={`/${locale}#builder`}>
                  {u.see_tours}
                </a>
                <a
                  className="btn light"
                  href={waGreetingUrl(locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <TrustTicker items={TRUST[locale]} note={TRUST_NOTE[locale]} />

      {/* TÜRSAB band (owner, 2026-11-24): the association logo is a site
          requirement: it sits after the moving trust strip and before
          the Istanbul Tours heading, with the membership line under it. */}
      <section className="tursab-band" aria-label="TÜRSAB">
        <div className="wrap">
          <img
            className="tursab-logo"
            src="/img/tursab-logo.png"
            alt="TÜRSAB: Association of Turkish Travel Agencies"
            loading="lazy"
          />
          <p className="tursab-text">{u.tursab_text}</p>
        </div>
      </section>

      {/* Interactive tour builder (Ergin / ChatGPT concept, approved
          2026-11-29): build-your-own-itinerary with live basket + map.
          The Discover Istanbul introductions live inside the builder
          cards' expanded view (owner rule: no repeated blocks). */}
      <TourBuilder locale={locale} prices={prices} />

      {/* Discover Istanbul section removed from the homepage at
          Ergin's request (2026-12-11). The Discover pages stay live
          and indexed; header nav and footer link them, and each
          builder place card links its Discover place page. */}

      <WhyBookDirect locale={locale} title={u.why_title} items={u.why} />

      <GuideTeaser locale={locale} />

      {/* ONE TRT tabii block only (owner rule: no repetition): the
          feature section carries the logo, intro, behind-the-scenes
          strip and the gold watch button. */}
      <section id="tabii">
        <div className="wrap">
          <TabiiFeature locale={locale} />
        </div>
      </section>


<section className="alt" id="reviews">
        <div className="wrap">
          <h2 className="sec">{u.reviews_title}</h2>
          <div className="rv-stats">
            {u.stats.map((s: string) => {
              const i = s.indexOf(' · ');
              const value = i > 0 ? s.slice(0, i) : '';
              const label = i > 0 ? s.slice(i + 3) : s;
              const meta = profileMetaFor(s);
              const ctaText = meta
                ? (u.view_on || 'View on {platform}').replace('{platform}', meta.name)
                : '';
              const inner = (
                <>
                  {meta ? (
                    <div className="rv-stat-head">
                      <span className="rv-platform">
                        <img
                          className="rv-platform-logo"
                          src={meta.logo}
                          alt={meta.name}
                          loading="lazy"
                        />
                        {meta.name}
                      </span>
                      <span className="rv-ext-icon" aria-hidden="true">
                        <ExternalIcon />
                      </span>
                    </div>
                  ) : null}
                  <div className="rv-stat-body">
                    {value ? (
                      <div className="rv-stat-value">{value}</div>
                    ) : meta ? (
                      <img
                        className="rv-stat-badge-logo"
                        src={meta.logo}
                        alt={meta.name}
                        loading="lazy"
                      />
                    ) : null}
                    <div className={value ? 'rv-stat-label' : 'rv-stat-label rv-stat-solo'}>
                      {label}
                    </div>
                  </div>
                  {meta ? (
                    <div className="rv-stat-cta">
                      <span>{ctaText}</span>
                      <span className="rv-cta-arrow" aria-hidden="true">
                        →
                      </span>
                    </div>
                  ) : null}
                </>
              );
              return meta ? (
                <a
                  className="rv-stat rv-stat-link"
                  key={s}
                  href={meta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s}: ${ctaText}`}
                >
                  {inner}
                </a>
              ) : (
                <div className="rv-stat" key={s}>
                  {inner}
                </div>
              );
            })}
          </div>
          <div className="rv-quotes">
            {u.quotes.map(([q, a]: [string, string]) => {
              const qMeta = profileMetaFor(a);
              const qCta = qMeta
                ? (u.view_on || 'View on {platform}').replace('{platform}', qMeta.name)
                : '';
              return (
                <figure className="rv-quote" key={q.slice(0, 24)}>
                  <blockquote>{q}</blockquote>
                  <figcaption className="rv-quote-foot">
                    <span>{a}</span>
                    {qMeta ? (
                      <a
                        className="rv-quote-link"
                        href={qMeta.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <img
                          className="rv-quote-logo"
                          src={qMeta.logo}
                          alt={qMeta.name}
                          loading="lazy"
                        />
                        <span>{qCta}</span>
                        <ExternalIcon />
                      </a>
                    ) : null}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>
      <section className="legal-strip">
        <div className="wrap">
          <p>{u.legal_line}</p>
        </div>
      </section>
    </>
  );
}
