import type { MetadataRoute } from 'next';
import { CULTURE_TOPICS, DISCOVER_PLACES } from '@/data/discover';
import { GUIDE_PAGES } from '@/data/guides';
import { LOCALES, TOURS } from '@/data/tours';

const BASE = 'https://www.byzist.com';

// Honest per-section lastmod (wave 1, 2026-12-08): each date is the last
// commit that changed the data driving that section (git log). Google
// uses lastmod as a recrawl hint ONLY when it reflects a real content
// change; stamping every URL with the build date teaches Google to ignore
// the dates site-wide. Bump a section's date when its data file changes,
// never stamp all URLs with "today".
// Verified 2026-12-08: tours.ts 2026-12-08 (Four Seasons meeting-point
// fix), prices.json + facts.ts 2026-12-04, discover.ts 2026-12-04,
// guide.ts 2026-12-04, guides.ts 2026-12-03, home page 2026-12-03
// (home also renders the tour list + price board, so it follows tours).
// Wave 6 (2026-12-08): discover + guidePages move to 2026-12-08 — the
// visible author byline was added to every article, place and guide page.
// /guide stays 2026-12-04: its change this wave is schema only (Person
// enrichment + ProfilePage), no visible content — same rule as wave 4.
const SECTION_LASTMOD: Record<string, string> = {
  home: '2026-12-08',
  guide: '2026-12-04',
  guidePages: '2026-12-08',
  discover: '2026-12-08',
  tours: '2026-12-08',
};

function lastmodFor(path: string): Date {
  let key = 'tours';
  if (path === '') key = 'home';
  else if (path === '/guide') key = 'guide';
  else if (GUIDE_PAGES.some((g) => path === `/${g.slug}`)) key = 'guidePages';
  else if (
    path === '/discover-istanbul' ||
    CULTURE_TOPICS.some((t) => path === `/discover-istanbul/${t.id}`) ||
    DISCOVER_PLACES.some((p) => path === `/discover-istanbul/place/${p.id}`)
  )
    key = 'discover';
  return new Date(`${SECTION_LASTMOD[key]}T00:00:00.000Z`);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/guide',
    ...GUIDE_PAGES.map((g) => `/${g.slug}`),
    '/discover-istanbul',
    ...CULTURE_TOPICS.map((t) => `/discover-istanbul/${t.id}`),
    ...DISCOVER_PLACES.map((p) => `/discover-istanbul/place/${p.id}`),
    ...Object.keys(TOURS).map((id) => `/tours/${id}`),
  ];
  const out: MetadataRoute.Sitemap = [];
  for (const p of paths) {
    const languages: Record<string, string> = {};
    for (const l of LOCALES) languages[l] = `${BASE}/${l}${p}`;
    languages['x-default'] = `${BASE}/en${p}`;
    for (const l of LOCALES) {
      out.push({
        url: `${BASE}/${l}${p}`,
        lastModified: lastmodFor(p),
        changeFrequency: p === '' ? 'weekly' : 'monthly',
        priority: p === '' ? 1 : p === '/guide' ? 0.7 : 0.8,
        alternates: { languages },
      });
    }
  }
  return out;
}
