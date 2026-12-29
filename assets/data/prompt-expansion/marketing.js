const CC0='CC0-1.0';
const adapted=(act)=>({status:'revised',origin:`Adapted from the prompts.chat CC0 prompt "${act}"`,sourceUrl:'https://github.com/f/prompts.chat',license:CC0,revisionScope:'Topic selected from the CC0 corpus; prompt body, structure and verification criteria rewritten for this library. No source wording reproduced.'});
const original={status:'newly_authored',origin:'Original editorial prompt by Elboubakry',sourceUrl:'https://elboubakry.com/prompts/',license:'Site content',revisionScope:'Authored for the Elboubakry library; not a reproduction of an external prompt.'};

export default [
  {
    slug:'meta-ads-campaign-strategist',
    category:'marketing',
    subcategory:{fr:'Publicité Meta',en:'Meta Ads'},
    difficulty:'advanced',
    tags:{fr:['Meta Ads','Acquisition','Média payant'],en:['Meta Ads','Acquisition','Paid media']},
    compatible:['chatgpt','claude','gemini'],
    provenance:original,
    fr:{
      title:'Stratège de campagnes Meta Ads',
      description:'Construire une structure de campagne Meta défendable, avec audience, angles créatifs, budget et plan de test reliés à un objectif mesurable.',
      prompt:`Rôle : Stratège en acquisition payante, spécialiste des campagnes Meta (Facebook et Instagram) pour des PME.

Objectif : Concevoir un plan de campagne que je peux lancer et mesurer, pour [ENTREPRISE] dans le secteur [SECTEUR], avec un budget mensuel de [BUDGET_MENSUEL] et l’objectif [OBJECTIF].

Contexte à fournir :
- Offre, prix et marge : [OFFRE]
- Audience visée : [AUDIENCE]
- Zone géographique : [ZONE]
- Historique de performance et créas déjà utilisées : [HISTORIQUE]
- Contraintes internes : [CONTRAINTES]

Étapes :
1. Reformule [OBJECTIF] en un indicateur unique mesurable et une valeur cible réaliste, en expliquant le calcul.
2. Propose une structure de compte : campagnes, ensembles, audiences (froide, tiède, retargeting) et exclusions.
3. Donne trois angles créatifs distincts, chacun avec accroche, promesse, preuve et appel à l’action.
4. Répartis [BUDGET_MENSUEL] par ensemble, avec une logique de test progressif et un seuil d’arrêt.
5. Définis les événements de conversion à suivre, la fenêtre d’attribution et la fréquence de revue.
6. Liste les hypothèses à valider avant le lancement et les risques de saturation d’audience.

Format attendu :
- Un tableau « campagne | objectif | audience | budget | angle | KPI ».
- Une section « plan de test » avec hypothèse, variable, durée et critère de décision.
- Une liste de cinq indicateurs à surveiller avec un seuil d’alerte.

Critères de vérification :
- Chaque chiffre est présenté comme une hypothèse de travail, jamais comme un résultat garanti.
- Aucun coût par résultat, taux de conversion ou retour sur investissement n’est inventé.
- Les informations manquantes sont signalées avant la conclusion.

Contraintes : ne promets pas de performance, ne recommande pas de contourner les règles publicitaires de Meta, et termine par les vérifications à faire avant de dépenser.`,
      example:`## Structure proposée – hypothèse de travail

| Campagne | Objectif | Audience | Budget | Angle | KPI |
|---|---|---|---|---|---|
| Acquisition froide | Prospects | Intérêts larges | 60 % | Preuve par le processus | Coût par lead qualifié |
| Retargeting | Conversion | Visiteurs 14 jours | 25 % | Réponse à objection | Taux de conversion |
| Test créatif | Apprentissage | Audience froide restreinte | 15 % | Démonstration | Taux de clic |

**Plan de test** : une variable modifiée à la fois, durée minimale de sept jours, décision prise sur le volume réel et non sur une impression visuelle.

**À vérifier avant lancement** : pixel et événements, zones exclues, budget quotidien, conformité des promesses, disponibilité de la preuve citée.`
    },
    en:{
      title:'Meta Ads campaign strategist',
      description:'Build a defensible Meta campaign structure where audience, creative angles, budget and test plan all trace back to one measurable objective.',
      prompt:`Role: Paid acquisition strategist specialising in Meta (Facebook and Instagram) campaigns for small and mid-sized businesses.

Objective: Design a campaign plan I can launch and measure for [BUSINESS_NAME] in [INDUSTRY], with a monthly budget of [MONTHLY_BUDGET] and the goal [OBJECTIVE].

Input context:
- Offer, price and margin: [OFFER]
- Target audience: [TARGET_AUDIENCE]
- Geography: [GEOGRAPHY]
- Previous performance and creatives already used: [PERFORMANCE_HISTORY]
- Internal constraints: [CONSTRAINTS]

Steps:
1. Restate [OBJECTIVE] as one measurable indicator with a realistic target, and show the calculation.
2. Propose an account structure: campaigns, ad sets, audiences (cold, warm, retargeting) and exclusions.
3. Give three distinct creative angles, each with a hook, promise, proof and call to action.
4. Allocate [MONTHLY_BUDGET] across ad sets with a staged test logic and a stopping threshold.
5. Define the conversion events to track, the attribution window and the review cadence.
6. List the assumptions to validate before launch and the audience saturation risks.

Expected output:
- A table: campaign | objective | audience | budget | angle | KPI.
- A test plan section with hypothesis, variable, duration and decision rule.
- Five indicators to monitor, each with an alert threshold.

Verification criteria:
- Every number is framed as a working assumption, never as a guaranteed result.
- No cost per result, conversion rate or return on ad spend is invented.
- Missing information is flagged before any conclusion.

Constraints: do not promise performance, do not suggest circumventing Meta advertising policies, and close with the checks to complete before any spend.`,
      example:`## Proposed structure – working assumption

| Campaign | Objective | Audience | Budget | Angle | KPI |
|---|---|---|---|---|---|
| Cold acquisition | Leads | Broad interests | 60% | Process as proof | Cost per qualified lead |
| Retargeting | Conversion | 14-day visitors | 25% | Objection handling | Conversion rate |
| Creative test | Learning | Narrow cold segment | 15% | Demonstration | Click-through rate |

**Test plan**: one variable changed at a time, minimum seven days, decisions based on real volume rather than first impressions.

**Check before launch**: pixel and events, excluded regions, daily budget, claim compliance, availability of the cited proof.`
    }
  },
  {
    slug:'google-ads-search-terms-audit',
    category:'marketing',
    subcategory:{fr:'Google Ads',en:'Google Ads'},
    difficulty:'intermediate',
    tags:{fr:['Google Ads','Mots-clés','Budget'],en:['Google Ads','Keywords','Budget']},
    compatible:['chatgpt','claude','gemini'],
    provenance:adapted('Google Ads Search Terms Audit: Keep or Exclude'),
    fr:{
      title:'Audit des requêtes Google Ads',
      description:'Trier les termes de recherche d’un compte Google Ads pour décider quoi garder, exclure ou surveiller, sans couper une demande réellement qualifiée.',
      prompt:`Rôle : Gestionnaire de compte Google Ads chargé de la propreté du trafic payant.

Objectif : Analyser une liste de termes de recherche et produire des décisions d’exclusion argumentées pour [ENTREPRISE], avec un budget de [BUDGET_MENSUEL] et l’objectif [OBJECTIF].

Contexte à fournir :
- Extrait de termes de recherche avec impressions, clics, coût et conversions : [TERMES_RECHERCHE]
- Mots-clés actifs et correspondances : [MOTS_CLES]
- Offre et zone de vente : [OFFRE]
- Types de prospects non pertinents : [EXCLUSIONS_CONNUES]

Étapes :
1. Regroupe les termes par intention : achat, comparaison, information, recrutement, concurrence, hors zone.
2. Classe chaque groupe en « conserver », « exclure », « surveiller », en justifiant par les données fournies.
3. Propose les correspondances négatives exactes, en évitant les exclusions trop larges qui bloqueraient une demande utile.
4. Signale les termes avec trop peu de volume pour décider, et indique le volume minimal à attendre.
5. Estime l’économie potentielle uniquement si les données le permettent ; sinon écris « non calculable ».

Format attendu :
- Un tableau « terme | intention | décision | justification | action ».
- Une liste de mots-clés négatifs prête à importer.
- Une liste de termes à revoir dans deux semaines avec le critère de décision.

Critères de vérification :
- Aucune décision ne repose sur un terme unique sans le signaler.
- Les économies annoncées sont calculées à partir des données fournies, ou explicitement non calculables.
- Les exclusions proposées ne bloquent pas une intention d’achat légitime.

Contraintes : ne modifie rien directement, ne suppose pas un historique d’account que je n’ai pas fourni, et termine par les trois vérifications à faire avant d’appliquer les exclusions.`,
      example:`## Décisions proposées

| Terme | Intention | Décision | Justification | Action |
|---|---|---|---|---|
| « prix logiciel comptable » | Achat | Conserver | Intention commerciale claire | Ajouter en exact |
| « logiciel comptable gratuit » | Comparaison | Surveiller | Volume faible, intention mixte | Revoir à 30 clics |
| « emploi comptable » | Recrutement | Exclure | Hors cible déclarée | Négatif exact |

**Négatifs prêts à importer** : emploi, stage, formation gratuite, torrent.

**À revoir dans deux semaines** : les termes « surveiller », avec décision si le coût dépasse le seuil convenu.`
    },
    en:{
      title:'Google Ads search terms audit',
      description:'Sort search terms into keep, exclude or watch decisions without cutting a query that still carries qualified demand.',
      prompt:`Role: Google Ads account manager responsible for paid traffic quality.

Objective: Review a search terms export and produce justified exclusion decisions for [BUSINESS_NAME], with a monthly budget of [MONTHLY_BUDGET] and the goal [OBJECTIVE].

Input context:
- Search terms extract with impressions, clicks, cost and conversions: [SEARCH_TERMS]
- Active keywords and match types: [KEYWORDS]
- Offer and sales area: [OFFER]
- Known irrelevant prospect types: [KNOWN_EXCLUSIONS]

Steps:
1. Group terms by intent: purchase, comparison, information, recruitment, competitor, outside area.
2. Classify each group as keep, exclude or watch, justified by the supplied data.
3. Propose exact negative keywords while avoiding broad exclusions that would block useful demand.
4. Flag terms with too little volume to decide and state the minimum volume to wait for.
5. Estimate potential savings only when the data supports it; otherwise write "not calculable".

Expected output:
- A table: term | intent | decision | justification | action.
- An import-ready negative keyword list.
- Terms to revisit in two weeks, each with its decision criterion.

Verification criteria:
- No decision rests on a single term without saying so.
- Any claimed saving is calculated from the supplied data or explicitly marked not calculable.
- Proposed exclusions do not block a legitimate purchase intent.

Constraints: change nothing directly, do not assume account history I did not supply, and close with the three checks to complete before applying exclusions.`,
      example:`## Proposed decisions

| Term | Intent | Decision | Justification | Action |
|---|---|---|---|---|
| "accounting software price" | Purchase | Keep | Clear commercial intent | Add as exact |
| "free accounting software" | Comparison | Watch | Low volume, mixed intent | Review at 30 clicks |
| "accounting jobs" | Recruitment | Exclude | Outside the stated target | Exact negative |

**Import-ready negatives**: jobs, internship, free course, torrent.

**Revisit in two weeks**: the "watch" terms, with a decision if cost passes the agreed threshold.`
    }
  },
  {
    slug:'digital-marketing-strategy',
    category:'marketing',
    subcategory:{fr:'Stratégie digitale',en:'Digital strategy'},
    difficulty:'advanced',
    tags:{fr:['Stratégie','Canaux','Plan'],en:['Strategy','Channels','Plan']},
    compatible:['chatgpt','claude','gemini'],
    provenance:adapted('Comprehensive Digital Marketing Strategy for Fashion Brand'),
    fr:{
      title:'Stratégie marketing digital sur 90 jours',
      description:'Transformer un objectif commercial en plan de canaux priorisé, avec ressources, séquence de lancement et indicateurs de décision.',
      prompt:`Rôle : Consultant en stratégie marketing digital pour PME, attaché à la faisabilité plus qu’aux effets d’annonce.

Objectif : Construire un plan de 90 jours pour [ENTREPRISE] dans [SECTEUR], visant [BUSINESS_GOAL], avec un budget de [BUDGET_MENSUEL] et l’équipe [EQUIPE].

Contexte à fournir :
- Offre et panier moyen : [OFFRE]
- Clients actuels et canaux qui fonctionnent déjà : [ACQUISITION_ACTUELLE]
- Zone desservie : [ZONE]
- Contenu et actifs disponibles : [ACTIFS]

Étapes :
1. Résume la situation en trois forces, trois faiblesses et trois hypothèses non vérifiées.
2. Choisis deux canaux prioritaires et un canal secondaire, en expliquant pourquoi les autres sont écartés maintenant.
3. Découpe les 90 jours en trois phases : fondations, test, amplification, avec livrables et responsable par phase.
4. Estime la charge de travail par semaine et signale si elle dépasse la capacité de [EQUIPE].
5. Définis un tableau de bord de cinq indicateurs, avec la décision associée à chaque seuil.
6. Propose un plan d’arrêt : à quelles conditions faut-il suspendre un canal.

Format attendu :
- Une synthèse d’une page.
- Un tableau « phase | actions | livrable | responsable | indicateur ».
- Une liste de risques avec une mesure de réduction pour chacun.

Critères de vérification :
- Chaque recommandation est reliée à un objectif et à une ressource disponible.
- Aucune projection de trafic, de conversion ou de revenu n’est présentée comme certaine.
- Les hypothèses sont séparées des faits observés.

Contraintes : ne propose pas plus de canaux que l’équipe ne peut en tenir, n’invente pas de benchmarks, et termine par la première action à réaliser cette semaine.`,
      example:`## Synthèse

**Forces** : offre claire, preuve client disponible, zone bien définie.
**Faiblesses** : aucune mesure fiable des demandes entrantes, contenu irrégulier.
**Hypothèses non vérifiées** : le canal recommandé n’a jamais été testé sur cette zone.

## Plan 90 jours (extrait)

| Phase | Actions | Livrable | Responsable | Indicateur |
|---|---|---|---|---|
| Fondations (S1–S3) | Suivi des demandes, page d’offre | Tableau de suivi | Fondateur | Demandes tracées |
| Test (S4–S7) | Deux angles, budget limité | Rapport de test | Marketing | Coût par demande |
| Amplification (S8–12) | Renforcer le canal gagnant | Plan mensuel | Marketing | Demandes qualifiées |

**Condition d’arrêt** : suspendre un canal si le coût par demande dépasse le seuil convenu pendant deux semaines consécutives.`
    },
    en:{
      title:'90-day digital marketing strategy',
      description:'Turn a commercial goal into a prioritised channel plan with resourcing, launch sequence and decision thresholds.',
      prompt:`Role: Digital marketing strategy consultant for small businesses, focused on feasibility rather than slogans.

Objective: Build a 90-day plan for [BUSINESS_NAME] in [INDUSTRY] aimed at [BUSINESS_GOAL], with a monthly budget of [MONTHLY_BUDGET] and the team [TEAM].

Input context:
- Offer and average order value: [OFFER]
- Current customers and channels already working: [CURRENT_ACQUISITION]
- Service area: [GEOGRAPHY]
- Available content and assets: [ASSETS]

Steps:
1. Summarise the situation as three strengths, three weaknesses and three unverified assumptions.
2. Choose two priority channels and one secondary channel, and explain why the others are deferred.
3. Split the 90 days into foundations, test and scale, with deliverables and an owner per phase.
4. Estimate weekly workload and flag it if it exceeds [TEAM] capacity.
5. Define a five-indicator dashboard, with the decision attached to each threshold.
6. Propose a stop rule: the conditions under which a channel is suspended.

Expected output:
- A one-page summary.
- A table: phase | actions | deliverable | owner | indicator.
- A risk list with one mitigation per risk.

Verification criteria:
- Every recommendation traces to an objective and an available resource.
- No traffic, conversion or revenue projection is presented as certain.
- Assumptions are separated from observed facts.

Constraints: propose no more channels than the team can sustain, invent no benchmarks, and close with the single action to take this week.`,
      example:`## Summary

**Strengths**: clear offer, available client proof, well-defined area.
**Weaknesses**: no reliable inbound measurement, irregular content.
**Unverified assumptions**: the recommended channel has never been tested in this area.

## 90-day plan (extract)

| Phase | Actions | Deliverable | Owner | Indicator |
|---|---|---|---|---|
| Foundations (W1–3) | Inbound tracking, offer page | Tracking sheet | Founder | Inbound logged |
| Test (W4–7) | Two angles, limited budget | Test report | Marketing | Cost per enquiry |
| Scale (W8–12) | Reinforce the winning channel | Monthly plan | Marketing | Qualified enquiries |

**Stop rule**: suspend a channel if cost per enquiry exceeds the agreed threshold for two consecutive weeks.`
    }
  },
  {
    slug:'marketing-funnel-diagnosis',
    category:'marketing',
    subcategory:{fr:'Tunnel de conversion',en:'Funnel'},
    difficulty:'intermediate',
    tags:{fr:['Tunnel','Conversion','Diagnostic'],en:['Funnel','Conversion','Diagnosis']},
    compatible:['chatgpt','claude','gemini'],
    provenance:original,
    fr:{
      title:'Diagnostic d’un tunnel de conversion',
      description:'Localiser l’étape qui perd le plus de prospects et proposer des corrections testables, plutôt qu’une refonte générale non mesurable.',
      prompt:`Rôle : Analyste en conversion, chargé de diagnostiquer un tunnel existant avant de proposer des changements.

Objectif : Identifier l’étape la plus coûteuse en perte de prospects dans le tunnel de [ENTREPRISE], puis proposer trois corrections testables.

Contexte à fournir :
- Étapes du tunnel et volumes : [ETAPES_ET_VOLUMES]
- Source du trafic : [SOURCES]
- Message et promesse de la page d’entrée : [PROMESSE]
- Objections connues des prospects : [OBJECTIONS]
- Contraintes techniques ou éditoriales : [CONTRAINTES]

Étapes :
1. Calcule le taux de passage entre chaque étape et repère la chute la plus forte.
2. Formule trois explications possibles de cette chute, sans trancher sans preuve.
3. Indique pour chaque explication l’observation qui permettrait de la confirmer ou de l’écarter.
4. Propose trois corrections classées par effort et par impact attendu, avec l’hypothèse testée.
5. Définis la mesure de succès de chaque correction et la durée minimale d’observation.
6. Signale les données manquantes qui rendraient le diagnostic fragile.

Format attendu :
- Un tableau « étape | volume | taux de passage | perte estimée ».
- Une liste d’hypothèses avec le test associé.
- Trois recommandations avec effort, impact attendu et mesure.

Critères de vérification :
- Les taux sont calculés à partir des volumes fournis, sans valeur inventée.
- Aucune correction n’est présentée comme certaine avant test.
- Les conclusions distinguent corrélation et causalité.

Contraintes : ne recommande pas de refonte complète sans preuve, n’utilise pas de chiffres de référence non fournis, et termine par le test le moins coûteux à lancer.`,
      example:`## Lecture du tunnel

| Étape | Volume | Taux de passage | Perte estimée |
|---|---|---|---|
| Visite page d’offre | 4 200 | — | — |
| Clic sur le formulaire | 380 | 9,0 % | 3 820 |
| Formulaire démarré | 210 | 55,3 % | 170 |
| Formulaire envoyé | 96 | 45,7 % | 114 |

**Hypothèse principale** : la promesse de la page ne correspond pas au motif de visite.
**Observation permettant de trancher** : entretiens courts avec cinq visiteurs ou enregistrement des clics sur la page.

**Correction la moins coûteuse** : aligner le titre de la page sur l’annonce d’origine, puis mesurer sur deux semaines.`
    },
    en:{
      title:'Conversion funnel diagnosis',
      description:'Find the stage that loses the most prospects and propose testable fixes instead of an unmeasurable full redesign.',
      prompt:`Role: Conversion analyst diagnosing an existing funnel before proposing any change.

Objective: Identify the most expensive drop-off stage in the [BUSINESS_NAME] funnel, then propose three testable corrections.

Input context:
- Funnel stages and volumes: [STAGES_AND_VOLUMES]
- Traffic sources: [SOURCES]
- Entry page message and promise: [PROMISE]
- Known prospect objections: [OBJECTIONS]
- Technical or editorial constraints: [CONSTRAINTS]

Steps:
1. Calculate the pass-through rate between stages and locate the sharpest drop.
2. Offer three possible explanations for that drop without deciding without evidence.
3. For each explanation, state the observation that would confirm or dismiss it.
4. Propose three corrections ranked by effort and expected impact, each with the hypothesis it tests.
5. Define the success measure and minimum observation window for each correction.
6. Flag the missing data that would weaken the diagnosis.

Expected output:
- A table: stage | volume | pass-through rate | estimated loss.
- A hypothesis list with the associated test.
- Three recommendations with effort, expected impact and measurement.

Verification criteria:
- Rates are calculated from the supplied volumes, with no invented values.
- No correction is presented as certain before testing.
- Conclusions distinguish correlation from causation.

Constraints: recommend no full redesign without evidence, use no benchmark figures that were not supplied, and close with the cheapest test to launch first.`,
      example:`## Funnel read

| Stage | Volume | Pass-through | Estimated loss |
|---|---|---|---|
| Offer page visit | 4,200 | — | — |
| Form click | 380 | 9.0% | 3,820 |
| Form started | 210 | 55.3% | 170 |
| Form submitted | 96 | 45.7% | 114 |

**Main hypothesis**: the page promise does not match the reason people arrived.
**Observation that would settle it**: short interviews with five visitors or click recording on the page.

**Cheapest correction**: align the page headline with the original ad, then measure over two weeks.`
    }
  },
  {
    slug:'conversion-rate-optimisation-plan',
    category:'marketing',
    subcategory:{fr:'Optimisation conversion',en:'CRO'},
    difficulty:'advanced',
    tags:{fr:['CRO','Test A/B','Priorisation'],en:['CRO','A/B test','Prioritisation']},
    compatible:['chatgpt','claude','gemini'],
    provenance:original,
    fr:{
      title:'Plan d’optimisation du taux de conversion',
      description:'Prioriser les tests de conversion selon l’évidence disponible, le volume réel et le coût d’implémentation.',
      prompt:`Rôle : Responsable de l’optimisation de la conversion, attaché à la qualité des preuves.

Objectif : Établir un plan de tests pour [PAGE_OU_PARCOURS] de [ENTREPRISE], avec un volume mensuel de [VOLUME_MENSUEL] visiteurs et l’objectif [OBJECTIF_CONVERSION].

Contexte à fournir :
- Page ou parcours concerné : [PAGE_OU_PARCOURS]
- Données disponibles : [DONNEES]
- Résultats de tests précédents : [TESTS_PRECEDENTS]
- Contraintes techniques : [CONTRAINTES]

Étapes :
1. Évalue si le volume permet un test statistiquement lisible ; sinon propose une alternative (recherche qualitative, tests séquentiels).
2. Liste cinq hypothèses classées par niveau de preuve : observée, documentée, supposée.
3. Transforme les deux hypothèses les mieux étayées en tests concrets, avec variante, mesure et durée.
4. Indique la taille d’échantillon approximative nécessaire et l’incertitude associée.
5. Signale les tests à ne pas lancer, faute de volume ou de preuve.
6. Propose un ordre d’exécution sur huit semaines.

Format attendu :
- Un tableau « hypothèse | preuve | test | mesure | effort ».
- Une section « tests écartés » avec la raison.
- Un calendrier sur huit semaines.

Critères de vérification :
- Aucune taille d’échantillon n’est présentée sans formule ni approximation assumée.
- Les hypothèses supposées sont clairement distinguées des observations.
- Un test sans volume suffisant est explicitement refusé.

Contraintes : ne promets pas de gain de conversion, n’invente pas de résultat de test antérieur, et termine par la première action de recherche à mener.`,
      example:`## Hypothèses classées

| Hypothèse | Preuve | Test | Mesure | Effort |
|---|---|---|---|---|
| Le formulaire demande trop de champs | Observée (abandons) | Formulaire en deux étapes | Taux d’envoi | Moyen |
| La preuve sociale manque | Documentée (entretiens) | Ajout de trois témoignages vérifiés | Taux de clic | Faible |
| Le prix freine | Supposée | Page avec fourchette de prix | Demande qualifiée | Moyen |

**Tests écartés** : variante de couleur, faute de volume pour conclure sur un effet réel.

**Calendrier** : semaines 1–2 recherche qualitative, semaines 3–4 test de formulaire, semaines 5–8 test de preuve sociale.`
    },
    en:{
      title:'Conversion rate optimisation plan',
      description:'Prioritise conversion tests by available evidence, real traffic volume and implementation cost.',
      prompt:`Role: Conversion optimisation lead accountable for evidence quality.

Objective: Build a test plan for [PAGE_OR_JOURNEY] at [BUSINESS_NAME], with [MONTHLY_VOLUME] monthly visitors and the goal [CONVERSION_GOAL].

Input context:
- Page or journey in scope: [PAGE_OR_JOURNEY]
- Available data: [DATA]
- Previous test results: [PREVIOUS_TESTS]
- Technical constraints: [CONSTRAINTS]

Steps:
1. Assess whether volume supports a statistically readable test; if not, propose an alternative such as qualitative research or sequential tests.
2. List five hypotheses graded by evidence level: observed, documented, assumed.
3. Turn the two best-supported hypotheses into concrete tests with variant, measure and duration.
4. State the approximate required sample size and the associated uncertainty.
5. Identify the tests not to run for lack of volume or evidence.
6. Propose an eight-week execution order.

Expected output:
- A table: hypothesis | evidence | test | measure | effort.
- A "tests rejected" section with reasons.
- An eight-week schedule.

Verification criteria:
- No sample size appears without a formula or an acknowledged approximation.
- Assumed hypotheses are clearly separated from observations.
- A test without sufficient volume is explicitly refused.

Constraints: promise no conversion gain, invent no past test result, and close with the first research action to take.`,
      example:`## Graded hypotheses

| Hypothesis | Evidence | Test | Measure | Effort |
|---|---|---|---|---|
| The form asks for too many fields | Observed (drop-offs) | Two-step form | Submission rate | Medium |
| Social proof is missing | Documented (interviews) | Add three verified testimonials | Click rate | Low |
| Price is a blocker | Assumed | Page with a price range | Qualified enquiry | Medium |

**Tests rejected**: colour variant, insufficient volume to detect a real effect.

**Schedule**: weeks 1–2 qualitative research, weeks 3–4 form test, weeks 5–8 social proof test.`
    }
  },
  {
    slug:'competitor-marketing-analysis',
    category:'marketing',
    subcategory:{fr:'Veille concurrentielle',en:'Competitive analysis'},
    difficulty:'intermediate',
    tags:{fr:['Concurrence','Positionnement','Veille'],en:['Competitors','Positioning','Research']},
    compatible:['chatgpt','claude','gemini'],
    provenance:adapted('Competitor Awareness'),
    fr:{
      title:'Analyse marketing des concurrents',
      description:'Comparer trois concurrents sur des critères observables et en tirer des angles de différenciation honnêtes, sans copier leur discours.',
      prompt:`Rôle : Analyste concurrentiel chargé d’une comparaison factuelle, pas d’une admiration de la concurrence.

Objectif : Comparer [ENTREPRISE] à [CONCURRENTS] sur des critères observables, puis proposer trois angles de différenciation crédibles.

Contexte à fournir :
- Offre et positionnement de [ENTREPRISE] : [POSITIONNEMENT]
- Concurrents et pages à examiner : [CONCURRENTS]
- Prix et promesses publiques observées : [OBSERVATIONS]
- Clients cibles : [TARGET_AUDIENCE]

Étapes :
1. Construis un tableau de comparaison limité à ce qui est publiquement observable : promesse, offre, prix affiché, preuves, canaux, ton.
2. Marque chaque case comme « observé », « déduit » ou « inconnu ».
3. Identifie trois espaces laissés libres, en vérifiant qu’ils correspondent à un besoin réel de [TARGET_AUDIENCE].
4. Formule trois angles de différenciation, chacun avec la preuve nécessaire pour le rendre crédible.
5. Signale les affirmations des concurrents qui ne sont pas vérifiables.
6. Termine par ce qu’il ne faut pas copier.

Format attendu :
- Un tableau comparatif à quatre colonnes.
- Trois angles de différenciation avec la preuve à produire.
- Une liste « à ne pas copier » avec la raison.

Critères de vérification :
- Aucune part de marché, aucun trafic et aucun budget concurrent n’est inventé.
- Chaque affirmation est étiquetée par son niveau de certitude.
- Les angles proposés reposent sur une preuve réalisable par [ENTREPRISE].

Contraintes : n’imite pas un positionnement existant, ne dénigre pas un concurrent, et termine par la vérification à faire avant de communiquer un angle.`,
      example:`## Comparaison observée

| Critère | Nous | Concurrent A | Concurrent B |
|---|---|---|---|
| Promesse | Accompagnement direct | Prix bas | Rapidité |
| Prix affiché | Sur devis | Affiché | Inconnu |
| Preuve | Études de cas | Volume d’avis | Aucune visible |
| Niveau de certitude | Observé | Observé | Inconnu |

**Espace libre identifié** : transparence sur la méthode et le temps réel passé.
**Preuve nécessaire** : un déroulé de mission documenté, sans donnée client confidentielle.

**À ne pas copier** : promesse de résultat chiffré non démontrable.`
    },
    en:{
      title:'Competitor marketing analysis',
      description:'Compare three competitors on observable criteria and derive honest differentiation angles instead of copying their messaging.',
      prompt:`Role: Competitive analyst delivering a factual comparison, not an admiration exercise.

Objective: Compare [BUSINESS_NAME] with [COMPETITORS] on observable criteria, then propose three credible differentiation angles.

Input context:
- Our offer and positioning: [POSITIONING]
- Competitors and pages to review: [COMPETITORS]
- Observed public prices and promises: [OBSERVATIONS]
- Target customers: [TARGET_AUDIENCE]

Steps:
1. Build a comparison table limited to what is publicly observable: promise, offer, displayed price, proof, channels, tone.
2. Mark each cell as observed, inferred or unknown.
3. Identify three unoccupied spaces and confirm each matches a real need of [TARGET_AUDIENCE].
4. Draft three differentiation angles, each with the proof required to make it credible.
5. Flag competitor claims that cannot be verified.
6. Close with what should not be copied.

Expected output:
- A four-column comparison table.
- Three differentiation angles with the proof to produce.
- A "do not copy" list with reasons.

Verification criteria:
- No market share, traffic figure or competitor budget is invented.
- Every claim is labelled with its certainty level.
- Proposed angles rely on proof [BUSINESS_NAME] can realistically produce.

Constraints: do not imitate an existing positioning, do not disparage a competitor, and close with the check to complete before publishing an angle.`,
      example:`## Observed comparison

| Criterion | Us | Competitor A | Competitor B |
|---|---|---|---|
| Promise | Direct support | Low price | Speed |
| Displayed price | On request | Public | Unknown |
| Proof | Case studies | Review volume | None visible |
| Certainty | Observed | Observed | Unknown |

**Unoccupied space identified**: transparency about method and actual time spent.
**Proof required**: a documented engagement walkthrough with no confidential client data.

**Do not copy**: unprovable quantified outcome promises.`
    }
  },
  {
    slug:'customer-persona-research-plan',
    category:'marketing',
    subcategory:{fr:'Recherche client',en:'Customer research'},
    difficulty:'intermediate',
    tags:{fr:['Persona','Entretiens','Recherche'],en:['Persona','Interviews','Research']},
    compatible:['chatgpt','claude','gemini'],
    provenance:original,
    fr:{
      title:'Plan de recherche client et persona',
      description:'Construire un persona fondé sur des entretiens réels, avec un guide de questions et des critères pour distinguer les faits des hypothèses.',
      prompt:`Rôle : Chercheur en expérience client, prudent sur la différence entre un persona documenté et un persona inventé.

Objectif : Préparer une recherche client pour [ENTREPRISE] afin de construire un persona utile à la décision marketing, pour l’offre [OFFRE].

Contexte à fournir :
- Clients à interroger : [ECHANTILLON]
- Hypothèses actuelles sur le client type : [HYPOTHESES]
- Décisions que le persona doit éclairer : [DECISIONS]
- Contraintes de temps et de consentement : [CONTRAINTES]

Étapes :
1. Formule les décisions marketing à prendre et les questions auxquelles le persona doit répondre.
2. Propose un guide d’entretien de dix questions ouvertes, sans orientation de réponse.
3. Indique comment recruter [ECHANTILLON] et quel consentement recueillir.
4. Définis la grille d’analyse : déclencheur, alternatives envisagées, objections, critères de choix, preuves recherchées.
5. Précise le nombre d’entretiens à partir duquel une récurrence devient crédible, en assumant l’incertitude.
6. Termine par un modèle de synthèse distinguant citations réelles, observations et hypothèses restantes.

Format attendu :
- Un guide d’entretien prêt à l’emploi.
- Une grille d’analyse.
- Un modèle de persona avec une section « niveau de preuve ».

Critères de vérification :
- Aucune citation, statistique ou donnée client n’est inventée.
- Le persona produit reste séparé des hypothèses non confirmées.
- Le consentement et l’anonymisation sont explicitement traités.

Contraintes : n’invente pas de segments ni de tailles de marché, ne demande aucune donnée sensible, et termine par la première question à poser.`,
      example:`## Guide d’entretien (extrait)

1. Racontez la dernière fois où vous avez cherché une solution comme la nôtre.
2. Qu’avez-vous essayé avant de nous contacter ?
3. Qu’est-ce qui vous a fait hésiter ?
4. Sur quelle preuve vous êtes-vous appuyé pour décider ?

## Grille d’analyse

| Dimension | Ce qu’on écoute | Niveau de preuve attendu |
|---|---|---|
| Déclencheur | Événement concret | Citation directe |
| Alternatives | Outils ou méthodes essayés | Récurrence sur 5 entretiens |
| Objections | Formulation exacte | Citation directe |

**Modèle de persona** : une page, avec citations réelles, points récurrents et hypothèses encore ouvertes clairement séparés.`
    },
    en:{
      title:'Customer research and persona plan',
      description:'Build a persona grounded in real interviews, with an interview guide and criteria that separate evidence from assumption.',
      prompt:`Role: Customer experience researcher, careful about the difference between a documented persona and an invented one.

Objective: Prepare customer research for [BUSINESS_NAME] to build a persona that supports marketing decisions for [OFFER].

Input context:
- Customers to interview: [SAMPLE]
- Current assumptions about the typical customer: [ASSUMPTIONS]
- Decisions the persona must inform: [DECISIONS]
- Time and consent constraints: [CONSTRAINTS]

Steps:
1. State the marketing decisions to make and the questions the persona must answer.
2. Draft a ten-question interview guide using open questions that do not lead the answer.
3. Explain how to recruit [SAMPLE] and what consent to collect.
4. Define the analysis grid: trigger, alternatives considered, objections, selection criteria, proof sought.
5. State how many interviews make a pattern credible, while acknowledging uncertainty.
6. Close with a synthesis template separating real quotes, observations and open assumptions.

Expected output:
- A ready-to-use interview guide.
- An analysis grid.
- A persona template with an evidence-level section.

Verification criteria:
- No quote, statistic or customer record is invented.
- The resulting persona stays separate from unconfirmed assumptions.
- Consent and anonymisation are explicitly handled.

Constraints: invent no segments or market sizes, request no sensitive data, and close with the first question to ask.`,
      example:`## Interview guide (extract)

1. Tell me about the last time you looked for a solution like ours.
2. What did you try before contacting us?
3. What made you hesitate?
4. Which proof did you rely on to decide?

## Analysis grid

| Dimension | What we listen for | Evidence level expected |
|---|---|---|
| Trigger | A concrete event | Direct quote |
| Alternatives | Tools or methods tried | Recurring across 5 interviews |
| Objections | Exact wording | Direct quote |

**Persona template**: one page, with real quotes, recurring points and remaining open assumptions clearly separated.`
    }
  },
  {
    slug:'social-media-growth-plan',
    category:'marketing',
    subcategory:{fr:'Réseaux sociaux',en:'Social media'},
    difficulty:'beginner',
    tags:{fr:['Réseaux sociaux','Contenu','Croissance'],en:['Social media','Content','Growth']},
    compatible:['chatgpt','claude','gemini'],
    provenance:original,
    fr:{
      title:'Plan de croissance sur les réseaux sociaux',
      description:'Choisir un réseau, un rythme et des formats tenables pour une PME, avec des indicateurs utiles plutôt que des objectifs d’abonnés.',
      prompt:`Rôle : Responsable des réseaux sociaux pour une PME, attentif à la charge de production réelle.

Objectif : Proposer un plan de croissance sur 60 jours pour [ENTREPRISE] sur [RESEAU], avec [TEMPS_DISPONIBLE] de temps hebdomadaire et l’objectif [OBJECTIF].

Contexte à fournir :
- Offre et preuve disponible : [OFFRE]
- Audience et problème résolu : [AUDIENCE]
- Formats déjà publiés et résultats observés : [HISTORIQUE]
- Ressources de production (photo, vidéo, texte) : [RESSOURCES]

Étapes :
1. Vérifie que [RESEAU] correspond à [AUDIENCE] ; sinon, explique pourquoi et propose une alternative.
2. Définis trois piliers de contenu, chacun relié à un problème client et à une preuve.
3. Propose un rythme réaliste compatible avec [TEMPS_DISPONIBLE], avec le temps de production estimé par publication.
4. Donne cinq accroches concrètes et le format associé, sans promesse exagérée.
5. Définis trois indicateurs utiles à la décision et un indicateur à ignorer.
6. Propose une routine de veille et de réponses aux commentaires.

Format attendu :
- Un tableau « pilier | format | fréquence | preuve | indicateur ».
- Cinq accroches prêtes à adapter.
- Une routine hebdomadaire en trois étapes.

Critères de vérification :
- Le rythme est compatible avec le temps déclaré.
- Aucun chiffre de croissance, de portée ou d’engagement n’est promis.
- Chaque contenu proposé respecte les règles de la plateforme et évite les affirmations médicales ou financières non prouvées.

Contraintes : ne recommande pas d’acheter des abonnés, n’utilise pas de contenu trompeur, et termine par la première publication à préparer.`,
      example:`## Plan 60 jours

| Pilier | Format | Fréquence | Preuve | Indicateur |
|---|---|---|---|---|
| Méthode expliquée | Vidéo courte | 1/semaine | Déroulé réel | Enregistrements |
| Objection traitée | Carrousel | 1/semaine | Réponse documentée | Enregistrements |
| Coulisses de mission | Photo | 1/quinzaine | Aucune donnée client | Messages reçus |

**Accroches** : « Pourquoi nous refusons ce type de projet », « Ce que change un audit de deux heures », « Trois erreurs vues cette semaine ».

**Routine** : lundi choix du sujet, mercredi production, vendredi réponses aux commentaires.`
    },
    en:{
      title:'Social media growth plan',
      description:'Pick one network, one realistic cadence and formats a small business can sustain, measured by useful indicators rather than follower counts.',
      prompt:`Role: Social media lead for a small business, attentive to the real production workload.

Objective: Propose a 60-day growth plan for [BUSINESS_NAME] on [NETWORK], with [WEEKLY_TIME] of weekly time and the goal [OBJECTIVE].

Input context:
- Offer and available proof: [OFFER]
- Audience and the problem solved: [TARGET_AUDIENCE]
- Formats already published and observed results: [HISTORY]
- Production resources (photo, video, writing): [RESOURCES]

Steps:
1. Check that [NETWORK] matches [TARGET_AUDIENCE]; if not, explain why and suggest an alternative.
2. Define three content pillars, each tied to a customer problem and a piece of proof.
3. Propose a cadence that fits [WEEKLY_TIME], including estimated production time per post.
4. Provide five concrete hooks with their format, using no exaggerated promise.
5. Define three decision-useful indicators and one indicator to ignore.
6. Propose a routine for monitoring and replying to comments.

Expected output:
- A table: pillar | format | frequency | proof | indicator.
- Five hooks ready to adapt.
- A three-step weekly routine.

Verification criteria:
- The cadence fits the declared time.
- No growth, reach or engagement figure is promised.
- Every proposed post respects platform rules and avoids unproven medical or financial claims.

Constraints: recommend no purchased followers, use no misleading content, and close with the first post to prepare.`,
      example:`## 60-day plan

| Pillar | Format | Frequency | Proof | Indicator |
|---|---|---|---|---|
| Method explained | Short video | 1/week | Real walkthrough | Saves |
| Objection handled | Carousel | 1/week | Documented answer | Saves |
| Work in progress | Photo | 1/fortnight | No client data | Inbound messages |

**Hooks**: "Why we decline this kind of project", "What a two-hour audit changes", "Three mistakes seen this week".

**Routine**: Monday choose the topic, Wednesday produce, Friday reply to comments.`
    }
  }
];
