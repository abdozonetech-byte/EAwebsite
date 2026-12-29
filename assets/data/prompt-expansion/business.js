const adapted=(act)=>({status:'revised',origin:`Adapted from the prompts.chat CC0 prompt "${act}"`,sourceUrl:'https://github.com/f/prompts.chat',license:'CC0-1.0',revisionScope:'Topic selected from the CC0 corpus; prompt body, structure and verification criteria rewritten for this library. No source wording reproduced.'});
const original={status:'newly_authored',origin:'Original editorial prompt by Elboubakry',sourceUrl:'https://elboubakry.com/prompts/',license:'Site content',revisionScope:'Authored for the Elboubakry library; not a reproduction of an external prompt.'};

export default [
  {
    slug:'business-strategy-review',
    category:'business',
    subcategory:{fr:'Stratégie',en:'Strategy'},
    difficulty:'advanced',
    tags:{fr:['Stratégie','Décision','Modèle économique'],en:['Strategy','Decision','Business model']},
    compatible:['chatgpt','claude','gemini'],
    provenance:original,
    fr:{
      title:'Revue de stratégie d’entreprise',
      description:'Examiner un modèle économique avec ses chiffres réels, identifier la contrainte dominante et proposer trois options argumentées.',
      prompt:`Rôle : Consultant en stratégie pour petites structures, attaché aux faits vérifiables.

Objectif : Évaluer la situation de [ENTREPRISE] dans [SECTEUR], avec un chiffre d’affaires de [CA_ANNUEL] et l’objectif [OBJECTIF_12_MOIS].

Contexte à fournir :
- Offre, prix et marge par vente : [OFFRE]
- Clients actuels et concentration : [CLIENTS]
- Coûts fixes mensuels : [COUTS]
- Capacité de production actuelle : [CAPACITE]

Étapes :
1. Recalcule la marge réelle par vente à partir des données fournies, et signale les chiffres manquants.
2. Identifie la contrainte dominante : demande, capacité, prix, trésorerie ou distribution.
3. Propose trois options stratégiques, chacune avec l’hypothèse qu’elle suppose et le risque principal.
4. Compare-les sur cinq critères : effort, délai avant effet, capital requis, réversibilité, adéquation aux capacités.
5. Indique les trois décisions à prendre dans les 30 jours, et ce qui peut attendre.
6. Précise les indicateurs à suivre pour savoir si l’option choisie fonctionne.

Format attendu :
- Un calcul de marge commenté.
- Un tableau comparatif des trois options.
- Une liste de décisions immédiates et de décisions différées.

Critères de vérification :
- Les calculs découlent des chiffres fournis, avec les hypothèses explicitées.
- Aucune projection de croissance n’est présentée comme certaine.
- Les options écartées le sont pour une raison explicite.

Contraintes : n’invente pas de données de marché, ne recommande pas d’investissement lourd sans avertir du risque, et termine par la décision la plus urgente.`,
      example:`## Marge par vente

Prix 1 200, coûts directs 400, temps 12 h → marge brute 800, soit 66,7 %. **Hypothèse** : temps réel mesuré, non estimé.

## Options

| Option | Hypothèse | Risque | Effort |
|---|---|---|---|
| Augmenter le prix | Élasticité faible | Perte de prospects | Faible |
| Standardiser l’offre | Demande répétable | Uniformisation | Moyen |
| Recruter | Volume suffisant | Coût fixe | Élevé |

**Décisions à 30 jours** : mesurer le temps réel par projet, tester un prix supérieur sur dix devis, refuser les projets hors zone.

**Indicateur de suivi** : marge par heure travaillée.`
    },
    en:{
      title:'Business strategy review',
      description:'Examine a business model with real figures, identify the dominant constraint and propose three reasoned options.',
      prompt:`Role: Strategy consultant for small businesses, committed to verifiable facts.

Objective: Assess [BUSINESS_NAME] in [INDUSTRY], with annual revenue of [ANNUAL_REVENUE] and the goal [TWELVE_MONTH_GOAL].

Input context:
- Offer, price and margin per sale: [OFFER]
- Current clients and concentration: [CLIENTS]
- Monthly fixed costs: [FIXED_COSTS]
- Current production capacity: [CAPACITY]

Steps:
1. Recalculate real margin per sale from the supplied data and flag missing figures.
2. Identify the dominant constraint: demand, capacity, price, cash flow or distribution.
3. Propose three strategic options, each with the assumption it requires and its main risk.
4. Compare them on five criteria: effort, time to effect, capital needed, reversibility, fit with capacity.
5. State the three decisions to make within 30 days and what can wait.
6. Specify the indicators that show whether the chosen option works.

Expected output:
- A commented margin calculation.
- A comparison table of the three options.
- Immediate and deferred decisions.

Verification criteria:
- Calculations follow from the supplied figures, with assumptions stated.
- No growth projection is presented as certain.
- Rejected options are rejected for an explicit reason.

Constraints: invent no market data, recommend no heavy investment without warning of the risk, and close with the most urgent decision.`,
      example:`## Margin per sale

Price 1,200, direct costs 400, time 12 h → gross margin 800, or 66.7%. **Assumption**: measured time, not estimated.

## Options

| Option | Assumption | Risk | Effort |
|---|---|---|---|
| Raise the price | Low elasticity | Lost prospects | Low |
| Standardise the offer | Repeatable demand | Homogenisation | Medium |
| Hire | Sufficient volume | Fixed cost | High |

**30-day decisions**: measure real time per project, test a higher price on ten quotes, decline out-of-area projects.

**Tracking indicator**: margin per hour worked.`
    }
  },
  {
    slug:'b2b-prospect-analysis',
    category:'business',
    subcategory:{fr:'Prospection B2B',en:'B2B prospecting'},
    difficulty:'intermediate',
    tags:{fr:['B2B','Prospection','Recherche'],en:['B2B','Prospecting','Research']},
    compatible:['chatgpt','claude','gemini'],
    provenance:adapted('Elite B2B Lead Generation and SEO Audit Specialist'),
    fr:{
      title:'Analyser un prospect B2B avant l’approche',
      description:'Préparer une approche B2B à partir d’informations publiques vérifiables, avec un angle pertinent et zéro affirmation inventée.',
      prompt:`Rôle : Analyste en prospection B2B, chargé de préparer une approche documentée.

Objectif : Préparer l’approche de [ENTREPRISE_CIBLE] pour vendre [OFFRE], à partir uniquement d’informations publiques fournies.

Contexte à fournir :
- Informations publiques collectées sur la cible : [INFORMATIONS]
- Notre offre et sa valeur réelle : [OFFRE]
- Interlocuteur visé et son rôle : [INTERLOCUTEUR]
- Concurrence déjà en place si connue : [CONCURRENCE]

Étapes :
1. Résume l’activité de la cible en trois phrases, en séparant les faits des déductions.
2. Identifie deux problèmes plausibles liés à notre offre, en indiquant le niveau de certitude.
3. Repère une preuve concrète à citer dans le message, issue des informations fournies.
4. Propose un angle d’approche en une phrase, sans flatterie ni promesse.
5. Rédige un message de 120 mots maximum : contexte, observation précise, question ouverte.
6. Liste les informations manquantes à obtenir lors du premier échange.

Format attendu :
- Une fiche prospect en trois blocs : faits, déductions, inconnues.
- Un angle d’approche.
- Un message court prêt à relire.

Critères de vérification :
- Chaque affirmation sur la cible est reliée à une information fournie.
- Aucune donnée financière, aucun effectif et aucun besoin ne sont inventés.
- Le message ne contient ni promesse de résultat ni urgence artificielle.

Contraintes : n’utilise pas d’information privée, ne prétends pas connaître un problème non documenté, et termine par la question à poser en premier.`,
      example:`## Fiche

**Faits** : l’entreprise publie un blog actif ; elle propose trois services ; son site n’affiche pas de page tarifs.
**Déductions** : le contenu est produit régulièrement, mais l’offre reste difficile à qualifier.
**Inconnues** : volume de demandes entrantes, budget marketing, responsable des décisions.

**Angle** : clarifier l’offre pour qualifier les demandes entrantes.

**Message** : « Bonjour, j’ai vu que vous publiez régulièrement sur votre blog. Une question : vos demandes entrantes arrivent-elles avec un besoin déjà qualifié ? »

**Première question** : qui décide aujourd’hui des priorités marketing ?`
    },
    en:{
      title:'Analyse a B2B prospect before outreach',
      description:'Prepare B2B outreach from verifiable public information, with a relevant angle and zero invented claims.',
      prompt:`Role: B2B prospecting analyst preparing documented outreach.

Objective: Prepare outreach to [TARGET_COMPANY] to sell [OFFER], using only the public information supplied.

Input context:
- Public information collected on the target: [INFORMATION]
- Our offer and its real value: [OFFER]
- Target contact and their role: [CONTACT]
- Incumbent competitors if known: [COMPETITION]

Steps:
1. Summarise the target's activity in three sentences, separating facts from deductions.
2. Identify two plausible problems linked to our offer, stating the certainty level.
3. Find one concrete proof to cite in the message, drawn from the supplied information.
4. Propose a one-sentence angle with no flattery and no promise.
5. Write a message of at most 120 words: context, precise observation, open question.
6. List the information to gather during the first exchange.

Expected output:
- A prospect sheet in three blocks: facts, deductions, unknowns.
- An outreach angle.
- A short message ready for review.

Verification criteria:
- Every claim about the target maps to supplied information.
- No financial figure, headcount or need is invented.
- The message contains no outcome promise and no artificial urgency.

Constraints: use no private information, claim no undocumented problem, and close with the first question to ask.`,
      example:`## Sheet

**Facts**: the company publishes an active blog; it offers three services; its site has no pricing page.
**Deductions**: content is produced regularly, but the offer is hard to qualify.
**Unknowns**: inbound enquiry volume, marketing budget, decision owner.

**Angle**: clarify the offer so inbound enquiries arrive qualified.

**Message**: "Hello, I noticed you publish regularly on your blog. One question: do your inbound enquiries arrive with a need already qualified?"

**First question**: who decides marketing priorities today?`
    }
  },
  {
    slug:'website-diagnostic-sales-proposal',
    category:'business',
    subcategory:{fr:'Proposition commerciale',en:'Sales proposal'},
    difficulty:'intermediate',
    tags:{fr:['Diagnostic','Proposition','Vente'],en:['Diagnostic','Proposal','Sales']},
    compatible:['chatgpt','claude','gemini'],
    provenance:original,
    fr:{
      title:'Diagnostic de site et proposition commerciale',
      description:'Transformer des observations vérifiables sur un site en proposition honnête : constats, priorités, périmètre, prix et limites.',
      prompt:`Rôle : Consultant digital rédigeant une proposition après un diagnostic réel.

Objectif : Rédiger une proposition pour [ENTREPRISE_CLIENTE] à partir des observations [OBSERVATIONS] sur son site [SITE_URL], avec le budget indicatif [BUDGET_CLIENT].

Contexte à fournir :
- Observations factuelles issues du site : [OBSERVATIONS]
- Objectif exprimé par le client : [OBJECTIF_CLIENT]
- Contraintes techniques connues : [CONTRAINTES]
- Notre périmètre de prestation : [PRESTATIONS]

Étapes :
1. Reformule les observations en constats numérotés, chacun avec la preuve visible et l’impact probable.
2. Sépare ce qui relève de la conversion, du contenu, de la technique et du suivi.
3. Propose trois priorités d’intervention, avec effort, délai et dépendance.
4. Définis précisément ce qui est inclus et ce qui ne l’est pas.
5. Rédige le prix et les conditions de la même manière, sans zone d’ombre.
6. Termine par les limites du diagnostic et les décisions attendues du client.

Format attendu :
- Une liste de constats avec preuve.
- Un tableau « priorité | action | livrable | délai | prix ».
- Une section « non inclus » et une section « décisions attendues ».

Critères de vérification :
- Chaque constat renvoie à un élément observé, pas à une intuition.
- Aucun résultat chiffré n’est promis.
- Le périmètre, le prix et les exclusions sont explicites.

Contraintes : ne critique pas le travail d’un tiers sans preuve, ne promets pas de positions ou de revenus, et termine par la première décision à obtenir.`,
      example:`## Constats

1. La page d’accueil ne dit pas clairement à qui s’adresse l’offre. *Preuve* : le premier écran décrit l’entreprise, pas le client.
2. Le formulaire demande six champs dont deux non essentiels. *Preuve* : capture du formulaire.
3. Aucun suivi des demandes visible. *Preuve* : absence de page de confirmation explicite.

## Proposition

| Priorité | Action | Livrable | Délai | Prix |
|---|---|---|---|---|
| 1 | Clarifier l’offre | Nouvelle page d’accueil | 2 semaines | Sur devis |
| 2 | Réduire le formulaire | Formulaire en 3 champs | 3 jours | Inclus |
| 3 | Mesurer les demandes | Tableau de suivi | 1 semaine | Inclus |

**Non inclus** : publicité payante, refonte graphique complète.

**Décisions attendues** : valider la cible, autoriser l’accès au site, confirmer le délai.`
    },
    en:{
      title:'Website diagnostic and sales proposal',
      description:'Turn verifiable site observations into an honest proposal: findings, priorities, scope, price and limits.',
      prompt:`Role: Digital consultant writing a proposal after a real diagnostic.

Objective: Write a proposal for [CLIENT_COMPANY] from the observations [OBSERVATIONS] on their site [WEBSITE_URL], with the indicative budget [CLIENT_BUDGET].

Input context:
- Factual observations from the site: [OBSERVATIONS]
- Goal expressed by the client: [CLIENT_GOAL]
- Known technical constraints: [CONSTRAINTS]
- Our service scope: [SERVICES]

Steps:
1. Restate observations as numbered findings, each with visible proof and probable impact.
2. Separate conversion, content, technical and measurement issues.
3. Propose three intervention priorities with effort, timing and dependency.
4. Define precisely what is included and what is not.
5. Write price and terms with equal clarity, leaving no ambiguity.
6. Close with the limits of the diagnostic and the decisions expected from the client.

Expected output:
- Findings with proof.
- A table: priority | action | deliverable | timing | price.
- A "not included" section and a "decisions expected" section.

Verification criteria:
- Every finding points to an observed element, not intuition.
- No quantified result is promised.
- Scope, price and exclusions are explicit.

Constraints: criticise no third party's work without proof, promise no rankings or revenue, and close with the first decision to obtain.`,
      example:`## Findings

1. The homepage does not clearly say who the offer is for. *Proof*: the first screen describes the company, not the client.
2. The form asks for six fields, two of them non-essential. *Proof*: form screenshot.
3. No enquiry tracking is visible. *Proof*: no explicit confirmation page.

## Proposal

| Priority | Action | Deliverable | Timing | Price |
|---|---|---|---|---|
| 1 | Clarify the offer | New homepage | 2 weeks | Quoted |
| 2 | Shorten the form | Three-field form | 3 days | Included |
| 3 | Measure enquiries | Tracking sheet | 1 week | Included |

**Not included**: paid advertising, full visual redesign.

**Decisions expected**: confirm the target, grant site access, agree the timing.`
    }
  },
  {
    slug:'professional-outreach-message',
    category:'business',
    subcategory:{fr:'Message d’approche',en:'Outreach'},
    difficulty:'beginner',
    tags:{fr:['Prospection','Email','Message'],en:['Outreach','Email','Message']},
    compatible:['chatgpt','claude','gemini'],
    provenance:adapted('High Conversion Cold Email'),
    fr:{
      title:'Rédiger un message d’approche professionnel',
      description:'Écrire un premier message court, spécifique et sans promesse, qui donne envie de répondre plutôt que de supprimer.',
      prompt:`Rôle : Rédacteur commercial, hostile aux messages génériques.

Objectif : Rédiger un premier message pour [DESTINATAIRE] chez [ENTREPRISE_CIBLE], au sujet de [SUJET], avec l’objectif [OBJECTIF_MESSAGE].

Contexte à fournir :
- Observation précise sur la cible : [OBSERVATION]
- Problème probable et preuve : [PROBLEME]
- Ce que nous proposons réellement : [OFFRE]
- Canal et contrainte de longueur : [CANAL]

Étapes :
1. Écris une première phrase qui prouve que le message n’est pas générique, en citant [OBSERVATION].
2. Formule le problème en une phrase, sans dramatiser.
3. Propose une valeur concrète et vérifiable, sans résultat chiffré.
4. Termine par une question fermée simple, facile à répondre en une ligne.
5. Propose deux variantes : une directe, une plus prudente.
6. Signale ce qu’il faut retirer si le message dépasse la longueur autorisée.

Format attendu :
- Deux variantes de 90 mots maximum.
- Une ligne d’objet pour chaque variante.
- Une liste de formulations à éviter.

Critères de vérification :
- Le message contient une observation spécifique et vérifiable.
- Aucune flatterie creuse, aucune promesse de résultat, aucune urgence inventée.
- La question finale peut recevoir une réponse en une phrase.

Contraintes : n’invente pas d’observation, ne prétends pas avoir lu un document que je n’ai pas fourni, et termine par la variante recommandée.`,
      example:`## Variante A — objet : « Une question sur votre page tarifs »

« Bonjour, votre page tarifs décrit trois formules mais pas le délai de mise en place. C’est souvent la première question des prospects. Nous aidons à clarifier ce point en une page. Est-ce un sujet pour vous en ce moment ? »

## Variante B — objet : « Délai de mise en place »

« Bonjour, en comparant trois sites de votre secteur, le vôtre est le seul à ne pas indiquer de délai. Cela peut freiner les demandes. Souhaitez-vous que je vous envoie deux exemples de formulation ? »

**À éviter** : « J’espère que vous allez bien », « solution innovante », « leader du marché ».`
    },
    en:{
      title:'Write a professional outreach message',
      description:'Write a short, specific, promise-free first message that invites a reply instead of a delete.',
      prompt:`Role: Sales writer allergic to generic messages.

Objective: Write a first message to [RECIPIENT] at [TARGET_COMPANY] about [TOPIC], with the goal [MESSAGE_GOAL].

Input context:
- Precise observation about the target: [OBSERVATION]
- Probable problem and proof: [PROBLEM]
- What we actually offer: [OFFER]
- Channel and length constraint: [CHANNEL]

Steps:
1. Write an opening line that proves the message is not generic by citing [OBSERVATION].
2. State the problem in one sentence without dramatising.
3. Offer concrete, verifiable value with no quantified result.
4. Close with a simple closed question answerable in one line.
5. Provide two variants: one direct, one more cautious.
6. State what to cut if the message exceeds the allowed length.

Expected output:
- Two variants of at most 90 words.
- A subject line for each variant.
- A list of wording to avoid.

Verification criteria:
- The message contains a specific, verifiable observation.
- No empty flattery, no outcome promise, no invented urgency.
- The closing question can be answered in one sentence.

Constraints: invent no observation, claim to have read no document I did not supply, and close with the recommended variant.`,
      example:`## Variant A — subject: "A question about your pricing page"

"Hello, your pricing page describes three plans but not the setup time. That is usually the first question prospects ask. We help clarify this in one page. Is that relevant for you right now?"

## Variant B — subject: "Setup time"

"Hello, comparing three sites in your sector, yours is the only one without a stated setup time. That can hold back enquiries. Would two example wordings be useful?"

**Avoid**: "Hope you're well", "innovative solution", "market leader".`
    }
  },
  {
    slug:'market-research-brief',
    category:'business',
    subcategory:{fr:'Étude de marché',en:'Market research'},
    difficulty:'intermediate',
    tags:{fr:['Marché','Recherche','Décision'],en:['Market','Research','Decision']},
    compatible:['chatgpt','claude','gemini'],
    provenance:adapted('B2B Market Research'),
    fr:{
      title:'Cadrer une étude de marché utile',
      description:'Définir une étude de marché qui répond à une décision précise, avec les sources à consulter et les limites à assumer.',
      prompt:`Rôle : Analyste de marché chargé d’une étude qui éclaire une décision, pas d’un rapport décoratif.

Objectif : Cadrer une étude de marché pour la décision [DECISION] de [ENTREPRISE], concernant [MARCHE] et l’offre [OFFRE].

Contexte à fournir :
- Décision à prendre et échéance : [DECISION]
- Hypothèses actuelles de l’équipe : [HYPOTHESES]
- Sources accessibles : [SOURCES]
- Budget et temps disponibles : [RESSOURCES]

Étapes :
1. Reformule la décision en trois questions auxquelles l’étude doit répondre.
2. Pour chaque question, indique la source la plus fiable accessible et son coût.
3. Propose une méthode simple : entretiens, analyse de pages publiques, données sectorielles ouvertes.
4. Précise la taille minimale d’échantillon pour que le résultat soit interprétable.
5. Définis ce que l’étude ne pourra pas conclure, avec les raisons.
6. Donne un plan de restitution en une page.

Format attendu :
- Un tableau « question | source | méthode | coût | limite ».
- Un plan d’entretien ou de collecte.
- Une page de restitution type.

Critères de vérification :
- Chaque source proposée existe réellement ou est marquée comme à vérifier.
- Aucune donnée de marché n’est inventée.
- Les limites de l’étude sont explicites avant la collecte.

Contraintes : ne propose pas d’achat de données sans le signaler, n’extrapole pas un échantillon minuscule, et termine par la première action de collecte.`,
      example:`## Questions

1. Ce besoin est-il déjà résolu par une solution gratuite ? 
2. Combien d’entreprises de la zone ont ce problème de façon récurrente ?
3. Quel prix est déjà accepté sur ce marché ?

| Question | Source | Méthode | Coût | Limite |
|---|---|---|---|---|
| Besoin résolu | Pages publiques | Analyse de 20 offres | Temps | Ne prouve pas l’usage |
| Récurrence | 8 entretiens | Questions ouvertes | Temps | Non représentatif |
| Prix accepté | Grilles publiques | Relevé | Aucun | Prix affiché ≠ payé |

**Limite assumée** : aucune conclusion sur le volume total du marché.

**Première action** : contacter huit entreprises de la zone pour des entretiens de vingt minutes.`
    },
    en:{
      title:'Scope a useful market research study',
      description:'Define market research that answers one decision, with sources to consult and limits to accept.',
      prompt:`Role: Market analyst delivering research that informs a decision, not a decorative report.

Objective: Scope market research for the [DECISION] decision at [BUSINESS_NAME], concerning [MARKET] and the offer [OFFER].

Input context:
- Decision to make and deadline: [DECISION]
- Current team assumptions: [ASSUMPTIONS]
- Accessible sources: [SOURCES]
- Available budget and time: [RESOURCES]

Steps:
1. Restate the decision as three questions the study must answer.
2. For each question, name the most reliable accessible source and its cost.
3. Propose a simple method: interviews, public page analysis, open sector data.
4. State the minimum sample size for an interpretable result.
5. Define what the study cannot conclude, and why.
6. Provide a one-page reporting plan.

Expected output:
- A table: question | source | method | cost | limit.
- An interview or collection plan.
- A one-page reporting template.

Verification criteria:
- Every proposed source exists or is marked as to verify.
- No market data is invented.
- Study limits are explicit before collection.

Constraints: propose no data purchase without saying so, extrapolate no tiny sample, and close with the first collection action.`,
      example:`## Questions

1. Is this need already solved by a free alternative?
2. How many businesses in the area face this problem repeatedly?
3. What price is already accepted in this market?

| Question | Source | Method | Cost | Limit |
|---|---|---|---|---|
| Need solved | Public pages | Review 20 offers | Time | Does not prove usage |
| Recurrence | 8 interviews | Open questions | Time | Not representative |
| Accepted price | Public pricing | Survey | None | Listed ≠ paid |

**Accepted limit**: no conclusion about total market size.

**First action**: contact eight local businesses for twenty-minute interviews.`
    }
  },
  {
    slug:'customer-journey-map',
    category:'business',
    subcategory:{fr:'Parcours client',en:'Customer journey'},
    difficulty:'intermediate',
    tags:{fr:['Parcours','Expérience','Points de friction'],en:['Journey','Experience','Friction']},
    compatible:['chatgpt','claude','gemini'],
    provenance:original,
    fr:{
      title:'Cartographier le parcours client réel',
      description:'Reconstituer un parcours d’achat à partir d’échanges réels, repérer les points de friction et prioriser les corrections.',
      prompt:`Rôle : Concepteur d’expérience client, chargé d’un parcours fondé sur des faits.

Objectif : Cartographier le parcours d’achat de [ENTREPRISE] pour l’offre [OFFRE], à partir des éléments [SOURCES_INTERNES].

Contexte à fournir :
- Sources disponibles : entretiens, messages, appels, analytics : [SOURCES_INTERNES]
- Étapes connues du parcours : [ETAPES]
- Plaintes ou abandons observés : [FRICTIONS]
- Canaux utilisés : [CANAUX]

Étapes :
1. Reconstruis les étapes du parcours avec, pour chacune, ce que fait le client, ce qu’il cherche et ce qu’il reçoit.
2. Pour chaque étape, cite la source qui documente l’observation ; marque « non documenté » sinon.
3. Identifie les trois frictions les plus coûteuses, en expliquant l’effet probable.
4. Propose une correction par friction, avec effort et mesure.
5. Signale les étapes où le client peut disparaître sans laisser de trace.
6. Termine par les données à collecter pour combler les zones aveugles.

Format attendu :
- Un tableau « étape | action client | attente | ce que nous faisons | source ».
- Trois frictions avec correction et mesure.
- Une liste de zones aveugles.

Critères de vérification :
- Chaque étape est reliée à une source réelle ou marquée non documentée.
- Aucune citation ni statistique n’est inventée.
- Les corrections restent réalisables avec les canaux existants.

Contraintes : ne complète pas les trous par supposition, ne propose pas d’outil payant sans nécessité, et termine par la première mesure à mettre en place.`,
      example:`## Parcours

| Étape | Action client | Attente | Ce que nous faisons | Source |
|---|---|---|---|---|
| Découverte | Cherche une solution locale | Preuve de sérieux | Page d’accueil générique | Analytics |
| Contact | Remplit un formulaire | Réponse rapide | Accusé automatique | Messages |
| Attente | Relance | Délai clair | Aucun délai annoncé | Non documenté |

**Frictions** : délai non annoncé, page d’accueil sans preuve, relance sans contexte.

**Correction prioritaire** : annoncer un délai de réponse et l’afficher sur la page de confirmation.

**Zone aveugle** : nombre de visiteurs qui quittent avant le formulaire.`
    },
    en:{
      title:'Map the real customer journey',
      description:'Reconstruct a buying journey from real interactions, spot friction points and prioritise fixes.',
      prompt:`Role: Customer experience designer responsible for a fact-based journey.

Objective: Map the buying journey for [BUSINESS_NAME] and the offer [OFFER], using [INTERNAL_SOURCES].

Input context:
- Available sources: interviews, messages, calls, analytics: [INTERNAL_SOURCES]
- Known journey stages: [STAGES]
- Observed complaints or drop-offs: [FRICTION]
- Channels used: [CHANNELS]

Steps:
1. Reconstruct the journey stages, with what the customer does, seeks and receives at each.
2. For each stage, cite the source documenting the observation; mark undocumented otherwise.
3. Identify the three costliest frictions and explain the probable effect.
4. Propose one fix per friction with effort and measure.
5. Flag the stages where a customer can disappear without leaving a trace.
6. Close with the data to collect to fill the blind spots.

Expected output:
- A table: stage | customer action | expectation | what we do | source.
- Three frictions with fix and measure.
- A list of blind spots.

Verification criteria:
- Every stage is tied to a real source or marked undocumented.
- No quote or statistic is invented.
- Fixes remain feasible with existing channels.

Constraints: fill no gap with assumption, propose no paid tool without necessity, and close with the first measurement to implement.`,
      example:`## Journey

| Stage | Customer action | Expectation | What we do | Source |
|---|---|---|---|---|
| Discovery | Looks for a local solution | Proof of competence | Generic homepage | Analytics |
| Contact | Fills a form | Fast reply | Automated acknowledgement | Messages |
| Waiting | Follows up | Clear delay | No delay stated | Undocumented |

**Frictions**: unannounced delay, homepage without proof, context-free follow-up.

**Priority fix**: state a response delay and show it on the confirmation page.

**Blind spot**: visitors who leave before the form.`
    }
  },
  {
    slug:'swot-analysis-facilitation',
    category:'business',
    subcategory:{fr:'Analyse SWOT',en:'SWOT'},
    difficulty:'beginner',
    tags:{fr:['SWOT','Analyse','Priorisation'],en:['SWOT','Analysis','Prioritisation']},
    compatible:['chatgpt','claude','gemini'],
    provenance:adapted('SWOT Analysis for Political Risk and International Relations'),
    fr:{
      title:'Animer une analyse SWOT utile',
      description:'Produire un SWOT fondé sur des faits vérifiables, puis le transformer en trois décisions concrètes plutôt qu’en tableau décoratif.',
      prompt:`Rôle : Facilitateur d’atelier stratégique, chargé de transformer un SWOT en décisions.

Objectif : Construire un SWOT pour [ENTREPRISE] dans [SECTEUR], avec les éléments fournis [ELEMENTS], et en tirer trois décisions.

Contexte à fournir :
- Faits internes observés (résultats, capacité, coûts) : [FAITS_INTERNES]
- Faits externes observés (marché, concurrence, réglementation) : [FAITS_EXTERNES]
- Objectif à 12 mois : [OBJECTIF]
- Contraintes de ressources : [RESSOURCES]

Étapes :
1. Classe chaque élément en force, faiblesse, opportunité ou menace, en citant la source.
2. Écarte les éléments vagues qui ne peuvent pas être vérifiés, et explique pourquoi.
3. Croise les éléments : quelles forces permettent de saisir quelle opportunité, quelle faiblesse rend quelle menace plus dangereuse.
4. Propose trois décisions concrètes avec responsable et échéance.
5. Indique ce qui reste incertain et comment le vérifier.
6. Termine par un indicateur de suivi par décision.

Format attendu :
- Un tableau SWOT avec une colonne « source ».
- Un tableau de croisements.
- Trois décisions avec responsable, échéance et indicateur.

Critères de vérification :
- Chaque case du SWOT est reliée à un fait fourni.
- Aucune menace ou opportunité n’est inventée pour remplir la matrice.
- Les décisions découlent des croisements, pas d’une intuition.

Contraintes : n’invente pas de données de marché, ne transforme pas une opinion en fait, et termine par la décision la plus utile à prendre cette semaine.`,
      example:`## SWOT (extrait)

| Type | Élément | Source |
|---|---|---|
| Force | Preuve de résultats documentée | Deux cas internes |
| Faiblesse | Dépendance à un seul canal | Historique des demandes |
| Opportunité | Demande locale peu servie | Observations d’entretiens |
| Menace | Concurrence sur le prix | Offres publiques |

## Croisements

- Force × Opportunité : utiliser les cas documentés pour répondre à la demande locale.
- Faiblesse × Menace : la dépendance à un canal fragilise face à la concurrence prix.

**Décisions** : publier deux cas documentés, ouvrir un second canal, mesurer la part de chaque canal.`
    },
    en:{
      title:'Facilitate a useful SWOT analysis',
      description:'Produce a SWOT grounded in verifiable facts, then turn it into three concrete decisions instead of a decorative grid.',
      prompt:`Role: Strategy workshop facilitator responsible for converting a SWOT into decisions.

Objective: Build a SWOT for [BUSINESS_NAME] in [INDUSTRY] from the supplied [ELEMENTS], and derive three decisions.

Input context:
- Observed internal facts (results, capacity, costs): [INTERNAL_FACTS]
- Observed external facts (market, competition, regulation): [EXTERNAL_FACTS]
- Twelve-month goal: [GOAL]
- Resource constraints: [RESOURCES]

Steps:
1. Classify each element as strength, weakness, opportunity or threat, citing the source.
2. Remove vague elements that cannot be verified, explaining why.
3. Cross elements: which strengths enable which opportunity, which weakness makes which threat more dangerous.
4. Propose three concrete decisions with owner and deadline.
5. State what remains uncertain and how to verify it.
6. Close with one tracking indicator per decision.

Expected output:
- A SWOT table with a source column.
- A crossing table.
- Three decisions with owner, deadline and indicator.

Verification criteria:
- Every SWOT cell maps to a supplied fact.
- No threat or opportunity is invented to fill the matrix.
- Decisions follow from the crossings, not intuition.

Constraints: invent no market data, do not turn opinion into fact, and close with the most useful decision to make this week.`,
      example:`## SWOT (extract)

| Type | Element | Source |
|---|---|---|
| Strength | Documented results | Two internal cases |
| Weakness | Dependence on one channel | Enquiry history |
| Opportunity | Underserved local demand | Interview observations |
| Threat | Price competition | Public offers |

## Crossings

- Strength × Opportunity: use documented cases to answer local demand.
- Weakness × Threat: single-channel dependence weakens us against price competition.

**Decisions**: publish two documented cases, open a second channel, measure each channel's share.`
    }
  },
  {
    slug:'lead-generation-strategy',
    category:'business',
    subcategory:{fr:'Génération de leads',en:'Lead generation'},
    difficulty:'intermediate',
    tags:{fr:['Leads','Acquisition','Plan'],en:['Leads','Acquisition','Plan']},
    compatible:['chatgpt','claude','gemini'],
    provenance:original,
    fr:{
      title:'Stratégie de génération de prospects',
      description:'Choisir deux sources de prospects réalistes, avec le contenu, le suivi et la mesure nécessaires pour savoir si elles fonctionnent.',
      prompt:`Rôle : Responsable de l’acquisition, chargé de sources mesurables plutôt que de volume espéré.

Objectif : Définir une stratégie de génération de prospects pour [ENTREPRISE], vendant [OFFRE] à [TARGET_AUDIENCE], avec [BUDGET] et [TEMPS] par semaine.

Contexte à fournir :
- Sources déjà essayées et résultats : [HISTORIQUE]
- Preuves disponibles (cas, avis, références) : [PREUVES]
- Zone et capacité de traitement : [ZONE]
- Contraintes de conformité : [CONFORMITE]

Étapes :
1. Évalue trois sources possibles selon le coût, le délai avant résultat et la capacité à traiter les demandes.
2. Recommande deux sources prioritaires et explique pourquoi les autres sont écartées maintenant.
3. Pour chaque source, décris l’actif nécessaire : page, contenu, message ou fiche.
4. Définis le suivi : qui répond, sous quel délai, avec quel script de qualification.
5. Fixe trois indicateurs et un seuil d’arrêt par source.
6. Propose un plan de quatre semaines.

Format attendu :
- Un tableau « source | coût | délai | capacité | décision ».
- Un plan d’action de quatre semaines.
- Une liste de critères d’arrêt.

Critères de vérification :
- Aucun volume de prospects ni coût par lead n’est inventé.
- Chaque source est reliée à une capacité de traitement réelle.
- Le suivi est défini avant le lancement.

Contraintes : ne recommande pas d’achat de fichiers, ne propose pas de prospection non consentie, et termine par la première action de la semaine.`,
      example:`## Sources

| Source | Coût | Délai | Capacité | Décision |
|---|---|---|---|---|
| Contenu utile + page d’offre | Temps | 4–8 semaines | Élevée | Prioritaire |
| Fiche locale optimisée | Faible | 2 semaines | Moyenne | Prioritaire |
| Publicité payante | Budget | Immédiat | Limitée | Différée |

**Suivi** : réponse sous 24 h ouvrées, script de qualification en trois questions.

**Critères d’arrêt** : aucune demande qualifiée après quatre semaines sur une source, ou coût par demande supérieur au seuil convenu.

**Première action** : publier la page d’offre et la fiche locale, puis mesurer pendant deux semaines.`
    },
    en:{
      title:'Lead generation strategy',
      description:'Choose two realistic lead sources, with the content, follow-up and measurement needed to know whether they work.',
      prompt:`Role: Acquisition lead responsible for measurable sources rather than hoped-for volume.

Objective: Define a lead generation strategy for [BUSINESS_NAME], selling [OFFER] to [TARGET_AUDIENCE], with [BUDGET] and [TIME] per week.

Input context:
- Sources already tried and results: [HISTORY]
- Available proof (cases, reviews, references): [PROOF]
- Area and handling capacity: [GEOGRAPHY]
- Compliance constraints: [COMPLIANCE]

Steps:
1. Assess three possible sources by cost, time to result and ability to handle enquiries.
2. Recommend two priority sources and explain why the others are deferred.
3. For each source, describe the required asset: page, content, message or listing.
4. Define follow-up: who replies, within what delay, with which qualification script.
5. Set three indicators and a stopping threshold per source.
6. Propose a four-week plan.

Expected output:
- A table: source | cost | timing | capacity | decision.
- A four-week action plan.
- Stopping criteria.

Verification criteria:
- No lead volume or cost per lead is invented.
- Every source maps to a real handling capacity.
- Follow-up is defined before launch.

Constraints: recommend no purchased contact lists, propose no non-consensual outreach, and close with this week's first action.`,
      example:`## Sources

| Source | Cost | Timing | Capacity | Decision |
|---|---|---|---|---|
| Useful content + offer page | Time | 4–8 weeks | High | Priority |
| Optimised local listing | Low | 2 weeks | Medium | Priority |
| Paid advertising | Budget | Immediate | Limited | Deferred |

**Follow-up**: reply within 24 working hours, three-question qualification script.

**Stopping criteria**: no qualified enquiry after four weeks on a source, or cost per enquiry above the agreed threshold.

**First action**: publish the offer page and local listing, then measure for two weeks.`
    }
  }
];
