import {communityPrompts} from '../assets/data/prompt-community.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {prompts as en} from '../assets/data/prompts-en.js';
import {prompts as fr} from '../assets/data/prompts.js';
import {prompts as enIndex} from '../assets/data/prompt-index-en.js';
import {prompts as frIndex} from '../assets/data/prompt-index-fr.js';
import {registryFor,libraryBase} from '../assets/data/prompt-locales.js';
import {validateCatalog,customize,readFavorites,saveFavorites,filterPrompts,readState,safeReturnPath,savePromptReturn,requestPromptReturn,consumePromptReturn,escapeHTML} from '../assets/js/prompt-library-core.js';
import {card} from '../assets/js/prompt-library-render.js';
const root=new URL('../',import.meta.url),read=file=>fs.readFileSync(new URL(file,root),'utf8');
const registry=registryFor('en');validateCatalog(en,registry.categories,registry.models);
assert.equal(en.length,290);assert.equal(enIndex.length,290);assert.equal(frIndex.length,290);
assert.deepEqual(en.map(p=>p.id),fr.map(p=>p.id));
for(const category of registry.categories){const count=en.filter(p=>p.category===category.id).length;assert(count>0,category.id);assert.equal(count,fr.filter(p=>p.category===category.id).length,category.id);}
assert.equal(en.filter(p=>p.sourceType==='imported').length,8);
assert.equal(en.filter(p=>p.sourceType==='newly_authored').length,36);
assert.equal(en.filter(p=>p.sourceType==='revised').length,246);
for(const [language,catalog,index] of [['en',en,enIndex],['fr',fr,frIndex]]){
 const base=libraryBase(language),main=read(base.slice(1)+'index.html');
 assert(main.includes(`<html lang="${language}">`));assert(main.includes('data-pl-language-link="en"'));assert(main.includes('data-pl-language-link="fr"'));
 for(const p of catalog){
   const suffix=p.slug+'/',html=read(base.slice(1)+suffix+'index.html');
   assert(html.includes(`<html lang="${language}">`));assert(html.includes(`<link rel="canonical" href="https://elboubakry.com${base+suffix}">`));
   assert(html.includes('/assets/js/prompt-library.js?v=20261228-index'));
   assert(html.includes('/assets/css/site-languages.css?v=20261030-1'));
   assert(html.includes('/assets/js/site-languages.js?v=20261030-1'));
  for(const locale of ['en','fr'])assert(html.includes(`hreflang="${locale}" href="https://elboubakry.com${libraryBase(locale)+suffix}"`));
  assert(html.includes(`hreflang="x-default" href="https://elboubakry.com/prompts/${suffix}"`));
  assert(html.includes(escapeHTML(p.prompt)));assert.equal(JSON.parse(html.match(/id="pl-example-data">([\s\S]*?)<\/script>/)[1]),p.exampleResult);
  assert.deepEqual(JSON.parse(read(`assets/data/prompt-details/${language}/${p.slug}.json`)),p);
  assert(index.find(q=>q.id===p.id));assert(main.includes(`${base+p.slug}/`));
   assert(html.includes(`"inLanguage":"${language}"`));
   const rendered=card(p,false,language);assert(rendered.includes(`data-pl-detail href="${base+p.slug}/"`));assert(!rendered.includes('?from='));assert(rendered.includes(language==='en'?'Copy prompt':'Copier le prompt'));
   assert(html.includes(`data-pl-category-link="${p.category}" href="${base}"`));
   assert(!/href="\/prompts\/[^"]*\?(?:from|category)=/.test(html),`Crawlable prompt query link: ${language}/${p.slug}`);
 }
 const guide=read(base.slice(1)+'guide/index.html');assert(guide.includes(`<html lang="${language}">`));assert.equal((guide.match(/id="etape-\d+"/g)||[]).length,10);
}
for(const p of en){const original=fr.find(q=>q.id===p.id);assert(original);assert.notEqual(p.prompt,original.prompt);assert.notEqual(p.exampleResult,original.exampleResult);assert.equal(p.provenance.modelTested,false);assert(!/\b(?:Agis|Exemple|Définis|Fournis|hypothèses)\b/.test(p.prompt+p.exampleResult));
 if(p.sourceType==='imported'){assert.equal(p.provenance.sourceId,p.id);assert(/^Adapted from prompts.chat:/.test(p.prompt));}
 else{assert(['revised','newly_authored'].includes(p.sourceType));assert(p.provenance.origin);assert.equal(p.exampleStatus,'illustrative');}
}
assert.equal(customize('[TARGET AUDIENCE] / [TARGET AUDIENCE]',{'TARGET AUDIENCE':'Casablanca $& <b>'}),'Casablanca $& <b> / Casablanca $& <b>');
assert.equal(safeReturnPath('/prompts/fr/?category=design'),'/prompts/fr/?category=design');assert.equal(safeReturnPath('https://evil.test','/prompts/fr/'),'/prompts/fr/');
const returns=new Map(),session={getItem:key=>returns.get(key)||null,setItem:(key,value)=>returns.set(key,value),removeItem:key=>returns.delete(key)};
savePromptReturn(session,'/prompts/?category=automation&page=2','/prompts/');requestPromptReturn(session,'/prompts/');
assert.equal(consumePromptReturn(session,'/prompts/'),'/prompts/?category=automation&page=2');assert.equal(consumePromptReturn(session,'/prompts/'),null);
const storage={value:null,getItem(){return this.value;},setItem(key,value){this.value=value;}};saveFavorites(storage,[en[0].id]);assert.deepEqual(readFavorites(storage,fr),[fr[0].id]);
assert(filterPrompts(enIndex,{...readState('',enIndex),q:'privacy'}).length>0);
const home=read('prompts/index.html');assert(home.includes('<h1>Better <span>prompts.</span><br>Better results.</h1>'));assert(home.includes('class="ea-language-switch" data-language="en"'));assert(!home.includes('class="pl-language-bar"'));assert(!home.includes('Bibliothèque de<br>'));
console.log('PASS: 290 English adaptations and preserved French sources; 584 static pages, locale-specific indexes/payloads, reciprocal hreflang/x-default, correct canonical/document/schema languages, English default, shared favourites, safe return paths, English search and literal customisation.');
