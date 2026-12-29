// Run after build and audit:indexing:live. Intercept all requests, including
// /api/leads and analytics. No visitor events or form data leave the browser.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const origin = 'https://elboubakry.com';
const reports = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')).results;
const pages = new Map(reports.filter(r=>r.status===200 && r.type.includes('text/html')).map(r=>[r.final,r]));
const root = path.resolve('dist');
const errors = [], evidence = {};
const browser = await chromium.launch({headless:true});
const context = await browser.newContext({serviceWorkers:'block'});
let submissions = 0;
await context.route('**/*', async route => {
  const url = new URL(route.request().url());
  if (url.origin !== origin) return route.abort();
  if (url.pathname==='/api/leads' && route.request().method()==='POST') {
    submissions++;
    return route.fulfill({status:201,json:{ok:true}});
  }
  if (route.request().method() !== 'GET') return route.abort();
  let file = path.join(root,url.pathname);
  if (url.pathname.endsWith('/')) file=path.join(file,'index.html');
  else if (!path.extname(file)) file+='.html';
  if (!file.startsWith(root+path.sep) || !fs.existsSync(file)) return route.fulfill({status:404,body:''});
  return route.fulfill({path:file});
});
async function newPage(width) {
  const page=await context.newPage();
  page.setDefaultTimeout(8000);
  await page.setViewportSize({width,height:850});
  page.on('pageerror',error=>errors.push([page.url(),error.message]));
  return page;
}
async function inspect(page,url,row){
  await page.goto(url,{waitUntil:'load'});
  if (url.includes('?category=')) await page.waitForFunction(()=>document.querySelector('meta[name="robots"]').content.includes('noindex'));
  const result=await page.evaluate(()=>({
    canonical:document.querySelector('link[rel="canonical"]')?.href,
    robots:document.querySelector('meta[name="robots"]')?.content,
    heading:document.querySelector('h1')?.textContent.trim(),
    overflow:document.documentElement.scrollWidth-innerWidth,
    cards:document.querySelectorAll('#pl-grid .pl-card').length
  }));
  evidence[url]=result;
  assert.equal(result.canonical,row.canonical,url);
  assert.equal(/noindex/i.test(result.robots),row.group==='noindex',url);
  if (row.group==='noindex' && url.includes('?category=')) assert(result.cards>0,url);
  if (row.group==='discovered') assert(result.heading && result.overflow<=1,url);
}
try {
  const queue=[...pages];
  await Promise.all(Array.from({length:4},async()=>{
    const page=await newPage(390);
    while(queue.length) {
      const [url,row]=queue.shift();
      try { await inspect(page,url,row); } catch(e) {errors.push([url,e.message]);}
    }
    await page.close();
  }));
  console.log('Rendered '+pages.size+' distinct final HTML URLs at 390px, including all category filters.');
  for (const width of [360,768,1440]) {
    const page=await newPage(width);
    for (const row of reports.filter(r=>r.group==='discovered')) await inspect(page,row.final,row);
    for (const route of ['/','/en/','/prompts/','/prompts/fr/','/reserver-diagnostic/','/en/diagnostic/']) {
      await page.goto(origin+route);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),route+' overflow at '+width);
      if(route.startsWith('/prompts/')){
        await page.locator('#pl-search').fill('CRM');
        await page.locator('#pl-search').press('Enter');
        await page.waitForFunction(()=>document.querySelector('meta[name="robots"]').content.includes('noindex'));
        assert.equal(await page.evaluate(()=>window.dataLayer.some(e=>e[1]==='contact_form_submit')),false);
        await page.locator('#pl-clear-search').click();
        await page.waitForFunction(()=>!document.querySelector('meta[name="robots"]').content.includes('noindex'));
      }
    }
    await page.close();
  }
  for (const [route,thanks] of [['/reserver-diagnostic/','/merci/'],['/en/diagnostic/','/en/thank-you/']]) {
    const page=await newPage(390);
    const events=[];
    await page.exposeFunction('recordTestEvent',name=>events.push(name));
    await page.addInitScript(()=>window.addEventListener('elboubakry:tracking',e=>window.recordTestEvent(e.detail.event)));
    await page.goto(origin+route);
    await page.locator('.submit-button').click();
    assert(!events.includes('generate_lead'));
    await page.locator('#name').fill('Example Business');
    await page.locator('#phone').fill('06 12 34 56 78');
    await page.locator('#sector').selectOption('real_estate');
    await page.locator('.submit-button').click();
    await page.waitForURL(origin+thanks);
    await page.evaluate(async () => {
      await document.activeViewTransition?.finished;
      await Promise.all(document.getAnimations().filter(a=>a.effect.getTiming().iterations!==Infinity).map(a=>a.finished));
    });
    await page.reload();
    await page.evaluate(async () => { await document.activeViewTransition?.finished; });
    assert.equal(events.filter(name=>name==='generate_lead').length,1);
    assert.equal(events.filter(name=>name==='consultation_form_success').length,1);
    await page.goto(origin+'/');
    await page.locator('a[href*="wa.me"]').first().evaluate(link=>{
      link.addEventListener('click',e=>e.preventDefault());
      link.click();
    });
    assert.equal(await page.evaluate(()=>window.dataLayer.filter(e=>e[1]==='whatsapp_click').length),1);
    await page.close();
  }
  assert.equal(submissions,2);
  console.log('Checked both languages at 360/768/1440, search reset, WhatsApp and two intercepted submissions with reload.');
} finally {
  await browser.close();
  if(process.argv[3]) fs.writeFileSync(process.argv[3],JSON.stringify({evidence,errors},null,2));
  if(errors.length) console.error(errors.length,errors.slice(0,4));
}
assert.equal(errors.length,0);
