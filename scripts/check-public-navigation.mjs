// Validate destinations including fragments, which an HTTP-only check cannot see.
import fs from 'node:fs';
import {parseHTML} from 'linkedom';
import {createHash} from 'node:crypto';

const root = process.argv[2] || 'dist';
const origin = 'https://elboubakry.com';
const read = file => fs.readFileSync(root + '/' + file, 'utf8');
const inventory = new Set([...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]));
const redirects = new Map(read('_redirects').split('\n').filter(line => line.startsWith('/')).map(line => line.split(/\s+/).slice(0, 2)));
const pages = new Map(), incoming = new Map(), errors = [], signatures = new Map();
const references = new Map();
let protectedEmails = 0, links = 0, fragments = 0, whatsapp = 0, alternateLinks = 0, schemas = 0;
const files = fs.readdirSync(root, {recursive:true}).filter(f => f.endsWith('.html') && !f.startsWith('crm/'));
const pageUrl = file => origin + '/' + file.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
const remote = process.argv[4];
const rendered = new Map();
if (remote) {
  const queue = files.filter(f=>f!=='404.html');
  await Promise.all(Array.from({length:6},async () => {
    while(queue.length) {
      const file = queue.shift();
      const url = pageUrl(file).replace(origin,remote);
      const response = await fetch(url,{redirect:'error', signal:AbortSignal.timeout(30000)});
      if (!response.ok) throw Error(url+' HTTP '+response.status);
      rendered.set(file,await response.text());
    }
  }));
}
for (const file of files) {
  const url = pageUrl(file);
  const {document} = parseHTML(rendered.get(file) ?? read(file));
  const all = selector => [...document.querySelectorAll(selector)];
  const ids = new Set(all('[id], a[name]').flatMap(n => [n.id, n.getAttribute('name')]).filter(Boolean));
  const langs = all('link[hreflang]').map(n => n.getAttribute('href'));
  const hrefs = all('a[href]').map(n => n.getAttribute('href'));
  for(const node of all('script[src],link[href],img[src]')) {
    const target = new URL(node.getAttribute('src') || node.getAttribute('href'),url);
    if (target.origin === origin) references.set(target.pathname,(references.get(target.pathname)||0)+1);
  }
  for (const node of all('script[type="application/ld+json"]')) {
    const data = JSON.parse(node.textContent);
    if (![data].flat().every(d=>d['@context'] && (d['@type'] || d['@graph']))) errors.push([url,'invalid schema']);
    schemas++;
  }
  const main = document.querySelector('main') || document.body;
  main.querySelectorAll('script,style').forEach(node => node.remove());
  const signature = createHash('sha256').update(main.textContent.trim().replace(/\s+/g,' ')).digest('hex');
  if (inventory.has(url)) {
    if (signatures.has(signature)) errors.push([url,'duplicate content',signatures.get(signature)]);
    signatures.set(signature,url);
  }
  pages.set(url,{ids,langs,hrefs,signature,hasDecoder:all('script[src*="/email-decode.min.js"]').length>0});
}
for (const [url,{langs,hrefs,hasDecoder}] of pages) {
  for (const alt of langs) {
    alternateLinks++;
    if (!pages.get(alt)?.langs.includes(url)) errors.push([url,'missing reciprocal',alt]);
  }
  for (const href of hrefs) {
    const target = new URL(href,url);
    if (['wa.me','api.whatsapp.com'].includes(target.hostname)) {
      whatsapp++;
      if (!/^\d{8,15}$/.test(target.searchParams.get('phone') || target.pathname.slice(1))) errors.push([url,'invalid WhatsApp link',href]);
    }
    if (target.origin !== origin) continue;
    // Cloudflare's decoder replaces these temporary links with mailto: on load.
    if (target.pathname === '/cdn-cgi/l/email-protection' && /^#[0-9a-f]+$/i.test(target.hash)
        && hasDecoder) {
      protectedEmails++;
      continue;
    }
    links++;
    const key = target.origin + target.pathname + target.search;
    if (!incoming.has(key)) incoming.set(key,new Set());
    if (key !== url) incoming.get(key).add(url);
    const dest = new URL(redirects.get(target.pathname) || target.pathname,origin);
    const page = pages.get(dest.href);
    if (!page && !fs.existsSync(root+dest.pathname)) errors.push([url,'missing destination',href]);
    if (target.hash && page) {
      fragments++;
      if (!page.ids.has(decodeURIComponent(target.hash.slice(1)))) errors.push([url,'missing fragment',href]);
    }
  }
}
const inbound = Object.fromEntries([...incoming].map(([key,urls])=>[key,urls.size]));
for(const url of inventory) {
  if(!pages.has(url)) errors.push([url,'missing sitemap page']);
  if(!inbound[url]) errors.push([url,'no direct inbound link']);
}
const summary = {pages:pages.size,links,fragments,whatsapp,protectedEmails,alternateLinks,schemas,uniqueBodies:signatures.size,errors:errors.length};
console.log(summary);
if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify({summary,errors,inbound,references:Object.fromEntries(references),signatures:Object.fromEntries([...signatures].map(([sig,url])=>[url,sig]))},null,2));
if (errors.length) {
  console.error(errors.slice(0,8));
  process.exitCode=1;
}
