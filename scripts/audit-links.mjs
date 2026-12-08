// Internal-link graph audit for byzist.com (wave 7, theme 7).
// No dependencies. Usage: node scripts/audit-links.mjs [baseUrl]
// Fetches every URL in the live sitemap, extracts same-locale internal
// <a href> links + anchor text, and reports:
//  - inlinks per page (distinct source pages, same locale)
//  - click depth from each locale homepage (BFS)
//  - generic anchors ("read more", "click here", "learn more", ...)
//  - pages with zero outbound internal links (dead ends)
//  - internal links pointing at non-200 / redirect targets
//  - anchor text repeated to different destinations (cannibalization)

const BASE = (process.argv[2] || 'https://www.byzist.com').replace(/\/$/, '');
const LOCALES = ['en', 'tr', 'de', 'fr', 'ru', 'zh'];

const GENERIC = /^(read more|learn more|click here|more|here|this|website|article|discover more|see more|find out more|devamını oku|daha fazla|burada|tıklayın|mehr erfahren|mehr lesen|hier klicken|lire la suite|en savoir plus|cliquez ici|подробнее|читать далее|了解更多|点击这里)$/i;

async function fetchText(url, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, { headers: { 'user-agent': 'byzist-link-audit/1.0' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (e) {
      if (i === tries - 1) throw e;
      await new Promise(r => setTimeout(r, 800));
    }
  }
}

function sitemapUrls(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim());
}

function extractLinks(html) {
  const out = [];
  const re = /<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = re.exec(html))) {
    const href = m[1];
    const text = m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    out.push({ href, text });
  }
  return out;
}

function localeOf(path) {
  const seg = path.split('/').filter(Boolean)[0];
  return LOCALES.includes(seg) ? seg : null;
}

function normalizePath(href, pageUrl) {
  try {
    const u = new URL(href, pageUrl);
    if (u.origin !== new URL(BASE).origin) return null;
    let p = u.pathname;
    if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);
    return p;
  } catch { return null; }
}

async function main() {
  const xml = await fetchText(`${BASE}/sitemap.xml`);
  // The sitemap always lists the production host; when auditing a
  // local build, rewrite every URL onto BASE so the fetch and the
  // origin check in normalizePath agree.
  const urls = sitemapUrls(xml).map(u => u.replace(/^https?:\/\/[^/]+/, BASE));
  console.log(`sitemap URLs: ${urls.length}`);
  const urlSet = new Set(urls.map(u => new URL(u).pathname.replace(/\/$/, '') || '/'));

  // fetch all pages, limited concurrency
  const pages = new Map(); // path -> { links: [{to, text, href}], status }
  const queue = [...urls];
  const workers = Array.from({ length: 8 }, async () => {
    while (queue.length) {
      const u = queue.shift();
      const path = new URL(u).pathname.replace(/\/$/, '') || '/';
      try {
        const html = await fetchText(u);
        pages.set(path, { links: extractLinks(html).map(l => ({
          to: normalizePath(l.href, u), text: l.text, href: l.href,
        })).filter(l => l.to !== null), status: 200 });
      } catch (e) {
        pages.set(path, { links: [], status: String(e.message) });
      }
    }
  });
  await Promise.all(workers);

  const fetched = [...pages.values()].filter(p => p.status === 200).length;
  const failed = [...pages.entries()].filter(([, p]) => p.status !== 200);
  console.log(`fetched OK: ${fetched}, failed: ${failed.length}`);
  for (const [p, v] of failed) console.log(`  FAILED ${p}: ${v.status}`);

  // same-locale graph
  const inlinks = new Map(); // path -> Set(source paths)
  const outlinks = new Map(); // path -> [{to, text}]
  const genericAnchors = [];
  const broken = [];
  const anchorToTargets = new Map(); // normalized anchor -> Set(targets)
  for (const [path, page] of pages) {
    const loc = localeOf(path);
    const outs = [];
    for (const l of page.links) {
      if (!l.to || l.to === path) continue;
      if (localeOf(l.to) !== loc) continue; // same-locale only
      outs.push(l);
      if (!inlinks.has(l.to)) inlinks.set(l.to, new Set());
      inlinks.get(l.to).add(path);
      if (GENERIC.test(l.text)) genericAnchors.push({ from: path, to: l.to, text: l.text });
      const key = l.text.toLowerCase().replace(/\s+/g, ' ').trim();
      if (key.length > 2) {
        if (!anchorToTargets.has(key)) anchorToTargets.set(key, new Set());
        anchorToTargets.get(key).add(l.to);
      }
      // /{locale}/booking is deliberately noindex (checklist item 5:
      // the booking flow is transactional, not a search page), so a
      // link to it is not a broken internal link.
      if (!urlSet.has(l.to) && !l.to.startsWith('/admin') && !l.to.startsWith('/design-board') && !/\/booking$/.test(l.to)) {
        broken.push({ from: path, to: l.to, href: l.href });
      }
    }
    outlinks.set(path, outs);
  }

  // click depth BFS from each locale homepage
  const depth = new Map();
  for (const loc of LOCALES) {
    const home = `/${loc}`;
    depth.set(home, 0);
    const seen = new Set([home]);
    let frontier = [home];
    let d = 0;
    while (frontier.length) {
      d++;
      const next = [];
      for (const p of frontier) {
        for (const l of outlinks.get(p) || []) {
          if (!seen.has(l.to) && urlSet.has(l.to)) { seen.add(l.to); depth.set(l.to, d); next.push(l.to); }
        }
      }
      frontier = next;
    }
    // unreachable = orphan by link graph (may still be in sitemap)
    for (const u of urls) {
      const p = new URL(u).pathname.replace(/\/$/, '') || '/';
      if (localeOf(p) === loc && !seen.has(p)) depth.set(p, Infinity);
    }
  }

  // report
  const orphans = [...depth.entries()].filter(([, d]) => d === Infinity).map(([p]) => p);
  console.log(`\nORPHANS (in sitemap, unreachable from homepage by links): ${orphans.length}`);
  for (const p of orphans.sort()) console.log(`  ${p}  (inlinks: ${(inlinks.get(p) || new Set()).size})`);

  const deep = [...depth.entries()].filter(([, d]) => d >= 3 && d !== Infinity);
  console.log(`\nDEPTH >= 3: ${deep.length}`);
  for (const [p, d] of deep.sort((a, b) => a[0].localeCompare(b[0]))) {
    console.log(`  ${p}  depth=${d} inlinks=${(inlinks.get(p) || new Set()).size}`);
  }
  const byDepth = {};
  for (const [, d] of depth) if (d !== Infinity) byDepth[d] = (byDepth[d] || 0) + 1;
  console.log('depth distribution:', JSON.stringify(byDepth));

  const lowIn = [...urlSet].filter(p => (inlinks.get(p) || new Set()).size <= 1)
    .map(p => ({ p, n: (inlinks.get(p) || new Set()).size, d: depth.get(p) }));
  console.log(`\nLOW INLINKS (<=1 distinct source pages): ${lowIn.length}`);
  for (const { p, n, d } of lowIn.sort((a, b) => a.n - b.n || a.p.localeCompare(b.p))) {
    console.log(`  ${p}  inlinks=${n} depth=${d}`);
  }

  const deadEnds = [...outlinks.entries()].filter(([, outs]) => outs.length === 0).map(([p]) => p);
  console.log(`\nDEAD ENDS (0 same-locale outbound internal links): ${deadEnds.length}`);
  for (const p of deadEnds.sort()) console.log(`  ${p}`);

  console.log(`\nGENERIC ANCHORS: ${genericAnchors.length}`);
  for (const g of genericAnchors.slice(0, 50)) console.log(`  ${g.from} -> ${g.to}  "${g.text}"`);

  const cannibal = [...anchorToTargets.entries()].filter(([, t]) => t.size > 1);
  console.log(`\nANCHOR CANNIBALIZATION (same anchor text -> >1 destination): ${cannibal.length}`);
  for (const [a, t] of cannibal.slice(0, 30)) console.log(`  "${a}" -> ${[...t].join(', ')}`);

  console.log(`\nBROKEN INTERNAL LINKS (target not in sitemap): ${broken.length}`);
  const seenB = new Set();
  for (const b of broken) {
    const k = `${b.from}->${b.to}`;
    if (seenB.has(k)) continue; seenB.add(k);
    console.log(`  ${b.from} -> ${b.to} (${b.href})`);
  }

  // per-page outbound counts, EN sample
  console.log('\nOUTBOUND INTERNAL LINK COUNTS (EN pages):');
  for (const p of [...outlinks.keys()].filter(p => localeOf(p) === 'en').sort()) {
    console.log(`  ${p}: ${outlinks.get(p).length} out, ${(inlinks.get(p) || new Set()).size} in, depth ${depth.get(p)}`);
  }
}

main().catch(e => { console.error(e); process.exit(1); });
