// Read-only live crawl of every sitemap URL. Writes JSON evidence; does not deploy or mutate remote state.
// Preview usage: node scripts/audit-live-sitemap.mjs --base=https://<deployment>.pages.dev --rewrite-to-base=true --allow-x-robots-noindex=true
// --rewrite-to-base fetches each sitemap path from --base while still checking canonical against the sitemap loc.
// --allow-x-robots-noindex records Cloudflare Pages preview noindex headers without failing the crawl.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url));
const args=Object.fromEntries(process.argv.slice(2).filter(arg=>arg.startsWith('--')).map(arg=>{const [key,...value]=arg.slice(2).split('=');return [key,value.join('=')||'true'];}));
const base=(args.base||'https://elboubakry.com').replace(/\/+$/,'');
const outFile=path.resolve(process.cwd(),args.out||path.join(root,'SEO-AUDIT',`live-crawl-${new Date().toISOString().slice(0,10)}.json`));
const concurrency=Math.max(1,Math.min(12,Number(args.concurrency)||6));
const retries=Number.isFinite(Number(args.retries))?Number(args.retries):2;
const timeoutMs=Number(args.timeout)||20000;
const rewriteToBase=args['rewrite-to-base']==='true';
const allowXRobotsNoindex=args['allow-x-robots-noindex']==='true';
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));

const decodeEntities=value=>String(value||'')
  .replace(/&#x([0-9a-f]+);/gi,(_,hex)=>String.fromCodePoint(parseInt(hex,16)))
  .replace(/&#(\d+);/g,(_,num)=>String.fromCodePoint(Number(num)))
  .replace(/&(amp|lt|gt|quot|apos);/g,(_,name)=>({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"}[name]));

async function request(url,{method='GET'}={}){
  let lastError='';
  for(let attempt=0;attempt<=retries;attempt++){
    const started=Date.now();
    try{
      const response=await fetch(url,{method,redirect:'follow',headers:{'user-agent':'ElboubakrySEOLiveAudit/1.0 (+https://elboubakry.com/)','cache-control':'no-cache'},signal:AbortSignal.timeout(timeoutMs)});
      const text=await response.text();
      const result={ok:true,status:response.status,finalUrl:response.url,headers:Object.fromEntries(response.headers.entries()),text,ms:Date.now()-started,attempts:attempt+1};
      if((response.status===429||response.status>=500)&&attempt<retries){await sleep(600*(attempt+1));continue;}
      return result;
    }catch(error){
      lastError=String(error?.message||error);
      if(attempt<retries)await sleep(600*(attempt+1));
    }
  }
  return {ok:false,status:0,finalUrl:url,headers:{},text:'',ms:0,attempts:retries+1,error:lastError};
}

const attr=(tag,name)=>tag.match(new RegExp(`\\b${name}="([^"]*)"`,'i'))?.[1]??null;

function inspectHtml(url,response,fetchUrl){
  const html=response.text;
  const tags=[...html.matchAll(/<meta\b[^>]*>/gi)].map(match=>match[0]);
  const title=decodeEntities(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]||'').trim();
  const descriptionTag=tags.find(tag=>/\bname="description"/i.test(tag));
  const description=descriptionTag?decodeEntities(attr(descriptionTag,'content')||''):null;
  const robotsTag=tags.find(tag=>/\bname="robots"/i.test(tag));
  const robots=robotsTag?decodeEntities(attr(robotsTag,'content')||''):null;
  const linkTags=[...html.matchAll(/<link\b[^>]*>/gi)].map(match=>match[0]);
  const canonicalTags=linkTags.filter(tag=>/\brel="canonical"/i.test(tag));
  const canonical=canonicalTags.length===1?decodeEntities(attr(canonicalTags[0],'href')||''):null;
  const hreflang=linkTags.filter(tag=>/\bhreflang=/i.test(tag)).map(tag=>({lang:attr(tag,'hreflang'),href:decodeEntities(attr(tag,'href')||'')}));
  const h1Count=(html.match(/<h1\b/gi)||[]).length;
  const jsonLd=[...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map(match=>match[1]);
  let jsonLdValid=true;
  for(const raw of jsonLd){try{JSON.parse(raw);}catch{jsonLdValid=false;}}
  const htmlLang=html.match(/<html\b[^>]*\blang="([^"]+)"/i)?.[1]||null;
  const contentType=response.headers['content-type']||'';
  const xRobotsTag=response.headers['x-robots-tag']||'';
  const issues=[];
  if(response.status!==200)issues.push(`HTTP ${response.status}${response.error?` (${response.error})`:''}`);
  if(response.finalUrl!==fetchUrl)issues.push(`final URL ${response.finalUrl} (expected ${fetchUrl})`);
  if(!/text\/html/i.test(contentType))issues.push(`content-type ${contentType||'missing'}`);
  if(!title)issues.push('missing title');
  if(!description)issues.push('missing meta description');
  if(robots===null)issues.push('missing robots meta');
  else{
    if(/\bnoindex\b/i.test(robots))issues.push('robots meta contains noindex');
    if(/\bnofollow\b/i.test(robots))issues.push('robots meta contains nofollow');
  }
  if(canonical!==url)issues.push(`canonical ${canonical||'missing'}`);
  if(h1Count!==1)issues.push(`h1 count ${h1Count}`);
  if(!jsonLd.length)issues.push('missing JSON-LD');
  else if(!jsonLdValid)issues.push('invalid JSON-LD');
  if(/\bnoindex\b/i.test(xRobotsTag)&&!allowXRobotsNoindex)issues.push('X-Robots-Tag noindex');
  return {url,fetchUrl,status:response.status,finalUrl:response.finalUrl,timeMs:response.ms,attempts:response.attempts,bytes:Buffer.byteLength(html),contentType,htmlLang,title,description,robots,canonical,h1Count,jsonLdCount:jsonLd.length,jsonLdValid,hreflangCount:hreflang.length,hreflang,xRobotsTag:xRobotsTag||null,issues};
}

const generatedAt=new Date().toISOString();
const sitemapUrl=`${base}/sitemap.xml`;
const sitemapResponse=await request(sitemapUrl);
if(!sitemapResponse.ok||sitemapResponse.status!==200){
  console.error(`Failed to fetch sitemap ${sitemapUrl}: HTTP ${sitemapResponse.status} ${sitemapResponse.error||''}`);
  process.exit(1);
}
const sitemapXml=sitemapResponse.text;
const urls=[...new Set([...sitemapXml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].map(match=>decodeEntities(match[1]).trim()))];
if(!urls.length){
  console.error('No sitemap URLs found');
  process.exit(1);
}

const [robotsResponse,llmsResponse]=await Promise.all([request(`${base}/robots.txt`),request(`${base}/llms.txt`)]);
const robotsText=robotsResponse.ok?robotsResponse.text:'';
const agents=['GPTBot','ClaudeBot','Google-Extended','Applebot-Extended','CCBot','Bytespider','meta-externalagent','OAI-SearchBot','ChatGPT-User','Claude-SearchBot','Claude-User','PerplexityBot','Perplexity-User'];
const robots={
  url:`${base}/robots.txt`,
  status:robotsResponse.status,
  bytes:Buffer.byteLength(robotsText),
  finalUrl:robotsResponse.finalUrl,
  hasSitemap:robotsText.includes(`Sitemap: ${base}/sitemap.xml`),
  hasContentSignal:/Content-Signal\s*:/i.test(robotsText),
  agents:Object.fromEntries(agents.map(agent=>[agent,new RegExp(`User-agent:\\s*${agent}\\b`,'i').test(robotsText)])),
  managedHint:robotsResponse.headers['server']||null
};
const llms={
  url:`${base}/llms.txt`,
  status:llmsResponse.status,
  bytes:Buffer.byteLength(llmsResponse.text),
  finalUrl:llmsResponse.finalUrl,
  contentType:llmsResponse.headers['content-type']||''
};

const results=new Array(urls.length);
let cursor=0;
async function worker(){
  while(cursor<urls.length){
    const index=cursor++;
    const url=urls[index];
    const parsed=new URL(url);
    const fetchUrl=rewriteToBase?`${base}${parsed.pathname}${parsed.search}`:url;
    const response=await request(fetchUrl);
    if(!response.ok){
      results[index]={url,fetchUrl,status:response.status,finalUrl:fetchUrl,timeMs:0,attempts:response.attempts,error:response.error,issues:[`HTTP ${response.status} (${response.error})`]};
      continue;
    }
    const inspected=inspectHtml(url,response,fetchUrl);
    results[index]={...inspected,issues:inspected.issues};
  }
}
await Promise.all(Array.from({length:Math.min(concurrency,urls.length)},()=>worker()));
results.sort((a,b)=>a.url.localeCompare(b.url));
const failures=results.filter(result=>result.issues.length>0);

const report={
  generatedAt,
  base,
  sitemapUrl,
  sitemapStatus:sitemapResponse.status,
  sitemapBytes:Buffer.byteLength(sitemapXml),
  rewriteToBase,
  allowXRobotsNoindex,
  summary:{
    sitemapUrls:urls.length,
    fetched:results.length,
    passed:results.length-failures.length,
    failed:failures.length,
    withJsonLd:results.filter(result=>result.jsonLdCount>0).length,
    withHreflang:results.filter(result=>result.hreflangCount>0).length,
    xRobotsNoindex:results.filter(result=>/\bnoindex\b/i.test(result.xRobotsTag||'')).length,
    languages:Object.fromEntries([...new Set(results.map(result=>result.htmlLang))].map(lang=>[lang||'unknown',results.filter(result=>result.htmlLang===lang).length])),
    averageMs:Math.round(results.reduce((sum,result)=>sum+(result.timeMs||0),0)/results.length),
    slowest:results.slice().sort((a,b)=>(b.timeMs||0)-(a.timeMs||0)).slice(0,5).map(result=>({url:result.url,timeMs:result.timeMs,bytes:result.bytes}))
  },
  robots,
  llms,
  failures:failures.map(result=>({url:result.url,status:result.status,issues:result.issues})),
  results
};
fs.mkdirSync(path.dirname(outFile),{recursive:true});
fs.writeFileSync(outFile,JSON.stringify(report,null,2)+'\n');
console.log(`Live crawl ${base}: ${report.summary.passed}/${report.summary.sitemapUrls} sitemap URLs passed, ${report.summary.failed} failed. robots.txt HTTP ${robots.status}, llms.txt HTTP ${llms.status}. Evidence: ${path.relative(process.cwd(),outFile)}`);
if(failures.length){for(const failure of failures.slice(0,20))console.log(`FAIL ${failure.url}: ${failure.issues.join('; ')}`);process.exitCode=1;}
