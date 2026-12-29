import {applyWorkedExamples} from './prompt-worked-examples.js';
import {prompts as frenchPrompts} from './prompts.js';
import design from './prompt-english/design.js';
import coding from './prompt-english/vibe-coding.js';
import video from './prompt-english/video.js';
import business from './prompt-english/business.js';
import image from './prompt-english/image.js';
import marketing from './prompt-english/marketing.js';
import web from './prompt-english/web.js';
import automation from './prompt-english/automation.js';
import learning from './prompt-english/learning.js';
import data from './prompt-english/data.js';
import education from './prompt-english/education.js';
import productivity from './prompt-english/productivity.js';
import career from './prompt-english/career.js';
import research from './prompt-english/research.js';
import {registryFor} from './prompt-locales.js';
import {expansionEn} from './prompt-expansion/index.js';
import {communityPrompts} from './prompt-community.js';
import {phase5En} from './prompt-phase5.js';
import {extendCompatibility} from './prompt-compatibility.js';
const rows=[...design,...coding,...video,...business,...image,...marketing,...web,...automation,...learning,...data,...education,...productivity,...career,...research];
const entries=new Map(rows.map(row=>[row[0],row]));
if(entries.size!==rows.length)throw Error('English edition requires distinct entries.');
const expansionIds=new Set(expansionEn.map(p=>p.id));
for(const id of expansionIds)if(!frenchPrompts.some(p=>p.id===id))throw Error('Expansion prompt missing from French edition: '+id);
const customPrompts=[...communityPrompts('en'),...phase5En];
const customIds=new Set(customPrompts.map(p=>p.id));
for(const id of customIds)if(!frenchPrompts.some(p=>p.id===id))throw Error('Custom prompt missing from French edition: '+id);
const basePrompts=frenchPrompts.filter(p=>entries.has(p.id));
if(rows.length!==basePrompts.length)throw Error('English edition has rows without a French prompt.');
const uncovered=frenchPrompts.filter(p=>!entries.has(p.id)&&!expansionIds.has(p.id)&&!customIds.has(p.id));
if(uncovered.length)throw Error('Missing English entry: '+uncovered[0].id);
const roles={design:'senior product designer', 'vibe-coding':'senior software engineer',video:'video director',business:'business strategy adviser',image:'art director',marketing:'marketing strategist',web:'web developer',automation:'automation architect',learning:'learning coach',data:'data analyst',education:'instructional designer',productivity:'planning facilitator',career:'career writing adviser',research:'critical research analyst'};
const safeguards={video:'For relevant shots, specify duration, aspect ratio, composition, camera, lighting, sound and dialogue. Verify tool capabilities before assuming support.',image:'Specify composition, lighting, framing, style, desired resolution and aspect ratio. Preserve authorised references and identify details requiring human review.',web:'Preserve the existing architecture, minimise dependencies and define scope, acceptance criteria and relevant tests. Keep secrets server-side. No production changes or deployment without approval.','vibe-coding':'Preserve existing work and data. Define acceptance criteria and relevant checks. Separate plans, simulations and executed actions. No deployment without approval.',automation:'Keep secrets server-side, minimise data and require human approval for consequential or external actions. Include idempotency and controlled recovery.',data:'Use authorised, anonymised or fictional data. Never fabricate statistical significance, causal findings or executed analysis.',business:'Distinguish verified facts, assumptions and scenarios. Example values are not verified market data.',research:'Never invent sources, citations or completed research. Inaccessible references remain unverified.'};
const {categories}=registryFor('en');
const topicRules=[['Accessibility',/accessib|keyboard|contrast/i],['SEO',/\bseo\b|search engine|canonical/i],['GEO',/AI-assisted discovery|AI answers|AI citations/i],['Security',/secur|authentication|authorisation|signature/i],['Privacy',/privacy|personal data|confidential/i],['CRM',/\bcrm\b|lead qualification/i],['Research',/research|evidence|sources|citation/i],['Testing',/\btest|verification|regression/i],['Branding',/brand|identity|logo/i],['Video',/video|storyboard|camera|shot list/i],['Images',/photograph|image|portrait|mockup/i],['Analytics',/analytics|metric|measurement|statistics/i],['Planning',/\bplan|roadmap|milestone/i],['Communication',/email|message|conversation|interview/i],['Learning',/learn|lesson|classroom|rubric/i],['Data',/dataset|\bcsv\b|\bsql\b|cohort/i],['Workflows',/workflow|webhook|automation/i],['Content',/content|copywriting|landing page/i],['Career',/\bcv\b|career|salary|portfolio/i]];
export const prompts=[...basePrompts.map(p=>{
 const row=entries.get(p.id);if(!row)throw Error('Missing English entry: '+p.id);
 const [,title,inputs,task,exampleResult]=row,variables=inputs.split('|').map(value=>value.replaceAll('-',' '));
 const prompt=`Act as ${/^[aeiou]/i.test(roles[p.category])?'an':'a'} ${roles[p.category]}.\n\nTask: ${title}.\n\nInput context:\n${variables.map(v=>`- ${v}: [${v}]`).join('\n')}\n\n${task}\n\n${safeguards[p.category]||'Make the output practical, reviewable and appropriate to the supplied context.'}\n\nUse English for explanations unless the task or user explicitly requires another language. Use clear sections and a format suited to the deliverable. If essential information is missing, ask a focused question before concluding. Label assumptions and unknowns. Do not invent facts, sources, results or completed checks. End with verification criteria and remaining limitations.`;
 const tip=`Provide concrete, authorised context for ${variables[0].toLowerCase()} before using this prompt.`;
 return {...p,title,description:task.split(/(?<=\.)\s/)[0],accomplishes:task,subcategory:title,tags:[...new Set([categories.find(c=>c.id===p.category).label,...topicRules.filter(([,pattern])=>pattern.test(title+' '+task)).map(([label])=>label)])].slice(0,5),prompt,variables,exampleResult,examplePreview:exampleResult.replace(/^#+ /gm,'').split('\n').filter(Boolean).slice(0,2).join(' ').slice(0,230),useCases:[`Prepare a reviewable deliverable: ${title.toLowerCase()}.`,'Compare assumptions, evidence and practical next steps before taking action.'],howToUse:['Replace the placeholders with specific, non-sensitive context.','Use an authorised tool with the capabilities required by the task.','Review facts, assumptions and acceptance criteria before using or acting on the response.'],tips:[tip],proTips:[tip,'Keep useful constraints when iterating and verify important claims independently.'],commonMistakes:['Leaving essential context ambiguous while expecting a precise result.','Treating the illustrative example as a verified result or evidence of model testing.'],language:'en',sourceType:'revised',provenance:{origin:'Editorial English adaptation of the original French library',sourceLanguage:'fr',sourceId:p.id,modelTested:false},updatedAt:'2026-10-28'};
}),...expansionEn,...customPrompts];
const refreshedMetadata={
 "preparer-entretien-star": [
  "Prepare for a job interview with STAR answers",
  "Prepare for a job interview by structuring credible STAR answers from real examples without inventing experience."
 ],
 "entretien-emploi-simulation": [
  "Simulate a job interview with AI",
  "Practise a job interview with progressive questions and feedback grounded in your actual answers."
 ],
 "plan-pitch-investisseur": [
  "Structure an investor pitch",
  "Prepare an investor pitch: present a project thesis with its evidence and uncertainties."
 ],
 "plan-google-ads-services": [
  "Google Ads prompt: prepare a search campaign",
  "Prepare a Google Ads search campaign: connect search intent, ad copy and the destination page."
 ],
 "audit-seo-technique-web": [
  "Technical SEO audit prompt",
  "Audit technical and on-page SEO: indexability, canonicals, metadata, internal links and structured data."
 ],
 "reecriture-email-professionnel": [
  "Rewrite a professional email with AI",
  "Rewrite a professional email: clarify the message while preserving factual meaning and real commitments."
 ],
 "cadre-revue-litterature": [
  "Plan a literature review with AI",
  "Plan a literature review: define a reproducible literature search before synthesis."
 ],
 "conversation-anglais-pratique": [
  "Practise spoken English conversation",
  "Practise an English conversation with targeted corrections and an adapted level."
 ]
};
const refreshedContent={"plan-execution-projet":"2026-12-25","traitement-factures-controle":"2026-12-25","preparer-entretien-star":"2026-12-27","entretien-emploi-simulation":"2026-12-27","plan-pitch-investisseur":"2026-12-27","plan-google-ads-services":"2026-12-27","audit-seo-technique-web":"2026-12-27","reecriture-email-professionnel":"2026-12-27","cadre-revue-litterature":"2026-12-27","conversation-anglais-pratique":"2026-12-27"};
for(const p of prompts){
 if(refreshedContent[p.id])p.updatedAt=refreshedContent[p.id];
 if(refreshedMetadata[p.id]){const [title,description]=refreshedMetadata[p.id];p.title=title;p.description=description;}
 p.compatibleModels=extendCompatibility(p);
 const ranked=prompts.filter(q=>q.id!==p.id).map(q=>({q,score:(q.category===p.category?10:0)+q.tags.filter(t=>p.tags.includes(t)).length})).sort((a,b)=>b.score-a.score);
 p.relatedPromptIds=ranked.slice(0,3).map(item=>item.q.id);
}

applyWorkedExamples(prompts, 'en');
