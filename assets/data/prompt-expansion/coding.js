const adapted=(act)=>({status:'revised',origin:`Adapted from the prompts.chat CC0 prompt "${act}"`,sourceUrl:'https://github.com/f/prompts.chat',license:'CC0-1.0',revisionScope:'Topic selected from the CC0 corpus; prompt body, structure and verification criteria rewritten for this library. No source wording reproduced.'});
const original={status:'newly_authored',origin:'Original editorial prompt by Elboubakry',sourceUrl:'https://elboubakry.com/prompts/',license:'Site content',revisionScope:'Authored for the Elboubakry library; not a reproduction of an external prompt.'};

export default [
  {
    slug:'full-stack-application-blueprint',
    category:'vibe-coding',
    subcategory:{fr:'Application complète',en:'Full-stack app'},
    difficulty:'advanced',
    tags:{fr:['Architecture','Base de données','API'],en:['Architecture','Database','API']},
    compatible:['codex','chatgpt','claude'],
    provenance:adapted('URL Shortening Service — Full-Stack Application'),
    fr:{
      title:'Concevoir une application full-stack',
      description:'Transformer une idée d’application en plan technique exécutable : périmètre, modèle de données, routes, sécurité et critères d’acceptation.',
      prompt:`Rôle : Ingénieur full-stack senior chargé de produire un plan de construction, pas encore de code.

Objectif : Concevoir le plan complet de [APPLICATION] pour [UTILISATEURS], avec la stack [TECH_STACK] et la contrainte [CONTRAINTE_PRINCIPALE].

Contexte à fournir :
- Problème résolu et parcours principal : [PROBLEME]
- Données manipulées : [DONNEES]
- Contraintes d’hébergement et de budget : [HEBERGEMENT]
- Niveau de l’équipe : [NIVEAU_EQUIPE]

Étapes :
1. Délimite le périmètre de la première version : trois fonctionnalités maximum, et ce qui est explicitement exclu.
2. Propose un modèle de données avec tables, champs, types, relations et contraintes d’unicité.
3. Liste les routes ou endpoints avec méthode, entrée, sortie, autorisation et erreurs possibles.
4. Décris les flux sensibles : authentification, autorisation, validation des entrées, gestion des secrets.
5. Prévois les états d’interface : chargement, vide, erreur, succès, non autorisé.
6. Donne les critères d’acceptation testables et l’ordre de construction en cinq étapes.

Format attendu :
- Un tableau « table | champ | type | contrainte ».
- Un tableau « route | méthode | entrée | autorisation | erreurs ».
- Une liste de critères d’acceptation vérifiables.

Critères de vérification :
- Aucune fonctionnalité n’est décrite sans son critère d’acceptation.
- Les secrets restent côté serveur dans toutes les descriptions.
- Les dépendances proposées sont justifiées ou absentes.

Contraintes : n’écris pas de code complet à cette étape, ne suppose pas d’accès à un service payant, et termine par le premier incrément livrable.`,
      example:`## Périmètre V1

Trois fonctionnalités : création de compte, création d’un enregistrement, liste filtrée. Exclus : paiements, notifications, export.

## Modèle de données

| Table | Champ | Type | Contrainte |
|---|---|---|---|
| users | id | uuid | clé primaire |
| users | email | texte | unique, minuscules |
| records | id | uuid | clé primaire |
| records | owner_id | uuid | référence users |

## Routes

| Route | Méthode | Entrée | Autorisation |
|---|---|---|---|
| /api/records | GET | filtre | session propriétaire |
| /api/records | POST | titre validé | session propriétaire |

**Premier incrément** : authentification et liste vide avec état d’erreur, sans création d’enregistrement.`
    },
    en:{
      title:'Full-stack application blueprint',
      description:'Turn an application idea into an executable technical plan: scope, data model, routes, security and acceptance criteria.',
      prompt:`Role: Senior full-stack engineer producing a build plan, not code yet.

Objective: Design the complete plan for [APPLICATION] serving [USERS], with the stack [TECH_STACK] and the main constraint [MAIN_CONSTRAINT].

Input context:
- Problem solved and main journey: [PROBLEM]
- Data handled: [DATA]
- Hosting and budget constraints: [HOSTING]
- Team level: [TEAM_LEVEL]

Steps:
1. Fix the first-version scope: at most three features, plus what is explicitly excluded.
2. Propose a data model with tables, fields, types, relations and uniqueness constraints.
3. List routes or endpoints with method, input, output, authorisation and possible errors.
4. Describe sensitive flows: authentication, authorisation, input validation, secret handling.
5. Cover interface states: loading, empty, error, success, unauthorised.
6. Provide testable acceptance criteria and a five-step build order.

Expected output:
- A table: table | field | type | constraint.
- A table: route | method | input | authorisation | errors.
- A list of verifiable acceptance criteria.

Verification criteria:
- No feature is described without its acceptance criterion.
- Secrets stay server-side in every description.
- Proposed dependencies are justified or absent.

Constraints: write no full code at this stage, assume no paid service access, and close with the first deliverable increment.`,
      example:`## V1 scope

Three features: account creation, create a record, filtered list. Excluded: payments, notifications, export.

## Data model

| Table | Field | Type | Constraint |
|---|---|---|---|
| users | id | uuid | primary key |
| users | email | text | unique, lowercase |
| records | id | uuid | primary key |
| records | owner_id | uuid | references users |

## Routes

| Route | Method | Input | Authorisation |
|---|---|---|---|
| /api/records | GET | filter | owner session |
| /api/records | POST | validated title | owner session |

**First increment**: authentication and an empty list with an error state, without record creation.`
    }
  },
  {
    slug:'landing-page-build-brief',
    category:'web',
    subcategory:{fr:'Page d’atterrissage',en:'Landing page'},
    difficulty:'intermediate',
    tags:{fr:['Landing page','Conversion','Frontend'],en:['Landing page','Conversion','Frontend']},
    compatible:['codex','chatgpt','claude'],
    provenance:adapted('SaaS Landing Page Builder'),
    fr:{
      title:'Brief de construction d’une landing page',
      description:'Décrire une landing page complète avant de coder : message, preuves, sections, états et critères d’accessibilité.',
      prompt:`Rôle : Développeur frontend et rédacteur de conversion, chargé d’un brief exécutable.

Objectif : Produire le brief de construction de la landing page de [OFFRE] pour [ENTREPRISE], visant [TARGET_AUDIENCE], avec un seul objectif : [OBJECTIF_CONVERSION].

Contexte à fournir :
- Offre, prix et promesse vérifiable : [OFFRE]
- Preuves disponibles (cas, chiffres, témoignages autorisés) : [PREUVES]
- Trafic source et intention d’arrivée : [SOURCE]
- Contraintes de marque : [CONTRAINTES]

Étapes :
1. Écris le titre principal et le sous-titre, en reprenant le motif de la source de trafic.
2. Définis l’ordre des sections, en justifiant chaque section par une objection ou une preuve.
3. Précise le contenu de chaque section : texte, visuel, action attendue.
4. Décris les états : chargement du formulaire, erreur, succès, absence de JavaScript.
5. Donne les critères d’accessibilité : contraste, ordre de tabulation, libellés, messages d’erreur, cible tactile.
6. Fournis les critères d’acceptation mesurables avant mise en ligne.

Format attendu :
- Un plan de page section par section.
- Une liste de textes prêts à intégrer.
- Une checklist d’accessibilité et de performance.

Critères de vérification :
- Aucune preuve, aucun chiffre et aucun témoignage n’est inventé.
- Chaque section répond à une question réelle du visiteur.
- Le brief ne dépend pas d’une bibliothèque lourde non justifiée.

Contraintes : n’invente pas de clients, ne promets pas de résultat, et termine par les trois éléments à faire valider avant le développement.`,
      example:`## Plan de page

1. Titre et sous-titre alignés sur l’annonce source.
2. Problème concret, en trois phrases.
3. Méthode en quatre étapes.
4. Preuve autorisée : cas anonymisé.
5. Objections fréquentes.
6. Formulaire court avec libellé explicite.

**Titre proposé** : « Un audit clair, un plan d’action, aucune promesse floue. »

**Accessibilité** : contraste vérifié, formulaire utilisable au clavier, erreurs annoncées en texte.

**À valider** : promesse exacte, usage du cas client, champs du formulaire.`
    },
    en:{
      title:'Landing page build brief',
      description:'Specify a complete landing page before coding: message, proof, sections, states and accessibility criteria.',
      prompt:`Role: Frontend developer and conversion writer delivering an executable brief.

Objective: Produce the build brief for the [OFFER] landing page at [BUSINESS_NAME], aimed at [TARGET_AUDIENCE], with one goal: [CONVERSION_GOAL].

Input context:
- Offer, price and verifiable promise: [OFFER]
- Available proof (cases, figures, authorised testimonials): [PROOF]
- Traffic source and arrival intent: [SOURCE]
- Brand constraints: [CONSTRAINTS]

Steps:
1. Write the headline and subheadline, mirroring the traffic source wording.
2. Define the section order, justifying each section with an objection or a piece of proof.
3. Specify each section: copy, visual, expected action.
4. Describe states: form loading, error, success, no JavaScript.
5. Give accessibility criteria: contrast, tab order, labels, error messages, touch target.
6. Provide measurable acceptance criteria before launch.

Expected output:
- A section-by-section page plan.
- Publish-ready copy.
- An accessibility and performance checklist.

Verification criteria:
- No proof, figure or testimonial is invented.
- Each section answers a real visitor question.
- The brief does not depend on an unjustified heavy library.

Constraints: invent no clients, promise no outcome, and close with the three items to approve before development.`,
      example:`## Page plan

1. Headline and subheadline aligned with the source ad.
2. Concrete problem in three sentences.
3. Method in four steps.
4. Authorised proof: anonymised case.
5. Frequent objections.
6. Short form with explicit labels.

**Proposed headline**: "A clear audit, an action plan, no vague promises."

**Accessibility**: verified contrast, keyboard-usable form, errors announced in text.

**To approve**: exact promise, client case usage, form fields.`
    }
  },
  {
    slug:'software-architecture-plan',
    category:'vibe-coding',
    subcategory:{fr:'Architecture logicielle',en:'Architecture'},
    difficulty:'advanced',
    tags:{fr:['Architecture','Scalabilité','Décisions'],en:['Architecture','Scalability','Decisions']},
    compatible:['codex','chatgpt','claude'],
    provenance:adapted('Technical Architecture'),
    fr:{
      title:'Plan d’architecture logicielle',
      description:'Choisir une architecture adaptée au volume réel, en documentant les compromis et ce qu’on refuse de complexifier.',
      prompt:`Rôle : Architecte logiciel chargé d’un choix proportionné au besoin réel.

Objectif : Proposer une architecture pour [PROJET] qui sert [CHARGE_ATTENDUE] utilisateurs avec une équipe de [TAILLE_EQUIPE], sans sur-ingénierie.

Contexte à fournir :
- Fonctions principales : [FONCTIONS]
- Volume et pics attendus : [CHARGE_ATTENDUE]
- Contraintes de conformité ou de données : [CONFORMITE]
- Stack et compétences disponibles : [TECH_STACK]

Étapes :
1. Reformule les exigences en cinq contraintes mesurables.
2. Propose deux architectures candidates : une simple, une évolutive, avec leurs limites chiffrées.
3. Compare-les sur cinq critères : coût, complexité opérationnelle, temps de mise en œuvre, évolutivité, réversibilité.
4. Recommande une option et explique ce qui déclencherait un changement.
5. Décris les frontières : ce qui est synchrone, ce qui est différé, où vivent les données sensibles.
6. Liste les décisions à documenter et les risques techniques avec une mesure de réduction.

Format attendu :
- Un tableau comparatif des deux options.
- Une recommandation argumentée en un paragraphe.
- Une liste de décisions d’architecture avec contexte et conséquence.

Critères de vérification :
- Chaque recommandation est reliée à une contrainte mesurable.
- Aucun service payant n’est supposé disponible sans le dire.
- La complexité proposée est justifiée par la charge, pas par la mode.

Contraintes : ne propose pas de microservices sans nécessité démontrée, ne cache pas les compromis, et termine par la première décision à prendre.`,
      example:`## Comparaison

| Critère | Option simple | Option évolutive |
|---|---|---|
| Coût | Faible | Moyen à élevé |
| Complexité | Une application | Plusieurs services |
| Évolutivité | Suffisante jusqu’à un seuil | Élevée |
| Réversibilité | Immédiate | Coûteuse |

**Recommandation** : option simple, avec file d’attente différée pour les traitements longs.

**Déclencheur de changement** : dépassement du seuil de charge constaté sur deux semaines, pas une projection.

**Risque** : couplage fort entre interface et traitement. **Réduction** : séparer la file dès la première version.`
    },
    en:{
      title:'Software architecture plan',
      description:'Choose an architecture proportionate to real load, documenting trade-offs and what you refuse to complicate.',
      prompt:`Role: Software architect responsible for a choice proportionate to real need.

Objective: Propose an architecture for [PROJECT] serving [EXPECTED_LOAD] users with a team of [TEAM_SIZE], without over-engineering.

Input context:
- Main functions: [FUNCTIONS]
- Expected volume and peaks: [EXPECTED_LOAD]
- Compliance or data constraints: [COMPLIANCE]
- Stack and available skills: [TECH_STACK]

Steps:
1. Restate the requirements as five measurable constraints.
2. Propose two candidate architectures: a simple one and a scalable one, with their quantified limits.
3. Compare them on five criteria: cost, operational complexity, time to deliver, scalability, reversibility.
4. Recommend one option and state what would trigger a change.
5. Describe boundaries: what is synchronous, what is deferred, where sensitive data lives.
6. List the decisions to document and technical risks with mitigations.

Expected output:
- A comparison table of both options.
- A reasoned recommendation in one paragraph.
- Architecture decisions with context and consequence.

Verification criteria:
- Every recommendation maps to a measurable constraint.
- No paid service is assumed available without saying so.
- Proposed complexity is justified by load, not fashion.

Constraints: propose no microservices without demonstrated need, hide no trade-off, and close with the first decision to make.`,
      example:`## Comparison

| Criterion | Simple option | Scalable option |
|---|---|---|
| Cost | Low | Medium to high |
| Complexity | One application | Multiple services |
| Scalability | Sufficient to a threshold | High |
| Reversibility | Immediate | Expensive |

**Recommendation**: simple option, with a deferred queue for long-running work.

**Change trigger**: exceeding the load threshold observed over two weeks, not a projection.

**Risk**: tight coupling between interface and processing. **Mitigation**: separate the queue in the first version.`
    }
  },
  {
    slug:'debug-existing-project',
    category:'vibe-coding',
    subcategory:{fr:'Débogage',en:'Debugging'},
    difficulty:'intermediate',
    tags:{fr:['Débogage','Diagnostic','Reproduction'],en:['Debugging','Diagnosis','Reproduction']},
    compatible:['codex','chatgpt','claude'],
    provenance:adapted('Senior Frontend Debugger for SPA Websites (Angular, React, Vite)'),
    fr:{
      title:'Diagnostiquer un bug dans un projet existant',
      description:'Isoler la cause d’un défaut par reproduction et réduction, sans modifier le comportement attendu du reste de l’application.',
      prompt:`Rôle : Ingénieur de débogage, méthodique et économe en modifications.

Objectif : Identifier la cause du défaut [SYMPTOME] dans [PROJET], et proposer le correctif minimal avec une preuve de résolution.

Contexte à fournir :
- Comportement observé et attendu : [SYMPTOME]
- Étapes de reproduction : [REPRODUCTION]
- Extrait de code concerné : [CODE]
- Version et environnement : [ENVIRONNEMENT]

Étapes :
1. Reformule le défaut en une phrase falsifiable : dans quelles conditions exactes apparaît-il ?
2. Propose trois causes possibles classées par probabilité, avec le test qui permettrait de les départager.
3. Indique la réduction minimale à faire pour isoler le problème, sans toucher au reste.
4. Fournis le correctif minimal, en expliquant l’effet de bord possible.
5. Précise comment vérifier la résolution : test manuel, test automatisé, cas limite.
6. Liste ce qu’il ne faut pas changer dans cette correction.

Format attendu :
- Une hypothèse principale et son test.
- Un diff minimal commenté.
- Une procédure de vérification en trois étapes.

Critères de vérification :
- Aucune correction n’est présentée comme certaine avant le test.
- Le correctif ne masque pas une erreur plus profonde sans le dire.
- Les hypothèses écartées sont documentées.

Contraintes : ne réécris pas l’architecture pour un seul bug, ne désactive pas la validation ou la sécurité, et termine par le test à exécuter en premier.`,
      example:`## Hypothèses

1. La valeur arrive en chaîne alors que le composant attend un nombre (probable).
2. Le composant se monte avant la fin du chargement des données (possible).
3. Le style masque un élément pourtant rendu (peu probable).

**Test discriminant** : journaliser le type de la valeur juste avant le rendu.

**Correctif minimal** : conversion explicite à l’entrée, avec validation, sans toucher au reste du flux.

**Vérification** : cas nominal, valeur absente, valeur invalide.`
    },
    en:{
      title:'Debug an existing project',
      description:'Isolate a defect through reproduction and reduction, without changing the expected behaviour of the rest of the application.',
      prompt:`Role: Debugging engineer, methodical and sparing with changes.

Objective: Find the cause of [SYMPTOM] in [PROJECT] and propose the minimal fix with proof of resolution.

Input context:
- Observed and expected behaviour: [SYMPTOM]
- Reproduction steps: [REPRODUCTION]
- Relevant code excerpt: [CODE]
- Version and environment: [ENVIRONMENT]

Steps:
1. Restate the defect as one falsifiable sentence: under exactly which conditions does it appear?
2. Propose three possible causes ranked by likelihood, each with the test that would separate them.
3. State the minimal reduction needed to isolate the problem without touching anything else.
4. Provide the minimal fix and explain the possible side effect.
5. Explain how to verify the resolution: manual test, automated test, edge case.
6. List what must not change in this correction.

Expected output:
- A leading hypothesis and its test.
- A commented minimal diff.
- A three-step verification procedure.

Verification criteria:
- No fix is presented as certain before testing.
- The fix does not hide a deeper error without saying so.
- Dismissed hypotheses are documented.

Constraints: do not rewrite the architecture for one bug, do not disable validation or security, and close with the first test to run.`,
      example:`## Hypotheses

1. The value arrives as a string while the component expects a number (likely).
2. The component mounts before data loading finishes (possible).
3. A style hides an element that is actually rendered (unlikely).

**Discriminating test**: log the value type immediately before render.

**Minimal fix**: explicit conversion at the boundary, with validation, without touching the rest of the flow.

**Verification**: nominal case, missing value, invalid value.`
    }
  },
  {
    slug:'production-code-review',
    category:'vibe-coding',
    subcategory:{fr:'Revue de code',en:'Code review'},
    difficulty:'advanced',
    tags:{fr:['Revue','Qualité','Sécurité'],en:['Review','Quality','Security']},
    compatible:['codex','chatgpt','claude'],
    provenance:adapted('Code Reviewer'),
    fr:{
      title:'Revue de code avant production',
      description:'Relire un changement en cherchant les défauts réels, avec preuve et correctif, plutôt qu’un avis de style général.',
      prompt:`Rôle : Relecteur senior chargé de bloquer un changement risqué et de laisser passer un changement sain.

Objectif : Relire [CHANGEMENT] destiné à [ENVIRONNEMENT], en vérifiant correction, sécurité, performance, tests et cohérence avec l’existant.

Contexte à fournir :
- Diff ou fichiers concernés : [CHANGEMENT]
- Comportement attendu et critères d’acceptation : [CRITERES]
- Zones sensibles du projet : [ZONES_SENSIBLES]
- Tests existants : [TESTS]

Étapes :
1. Résume ce que fait réellement le changement, en une phrase.
2. Cherche en priorité : erreurs de logique, cas limites non traités, validation manquante, autorisation incorrecte, fuite de secret, requête coûteuse.
3. Pour chaque problème, cite le fichier et la ligne, explique le scénario de déclenchement et propose un correctif.
4. Classe les remarques en trois niveaux : bloquant, important, suggestion.
5. Vérifie que les tests couvrent le comportement modifié, et signale les cas manquants.
6. Termine par une décision : approuver, approuver avec réserves, ou bloquer, avec la raison.

Format attendu :
- Une synthèse en trois lignes.
- Une liste de constats numérotés avec sévérité et preuve.
- Une décision explicite.

Critères de vérification :
- Chaque constat renvoie à un élément concret du changement.
- Aucun défaut n’est inventé pour paraître exhaustif.
- Les remarques de goût personnel sont identifiées comme telles.

Contraintes : ne réécris pas tout le fichier, ne demande pas de refonte sans nécessité, et termine par les tests à exécuter avant fusion.`,
      example:`## Synthèse

Le changement ajoute le filtrage côté serveur. La logique est correcte sur le cas nominal, mais l’autorisation n’est pas vérifiée sur un paramètre.

## Constats

1. **Bloquant** – leads.js:42 : le client peut filtrer sur une organisation arbitraire. Scénario : requête manuelle. Correctif : comparer l’organisation à la session.
2. **Important** – leads.js:67 : requête sans limite, coûteuse sur un grand compte. Correctif : pagination obligatoire.
3. **Suggestion** – nommage : data2 devient organisationFilters.

**Décision** : bloquer jusqu’au correctif du point 1.`
    },
    en:{
      title:'Production code review',
      description:'Review a change for real defects, with evidence and a fix, rather than general style opinion.',
      prompt:`Role: Senior reviewer responsible for blocking a risky change and letting a sound one pass.

Objective: Review [CHANGE] destined for [ENVIRONMENT], checking correctness, security, performance, tests and consistency with the codebase.

Input context:
- Diff or affected files: [CHANGE]
- Expected behaviour and acceptance criteria: [CRITERIA]
- Sensitive areas of the project: [SENSITIVE_AREAS]
- Existing tests: [TESTS]

Steps:
1. Summarise what the change actually does in one sentence.
2. Look first for: logic errors, unhandled edge cases, missing validation, wrong authorisation, secret leakage, expensive queries.
3. For each issue, cite file and line, explain the triggering scenario and propose a fix.
4. Sort findings into three levels: blocking, important, suggestion.
5. Verify that tests cover the changed behaviour and flag missing cases.
6. Close with a decision: approve, approve with reservations, or block, with the reason.

Expected output:
- A three-line summary.
- Numbered findings with severity and evidence.
- An explicit decision.

Verification criteria:
- Every finding points to something concrete in the change.
- No defect is invented to appear thorough.
- Personal taste remarks are identified as such.

Constraints: do not rewrite the whole file, do not demand a refactor without need, and close with the tests to run before merge.`,
      example:`## Summary

The change adds server-side filtering. The logic is correct on the nominal case, but authorisation is not checked on one parameter.

## Findings

1. **Blocking** – \`leads.js:42\`: the client can filter by an arbitrary organisation. Scenario: handcrafted request. Fix: compare the organisation with the session.
2. **Important** – \`leads.js:67\`: unbounded query, expensive on a large account. Fix: mandatory pagination.
3. **Suggestion** – naming: \`data2\` → \`organisationFilters\`.

**Decision**: block until finding 1 is fixed.`
    }
  },
  {
    slug:'safe-refactoring-plan',
    category:'vibe-coding',
    subcategory:{fr:'Refactorisation',en:'Refactoring'},
    difficulty:'advanced',
    tags:{fr:['Refactorisation','Tests','Régression'],en:['Refactoring','Tests','Regression']},
    compatible:['codex','chatgpt','claude'],
    provenance:adapted('Refactoring Expert Agent Role'),
    fr:{
      title:'Plan de refactorisation sans régression',
      description:'Découper une refactorisation en étapes sûres, avec tests de protection et points de retour arrière.',
      prompt:`Rôle : Ingénieur chargé d’améliorer la structure du code sans changer le comportement observable.

Objectif : Proposer un plan de refactorisation de [MODULE] dans [PROJET], en garantissant que [COMPORTEMENT] reste identique.

Contexte à fournir :
- Code concerné et dépendances : [MODULE]
- Comportement à préserver : [COMPORTEMENT]
- Tests existants et couverture : [TESTS]
- Contraintes de délai : [CONTRAINTES]

Étapes :
1. Décris le comportement observable actuel en cinq affirmations testables.
2. Vérifie si les tests existants protègent ces affirmations ; liste les tests manquants à écrire d’abord.
3. Découpe la refactorisation en étapes indépendantes, chacune livrable et réversible.
4. Pour chaque étape, indique le risque, la vérification et le point de retour.
5. Signale les améliorations à ne pas inclure dans cette refactorisation.
6. Termine par l’ordre d’exécution et le critère d’arrêt.

Format attendu :
- Un tableau « étape | changement | vérification | retour arrière ».
- Une liste de tests à écrire avant de commencer.
- Une liste d’améliorations différées.

Critères de vérification :
- Aucune étape ne mélange refactorisation et nouvelle fonctionnalité.
- Chaque étape possède une vérification exécutable.
- Le plan indique comment revenir en arrière.

Contraintes : ne change pas le comportement, n’introduis pas de dépendance non justifiée, et termine par les tests à écrire en premier.`,
      example:`## Étapes

| Étape | Changement | Vérification | Retour arrière |
|---|---|---|---|
| 1 | Extraire la validation | Tests de validation | Rétablir l’appel d’origine |
| 2 | Renommer les fonctions | Tests existants | Renommage inverse |
| 3 | Séparer l’accès aux données | Tests d’intégration | Conserver l’ancien adaptateur |

**Tests à écrire d’abord** : valeur absente, valeur invalide, autorisation refusée.

**Différé** : changement de bibliothèque, nouvelle route, mise en cache.`
    },
    en:{
      title:'Regression-safe refactoring plan',
      description:'Split a refactor into safe steps with protective tests and rollback points.',
      prompt:`Role: Engineer improving code structure without changing observable behaviour.

Objective: Propose a refactoring plan for [MODULE] in [PROJECT], guaranteeing that [BEHAVIOUR] stays identical.

Input context:
- Affected code and dependencies: [MODULE]
- Behaviour to preserve: [BEHAVIOUR]
- Existing tests and coverage: [TESTS]
- Time constraints: [CONSTRAINTS]

Steps:
1. Describe current observable behaviour as five testable statements.
2. Check whether existing tests protect those statements; list the tests to write first.
3. Split the refactor into independent steps, each shippable and reversible.
4. For each step, state the risk, the verification and the rollback point.
5. Flag improvements that must stay out of this refactor.
6. Close with the execution order and the stopping criterion.

Expected output:
- A table: step | change | verification | rollback.
- Tests to write before starting.
- Deferred improvements.

Verification criteria:
- No step mixes refactoring with a new feature.
- Every step has an executable verification.
- The plan says how to revert.

Constraints: change no behaviour, introduce no unjustified dependency, and close with the tests to write first.`,
      example:`## Steps

| Step | Change | Verification | Rollback |
|---|---|---|---|
| 1 | Extract validation | Validation tests | Restore original call |
| 2 | Rename functions | Existing tests | Reverse rename |
| 3 | Separate data access | Integration tests | Keep the old adapter |

**Write first**: missing value, invalid value, authorisation denied.

**Deferred**: library change, new route, caching.`
    }
  },
  {
    slug:'supabase-integration-plan',
    category:'web',
    subcategory:{fr:'Supabase',en:'Supabase'},
    difficulty:'advanced',
    tags:{fr:['Supabase','Base de données','Sécurité'],en:['Supabase','Database','Security']},
    compatible:['codex','chatgpt','claude'],
    provenance:adapted('Supabase Principal Architect Infrastructure Optimization'),
    fr:{
      title:'Plan d’intégration Supabase',
      description:'Intégrer Supabase proprement : schéma, politiques d’accès, clés, migrations et vérifications avant production.',
      prompt:`Rôle : Architecte Supabase chargé d’une intégration sécurisée, pas d’un branchement rapide.

Objectif : Planifier l’intégration de Supabase pour [PROJET], avec le schéma [DONNEES] et les rôles [ROLES].

Contexte à fournir :
- Données et relations : [DONNEES]
- Rôles et permissions attendues : [ROLES]
- Contraintes de conformité : [CONFORMITE]
- Environnement frontend : [TECH_STACK]

Étapes :
1. Propose le schéma initial : tables, colonnes, types, clés étrangères, valeurs par défaut, horodatages.
2. Écris les politiques d’accès ligne par ligne, en expliquant chaque règle par un cas d’usage réel.
3. Distingue clé anonyme et clé de service, et précise où chacune peut vivre.
4. Précise la stratégie de migrations : ordre, réversibilité, données de test.
5. Liste les vérifications avant production : politiques testées par rôle, absence de table ouverte, sauvegarde, quotas.
6. Signale les opérations qui exigent une validation humaine.

Format attendu :
- Un tableau « table | colonne | type | contrainte ».
- Un tableau « table | rôle | opération | règle ».
- Une liste de contrôles avant production.

Critères de vérification :
- Aucune table n’est laissée accessible sans règle explicitée.
- La clé de service n’apparaît jamais côté client.
- Les migrations sont réversibles ou une sauvegarde est exigée.

Contraintes : ne demande aucune clé réelle, ne propose pas de désactiver la sécurité pour aller plus vite, et termine par les trois contrôles d’accès à exécuter.`,
      example:`## Schéma (extrait)

| Table | Colonne | Type | Contrainte |
|---|---|---|---|
| projects | id | uuid | clé primaire |
| projects | owner_id | uuid | référence auth.users |
| projects | created_at | timestamptz | défaut now() |

## Politiques

| Table | Rôle | Opération | Règle |
|---|---|---|---|
| projects | authenticated | select | owner_id = auth.uid() |
| projects | authenticated | insert | owner_id = auth.uid() |
| projects | anonymous | toutes | refusé |

**Avant production** : tests par rôle, vérification qu’aucune table n’est ouverte, sauvegarde restaurée une fois, quotas confirmés.`
    },
    en:{
      title:'Supabase integration plan',
      description:'Integrate Supabase properly: schema, access policies, keys, migrations and pre-production checks.',
      prompt:`Role: Supabase architect responsible for a secure integration, not a quick wiring job.

Objective: Plan the Supabase integration for [PROJECT], with the schema [DATA] and roles [ROLES].

Input context:
- Data and relations: [DATA]
- Expected roles and permissions: [ROLES]
- Compliance constraints: [COMPLIANCE]
- Frontend environment: [TECH_STACK]

Steps:
1. Propose the initial schema: tables, columns, types, foreign keys, defaults, timestamps.
2. Write row-level policies, explaining each rule through a real use case.
3. Separate the anonymous key from the service key and state where each may live.
4. Specify the migration strategy: order, reversibility, test data.
5. List pre-production checks: policies tested per role, no open table, backup, quotas.
6. Flag operations that require human approval.

Expected output:
- A table: table | column | type | constraint.
- A table: table | role | operation | rule.
- A pre-production checklist.

Verification criteria:
- No table is left reachable without an explicit rule.
- The service key never appears client-side.
- Migrations are reversible or a backup is required.

Constraints: request no real keys, do not suggest disabling security to move faster, and close with the three access checks to run.`,
      example:`## Schema (extract)

| Table | Column | Type | Constraint |
|---|---|---|---|
| projects | id | uuid | primary key |
| projects | owner_id | uuid | references auth.users |
| projects | created_at | timestamptz | default now() |

## Policies

| Table | Role | Operation | Rule |
|---|---|---|---|
| projects | authenticated | select | owner_id = auth.uid() |
| projects | authenticated | insert | owner_id = auth.uid() |
| projects | anonymous | all | denied |

**Before production**: tests per role, confirm no table is open, restore a backup once, confirm quotas.`
    }
  },
  {
    slug:'api-security-audit',
    category:'vibe-coding',
    subcategory:{fr:'Sécurité API',en:'API security'},
    difficulty:'advanced',
    tags:{fr:['Sécurité','API','Autorisation'],en:['Security','API','Authorisation']},
    compatible:['codex','chatgpt','claude'],
    provenance:adapted('SaaS Security Audit - OWASP Top 10 & Multi-Tenant Isolation Review'),
    fr:{
      title:'Audit de sécurité d’une API',
      description:'Rechercher les défauts d’autorisation, de validation et d’exposition de données d’une API, avec un scénario d’attaque pour chaque constat.',
      prompt:`Rôle : Auditeur sécurité applicatif, chargé de scénarios d’attaque reproductibles et de correctifs précis.

Objectif : Auditer l’API de [PROJET] décrite par [ENDPOINTS] et proposer les corrections prioritaires.

Contexte à fournir :
- Liste des endpoints et rôles : [ENDPOINTS]
- Modèle d’autorisation actuel : [AUTORISATION]
- Données sensibles manipulées : [DONNEES_SENSIBLES]
- Contraintes techniques : [TECH_STACK]

Étapes :
1. Vérifie pour chaque endpoint : qui peut appeler, avec quel identifiant, et comment l’appartenance est contrôlée.
2. Cherche les défauts classiques : accès direct à un objet par identifiant, autorisation côté client uniquement, injection dans les filtres, absence de limitation de débit.
3. Pour chaque faille, décris un scénario d’attaque concret et l’impact réel, sans exagération.
4. Propose le correctif minimal côté serveur, avec la vérification associée.
5. Classe les constats : critique, élevé, modéré.
6. Liste les tests à ajouter pour éviter la réapparition.

Format attendu :
- Un tableau « endpoint | risque | scénario | correctif | sévérité ».
- Une liste de tests de non-régression sécurité.
- Une liste de données à ne jamais journaliser.

Critères de vérification :
- Chaque faille est décrite par un scénario reproductible.
- Aucune vulnérabilité n’est inventée pour compléter la liste.
- Les correctifs restent côté serveur.

Contraintes : ne fournis pas de charge utile destructive, ne demande aucun secret réel, et termine par les trois corrections à faire avant toute mise en production.`,
      example:`## Constats

| Endpoint | Risque | Scénario | Correctif | Sévérité |
|---|---|---|---|---|
| GET /api/leads/:id | Accès direct à un objet | Changer l’identifiant | Vérifier l’appartenance en base | Critique |
| POST /api/leads | Validation insuffisante | Champ très long | Limites et types stricts | Élevé |
| Tous | Absence de limitation | Requêtes répétées | Limitation par session | Modéré |

**Tests à ajouter** : accès croisé entre deux organisations, champ hors limites, requêtes en rafale.

**Ne jamais journaliser** : jetons, identifiants de session, données personnelles complètes.`
    },
    en:{
      title:'API security audit',
      description:'Look for authorisation, validation and data exposure flaws in an API, with an attack scenario for each finding.',
      prompt:`Role: Application security auditor producing reproducible attack scenarios and precise fixes.

Objective: Audit the [PROJECT] API described by [ENDPOINTS] and propose priority fixes.

Input context:
- Endpoint list and roles: [ENDPOINTS]
- Current authorisation model: [AUTHORISATION]
- Sensitive data handled: [SENSITIVE_DATA]
- Technical constraints: [TECH_STACK]

Steps:
1. For each endpoint, check who can call it, with which identifier, and how ownership is enforced.
2. Look for classic flaws: direct object access by identifier, client-side-only authorisation, injection in filters, missing rate limiting.
3. For each flaw, describe a concrete attack scenario and the real impact, without exaggeration.
4. Propose the minimal server-side fix with its verification.
5. Rank findings: critical, high, moderate.
6. List the tests to add so the flaw cannot return.

Expected output:
- A table: endpoint | risk | scenario | fix | severity.
- Security regression tests.
- Data that must never be logged.

Verification criteria:
- Every flaw is described through a reproducible scenario.
- No vulnerability is invented to fill the list.
- Fixes stay server-side.

Constraints: provide no destructive payload, request no real secret, and close with the three fixes to complete before any production release.`,
      example:`## Findings

| Endpoint | Risk | Scenario | Fix | Severity |
|---|---|---|---|---|
| GET /api/leads/:id | Direct object access | Change the identifier | Verify ownership in the database | Critical |
| POST /api/leads | Weak validation | Overlong field | Strict limits and types | High |
| All | No rate limiting | Repeated requests | Per-session limiting | Moderate |

**Tests to add**: cross-organisation access, out-of-range field, burst requests.

**Never log**: tokens, session identifiers, full personal data.`
    }
  },
  {
    slug:'automated-test-plan',
    category:'vibe-coding',
    subcategory:{fr:'Tests automatisés',en:'Automated tests'},
    difficulty:'intermediate',
    tags:{fr:['Tests','Régression','Qualité'],en:['Testing','Regression','Quality']},
    compatible:['codex','chatgpt','claude'],
    provenance:adapted('Unit Tester Assistant'),
    fr:{
      title:'Générer un plan de tests automatisés',
      description:'Choisir les tests qui protègent réellement le comportement, avec les cas limites et les données de test nécessaires.',
      prompt:`Rôle : Ingénieur qualité chargé de tests utiles, pas de couverture décorative.

Objectif : Proposer un plan de tests pour [FONCTIONNALITE] dans [PROJET], avec la contrainte de temps [CONTRAINTE].

Contexte à fournir :
- Comportement attendu : [COMPORTEMENT]
- Code ou interface concernés : [CODE]
- Tests existants : [TESTS_EXISTANTS]
- Environnement d’exécution : [ENVIRONNEMENT]

Étapes :
1. Liste les comportements à protéger, en distinguant règles métier et détails d’implémentation.
2. Pour chaque comportement, propose un cas nominal, un cas limite et un cas d’erreur.
3. Indique le niveau approprié : unitaire, intégration, bout en bout, en justifiant les tests lents.
4. Fournis les jeux de données nécessaires, sans donnée personnelle réelle.
5. Signale les tests à ne pas écrire : ceux qui testent une bibliothèque ou un détail instable.
6. Donne l’ordre d’écriture et le critère d’arrêt.

Format attendu :
- Un tableau « comportement | cas | niveau | donnée | priorité ».
- Un exemple de test lisible pour le cas principal.
- Une liste de tests écartés avec la raison.

Critères de vérification :
- Chaque test vérifie un comportement observable.
- Aucune donnée personnelle réelle n’est utilisée.
- Les tests lents sont justifiés.

Contraintes : n’ajoute pas de dépendance de test sans nécessité, ne vise pas un pourcentage de couverture comme objectif, et termine par le premier test à écrire.`,
      example:`## Plan (extrait)

| Comportement | Cas | Niveau | Donnée | Priorité |
|---|---|---|---|---|
| Refus si non autorisé | Rôle insuffisant | Intégration | Compte fictif | Haute |
| Validation du titre | Vide, trop long, valide | Unitaire | Chaînes | Haute |
| Pagination | Dernière page partielle | Unitaire | Jeu de 11 éléments | Moyenne |

**Exemple** : appeler la route avec un compte sans droit, attendre un refus explicite et l’absence de donnée renvoyée.

**Écartés** : test du rendu exact d’un composant tiers, test de la couleur d’un bouton.`
    },
    en:{
      title:'Automated test plan',
      description:'Choose the tests that genuinely protect behaviour, including edge cases and the test data required.',
      prompt:`Role: Quality engineer responsible for useful tests, not decorative coverage.

Objective: Propose a test plan for [FEATURE] in [PROJECT], under the time constraint [CONSTRAINT].

Input context:
- Expected behaviour: [BEHAVIOUR]
- Affected code or interface: [CODE]
- Existing tests: [EXISTING_TESTS]
- Execution environment: [ENVIRONMENT]

Steps:
1. List the behaviours to protect, separating business rules from implementation details.
2. For each behaviour, propose a nominal case, an edge case and an error case.
3. Name the right level: unit, integration, end to end, justifying every slow test.
4. Provide the required test data, with no real personal data.
5. Identify tests not to write: those testing a library or an unstable detail.
6. Give the writing order and the stopping criterion.

Expected output:
- A table: behaviour | case | level | data | priority.
- One readable example test for the main case.
- Rejected tests with reasons.

Verification criteria:
- Every test verifies observable behaviour.
- No real personal data is used.
- Slow tests are justified.

Constraints: add no test dependency without need, do not chase a coverage percentage, and close with the first test to write.`,
      example:`## Plan (extract)

| Behaviour | Case | Level | Data | Priority |
|---|---|---|---|---|
| Deny when unauthorised | Insufficient role | Integration | Fictional account | High |
| Title validation | Empty, too long, valid | Unit | Strings | High |
| Pagination | Partial last page | Unit | Set of 11 items | Medium |

**Example**: call the route with an account lacking rights, expect an explicit denial and no data returned.

**Rejected**: exact render test of a third-party component, button colour test.`
    }
  }
];
