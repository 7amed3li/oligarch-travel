// Image sitemap (batch B2, item 10): every tour / article / place image
// with its page URL and title metadata, generated from the same data
// objects the pages render (data/tours.ts, data/discover.ts) — titles
// and captions are the pages' own names/taglines/teasers, never
// hand-typed. No geo metadata is emitted: the source data carries no
// image geo information, and inventing it is against program rules.
import { CULTURE_TOPICS, DISCOVER_PLACES, DISCOVER_UI } from '@/data/discover';
import { GUIDE_FIELD_PHOTOS } from '@/data/guide';
import { GUIDE_PAGES } from '@/data/guides';
import { LOCALES, TOUR_GALLERY, TOUR_IMAGE_ALT, TOURS, UI } from '@/data/tours';

// Weekly ISR: public pages are prerendered and revalidated
// every 7 days instead of rendering on every request.
export const revalidate = 604800;

const BASE = 'https://www.byzist.com';

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function absImg(src: string): string {
  if (src.startsWith('http')) return src;
  return `${BASE}${src.startsWith('/') ? '' : '/'}${src}`;
}

interface ImgEntry {
  page: string;
  src: string;
  title: string;
  caption?: string;
}

function entries(): ImgEntry[] {
  const out: ImgEntry[] = [];
  for (const loc of LOCALES) {
    const u = UI[loc];
    out.push({
      page: `${BASE}/${loc}`,
      src: `${BASE}/img/hero.webp`,
      title: u.hero_title,
    });
    // Wave 2 (theme 2): the brand logo file, so the Organization `logo`
    // URL is discoverable as an image too. Title is the brand name.
    out.push({
      page: `${BASE}/${loc}`,
      src: `${BASE}/img/byzist-logo.png`,
      title: 'BYZIST',
    });
    // Wave 10 (theme 10): the press page renders the same logo (download
    // link + og:image), so it belongs in the image sitemap like the homepage.
    out.push({
      page: `${BASE}/${loc}/press`,
      src: `${BASE}/img/byzist-logo.png`,
      title: 'BYZIST',
    });
    out.push({
      page: `${BASE}/${loc}/guide`,
      src: `${BASE}/img/portrait-badge.webp`,
      title: u.about_title,
    });
    // Batch E: the guide page's real-tour photo strip.
    for (const p of GUIDE_FIELD_PHOTOS) {
      out.push({
        page: `${BASE}/${loc}/guide`,
        src: `${BASE}/img/${p.src}`,
        title: p.caption[loc],
      });
    }
    for (const g of GUIDE_PAGES) {
      out.push({
        page: `${BASE}/${loc}/${g.slug}`,
        src: absImg(g.img),
        title: g.h1[loc],
        caption: g.seoDesc[loc],
      });
      // Batch E: real guiding photos rendered on the article pages.
      for (const p of g.photos ?? []) {
        out.push({
          page: `${BASE}/${loc}/${g.slug}`,
          src: `${BASE}/img/${p.src}`,
          title: p.caption[loc],
        });
      }
    }

    // Discover index: the place + topic card images it displays.
    const diTitle = DISCOVER_UI[loc].title;
    for (const p of DISCOVER_PLACES) {
      out.push({ page: `${BASE}/${loc}/discover-istanbul`, src: absImg(p.img), title: diTitle });
    }
    for (const t of CULTURE_TOPICS) {
      out.push({ page: `${BASE}/${loc}/discover-istanbul`, src: absImg(t.img), title: diTitle });
    }
    for (const t of CULTURE_TOPICS) {
      const page = `${BASE}/${loc}/discover-istanbul/${t.id}`;
      const imgs = [t.img, t.img2, ...Object.values(t.sectionImgs ?? {}).map((s) => s.src)].filter(
        Boolean,
      ) as string[];
      for (const src of imgs) {
        out.push({ page, src: absImg(src), title: t.title[loc], caption: t.teaser[loc] });
      }
    }
    for (const p of DISCOVER_PLACES) {
      const page = `${BASE}/${loc}/discover-istanbul/place/${p.id}`;
      for (const src of [p.img, ...p.gallery]) {
        out.push({ page, src: absImg(src), title: p.name[loc] });
      }
    }

    for (const [slug, tour] of Object.entries(TOURS)) {
      const page = `${BASE}/${loc}/tours/${slug}`;
      const gallery = TOUR_GALLERY[slug] ?? [tour.img];
      for (const img of gallery) {
        out.push({
          page,
          src: `${BASE}/img/${img}`,
          // Batch E: factual per-image alt text as the title where defined.
          title: TOUR_IMAGE_ALT[slug]?.[img]?.[loc] ?? tour.content[loc].name,
          caption: tour.content[loc].tagline,
        });
      }
    }
  }
  return out;
}

export function GET() {
  const byPage = new Map<string, ImgEntry[]>();
  for (const e of entries()) {
    const list = byPage.get(e.page) ?? [];
    // A page can legitimately show the same image once — dedupe per page.
    if (!list.some((x) => x.src === e.src)) list.push(e);
    byPage.set(e.page, list);
  }
  const body: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ];
  for (const [page, imgs] of byPage) {
    body.push('  <url>');
    body.push(`    <loc>${esc(page)}</loc>`);
    for (const im of imgs) {
      body.push('    <image:image>');
      body.push(`      <image:loc>${esc(im.src)}</image:loc>`);
      body.push(`      <image:title>${esc(im.title)}</image:title>`);
      if (im.caption) body.push(`      <image:caption>${esc(im.caption)}</image:caption>`);
      body.push('    </image:image>');
    }
    body.push('  </url>');
  }
  body.push('</urlset>');
  return new Response(body.join('\n'), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
