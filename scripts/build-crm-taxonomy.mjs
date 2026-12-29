import {diagnosticSectors} from './diagnostic-sectors.mjs';
import fs from 'node:fs';
import {build} from 'esbuild';
import {SECTORS,NEEDS,normalize} from '../crm/shared/taxonomy.mjs';
await build({entryPoints:['crm/shared/taxonomy.mjs'],outfile:'crm/assets/crm-taxonomy.js',bundle:true,format:'iife',globalName:'CrmTaxonomy',target:'es2020'});
const q=v=>`'${String(v).replaceAll("'","''")}'`;
const sectors=SECTORS.map(s=>`(${q(s.id)},${q(s.en)},${q(s.fr)})`).join(',\n');
const subs=SECTORS.flatMap(s=>s.subcategories.map(c=>`(${q(s.id)},${q(c.id)},${q(c.en)},${q(c.fr)})`)).join(',\n');
const aliases=[...new Map(SECTORS.flatMap(s=>[s.id,s.en,s.fr,...s.aliases].map(a=>[normalize(a),s.id]))).entries()].map(([a,id])=>`(${q(a)},${q(id)})`).join(',\n');
const seed=`-- GENERATED from crm/shared/taxonomy.mjs. Do not edit seeds manually.\ninsert into public.crm_sectors(id,label_en,label_fr) values\n${sectors}\non conflict(id) do update set label_en=excluded.label_en,label_fr=excluded.label_fr;\ninsert into public.crm_subcategories(sector_id,id,label_en,label_fr) values\n${subs}\non conflict(sector_id,id) do update set label_en=excluded.label_en,label_fr=excluded.label_fr;\ninsert into public.crm_sector_aliases(alias,sector_id) values\n${aliases}\non conflict(alias) do update set sector_id=excluded.sector_id;\ninsert into public.crm_marketing_needs(id,label_en,label_fr) values\n${NEEDS.map(n=>`(${q(n.id)},${q(n.en)},${q(n.fr)})`).join(',\n')}\non conflict(id) do update set label_en=excluded.label_en,label_fr=excluded.label_fr;\n`;
const template=fs.readFileSync('scripts/crm-sector-migration.sql','utf8');
fs.writeFileSync('supabase/migrations/009_crm_sector_architecture.sql',template.replace('-- TAXONOMY_SEEDS',seed));
console.log('Built CRM taxonomy browser bundle and additive migration.');

for (const [file,locale] of [['reserver-diagnostic/index.html','fr'],['en/diagnostic/index.html','en']]) fs.writeFileSync(file,diagnosticSectors(fs.readFileSync(file,'utf8'),locale));
