import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {parseHTML} from 'linkedom';
import * as T from '../crm/shared/taxonomy.mjs';
import {classificationFilters} from '../functions/_lib/crm-classification.js';
import {leadInsertPayload,leadUpdatePayload,mapLead,mapAppointment} from '../functions/_lib/crm-api.js';
import {analyzeImportRows,normalizeImportRow,toLeadInsert,toLeadUpdate} from '../functions/_lib/lead-import.js';
import {signSession} from '../functions/_lib/auth.js';
import {onRequest as leadRequest} from '../functions/api/crm/leads.js';
import {onRequest as prepareRequest} from '../functions/api/crm/intelligence/prepare.js';
import {analysisPrompt} from '../functions/_lib/openai-intelligence.js';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const school={id:'123e4567-e89b-42d3-a456-426614174000',full_name:'School',business_sector:'Schools & training',sector_id:'schools_training',business_subcategory:'private_schools',marketing_needs:['technical_seo'],status:'won',priority:'high',source:'original'};
test('14 stable bilingual sectors, 66 valid dependent subcategories and 16 needs',()=>{
 assert.equal(T.SECTORS.length,14); assert.equal(T.NEEDS.length,16);
 assert.equal(new Set(T.SECTORS.map(s=>s.id)).size,14);
 for(const s of T.SECTORS) {assert(s.en&&s.fr); for(const v of [s.id,s.en,s.fr,...s.aliases]) assert.equal(T.sectorId(`  ${v.toUpperCase()}  `),s.id); for(const c of s.subcategories){assert(c.en&&c.fr);assert.equal(T.subcategoryId(s.id,c.fr),c.id);} }
 assert.equal(T.sectorId('esthetic clinic'),'aesthetic_clinics');
 assert.equal(T.sectorId('Industry & construction'),null);
 assert.equal(T.classify({businessSector:'Unknown preserved'}).classificationReview,true);
 assert.throws(()=>T.classify({sectorId:'schools_training',businessSubcategory:'car_rentals'}));
});
test('server create/edit validates classifications without changing status, priority or source',()=>{
 const created=leadInsertPayload({fullName:'School',businessSector:'Schools & training',businessSubcategory:'Private Schools',marketingNeeds:['Technical SEO','Technical SEO'],status:'contacted',priority:'high',source:'original'});
 assert.equal(created.data.sector_id,'schools_training');assert.deepEqual(created.data.marketing_needs,['technical_seo']);
 assert.equal(created.data.business_subcategory,'private_schools');assert.equal(created.data.status,'contacted');
 assert(leadUpdatePayload({sectorId:'schools_training',businessSubcategory:'car_rentals'}).error);
 assert(leadInsertPayload({fullName:'School',marketingNeeds:['unrecognized']}).error);
 assert(leadUpdatePayload({sectorId:'schools_training',businessSector:'Real Estate'}).error);
 assert.deepEqual(leadUpdatePayload({marketingNeeds:['technical_seo']}).data,{marketing_needs:['technical_seo']});
 assert.deepEqual(leadUpdatePayload({status:'won'}).data,{status:'won'});
 assert.equal(mapAppointment({lead_id:school.id,leads:school}).lead.sectorId,'schools_training');
});
test('Supabase canonical sector, subcategory, needs and reset filters',()=>{
 assert.deepEqual(classificationFilters(new URLSearchParams({sector:'Écoles et Formation',subcategory:'private_schools',need:'technical_seo'}),{}),{sector_id:'eq.schools_training',business_subcategory:'eq.private_schools',marketing_needs:'cs.{technical_seo}'});
 assert.deepEqual(classificationFilters(new URLSearchParams({sector:'all',subcategory:'all',need:'all'}),{}),{});
 assert.throws(()=>classificationFilters(new URLSearchParams({need:'x),status.eq.won'}),{}));
});
test('qualification is separate, evidence-gated, human reviewed, with explicit denominator',()=>{
 const scores=Object.fromEntries(T.DIMENSIONS.map(d=>[d.id,4]));
 assert.throws(()=>T.qualification({scores}));
 const q=T.qualification({scores,evidence:[{claim:'Verified test finding',url:'https://example.test/report'}],review:'overridden'});
 assert.equal(q.score,100);assert.equal(q.provenance,'human_review');assert.equal(q.review,'overridden');
 assert.equal(T.qualification({scores:{impact:2}}).score,null);
 assert.throws(()=>T.qualification({scores:{impact:5}}));
 assert.deepEqual(Object.keys(leadUpdatePayload({qualification:q}).data),['qualification']);
});
test('analytics handles actual statuses, appointments, needs and small denominators',()=>{
 const leads=Array.from({length:5},(_,i)=>({...mapLead(school),id:String(i),status:i===0?'won':'contacted'}));
 const rows=T.sectorAnalytics(leads,[{leadId:'0',status:'scheduled'},{leadId:'0',status:'cancelled'}]);
 const s=rows.find(r=>r.sectorId==='schools_training');assert.equal(s.total,5);assert.equal(s.wonRate,.2);assert.equal(s.appointments,1);assert.equal(s.contacted,4);assert.equal(s.needs.technical_seo,5);
 assert.equal(rows.find(r=>r.sectorId==='healthcare').wonRate,null);
});
function browserContext(){
 const {document}=parseHTML('<html lang="en"><body><div id="appModal"></div></body></html>');
 const ctx=vm.createContext({window:{},document,URL,URLSearchParams,Intl,console});
 vm.runInContext(read('crm/assets/crm-taxonomy.js'),ctx);
 vm.runInContext(read('crm/assets/crm-classification-ui.js'),ctx);
 return ctx;
}
test('bilingual dependent form and details render safely; language never alters IDs',()=>{
 const c=browserContext(); const ui=c.window.CrmClassification;
 for(const lang of ['en','fr']) {
  const html=ui.fields(mapLead(school),lang);const {document}=parseHTML(html);
  assert.equal(document.querySelectorAll('[name="marketingNeeds"]').length,16);
  assert.equal(document.querySelectorAll('[name="businessSubcategory"] option').length,6);
  assert(html.includes('value="private_schools" selected'));
  assert(ui.details({...mapLead(school),businessSector:'<script>alert(1)</script>',sectorId:null,classificationReview:true},lang).includes('&lt;script&gt;'));
 }
 const form=new FormData();form.set('businessSector','schools_training');form.set('businessSubcategory','private_schools');form.append('marketingNeeds','technical_seo');
 assert.equal(ui.read(form).sectorId,'schools_training');
 assert.equal(ui.read(form).businessSector,'Schools & Training');
});
test('CSV/XLSX export and re-import preserve classification and duplicate identity',()=>{
 const c=browserContext(); c.window.XLSX={};
 vm.runInContext(read('crm/assets/vendor/xlsx.full.min.js'),c);
 c.window.XLSX=c.XLSX || c.window.XLSX;
 vm.runInContext(read('crm/assets/crm-data-transfer.js'),c);
 const transfer=c.window.CrmDataTransfer;
 const columns=['fullName','phone','businessSector','sectorId','businessSubcategory','marketingNeeds','status','priority','source'];
 const original={...mapLead(school),phone:'212612345678'};
 const workbook=transfer.buildExportWorkbook([original],columns);
 const rows=c.window.XLSX.utils.sheet_to_json(workbook.Sheets.Leads,{header:1});
 const mapping=transfer.detectMapping(rows[0]);
 const parsed={sheets:[{name:'Leads',headers:rows[0],headerRow:0,rows}],selectedSheet:'Leads'};
 const mapped=transfer.mapRows(parsed,'Leads',mapping,{});
 const normalized=normalizeImportRow(mapped[0]);
 assert.deepEqual(normalized.issues,[]);assert.equal(normalized.sectorId,'schools_training');assert.equal(normalized.businessSubcategory,'private_schools');assert.deepEqual(normalized.marketingNeeds,['technical_seo']);
 assert.equal(normalized.source,'original');assert.equal(normalized.status,'won');assert.equal(normalized.priority,'high');
 assert.equal(analyzeImportRows(mapped,[{...school,phone:'212612345678'}])[0].disposition,'duplicate');
 assert.equal(toLeadInsert(normalized).sector_id,'schools_training');assert(!('status' in toLeadUpdate(normalized)));
 const csv=c.window.XLSX.utils.sheet_to_csv(workbook.Sheets.Leads);
 const csvWb=c.window.XLSX.read(csv,{type:'string'});assert.equal(c.window.XLSX.utils.sheet_to_json(csvWb.Sheets[csvWb.SheetNames[0]])[0]['Sector ID'],'schools_training');
 assert(normalizeImportRow({fullName:'Unknown',phone:'0612345678',businessSector:'Mysterious'}).issues.includes('unknown_sector_review_required'));
});
test('AI perspectives are advisory and preserve evidence boundaries',()=>{
 const prompt=analysisPrompt({instructions:''},[{lead_id:school.id,leads:school}]);
 assert(prompt.includes('Student registrations'));assert(prompt.includes('private_schools'));assert(prompt.includes('not verified weaknesses'));assert(prompt.includes('not a probability'));
});
test('authenticated lead and analysis APIs use canonical filters and scopes',async()=>{
 const env={CRM_USERNAME:'test',CRM_SESSION_SECRET:'test-secret',SUPABASE_URL:'https://database.test',SUPABASE_SERVICE_ROLE_KEY:'fake'};
 const cookie=`elboubakry_crm_session=${await signSession('test',env.CRM_SESSION_SECRET)}`;
 const original=globalThis.fetch;const requests=[];
 globalThis.fetch=async(url,options={})=>{requests.push({url:new URL(url),body:options.body?JSON.parse(options.body):null});return new Response(JSON.stringify(String(url).includes('rpc/')?[{id:school.id,batch_code:'TEST',total_leads:1}]:[school]),{headers:{'content-type':'application/json'}});};
 const context=(path,body)=>({env,request:new Request(`https://crm.test/api/crm/${path}`,{method:body?'POST':'GET',headers:{cookie,origin:'https://crm.test','content-type':'application/json'},...(body?{body:JSON.stringify(body)}:{})})});
 try {
  const response=await leadRequest(context('leads?sector=schools_training&subcategory=private_schools&need=technical_seo&search=formation'));assert.equal(response.status,200);
  assert.equal(requests[0].url.searchParams.get('sector_id'),'eq.schools_training');assert(requests[0].url.searchParams.get('or').includes('classification_search'));
  for(const scope of ['all','selected','category']){requests.length=0;assert.equal((await prepareRequest(context('intelligence/prepare',{scope,category:'schools_training',leadIds:[school.id]}))).status,201);if(scope==='category')assert.equal(requests[0].url.searchParams.get('sector_id'),'eq.schools_training');if(scope==='selected')assert(requests[0].url.searchParams.get('id').includes(school.id));}
  assert.equal((await leadRequest({env,request:new Request('https://crm.test/api/crm/leads')})).status,401);
 }finally{globalThis.fetch=original;}
});
test('full CRM DOM flow: 14-sector filter, create form, French switch, appointments and dashboard',async()=>{
 const {window,document}=parseHTML(read('crm/index.html'));
 window.scrollTo=()=>{};
 const values=new Map();
 const ctx=vm.createContext({window,document,console,URL,URLSearchParams,Intl,Date,Map,Set,FormData,setTimeout,clearTimeout,requestAnimationFrame:fn=>fn(),matchMedia:()=>({matches:false}),localStorage:{getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)},location:{hash:'#leads'},history:{replaceState(){}},fetch:async url=>new Response(JSON.stringify(String(url).includes('dashboard')?{metrics:{total:1},attention:[],upcoming:[],recent:[mapLead(school)],sectors:T.sectorAnalytics([mapLead(school)],[])}:String(url).includes('appointments')?{appointments:[]}:{leads:[mapLead(school)]}),{headers:{'content-type':'application/json'}})});
 for(const p of ['crm-taxonomy.js','crm-classification-ui.js','crm.js']) vm.runInContext(read('crm/assets/'+p),ctx);
 await new Promise(resolve=>setTimeout(resolve,30));
 assert.equal(document.querySelectorAll('#sectorFilter option').length,15);
 assert.equal(document.querySelectorAll('#needFilter option').length,17);
 const click=el=>{assert(el);el.dispatchEvent(new window.Event('click',{bubbles:true}));};
 click(document.querySelector('[data-action="add-lead"]'));
 assert.equal(document.querySelectorAll('#leadSector option').length,15);
 assert.equal(document.querySelectorAll('[name="marketingNeeds"]').length,16);
 click(document.querySelector('[data-action="close-modal"]'));
 click(document.querySelector('[data-lang="fr"]'));
 assert.equal(document.querySelector('#sectorFilter option[value="schools_training"]').textContent,'Écoles et Formation');
 click(document.querySelector('[data-view="appointments"]'));
 assert.equal(document.querySelectorAll('#appointmentSector option').length,15);
 click(document.querySelector('[data-view="dashboard"]'));
 assert(document.querySelector('#appContent').textContent.includes('Pipeline par secteur'));
});
