import {applyWorkedExamples} from './prompt-worked-examples.js';
import {communityPrompts} from './prompt-community.js';
import {phase5Fr} from './prompt-phase5.js';
import {extendCompatibility} from './prompt-compatibility.js';
// Authoring entry point. The browser uses the generated compact index instead.
import {legacyPrompts} from './prompt-categories/legacy.js';
import {categories,models,levels} from './prompt-registry.js';
import c0 from './prompt-categories/design.js';
import c1 from './prompt-categories/vibe-coding.js';
import c2 from './prompt-categories/video.js';
import c3 from './prompt-categories/business.js';
import c4 from './prompt-categories/image.js';
import c5 from './prompt-categories/marketing.js';
import c6 from './prompt-categories/web.js';
import c7 from './prompt-categories/automation.js';
import c8 from './prompt-categories/learning.js';
import c9 from './prompt-categories/data.js';
import c10 from './prompt-categories/education.js';
import c11 from './prompt-categories/productivity.js';
import c12 from './prompt-categories/career.js';
import c13 from './prompt-categories/research.js';
import {expansionFr} from './prompt-expansion/index.js';
export {categories,models,levels};
const labels=['Audit UX','Développement par critères','Storyboard vertical','Validation business','Photo produit','Calendrier éditorial','Frontend accessible','Collecte de leads','Parcours de formation','Qualité des données','Plan de leçon','Planification des priorités','Réponses STAR','Matrice de preuves','SEO local','CI et non-régression'];
const mistakes=['Confondre description et observation de l’interface.','Coder avant de vérifier les contrats existants.','Supposer que tous les outils vidéo produisent les mêmes fonctions.','Prendre une intention déclarée pour une vente validée.','Inventer le logo ou les caractéristiques d’un produit.','Promettre des résultats sans preuves.','Confondre un extrait HTML et une fonction serveur opérationnelle.','Activer des communications sans consentement ni revue.','Annoncer une expertise après quelques exercices.','Remplacer toutes les valeurs manquantes par zéro.','Préparer une activité sans critère d’apprentissage.','Planifier plus de travail que la capacité disponible.','Inventer un chiffre pour rendre une expérience plus convaincante.','Inventer des références ou confondre opinion et preuve.','Créer de faux volumes ou classements de recherche.','Déclarer un test réussi sans l’avoir exécuté.'];
const preserved=legacyPrompts.map((p,i)=>({...p,originalPrompt:p.prompt,subcategory:labels[i],accomplishes:p.description,howToUse:['Complétez les variables avec des informations précises et non sensibles.','Copiez le prompt dans un outil adapté, puis fournissez seulement les ressources autorisées.','Vérifiez chaque fait, test ou hypothèse avant d’utiliser le résultat.'],proTips:[...p.tips],commonMistakes:[mistakes[i],'Prendre l’exemple illustratif pour un résultat testé.'],sourceType:'revised',provenance:{origin:'Existing repository starter collection, 4e4bc2c',revisionScope:'Educational metadata added; original prompt body preserved',modelTested:false},relatedPromptIds:[]}));
export const prompts=[...preserved,...c0,...c1,...c2,...c3,...c4,...c5,...c6,...c7,...c8,...c9,...c10,...c11,...c12,...c13,...expansionFr,...communityPrompts('fr'),...phase5Fr];
const refreshedMetadata={
 "preparer-entretien-star": [
  "Préparer un entretien d’embauche avec la méthode STAR",
  "Préparer un entretien d’embauche : structurer des réponses STAR crédibles sans inventer d’expérience."
 ],
 "entretien-emploi-simulation": [
  "Simuler un entretien d’embauche",
  "S’entraîner à un entretien d’embauche avec des questions progressives et un retour fondé sur vos réponses."
 ],
 "plan-pitch-investisseur": [
  "Structurer un pitch investisseur",
  "Préparer un pitch investisseur : présenter une thèse de projet avec ses preuves et ses incertitudes."
 ],
 "plan-google-ads-services": [
  "Prompt Google Ads : préparer une campagne",
  "Préparer une campagne Google Ads : relier intention de recherche, annonces et page de destination."
 ],
 "audit-seo-technique-web": [
  "Prompt SEO technique : auditer un site web",
  "Auditer le SEO technique et on-page : indexabilité, canonicals, métadonnées, liens internes et données structurées."
 ],
 "reecriture-email-professionnel": [
  "Réécrire un email professionnel avec l’IA",
  "Réécrire un email professionnel : clarifier le message en conservant le sens et les engagements réels."
 ],
 "cadre-revue-litterature": [
  "Préparer une revue de littérature avec l’IA",
  "Préparer une revue de littérature : définir une recherche documentaire reproductible avant la synthèse."
 ],
 "conversation-anglais-pratique": [
  "Pratiquer l’anglais oral en conversation",
  "S’entraîner à une conversation en anglais avec des corrections ciblées et un niveau adapté."
 ]
};
const refreshedContent={"plan-execution-projet":"2026-12-25","traitement-factures-controle":"2026-12-25","preparer-entretien-star":"2026-12-27","entretien-emploi-simulation":"2026-12-27","plan-pitch-investisseur":"2026-12-27","plan-google-ads-services":"2026-12-27","audit-seo-technique-web":"2026-12-27","reecriture-email-professionnel":"2026-12-27","cadre-revue-litterature":"2026-12-27","conversation-anglais-pratique":"2026-12-27"};
const practicalFollowUps={
 'audit-interface-mobile':'critique-hierarchie-visuelle',
 'hierarchie-cta-conversion':'critique-hierarchie-visuelle',
 'architecture-donnees-supabase':'dashboard-crm-developpement',
 'specification-dashboard-saas':'dashboard-crm-developpement',
 'chargement-images-web':'hero-image-site-premium',
 'formule-tableur-plan':'organisation-budget-personnel',
 'planifier-semaine-realiste':'organisation-budget-personnel'
};
const updatedExamples=new Set(Object.values(practicalFollowUps));
for(const p of prompts){
 if(updatedExamples.has(p.id))p.updatedAt='2026-12-28';
 if(refreshedContent[p.id])p.updatedAt=refreshedContent[p.id];
 if(refreshedMetadata[p.id]){const [title,description]=refreshedMetadata[p.id];p.title=title;p.description=description;}
 p.compatibleModels=extendCompatibility(p);
 const ranked=prompts.filter(q=>q.id!==p.id).map(q=>({q,score:(q.category===p.category?10:0)+q.tags.filter(t=>p.tags.includes(t)).length})).sort((a,b)=>b.score-a.score);
 const related=ranked.map(item=>item.q.id);
 const followUp=practicalFollowUps[p.id];
 p.relatedPromptIds=followUp?[followUp,...related.filter(id=>id!==followUp).slice(0,2)]:related.slice(0,3);
}

applyWorkedExamples(prompts, 'fr');
