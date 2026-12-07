// Full-graph hreflang audit for byzist.com (wave 4, theme 4, 2026-12-08).
//
// The lesson of this theme's sources (esp. the dev.to 290-page audit):
// hreflang correctness is a property of the SET, not of one page. A page
// can look perfect in view-source while its cluster is broken (missing
// origin, one-way pairs, a sitemap that disagrees with the HTML). So this
// script fetches EVERY sitemap URL and checks the whole graph:
//   1. each page returns 200 with no redirect (hreflang targets must be final URLs)
//   2. <html lang> matches the page's locale (was hardcoded "en" on all pages)
//   3. canonical is self-referencing and equals the hreflang href for that locale
//   4. the hreflang set is exactly the 6 locales + x-default, each href the
//      canonical URL of that locale's version of the SAME path, x-default the EN one
//   5. og:locale matches the page locale and og:locale:alternate lists the other five
//   6. reciprocity: every declared alternate's page lists this page back
//   7. the HTML set agrees with the sitemap's xhtml:link set for the same URL
//      (the site declares hreflang in BOTH places; Google says the methods are
//      equivalent but conflicting declarations get ignored, so they must agree)
//
// Usage: node scripts/audit-hreflang.mjs [base-url]
//   default base: https://www.byzist.com
//   local check after a build: npm run build && (npm run start &) then
//   node scripts/audit-hreflang.mjs http://localhost:3000
// Exit code 0 = no failures, 1 = failures found. No dependencies.

const BASE = (process.argv[2] || 'https://www.byzist.com').replace(/\/$/, '');
const LOCALES = ['en', 'de', 'zh', 'tr', 'ru', 'fr'];
// The canonical host. The sitemap always lists production URLs, so when
// auditing a local build the fetch origin is swapped to BASE but every
// href/canonical is compared by PATH, and the canonical origin must still
// be the production host (metadataBase is fixed to it).
const ORIGIN = 'https://www.byzist.com';
const fetchUrl = (u) => (BASE === ORIGIN ? u : u.replace(ORIGIN, BASE));
const pathOnly = (u) => {
  try {
    return new URL(u).pathname;
  } catch {
    return u;
  }
};
const originOf = (u) => {
  try {
    return new URL(u).origin;
  } catch {
    return '';
  }
};
// Open Graph locale codes (language_TERRITORY) for each site locale.
const OG_LOCALE = { en: 'en_US', de: 'de_DE', zh: 'zh_CN', tr: 'tr_TR', ru: 'ru_RU', fr: 'fr_FR' };

const failures = [];
const fail = (url, msg) => failures.push(`${url} :: ${msg}`);

function attr(tag, name) {
  const m = tag.match(new RegExp(`${name}\\s*=\\s*"([^"]*)"`, 'i'));
  return m ? m[1] : null;
}

async function fetchText(url, opts = {}) {
  const res = await fetch(url, { redirect: 'manual', ...opts });
  const text = res.status === 200 ? await res.text() : '';
  return { res, text };
}

async function main() {
  // --- sitemap: URL list + xhtml:link sets ---
  const { res: smRes, text: smText } = await fetchText(`${BASE}/sitemap.xml`);
  if (smRes.status !== 200) {
    console.error(`sitemap fetch failed: HTTP ${smRes.status}`);
    process.exit(1);
  }
  const urlBlocks = [...smText.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
  const sitemapAlts = new Map(); // loc -> Map(hreflang -> href)
  const urls = [];
  for (const b of urlBlocks) {
    const loc = (b.match(/<loc>([^<]+)<\/loc>/) || [])[1];
    if (!loc) continue;
    urls.push(loc);
    const alts = new Map();
    for (const m of b.matchAll(/<xhtml:link[^>]*>/g)) {
      alts.set(attr(m[0], 'hreflang'), attr(m[0], 'href'));
    }
    sitemapAlts.set(loc, alts);
  }
  console.log(`sitemap: ${urls.length} URLs, ${[...sitemapAlts.values()].reduce((n, m) => n + m.size, 0)} xhtml:link entries`);

  // --- fetch every page (concurrency 10) ---
  const pages = new Map(); // url -> parsed head data
  let i = 0;
  async function worker() {
    while (i < urls.length) {
      const url = urls[i++];
      try {
        const { res, text } = await fetchText(fetchUrl(url));
        if (res.status !== 200) {
          fail(url, `HTTP ${res.status} (hreflang target must be a final 200 URL)`);
          pages.set(url, null);
          continue;
        }
        const htmlLang = (text.match(/<html[^>]*\slang="([^"]*)"/i) || [])[1] || null;
        const canonTag = text.match(/<link[^>]*rel="canonical"[^>]*>/i);
        const canonical = canonTag ? attr(canonTag[0], 'href') : null;
        const alts = new Map();
        for (const m of text.matchAll(/<link[^>]*rel="alternate"[^>]*>/gi)) {
          const hl = attr(m[0], 'hreflang');
          const href = attr(m[0], 'href');
          if (hl && href) alts.set(hl, href);
        }
        const ogLocale = (text.match(/<meta[^>]*property="og:locale"[^>]*>/i) || [null])[0];
        const ogLocaleVal = ogLocale ? attr(ogLocale, 'content') : null;
        const ogAlt = new Set();
        for (const m of text.matchAll(/<meta[^>]*property="og:locale:alternate"[^>]*>/gi)) {
          const c = attr(m[0], 'content');
          if (c) ogAlt.add(c);
        }
        pages.set(url, { htmlLang, canonical, alts, ogLocale: ogLocaleVal, ogAlt });
      } catch (e) {
        fail(url, `fetch error: ${e.message}`);
        pages.set(url, null);
      }
    }
  }
  await Promise.all(Array.from({ length: 10 }, worker));

  // --- per-page + cross-page checks ---
  const localeOf = (url) => {
    const m = pathOnly(url).match(/^\/([a-z]{2})(\/|$)/);
    return m ? m[1] : null;
  };
  const pathOf = (url) => pathOnly(url).replace(/^\/[a-z]{2}(?=\/|$)/, '') || '';

  for (const url of urls) {
    const p = pages.get(url);
    if (!p) continue;
    const loc = localeOf(url);
    const path = pathOf(url);
    const expected = new Map(LOCALES.map((l) => [l, `/${l}${path}`]));
    expected.set('x-default', `/en${path}`);

    if (p.htmlLang !== loc) fail(url, `<html lang="${p.htmlLang}" but locale is ${loc}`);
    if (pathOnly(p.canonical) !== `/${loc}${path}` || originOf(p.canonical) !== ORIGIN) {
      fail(url, `canonical is ${p.canonical} (expected self ${url})`);
    }
    if (p.alts.size !== expected.size) {
      fail(url, `hreflang set has ${p.alts.size} entries, expected ${expected.size} (6 locales + x-default)`);
    }
    for (const [hl, href] of expected) {
      if (pathOnly(p.alts.get(hl) || '') !== href || (p.alts.get(hl) && originOf(p.alts.get(hl)) !== ORIGIN)) {
        fail(url, `hreflang ${hl} -> ${p.alts.get(hl) || '(missing)'} (expected ${ORIGIN}${href})`);
      }
    }
    if (p.ogLocale !== OG_LOCALE[loc]) {
      fail(url, `og:locale is ${p.ogLocale || '(missing)'} (expected ${OG_LOCALE[loc]})`);
    }
    const expectedOgAlt = new Set(LOCALES.filter((l) => l !== loc).map((l) => OG_LOCALE[l]));
    if (p.ogAlt.size !== expectedOgAlt.size || ![...expectedOgAlt].every((v) => p.ogAlt.has(v))) {
      fail(url, `og:locale:alternate is [${[...p.ogAlt].join(', ')}] (expected the other 5 locales)`);
    }
    // HTML set vs sitemap set must agree exactly (compared by path).
    const sm = sitemapAlts.get(url) || new Map();
    const smPaths = new Map([...sm].map(([k, v]) => [k, pathOnly(v)]));
    const htmlPaths = new Map([...p.alts].map(([k, v]) => [k, pathOnly(v)]));
    if (smPaths.size !== htmlPaths.size || ![...htmlPaths].every(([k, v]) => smPaths.get(k) === v)) {
      fail(url, 'HTML hreflang set disagrees with sitemap xhtml:link set');
    }
  }

  // Reciprocity: every declared alternate must list this page back.
  for (const [url, p] of pages) {
    if (!p) continue;
    for (const [hl, href] of p.alts) {
      if (hl === 'x-default') continue;
      const target = pages.get(href);
      if (!target) {
        fail(url, `hreflang ${hl} points at ${href}, which is not a sitemap URL`);
        continue;
      }
      if (!target.alts.has(localeOf(url)) || target.alts.get(localeOf(url)) !== url) {
        fail(url, `hreflang ${hl} -> ${href} has NO return link to ${url}`);
      }
    }
  }

  // --- summary ---
  const checked = urls.length;
  console.log(`checked: ${checked} pages`);
  console.log(`failures: ${failures.length}`);
  if (failures.length) {
    const byMsg = new Map();
    for (const f of failures) {
      const msg = f.split(' :: ')[1];
      byMsg.set(msg, (byMsg.get(msg) || 0) + 1);
    }
    console.log('\nfailure counts by message:');
    for (const [msg, n] of [...byMsg.entries()].sort((a, b) => b[1] - a[1])) {
      console.log(`  ${n}x ${msg}`);
    }
    console.log('\nfirst 20 failures:');
    for (const f of failures.slice(0, 20)) console.log(`  ${f}`);
    if (failures.length > 20) console.log(`  ... and ${failures.length - 20} more`);
    process.exit(1);
  }
  console.log('OK: full hreflang graph is reciprocal, self-referencing and complete.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
