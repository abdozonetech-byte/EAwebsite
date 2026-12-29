// Repeatable checks on the built artifact or a public Pages URL. Never send a real lead or beacon.
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const [out,live]=process.argv.slice(2);
if(!out)throw Error('Provide a private evidence directory');
fs.mkdirSync(out,{recursive:true});
const base=live||'https://elboubakry.com',root=path.resolve('dist');
const report={base:live||'dist',views:[],errors:[],actions:[]};
const browser=await chromium.launch();
async function run(width,locale) {
  const fr=locale==='fr', prefix=fr?'/prompts/fr/':'/prompts/',phone=width<760;
  const context=await browser.newContext({viewport:{width,height:phone?830:950},hasTouch:width<1100,serviceWorkers:'block',reducedMotion:'reduce'});
  const calls=[],events=[];
  let mode='failure';
  let releaseIndex;
  const gate=new Promise(resolve=>{releaseIndex=resolve;});
  await context.exposeFunction('captureGrowthEvent',data=>events.push(data));
  await context.addInitScript(()=>{
    addEventListener('elboubakry:tracking',e=>window.captureGrowthEvent(e.detail));
    Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.lastCopy=text;}}});
    window.vitals={lcp:null,cls:0};
    new PerformanceObserver(l=>{window.vitals.lcp=Math.round(l.getEntries().at(-1).startTime);}).observe({type:'largest-contentful-paint',buffered:true});
    new PerformanceObserver(l=>{for(const x of l.getEntries())if(!x.hadRecentInput)window.vitals.cls+=x.value;}).observe({type:'layout-shift',buffered:true});
  });
  await context.route('**/*',async route=>{
    const req=route.request(),url=new URL(req.url());
    if(url.origin!==base)return route.abort();
    if(url.pathname==='/api/leads'&&req.method()==='POST'){
      calls.push(mode);
      if(mode==='failure')return route.fulfill({status:503,json:{ok:false}});
      if(mode==='duplicate')return route.fulfill({status:200,json:{ok:true,duplicate:true}});
      return route.fulfill({status:201,json:{ok:true}});
    }
    if(req.method()!=='GET')return route.abort();
    if(url.pathname.includes('/prompt-index-'))await gate;
    if(live)return route.continue();
    let file=path.join(root,url.pathname);
    if(url.pathname.endsWith('/'))file+='index.html';
    else if(!path.extname(file))file+='.html';
    if(!file.startsWith(root+path.sep)||!fs.existsSync(file))return route.fulfill({status:404,body:''});
    return route.fulfill({path:file});
  });
  const page=await context.newPage(),key=locale+'-'+width;
  page.on('pageerror',e=>report.errors.push([key,page.url(),e.message]));
  page.setDefaultTimeout(11000);
  const get=q=>page.locator(q);
  async function open(route) {
    const response=await page.goto(base+route,{waitUntil:'load',timeout:40000});
    assert.equal(response.status(),200,route);
    await page.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));});
    const state=await page.evaluate(()=>({
      title:document.title,width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,
      headings:document.querySelectorAll('h1').length,
      unnamed:[...document.querySelectorAll('main input:enabled:not([type=hidden]),main textarea,main select')].filter(el=>el.getClientRects().length&&!el.labels?.length&&!el.ariaLabel&&!el.getAttribute('aria-labelledby')&&!el.closest('[aria-hidden=true]')).map(el=>el.id),
      ...window.vitals
    }));
    report.views.push({key,route,...state});
    assert.ok(state.overflow<=1,JSON.stringify(state));
    assert.equal(state.headings,1,route);
    assert.deepEqual(state.unnamed,[],route);
  }
  try {
    await open(fr?'/':'/en/');
    await open(prefix);
    // Hold the locale index until a real search has been submitted.
    await page.keyboard.press('/');
    assert(await get('#pl-search').evaluate(el=>document.activeElement===el));
    await get('#pl-search').fill('email');
    await page.keyboard.press('Enter');
    releaseIndex();
    await page.waitForURL(url=>url.searchParams.get('q')==='email');
    await get('#pl-grid [data-copy="reecriture-email-professionnel"]').waitFor();
    assert.equal(await get('#pl-search').inputValue(),'email');
    await get('#pl-search').fill('zznone3039');
    await page.keyboard.press('Enter');
    await get('.pl-empty [data-reset]').click();
    if(phone){
      await get('#pl-open-filters').press('Enter');
      await get('#pl-filters[aria-modal=true]').waitFor();
      await page.keyboard.press('Escape');
      assert(await get('#pl-open-filters').evaluate(el=>document.activeElement===el));
      await get('#pl-open-filters').click();
      await get('.pl-filter-category[data-category=productivity]').click();
      await get('#pl-view-results').click();
    } else await get('.pl-category-chip[data-category=productivity]').press('Enter');
    await get('#pl-search').fill('email');
    await get('#pl-search').press('Enter');
    await get('#pl-grid [data-copy="reecriture-email-professionnel"]').click();
    await page.waitForFunction(()=>window.lastCopy?.length>300);
    await get('#pl-grid .pl-preview-link[href*="reecriture-email-professionnel"]').click();
    await get('#pl-load-example').waitFor();
    assert.equal(new URL(page.url()).pathname,prefix+'reecriture-email-professionnel/');
    assert.equal(new URL(await get('[data-pl-language-link="'+(fr?'en':'fr')+'"]').first().getAttribute('href'),base).pathname,(fr?'/prompts/':'/prompts/fr/')+'reecriture-email-professionnel/');
    const draft='LocalOnlyDraft\nSecond line <b>';
    await get('textarea#pl-var-0').fill(draft);
    await get('#pl-load-example').press('Enter');
    assert.equal(await get('#pl-var-0').inputValue(),draft);
    await get('#pl-copy-customized').click();
    assert((await page.evaluate(()=>window.lastCopy)).includes(draft));
    assert.equal(await get('#pl-customized').textContent(),await page.evaluate(()=>window.lastCopy));
    await get('#pl-reset-variables').click();
    assert.equal(await get('#pl-var-0').inputValue(),'');
    await get('#pl-load-example').click();
    assert.equal(await get('#pl-var-0').evaluate(field=>field.selectionStart),0);
    assert.equal(await get('#pl-status.is-visible').count(),0);
    await get('#pl-load-example').evaluate(el=>el.scrollIntoView({block:'center'}));
    if(width!==820)await page.screenshot({path:path.join(out,key+'-example.jpg'),quality:84});
    assert(!JSON.stringify(events).includes('LocalOnlyDraft'));
    if(!live)assert.equal(events.filter(e=>e.event==='prompt_copy').length,2);
    for(const route of [fr?'/insights/consultant-ia-business-maroc':'/en/guides/ai-business-consultant-morocco/',fr?'/services/':'/en/services/',...(fr?['/insights/consultant-marketing-digital-casablanca']:[])]){
      await open(route);
      const actions=get('.ea-brief-actions a');
      assert.equal(await actions.count(),2);
      for(const link of await actions.all())assert((await link.boundingBox()).height>=44);
      assert.match(await actions.last().getAttribute('href'),/^https:\/\/wa\.me\//);
      if(route.includes('services/')&&width!==820){
        await get('.ea-brief').evaluate(el=>window.scrollBy(0,el.getBoundingClientRect().top-165));
        await page.screenshot({path:path.join(out,key+'-services.jpg'),quality:84});
      }
    }
    const form=fr?'/reserver-diagnostic/':'/en/diagnostic/';
    for(const response of ['duplicate','created']){
      await open(form);
      await get('.submit-button').click();
      assert.equal(await page.evaluate(()=>document.activeElement.id),'name');
      await get('#name').fill('Example Business');
      await get('#phone').fill('06 12 34 56 78');
      await get('#sector').selectOption('real_estate');
      if(response==='duplicate'){
        await get('.submit-button').click();
        await get('#form-status.error').waitFor();
        assert(await get('.submit-button').isEnabled());
      }
      mode=response;
      await get('.submit-button').click();
      await page.waitForURL(base+(fr?'/merci/':'/en/thank-you/'));
      await page.reload();
      if(!live)assert.equal(events.filter(e=>e.event==='generate_lead').length,response==='created'?1:0);
    }
    assert.deepEqual(calls,['failure','duplicate','created']);
    assert(!JSON.stringify(events).includes('612345678'));
    report.actions.push({key,calls,events:events.map(e=>e.event)});
  }catch(err){report.errors.push([key,page.url(),String(err.stack).slice(0,650)]);}
  finally{releaseIndex();await context.close();}
}
try {
  for(const width of [375,820,1440])await Promise.all(['fr','en'].map(lang=>run(width,lang)));
}finally{
  await browser.close();fs.writeFileSync(path.join(out,'browser.json'),JSON.stringify(report,null,2));
}
console.log(report.views.length+' views, '+report.actions.length+' journeys',report.errors);
assert.deepEqual(report.errors,[]);
