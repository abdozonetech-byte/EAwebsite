import fs from 'node:fs';import {spawnSync} from 'node:child_process';
const pkg=JSON.parse(fs.readFileSync('package.json','utf8')),results=[];
for(const name of Object.keys(pkg.scripts).filter(n=>n.startsWith('test:')||['lint','typecheck'].includes(n))){const r=spawnSync('npm',['run',name],{encoding:'utf8'});const output=[r.stdout,r.stderr,r.error?.message].filter(Boolean).join('\n');const exitCode=r.error?1:r.status;results.push({name,exitCode,output});console.log(`${exitCode===0?'PASS':'FAIL'} ${name}`);if(exitCode)console.log(output.slice(-3000));}
fs.mkdirSync('docs/growth',{recursive:true});fs.writeFileSync('docs/growth/test-results.json',JSON.stringify(results,null,2)+'\n');if(results.some(r=>r.exitCode))process.exitCode=1;
