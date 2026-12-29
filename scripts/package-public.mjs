import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
const output='dist';fs.rmSync(output,{recursive:true,force:true});fs.mkdirSync(output);
const publicDirectories=['assets','insights','en','formations','ai','projets','services','prompts','crm','reserver-diagnostic','merci'];
const publicFiles=fs.readdirSync('.').filter(file=>/\.(html|png|ico|svg|webmanifest)$/.test(file)||['_headers','_redirects','_routes.json','robots.txt','sitemap.xml','humans.txt','llms.txt'].includes(file));
for(const name of [...publicDirectories,...publicFiles])fs.cpSync(name,path.join(output,name),{recursive:true});
// Refresh immutable public entry points in the artifact without churning every generated source page.
const revisions=new Map(['js/analytics.js','js/prompt-library.js','css/prompt-library.css','css/professional.css','lead-page/reserver-diagnostic.js'].map(name=>{
  const digest=createHash('sha256').update(fs.readFileSync(path.join(output,'assets',name))).digest('hex').slice(0,12);
  return ['/assets/'+name,digest];
}));
for(const name of fs.readdirSync(output,{recursive:true})){
  if(!name.endsWith('.html') || name.startsWith('crm/'))continue;
  const file=path.join(output,name),html=fs.readFileSync(file,'utf8');
  const revised=html.replace(/(["'])(\/assets\/[\w./-]+)(?:\?v=[\w.-]+)?\1/g,(original,quote,url)=>
    revisions.has(url)?quote+url+'?v='+revisions.get(url)+quote:original);
  if(revised!==html)fs.writeFileSync(file,revised);
}
console.log('Packaged static public files in dist/. Drafts, content source, tests, dependencies and private material excluded. Existing Pages Functions remain in functions/.');
