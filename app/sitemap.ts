import type { MetadataRoute } from 'next';
import { CULTURE_TOPICS, DISCOVER_PLACES } from '@/data/discover';
import { GUIDE_PAGES } from '@/data/guides';
import { LOCALES, TOURS } from '@/data/tours';

const BASE = 'https://www.byzist.com';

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
        lastModified: new Date(),
        changeFrequency: p === '' ? 'weekly' : 'monthly',
        priority: p === '' ? 1 : p === '/guide' ? 0.7 : 0.8,
        alternates: { languages },
      });
    }
  }
  return out;
}
