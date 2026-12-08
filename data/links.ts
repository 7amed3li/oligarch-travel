// BYZIST's own WhatsApp channel (linked from the footer on every page
// and from the guide page). Single source of truth: guide/page.tsx and
// lib/schema.ts both import it from here.
export const WHATSAPP_CHANNEL_URL =
  'https://whatsapp.com/channel/0029Vb8WypN0wajq3OxenC1U';

// The meeting point's Google Maps link, shown in the footer on every
// page (FooterMeetingCard) and in the tour menu modal (MenuBoard), and
// mirrored in the TravelAgency schema (lib/schema.ts hasMap).
// Single source of truth: no other copy of this URL should exist.
export const MEETING_POINT_MAPS_URL =
  'https://maps.app.goo.gl/vTuGMLWqoP2tgWH59';

// UNESCO's "Historic Areas of Istanbul" listing (verified live
// 2026-12-08), cited as the source on the four place pages the
// listing names explicitly (data/discover.ts PLACE_UNESCO_IDS).
// Single source of truth: no other copy of this URL should exist.
export const UNESCO_HISTORIC_AREAS_URL =
  'https://whc.unesco.org/en/list/356';

// UNESCO's Intangible Cultural Heritage listing for Turkish coffee
// culture and tradition (inscribed 2013, verified live 2026-12-08),
// cited as the source on the turkish-coffee culture article
// (data/discover.ts). Single source of truth: no other copy of this
// URL should exist.
export const UNESCO_COFFEE_ICH_URL =
  'https://ich.unesco.org/en/RL/turkish-coffee-culture-and-tradition-00645';

// External profile links shown on the review cards.
// Paste the guide's real profile URLs here. A card links out only when its URL is filled in.
export type PlatformKey = 'tripadvisor' | 'viator' | 'airbnb';

export interface ProfileLinkMeta {
  key: PlatformKey;
  name: string;
  href: string;
  logo: string;
}

const PLATFORM_LOGOS: Record<PlatformKey, string> = {
  tripadvisor: '/img/logo-tripadvisor.svg',
  viator: '/img/logo-viator.png',
  airbnb: '/img/logo-airbnb.svg',
};

export const PROFILE_LINKS: Record<PlatformKey, string> = {
  tripadvisor: 'https://www.tripadvisor.co.nz/Attraction_Review-g293974-d17559706-Reviews-or10-SKIPTHELINES_COM_TR-Istanbul.html',
  viator: 'https://experiences.priceline.com/en-ZA/tours/Istanbul/HAGIA-SOPHIA-Guided-Tour-with-Skip-the-Line-Tickets/d585-110785P6',
  airbnb: 'https://www.airbnb.com/experiences/1352565',
};

const PLATFORM_NAMES: Record<PlatformKey, string> = {
  tripadvisor: 'TripAdvisor',
  viator: 'Viator',
  airbnb: 'Airbnb',
};

export function profileLinkFor(text: string): string {
  const t = text.toLowerCase();
  if (t.includes('tripadvisor')) return PROFILE_LINKS.tripadvisor;
  if (t.includes('viator')) return PROFILE_LINKS.viator;
  if (t.includes('airbnb')) return PROFILE_LINKS.airbnb;
  return '';
}

export function profileMetaFor(text: string): ProfileLinkMeta | null {
  const t = text.toLowerCase();
  let key: PlatformKey | null = null;
  if (t.includes('tripadvisor')) key = 'tripadvisor';
  else if (t.includes('viator')) key = 'viator';
  else if (t.includes('airbnb')) key = 'airbnb';
  if (!key || !PROFILE_LINKS[key]) return null;
  return { key, name: PLATFORM_NAMES[key], href: PROFILE_LINKS[key], logo: PLATFORM_LOGOS[key] };
}
