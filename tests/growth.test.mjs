import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {parseHTML} from 'linkedom';
import {sectors} from '../content/growth/pages.mjs';
const read=p=>fs.readFileSync(p,'utf8');
test('sector pages have unique canonicals, bilingual alternates, useful content and valid internal paths',()=>{
 for(const s of sectors)for(const l of ['fr','en']){
 const route=(l==='fr'?'/services/':'/en/services/')+(l==='fr'?s.frSlug:s.enSlug)+'/';
 const {document}=parseHTML(read(route.slice(1)+'index.html'));
 assert.equal(document.querySelectorAll('h1').length,1);assert.equal(document.querySelectorAll('[rel="canonical"]').length,1);
 assert.equal(document.querySelector('[rel="canonical"]').getAttribute('href'),'https://elboubakry.com'+route);
 assert.equal(document.querySelectorAll('[hreflang="fr"][rel="alternate"]').length,1);
 assert(document.querySelector('main').textContent.length>2500);
 for(const a of document.querySelectorAll('main a[href^="/"]')){
 const path=a.getAttribute('href').split(/[?#]/)[0].slice(1);
 assert([path,path+'.html',path+'index.html'].some(p=>fs.existsSync(p)),path);
 }
 for(const schema of document.querySelectorAll('script[type="application/ld+json"]'))assert.doesNotThrow(()=>JSON.parse(schema.textContent));
 }
});
test('confirmed lead conversion is not duplicated on thank-you reload or fabricated on direct visit',()=>{
 for(const state of ['none','legacy','recorded']){
 const storage=new Map(state==='none'?[]:[['lead_submitted','true'],...(state==='recorded'?[['lead_conversion_recorded','true']]:[])]),events=[];
 const ctx={document:{readyState:'complete'},window:{trackEvent:(name)=>events.push(name)},sessionStorage:{getItem:k=>storage.get(k),removeItem:k=>storage.delete(k)},console};
 vm.runInNewContext(read('assets/js/thank-you-tracking.js'),ctx);
 assert.equal(events.filter(x=>x==='generate_lead').length,state==='legacy'?1:0);
 vm.runInNewContext(read('assets/js/thank-you-tracking.js'),ctx);
 assert.equal(events.filter(x=>x==='generate_lead').length,state==='legacy'?1:0);
 }
});
