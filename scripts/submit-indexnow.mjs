// IndexNow automation for byzist.com (wave 10, theme 10; checklist item 28).
// No dependencies, Node built-ins only. Follows the pattern of
// scripts/audit-links.mjs and the diff/submit design the IndexNow FAQ
// and the protocol documentation recommend:
//   - submit ONLY URLs that actually changed (added, updated, deleted);
//     resubmitting unchanged URLs wastes crawl quota and can earn a 422.
//   - automate on publish: diff BEFORE the deploy (while the old sitemap
//     is still live), submit AFTER the deploy (once the new pages and the
//     key file are reachable).
//
// Usage (run from the repo root):
//   npm run indexnow:diff
//       Compare the live sitemap with the one served by the local
//       production server (npm run build, then npx next start -p 3100)
//       and write the changed + removed URLs to .indexnow-queue.json
//       (gitignored).
//   npm run indexnow:submit
//       POST the queued URLs to api.indexnow.org AND www.bing.com/indexnow
//       (both endpoints, as every wave has done by hand). On 200/202 from
//       both, the queue is cleared so the same URLs are never resubmitted.
//   node scripts/submit-indexnow.mjs submit https://www.byzist.com/en/press
//       Submit explicit URLs (for changes the main sitemap cannot see,
//       e.g. an image-sitemap-only change). Same rules apply: only URLs
//       whose served content actually changed.
//   Add --dry-run to either submit form to print what would be sent.
//
// The key is read from the repo itself: public/<key>.txt, the file the
// protocol requires at the site root. The key is public by design (anyone
// can read the file), so there is no env var and no secret to manage; the
// script finds the file whose contents equal its own filename.
// A 200 means the engine RECEIVED the URLs, nothing more: IndexNow is a
// prioritisation signal, not a guarantee of crawling or indexing, and it
// does nothing for Google (Google does not participate).
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const SITE = 'https://www.byzist.com';
const HOST = 'www.byzist.com';
const QUEUE = '.indexnow-queue.json';
const ENDPOINTS = ['https://api.indexnow.org/indexnow', 'https://www.bing.com/indexnow'];
const BATCH = 10000; // protocol maximum per POST

async function fetchText(url, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, { headers: { 'user-agent': 'byzist-indexnow/1.0' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (e) {
      if (i === tries - 1) throw e;
      await new Promise((r) => setTimeout(r, 800));
    }
  }
}

function parseSitemap(xml) {
  const out = new Map();
  for (const [, block] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = block.match(/<loc>(.*?)<\/loc>/)?.[1]?.trim();
    if (loc) out.set(loc, block.match(/<lastmod>(.*?)<\/lastmod>/)?.[1]?.trim() ?? '');
  }
  return out;
}

async function readKey() {
  // The key file is the public/*.txt whose contents equal its own name.
  for (const f of await readdir('public')) {
    if (!f.endsWith('.txt')) continue;
    const name = f.slice(0, -4);
    if (!/^[a-zA-Z0-9-]{8,128}$/.test(name)) continue;
    const body = (await readFile(join('public', f), 'utf8')).trim();
    if (body === name) return name;
  }
  throw new Error('IndexNow: no key file found in public/ (a <key>.txt whose contents equal the key)');
}

async function loadLocalSitemap(localBase) {
  // The sitemap is served by the app at runtime (there is no static XML
  // file in .next to read), so diff fetches it from the local production
  // server. Start it first: npx next start -p 3100 (after npm run build).
  const base = (localBase || 'http://localhost:3100').replace(/\/$/, '');
  try {
    return await fetchText(`${base}/sitemap.xml`);
  } catch (e) {
    throw new Error(
      `IndexNow: ${base}/sitemap.xml unreachable (${e.message}). Start the local production server first (npm run build, then npx next start -p 3100) or pass --local.`,
    );
  }
}

async function cmdDiff(localBase) {
  let before;
  try {
    before = parseSitemap(await fetchText(`${SITE}/sitemap.xml`));
  } catch (e) {
    console.warn(`IndexNow: live sitemap unreachable (${e.message}), nothing queued`);
    await writeFile(QUEUE, '[]');
    return;
  }
  const after = parseSitemap(await loadLocalSitemap(localBase));
  const changed = [...after].filter(([u, m]) => before.get(u) !== m).map(([u]) => u);
  const removed = [...before.keys()].filter((u) => !after.has(u));
  const queue = [...changed, ...removed];
  await writeFile(QUEUE, JSON.stringify(queue, null, 2));
  console.log(`IndexNow: ${changed.length} new/changed, ${removed.length} removed, ${queue.length} queued in ${QUEUE}`);
  if (queue.length) for (const u of queue) console.log(`  ${u}`);
}

async function submitBatch(key, keyLocation, batch) {
  const results = [];
  for (const endpoint of ENDPOINTS) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key, keyLocation, urlList: batch }),
    });
    results.push({ endpoint, status: res.status });
    console.log(`IndexNow: HTTP ${res.status} from ${endpoint} for ${batch.length} URLs`);
    if (res.status !== 200 && res.status !== 202) {
      const text = await res.text().catch(() => '');
      if (text) console.log(`  response: ${text.slice(0, 300)}`);
    }
  }
  return results.every((r) => r.status === 200 || r.status === 202);
}

async function cmdSubmit(urls, dryRun) {
  let list = urls;
  if (!list.length) {
    try {
      list = JSON.parse(await readFile(QUEUE, 'utf8'));
    } catch {
      list = [];
    }
  }
  list = [...new Set(list)].filter((u) => {
    if (!u.startsWith(`${SITE}/`) && u !== SITE) {
      console.warn(`IndexNow: skipping ${u} (not on ${HOST}; the protocol returns 422 for foreign URLs)`);
      return false;
    }
    return true;
  });
  if (!list.length) {
    console.log('IndexNow: nothing to submit');
    return;
  }
  const key = await readKey();
  const keyLocation = `${SITE}/${key}.txt`;
  console.log(`IndexNow: ${list.length} URLs, key ${key.slice(0, 8)}..., keyLocation ${keyLocation}`);
  if (dryRun) {
    console.log('IndexNow: dry run, nothing sent');
    for (const u of list) console.log(`  ${u}`);
    return;
  }
  let ok = true;
  for (let i = 0; i < list.length; i += BATCH) {
    if (!(await submitBatch(key, keyLocation, list.slice(i, i + BATCH)))) ok = false;
  }
  if (ok) {
    // Clear the queue so these URLs are never resubmitted without a new change.
    await writeFile(QUEUE, '[]');
    console.log(`IndexNow: submitted ${list.length} URLs, queue cleared`);
  } else {
    console.error('IndexNow: one or more endpoints did not accept the submission; queue kept for retry');
    process.exitCode = 1;
  }
}

const [cmd, ...rest] = process.argv.slice(2);
const dryRun = rest.includes('--dry-run');
const args = rest.filter((a) => a !== '--dry-run');
const localBase = (() => {
  const i = args.indexOf('--local');
  return i >= 0 ? args[i + 1] : undefined;
})();

if (cmd === 'diff') await cmdDiff(localBase);
else if (cmd === 'submit') await cmdSubmit(args.filter((a) => a !== '--local' && a !== localBase), dryRun);
else {
  console.error('Usage: node scripts/submit-indexnow.mjs diff [--local http://localhost:3100] | submit [url ...] [--dry-run]');
  process.exit(1);
}
