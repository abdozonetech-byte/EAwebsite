import fs from 'node:fs';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {SECTORS,sectorId} from '../crm/shared/taxonomy.mjs';
// Optional test-only runtime; never shipped or added to application dependencies.
process.on('uncaughtException',error=>{console.error(error.message, error.detail || '', error.where || '');process.exit(1);});
const root=process.env.PGLITE_ROOT;
if(!root) throw Error('Set PGLITE_ROOT to an installed @electric-sql/pglite package directory.');
const {PGlite}=await import(pathToFileURL(`${root}/dist/index.js`));
const {pgcrypto}=await import(pathToFileURL(`${root}/dist/contrib/pgcrypto.js`));
const db=new PGlite({extensions:{pgcrypto}});
await db.exec('create role anon; create role authenticated; create role service_role bypassrls;');
await db.exec('create schema storage; create table storage.buckets(id text primary key,name text,public boolean,file_size_limit bigint,allowed_mime_types text[]);');
const files=fs.readdirSync('supabase/migrations').filter(x=>x.endsWith('.sql')).sort();
for(const f of files.filter(f=>!f.startsWith('009'))) await db.exec(fs.readFileSync(`supabase/migrations/${f}`,'utf8'));
const variants=SECTORS.flatMap(s=>[s.id,s.en,s.fr,...s.aliases]).concat(['  ESTHETIC clinic  ','Unexpected Legacy Value','Application / Startup','Industry & construction','']);
const ids=[];
for(const value of variants) {
 const {rows}=await db.query("insert into leads(full_name,business_sector,status,priority,source,updated_at) values('Fixture',$1,'contacted','high','original','2020-01-01') returning id",[value]);ids.push(rows[0].id);
}
await db.query("insert into appointments(lead_id,title,starts_at) values($1,'Original meeting',now())",[ids[0]]);
const before=(await db.query('select id,business_sector,status,priority,source,updated_at from leads order by id')).rows;
const sql=fs.readFileSync('supabase/migrations/009_crm_sector_architecture.sql','utf8');
await db.exec(sql);
for(let i=0;i<ids.length;i++) {
 const row=(await db.query('select * from leads where id=$1',[ids[i]])).rows[0];
 assert.equal(row.sector_id,sectorId(variants[i]),variants[i]);
 assert.equal(row.business_sector,variants[i]);
 assert.equal(row.classification_review,Boolean(variants[i]&&!sectorId(variants[i])));
}
assert.deepEqual((await db.query('select id,business_sector,status,priority,source,updated_at from leads order by id')).rows,before);
await db.exec(sql);
assert.deepEqual((await db.query('select id,business_sector,status,priority,source,updated_at from leads order by id')).rows,before);
assert.equal((await db.query('select count(*)::int n from appointments where lead_id=$1',[ids[0]])).rows[0].n,1);
await assert.rejects(db.query('update leads set business_subcategory=$1 where id=$2',['car_rentals',ids[0]]));
await assert.rejects(db.query('update leads set marketing_needs=$1 where id=$2',[['invented_need'],ids[0]]));
await db.query('update leads set business_sector=$1 where id=$2',['Schools & training',ids[0]]);
assert.equal((await db.query('select sector_id from leads where id=$1',[ids[0]])).rows[0].sector_id,'schools_training');
await db.query('update leads set business_subcategory=$1,marketing_needs=$2 where id=$3',['private_schools',['technical_seo'],ids[0]]);
const row=(await db.query('select * from lead_intelligence_overview where id=$1',[ids[0]])).rows[0];
assert.equal(row.business_subcategory,'private_schools');assert(row.classification_search.includes('Écoles privées'));
assert.equal((await db.query("select relrowsecurity from pg_class where oid='public.leads'::regclass")).rows[0].relrowsecurity,true);
await db.exec('set role anon'); await assert.rejects(db.query('select * from lead_intelligence_overview')); await db.exec('reset role');
await db.exec('set role authenticated'); await assert.rejects(db.query('select * from crm_sectors')); await db.exec('reset role');
await db.close();
console.log(`Database PASS: migrations 001–009, ${variants.length} legacy variants, original text/timestamps/status/source, repeatability, FK validation, legacy writes, overview, appointments and restricted roles.`);
