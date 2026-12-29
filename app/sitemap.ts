import type { MetadataRoute } from 'next';
import { CULTURE_TOPICS, DISCOVER_PLACES } from '@/data/discover';
import { GUIDE_PAGES } from '@/data/guides';
import { LOCALES, TOURS } from '@/data/tours';
// Wave 9 (theme 9): the dates live in lib/seo.ts, shared with the
// visible "Last updated" lines so the two can never drift.
import { SECTION_LASTMOD } from '@/lib/seo';

export const revalidate = 604800;

const BASE = 'https://www.byzist.com';

function lastmodFor(path: string): Date {
  let key = 'tours';
  if (path === '') key = 'home';
  else if (path === '/guide') key = 'guide';
  else if (path === '/press') key = 'press';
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
    '/press',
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
