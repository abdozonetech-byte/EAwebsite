// Curated expansion packs. Each entry is authored once per language and
// assembled into the same record shape as the original library.
import {extractVariables} from '../../js/prompt-library-core.js';
import marketing from './marketing.js';
import seo from './seo.js';
import coding from './coding.js';
import automation from './automation.js';
import business from './business.js';
import design from './design.js';
import visual from './visual.js';
import learning from './learning.js';

export const packs=[
  ['Digital marketing',marketing],
  ['SEO & GEO',seo],
  ['AI coding & web development',coding],
  ['AI automation & agents',automation],
  ['Business & sales',business],
  ['UI/UX & design',design],
  ['AI image & video',visual],
  ['Education & productivity',learning]
];

const howTo={
  fr:[
    'Remplacez les variables par des informations réelles et non sensibles.',
    'Ne fournissez que les documents, accès ou données explicitement autorisés pour la tâche.',
    'Vérifiez les faits, les hypothèses et les critères d’acceptation avant d’utiliser le résultat.'
  ],
  en:[
    'Replace the variables with real, non-sensitive information.',
    'Provide only the documents, access or data explicitly authorised for the task.',
    'Check facts, assumptions and acceptance criteria before acting on the result.'
  ]
};
const pitfalls={
  fr:[
    'Laisser le contexte vide ou approximatif en attendant une réponse précise.',
    'Prendre l’exemple illustratif pour un résultat vérifié ou un test de modèle.'
  ],
  en:[
    'Leaving the context empty or vague while expecting a precise answer.',
    'Treating the illustrative example as a verified result or a model test.'
  ]
};
const verification={
  fr:[
    'Itérez en conservant les contraintes utiles et en ne changeant qu’une variable à la fois.',
    'Vérifiez indépendamment les faits, chiffres et sources qui engagent une décision.'
  ],
  en:[
    'Iterate while keeping the useful constraints and changing one variable at a time.',
    'Verify facts, figures and sources that support a decision independently.'
  ]
};

export const specs=packs.flatMap(([,items])=>items);

function assemble(spec,language){
  const content=spec[language],prompt=content.prompt.trim(),example=content.example.trim();
  const tips=content.tips?.[language]||[
    language==='fr'
      ? 'Rassemblez les entrées réelles avant de lancer le prompt : la qualité du contexte détermine celle du résultat.'
      : 'Collect the real inputs before running the prompt: context quality drives output quality.',
    language==='fr'
      ? 'Demandez au modèle de signaler explicitement les hypothèses et les informations manquantes.'
      : 'Ask the model to state its assumptions and missing information explicitly.'
  ];
  return {
    id:spec.slug,
    slug:spec.slug,
    title:content.title,
    description:content.description,
    category:spec.category,
    subcategory:spec.subcategory[language],
    difficulty:spec.difficulty,
    tags:spec.tags[language],
    variables:extractVariables(prompt),
    compatibleModels:spec.compatible,
    prompt,
    exampleResult:example,
    examplePreview:example.replace(/^#+ /gm,'').split('\n').filter(Boolean).slice(0,2).join(' ').slice(0,230),
    exampleStatus:'illustrative',
    useCases:content.useCases?.[language]||[
      language==='fr'
        ? `Produire un livrable vérifiable : ${content.title.toLowerCase()}.`
        : `Produce a reviewable deliverable: ${content.title.toLowerCase()}.`
    ],
    tips,
    accomplishes:content.description,
    howToUse:howTo[language],
    proTips:[...tips,...verification[language]],
    commonMistakes:content.mistakes?.[language]||pitfalls[language],
    sourceType:spec.provenance.status,
    provenance:{
      origin:spec.provenance.origin,
      sourceUrl:spec.provenance.sourceUrl,
      license:spec.provenance.license,
      revisionScope:spec.provenance.revisionScope,
      modelTested:false
    },
    relatedPromptIds:[],
    language,
    updatedAt:'2026-11-18'
  };
}

export const expansionFr=specs.map(spec=>assemble(spec,'fr'));
export const expansionEn=specs.map(spec=>assemble(spec,'en'));

export function expansionReport(){
  const counts={};
  for(const spec of specs)counts[spec.category]=(counts[spec.category]||0)+1;
  return {total:specs.length,byCategory:counts,status:specs.reduce((acc,spec)=>{acc[spec.provenance.status]=(acc[spec.provenance.status]||0)+1;return acc;},{})};
}
