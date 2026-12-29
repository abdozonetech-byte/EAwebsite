import assert from 'node:assert/strict';
import fs from 'node:fs';
import {prompts as fr} from '../assets/data/prompts.js';
import {prompts as en} from '../assets/data/prompts-en.js';
import source from '../assets/data/prompts-chat-source.json' with {type:'json'};
import {readState,filterPrompts} from '../assets/js/prompt-library-core.js';
for(const [lang,rows] of [['en',en],['fr',fr]]){
 const selected=rows.filter(p=>p.sourceType==='imported');assert.equal(selected.length,8);
 for(const p of selected){
  assert.equal(p.provenance.license,'CC0-1.0');assert.equal(p.provenance.modelTested,false);
  assert.equal(p.sourcePrompt,source.entries.find(s=>s.act===p.provenance.sourceTitle).prompt);
  const html=fs.readFileSync(`prompts/${lang==='fr'?'fr/':''}${p.slug}/index.html`,'utf8');
  assert(html.includes('https://creativecommons.org/publicdomain/zero/1.0/'));assert(html.includes(p.provenance.sourceUrl));
 }
 assert.equal(rows.length,290,'reconciled collection preserved');assert.equal(rows.filter(p=>p.sourceType!=='imported').length,282,'existing collection preserved');
 const {prompts:index}=await import(`../assets/data/prompt-index-${lang}.js`);
 assert.equal(filterPrompts(index,{...readState('',index),q:'prompts.chat'}).length,8);
}
console.log('PASS: 8 CC0 source-preserving bilingual adaptations, accurate provenance, no model-test claims, 282 other entries retained and community filtering.');
