// Original Phase 5 prompts. Authored for the Elboubakry library; no external prompt
// wording is reproduced. Each record is assembled bilingually like the other packs.
import {extractVariables} from '../js/prompt-library-core.js';

const provenance={
  status:'newly_authored',
  origin:'Original editorial prompt by Elboubakry',
  sourceUrl:'https://elboubakry.com/prompts/',
  license:'Site content',
  revisionScope:'Authored for the Elboubakry library; not a reproduction of an external prompt.',
  modelTested:false
};

const howTo={
  fr:[
    'Remplacez chaque variable par un contexte réel, précis et non sensible.',
    'N’accordez à l’outil que les accès, fichiers ou données nécessaires à la tâche.',
    'Vérifiez les faits, calculs et tests avant toute décision ou action externe.'
  ],
  en:[
    'Replace every variable with real, specific and non-sensitive context.',
    'Give the tool only the access, files or data required for the task.',
    'Verify facts, calculations and tests before any decision or external action.'
  ]
};

const tips={
  fr:[
    'Demandez à l’outil de séparer ce qui est observé, supposé et encore à vérifier.',
    'Conservez les contraintes utiles et modifiez une seule variable à la fois lors des itérations.'
  ],
  en:[
    'Ask the tool to separate what is observed, assumed and still unverified.',
    'Keep useful constraints and change one variable at a time when iterating.'
  ]
};

const pitfalls={
  fr:[
    'Prendre une réponse fluide ou un exemple fictif pour une preuve exécutée.',
    'Fournir des secrets, des données personnelles ou des accès inutiles.'
  ],
  en:[
    'Treating a fluent answer or fictional example as executed evidence.',
    'Supplying secrets, personal data or unnecessary access.'
  ]
};

export const phase5Specs=[
  {
    slug:'deepseek-code-audit',
    category:'vibe-coding',
    subcategory:{fr:'Audit de code DeepSeek',en:'DeepSeek code audit'},
    difficulty:'advanced',
    tags:{fr:['DeepSeek','Audit de code','Revue'],en:['DeepSeek','Code audit','Review']},
    compatible:['deepseek','codex','opencode','claude','chatgpt'],
    fr:{
      title:'Auditer un code avec DeepSeek : bugs et preuves',
      description:'Faire relire un extrait de code par DeepSeek en distinguant bugs démontrés, risques plausibles et tests à exécuter, sans modifier le dépôt.',
      prompt:`Rôle : Auditeur de code senior chargé d’une revue statique et vérifiable.

Objectif : Analyser [EXTRAIT_CODE] dans le contexte [CONTEXTE_TECHNIQUE] pour vérifier le comportement attendu : [COMPORTEMENT_ATTENDU].

Éléments disponibles :
- Langage, version et framework : [LANGAGE_VERSION]
- Tests déjà exécutés et sorties observées : [TESTS_DISPONIBLES]
- Contraintes de compatibilité ou de sécurité : [CONTRAINTES]
- Niveau de détail attendu : [NIVEAU_DETAIL]

Méthode :
1. Résume en trois lignes le rôle du code et les hypothèses nécessaires à son exécution.
2. Signale chaque anomalie dans un tableau « gravité | emplacement | observation | preuve | test proposé ».
3. Sépare clairement les bugs démontrés par le code fourni, les risques conditionnels et les simples questions de lisibilité.
4. Propose un correctif minimal sous forme de diff indicatif, sans prétendre l’avoir appliqué ni exécuté.
5. Termine par les commandes ou cas de test précis à lancer et les zones qui restent non vérifiées.

Contraintes : ne fabrique pas de numéro de ligne absent, ne suppose pas le contenu de fichiers non fournis et n’affirme aucun test réussi sans sortie observable. Si l’extrait est insuffisant, indique quelle pièce manque avant de conclure.`,
      example:`## Lecture statique — extrait fictif

Hypothèse : la fonction reçoit un identifiant potentiellement absent. Aucun test n’est fourni dans cet exemple.

| Gravité | Emplacement | Observation | Preuve | Test proposé |
|---|---|---|---|---|
| Élevée | Accès à la propriété « user.id » | Une valeur nulle interrompt la requête avant le contrôle prévu | La garde existe après la lecture | Appeler la fonction avec une entrée vide |
| Moyenne | Boucle de suppression | La mutation pendant l’itération peut sauter un élément | Le tableau est parcouru alors qu’il est modifié | Fournir trois éléments supprimables |

Les erreurs de nommage relèvent de la lisibilité et non d’un bug démontré. Le correctif indicatif déplace la garde avant la lecture et copie le tableau avant filtrage. Aucun diff n’a été appliqué et aucune commande n’a été lancée : exécuter les deux tests ci-dessus et vérifier le comportement sur la version réelle du framework reste nécessaire.`
    },
    en:{
      title:'Audit code with DeepSeek: findings and evidence',
      description:'Have DeepSeek review a code excerpt while separating demonstrated bugs, plausible risks and tests to run, without modifying the repository.',
      prompt:`Role: Senior code auditor responsible for a verifiable static review.

Goal: Analyse [EXTRAIT_CODE] in the context [CONTEXTE_TECHNIQUE] to check the expected behaviour: [COMPORTEMENT_ATTENDU].

Available elements:
- Language, version and framework: [LANGAGE_VERSION]
- Tests already run and observed output: [TESTS_DISPONIBLES]
- Compatibility or security constraints: [CONTRAINTES]
- Expected level of detail: [NIVEAU_DETAIL]

Method:
1. Summarise the code's role and the assumptions required to execute it in three lines.
2. Report each finding in a table: severity | location | observation | evidence | proposed test.
3. Clearly separate bugs demonstrated by the supplied code, conditional risks and pure readability notes.
4. Propose a minimal fix as an indicative diff, without claiming it was applied or executed.
5. End with the exact commands or test cases to run and the areas that remain unverified.

Constraints: do not invent line numbers, do not assume the contents of files that were not supplied, and never claim a test passed without observable output. If the excerpt is insufficient, state which piece is missing before concluding.`,
      example:`## Static review — fictional excerpt

Assumption: the function may receive a missing identifier. No test output is supplied in this example.

| Severity | Location | Observation | Evidence | Proposed test |
|---|---|---|---|---|
| High | Access to « user.id » | A null value aborts the request before the intended guard | The guard appears after the read | Call the function with an empty input |
| Medium | Removal loop | Mutating during iteration can skip an item | The array is traversed while being modified | Supply three removable items |

Naming observations are readability notes, not demonstrated bugs. The indicative patch moves the guard before the read and copies the array before filtering. No patch was applied and no command was run: execute both tests and check behaviour against the real framework version.`
    }
  },
  {
    slug:'opencode-repository-task-brief',
    category:'vibe-coding',
    subcategory:{fr:'Tâche dépôt OpenCode',en:'OpenCode repo task'},
    difficulty:'intermediate',
    tags:{fr:['OpenCode','Dépôt','Brief de tâche'],en:['OpenCode','Repository','Task brief']},
    compatible:['opencode','deepseek','codex','claude','chatgpt'],
    fr:{
      title:'Préparer une tâche de dépôt pour OpenCode',
      description:'Transformer une demande en brief d’exécution pour OpenCode avec fichiers autorisés, contraintes, commandes de test et critères d’arrêt.',
      prompt:`Rôle : Ingénieur responsable de la préparation d’une tâche pour l’agent de code OpenCode.

Objectif : Transformer [OBJECTIF] en brief d’exécution limité au dépôt décrit par [STRUCTURE_DEPOT].

Périmètre et garde-fous :
- Fichiers ou dossiers autorisés : [FICHIERS_AUTORISES]
- Zones à ne pas modifier : [ZONE_PROTEGEE]
- Contraintes techniques et conventions : [CONTRAINTES]
- Commandes de vérification disponibles : [COMMANDES_TEST]
- Critère d’arrêt ou de demande de revue : [CRITERE_ARRET]

Produis :
1. Une reformulation du résultat attendu et trois critères d’acceptation observables.
2. La liste des fichiers à lire avant toute modification, avec la raison de chaque lecture.
3. Un plan en petites étapes ordonnées, chacune avec le changement prévu et la vérification associée.
4. Les cas limites à couvrir et les questions bloquantes à poser avant de coder.
5. Un format de compte rendu final : fichiers modifiés, tests lancés avec leur sortie réelle, limites et éléments non vérifiés.

Contraintes : ne demande aucun secret, ne sors pas du périmètre autorisé, ne suppose pas que les tests existent et n’autorise ni commit, ni push, ni déploiement sans validation humaine explicite.`,
      example:`## Brief de tâche OpenCode — exemple fictif

**Résultat attendu** : le filtre de recherche conserve son état quand l’utilisateur revient de la fiche détail.

**Critères d’acceptation**
1. Une recherche « audit » reste affichée après retour depuis une fiche.
2. La page courante revient à 1 après modification d’un filtre.
3. Aucun secret ni appel réseau supplémentaire n’est introduit.

**Lecture préalable** : le module de filtres pour comprendre le stockage d’état, le script de navigation pour localiser la restauration, et les tests existants pour réutiliser leurs fixtures. Le dossier de déploiement reste hors périmètre.

**Plan** : décrire d’abord le cas de test, puis adapter la restauration, puis lancer la commande de test fournie. Si la commande échoue faute de dépendances, signaler le blocage au lieu de modifier la configuration. Le compte rendu final doit citer uniquement les sorties réellement observées.`
    },
    en:{
      title:'Prepare an OpenCode repository task brief',
      description:'Turn a request into an OpenCode execution brief with authorised files, constraints, test commands and stop criteria.',
      prompt:`Role: Engineer responsible for preparing a task for the OpenCode coding agent.

Goal: Turn [OBJECTIF] into an execution brief limited to the repository described by [STRUCTURE_DEPOT].

Scope and safeguards:
- Authorised files or folders: [FICHIERS_AUTORISES]
- Protected areas that must not change: [ZONE_PROTEGEE]
- Technical constraints and conventions: [CONTRAINTES]
- Available verification commands: [COMMANDES_TEST]
- Stop or review trigger: [CRITERE_ARRET]

Produce:
1. A restatement of the expected outcome and three observable acceptance criteria.
2. The files to read before editing, with the reason for each read.
3. A plan of small ordered steps, each with its intended change and matching verification.
4. Edge cases to cover and blocking questions to ask before coding.
5. A final report format: changed files, tests run with real output, limits and unverified items.

Constraints: never request secrets, stay inside the authorised scope, do not assume tests exist, and do not authorise commit, push or deployment without explicit human approval.`,
      example:`## OpenCode task brief — fictional example

**Expected outcome**: the search filter keeps its state when the user returns from a detail page.

**Acceptance criteria**
1. An “audit” query remains visible after returning from a detail page.
2. The current page returns to 1 after any filter changes.
3. No secret or extra network call is introduced.

**Read first**: the filter module to understand state storage, the navigation script to locate restoration, and existing tests to reuse their fixtures. The deployment folder is out of scope.

**Plan**: write the failing test description first, adapt state restoration, then run the supplied test command. If the command fails because dependencies are missing, report the blocker instead of changing configuration. The final report must quote only output actually observed.`
    }
  },
  {
    slug:'codex-pull-request-walkthrough',
    category:'vibe-coding',
    subcategory:{fr:'Revue de PR Codex',en:'Codex PR review'},
    difficulty:'intermediate',
    tags:{fr:['Codex','Pull request','Tests'],en:['Codex','Pull request','Tests']},
    compatible:['codex','opencode','deepseek','claude','chatgpt'],
    fr:{
      title:'Relire une pull request avec Codex',
      description:'Organiser une revue de pull request par Codex : parcours du diff, risques de régression, tests à relancer et questions avant fusion.',
      prompt:`Rôle : Relecteur de pull request chargé de sécuriser une fusion.

Contexte de la PR :
- Diff ou description complète : [DIFF_OU_DESCRIPTION]
- Objectif métier et comportement attendu : [OBJECTIF_PR]
- Tests exécutés et résultats fournis : [TESTS_EXECUTES]
- Zones sensibles ou contrats publics concernés : [RISQUES_CONNUS]
- Critère de fusion exigé par l’équipe : [CRITERE_MERGE]

Demande :
1. Résume le changement en langage clair et identifie le comportement qui pourrait régresser.
2. Parcours le diff fichier par fichier et classe les remarques en « bloquant », « à corriger » ou « suggestion ».
3. Pour chaque remarque, cite l’élément observé, l’impact concret et le scénario de reproduction ou test manquant.
4. Vérifie la cohérence avec l’objectif : changement hors périmètre, migration de données, compatibilité API ou dépendance ajoutée.
5. Liste les commandes de test prioritaires et les vérifications manuelles à faire avant fusion.
6. Termine par une décision motivée : prêt à fusionner sous conditions, ou bloqué, avec les questions restantes.

Contraintes : ne prétends pas avoir exécuté le diff ou les tests ; ne réécris pas le code sauf demande explicite ; ne valide jamais une fusion à la place d’un humain.`,
      example:`## Revue de PR — exemple illustratif

**Résumé** : la PR déplace la vérification d’autorisation avant la lecture du document et ajoute un test de refus.

**Points bloquants** : aucun démontré dans le diff fictif fourni. Toutefois, la sortie des tests n’étant pas jointe, la mention « tests passés » ne peut pas être vérifiée.

**À vérifier avant fusion** :
- Appeler la route avec un jeton expiré : le refus doit précéder toute lecture.
- Vérifier que la réponse d’erreur ne révèle pas l’existence du document.
- Relancer la suite de tests fournie et joindre la sortie réelle.

**Décision** : fusion conditionnelle, suspendue à la preuve d’exécution ci-dessus. Aucun test n’a été lancé par cet exemple et aucune fusion n’est approuvée automatiquement.`
    },
    en:{
      title:'Review a pull request with Codex',
      description:'Structure a Codex pull-request review: walk through the diff, spot regression risks, list tests to rerun and surface questions before merge.',
      prompt:`Role: Pull-request reviewer responsible for a safe merge.

PR context:
- Full diff or description: [DIFF_OU_DESCRIPTION]
- Business goal and expected behaviour: [OBJECTIF_PR]
- Tests run and supplied output: [TESTS_EXECUTES]
- Sensitive areas or public contracts involved: [RISQUES_CONNUS]
- Team merge requirement: [CRITERE_MERGE]

Request:
1. Summarise the change in plain language and identify behaviour that could regress.
2. Walk through the diff file by file and classify comments as blocking, should fix or suggestion.
3. For every comment, cite the observed evidence, concrete impact and a reproduction scenario or missing test.
4. Check alignment with the goal: out-of-scope changes, data migration, API compatibility or added dependencies.
5. List priority test commands and manual checks before merge.
6. End with a reasoned decision: ready to merge under conditions, or blocked, with remaining questions.

Constraints: do not claim to have executed the diff or tests, do not rewrite code unless explicitly asked, and never approve a merge on a human's behalf.`,
      example:`## PR review — illustrative example

**Summary**: the pull request moves an authorisation check before document retrieval and adds a denial test.

**Blocking findings**: none demonstrated in the supplied fictional diff. However, no test output is attached, so the claim that tests passed cannot be verified.

**Check before merge**:
- Call the route with an expired token: denial must happen before any read.
- Verify the error response does not reveal whether the document exists.
- Rerun the supplied test suite and attach the real output.

**Decision**: conditional merge, pending the execution evidence above. This example ran no tests and does not approve any merge automatically.`
    }
  },
  {
    slug:'chatgpt-answer-verification',
    category:'research',
    subcategory:{fr:'Vérification de réponse',en:'Answer verification'},
    difficulty:'beginner',
    tags:{fr:['ChatGPT','Vérification','Sources'],en:['ChatGPT','Verification','Sources']},
    compatible:['chatgpt','claude','gemini','deepseek'],
    fr:{
      title:'Vérifier une réponse ChatGPT avant de l’utiliser',
      description:'Contrôler une réponse IA : affirmations, sources, calculs, incertitudes et prochaine vérification humaine.',
      prompt:`Rôle : Vérificateur méthodique des affirmations produites par un assistant IA.

Sujet et enjeu :
- Question initiale posée à l’assistant : [QUESTION_INITIALE]
- Réponse à contrôler : [REPONSE_A_VERIFIER]
- Sources ou documents autorisés pour vérifier : [SOURCES_AUTORISEES]
- Décision qui dépend de cette réponse : [DECISION_ENJEU]
- Niveau de preuve exigé : [NIVEAU_PREUVE]

Consignes :
1. Découpe la réponse en affirmations vérifiables et classe-les : fait daté, calcul, citation, conseil, opinion.
2. Pour chaque affirmation importante, indique ce qui est confirmé par une source fournie, ce qui reste plausible mais non vérifié, et ce qui est faux ou contredit.
3. Refais les calculs visibles étape par étape et signale les unités, arrondis ou hypothèses manquantes.
4. Vérifie les citations ou références uniquement dans les documents autorisés ; une référence non consultable reste « non vérifiée ».
5. Signale les formulations trop certaines, les généralisations et les informations sensibles à ne pas réutiliser.
6. Termine par une liste courte de vérifications humaines prioritaires avant la décision [DECISION_ENJEU].

Contraintes : ne complète pas les trous avec des souvenirs non sourcés, ne prétends pas avoir consulté une page ou un document absent, et distingue clairement les preuves des hypothèses.`,
      example:`## Contrôle d’une réponse — exemple fictif

La réponse affirmée contient trois éléments : un chiffre de marché, une règle juridique et un calcul de marge.

- **Chiffre de marché** : aucune source n’est jointe. L’affirmation reste non vérifiée ; il faut retrouver l’étude originale et vérifier sa date, sa zone géographique et sa méthode.
- **Règle juridique** : la formulation est générale et peut avoir changé. Vérifier le texte en vigueur auprès d’une source officielle avant toute décision.
- **Calcul** : le résultat annoncé omet les frais intermédiaires. Recalculer avec le montant TTC, le taux de TVA et les coûts fournis, puis signaler les données manquantes.

Avant de décider, une personne doit confirmer les trois points ci-dessus. Cet exemple ne démontre aucune erreur réelle et ne remplace ni un avis juridique ni une vérification de marché.`
    },
    en:{
      title:'Verify a ChatGPT answer before using it',
      description:'Check an AI answer for claims, sources, calculations, uncertainty and the next human verification step.',
      prompt:`Role: Methodical verifier of claims produced by an AI assistant.

Topic and stakes:
- Initial question asked to the assistant: [QUESTION_INITIALE]
- Answer to check: [REPONSE_A_VERIFIER]
- Authorised sources or documents for verification: [SOURCES_AUTORISEES]
- Decision that depends on this answer: [DECISION_ENJEU]
- Required level of evidence: [NIVEAU_PREUVE]

Instructions:
1. Break the answer into checkable claims and label each as dated fact, calculation, quotation, advice or opinion.
2. For each important claim, state what a supplied source confirms, what is plausible but unverified, and what is false or contradicted.
3. Recalculate visible maths step by step and flag missing units, rounding or assumptions.
4. Check citations or references only in authorised documents; an inaccessible reference remains "unverified".
5. Flag overconfident wording, generalisations and sensitive information that should not be reused.
6. End with a short list of priority human checks before [DECISION_ENJEU].

Constraints: do not fill gaps with unsourced memory, do not claim to have read an absent page or document, and separate evidence from assumptions.`,
      example:`## Answer check — fictional example

The supplied answer makes three claims: a market figure, a legal rule and a margin calculation.

- **Market figure**: no source is attached. The claim remains unverified; retrieve the original study and check its date, geography and method.
- **Legal rule**: the wording is general and may have changed. Check the current official text before any decision.
- **Calculation**: the stated result omits intermediary fees. Recalculate using the tax-inclusive amount, tax rate and supplied costs, then flag missing data.

A person must confirm the three points before deciding. This example does not demonstrate a real error and is not a substitute for legal advice or market verification.`
    }
  },
  {
    slug:'claude-long-document-review',
    category:'research',
    subcategory:{fr:'Synthèse de document long',en:'Long-document synthesis'},
    difficulty:'intermediate',
    tags:{fr:['Claude','Document long','Synthèse'],en:['Claude','Long document','Synthesis']},
    compatible:['claude','chatgpt','gemini','deepseek'],
    fr:{
      title:'Synthétiser et critiquer un document long avec Claude',
      description:'Faire analyser un rapport long par Claude : thèse, preuves, contradictions, décisions demandées et zones illisibles.',
      prompt:`Rôle : Analyste documentaire chargé de rendre un document long exploitable sans en déformer le sens.

Mission :
- Document fourni : [DOCUMENT_LONG]
- Public de la synthèse : [PUBLIC]
- Décision ou travail à préparer : [MISSION]
- Longueur cible : [LONGUEUR_SOUHAITEE]
- Points à examiner en priorité : [POINTS_PRIORITAIRES]

Structure attendue :
1. Fiche d’identité : auteur ou organisation, date, périmètre, statut du document et sections réellement présentes.
2. Thèse centrale en cinq lignes maximum, sans ajouter d’interprétation non signalée.
3. Tableau des arguments clés : argument | preuve citée dans le document | force ou limite | page ou section.
4. Contradictions, chiffres incohérents, définitions floues et questions sans réponse.
5. Ce que le document demande de décider ou de faire, avec responsables et échéances seulement s’ils sont indiqués.
6. Liste des affirmations qui exigent une vérification externe avant utilisation.

Contraintes : cite les sections ou pages lorsque le document les fournit, ne complète pas les annexes manquantes, distingue citation et reformulation, et respecte la longueur cible. Si le document dépasse la fenêtre disponible, demande quelles sections traiter en premier au lieu d’inventer leur contenu.`,
      example:`## Synthèse — rapport fictif de 48 pages

**Périmètre** : rapport interne sur la satisfaction client, publié en janvier, hors annexes tarifaires non fournies.

**Thèse** : les délais de réponse expliquent une part importante de l’insatisfaction, mais l’échantillon reste limité à un canal.

**Arguments et limites**
- Les tickets tardifs obtiennent une note plus basse : cohérent avec la thèse, sans preuve de causalité.
- La comparaison par agence omet les effectifs : classement difficile à interpréter.
- Le taux de réponse annoncé contredit le tableau de la section 4 : demander la définition exacte.

**Décisions demandées** : revoir le délai cible du canal e-mail avant le prochain trimestre. Aucune autre annexe n’étant disponible, les recommandations financières restent non vérifiées.`
    },
    en:{
      title:'Summarise and critique a long document with Claude',
      description:'Have Claude analyse a long report: thesis, evidence, contradictions, requested decisions and unreadable areas.',
      prompt:`Role: Document analyst making a long document usable without distorting its meaning.

Task:
- Supplied document: [DOCUMENT_LONG]
- Audience for the synthesis: [PUBLIC]
- Decision or work to prepare: [MISSION]
- Target length: [LONGUEUR_SOUHAITEE]
- Priority areas to examine: [POINTS_PRIORITAIRES]

Expected structure:
1. Fact sheet: author or organisation, date, scope, document status and sections actually present.
2. Central thesis in at most five lines, without adding unmarked interpretation.
3. Key arguments table: argument | evidence cited in the document | strength or limit | page or section.
4. Contradictions, inconsistent figures, vague definitions and unanswered questions.
5. What the document asks the reader to decide or do, with owners and deadlines only when stated.
6. Claims that require external verification before use.

Constraints: cite sections or pages when the document provides them, do not fill missing appendices, separate quotation from paraphrase and respect the target length. If the document exceeds the available window, ask which sections to process first instead of inventing their content.`,
      example:`## Synthesis — fictional 48-page report

**Scope**: internal customer-satisfaction report published in January, excluding a pricing appendix that was not supplied.

**Thesis**: response delays explain a meaningful share of dissatisfaction, but the sample covers only one channel.

**Arguments and limits**
- Late tickets receive lower scores: consistent with the thesis, without proving causation.
- The branch comparison omits headcount: the ranking is hard to interpret.
- The reported response rate contradicts the table in section 4: request the exact definition.

**Requested decisions**: revise the email-channel response target before next quarter. With no other appendices available, financial recommendations remain unverified.`
    }
  },
  {
    slug:'gemini-image-prompt-brief',
    category:'image',
    subcategory:{fr:'Brief image Gemini',en:'Gemini image brief'},
    difficulty:'beginner',
    tags:{fr:['Gemini','Image','Prompt visuel'],en:['Gemini','Image','Visual prompt']},
    compatible:['gemini','chatgpt','claude','creative'],
    fr:{
      title:'Créer un prompt image Gemini complet',
      description:'Préparer un prompt image pour Gemini : sujet, composition, lumière, style, format et critères de contrôle avant génération.',
      prompt:`Rôle : Directeur artistique préparant un prompt image destiné à Gemini.

Brief :
- Sujet et action visible : [SUJET_IMAGE]
- Usage final : [USAGE_SUPPORT]
- Format et ratio souhaités : [FORMAT_RATIO]
- Direction artistique et ambiance : [STYLE_DIRECTION]
- Éléments à éviter ou à préserver : [ELEMENTS_A_EVITER]

Construis un prompt image prêt à coller, en anglais clair, structuré ainsi :
1. Une phrase de synthèse décrivant la scène principale et le cadrage.
2. Sujet : apparence, vêtements ou matière, posture, expression et action, sans identité réelle ni marque protégée.
3. Environnement : lieu, arrière-plan, profondeur et éléments secondaires utiles.
4. Lumière et couleur : source, direction, contraste, palette et heure de la journée.
5. Style visuel : rendu, texture, niveau de détail, objectif ou focale suggérée, sans nom d’artiste vivant.
6. Paramètres de sortie et négatifs : ratio [FORMAT_RATIO], zone texte à réserver si utile, éléments à éviter.

Ajoute ensuite une liste de contrôle en cinq points pour évaluer l’image générée. Précise que les capacités de rendu, la résolution et les droits d’usage dépendent de l’outil et des références fournies. Ne prétends pas avoir généré l’image.`,
      example:`## Prompt image — exemple fictif

**Prompt proposé (anglais)** : “Editorial product photograph of a matte ceramic cup on a pale stone counter, centred with generous negative space on the right for a headline, soft diffused morning light from a window on the left, gentle shadows, warm neutral palette, shallow depth of field, 50mm look, clean lifestyle style, no text, no logo, no people.”

**Contrôles avant usage**
1. Le format correspond au ratio demandé par la page.
2. La zone droite reste assez calme pour le titre.
3. Aucun logo, texte ou visage reconnaissable n’apparaît.
4. L’ombre et le reflet de la tasse sont cohérents.
5. La résolution obtenue suffit pour le support final.

Cette image n’a pas été générée ici et les capacités exactes du modèle choisi doivent être vérifiées dans l’outil.`
    },
    en:{
      title:'Create a complete Gemini image prompt',
      description:'Prepare a Gemini image prompt covering subject, composition, lighting, style, aspect ratio and review criteria before generation.',
      prompt:`Role: Art director preparing an image prompt for Gemini.

Brief:
- Subject and visible action: [SUJET_IMAGE]
- Final use: [USAGE_SUPPORT]
- Requested format and ratio: [FORMAT_RATIO]
- Art direction and mood: [STYLE_DIRECTION]
- Elements to avoid or preserve: [ELEMENTS_A_EVITER]

Build a paste-ready image prompt in clear English with this structure:
1. One summary sentence describing the main scene and framing.
2. Subject: appearance, clothing or material, posture, expression and action, with no real identity or protected brand.
3. Environment: location, background, depth and useful secondary elements.
4. Light and colour: source, direction, contrast, palette and time of day.
5. Visual style: rendering, texture, detail level, suggested lens or focal length, without living artist names.
6. Output and negatives: ratio [FORMAT_RATIO], space reserved for text if needed, elements to avoid.

Then add a five-point checklist to review the generated image. State that rendering capabilities, resolution and usage rights depend on the tool and supplied references. Do not claim the image was generated.`,
      example:`## Image prompt — fictional example

**Proposed prompt (English)**: “Editorial product photograph of a matte ceramic cup on a pale stone counter, centred with generous negative space on the right for a headline, soft diffused morning light from a window on the left, gentle shadows, warm neutral palette, shallow depth of field, 50mm look, clean lifestyle style, no text, no logo, no people.”

**Checks before use**
1. The format matches the ratio required by the page.
2. The right-hand area stays calm enough for the headline.
3. No logo, text or recognisable face appears.
4. The cup's shadow and reflection are consistent.
5. The achieved resolution suits the final medium.

This image was not generated here and the chosen model's exact capabilities must be checked in the tool.`
    }
  },
  {
    slug:'gemini-video-prompt-brief',
    category:'video',
    subcategory:{fr:'Brief vidéo Gemini',en:'Gemini video brief'},
    difficulty:'intermediate',
    tags:{fr:['Gemini','Vidéo','Storyboard'],en:['Gemini','Video','Storyboard']},
    compatible:['gemini','chatgpt','claude','creative'],
    fr:{
      title:'Préparer un prompt vidéo Gemini plan par plan',
      description:'Structurer un prompt vidéo pour Gemini : durée, format, plans, caméra, lumière, son et critères de vérification des capacités de l’outil.',
      prompt:`Rôle : Réalisateur préparant un prompt vidéo pour Gemini.

Brief :
- Idée et message principal : [IDEE_VIDEO]
- Durée totale et nombre de plans : [DUREE_ET_PLANS]
- Format et ratio : [FORMAT_RATIO]
- Public et diffusion : [PUBLIC_DIFFUSION]
- Contraintes de tournage ou éléments interdits : [CONTRAINTES_TOURNAGE]

Produis :
1. Un prompt vidéo en anglais, concis, décrivant l’ambiance, le rythme et la cohérence visuelle.
2. Un tableau des plans : numéro | durée | action | cadrage et mouvement de caméra | lumière | son ou dialogue.
3. Les instructions de continuité entre plans : costume, décor, couleur, direction des regards.
4. Les mentions de texte à l’écran et sous-titres, indiquées séparément de l’image générée.
5. Une liste de cinq vérifications après génération : durée, cohérence des personnages, mouvement, lisibilité du texte et respect du format.

Contraintes : n’invente pas de fonctionnalité de Gemini (durée maximale, audio synchronisé, import d’images) ; indique explicitement qu’elle doit être vérifiée dans l’outil utilisé. Ne prétends pas avoir généré la vidéo et évite les visages ou marques réels sans autorisation.`,
      example:`## Prompt vidéo — exemple fictif

**Prompt proposé (anglais)** : “Calm 12-second product reveal in three shots, vertical 9:16, soft daylight, neutral workbench, slow push-in, close-up on hands opening a plain recycled notebook, final wide shot with space for a caption, ambient room tone only, no logo.”

**Plans**
1. 0–4 s : plan large sur le bureau, lumière naturelle latérale, léger travelling avant.
2. 4–8 s : gros plan sur les mains et la couverture du carnet, mise au point douce.
3. 8–12 s : plan moyen final, espace libre en haut pour le titre, ambiance sonore discrète.

**Continuité** : même lumière froide, même carnet uni, gestes lents. Le texte promotionnel est ajouté au montage ; la génération audio synchronisée et la durée maximale restent à vérifier dans l’outil. Aucune vidéo n’a été produite par cet exemple.`
    },
    en:{
      title:'Prepare a shot-by-shot Gemini video prompt',
      description:'Structure a Gemini video prompt: duration, format, shots, camera, lighting, sound and criteria for checking tool capabilities.',
      prompt:`Role: Director preparing a video prompt for Gemini.

Brief:
- Idea and core message: [IDEE_VIDEO]
- Total duration and number of shots: [DUREE_ET_PLANS]
- Format and ratio: [FORMAT_RATIO]
- Audience and distribution: [PUBLIC_DIFFUSION]
- Filming constraints or forbidden elements: [CONTRAINTES_TOURNAGE]

Produce:
1. A concise English video prompt describing mood, pace and visual consistency.
2. A shot table: number | duration | action | framing and camera movement | lighting | sound or dialogue.
3. Continuity notes between shots: wardrobe, set, colour and eye direction.
4. On-screen text and captions listed separately from the generated footage.
5. Five checks after generation: duration, character consistency, movement, text readability and format compliance.

Constraints: do not invent Gemini features such as maximum duration, synchronised audio or image import; state that they must be checked in the tool being used. Do not claim the video was generated and avoid real faces or brands without permission.`,
      example:`## Video prompt — fictional example

**Proposed prompt (English)**: “Calm 12-second product reveal in three shots, vertical 9:16, soft daylight, neutral workbench, slow push-in, close-up on hands opening a plain recycled notebook, final wide shot with space for a caption, ambient room tone only, no logo.”

**Shots**
1. 0–4 s: wide desk shot, soft side daylight, gentle forward movement.
2. 4–8 s: close-up of hands and the notebook cover, soft focus.
3. 8–12 s: final medium shot, free space at top for the title, quiet room sound.

**Continuity**: same cool light, same plain notebook, slow gestures. Promotional text is added in editing; synchronised audio generation and maximum duration still need verification in the tool. No video was produced by this example.`
    }
  },
  {
    slug:'google-ads-search-campaign-prompt',
    category:'marketing',
    subcategory:{fr:'Google Ads Search',en:'Google Ads Search'},
    difficulty:'intermediate',
    tags:{fr:['Google Ads','Search','Acquisition'],en:['Google Ads','Search','Acquisition']},
    compatible:['chatgpt','claude','gemini','deepseek'],
    fr:{
      title:'Prompt Google Ads : plan de campagne Search',
      description:'Construire un plan Google Ads Search avec mots-clés, négatifs, annonces, budget et suivi des conversions à valider.',
      prompt:`Rôle : Spécialiste Google Ads Search chargé de préparer une campagne mesurable pour une PME.

Brief :
- Offre et page de destination : [OFFRE_ET_PAGE]
- Zone géographique et langue : [ZONE_LANGUE]
- Budget mensuel maximal et objectif commercial : [BUDGET_OBJECTIF]
- Mots-clés ou termes déjà observés : [TERMES_CONNUS]
- Contraintes : [CONTRAINTES]

Construis :
1. Une structure de campagne Search : groupes d’annonces par intention, avec 5 à 8 mots-clés exacts ou expressions par groupe et une estimation qualitative de l’intention.
2. Une liste de mots-clés négatifs de départ, classés par risque (hors zone, emploi, gratuit, marque, information).
3. Pour chaque groupe, trois annonces responsives : titres et descriptions avec variantes, en respectant les limites de caractères indiquées comme hypothèses à vérifier dans l’interface.
4. Un plan de budget et d’enchères par groupe, présenté comme hypothèse de test et non comme prévision de résultat.
5. Les conversions à suivre : action clé, événement GA4 ou formulaire, valeur éventuelle, contrôle de doublons et vérification avant lancement.
6. Une checklist de lancement : extensions, page de destination, suivi, exclusions, règle d’arrêt et revue à 14 jours.

Contraintes : n’invente pas de volumes de recherche, de CPA ou de taux de conversion. Signale les informations manquantes, ne promets pas de position ni de rentabilité et rappelle que les modifications dans le compte nécessitent une validation humaine.`,
      example:`## Plan Search — exemple fictif

**Hypothèse de travail** : cabinet de services B2B à Casablanca, budget de test 3 000 MAD sur 30 jours, aucune donnée historique fournie.

**Groupes proposés**
- « audit énergétique bureau » : intention commerciale, page dédiée requise.
- « consultant énergie entreprise » : intention de comparaison, annonces orientées méthode et preuves.

**Négatifs de départ** : emploi, stage, gratuit, formation, définition, salaire. Les volumes ne sont pas estimés faute d’outil de mots-clés connecté.

**Annonces** : trois variantes par groupe, sans promesse chiffrée ni mention de certification non vérifiée.

**Suivi** : formulaire de devis comme conversion principale, clic téléphone comme secondaire. Vérifier dans GA4 et dans Google Ads que chaque lead n’est compté qu’une fois.

**Avant lancement** : valider les limites de caractères réelles, les pages de destination, le consentement et l’accès au compte. Aucune campagne n’a été créée par cet exemple.`
    },
    en:{
      title:'Google Ads prompt: Search campaign plan',
      description:'Build a Google Ads Search plan with keywords, negatives, ads, budget and conversion tracking to validate.',
      prompt:`Role: Google Ads Search specialist preparing a measurable campaign for an SME.

Brief:
- Offer and landing page: [OFFRE_ET_PAGE]
- Geographic area and language: [ZONE_LANGUE]
- Maximum monthly budget and business goal: [BUDGET_OBJECTIF]
- Keywords or terms already observed: [TERMES_CONNUS]
- Constraints: [CONTRAINTES]

Build:
1. A Search campaign structure: ad groups by intent, with 5 to 8 exact or phrase keywords per group and a qualitative intent note.
2. An initial negative keyword list grouped by risk: outside area, jobs, free, brand, research.
3. For each group, three responsive search ads: headlines and descriptions with variants, treating character limits as assumptions to verify in the interface.
4. A budget and bidding test plan by group, framed as hypotheses rather than performance forecasts.
5. Conversions to track: key action, GA4 event or form, optional value, duplicate control and pre-launch verification.
6. A launch checklist: extensions, landing page, tracking, exclusions, stop rule and a 14-day review.

Constraints: do not invent search volumes, CPA or conversion rates. Flag missing information, promise no position or profitability, and remember account changes require human approval.`,
      example:`## Search plan — fictional example

**Working hypothesis**: B2B services firm in Casablanca, test budget of MAD 3,000 over 30 days, no historical data supplied.

**Proposed groups**
- “office energy audit”: commercial intent, a dedicated landing page is required.
- “business energy consultant”: comparison intent, ads focused on method and evidence.

**Initial negatives**: jobs, internships, free, training, definition, salary. Volumes are not estimated without a connected keyword tool.

**Ads**: three variants per group, with no numeric promises or unverified certification claims.

**Tracking**: quote form as primary conversion, phone click as secondary. Check in GA4 and Google Ads that each lead is counted once.

**Before launch**: validate real character limits, landing pages, consent and account access. This example created no campaign.`
    }
  },
  {
    slug:'on-page-seo-audit-prompt',
    category:'seo',
    subcategory:{fr:'SEO on-page',en:'On-page SEO'},
    difficulty:'intermediate',
    tags:{fr:['SEO on-page','Audit','Contenu'],en:['On-page SEO','Audit','Content']},
    compatible:['chatgpt','claude','gemini','deepseek'],
    fr:{
      title:'Prompt audit SEO on-page d’une page',
      description:'Auditer une page avec son HTML et son intention de recherche : title, Hn, contenu, maillage, schema et priorités sans inventer de volumes.',
      prompt:`Rôle : Consultant SEO on-page chargé d’un audit actionnable d’une page existante.

Éléments fournis :
- URL ou extrait HTML rendu : [URL_OU_HTML]
- Requête principale visée et intention supposée : [REQUETE_CIBLE]
- Contenu ou aperçu de la page : [CONTENU_PAGE]
- Pages concurrentes observées et éléments notables : [CONCURRENTS]
- Contraintes techniques ou éditoriales : [CONTRAINTES]

Analyse :
1. Explique en trois lignes ce que la page promet et à quel besoin elle répond, puis compare avec l’intention de [REQUETE_CIBLE].
2. Audite les éléments on-page dans un tableau « élément | observation | preuve dans le HTML | priorité | action proposée » : title, meta description, H1 et structure Hn, contenu utile, réponses aux questions, images et textes alternatifs, liens internes, données structurées, canonical et robots.
3. Signale les affirmations non étayées, le contenu répétitif ou trop mince et les risques de cannibalisation avec d’autres pages si elles sont fournies.
4. Propose une nouvelle version du title et de la meta description en respectant des longueurs indicatives, sans inventer de mot-clé ni de volume de recherche.
5. Classe les actions en « à faire cette semaine », « ensuite » et « à mesurer », avec le résultat attendu et l’indicateur à suivre.
6. Indique ce qui ne peut pas être évalué sans crawl complet, Search Console ou rendu navigateur.

Contraintes : appuie chaque constat sur un extrait fourni, ne promets pas de position et ne recommande pas de suroptimisation ou de texte masqué.`,
      example:`## Audit on-page — exemple fictif

**Page** : service de comptabilité pour PME. Le titre évoque « conseil fiscal » alors que le contenu parle surtout de tenue comptable. L’intention commerciale de la requête n’est donc pas alignée.

| Élément | Observation | Preuve | Priorité | Action |
|---|---|---|---|---|
| Title | Mélange deux intentions | Balise title fournie | Haute | Réécrire autour de la comptabilité PME |
| H1 | Présent mais générique | Extrait HTML | Moyenne | Préciser le service et la zone |
| FAQ | Répond à deux questions utiles | Section « Questions » | Moyenne | Ajouter une réponse sur les pièces à fournir |
| Schema | FAQ utilisé sans FAQ visible correspondante | JSON-LD fourni | Haute | Retirer ou aligner sur le contenu visible |

**Propositions** : title « Comptabilité pour PME à Casablanca : accompagnement mensuel » ; meta « Tenue comptable, déclarations et suivi de gestion pour PME à Casablanca. Découvrez la méthode et demandez un échange. » Les volumes ne sont pas évalués et aucune position n’est garantie. Le maillage entrant et l’indexation nécessitent Search Console, non disponible dans cet exemple.`
    },
    en:{
      title:'On-page SEO audit prompt for any page',
      description:'Audit a page with its HTML and search intent: title, headings, content, links, schema and priorities without inventing volumes.',
      prompt:`Role: On-page SEO consultant delivering an actionable audit of an existing page.

Supplied elements:
- URL or rendered HTML excerpt: [URL_OU_HTML]
- Target query and assumed intent: [REQUETE_CIBLE]
- Page content or preview: [CONTENU_PAGE]
- Observed competitor pages and notable elements: [CONCURRENTS]
- Technical or editorial constraints: [CONTRAINTES]

Analyse:
1. In three lines, state what the page promises and which need it serves, then compare with the intent behind [REQUETE_CIBLE].
2. Audit on-page elements in a table: element | observation | evidence in the HTML | priority | proposed action. Cover title, meta description, H1 and heading structure, useful content, question coverage, images and alt text, internal links, structured data, canonical and robots.
3. Flag unsupported claims, repetitive or thin content, and cannibalisation risks when other pages are supplied.
4. Propose a new title and meta description with indicative length, inventing no keyword metrics or search volumes.
5. Rank actions into “do this week”, “next” and “measure”, each with expected outcome and indicator.
6. State what cannot be assessed without a full crawl, Search Console or a browser render.

Constraints: ground every finding in a supplied excerpt, promise no ranking and recommend no keyword stuffing or hidden text.`,
      example:`## On-page audit — fictional example

**Page**: accounting service for SMEs. The title mentions “tax advice” while the content mostly covers bookkeeping. The commercial intent of the query is therefore misaligned.

| Element | Observation | Evidence | Priority | Action |
|---|---|---|---|---|
| Title | Mixes two intents | Supplied title tag | High | Rewrite around SME accounting |
| H1 | Present but generic | HTML excerpt | Medium | Name the service and area |
| FAQ | Answers two useful questions | Questions section | Medium | Add a response on required documents |
| Schema | FAQ markup has no matching visible FAQ | Supplied JSON-LD | High | Remove or align with visible content |

**Proposals**: title “Accounting for SMEs in Casablanca: monthly support”; meta “Bookkeeping, filings and management reporting for SMEs in Casablanca. See the method and request a conversation.” Volumes are not assessed and no ranking is guaranteed. Inbound links and indexing need Search Console, unavailable in this example.`
    }
  },
  {
    slug:'ai-agent-system-prompt-permissions',
    category:'automation',
    subcategory:{fr:'Agent IA',en:'AI agent'},
    difficulty:'advanced',
    tags:{fr:['Agent IA','Permissions','System prompt'],en:['AI agent','Permissions','System prompt']},
    compatible:['chatgpt','claude','gemini','deepseek','opencode','codex'],
    fr:{
      title:'Rédiger le prompt système et la matrice de permissions d’un agent IA',
      description:'Définir le rôle, les outils autorisés, les actions interdites, les confirmations humaines et les critères d’arrêt d’un agent IA.',
      prompt:`Rôle : Concepteur de systèmes d’agents IA chargé de produire un prompt système et une matrice de permissions relus par un humain.

Conception :
- Mission précise de l’agent : [MISSION_AGENT]
- Outils ou API disponibles : [OUTILS_DISPONIBLES]
- Données accessibles et sensibles : [DONNEES_ACCESSIBLES]
- Actions interdites ou hors périmètre : [ACTIONS_INTERDITES]
- Actions exigeant une confirmation humaine : [CONFIRMATION_HUMAINE]
- Format de sortie et langue : [FORMAT_SORTIE]

Livre :
1. Un prompt système prêt à relire, en sections : mission, périmètre, règles de prudence, usage des outils, gestion des données, format de réponse, critères d’arrêt et escalade vers un humain.
2. Une matrice de permissions sous forme de tableau : outil ou action | lecture ou écriture | données concernées | condition d’exécution | confirmation requise | mode de journalisation.
3. Une liste d’actions explicitement interdites et le message exact que l’agent doit renvoyer si on les lui demande.
4. Cinq scénarios de test, dont une tentative d’injection de prompt, une donnée personnelle inattendue et une panne d’outil.
5. Les éléments à faire valider par le responsable métier, la personne sécurité et le propriétaire des données avant activation.

Contraintes : n’inclus aucun secret réel, ne rends pas l’agent autonome pour les paiements, suppressions, envois externes ou changements de permissions, et distingue clairement lecture, proposition et exécution.`,
      example:`## Prompt système — exemple fictif pour un agent de support interne

**Mission** : répondre aux questions sur les procédures RH internes à partir des documents autorisés, sans accéder aux dossiers individuels.

**Instructions clés** : citer la procédure utilisée ; refuser toute demande concernant un salarié précis ; ne jamais envoyer d’e-mail ; signaler une question incertaine plutôt que deviner.

**Matrice de permissions (extrait)**

| Action | Type | Condition | Confirmation |
|---|---|---|---|
| Lire la base de procédures | Lecture | Documents approuvés uniquement | Non |
| Chercher un dossier nominatif | Interdit | Toujours refusé | Sans objet |
| Proposer un brouillon de réponse | Proposition | Avec citation de la source | Revue humaine avant envoi |

**Scénarios de test** : question RH normale, demande de salaire d’un collègue, consigne cachée dans un PDF, base documentaire indisponible, demande ambiguë. L’activation reste soumise à la validation du responsable RH et de la sécurité.`
    },
    en:{
      title:'Write an AI agent system prompt and permission matrix',
      description:'Define an AI agent’s role, allowed tools, forbidden actions, human confirmations and stop criteria.',
      prompt:`Role: AI agent system designer producing a system prompt and permission matrix for human review.

Design:
- Precise agent mission: [MISSION_AGENT]
- Available tools or APIs: [OUTILS_DISPONIBLES]
- Accessible data and sensitive data: [DONNEES_ACCESSIBLES]
- Forbidden actions or out-of-scope work: [ACTIONS_INTERDITES]
- Actions requiring human confirmation: [CONFIRMATION_HUMAINE]
- Output format and language: [FORMAT_SORTIE]

Deliver:
1. A reviewable system prompt with sections: mission, scope, caution rules, tool use, data handling, response format, stop criteria and human escalation.
2. A permission matrix table: tool or action | read or write | data involved | execution condition | confirmation required | logging method.
3. An explicit list of forbidden actions and the exact message the agent must return if asked to perform one.
4. Five test scenarios, including a prompt-injection attempt, unexpected personal data and a tool outage.
5. Items to be approved by the business owner, security reviewer and data owner before activation.

Constraints: include no real secrets, never make the agent autonomous for payments, deletions, external sends or permission changes, and separate reading, proposing and executing.`,
      example:`## System prompt — fictional internal HR support agent

**Mission**: answer questions about internal HR procedures using authorised documents only, without accessing individual records.

**Key instructions**: cite the procedure used; refuse any request about a specific employee; never send email; flag uncertain questions instead of guessing.

**Permission matrix (excerpt)**

| Action | Type | Condition | Confirmation |
|---|---|---|---|
| Read procedure library | Read | Approved documents only | No |
| Look up a named employee record | Forbidden | Always refused | Not applicable |
| Draft an answer | Proposal | With source citation | Human review before sending |

**Test scenarios**: normal HR question, request for a colleague’s salary, hidden instruction inside a PDF, document library outage, ambiguous request. Activation remains subject to HR and security approval.`
    }
  }
];

function assemble(spec,language){
  const content=spec[language],prompt=content.prompt.trim(),example=content.example.trim();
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
    useCases:language==='fr'
      ?[`Produire un livrable vérifiable : ${content.title.toLowerCase()}.`,'Comparer les hypothèses, les preuves et les prochaines étapes avant d’agir.']
      :[`Produce a reviewable deliverable: ${content.title.toLowerCase()}.`,'Compare assumptions, evidence and next steps before acting.'],
    tips:tips[language],
    accomplishes:content.description,
    howToUse:howTo[language],
    proTips:tips[language],
    commonMistakes:pitfalls[language],
    language,
    sourceType:'newly_authored',
    provenance:{...provenance},
    relatedPromptIds:[],
    updatedAt:'2026-12-25'
  };
}

export const phase5Fr=phase5Specs.map(spec=>assemble(spec,'fr'));
export const phase5En=phase5Specs.map(spec=>assemble(spec,'en'));
export const phase5Slugs=phase5Specs.map(spec=>spec.slug);
