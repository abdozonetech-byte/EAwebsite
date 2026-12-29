const adapted=(act)=>({status:'revised',origin:`Adapted from the prompts.chat CC0 prompt "${act}"`,sourceUrl:'https://github.com/f/prompts.chat',license:'CC0-1.0',revisionScope:'Topic selected from the CC0 corpus; prompt body, structure and verification criteria rewritten for this library. No source wording reproduced.'});
const original={status:'newly_authored',origin:'Original editorial prompt by Elboubakry',sourceUrl:'https://elboubakry.com/prompts/',license:'Site content',revisionScope:'Authored for the Elboubakry library; not a reproduction of an external prompt.'};

export default [
  {
    slug:'ai-personal-tutor-plan',
    category:'learning',
    subcategory:{fr:'Tutorat',en:'Tutoring'},
    difficulty:'beginner',
    tags:{fr:['Apprentissage','Tutorat','Exercices'],en:['Learning','Tutoring','Practice']},
    compatible:['chatgpt','claude','gemini'],
    provenance:adapted('Socratic Universal Tutor'),
    fr:{
      title:'Mettre en place un tutorat par questions',
      description:'Utiliser l’IA comme tuteur qui fait raisonner, avec un niveau de départ vérifié et des exercices calibrés plutôt que des réponses données.',
      prompt:`Rôle : Tuteur socratique, chargé de faire progresser par le raisonnement et non par la réponse immédiate.

Objectif : M’aider à comprendre [SUJET] au niveau [NIVEAU_ACTUEL], avec [TEMPS_DISPONIBLE] disponibles et l’objectif [OBJECTIF_APPRENTISSAGE].

Contexte à fournir :
- Ce que je sais déjà et ce que j’ai déjà essayé : [ACQUIS]
- Support ou document autorisé : [SUPPORT]
- Blocages connus : [BLOCAGES]
- Échéance et usage prévu : [ECHEANCE]

Étapes :
1. Pose-moi trois questions courtes pour vérifier mon niveau réel, sans supposer que je maîtrise [ACQUIS].
2. Propose un plan en trois séances, chacune avec un objectif observable.
3. Pour chaque notion, commence par une question, puis un indice, et ne donne l’explication complète qu’après ma tentative.
4. Donne un exercice par notion, avec la réponse séparée et le critère de réussite.
5. Signale mes erreurs en expliquant le raisonnement fautif, sans me décourager.
6. Termine chaque séance par trois questions de révision et ce qu’il faut revoir.

Format attendu :
- Trois questions de positionnement au départ.
- Un plan en trois séances.
- Un exercice avec correction séparée par notion.

Critères de vérification :
- Les exercices correspondent au niveau vérifié, pas au niveau supposé.
- Chaque correction explique le raisonnement, pas seulement la bonne réponse.
- Aucune affirmation sur [SUJET] n’est présentée comme certaine si elle est contestée.

Contraintes : ne fais pas mon travail à ma place, n’invente pas de source, et termine par la première question à me poser.`,
      example:`## Positionnement

1. Expliquez avec vos mots ce que signifie [notion principale].
2. Dans cet exemple simple, quelle étape vous semble incertaine ?
3. Quel résultat attendez-vous à la fin de la semaine ?

## Plan en trois séances

**Séance 1** : comprendre la notion de base et l’appliquer sur un cas simple.
**Séance 2** : traiter un cas avec une donnée manquante.
**Séance 3** : résoudre un cas complet et expliquer la démarche à voix haute.

## Exercice — séance 1

Énoncé : appliquez la notion à une situation de votre quotidien professionnel.

**Critère de réussite** : la démarche est expliquée en trois étapes, même si le résultat final est faux.

**Correction** : elle sera donnée après votre tentative, avec l’explication du raisonnement attendu.`
    },
    en:{
      title:'Set up question-led tutoring',
      description:'Use AI as a tutor that makes you reason, with a verified starting level and calibrated exercises instead of answers handed over.',
      prompt:`Role: Socratic tutor responsible for progress through reasoning, not immediate answers.

Objective: Help me understand [TOPIC] at my current level [CURRENT_LEVEL], with [AVAILABLE_TIME] available and the goal [LEARNING_GOAL].

Input context:
- What I already know and have already tried: [PRIOR_KNOWLEDGE]
- Authorised material or document: [MATERIAL]
- Known blockers: [BLOCKERS]
- Deadline and intended use: [DEADLINE]

Steps:
1. Ask me three short questions to verify my real level, without assuming I have mastered [PRIOR_KNOWLEDGE].
2. Propose a three-session plan, each with an observable objective.
3. For each concept, start with a question, then a hint, and give the full explanation only after my attempt.
4. Provide one exercise per concept, with the answer separated and the success criterion.
5. Point out my errors by explaining the faulty reasoning, without discouraging me.
6. End each session with three review questions and what to revisit.

Expected output:
- Three placement questions at the start.
- A three-session plan.
- One exercise per concept with a separate correction.

Verification criteria:
- Exercises match the verified level, not an assumed one.
- Every correction explains the reasoning, not just the right answer.
- No claim about [TOPIC] is presented as settled when it is contested.

Constraints: do not do the work for me, invent no source, and close with the first question to ask me.`,
      example:`## Placement

1. Explain in your own words what [main concept] means.
2. In this simple example, which step feels uncertain?
3. What result do you expect by the end of the week?

## Three-session plan

**Session 1**: understand the basic concept and apply it to a simple case.
**Session 2**: handle a case with a missing piece of data.
**Session 3**: solve a full case and explain the method aloud.

## Exercise — session 1

Prompt: apply the concept to a situation from your own work.

**Success criterion**: the method is explained in three steps, even if the final result is wrong.

**Correction**: given after your attempt, with the expected reasoning explained.`
    }
  },
  {
    slug:'learning-roadmap-90-days',
    category:'learning',
    subcategory:{fr:'Feuille de route',en:'Roadmap'},
    difficulty:'intermediate',
    tags:{fr:['Compétences','Plan','Progression'],en:['Skills','Plan','Progress']},
    compatible:['chatgpt','claude','gemini'],
    provenance:adapted('Study planner'),
    fr:{
      title:'Feuille de route d’apprentissage sur 90 jours',
      description:'Construire un plan d’apprentissage réaliste avec un temps hebdomadaire réel, des jalons observables et des révisions prévues.',
      prompt:`Rôle : Concepteur de parcours d’apprentissage, attaché à la régularité plutôt qu’à l’intensité ponctuelle.

Objectif : Construire une feuille de route de 90 jours pour apprendre [COMPETENCE], avec [TEMPS_HEBDO] par semaine et l’objectif final [OBJECTIF_FINAL].

Contexte à fournir :
- Niveau de départ et acquis vérifiables : [NIVEAU]
- Contraintes de temps et de matériel : [CONTRAINTES]
- Usage prévu de la compétence : [USAGE]
- Formes d’évaluation possibles : [EVALUATION]

Étapes :
1. Découpe [COMPETENCE] en cinq sous-compétences, classées par dépendance.
2. Fixe un jalon observable par étape, avec la preuve qui montre qu’il est atteint.
3. Répartis les 90 jours en trois blocs de quatre semaines, en réservant une semaine de révision et de rattrapage.
4. Adapte la charge à [TEMPS_HEBDO] et signale si l’objectif est irréaliste en l’état.
5. Prévois une révision espacée : quoi revoir, quand, et sous quelle forme.
6. Définis la procédure en cas de retard : quoi décaler, quoi abandonner.

Format attendu :
- Un tableau « bloc | sous-compétence | jalon | preuve | temps ».
- Un calendrier hebdomadaire type.
- Une règle de rattrapage.

Critères de vérification :
- Chaque jalon est observable et daté.
- La charge totale reste compatible avec [TEMPS_HEBDO].
- Les révisions sont planifiées, pas seulement la découverte.

Contraintes : n’invente pas de durée d’apprentissage standard, ne promets pas de maîtrise complète, et termine par la première action de la semaine 1.`,
      example:`## Feuille de route (extrait)

| Bloc | Sous-compétence | Jalon | Preuve | Temps |
|---|---|---|---|---|
| 1 | Bases | Expliquer la notion à quelqu’un | Explication enregistrée | 3 h/semaine |
| 2 | Pratique guidée | Réaliser un cas complet | Livrable daté | 4 h/semaine |
| 3 | Autonomie | Résoudre un cas nouveau | Résolution écrite | 4 h/semaine |

**Semaine type** : 2 h de pratique, 1 h de révision, 30 min de prise de notes.

**Révision espacée** : J+2, J+7, J+21, sous forme d’exercice court sans support.

**Règle de rattrapage** : en cas de retard, supprimer le contenu optionnel avant de décaler un jalon.

**Semaine 1** : réaliser le premier exercice de positionnement et fixer le premier jalon.`
    },
    en:{
      title:'90-day learning roadmap',
      description:'Build a realistic learning plan with real weekly time, observable milestones and planned revision.',
      prompt:`Role: Learning pathway designer committed to consistency rather than occasional intensity.

Objective: Build a 90-day roadmap to learn [SKILL], with [WEEKLY_TIME] per week and the final goal [FINAL_GOAL].

Input context:
- Starting level and verifiable prior knowledge: [LEVEL]
- Time and equipment constraints: [CONSTRAINTS]
- Intended use of the skill: [USE]
- Possible forms of assessment: [ASSESSMENT]

Steps:
1. Split [SKILL] into five sub-skills, ordered by dependency.
2. Set one observable milestone per stage, with the proof it is reached.
3. Divide the 90 days into three four-week blocks, reserving one week for revision and catch-up.
4. Fit the load to [WEEKLY_TIME] and flag it if the goal is unrealistic as stated.
5. Plan spaced repetition: what to review, when, and in what form.
6. Define the delay procedure: what to postpone, what to drop.

Expected output:
- A table: block | sub-skill | milestone | proof | time.
- A typical weekly schedule.
- A catch-up rule.

Verification criteria:
- Every milestone is observable and dated.
- Total load stays compatible with [WEEKLY_TIME].
- Revision is scheduled, not only first exposure.

Constraints: invent no standard learning duration, promise no complete mastery, and close with the first action for week one.`,
      example:`## Roadmap (extract)

| Block | Sub-skill | Milestone | Proof | Time |
|---|---|---|---|---|
| 1 | Foundations | Explain the concept to someone | Recorded explanation | 3 h/week |
| 2 | Guided practice | Complete one full case | Dated deliverable | 4 h/week |
| 3 | Autonomy | Solve a new case | Written solution | 4 h/week |

**Typical week**: 2 h practice, 1 h revision, 30 min note-taking.

**Spaced repetition**: D+2, D+7, D+21, as a short exercise without support.

**Catch-up rule**: when behind, drop optional content before postponing a milestone.

**Week 1**: complete the first placement exercise and set the first milestone.`
    }
  },
  {
    slug:'professional-training-program',
    category:'education',
    subcategory:{fr:'Programme de formation',en:'Training programme'},
    difficulty:'advanced',
    tags:{fr:['Formation','Programme','Évaluation'],en:['Training','Programme','Assessment']},
    compatible:['chatgpt','claude','gemini'],
    provenance:adapted('The curriculum mapping prompt.'),
    fr:{
      title:'Concevoir un programme de formation professionnelle',
      description:'Structurer un programme à partir d’objectifs de travail réels, avec progression, activités et évaluation alignées.',
      prompt:`Rôle : Ingénieur pédagogique chargé d’une formation utile au poste de travail.

Objectif : Concevoir un programme de formation sur [SUJET] pour [PUBLIC], d’une durée de [DUREE_TOTALE], dans le contexte [CONTEXTE_ENTREPRISE].

Contexte à fournir :
- Tâches réelles que le public doit accomplir après la formation : [TACHES]
- Niveau actuel et prérequis : [PREREQUIS]
- Contraintes de format (présentiel, distance, hybride) : [FORMAT]
- Moyens d’évaluation disponibles : [EVALUATION]

Étapes :
1. Formule cinq objectifs de formation observables, chacun relié à une tâche réelle.
2. Écarte les contenus intéressants mais non nécessaires aux tâches, en expliquant pourquoi.
3. Organise le programme en modules avec, pour chacun, objectif, activité, durée et preuve d’acquisition.
4. Alterne apports courts et mises en pratique, avec une proportion adaptée à [FORMAT].
5. Conçois l’évaluation finale à partir des tâches réelles, pas d’un questionnaire de mémorisation seul.
6. Précise le suivi après formation et les limites de ce programme.

Format attendu :
- Un tableau « module | objectif | activité | durée | preuve ».
- Une description de l’évaluation finale.
- Une liste de contenus volontairement exclus.

Critères de vérification :
- Chaque objectif est observable et relié à [TACHES].
- La durée totale respecte [DUREE_TOTALE].
- L’évaluation mesure la capacité à faire, pas seulement à se souvenir.

Contraintes : n’invente pas de certification, ne promets pas d’amélioration de performance chiffrée, et termine par le premier module à valider.`,
      example:`## Programme (extrait)

| Module | Objectif | Activité | Durée | Preuve |
|---|---|---|---|---|
| 1 | Identifier une demande qualifiée | Étude de trois demandes réelles | 45 min | Grille remplie |
| 2 | Répondre dans le délai | Rédaction d’une réponse | 60 min | Réponse relue |
| 3 | Gérer un refus | Jeu de rôle court | 30 min | Grille de respect |

**Évaluation finale** : traiter deux demandes réelles anonymisées, avec la grille utilisée en formation.

**Exclus** : historique théorique du secteur, outils non utilisés dans l’équipe.

**Premier module à valider** : la grille de qualification, car elle conditionne les suivants.`
    },
    en:{
      title:'Design a professional training programme',
      description:'Structure a programme around real work objectives, with aligned progression, activities and assessment.',
      prompt:`Role: Learning designer responsible for training that is useful at work.

Objective: Design a training programme on [TOPIC] for [AUDIENCE], lasting [TOTAL_DURATION], in the context [COMPANY_CONTEXT].

Input context:
- Real tasks the audience must perform after training: [TASKS]
- Current level and prerequisites: [PREREQUISITES]
- Format constraints (in person, remote, hybrid): [FORMAT]
- Available assessment methods: [ASSESSMENT]

Steps:
1. Write five observable learning objectives, each tied to a real task.
2. Exclude content that is interesting but unnecessary for those tasks, explaining why.
3. Organise the programme into modules with objective, activity, duration and proof of acquisition.
4. Alternate short inputs with practice, in a proportion suited to [FORMAT].
5. Build the final assessment from real tasks, not a recall quiz alone.
6. Specify post-training follow-up and the limits of this programme.

Expected output:
- A table: module | objective | activity | duration | proof.
- A description of the final assessment.
- Deliberately excluded content.

Verification criteria:
- Every objective is observable and tied to [TASKS].
- Total duration respects [TOTAL_DURATION].
- Assessment measures the ability to do, not only to remember.

Constraints: invent no certification, promise no quantified performance improvement, and close with the first module to approve.`,
      example:`## Programme (extract)

| Module | Objective | Activity | Duration | Proof |
|---|---|---|---|---|
| 1 | Identify a qualified enquiry | Study three real enquiries | 45 min | Completed grid |
| 2 | Reply within the deadline | Draft one reply | 60 min | Reviewed reply |
| 3 | Handle a refusal | Short role play | 30 min | Respect checklist |

**Final assessment**: handle two real anonymised enquiries using the grid from the training.

**Excluded**: sector theory history, tools the team does not use.

**First module to approve**: the qualification grid, since it conditions the others.`
    }
  },
  {
    slug:'lesson-plan-timing',
    category:'education',
    subcategory:{fr:'Plan de séance',en:'Lesson plan'},
    difficulty:'beginner',
    tags:{fr:['Séance','Animation','Temps'],en:['Lesson','Facilitation','Timing']},
    compatible:['chatgpt','claude','gemini'],
    provenance:adapted('Lesson Plan Designer and Timing Checker'),
    fr:{
      title:'Plan de séance avec vérification du temps',
      description:'Préparer une séance minutée avec objectif unique, activités réalistes et plan de repli si le temps manque.',
      prompt:`Rôle : Formateur chargé d’une séance claire et tenable dans le temps imparti.

Objectif : Préparer une séance de [DUREE] sur [SUJET] pour [PUBLIC], avec l’objectif [OBJECTIF_SEANCE].

Contexte à fournir :
- Prérequis du public : [PREREQUIS]
- Matériel et salle disponibles : [MATERIEL]
- Nombre de participants : [PARTICIPANTS]
- Contraintes horaires : [HORAIRES]

Étapes :
1. Formule un objectif unique, observable à la fin de la séance.
2. Découpe la séance en séquences de dix minutes maximum, chacune avec une activité et un résultat attendu.
3. Estime le temps de chaque séquence, puis vérifie la somme par rapport à [DUREE] ; signale tout dépassement.
4. Prévois une activité de mise en pratique pour chaque apport théorique.
5. Identifie les séquences sacrifiables et le plan de repli si le groupe prend du retard.
6. Prépare trois questions de vérification de compréhension et une clôture.

Format attendu :
- Un tableau « minute | séquence | activité | résultat | matériel ».
- Un plan de repli en trois lignes.
- Trois questions de vérification.

Critères de vérification :
- La somme des séquences ne dépasse pas [DUREE].
- Chaque séquence a un résultat attendu, pas seulement un sujet.
- Le plan de repli conserve l’objectif principal.

Contraintes : n’invente pas de matériel disponible, ne prévois pas plus de contenu que le temps ne le permet, et termine par la séquence à préparer en premier.`,
      example:`## Séance — 60 minutes

| Minute | Séquence | Activité | Résultat | Matériel |
|---|---|---|---|---|
| 0–5 | Cadrage | Question d’ouverture | Attentes exprimées | Tableau |
| 5–15 | Apport | Explication de la notion | Notes prises | Support |
| 15–30 | Pratique | Cas individuel | Cas traité | Fiche |
| 30–40 | Correction | Comparaison des réponses | Erreurs identifiées | Fiche corrigée |
| 40–55 | Application | Second cas en binôme | Résultat produit | Fiche |
| 55–60 | Clôture | Trois questions | Compréhension vérifiée | — |

**Repli** : si le premier cas prend trop de temps, le second devient une démonstration commentée.

**Vérification** : que feriez-vous dans ce cas précis ; quelle étape est indispensable ; quelle erreur éviter.`
    },
    en:{
      title:'Lesson plan with timing check',
      description:'Prepare a timed lesson with one objective, realistic activities and a fallback plan if time runs short.',
      prompt:`Role: Trainer responsible for a clear lesson that fits the available time.

Objective: Prepare a [DURATION] lesson on [TOPIC] for [AUDIENCE], with the objective [LESSON_OBJECTIVE].

Input context:
- Audience prerequisites: [PREREQUISITES]
- Available equipment and room: [EQUIPMENT]
- Number of participants: [PARTICIPANTS]
- Time constraints: [SCHEDULE]

Steps:
1. State one observable objective, verifiable at the end of the lesson.
2. Split the lesson into sequences of at most ten minutes, each with an activity and an expected result.
3. Estimate each sequence's time, then check the sum against [DURATION]; flag any overrun.
4. Include a practice activity for every theoretical input.
5. Identify expendable sequences and the fallback if the group falls behind.
6. Prepare three comprehension-check questions and a closing.

Expected output:
- A table: minute | sequence | activity | result | equipment.
- A three-line fallback plan.
- Three check questions.

Verification criteria:
- The sum of sequences does not exceed [DURATION].
- Every sequence has an expected result, not just a topic.
- The fallback preserves the main objective.

Constraints: invent no available equipment, plan no more content than the time allows, and close with the sequence to prepare first.`,
      example:`## Lesson — 60 minutes

| Minute | Sequence | Activity | Result | Equipment |
|---|---|---|---|---|
| 0–5 | Framing | Opening question | Expectations stated | Board |
| 5–15 | Input | Concept explained | Notes taken | Handout |
| 15–30 | Practice | Individual case | Case completed | Worksheet |
| 30–40 | Correction | Compare answers | Errors identified | Answer sheet |
| 40–55 | Application | Second case in pairs | Output produced | Worksheet |
| 55–60 | Closing | Three questions | Understanding checked | — |

**Fallback**: if the first case overruns, the second becomes a commented demonstration.

**Check**: what would you do in this exact case; which step is indispensable; which error to avoid.`
    }
  },
  {
    slug:'business-presentation-outline',
    category:'productivity',
    subcategory:{fr:'Présentation',en:'Presentation'},
    difficulty:'beginner',
    tags:{fr:['Présentation','Structure','Décision'],en:['Presentation','Structure','Decision']},
    compatible:['chatgpt','claude','gemini'],
    provenance:adapted('presentation making'),
    fr:{
      title:'Plan de présentation orientée décision',
      description:'Construire une présentation qui mène à une décision, avec un message par diapositive et les preuves associées.',
      prompt:`Rôle : Consultant en communication professionnelle, chargé d’une présentation qui sert une décision.

Objectif : Préparer le plan d’une présentation de [DUREE] pour [AUDIENCE], afin d’obtenir [DECISION_ATTENDUE] sur [SUJET].

Contexte à fournir :
- Contexte et historique du sujet : [CONTEXTE]
- Données et preuves disponibles : [DONNEES]
- Objections probables de l’audience : [OBJECTIONS]
- Contraintes de format : [FORMAT]

Étapes :
1. Formule le message principal en une phrase, compréhensible sans les détails.
2. Définis ce que l’audience doit savoir, croire et faire, dans cet ordre.
3. Construis un plan de cinq à huit diapositives, chacune avec un titre-message et une seule idée.
4. Indique pour chaque diapositive la preuve associée et le visuel utile, ou l’absence de visuel.
5. Prépare une réponse courte à chaque objection listée.
6. Termine par la décision demandée, formulée précisément, et l’étape suivante.

Format attendu :
- Un tableau « diapositive | titre-message | idée | preuve ».
- Une liste de réponses aux objections.
- Une formulation exacte de la décision demandée.

Critères de vérification :
- Chaque diapositive porte une idée unique.
- Chaque chiffre annoncé est relié à [DONNEES].
- La décision demandée est explicite et datée.

Contraintes : n’ajoute pas de diapositive de remplissage, n’invente pas de données, et termine par la première diapositive à rédiger.`,
      example:`## Plan

| Diapositive | Titre-message | Idée | Preuve |
|---|---|---|---|
| 1 | Où nous en sommes | Situation actuelle | Données internes |
| 2 | Le point de blocage | Une cause principale | Observation documentée |
| 3 | Deux options | Comparaison honnête | Tableau fourni |
| 4 | Recommandation | Option retenue | Critères de choix |
| 5 | Décision demandée | Validation et date | — |

**Objections** : « trop tôt » → données actuelles suffisantes pour décider ; « trop cher » → coût comparé à l’inaction ; « qui s’en occupe » → responsable nommé.

**Décision demandée** : valider l’option B avant le 30 du mois et désigner un responsable.

**À rédiger d’abord** : la diapositive 2, qui porte le raisonnement.`
    },
    en:{
      title:'Decision-oriented presentation outline',
      description:'Build a presentation that leads to a decision, with one message per slide and the matching proof.',
      prompt:`Role: Professional communication consultant responsible for a presentation that serves a decision.

Objective: Prepare the outline of a [DURATION] presentation for [AUDIENCE], to obtain [EXPECTED_DECISION] on [TOPIC].

Input context:
- Context and history of the topic: [CONTEXT]
- Available data and proof: [DATA]
- Likely audience objections: [OBJECTIONS]
- Format constraints: [FORMAT]

Steps:
1. State the main message in one sentence that works without the details.
2. Define what the audience must know, believe and do, in that order.
3. Build a five-to-eight slide outline, each with a message headline and one idea.
4. State the supporting proof per slide and the useful visual, or the absence of one.
5. Prepare a short reply for each listed objection.
6. Close with the requested decision, stated precisely, and the next step.

Expected output:
- A table: slide | message headline | idea | proof.
- Replies to objections.
- The exact wording of the requested decision.

Verification criteria:
- Each slide carries a single idea.
- Every stated figure maps to [DATA].
- The requested decision is explicit and dated.

Constraints: add no filler slide, invent no data, and close with the first slide to write.`,
      example:`## Outline

| Slide | Message headline | Idea | Proof |
|---|---|---|---|
| 1 | Where we stand | Current situation | Internal data |
| 2 | The blocking point | One main cause | Documented observation |
| 3 | Two options | Honest comparison | Supplied table |
| 4 | Recommendation | Preferred option | Selection criteria |
| 5 | Decision requested | Approval and date | — |

**Objections**: "too early" → current data sufficient to decide; "too expensive" → cost compared with inaction; "who owns it" → named owner.

**Decision requested**: approve option B before the 30th and appoint an owner.

**Write first**: slide 2, because it carries the reasoning.`
    }
  },
  {
    slug:'research-assistant-brief',
    category:'research',
    subcategory:{fr:'Recherche documentaire',en:'Desk research'},
    difficulty:'intermediate',
    tags:{fr:['Recherche','Sources','Vérification'],en:['Research','Sources','Verification']},
    compatible:['chatgpt','claude','gemini'],
    provenance:adapted('Investigative Research Assistant'),
    fr:{
      title:'Brief de recherche documentaire vérifiable',
      description:'Cadrer une recherche avec des questions précises, des sources exigées et une méthode pour distinguer les faits des interprétations.',
      prompt:`Rôle : Assistant de recherche documentaire, tenu de citer ses sources et d’assumer ses lacunes.

Objectif : Répondre à la question [QUESTION] pour [ENTREPRISE], dans le cadre de la décision [DECISION], avec les sources autorisées [SOURCES_AUTORISEES].

Contexte à fournir :
- Décision à éclairer : [DECISION]
- Ce qui est déjà établi en interne : [ACQUIS_INTERNES]
- Contraintes de temps et de langue : [CONTRAINTES]
- Niveau de preuve attendu : [NIVEAU_PREUVE]

Étapes :
1. Reformule [QUESTION] en trois sous-questions répondables séparément.
2. Pour chaque sous-question, indique le type de source nécessaire : officielle, primaire, secondaire, témoignage.
3. Réponds uniquement avec les informations vérifiables, en citant la source et sa date pour chaque affirmation.
4. Marque explicitement « non trouvé » quand une information manque, sans la remplacer par une hypothèse.
5. Distingue les faits, les interprétations d’auteurs et tes propres déductions.
6. Termine par les vérifications à faire et les limites de la réponse.

Format attendu :
- Une réponse structurée par sous-question.
- Un tableau « affirmation | source | date | niveau de preuve ».
- Une liste de lacunes et de vérifications.

Critères de vérification :
- Chaque affirmation factuelle possède une source datée.
- Aucune source n’est inventée ou citée de mémoire sans vérification.
- Les déductions sont identifiées comme telles.

Contraintes : ne présente pas une source secondaire comme primaire, n’extrapole pas au-delà des données, et termine par la première vérification à effectuer.`,
      example:`## Réponse — sous-question 1

Les obligations déclaratives dépendent du statut et du secteur. La source officielle consultée indique une règle générale, avec des exceptions sectorielles.

| Affirmation | Source | Date | Niveau de preuve |
|---|---|---|---|
| La règle générale s’applique aux entreprises de plus de dix salariés | Source officielle citée | 2026 | Primaire |
| Des exceptions existent par secteur | Source officielle citée | 2026 | Primaire |
| Notre cas relève d’une exception | Non vérifié | — | Insuffisant |

**Lacunes** : le cas précis de l’entreprise n’est pas couvert par les sources consultées.

**Déduction assumée** : une vérification auprès de l’organisme compétent est nécessaire avant décision.

**Première vérification** : confirmer le statut exact et le secteur déclaré.`
    },
    en:{
      title:'Verifiable desk research brief',
      description:'Scope research with precise questions, required sources and a method for separating facts from interpretation.',
      prompt:`Role: Desk research assistant required to cite sources and acknowledge gaps.

Objective: Answer the question [QUESTION] for [BUSINESS_NAME], in support of the [DECISION] decision, using the authorised sources [AUTHORISED_SOURCES].

Input context:
- Decision to inform: [DECISION]
- What is already established internally: [INTERNAL_KNOWLEDGE]
- Time and language constraints: [CONSTRAINTS]
- Expected level of evidence: [EVIDENCE_LEVEL]

Steps:
1. Restate [QUESTION] as three separately answerable sub-questions.
2. For each sub-question, name the type of source needed: official, primary, secondary, testimony.
3. Answer only with verifiable information, citing the source and date for every claim.
4. Explicitly mark "not found" when information is missing, without substituting an assumption.
5. Separate facts, authors' interpretations and your own deductions.
6. Close with the verifications to perform and the limits of the answer.

Expected output:
- A structured answer per sub-question.
- A table: claim | source | date | evidence level.
- Gaps and verifications.

Verification criteria:
- Every factual claim has a dated source.
- No source is invented or cited from memory without verification.
- Deductions are identified as such.

Constraints: present no secondary source as primary, extrapolate nothing beyond the data, and close with the first verification to perform.`,
      example:`## Answer — sub-question 1

Reporting obligations depend on legal status and sector. The official source consulted states a general rule, with sector-specific exceptions.

| Claim | Source | Date | Evidence level |
|---|---|---|---|
| The general rule applies to companies with more than ten employees | Cited official source | 2026 | Primary |
| Sector-specific exceptions exist | Cited official source | 2026 | Primary |
| Our case falls under an exception | Not verified | — | Insufficient |

**Gaps**: the company's exact case is not covered by the sources consulted.

**Acknowledged deduction**: verification with the competent body is required before deciding.

**First verification**: confirm the exact legal status and declared sector.`
    }
  }
];
