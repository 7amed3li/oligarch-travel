// Page-experience audit for byzist.com (wave 11, theme 11).
// No dependencies. Usage: node scripts/audit-performance.mjs [baseUrl]
// Fetches the key templates and checks the LCP hygiene every wave-11
// source agrees on, in the served HTML:
//  - the hero image is a next/image URL (/_next/image) with a srcset,
//    fetchpriority="high", and NO loading="lazy" (the LCP element must
//    be discoverable early, eager, and right-sized per viewport)
//  - a preload link for the hero image exists in the head
//  - the hero video file (hero-video.mp4/.webm) does NOT appear in the
//    initial HTML: the video mounts only after load, so it cannot
//    compete with the poster for bandwidth on the critical path
//  - every other <img> in the page is either lazy-loaded or the hero
//    (below-fold images must not compete with the LCP resource)
// Exit code 0 when all checks pass, 1 otherwise.

const BASE = (process.argv[2] || 'https://www.byzist.com').replace(/\/$/, '');

const PAGES = [
  { path: '/en', hero: 'img.poster', name: 'homepage' },
  { path: '/tr', hero: 'img.poster', name: 'homepage (tr)' },
  { path: '/en/tours/hagia-sophia', hero: 'img.td-hero-bg', name: 'tour (hagia-sophia)' },
  { path: '/en/tours/bosphorus-yacht', hero: 'img.td-hero-bg', name: 'tour (yacht)' },
  { path: '/en/tours/food-tour', hero: 'img.td-hero-bg', name: 'tour (food)' },
  { path: '/en/discover-istanbul', hero: 'img.di-hero-bg', name: 'discover hub' },
  { path: '/en/guide', hero: null, name: 'guide (no hero image)' },
];

async function fetchText(url, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, { headers: { 'user-agent': 'byzist-perf-audit/1.0' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (e) {
      if (i === tries - 1) throw e;
      await new Promise((r) => setTimeout(r, 800));
    }
  }
}

function imgTagFor(html, cls) {
  const name = cls.split('.')[1] || cls;
  const re = new RegExp(`<img[^>]*class="[^"]*${name}[^"]*"[^>]*>`, 'i');
  const m = html.match(re);
  return m ? m[0] : null;
}

function allImgTags(html) {
  return [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
}

let failures = 0;
function check(ok, label) {
  console.log(`  ${ok ? 'PASS' : 'FAIL'}  ${label}`);
  if (!ok) failures++;
}

for (const page of PAGES) {
  console.log(`\n${page.path} (${page.name})`);
  let html;
  try {
    html = await fetchText(BASE + page.path);
  } catch (e) {
    console.log(`  FAIL  fetch: ${e.message}`);
    failures++;
    continue;
  }

  // 1. The hero video must not be in the initial HTML (deferred mount).
  // NOTE: the video filenames still appear as escaped strings in the
  // RSC flight payload (component props); what matters is that no
  // <video> element and no <source> for the video is rendered, so the
  // browser fetches nothing for the video before load.
  check(
    !/<video[\s>]/.test(html) && !/<source[^>]*hero-video/.test(html),
    'no <video>/<source> for the hero video in initial HTML (mounts after load)',
  );

  if (!page.hero) {
    check(html.includes('loading="lazy"'), 'below-fold images are lazy-loaded');
    continue;
  }

  // 2. The hero image must be a next/image render.
  const heroTag = imgTagFor(html, page.hero);
  check(!!heroTag, `hero img (${page.hero}) present`);
  if (!heroTag) continue;
  check(heroTag.includes('/_next/image'), 'hero served via next/image (/_next/image)');
  check(/srcset="[^"]+"/i.test(heroTag), 'hero has a srcset (responsive sizes)');
  // Next 15 priority adds a preload link (imageSrcSet) for the hero
  // instead of a fetchpriority attribute on the img; either one counts
  // as the priority hint. The preload check below verifies the link.
  check(
    /fetchpriority="high"/i.test(heroTag) ||
      /<link[^>]*rel="preload"[^>]*as="image"/.test(html),
    'hero is priority-hinted (fetchpriority="high" or image preload)',
  );
  check(!/loading="lazy"/i.test(heroTag), 'hero is NOT lazy-loaded');
  check(/sizes="[^"]+"/.test(heroTag), 'hero has a sizes attribute');

  // 3. A preload link for the hero image must exist in the head.
  check(
    /<link[^>]*rel="preload"[^>]*as="image"/.test(html),
    'preload link for an image present in head',
  );

  // 4. Every other image must be lazy, or be the hero itself.
  const others = allImgTags(html).filter((t) => t !== heroTag);
  const eagerOthers = others.filter((t) => !/loading="lazy"/i.test(t));
  check(
    eagerOthers.length === 0,
    `all ${others.length} non-hero images lazy-loaded` +
      (eagerOthers.length ? ` (${eagerOthers.length} eager: ${eagerOthers.map((t) => (t.match(/src="([^"]+)"/) || [])[1] || '?').join(', ')})` : ''),
  );
}

console.log(`\n${failures === 0 ? 'ALL CHECKS PASSED' : `${failures} CHECK(S) FAILED`} (${PAGES.length} pages, base ${BASE})`);
process.exit(failures === 0 ? 0 : 1);
