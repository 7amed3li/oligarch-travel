import type { Metadata } from 'next';
import { altFor, ogLocale, tourDescription, tourFactLine, tourTitle } from '@/lib/seo';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AddToBooking from '@/components/AddToBooking';
import DisplayPrice from '@/components/DisplayPrice';
import FoodPlanBox from '@/components/FoodPlanBox';
import RoutePlanBox from '@/components/RoutePlanBox';
import TourFacts from '@/components/TourFacts';
import { tourFacts } from '@/data/facts';
import NatGeoFilm from '@/components/NatGeoFilm';
import NightFilm from '@/components/NightFilm';
import TourHeroGallery from '@/components/TourHeroGallery';
import {
  LOCALES,
  NIGHT_STORY,
  RATINGS,
  REQUEST_ONLY_TOURS,
  SEASONAL_TOURS,
  TOUR_ORDER,
  TOURS,
  UI,
  meetingPoint,
  type Locale,
  TOUR_GALLERY,
  TOUR_IMAGE_ALT,
} from '@/data/tours';
import { getPrices, priceOf, pricesById } from '@/lib/prices';
import { DISCOVER_PLACES, TOUR_PLACES } from '@/data/discover';
import { priceDisplay, type DispCur } from '@/lib/cart';
import { jsonLdString, tourJsonLd } from '@/lib/schema';
import { ARIA } from '@/lib/aria';
import { ROUTE_CTA, ROUTE_PRICE_LABEL, isRouteTour } from '@/lib/routePricing';

// Weekly ISR: public pages are prerendered and revalidated
// every 7 days instead of rendering on every request.
export const revalidate = 604800;

const COMPANION_IMG_POS: Record<string, string> = {
  'hagia-sophia': 'center 58%',
  'topkapi-palace': 'center 35%',
  'basilica-cistern': 'center 50%',
  'sultanahmet-hippodrome': 'center 20%',
  'full-day-istanbul': 'center 40%',
  'bazaars-tour': 'center 20%',
};

const PAGE_COPY: Record<
  Locale,
  {
    experienceKicker: string;
    guideKicker: string;
    guideMeta: string;
    guideLink: string;
    openMaps: string;
    moreKicker: string;
    moreTitle: string;
    allTours: string;
    directLine: string;
    ticketAvailable: string;
    priceLabel: string;
    placeMore: string;
    home: string;
  }
> = {
  en: {
    experienceKicker: 'The Experience',
    guideKicker: 'Your Licensed Guide',
    guideMeta: '32 yrs in Sultanahmet · Founding Delegate · TÜRSAB 14998',
    guideLink: 'Meet Ergin',
    openMaps: 'Open in Google Maps',
    moreKicker: 'Continue Exploring',
    moreTitle: 'Pair with another Istanbul experience',
    allTours: 'All tours',
    directLine: 'Private · Direct with Ergin',
    ticketAvailable: 'Skip-the-line tickets optional',
    priceLabel: 'Price',
    placeMore: 'More about: ',
    home: 'Home',
  },
  de: {
    experienceKicker: 'Das Erlebnis',
    guideKicker: 'Ihr lizenzierter Guide',
    guideMeta: '32 Jahre in Sultanahmet · Gründungsdelegierter · TÜRSAB 14998',
    guideLink: 'Ergin kennenlernen',
    openMaps: 'In Google Maps öffnen',
    moreKicker: 'Weitere private Touren',
    moreTitle: 'Dazu passt eine weitere Tour',
    allTours: 'Alle Touren',
    directLine: 'Privat · Direkt bei Ergin',
    ticketAvailable: 'Tickets ohne Anstehen optional',
    priceLabel: 'Preis',
    placeMore: 'Mehr dazu: ',
    home: 'Startseite',
  },
  zh: {
    experienceKicker: '行程体验',
    guideKicker: '您的持证导游',
    guideMeta: '在苏丹艾哈迈德带团 32 年 · 协会创始代表 · TÜRSAB 14998',
    guideLink: '认识 Ergin',
    openMaps: '在地图中查看',
    moreKicker: '探索更多私人行程',
    moreTitle: '再看看其他伊斯坦布尔私人行程',
    allTours: '查看全部',
    directLine: '私人团 · Ergin 直订',
    ticketAvailable: '可选免排队门票',
    priceLabel: '价格',
    placeMore: '深入了解：',
    home: '首页',
  },
  tr: {
    experienceKicker: 'Tur Deneyimi',
    guideKicker: 'Lisanslı Rehberiniz',
    guideMeta: 'Sultanahmet’te 32 yıl · Kurucu Delege · TÜRSAB 14998',
    guideLink: 'Ergin’i Tanıyın',
    openMaps: 'Haritada aç',
    moreKicker: 'Devamı',
    moreTitle: 'Diğer özel İstanbul turları',
    allTours: 'Tüm turlar',
    directLine: 'Özel · Doğrudan Ergin ile',
    ticketAvailable: 'Hızlı giriş bileti opsiyonel',
    priceLabel: 'Fiyat',
    placeMore: 'Daha fazlası: ',
    home: 'Ana Sayfa',
  },
  ru: {
   "allTours": "Все туры",
   "directLine": "Частный тур · Напрямую с Эргином",
   "experienceKicker": "Впечатления",
   "guideKicker": "Ваш лицензированный гид",
   "guideLink": "Познакомиться с Эргином",
   "guideMeta": "32 года в Султанахмете · Делегат-основатель · TÜRSAB 14998",
   "home": "Главная",
   "moreKicker": "Продолжить знакомство",
   "moreTitle": "Дополните программу другой экскурсией по Стамбулу",
   "openMaps": "Открыть в Google Картах",
   "priceLabel": "Цена",
   "placeMore": "Подробнее: ",
   "ticketAvailable": "Билеты без очереди: по желанию"
  },
  "fr": {
   "allTours": "Toutes les visites",
   "directLine": "Privé · En direct avec Ergin",
   "experienceKicker": "L'expérience",
   "guideKicker": "Votre guide agréé",
   "guideLink": "Rencontrez Ergin",
   "guideMeta": "32 ans à Sultanahmet · Délégué fondateur · TÜRSAB 14998",
   "home": "Accueil",
   "moreKicker": "Continuez d'explorer",
   "moreTitle": "Associez à une autre expérience d'Istanbul",
   "openMaps": "Ouvrir dans Google Maps",
   "priceLabel": "Prix",
   "placeMore": "En savoir plus : ",
   "ticketAvailable": "Billets coupe-file en option"
  }
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(TOURS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!LOCALES.includes(locale as Locale) || !TOURS[slug]) return {};
  const loc = locale as Locale;
  const c = TOURS[slug].content[loc];
  // Items 19/20: title + description are generated from the same data
  // objects the page renders (content, prices.json, meeting point) —
  // never hand-typed, so they cannot drift from the visible facts.
  const prices = getPrices();
  const tp = priceOf(prices, slug);
  const seasonal = SEASONAL_TOURS.includes(slug);
  const noPrice = seasonal || REQUEST_ONLY_TOURS.includes(slug);
  const title = tourTitle(loc, slug, c);
  const description = tourDescription(loc, slug, c, tp, meetingPoint(loc, slug), noPrice, prices.builder?.guideFees);
  return {
    title,
    description,
    alternates: altFor(`/tours/${slug}`, loc),
    openGraph: { ...ogLocale(loc), title, description, url: `/${loc}/tours/${slug}`, siteName: 'BYZIST', type: 'website', images: [`/img/${TOURS[slug].img}`] },
  };
}

export default async function TourPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!LOCALES.includes(locale as Locale) || !TOURS[slug]) notFound();
  const loc = locale as Locale;
  const u = UI[loc];
  const copy = PAGE_COPY[loc] ?? PAGE_COPY.en;
  const t = TOURS[slug];
  const c = t.content[loc];
  const prices = getPrices();
  const byId = pricesById(prices);
  const tp = priceOf(prices, slug);
  // Guest's display currency (header switcher): every currency's
  // string is computed here from the same price data and the client
  // picks the chosen one after mount (<DisplayPrice />). Reading the
  // oligarch_cur cookie on the server forced dynamic rendering.
  const priceVariants = (tpArg: typeof tp) =>
    Object.fromEntries(
      (['EUR', 'USD', 'TRY', 'CNY'] as DispCur[]).map((cur) => [
        cur,
        priceDisplay(tpArg, u, cur, loc, prices.builder?.guideFees),
      ]),
    ) as Record<DispCur, string>;

  const seasonal = SEASONAL_TOURS.includes(slug);
  const requestOnly = REQUEST_ONLY_TOURS.includes(slug);
  const noPrice = seasonal || requestOnly;
  // Seasonal and request-only tours are never addable as a second
  // tour. The food tour is not either (Ergin, 2026-12-05): it is a
  // builder plan block, never a fixed-cart item, so it stays out of
  // every fixed-cart path, this list included.
  const others = TOUR_ORDER.filter(
    (id) =>
      id !== slug &&
      id !== 'food-tour' &&
      !isRouteTour(id) &&
      !SEASONAL_TOURS.includes(id) &&
      !REQUEST_ONLY_TOURS.includes(id),
  ).map((id) => ({
    id,
    name: TOURS[id].content[loc].name,
    price: priceOf(prices, id),
  }));

  // Companion cards only ever point at bookable tours (a seasonal or
  // request-only tour has no price to show in the card footer).
  const bookableOrder = TOUR_ORDER.filter(
    (id) => !SEASONAL_TOURS.includes(id) && !REQUEST_ONLY_TOURS.includes(id),
  );
  const currentIdx = bookableOrder.indexOf(slug);
  const rotated = [
    ...bookableOrder.slice(currentIdx + 1),
    ...bookableOrder.slice(0, Math.max(0, currentIdx)),
  ];
  const companions = rotated.slice(0, 3);

  const routeTour = isRouteTour(slug);
  const isFree = !routeTour && tp.perGroup === 0 && tp.perPerson === 0;
  const ratingText = RATINGS[slug]?.[loc] as string | undefined;
  const meetAddr = meetingPoint(loc, slug);
  // Wave 1: contextual links from this indexed tour page to its place
  // pages, the site's stuck set in Google. Place names come from the
  // place data itself, so every locale shows its own native name.
  const linkedPlaces = (TOUR_PLACES[slug] ?? [])
    .map((id) => DISCOVER_PLACES.find((p) => p.id === id))
    .filter((p): p is (typeof DISCOVER_PLACES)[number] => Boolean(p));
  const mapsHref = slug === 'bosphorus-yacht' ? "https://maps.app.goo.gl/rtrEtwKDpP1rraF18" : "https://maps.app.goo.gl/vTuGMLWqoP2tgWH59";
  const gallery = TOUR_GALLERY[slug] ?? [t.img];
  // Batch E: per-image factual alt text for this locale, where defined.
  const altSrc = TOUR_IMAGE_ALT[slug];
  const imageAlts = altSrc
    ? Object.fromEntries(
        Object.entries(altSrc).map(([img, per]) => [img, per[loc]]),
      )
    : undefined;

  // Structured data (items 11–14, 16): built from the same `tp` price
  // object and `c` content this page renders — schema can never drift
  // from the visible page. The BreadcrumbList mirrors the visible
  // breadcrumb row rendered at the top of the body section below.
  const breadcrumb = [
    { name: copy.home, url: `https://www.byzist.com/${loc}` },
    { name: u.nav_tours, url: `https://www.byzist.com/${loc}#builder` },
    { name: c.name, url: `https://www.byzist.com/${loc}/tours/${slug}` },
  ];
  // Items 41–44 (batch C): price table, worth-it capsule, good-to-know
  // and FAQ — built from the same data objects; the FAQ strings are
  // mirrored verbatim into the FAQPage schema node (item 16).
  const facts = tourFacts({
    locale: loc,
    slug,
    content: c,
    price: tp,
    meeting: meetAddr,
    seasonal,
    requestOnly,
    requestBadge: u.request_badge,
    depositPercent: prices.depositPercent,
    guideFees: prices.builder?.guideFees,
  });
  const jsonLd = tourJsonLd({
    locale: loc,
    slug,
    tour: t,
    content: c,
    price: tp,
    seasonal: noPrice,
    breadcrumb,
    faq: facts.faq,
    guideFees: prices.builder?.guideFees,
  });
  // Item 28: answer capsule rendered under the H1 in the hero.
  const factLine = tourFactLine(loc, slug, c, tp, meetAddr, noPrice, prices.builder?.guideFees);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <TourHeroGallery
        locale={loc}
        backLabel={u.nav_tours}
        title={c.name}
        tagline={c.tagline}
        factLine={factLine}
        duration={c.duration}
        group={c.group}
        rating={ratingText}
        images={gallery}
        imageAlts={imageAlts}
      />

      <section className="td-body-sec">
        <div className="wrap">
          <nav className="crumb td-crumb" aria-label={ARIA[loc].breadcrumb}>
            <Link href={`/${loc}`}>{copy.home}</Link>
            <span className="crumb-sep" aria-hidden="true" />
            <Link href={`/${loc}#builder`}>{u.nav_tours}</Link>
            <span className="crumb-sep" aria-hidden="true" />
            <span className="crumb-current">{c.name}</span>
          </nav>
          <div className="td-ribbon">
            <div className="td-spec">
              <span className="td-spec-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
              </span>
              <div className="td-spec-text">
                <span className="lbl">{u.duration}</span>
                <strong>{c.duration}</strong>
              </div>
            </div>

            <div className="td-spec">
              <span className="td-spec-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
              <div className="td-spec-text">
                <span className="lbl">{u.group_size}</span>
                <strong>{c.group}</strong>
              </div>
            </div>

            <div className="td-spec td-spec-meeting">
              <span className="td-spec-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
                  <circle cx="12" cy="10" r="2.3" />
                </svg>
              </span>
              <div className="td-spec-text">
                <span className="lbl">{u.meeting_label}</span>
                <strong>{meetAddr}</strong>
              </div>
            </div>

            <div className="td-spec td-spec-price">
              <span className="td-spec-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                  <circle cx="7" cy="7" r="1.3" fill="currentColor" stroke="none" />
                </svg>
              </span>
              <div className="td-spec-text">
                <span className="lbl">{routeTour ? ROUTE_PRICE_LABEL[loc] : noPrice || isFree ? copy.priceLabel : u.price_from}</span>
                <strong>
                  {seasonal ? u.night_badge : requestOnly ? u.request_badge : <DisplayPrice variants={priceVariants(tp)} />}
                </strong>
              </div>
            </div>
          </div>

          {noPrice ? null : (
            <div className="td-mobile-cta">
              <div className="td-mc-price">
                <small>{copy.directLine}</small>
                <strong>{<DisplayPrice variants={priceVariants(tp)} />}</strong>
              </div>
              <a className="td-mc-btn" href="#tour-bookbox">
                {routeTour ? ROUTE_CTA[loc] : u.book_now}
              </a>
            </div>
          )}

          <div className="td-main">
            <div className="td-story">
              <div className="td-story-card">
                <p className="td-kicker">{copy.experienceKicker}</p>
                <p className="td-desc">{c.intro}</p>
                <p className="td-desc">{c.desc}</p>
                {linkedPlaces.length > 0 && (
                  <p className="td-place-links">
                    {copy.placeMore}
                    {linkedPlaces.map((p, i) => (
                      <span key={p.id}>
                        {i > 0 && <span aria-hidden="true"> · </span>}
                        <Link href={`/${loc}/discover-istanbul/place/${p.id}`}>{p.name[loc]}</Link>
                      </span>
                    ))}
                  </p>
                )}
              </div>

              {slug === 'topkapi-night' && (
                <div className="td-night-card">
                  <p className="td-kicker">{NIGHT_STORY[loc].kicker}</p>
                  <h3 className="td-night-title">{NIGHT_STORY[loc].title}</h3>
                  {NIGHT_STORY[loc].paras.map((p) => (
                    <p className="td-desc" key={p.slice(0, 24)}>
                      {p}
                    </p>
                  ))}
                  <div className="td-night-facts">
                    {NIGHT_STORY[loc].facts.map((f) => (
                      <div className="td-night-fact" key={f.k}>
                        <span>{f.k}</span>
                        <strong>{f.v}</strong>
                      </div>
                    ))}
                  </div>
                  <NightFilm
                    title={NIGHT_STORY[loc].filmTitle}
                    play={NIGHT_STORY[loc].filmPlay}
                    caption={NIGHT_STORY[loc].filmCaption}
                  />
                  <NatGeoFilm
                    title={NIGHT_STORY[loc].natgeoTitle}
                    play={NIGHT_STORY[loc].natgeoPlay}
                    caption={NIGHT_STORY[loc].natgeoCaption}
                  />
                  <p className="td-night-sources">
                    {NIGHT_STORY[loc].sources.split('millisaraylar.gov.tr')[0]}
                    <a
                      href="https://www.millisaraylar.gov.tr"
                      target="_blank"
                      rel="noopener"
                    >
                      millisaraylar.gov.tr
                    </a>
                    {NIGHT_STORY[loc].sources.split('millisaraylar.gov.tr')[1]}
                  </p>
                </div>
              )}

              <div className="td-inc-grid">
                <div className="td-inc-card is-in">
                  <h3>{u.included}</h3>
                  <ul className="td-list">
                    {c.included.map((item) => (
                      <li key={item}>
                        <span className="td-list-mark is-in" aria-hidden="true">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="td-inc-card is-out">
                  <h3>{u.not_included}</h3>
                  <ul className="td-list">
                    {c.not_included.map((item) => (
                      <li key={item}>
                        <span className="td-list-mark is-out" aria-hidden="true">
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                            <line x1="6" y1="12" x2="18" y2="12" />
                          </svg>
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {c.note ? (
                <div className="td-note-card">
                  <span className="td-note-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <line x1="12" y1="16" x2="12" y2="12" />
                      <circle cx="12" cy="8.5" r="0.8" fill="currentColor" stroke="none" />
                    </svg>
                  </span>
                  <div>
                    <h3>{u.facts}</h3>
                    <p>{c.note}</p>
                  </div>
                </div>
              ) : null}

              <TourFacts facts={facts} />

              <div className="td-host-card">
                <div className="td-host-portrait">
                  <img
                    src="/img/portrait-v2.webp"
                    alt="Ergin Karakoyun, licensed tourist guide"
                    width={128}
                    height={148}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="td-host-body">
                  <span className="td-host-kicker">{copy.guideKicker}</span>
                  <strong>Ergin Karakoyun</strong>
                  <p>{copy.guideMeta}</p>
                </div>
                <Link href={`/${loc}/guide`} className="td-host-link">
                  <span>{copy.guideLink}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>

              <div className="td-meet-strip">
                <div className="td-meet-info">
                  <span className="td-meet-pin" aria-hidden="true">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
                      <circle cx="12" cy="10" r="2.3" />
                    </svg>
                  </span>
                  <div>
                    <small>{u.meeting_label}</small>
                    <p>{meetAddr}</p>
                  </div>
                </div>
                <a
                  href={mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="td-meet-map"
                >
                  <span>{copy.openMaps}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17L17 7" />
                    <path d="M9 7h8v8" />
                  </svg>
                </a>
              </div>
            </div>

            <aside id="tour-bookbox" className="bookbox td-bookbox">
              {seasonal || requestOnly ? (
                <>
                  <div className="td-bb-head">
                    <span className="td-bb-kicker">{copy.directLine}</span>
                    <div className="td-seasonal-badge">{seasonal ? u.night_badge : u.request_badge}</div>
                  </div>
                  <p className="td-seasonal-note">{c.note}</p>
                </>
              ) : (
                <>
                  <div className="td-bb-head">
                    <span className="td-bb-kicker">{copy.directLine}</span>
                    <div className="price-now">{<DisplayPrice variants={priceVariants(tp)} />}</div>
                    {tp.ticket ? (
                      <div className="td-bb-ticket-hint">{copy.ticketAvailable}</div>
                    ) : null}
                  </div>
                  {routeTour ? (
                    <RoutePlanBox
                      locale={loc}
                      tourId={slug}
                      guideFees={prices.builder?.guideFees}
                    />
                  ) : slug === 'food-tour' ? (
                    <FoodPlanBox locale={loc} u={u} price={tp} />
                  ) : (
                    <AddToBooking locale={loc} u={u} tourId={slug} price={tp} others={others} />
                  )}
                </>
              )}
            </aside>
          </div>
        </div>
      </section>

      <section className="td-more-sec">
        <div className="wrap">
          <div className="td-more-head">
            <div>
              <p className="td-more-kicker">{copy.moreKicker}</p>
              <h2 className="sec">{copy.moreTitle}</h2>
            </div>
            <Link href={`/${loc}#builder`} className="td-more-all">
              <span>{copy.allTours}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="td-more-grid">
            {companions.map((id) => {
              const ct = TOURS[id];
              const cc = ct.content[loc];
              const cp = byId[id];
              return (
                <Link key={id} href={`/${loc}/tours/${id}`} className="td-more-card">
                  <div className="td-more-media">
                    <img
                      src={`/img/${ct.img}`}
                      alt={cc.name}
                      loading="lazy"
                      decoding="async"
                      style={COMPANION_IMG_POS[id] ? { objectPosition: COMPANION_IMG_POS[id] } : undefined}
                    />
                    <span className="td-more-dur">{cc.duration}</span>
                  </div>
                  <div className="td-more-body">
                    <h3>{cc.name}</h3>
                    <p>{cc.tagline}</p>
                    <div className="td-more-foot">
                      <strong>{<DisplayPrice variants={priceVariants(cp)} />}</strong>
                      <span className="td-more-go">{u.details_link || 'View details'} →</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
