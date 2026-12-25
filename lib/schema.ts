// Structured data (JSON-LD) builders — checklist items 11–14, 17, 18.
//
// Rules baked in here:
// - ONE sitewide TravelAgency entity with a stable @id; every tour schema
//   references it as `provider` (never TouristInformationCenter — there is
//   no walk-in tourist information office).
// - Prices come from the SAME object the pages render from
//   (lib/prices.ts → data/prices.json, via priceOf). Nothing is re-typed
//   here, so schema prices can never drift from visible prices.
// - Only facts visible on the site are marked up: no email (none is
//   published), no address/geo for the agency. The meeting-point
//   address (Four Seasons, Tevkifhane Sk. No:1) is NOT the agency's
//   address and GBP shows a different one, so it stays out of the
//   schema until Hamed/Ergin pick the one canonical address (wave 3
//   deferred decision); coordinates are not published on the site
//   either. What IS marked up: openingHours (the footer publishes
//   "every day, 09:00–17:00" on every page) and hasMap (the footer's
//   published Google Maps link to the meeting point).
//   The logo is the site's own header mark, exported as a file
//   (public/img/byzist-logo.png, rendered from the Logo component's
//   artwork); description/slogan/areaServed are the site's own visible
//   copy (homepage meta description, hero slogan, Istanbul-only tours).
// - Seasonal tours (no published price, bookings not open) get a
//   TouristTrip with NO offers — an Offer would misrepresent them.
// - Everything is rendered server-side into the initial HTML, and `<` is
//   escaped as \u003c so copy can never break the script block.

import {
  MEETING_POINT_MAPS_URL,
  PROFILE_LINKS,
  WHATSAPP_CHANNEL_URL,
} from '@/data/links';
import { meetingPoint, type Locale, type TourDef, type TourContent } from '@/data/tours';
import type { TourPrice } from '@/lib/prices';
import {
  guideFee,
  isRouteTour,
  routeGuidanceText,
  routeOfferName,
  type GuideFees,
} from '@/lib/routePricing';

export const SITE_URL = 'https://www.byzist.com';
export const AGENCY_ID = `${SITE_URL}/#travelagency`;

// Wave 6 (theme 6, E-E-A-T and the guide/person entity): the ONE stable
// @id for Ergin Karakoyun the person. Every source this wave names a
// stable @id as layer 1 of an author entity: without it, author mentions
// stay lexical strings with no semantic link. One person, one @id —
// the EN guide page is the canonical author page (x-default), so all
// six locale pages and every Article author reference point at this
// same @id, never at six different locale URLs.
export const PERSON_ID = `${SITE_URL}/en/guide#ergin-karakoyun`;

/** Serialize a JSON-LD graph for a <script type="application/ld+json"> tag. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/** The one sitewide TravelAgency entity node (item 11). */
export function travelAgencyNode() {
  return {
    '@type': 'TravelAgency',
    '@id': AGENCY_ID,
    name: 'BYZIST',
    url: `${SITE_URL}/`,
    // Wave 2 (theme 2, brand entity): Google's Organization doc says the
    // logo property influences which logo Search shows for the brand, and
    // the description/slogan/areaServed pin the entity down. All values
    // are the site's own visible copy or its own logo file.
    logo: `${SITE_URL}/img/byzist-logo.png`,
    description:
      'Private Istanbul tours with licensed guide Ergin Karakoyun, 32 years in Sultanahmet.',
    slogan: '32 years of experience. One city. One guide.',
    areaServed: 'Istanbul',
    // Team service languages: Ergin personally in en/de/zh/tr, Russian
    // and French led by guides he personally chooses (visible copy).
    availableLanguage: ['en', 'de', 'zh', 'tr', 'ru', 'fr'],
    telephone: '+90 555 325 55 65',
    // Wave 3 (theme 3, local SEO): the footer publishes "every day,
    // 09:00–17:00" on every page (data/tours.ts meeting copy), so the
    // hours are marked up verbatim; hasMap is the footer's own Google
    // Maps link to the meeting point. Both mirror visible site facts.
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '09:00',
        closes: '17:00',
      },
    ],
    hasMap: MEETING_POINT_MAPS_URL,
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'TÜRSAB',
      name: 'TÜRSAB licence',
      value: '14998',
    },
    // Real profile URLs only — the same links the site itself publishes
    // on its review cards (data/links.ts) plus its own WhatsApp channel
    // (linked from the footer on every page).
    sameAs: [
      PROFILE_LINKS.tripadvisor,
      PROFILE_LINKS.viator,
      PROFILE_LINKS.airbnb,
      WHATSAPP_CHANNEL_URL,
    ].filter(Boolean),
  };
}

// Itinerary stops per tour, in order — every stop is named in the tour's
// own visible page copy (intro/desc in data/tours.ts). Proper nouns are
// kept in their canonical English form for all locales.
const STOPS: Record<string, { name: string; type: 'TouristAttraction' | 'Place' }[]> = {
  'full-day-istanbul': [
    { name: 'Hagia Sophia', type: 'TouristAttraction' },
    { name: 'Sultan Ahmed Mosque (Blue Mosque)', type: 'TouristAttraction' },
    { name: 'Hippodrome of Constantinople', type: 'TouristAttraction' },
    { name: 'Topkapi Palace', type: 'TouristAttraction' },
    { name: 'Grand Bazaar', type: 'TouristAttraction' },
  ],
  'half-day-istanbul': [
    { name: 'Hagia Sophia', type: 'TouristAttraction' },
    { name: 'Sultan Ahmed Mosque (Blue Mosque)', type: 'TouristAttraction' },
    { name: 'Hippodrome of Constantinople', type: 'TouristAttraction' },
  ],
  'hagia-sophia': [{ name: 'Hagia Sophia', type: 'TouristAttraction' }],
  'topkapi-palace': [
    { name: 'Topkapi Palace', type: 'TouristAttraction' },
    { name: 'Imperial Treasury', type: 'TouristAttraction' },
    { name: 'Harem of Topkapi Palace', type: 'TouristAttraction' },
  ],
  'basilica-cistern': [{ name: 'Basilica Cistern', type: 'TouristAttraction' }],
  'sultanahmet-hippodrome': [
    { name: 'Sultan Ahmed Mosque (Blue Mosque)', type: 'TouristAttraction' },
    { name: 'Hippodrome of Constantinople', type: 'TouristAttraction' },
  ],
  'bazaars-tour': [
    { name: 'Grand Bazaar', type: 'TouristAttraction' },
    { name: 'Spice Bazaar (Egyptian Bazaar)', type: 'TouristAttraction' },
  ],
  'food-tour': [
    { name: 'Spice Bazaar (Egyptian Bazaar)', type: 'TouristAttraction' },
    { name: 'Bosphorus', type: 'Place' },
    { name: 'Kadıköy Market', type: 'TouristAttraction' },
  ],
  'bosphorus-yacht': [{ name: 'Bosphorus', type: 'Place' }],
  'topkapi-night': [
    { name: 'Hippodrome of Constantinople', type: 'TouristAttraction' },
    { name: 'Sultan Ahmed Mosque (Blue Mosque)', type: 'TouristAttraction' },
    { name: 'Hagia Sophia', type: 'TouristAttraction' },
    { name: 'German Fountain', type: 'TouristAttraction' },
    { name: 'Hürrem Sultan Hamam', type: 'TouristAttraction' },
    { name: 'Fountain of Sultan Ahmed III', type: 'TouristAttraction' },
    { name: 'Topkapi Palace', type: 'TouristAttraction' },
  ],
  'traditional-handicrafts': [
    { name: 'Traditional Turkish handicraft centres', type: 'Place' },
  ],
};

/**
 * The offer for a tour, built from the same TourPrice the page renders.
 * Returns null for seasonal tours whose price is 0 AND which are flagged
 * seasonal by the caller — those publish no price and take no bookings.
 * Tiered pricing (yacht standard/luxury) becomes an AggregateOffer with
 * the exact endpoints the page displays (item 14).
 */
function offerFor(
  price: TourPrice,
  url: string,
  locale: Locale,
  guideFees?: GuideFees,
) {
  if (isRouteTour(price.id)) {
    return ([3, 6] as const).map((hours) => ({
      '@type': 'Offer',
      name: routeOfferName(locale, hours),
      description: routeGuidanceText(locale, guideFees),
      price: guideFee(hours, guideFees),
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      url,
    }));
  }
  if (price.luxuryGroup) {
    return {
      '@type': 'AggregateOffer',
      lowPrice: price.perGroup,
      highPrice: price.luxuryGroup,
      priceCurrency: price.currency,
      offerCount: 2,
      availability: 'https://schema.org/InStock',
      url,
    };
  }
  const amount = price.perGroup > 0 ? price.perGroup : price.perPerson;
  return {
    '@type': 'Offer',
    price: amount,
    priceCurrency: price.currency,
    availability: 'https://schema.org/InStock',
    url,
  };
}

export interface CrumbItem {
  name: string;
  url: string;
}

/** BreadcrumbList node (item 16) — names/URLs must mirror the visible trail. */
export function breadcrumbNode(items: CrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

/** Standalone BreadcrumbList document for pages without a @graph block. */
export function breadcrumbJsonLd(items: CrumbItem[]) {
  return { '@context': 'https://schema.org', ...breadcrumbNode(items) };
}

/**
 * The guide's Person node (wave 6, theme 6: E-E-A-T, author entity).
 * Lives on /[locale]/guide, the author's permanent bio page. Every field
 * is the site's own visible copy or a checkable fact from Ergin's
 * approved bio (data/guide.ts GUIDE_BIO, approved by him 2026-11-24):
 * - description: the guide page's own first about paragraph, per locale
 *   (also the page's meta description, so schema and visible copy agree).
 * - knowsAbout: the subjects of the site's own tours and articles.
 * - alumniOf: Marmara University, from the bio ("A graduate of Marmara
 *   University").
 * - hasCredential: "Licensed Professional Tourist Guide" — the bio's own
 *   role/tagline ("Licensed Istanbul guide since 1995"). No recognizedBy:
 *   the issuing body (Ministry vs TUREB vs chamber) is NOT stated on the
 *   site, and a credential object must not name an unverified issuer
 *   (deferred to Ergin, see sprint state).
 * - memberOf: "Chamber of Turkey Guides" — the site's own jobTitle
 *   wording ("Founding Delegate, Chamber of Turkey Guides").
 * - sameAs: the four profile URLs the site itself publishes (footer +
 *   guide page review links). No personal LinkedIn: no such URL is
 *   published on the site (deferred to Ergin).
 * The @id is the single canonical PERSON_ID on every locale page; url
 * is that locale's own /guide page.
 */
export function guidePersonJsonLd(args: { locale: Locale; description: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Ergin Karakoyun',
    url: `${SITE_URL}/${args.locale}/guide`,
    description: args.description,
    jobTitle:
      'Licensed Professional Tourist Guide & Founding Delegate, Chamber of Turkey Guides',
    image: `${SITE_URL}/img/portrait-badge.webp`,
    knowsAbout: [
      'Byzantine history',
      'Ottoman history',
      'Hagia Sophia',
      'Topkapi Palace',
      'Istanbul',
      'Turkish culture',
    ],
    // Audit fix: Ergin personally guides in four languages; Russian and
    // French are a team service (visible copy says so on every locale),
    // so they belong to the agency node, not the Person.
    knowsLanguage: ['en', 'de', 'zh', 'tr'],
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Marmara University' },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'license',
      name: 'Licensed Professional Tourist Guide',
    },
    memberOf: { '@type': 'Organization', name: 'Chamber of Turkey Guides' },
    telephone: '+90 555 325 55 65',
    // Wave 2: link the person to the ONE sitewide agency entity by its
    // stable @id (same node the tour pages use as provider) instead of
    // restating a differently-named worksFor, so the graph has a single
    // BYZIST entity, not two.
    worksFor: { '@id': AGENCY_ID },
    sameAs: [
      WHATSAPP_CHANNEL_URL,
      PROFILE_LINKS.tripadvisor,
      PROFILE_LINKS.viator,
      PROFILE_LINKS.airbnb,
    ].filter(Boolean),
  };
}

/**
 * ProfilePage node (wave 6, theme 6): Google's Article documentation
 * suggests ProfilePage markup for internal author pages, so a reader of
 * the guide page's markup can tell it is the author's profile page and
 * resolve its main entity to the Person @id above.
 */
export function profilePageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: { '@id': PERSON_ID },
  };
}

/**
 * Article node (item 15): Discover articles + place pages. Same shape
 * as the guide pages' Article (components/GuideArticle.tsx): headline
 * and description are the page's own seoTitle/seoDesc, image is the
 * page's own hero image as an absolute URL, author is Person Ergin
 * with his /guide URL. No dates: no publication date is displayed
 * anywhere on these pages, and item 17 forbids marking up
 * non-visible facts — the GuideArticle pattern carries no dates
 * either, so this stays consistent.
 */
export function articleJsonLd(args: {
  headline: string;
  description: string;
  image: string;
  url: string;
  locale: Locale;
  // Wave 9 (theme 9): the section's honest last-updated date (the same
  // date the page shows in its visible "Last updated" line and the
  // sitemap stamps as lastmod). Only pass it when the page visibly
  // shows the date, so markup and visible content never disagree.
  dateModified?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: args.headline,
    description: args.description,
    image: `${SITE_URL}${args.image}`,
    mainEntityOfPage: args.url,
    ...(args.dateModified ? { dateModified: args.dateModified } : {}),
    // Wave 5 (theme 5): Article is a CreativeWork, so the page's
    // locale is a valid inLanguage — it pins which language this
    // locale's markup describes.
    inLanguage: args.locale,
    // Wave 6 (theme 6): the author is now a reference to the single
    // Person @id, not an inline re-declaration — the connected-graph
    // pattern every source this wave recommends (declare once on
    // /guide, point at it from every Article). name + url stay, per
    // Google's Article documentation, so the block still identifies
    // the author on its own; url is this locale's author page.
    author: {
      '@id': PERSON_ID,
      '@type': 'Person',
      name: 'Ergin Karakoyun',
      url: `${SITE_URL}/${args.locale}/guide`,
    },
    publisher: { '@id': AGENCY_ID },
  };
}

/**
 * TouristAttraction node (wave 5, theme 5): each Discover place page
 * describes one fixed place, and Aether (2026) notes single
 * attractions are better served by TouristAttraction than by an
 * itinerary type. Every field is the page's own visible data:
 * name/text/image from DISCOVER_PLACES, url the canonical place URL.
 * No hours, ticket or access facts: the place pages publish none,
 * and item 17 forbids marking up non-visible facts.
 */
export function touristAttractionJsonLd(args: {
  name: string;
  description: string;
  image: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name: args.name,
    description: args.description,
    image: `${SITE_URL}${args.image}`,
    url: args.url,
    mainEntityOfPage: args.url,
  };
}

/** The city's name as the site itself writes it per locale (tour
 *  titles and place copy attest each form: tr İstanbul, ru Стамбул,
 *  zh 伊斯坦布尔, en/de/fr Istanbul). */
const CITY_NAME: Record<Locale, string> = {
  en: 'Istanbul',
  de: 'Istanbul',
  zh: '伊斯坦布尔',
  tr: 'İstanbul',
  ru: 'Стамбул',
  fr: 'Istanbul',
};

/**
 * TouristDestination node (wave 5, theme 5): the Discover hub page
 * introduces Istanbul itself and visibly lists all eight places with
 * links. Tourism Tribe (2026): a destination links its attractions
 * with includesAttraction. Description is the hub's own per-locale
 * intro; every included attraction is the place's own per-locale
 * name + its canonical place URL.
 */
export function touristDestinationJsonLd(args: {
  locale: Locale;
  description: string;
  places: { name: string; url: string }[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristDestination',
    name: CITY_NAME[args.locale],
    description: args.description,
    url: `${SITE_URL}/${args.locale}/discover-istanbul`,
    mainEntityOfPage: `${SITE_URL}/${args.locale}/discover-istanbul`,
    includesAttraction: args.places.map((p) => ({
      '@type': 'TouristAttraction',
      name: p.name,
      url: p.url,
    })),
  };
}

/**
 * WebSite node (item 15): on the locale homepages, completing the
 * Organization ↔ WebSite ↔ Person graph. inLanguage lists the six
 * locales the site actually publishes (data/tours.ts LOCALES).
 */
export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: 'BYZIST',
    // Wave 2: Google's site-names doc lets the homepage state backup
    // names in preference order. 'Oligarch Tour' is the genuine trade
    // name (the TravelAgency legalName, visible in the footer and the
    // TÜRSAB band on every homepage) — listed as the fallback, never
    // the preferred name.
    alternateName: ['Oligarch Tour'],
    publisher: { '@id': AGENCY_ID },
    inLanguage: ['en', 'de', 'zh', 'tr', 'ru', 'fr'],
  };
}

export interface FaqEntry {
  q: string;
  a: string;
}

/**
 * FAQPage node (item 16 hygiene): ONLY ever fed with the exact Q&A
 * strings the page renders visibly (data/facts.ts builds both from the
 * same object), full untruncated answers, no promotional copy.
 */
export function faqNode(faq: FaqEntry[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

/** Standalone FAQPage document for pages without a @graph block. */
export function faqJsonLd(faq: FaqEntry[]) {
  return { '@context': 'https://schema.org', ...faqNode(faq) };
}

/**
 * Full JSON-LD @graph for a tour page (items 11–14):
 * [TravelAgency entity, Product + Offer (priced tours only), TouristTrip].
 */
export function tourJsonLd(args: {
  locale: Locale;
  slug: string;
  tour: TourDef;
  content: TourContent;
  price: TourPrice;
  seasonal: boolean;
  breadcrumb?: CrumbItem[];
  faq?: FaqEntry[];
  guideFees?: GuideFees;
}) {
  const { locale, slug, tour, content, price, seasonal, breadcrumb, faq, guideFees } = args;
  const url = `${SITE_URL}/${locale}/tours/${slug}`;
  // Food tour (Ergin, 2026-12-05): the tour is a 3-hour block of the
  // guide's hours and has NO offer of its own. The only offer is the
  // optional tasting package, attached to the trip; no Product node
  // is published for it, so nothing implies the tour itself costs €49.
  const pkgOnly =
    !seasonal && !!price.tastingPackage && price.perGroup === 0 && price.perPerson === 0;
  const offer = seasonal
    ? null
    : pkgOnly
      ? {
          '@type': 'Offer',
          name: 'Tasting package (optional)',
          description:
            `Optional add-on: round-trip ferry and all tastings on the route. The food tour itself is a 3-hour block of the private tour hours (3 hours EUR ${guideFee(3, guideFees)} or 6 hours EUR ${guideFee(6, guideFees)} per group) and carries no price of its own.`,
          price: price.tastingPackage!.amount,
          priceCurrency: price.tastingPackage!.currency,
          availability: 'https://schema.org/InStock',
          url,
        }
      : offerFor(price, url, locale, guideFees);

  const trip: Record<string, unknown> = {
    '@type': 'TouristTrip',
    '@id': `${url}#trip`,
    name: content.name,
    description: content.intro,
    // Wave 5 (theme 5): SwiftSchema's recommended TouristTrip set
    // includes image + url alongside name/description — the trip node
    // carried neither, though both are visible facts (the tour hero
    // image, the canonical page URL). Same image the Product node
    // already uses.
    image: `${SITE_URL}/img/${tour.img}`,
    url,
    touristType: content.group,
    provider: { '@id': AGENCY_ID },
    // Same source the page renders its meeting point from.
    tripOrigin: { '@type': 'Place', name: meetingPoint(locale, slug) },
    itinerary: {
      '@type': 'ItemList',
      itemListElement: (STOPS[slug] ?? []).map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: { '@type': s.type, name: s.name },
      })),
    },
  };
  if (offer) trip.offers = offer;

  const graph: unknown[] = [travelAgencyNode()];
  if (offer && !pkgOnly) {
    graph.push({
      '@type': 'Product',
      '@id': `${url}#product`,
      name: content.name,
      description: content.intro,
      image: `${SITE_URL}/img/${tour.img}`,
      // Wave 5 (theme 5): brand is a recommended Product field
      // (Patrick Stox, 2026) — its absence is a non-critical issue
      // in the Merchant listings report. The brand name is visible
      // on every page.
      brand: { '@type': 'Brand', name: 'BYZIST' },
      provider: { '@id': AGENCY_ID },
      offers: offer,
    });
  }
  graph.push(trip);
  if (breadcrumb && breadcrumb.length > 0) graph.push(breadcrumbNode(breadcrumb));
  if (faq && faq.length > 0) graph.push(faqNode(faq));

  return { '@context': 'https://schema.org', '@graph': graph };
}
