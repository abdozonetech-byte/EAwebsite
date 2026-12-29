import test from 'node:test';
import assert from 'node:assert/strict';
import {parseHTML} from 'linkedom';
import fs from 'node:fs';
import {prompts as fr} from '../assets/data/prompts.js';
import {prompts as en} from '../assets/data/prompts-en.js';
import {customize, extractVariables} from '../assets/js/prompt-library-core.js';

for (const [locale, catalog] of [['en',en],['fr',fr]]) {
  test(locale+' worked examples match the visible editor and preserve drafts',()=>{
    const worked=catalog.filter(p=>p.workedExample);
    assert.equal(worked.length,4);
    for (const p of worked) {
      const file='prompts/'+(locale==='fr'?'fr/':'')+p.slug+'/index.html';
      const {document}=parseHTML(fs.readFileSync(file,'utf8'));
      const inputs=JSON.parse(document.querySelector('#pl-load-example').dataset.inputs);
      assert.deepEqual(inputs,p.workedExample.inputs);
      assert.deepEqual(extractVariables(customize(p.prompt,inputs)),[]);
      assert.equal(JSON.parse(document.querySelector('#pl-example-data').textContent),p.exampleResult);
      assert.ok(document.querySelector('.pl-sample').textContent.includes(p.workedExample.check));
      const draft='first line\nsecond line <tag> $&';
      assert.ok(customize(p.prompt,{...inputs,[p.variables[0]]:draft}).includes(draft));
    }
  });
}
