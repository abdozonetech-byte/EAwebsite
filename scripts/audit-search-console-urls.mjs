// Read-only public HTTP audit. Never calls CRM endpoints or changes Google data.
import { parseHTML } from 'linkedom';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
// Keep account reports local. A clean public checkout uses the published baseline.
import { existsSync } from 'node:fs';
const latest = new URL('./fixtures/search-console-2026-12-25.json', import.meta.url);
const baseline = new URL('./fixtures/search-console-2026-11-01.json', import.meta.url);
const fixture = JSON.parse(await readFile(existsSync(latest) ? latest : baseline, 'utf8'));
const groups = ['alternate', 'missing', 'redirect', 'noindex', 'crawled', 'discovered'];
const retired = new Set(fixture.missing.filter(path => new URL(path, fixture.base).pathname.startsWith('/assets/') && !/mockup-carousel|ajax-form/.test(path)).map(path => new URL(path, fixture.base).pathname).concat('/cdn-cgi/l/email-protection'));
const jobs = groups.flatMap(group => (fixture[group] || []).map(path => ({ group, url: new URL(path, fixture.base).href })));
const results = [];
const sitemap = new Set([...(await readFile('sitemap.xml', 'utf8')).matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]));
async function check(job) {
  const chain = [];
  let current = job.url;
  for (let hop = 0; hop < 8; hop++) {
    const response = await fetch(current, { redirect: 'manual', signal: AbortSignal.timeout(25000) });
    const location = response.headers.get('location');
    chain.push({ url: current, xRobots: response.headers.get('x-robots-tag'), status: response.status, ...(location ? { location } : {}) });
    if (response.status >= 300 && response.status < 400 && location) {
      await response.body?.cancel();
      const next = new URL(location, current);
      if (!['elboubakry.com', 'www.elboubakry.com'].includes(next.hostname)) throw new Error('Unexpected external redirect');
      current = next.href;
      continue;
    }
    const type = response.headers.get('content-type') || '';
    const body = await response.text();
    const row = { ...job, chain, final: current, status: response.status, type, xRobots: response.headers.get('x-robots-tag'), inSitemap: sitemap.has(job.url), finalInSitemap: sitemap.has(current) };
    if (type.includes('text/html')) {
      const { document } = parseHTML(body);
      const links = [...document.querySelectorAll('link[rel="canonical"]')];
      row.canonical = links.length === 1 ? links[0].getAttribute('href') : null;
      row.robots = [...document.querySelectorAll('meta[name="robots"],meta[name="googlebot"]')].map(n => n.content).join(', ');
      row.hreflang = Object.fromEntries([...document.querySelectorAll('link[hreflang]')].map(n => [n.getAttribute('hreflang'), n.getAttribute('href')]));
      row.title = document.title;
      row.h1 = document.querySelector('h1')?.textContent.trim();
      row.structured = [...document.querySelectorAll('script[type="application/ld+json"]')].map(n => JSON.parse(n.textContent)['@type'] || 'graph');
      const main = document.querySelector('main') || document.body;
      main.querySelectorAll('script,style').forEach(n => n.remove());
      const content = main.textContent.trim().replace(/\s+/g, ' ');
      row.words = content.split(' ').length;
      row.signature = createHash('sha256').update(content).digest('hex');
    }
    return row;
  }
  throw new Error('Too many redirects');
}
await Promise.all(Array.from({ length: 4 }, async () => {
  while (jobs.length) {
    const job = jobs.shift();
    try { results.push(await check(job)); }
    catch (error) { results.push({ ...job, error: error.message }); }
  }
}));
results.sort((a, b) => groups.indexOf(a.group) - groups.indexOf(b.group) || a.url.localeCompare(b.url));
const output = process.argv[2];
for (const row of results) {
  const sourcePath = new URL(row.url).pathname;
  row.problems = [];
  if (row.error) row.problems.push(row.error);
  else if (row.status === 404 && retired.has(sourcePath)) row.classification = 'retired unreferenced resource; keep 404';
  else if (row.status !== 200) row.problems.push(`Unexpected HTTP ${row.status}`);
  else if (row.group === 'noindex') {
    if (new URL(row.url).searchParams.has('category')) {
      row.classification = 'library filter, verify rendered noindex separately';
      if (row.canonical !== row.url.split('?')[0]) row.problems.push('Unexpected filter canonical');
      continue;
    }
    row.classification = 'intentional legal/thank-you exclusion';
    if (!/\bnoindex\b/i.test(`${row.robots} ${row.xRobots}`)) row.problems.push('Expected noindex missing');
  } else if (row.type?.includes('text/html')) {
    row.classification = row.chain.length > 1 ? 'working canonical redirect' : 'working indexable page';
    const expected = row.group === 'alternate' ? row.final.split('?')[0] : row.final;
    if (row.group === 'alternate') row.classification = 'canonicalized prompt navigation state';
    if (row.canonical !== expected || !sitemap.has(expected)) row.problems.push('Missing or inconsistent canonical');
    if (/\bnoindex\b/i.test(`${row.robots} ${row.xRobots}`)) row.problems.push('Public page blocked by noindex');
  } else {
    row.classification = 'working resource, intentionally not a search page';
    if (!/javascript|css/.test(row.type)) row.problems.push('Unexpected resource content type');
  }
}
if (output && !output.startsWith('--')) await writeFile(output, JSON.stringify({ checked_at: new Date().toISOString(), report_updated: fixture.report_updated, results }, null, 2) + '\n');
for (const group of groups) {
  const rows = results.filter(x => x.group === group);
  console.log(group, rows.length, JSON.stringify(rows.reduce((counts, row) => ({ ...counts, [row.error || row.status]: (counts[row.error || row.status] || 0) + 1 }), {})));
}
if (process.argv.includes('--verbose')) for (const row of results) console.log(JSON.stringify(row));
const failures = results.filter(x => x.problems.length);
for (const row of failures) console.error(row.url, row.problems);
console.log(`Current URL errors: ${failures.length}. Historical Search Console categories are not live error counts.`);
if (failures.length) process.exitCode = 1;
