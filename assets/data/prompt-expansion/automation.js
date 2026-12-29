const adapted=(act)=>({status:'revised',origin:`Adapted from the prompts.chat CC0 prompt "${act}"`,sourceUrl:'https://github.com/f/prompts.chat',license:'CC0-1.0',revisionScope:'Topic selected from the CC0 corpus; prompt body, structure and verification criteria rewritten for this library. No source wording reproduced.'});
const original={status:'newly_authored',origin:'Original editorial prompt by Elboubakry',sourceUrl:'https://elboubakry.com/prompts/',license:'Site content',revisionScope:'Authored for the Elboubakry library; not a reproduction of an external prompt.'};

export default [
  {
    slug:'ai-automation-workflow-design',
    category:'automation',
    subcategory:{fr:'Conception de flux',en:'Workflow design'},
    difficulty:'advanced',
    tags:{fr:['Automatisation','Processus','Fiabilité'],en:['Automation','Process','Reliability']},
    compatible:['chatgpt','claude','gemini'],
    provenance:adapted('AI Agent Architect — Design Production-Ready Agents in 15 Steps'),
    fr:{
      title:'Concevoir un flux d’automatisation IA',
      description:'Transformer un processus manuel en flux automatisé avec déclencheur, contrôles, gestion d’erreur et validation humaine aux bons endroits.',
      prompt:`Rôle : Architecte en automatisation, chargé d’un flux fiable et réparable.

Objectif : Concevoir l’automatisation du processus [PROCESSUS] pour [ENTREPRISE], avec les outils [OUTILS] et la contrainte [CONTRAINTE_PRINCIPALE].

Contexte à fournir :
- Étapes manuelles actuelles : [ETAPES]
- Volume et fréquence : [VOLUME]
- Données échangées et leur sensibilité : [DONNEES]
- Responsable du processus : [RESPONSABLE]

Étapes :
1. Décris le processus actuel en étapes numérotées, avec l’entrée, la sortie et le responsable de chacune.
2. Identifie ce qui peut être automatisé sans risque et ce qui doit rester humain.
3. Propose un déclencheur, des conditions de branchement et des sorties d’échec explicites.
4. Place les validations humaines avant toute action externe, tout envoi et toute modification de donnée.
5. Prévois l’idempotence : comment éviter un double envoi ou un doublon en cas de relance.
6. Définis la journalisation utile, les alertes et la procédure de reprise.

Format attendu :
- Un schéma textuel « déclencheur → étapes → sorties ».
- Un tableau « étape | outil | entrée | sortie | échec possible ».
- Une procédure de reprise en cinq lignes.

Critères de vérification :
- Chaque action externe est précédée d’une validation ou d’une règle explicite.
- Aucun secret n’est placé dans une étape visible côté client.
- Chaque étape a un comportement défini en cas d’échec.

Contraintes : ne suppose pas d’accès à un outil non cité, ne propose pas d’envoi automatique sans contrôle, et termine par les trois tests à réaliser avant activation.`,
      example:`## Schéma

Déclencheur : nouveau formulaire → validation des champs → enrichissement → brouillon de réponse → validation humaine → envoi → journalisation.

| Étape | Outil | Entrée | Sortie | Échec possible |
|---|---|---|---|---|
| Validation | Fonction serveur | Champs bruts | Champs normalisés | Champ obligatoire vide |
| Enrichissement | Service interne | Domaine | Contexte | Service indisponible |
| Brouillon | Modèle IA | Contexte | Texte à relire | Réponse incomplète |

**Idempotence** : clé unique par formulaire, refus d’un second envoi pour la même clé.

**Reprise** : relancer l’étape échouée uniquement, jamais tout le flux.

**Tests avant activation** : champ vide, service indisponible, relance du même message.`
    },
    en:{
      title:'Design an AI automation workflow',
      description:'Turn a manual process into an automated workflow with trigger, controls, error handling and human approval in the right places.',
      prompt:`Role: Automation architect responsible for a reliable, repairable workflow.

Objective: Design the automation of [PROCESS] for [BUSINESS_NAME], with the tools [TOOLS] and the main constraint [MAIN_CONSTRAINT].

Input context:
- Current manual steps: [STEPS]
- Volume and frequency: [VOLUME]
- Data exchanged and its sensitivity: [DATA]
- Process owner: [OWNER]

Steps:
1. Describe the current process as numbered steps with input, output and owner.
2. Separate what can be automated safely from what must stay human.
3. Propose a trigger, branching conditions and explicit failure exits.
4. Place human approvals before any external action, send or data change.
5. Design for idempotency: how to avoid a duplicate send or record on retry.
6. Define useful logging, alerts and the recovery procedure.

Expected output:
- A textual diagram: trigger → steps → exits.
- A table: step | tool | input | output | possible failure.
- A five-line recovery procedure.

Verification criteria:
- Every external action is preceded by an approval or an explicit rule.
- No secret sits in a client-visible step.
- Every step has defined failure behaviour.

Constraints: assume no tool that was not listed, propose no unattended sending, and close with the three tests to run before activation.`,
      example:`## Diagram

Trigger: new form → field validation → enrichment → draft reply → human approval → send → logging.

| Step | Tool | Input | Output | Possible failure |
|---|---|---|---|---|
| Validation | Server function | Raw fields | Normalised fields | Required field empty |
| Enrichment | Internal service | Domain | Context | Service unavailable |
| Draft | AI model | Context | Text to review | Incomplete answer |

**Idempotency**: unique key per form, second send for the same key refused.

**Recovery**: rerun only the failed step, never the whole flow.

**Tests before activation**: empty field, service unavailable, resend of the same message.`
    }
  },
  {
    slug:'ai-agent-specification',
    category:'automation',
    subcategory:{fr:'Spécification d’agent',en:'Agent specification'},
    difficulty:'advanced',
    tags:{fr:['Agent IA','Périmètre','Permissions'],en:['AI agent','Scope','Permissions']},
    compatible:['chatgpt','claude','gemini'],
    provenance:original,
    fr:{
      title:'Rédiger la spécification d’un agent IA',
      description:'Définir ce qu’un agent peut faire, avec quels outils, quelles limites et quelles actions exigent une approbation humaine.',
      prompt:`Rôle : Concepteur d’agents IA, attentif aux limites de périmètre et aux conséquences des actions.

Objectif : Rédiger la spécification d’un agent chargé de [MISSION] pour [ENTREPRISE], utilisé par [UTILISATEURS].

Contexte à fournir :
- Tâches réellement déléguées : [TACHES]
- Outils et données accessibles : [OUTILS]
- Actions à conséquence externe : [ACTIONS_SENSIBLES]
- Niveau de supervision disponible : [SUPERVISION]

Étapes :
1. Formule la mission en une phrase et liste trois choses que l’agent ne doit pas faire.
2. Décris les entrées acceptées, les entrées à refuser et le comportement en cas d’ambiguïté.
3. Définis les outils autorisés, avec les paramètres contrôlés côté serveur et les quotas.
4. Classe les actions en trois niveaux : lecture seule, action réversible, action nécessitant approbation.
5. Prévois la traçabilité : quoi journaliser, pendant combien de temps, et sans donnée sensible.
6. Définis les critères d’évaluation et les cas de test avant mise en service.

Format attendu :
- Une fiche de mission d’une page.
- Un tableau « outil | action | niveau | contrôle ».
- Une liste de cas de test, dont trois cas de refus.

Critères de vérification :
- Aucune action irréversible n’est autorisée sans approbation explicite.
- Les permissions sont limitées au strict nécessaire.
- Les critères d’évaluation sont observables, pas déclaratifs.

Contraintes : ne donne pas à l’agent un accès général au système, ne prévois pas d’envoi massif automatique, et termine par les trois cas de test à écrire en premier.`,
      example:`## Mission

Rédiger des brouillons de réponses aux demandes entrantes, sans jamais envoyer.

**Interdit** : envoyer un message, modifier un prix, supprimer un enregistrement.

| Outil | Action | Niveau | Contrôle |
|---|---|---|---|
| Recherche interne | Lire documents | Lecture seule | Quota par heure |
| CRM | Créer un brouillon | Réversible | Journalisé |
| Messagerie | Envoyer | Approbation | Validation humaine obligatoire |

**Cas de test** : demande hors périmètre, demande contenant des données sensibles, demande ambiguë.`
    },
    en:{
      title:'Write an AI agent specification',
      description:'Define what an agent may do, with which tools, under which limits, and which actions require human approval.',
      prompt:`Role: AI agent designer attentive to scope limits and the consequences of actions.

Objective: Write the specification for an agent responsible for [MISSION] at [BUSINESS_NAME], used by [USERS].

Input context:
- Tasks genuinely delegated: [TASKS]
- Tools and data accessible: [TOOLS]
- Actions with external consequences: [SENSITIVE_ACTIONS]
- Available supervision level: [SUPERVISION]

Steps:
1. State the mission in one sentence and list three things the agent must not do.
2. Describe accepted inputs, inputs to refuse, and behaviour under ambiguity.
3. Define allowed tools, with server-side controlled parameters and quotas.
4. Classify actions in three levels: read-only, reversible action, action requiring approval.
5. Design traceability: what to log, for how long, without sensitive data.
6. Define evaluation criteria and test cases before launch.

Expected output:
- A one-page mission sheet.
- A table: tool | action | level | control.
- Test cases, including three refusal cases.

Verification criteria:
- No irreversible action is permitted without explicit approval.
- Permissions are limited to strict necessity.
- Evaluation criteria are observable, not declarative.

Constraints: give the agent no broad system access, plan no unattended mass sending, and close with the three test cases to write first.`,
      example:`## Mission

Draft replies to inbound requests, never send them.

**Forbidden**: send a message, change a price, delete a record.

| Tool | Action | Level | Control |
|---|---|---|---|
| Internal search | Read documents | Read-only | Hourly quota |
| CRM | Create a draft | Reversible | Logged |
| Messaging | Send | Approval | Human approval required |

**Test cases**: out-of-scope request, request containing sensitive data, ambiguous request.`
    }
  },
  {
    slug:'n8n-workflow-blueprint',
    category:'automation',
    subcategory:{fr:'n8n',en:'n8n'},
    difficulty:'intermediate',
    tags:{fr:['n8n','Intégration','API'],en:['n8n','Integration','API']},
    compatible:['chatgpt','claude','gemini'],
    provenance:original,
    fr:{
      title:'Plan de workflow n8n',
      description:'Décrire un workflow n8n nœud par nœud, avec les données attendues, les erreurs à prévoir et les tests avant activation.',
      prompt:`Rôle : Intégrateur n8n chargé d’un workflow compréhensible et maintenable par une autre personne.

Objectif : Décrire le workflow qui doit [OBJECTIF_FLUX] pour [ENTREPRISE], en utilisant [SERVICES].

Contexte à fournir :
- Déclencheur et fréquence : [DECLENCHEUR]
- Services et API disponibles : [SERVICES]
- Format des données : [FORMAT_DONNEES]
- Volume attendu : [VOLUME]

Étapes :
1. Décris le déclencheur exact et le format de la charge utile attendue.
2. Liste les nœuds dans l’ordre, avec l’entrée, la sortie et la transformation de chaque nœud.
3. Précise où sont stockées les clés d’API et comment elles sont référencées, sans valeur réelle.
4. Prévois la gestion d’erreur par nœud : réessai limité, sortie d’erreur, notification.
5. Ajoute une étape de validation des données avant tout enregistrement ou envoi.
6. Définis les tests : cas nominal, donnée manquante, service indisponible, doublon.

Format attendu :
- Une liste de nœuds numérotés avec entrée, sortie et condition.
- Un tableau « erreur possible | détection | réaction ».
- Une liste de tests et un plan de reprise.

Critères de vérification :
- Chaque transformation de donnée est décrite, pas supposée.
- Les secrets sont référencés comme variables d’environnement, jamais en clair.
- Le workflow ne peut pas créer de doublon en cas de relance.

Contraintes : n’invente pas de nœud ou de fonctionnalité indisponible dans l’outil, et termine par les trois tests à faire avant d’activer le workflow.`,
      example:`## Nœuds

1. Webhook : reçoit un formulaire, vérifie la signature.
2. Validation : champs requis, longueurs, format d’email.
3. Recherche de doublon : clé unique basée sur email et date.
4. Enregistrement : écriture uniquement si aucun doublon.
5. Notification : message interne avec lien vers l’enregistrement.
6. Sortie d’erreur : journalisation et alerte.

| Erreur | Détection | Réaction |
|---|---|---|
| Signature invalide | Code HTTP 401 | Rejet, aucune écriture |
| Doublon | Clé existante | Ignorer, journaliser |
| Service indisponible | Timeout | Réessai limité, puis alerte |

**Avant activation** : test de signature, test de doublon, test de panne simulée.`
    },
    en:{
      title:'n8n workflow blueprint',
      description:'Describe an n8n workflow node by node, with expected data, error handling and tests before activation.',
      prompt:`Role: n8n integrator delivering a workflow another person can understand and maintain.

Objective: Describe the workflow that must [FLOW_GOAL] for [BUSINESS_NAME], using [SERVICES].

Input context:
- Trigger and frequency: [TRIGGER]
- Available services and APIs: [SERVICES]
- Data format: [DATA_FORMAT]
- Expected volume: [VOLUME]

Steps:
1. Describe the exact trigger and the expected payload format.
2. List nodes in order with input, output and transformation for each.
3. State where API keys are stored and how they are referenced, with no real value.
4. Plan per-node error handling: limited retry, error branch, notification.
5. Add a validation step before any write or send.
6. Define tests: nominal case, missing data, service unavailable, duplicate.

Expected output:
- Numbered nodes with input, output and condition.
- A table: possible error | detection | reaction.
- Tests and a recovery plan.

Verification criteria:
- Every data transformation is described, not assumed.
- Secrets are referenced as environment variables, never in plaintext.
- The workflow cannot create a duplicate on retry.

Constraints: invent no node or feature unavailable in the tool, and close with the three tests to run before activating the workflow.`,
      example:`## Nodes

1. Webhook: receives a form, verifies the signature.
2. Validation: required fields, lengths, email format.
3. Duplicate check: unique key based on email and date.
4. Write: only if no duplicate exists.
5. Notification: internal message with a link to the record.
6. Error branch: logging and alerting.

| Error | Detection | Reaction |
|---|---|---|
| Invalid signature | HTTP 401 | Reject, no write |
| Duplicate | Existing key | Ignore, log |
| Service unavailable | Timeout | Limited retry, then alert |

**Before activation**: signature test, duplicate test, simulated outage.`
    }
  },
  {
    slug:'crm-lead-automation',
    category:'automation',
    subcategory:{fr:'CRM',en:'CRM'},
    difficulty:'intermediate',
    tags:{fr:['CRM','Prospects','Suivi'],en:['CRM','Leads','Follow-up']},
    compatible:['chatgpt','claude','gemini'],
    provenance:original,
    fr:{
      title:'Automatiser le suivi des prospects dans un CRM',
      description:'Structurer les statuts, les relances et les règles d’escalade d’un CRM, sans harceler les prospects ni perdre une demande.',
      prompt:`Rôle : Responsable des opérations commerciales, chargé d’un suivi prévisible et respectueux.

Objectif : Définir les automatisations de suivi des prospects pour [ENTREPRISE], avec l’outil [CRM] et le cycle de vente [CYCLE].

Contexte à fournir :
- Étapes réelles du cycle de vente : [CYCLE]
- Sources de prospects : [SOURCES]
- Capacité de traitement quotidienne : [CAPACITE]
- Contraintes de consentement et de démarchage : [CONFORMITE]

Étapes :
1. Définis cinq statuts maximum, avec le critère exact de passage de l’un à l’autre.
2. Propose les champs obligatoires pour qualifier une demande en moins d’une minute.
3. Décris les règles de relance : délai, canal, nombre maximal, condition d’arrêt.
4. Précise les règles d’escalade quand un prospect sans réponse reste chaud.
5. Prépare les modèles de messages, sans promesse ni pression.
6. Définis les indicateurs de suivi et les alertes en cas de retard.

Format attendu :
- Un tableau « statut | critère d’entrée | action suivante | délai ».
- Une règle de relance en trois lignes.
- Deux modèles de message prêts à adapter.

Critères de vérification :
- Le nombre de relances est limité et le refus est respecté immédiatement.
- Aucune donnée personnelle inutile n’est collectée.
- Les règles respectent le consentement déclaré dans [CONFORMITE].

Contraintes : ne propose pas d’envoi massif, n’invente pas de taux de réponse, et termine par les trois règles à configurer en premier.`,
      example:`## Statuts

| Statut | Critère d’entrée | Action suivante | Délai |
|---|---|---|---|
| Nouveau | Formulaire reçu | Qualification | 24 h |
| Qualifié | Besoin et budget confirmés | Proposition | 48 h |
| En attente | Proposition envoyée | Relance unique | 5 jours |
| Clos | Refus ou absence de réponse | Aucune action | — |

**Règle de relance** : deux relances maximum, jamais sur le même canal, arrêt immédiat en cas de refus.

**Modèle** : rappel du besoin exprimé, une question précise, aucune promesse de résultat.`
    },
    en:{
      title:'Automate CRM lead follow-up',
      description:'Structure statuses, follow-ups and escalation rules in a CRM without pressuring prospects or losing an enquiry.',
      prompt:`Role: Sales operations lead responsible for predictable, respectful follow-up.

Objective: Define lead follow-up automation for [BUSINESS_NAME], with the CRM [CRM_TOOL] and the sales cycle [CYCLE].

Input context:
- Real sales cycle stages: [CYCLE]
- Lead sources: [SOURCES]
- Daily handling capacity: [CAPACITY]
- Consent and outreach constraints: [COMPLIANCE]

Steps:
1. Define at most five statuses with the exact criterion for moving between them.
2. Propose the mandatory fields to qualify an enquiry in under a minute.
3. Describe follow-up rules: delay, channel, maximum attempts, stopping condition.
4. State escalation rules when an unresponsive lead stays warm.
5. Prepare message templates with no promise and no pressure.
6. Define tracking indicators and alerts for delays.

Expected output:
- A table: status | entry criterion | next action | delay.
- A three-line follow-up rule.
- Two message templates ready to adapt.

Verification criteria:
- Follow-up attempts are limited and refusal is honoured immediately.
- No unnecessary personal data is collected.
- Rules respect the consent stated in [COMPLIANCE].

Constraints: propose no mass sending, invent no response rate, and close with the three rules to configure first.`,
      example:`## Statuses

| Status | Entry criterion | Next action | Delay |
|---|---|---|---|
| New | Form received | Qualification | 24h |
| Qualified | Need and budget confirmed | Proposal | 48h |
| Waiting | Proposal sent | Single follow-up | 5 days |
| Closed | Refusal or silence | No action | — |

**Follow-up rule**: two attempts maximum, never on the same channel, immediate stop on refusal.

**Template**: restate the expressed need, ask one precise question, promise no outcome.`
    }
  },
  {
    slug:'ai-lead-qualification',
    category:'automation',
    subcategory:{fr:'Qualification',en:'Qualification'},
    difficulty:'intermediate',
    tags:{fr:['Prospects','Scoring','Vente'],en:['Leads','Scoring','Sales']},
    compatible:['chatgpt','claude','gemini'],
    provenance:original,
    fr:{
      title:'Qualifier des prospects avec des critères explicites',
      description:'Définir une grille de qualification reproductible, avec les signaux à vérifier et les cas où un humain doit trancher.',
      prompt:`Rôle : Responsable de la qualification commerciale, chargé d’une grille appliquée de la même façon à chaque demande.

Objectif : Construire une grille de qualification pour [ENTREPRISE] qui vend [OFFRE] à [TARGET_AUDIENCE], avec le cycle [CYCLE].

Contexte à fournir :
- Critères d’un bon client observés : [BONS_CLIENTS]
- Motifs de refus fréquents : [REFUS]
- Informations disponibles à l’entrée : [DONNEES_ENTREE]
- Contraintes de capacité : [CAPACITE]

Étapes :
1. Propose cinq critères vérifiables, chacun avec une échelle de 0 à 2 et une définition précise.
2. Indique pour chaque critère la source d’information et comment la vérifier.
3. Définis trois issues : qualifié, à compléter, refusé, avec les seuils.
4. Précise les cas où l’automatisation doit s’arrêter et un humain décider.
5. Prépare les questions à poser pour compléter une demande incomplète.
6. Liste les biais à surveiller et les informations à ne pas déduire.

Format attendu :
- Un tableau « critère | 0 | 1 | 2 | source ».
- Une règle de décision avec seuils.
- Trois questions de complément.

Critères de vérification :
- Chaque critère est observable, pas intuitif.
- Aucun score n’est présenté comme une probabilité de vente.
- Les cas ambigus sont explicitement renvoyés à un humain.

Contraintes : ne déduis pas de capacité financière à partir d’indices fragiles, ne collecte pas de donnée sensible, et termine par les trois critères à tester en premier.`,
      example:`## Grille

| Critère | 0 | 1 | 2 | Source |
|---|---|---|---|---|
| Besoin exprimé | Aucun | Vague | Précis et daté | Formulaire |
| Décideur identifié | Non | À confirmer | Confirmé | Échange |
| Zone desservie | Hors zone | Limitrophe | Couverte | Adresse |

**Décision** : qualifié si total ≥ 5 avec besoin ≥ 1 ; refusé si zone = 0 ; sinon à compléter.

**Questions de complément** : quel résultat attendez-vous et pour quelle date ; qui valide la décision ; où l’intervention doit-elle avoir lieu.`
    },
    en:{
      title:'Qualify leads with explicit criteria',
      description:'Define a reproducible qualification grid with signals to verify and the cases where a human must decide.',
      prompt:`Role: Sales qualification lead ensuring the same grid is applied to every enquiry.

Objective: Build a qualification grid for [BUSINESS_NAME], selling [OFFER] to [TARGET_AUDIENCE] with the cycle [CYCLE].

Input context:
- Observed criteria of good clients: [GOOD_CLIENTS]
- Frequent reasons for refusal: [REFUSALS]
- Information available at intake: [INTAKE_DATA]
- Capacity constraints: [CAPACITY]

Steps:
1. Propose five verifiable criteria, each scored 0 to 2 with a precise definition.
2. For each criterion, state the information source and how to verify it.
3. Define three outcomes: qualified, needs completion, refused, with thresholds.
4. Specify where automation must stop and a human decides.
5. Prepare the questions to complete an incomplete enquiry.
6. List the biases to watch and the information that must not be inferred.

Expected output:
- A table: criterion | 0 | 1 | 2 | source.
- A decision rule with thresholds.
- Three follow-up questions.

Verification criteria:
- Every criterion is observable, not intuitive.
- No score is presented as a probability of sale.
- Ambiguous cases are explicitly routed to a human.

Constraints: infer no financial capacity from weak signals, collect no sensitive data, and close with the three criteria to test first.`,
      example:`## Grid

| Criterion | 0 | 1 | 2 | Source |
|---|---|---|---|---|
| Expressed need | None | Vague | Precise and dated | Form |
| Decision maker identified | No | To confirm | Confirmed | Conversation |
| Area served | Outside | Borderline | Covered | Address |

**Decision**: qualified if total ≥ 5 with need ≥ 1; refused if area = 0; otherwise needs completion.

**Follow-up questions**: which outcome and by when; who approves the decision; where must the work happen.`
    }
  },
  {
    slug:'whatsapp-follow-up-sequence',
    category:'automation',
    subcategory:{fr:'WhatsApp',en:'WhatsApp'},
    difficulty:'beginner',
    tags:{fr:['WhatsApp','Relance','Consentement'],en:['WhatsApp','Follow-up','Consent']},
    compatible:['chatgpt','claude','gemini'],
    provenance:original,
    fr:{
      title:'Séquence de relance WhatsApp',
      description:'Préparer des messages de suivi courts, utiles et conformes au consentement, sans pression ni envoi automatisé non contrôlé.',
      prompt:`Rôle : Responsable de la relation client, chargé d’une relance professionnelle sur WhatsApp.

Objectif : Préparer une séquence de suivi pour les prospects de [ENTREPRISE] qui ont demandé [SERVICE], dans le cadre [CONTEXTE_CONSENTEMENT].

Contexte à fournir :
- Origine du consentement : [CONTEXTE_CONSENTEMENT]
- Étape du prospect dans le cycle : [CYCLE]
- Informations réellement utiles à apporter : [VALEUR]
- Contraintes de disponibilité : [DISPONIBILITE]

Étapes :
1. Vérifie que le consentement autorise un suivi, et indique ce qu’il faut faire s’il est ambigu.
2. Rédige trois messages de 400 caractères maximum : rappel du contexte, apport utile, proposition d’étape concrète.
3. Prévois un message de clôture respectueux si le prospect ne répond pas.
4. Définis les délais entre messages et le nombre maximal d’envois.
5. Signale les formulations à éviter : urgence artificielle, promesse de résultat, pression.
6. Précise ce qui doit rester manuel dans l’envoi.

Format attendu :
- Trois messages prêts à adapter, avec l’objectif de chacun.
- Un message de clôture.
- Une règle de cadence et une liste de formulations interdites.

Critères de vérification :
- Aucun message n’est envoyé sans consentement identifiable.
- Aucune promesse chiffrée ni fausse disponibilité n’apparaît.
- Le nombre de relances est limité et le refus clôt la séquence.

Contraintes : ne propose pas d’envoi massif automatisé, ne simule pas un message personnel trompeur, et termine par la vérification du consentement à faire.`,
      example:`## Messages

1. **Rappel** : « Bonjour, vous avez demandé un audit la semaine dernière. J’ai une question précise pour avancer : … »
2. **Apport** : « Voici un exemple de plan d’action que nous utilisons, sans engagement. »
3. **Étape** : « Souhaitez-vous un échange de quinze minutes cette semaine ? Deux créneaux possibles. »

**Clôture** : « Je clos le suivi pour ne pas encombrer votre messagerie. Écrivez-moi si le besoin revient. »

**Cadence** : trois messages maximum, espacés de cinq jours ouvrés, envoi manuel après relecture.`
    },
    en:{
      title:'WhatsApp follow-up sequence',
      description:'Prepare short, useful, consent-aware follow-up messages with no pressure and no uncontrolled automated sending.',
      prompt:`Role: Client relationship lead responsible for professional WhatsApp follow-up.

Objective: Prepare a follow-up sequence for [BUSINESS_NAME] prospects who requested [SERVICE], under [CONSENT_CONTEXT].

Input context:
- Origin of consent: [CONSENT_CONTEXT]
- Prospect stage in the cycle: [CYCLE]
- Information genuinely useful to provide: [VALUE]
- Availability constraints: [AVAILABILITY]

Steps:
1. Verify that consent permits follow-up, and state what to do if it is ambiguous.
2. Draft three messages of at most 400 characters: context reminder, useful contribution, concrete next step.
3. Prepare a respectful closing message if the prospect does not reply.
4. Define delays between messages and the maximum number of sends.
5. Flag wording to avoid: artificial urgency, outcome promises, pressure.
6. State what must stay manual in the sending process.

Expected output:
- Three ready-to-adapt messages, each with its objective.
- A closing message.
- A cadence rule and a list of forbidden wording.

Verification criteria:
- No message is sent without identifiable consent.
- No quantified promise or false availability appears.
- Follow-up attempts are limited and refusal ends the sequence.

Constraints: propose no automated mass sending, simulate no deceptive personal message, and close with the consent check to perform.`,
      example:`## Messages

1. **Reminder**: "Hello, you requested an audit last week. I have one precise question to move forward: …"
2. **Contribution**: "Here is an example action plan we use, with no commitment."
3. **Next step**: "Would a fifteen-minute call this week help? Two slots available."

**Closing**: "I'll close the follow-up so I don't clutter your inbox. Write to me if the need returns."

**Cadence**: three messages maximum, five working days apart, sent manually after review.`
    }
  },
  {
    slug:'multi-agent-orchestration-plan',
    category:'automation',
    subcategory:{fr:'Multi-agents',en:'Multi-agent'},
    difficulty:'advanced',
    tags:{fr:['Agents','Orchestration','Conception'],en:['Agents','Orchestration','Design']},
    compatible:['chatgpt','claude','gemini'],
    provenance:adapted('Multi-Agent Coding Workflow & Implementation Prompt Generator'),
    fr:{
      title:'Planifier une orchestration multi-agents',
      description:'Décider si plusieurs agents se justifient, comment ils se transmettent le travail et où un humain valide le résultat.',
      prompt:`Rôle : Architecte de systèmes multi-agents, chargé d’éviter la complexité inutile.

Objectif : Déterminer si la tâche [TACHE] nécessite plusieurs agents, et si oui, décrire leur orchestration pour [ENTREPRISE].

Contexte à fournir :
- Tâche complète et livrable attendu : [TACHE]
- Volume et fréquence : [VOLUME]
- Outils et données par étape : [OUTILS]
- Tolérance à l’erreur : [TOLERANCE]

Étapes :
1. Découpe la tâche en étapes avec entrée, sortie et critère de qualité.
2. Indique pour chaque étape si un seul agent suffit ; propose un découpage uniquement si une raison réelle existe (contexte, permissions, spécialisation).
3. Décris le contrat entre agents : format de passage, champs obligatoires, comportement en cas d’entrée invalide.
4. Définis le point de convergence : qui assemble, qui vérifie, qui décide en cas de désaccord.
5. Prévois la boucle maximale et le coût approximatif en appels.
6. Place la validation humaine avant toute action externe.

Format attendu :
- Un tableau « étape | agent | entrée | sortie | critère ».
- Un schéma textuel de l’orchestration.
- Une liste de raisons de refuser l’architecture multi-agents.

Critères de vérification :
- Chaque agent a une responsabilité distincte et justifiée.
- Le nombre d’appels est borné et annoncé.
- Aucune étape critique ne dépend d’un accord implicite entre agents.

Contraintes : ne propose pas de multi-agents si un seul agent suffit, ne cache pas le coût d’exécution, et termine par la recommandation explicite : un agent ou plusieurs.`,
      example:`## Découpage

| Étape | Agent | Entrée | Sortie | Critère |
|---|---|---|---|---|
| Analyse | Agent unique | Demande | Plan | Plan relu |
| Rédaction | Agent unique | Plan | Brouillon | Sources citées |
| Vérification | Humain | Brouillon | Validation | Faits contrôlés |

**Recommandation** : un seul agent suffit. Le découpage multi-agents ajouterait deux appels et un point de défaillance sans bénéfice mesurable.

**Boucle maximale** : deux tentatives, puis arrêt et reprise humaine.`
    },
    en:{
      title:'Plan multi-agent orchestration',
      description:'Decide whether multiple agents are justified, how they hand work over and where a human approves the result.',
      prompt:`Role: Multi-agent systems architect responsible for avoiding unnecessary complexity.

Objective: Determine whether [TASK] requires multiple agents and, if so, describe their orchestration for [BUSINESS_NAME].

Input context:
- Full task and expected deliverable: [TASK]
- Volume and frequency: [VOLUME]
- Tools and data per step: [TOOLS]
- Error tolerance: [TOLERANCE]

Steps:
1. Break the task into steps with input, output and quality criterion.
2. State for each step whether a single agent suffices; split only for a real reason (context, permissions, specialisation).
3. Describe the contract between agents: handover format, required fields, behaviour on invalid input.
4. Define the convergence point: who assembles, who verifies, who decides on disagreement.
5. Bound the maximum loop count and the approximate call cost.
6. Place human approval before any external action.

Expected output:
- A table: step | agent | input | output | criterion.
- A textual orchestration diagram.
- Reasons to reject the multi-agent design.

Verification criteria:
- Each agent has a distinct, justified responsibility.
- The call count is bounded and stated.
- No critical step relies on an implicit agreement between agents.

Constraints: propose no multi-agent design when one agent suffices, hide no execution cost, and close with an explicit recommendation: one agent or several.`,
      example:`## Breakdown

| Step | Agent | Input | Output | Criterion |
|---|---|---|---|---|
| Analysis | Single agent | Request | Plan | Reviewed plan |
| Drafting | Single agent | Plan | Draft | Sources cited |
| Verification | Human | Draft | Approval | Facts checked |

**Recommendation**: one agent suffices. A multi-agent split would add two calls and a failure point with no measurable benefit.

**Maximum loop**: two attempts, then stop and resume with a human.`
    }
  },
  {
    slug:'automation-monitoring-recovery',
    category:'automation',
    subcategory:{fr:'Supervision',en:'Monitoring'},
    difficulty:'advanced',
    tags:{fr:['Monitoring','Incident','Reprise'],en:['Monitoring','Incident','Recovery']},
    compatible:['chatgpt','claude','gemini'],
    provenance:original,
    fr:{
      title:'Superviser une automatisation et gérer la reprise',
      description:'Définir ce qu’on surveille, quand on alerte et comment reprendre un flux interrompu sans perdre ni dupliquer de données.',
      prompt:`Rôle : Responsable d’exploitation chargé de la fiabilité d’un flux automatisé en production.

Objectif : Définir la supervision et la procédure de reprise du flux [FLUX] de [ENTREPRISE], qui traite [VOLUME] opérations par jour.

Contexte à fournir :
- Étapes du flux et dépendances : [FLUX]
- Points de défaillance déjà observés : [INCIDENTS]
- Données critiques à ne pas perdre : [DONNEES_CRITIQUES]
- Équipe d’astreinte : [ASTREINTE]

Étapes :
1. Liste cinq signaux à surveiller, avec le seuil qui déclenche une alerte et la personne prévenue.
2. Distingue les alertes actionnables des alertes informatives.
3. Décris la procédure de reprise pas à pas, avec la vérification à faire avant chaque relance.
4. Précise comment éviter les doublons et comment détecter une écriture partielle.
5. Définis la durée de conservation des journaux et les données à ne jamais journaliser.
6. Propose un test d’incident à réaliser avant la mise en production.

Format attendu :
- Un tableau « signal | seuil | alerte | action ».
- Une procédure de reprise numérotée.
- Un scénario de test d’incident.

Critères de vérification :
- Chaque alerte conduit à une action définie.
- La reprise ne peut pas dupliquer une opération.
- Les journaux ne contiennent ni secret ni donnée personnelle inutile.

Contraintes : n’invente pas d’outil de supervision non disponible, ne propose pas de reprise silencieuse, et termine par le premier signal à mettre en place.`,
      example:`## Signaux

| Signal | Seuil | Alerte | Action |
|---|---|---|---|
| Échecs consécutifs | 3 | Immédiate | Suspendre le flux |
| Retard de file | > 15 min | Immédiate | Vérifier la dépendance |
| Doublons détectés | 1 | Immédiate | Bloquer l’écriture |
| Volume anormal | ±50 % | Différée | Contrôle humain |

**Reprise** : identifier la dernière opération réussie, vérifier son identifiant, relancer à partir de l’étape suivante, contrôler le résultat.

**Test d’incident** : couper volontairement une dépendance et vérifier que l’alerte arrive et que la reprise ne duplique rien.`
    },
    en:{
      title:'Monitor an automation and recover safely',
      description:'Define what to watch, when to alert and how to resume an interrupted flow without losing or duplicating data.',
      prompt:`Role: Operations lead responsible for the reliability of an automated production flow.

Objective: Define monitoring and recovery for the [FLOW] flow at [BUSINESS_NAME], processing [VOLUME] operations per day.

Input context:
- Flow steps and dependencies: [FLOW]
- Previously observed failure points: [INCIDENTS]
- Critical data that must not be lost: [CRITICAL_DATA]
- On-call team: [ON_CALL]

Steps:
1. List five signals to monitor, with the threshold that triggers an alert and who is notified.
2. Separate actionable alerts from informational ones.
3. Describe the recovery procedure step by step, with the check before each retry.
4. Explain how to prevent duplicates and how to detect a partial write.
5. Define log retention and the data that must never be logged.
6. Propose an incident test to run before production.

Expected output:
- A table: signal | threshold | alert | action.
- A numbered recovery procedure.
- An incident test scenario.

Verification criteria:
- Every alert leads to a defined action.
- Recovery cannot duplicate an operation.
- Logs contain no secret and no unnecessary personal data.

Constraints: invent no monitoring tool that is unavailable, propose no silent recovery, and close with the first signal to implement.`,
      example:`## Signals

| Signal | Threshold | Alert | Action |
|---|---|---|---|
| Consecutive failures | 3 | Immediate | Suspend the flow |
| Queue delay | > 15 min | Immediate | Check the dependency |
| Duplicates detected | 1 | Immediate | Block the write |
| Abnormal volume | ±50% | Deferred | Human review |

**Recovery**: identify the last successful operation, verify its identifier, resume from the next step, check the result.

**Incident test**: deliberately drop a dependency and confirm the alert arrives and recovery duplicates nothing.`
    }
  }
];
