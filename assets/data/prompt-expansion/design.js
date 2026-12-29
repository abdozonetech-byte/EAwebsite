const adapted=(act)=>({status:'revised',origin:`Adapted from the prompts.chat CC0 prompt "${act}"`,sourceUrl:'https://github.com/f/prompts.chat',license:'CC0-1.0',revisionScope:'Topic selected from the CC0 corpus; prompt body, structure and verification criteria rewritten for this library. No source wording reproduced.'});
const original={status:'newly_authored',origin:'Original editorial prompt by Elboubakry',sourceUrl:'https://elboubakry.com/prompts/',license:'Site content',revisionScope:'Authored for the Elboubakry library; not a reproduction of an external prompt.'};

export default [
  {
    slug:'saas-dashboard-design-brief',
    category:'design',
    subcategory:{fr:'Tableau de bord',en:'Dashboard'},
    difficulty:'advanced',
    tags:{fr:['SaaS','Dashboard','Interface'],en:['SaaS','Dashboard','Interface']},
    compatible:['chatgpt','claude','gemini'],
    provenance:adapted('Sidebar Dashboard Design'),
    fr:{
      title:'Brief de design d’un tableau de bord SaaS',
      description:'Structurer un tableau de bord autour des décisions de l’utilisateur, avec hiérarchie, densité, états et règles de cohérence.',
      prompt:`Rôle : Designer produit senior chargé d’un tableau de bord réellement utilisé.

Objectif : Produire le brief de design du tableau de bord de [PRODUIT] pour [UTILISATEURS], avec les données [DONNEES_DISPONIBLES].

Contexte à fournir :
- Trois décisions que l’utilisateur prend dans cet écran : [DECISIONS]
- Données et fréquence de mise à jour : [DONNEES_DISPONIBLES]
- Contraintes d’écran et de densité : [CONTRAINTES]
- Identité visuelle existante : [IDENTITE]

Étapes :
1. Classe les informations par décision servie, puis par fréquence de consultation.
2. Définis une hiérarchie en trois niveaux : indicateur principal, contexte, détails.
3. Propose la structure de page : navigation, en-tête, zone d’indicateurs, tableau ou liste, actions.
4. Décris les états : chargement, vide, erreur, données partielles, absence de permission.
5. Précise les règles de nombre, de date et d’unité, ainsi que le comportement sur petit écran.
6. Liste les critères d’accessibilité et de lisibilité à vérifier.

Format attendu :
- Une description écran par zone.
- Un tableau « information | décision servie | priorité d’affichage ».
- Une liste d’états et de critères.

Critères de vérification :
- Chaque indicateur est relié à une décision réelle.
- Aucun graphique n’est proposé sans données disponibles.
- Les états vides et d’erreur sont traités, pas seulement le cas idéal.

Contraintes : n’ajoute pas de métrique décorative, ne suppose pas de données absentes, et termine par les trois éléments à valider avec l’utilisateur.`,
      example:`## Hiérarchie

1. Indicateur principal : demandes à traiter aujourd’hui.
2. Contexte : évolution sur sept jours.
3. Détails : liste filtrable avec statut.

| Information | Décision servie | Priorité |
|---|---|---|
| Demandes en attente | Prioriser la journée | Haute |
| Délai moyen de réponse | Détecter un retard | Moyenne |
| Volume par source | Arbitrer l’acquisition | Basse |

**États** : chargement progressif, liste vide avec action, erreur avec reprise, permission insuffisante expliquée.

**Petit écran** : indicateur principal et liste, détails repliés.`
    },
    en:{
      title:'SaaS dashboard design brief',
      description:'Structure a dashboard around user decisions, with hierarchy, density, states and consistency rules.',
      prompt:`Role: Senior product designer responsible for a dashboard people actually use.

Objective: Produce the design brief for the [PRODUCT] dashboard serving [USERS], with the data [AVAILABLE_DATA].

Input context:
- Three decisions the user makes on this screen: [DECISIONS]
- Data and refresh frequency: [AVAILABLE_DATA]
- Screen and density constraints: [CONSTRAINTS]
- Existing visual identity: [IDENTITY]

Steps:
1. Rank information by the decision it serves, then by viewing frequency.
2. Define a three-level hierarchy: primary indicator, context, detail.
3. Propose the page structure: navigation, header, indicator area, table or list, actions.
4. Describe states: loading, empty, error, partial data, insufficient permission.
5. Specify number, date and unit rules, plus behaviour on small screens.
6. List the accessibility and legibility criteria to verify.

Expected output:
- A zone-by-zone screen description.
- A table: information | decision served | display priority.
- A list of states and criteria.

Verification criteria:
- Every indicator maps to a real decision.
- No chart is proposed without available data.
- Empty and error states are handled, not just the ideal case.

Constraints: add no decorative metric, assume no missing data, and close with the three items to validate with the user.`,
      example:`## Hierarchy

1. Primary indicator: requests to handle today.
2. Context: seven-day trend.
3. Detail: filterable list with status.

| Information | Decision served | Priority |
|---|---|---|
| Pending requests | Prioritise the day | High |
| Average response delay | Detect a delay | Medium |
| Volume by source | Arbitrate acquisition | Low |

**States**: progressive loading, empty list with action, error with retry, insufficient permission explained.

**Small screen**: primary indicator and list, details collapsed.`
    }
  },
  {
    slug:'landing-page-ux-improvement',
    category:'design',
    subcategory:{fr:'UX',en:'UX'},
    difficulty:'intermediate',
    tags:{fr:['UX','Conversion','Lecture'],en:['UX','Conversion','Reading']},
    compatible:['chatgpt','claude','gemini'],
    provenance:original,
    fr:{
      title:'Améliorer l’UX d’une page existante',
      description:'Repérer les obstacles de lecture et de décision sur une page, et proposer des corrections ordonnées par impact et effort.',
      prompt:`Rôle : Designer UX chargé d’une amélioration mesurable sur une page existante.

Objectif : Analyser la page [PAGE_URL] de [ENTREPRISE] et proposer des corrections UX classées par impact et effort.

Contexte à fournir :
- Objectif de la page : [OBJECTIF_PAGE]
- Public et motif de visite : [TARGET_AUDIENCE]
- Contenu actuel ou capture décrite : [CONTENU]
- Contraintes de marque et techniques : [CONTRAINTES]

Étapes :
1. Évalue la page dans l’ordre de lecture réel : premier écran, promesse, preuve, objections, action.
2. Repère trois obstacles : ambiguïté de l’offre, manque de preuve, action peu claire.
3. Propose une correction par obstacle, en indiquant l’élément à modifier et le texte proposé.
4. Classe les corrections par impact attendu et effort, sans promettre de gain.
5. Décris les états de l’action principale : au repos, focus, chargement, erreur, succès.
6. Définis la mesure de suivi et la durée d’observation.

Format attendu :
- Une lecture critique en cinq points.
- Un tableau « obstacle | correction | effort | mesure ».
- Une liste d’états de l’action principale.

Critères de vérification :
- Chaque obstacle s’appuie sur un élément concret de la page.
- Aucun gain de conversion n’est promis.
- Les corrections respectent l’identité existante.

Contraintes : ne propose pas de refonte complète, ne modifie pas la marque, et termine par la correction la moins coûteuse.`,
      example:`## Lecture critique

1. Le premier écran décrit l’entreprise, pas le problème du visiteur.
2. La preuve arrive après trois paragraphes.
3. Deux appels à l’action différents se concurrencent.
4. Aucun délai de réponse n’est annoncé.
5. Le formulaire demande un champ sans utilité visible.

| Obstacle | Correction | Effort | Mesure |
|---|---|---|---|
| Promesse floue | Titre orienté résultat client | Faible | Clics sur l’action |
| Preuve tardive | Déplacer le cas en haut | Faible | Temps de lecture |
| Actions concurrentes | Garder une action principale | Moyen | Taux de clic |

**États de l’action** : repos, focus visible, chargement, erreur explicite, confirmation avec délai annoncé.`
    },
    en:{
      title:'Improve the UX of an existing page',
      description:'Spot reading and decision obstacles on a page and propose fixes ordered by impact and effort.',
      prompt:`Role: UX designer responsible for a measurable improvement on an existing page.

Objective: Analyse [PAGE_URL] at [BUSINESS_NAME] and propose UX fixes ranked by impact and effort.

Input context:
- Page objective: [PAGE_GOAL]
- Audience and reason for visiting: [TARGET_AUDIENCE]
- Current content or described screenshot: [CONTENT]
- Brand and technical constraints: [CONSTRAINTS]

Steps:
1. Assess the page in real reading order: first screen, promise, proof, objections, action.
2. Identify three obstacles: offer ambiguity, missing proof, unclear action.
3. Propose one fix per obstacle, naming the element to change and the proposed copy.
4. Rank fixes by expected impact and effort, promising no gain.
5. Describe the primary action states: rest, focus, loading, error, success.
6. Define the tracking measure and observation window.

Expected output:
- A five-point critical read.
- A table: obstacle | fix | effort | measure.
- A list of primary action states.

Verification criteria:
- Every obstacle rests on a concrete page element.
- No conversion gain is promised.
- Fixes respect the existing identity.

Constraints: propose no full redesign, change no branding, and close with the least expensive fix.`,
      example:`## Critical read

1. The first screen describes the company, not the visitor's problem.
2. Proof arrives after three paragraphs.
3. Two different calls to action compete.
4. No response delay is announced.
5. The form asks for a field with no visible purpose.

| Obstacle | Fix | Effort | Measure |
|---|---|---|---|
| Vague promise | Client-outcome headline | Low | Action clicks |
| Late proof | Move the case higher | Low | Reading time |
| Competing actions | Keep one primary action | Medium | Click rate |

**Action states**: rest, visible focus, loading, explicit error, confirmation with stated delay.`
    }
  },
  {
    slug:'design-system-generation',
    category:'design',
    subcategory:{fr:'Design system',en:'Design system'},
    difficulty:'advanced',
    tags:{fr:['Design system','Composants','Cohérence'],en:['Design system','Components','Consistency']},
    compatible:['chatgpt','claude','gemini'],
    provenance:adapted('Design System Extraction Prompt Kit'),
    fr:{
      title:'Construire un design system minimal',
      description:'Définir les fondations, les composants et les règles d’usage d’un design system utile, sans produire un catalogue inutilisé.',
      prompt:`Rôle : Designer système chargé d’une cohérence applicable par une petite équipe.

Objectif : Définir un design system minimal pour [PRODUIT] ou [SITE], avec l’identité existante [IDENTITE] et une équipe de [TAILLE_EQUIPE].

Contexte à fournir :
- Écrans ou composants déjà existants : [EXISTANT]
- Problèmes de cohérence observés : [INCOHERENCES]
- Contraintes techniques : [TECH_STACK]
- Priorités produit : [PRIORITES]

Étapes :
1. Définis les fondations : couleurs avec rôles, typographie avec échelle, espacement, rayons, ombres, états de focus.
2. Choisis les cinq composants les plus utilisés et décris leurs variantes et états.
3. Établis les règles d’usage : quand utiliser quoi, et ce qui est interdit.
4. Précise les règles d’accessibilité : contraste, taille de cible, focus visible, libellés.
5. Propose une organisation de fichiers compréhensible.
6. Indique ce qu’il ne faut pas inclure dans la première version.

Format attendu :
- Une liste de fondations avec valeurs et rôles.
- Une fiche par composant : usage, variantes, états, règles.
- Une liste d’exclusions pour la V1.

Critères de vérification :
- Chaque couleur et chaque taille a un rôle nommé.
- Chaque composant possède des états définis, dont le focus et l’erreur.
- Les contrastes proposés sont vérifiables.

Contraintes : ne crée pas de composant sans usage réel, n’introduis pas de dépendance lourde, et termine par les trois composants à produire en premier.`,
      example:`## Fondations

- Couleur principale : action et lien. Couleur d’alerte : erreur uniquement.
- Échelle typographique : 4 tailles, une seule pour le corps de texte.
- Espacement : multiples de 4.
- Focus : contour visible de 3 px sur tous les éléments interactifs.

## Composant — Bouton

Usage : action principale unique par zone.
Variantes : primaire, secondaire, discret.
États : repos, survol, focus, actif, chargement, désactivé.

**Exclusions V1** : tableaux avancés, graphiques, animations de page.

**À produire d’abord** : bouton, champ, carte.`
    },
    en:{
      title:'Build a minimal design system',
      description:'Define foundations, components and usage rules for a useful design system, without producing an unused catalogue.',
      prompt:`Role: Design system designer responsible for consistency a small team can apply.

Objective: Define a minimal design system for [PRODUCT] or [WEBSITE], with the existing identity [IDENTITY] and a team of [TEAM_SIZE].

Input context:
- Existing screens or components: [EXISTING]
- Observed consistency problems: [INCONSISTENCIES]
- Technical constraints: [TECH_STACK]
- Product priorities: [PRIORITIES]

Steps:
1. Define foundations: colours with roles, type scale, spacing, radii, shadows, focus states.
2. Choose the five most used components and describe variants and states.
3. Set usage rules: when to use what, and what is forbidden.
4. Specify accessibility rules: contrast, target size, visible focus, labels.
5. Propose a comprehensible file organisation.
6. State what must not be included in the first version.

Expected output:
- Foundations with values and roles.
- One sheet per component: usage, variants, states, rules.
- A V1 exclusion list.

Verification criteria:
- Every colour and size has a named role.
- Every component has defined states, including focus and error.
- Proposed contrasts are verifiable.

Constraints: create no component without real usage, introduce no heavy dependency, and close with the three components to build first.`,
      example:`## Foundations

- Primary colour: action and link. Alert colour: errors only.
- Type scale: four sizes, one for body text.
- Spacing: multiples of 4.
- Focus: visible 3px outline on every interactive element.

## Component — Button

Usage: one primary action per area.
Variants: primary, secondary, quiet.
States: rest, hover, focus, active, loading, disabled.

**V1 exclusions**: advanced tables, charts, page animations.

**Build first**: button, field, card.`
    }
  },
  {
    slug:'mobile-accessibility-review',
    category:'design',
    subcategory:{fr:'Accessibilité',en:'Accessibility'},
    difficulty:'intermediate',
    tags:{fr:['Accessibilité','Mobile','Clavier'],en:['Accessibility','Mobile','Keyboard']},
    compatible:['chatgpt','claude','gemini'],
    provenance:adapted('Accessibility Auditor'),
    fr:{
      title:'Revue d’accessibilité sur mobile',
      description:'Vérifier une interface mobile sur les points qui bloquent réellement : contraste, cibles tactiles, focus, libellés et zoom.',
      prompt:`Rôle : Auditeur accessibilité, chargé de constats vérifiables et de correctifs applicables.

Objectif : Revoir l’écran [ECRAN] de [PRODUIT] sur mobile et lister les problèmes d’accessibilité par gravité.

Contexte à fournir :
- Description de l’écran ou code disponible : [ECRAN]
- Public visé, dont utilisateurs en situation de handicap : [TARGET_AUDIENCE]
- Contraintes techniques : [TECH_STACK]
- Référentiel applicable : [REFERENTIEL]

Étapes :
1. Vérifie la structure : titres, ordre de lecture, zones nommées, langue.
2. Contrôle les contrastes de texte et d’éléments d’interface, avec les valeurs fournies.
3. Examine les cibles tactiles : taille, espacement, précision.
4. Vérifie la navigation au clavier et au lecteur d’écran : ordre, focus visible, libellés, messages d’erreur.
5. Teste le zoom et l’augmentation de la taille du texte.
6. Classe les problèmes en bloquant, important, mineur, avec le correctif exact.

Format attendu :
- Un tableau « problème | preuve | gravité | correctif ».
- Une liste de tests manuels à effectuer.
- Une liste de points conformes vérifiés.

Critères de vérification :
- Chaque constat est observable, avec la méthode utilisée.
- Aucun problème n’est déclaré sans preuve.
- Les correctifs sont concrets et réalisables.

Contraintes : ne prétends pas à une conformité complète sans tests réels, n’invente pas de mesure de contraste, et termine par les trois corrections prioritaires.`,
      example:`## Constats

| Problème | Preuve | Gravité | Correctif |
|---|---|---|---|
| Cible tactile de 28 px | Mesure sur l’icône | Bloquant | Minimum 44 px |
| Focus invisible | Navigation clavier | Bloquant | Contour visible 3 px |
| Libellé d’icône absent | Lecteur d’écran | Important | Ajouter un nom accessible |
| Texte à 14 px non redimensionnable | Zoom 200 % | Important | Autoriser l’agrandissement |

**Tests manuels** : parcours complet au clavier, lecteur d’écran, zoom 200 %, mode contraste élevé.

**Conformes vérifiés** : hiérarchie des titres, langue déclarée, contrastes du texte principal.`
    },
    en:{
      title:'Mobile accessibility review',
      description:'Check a mobile interface on the points that actually block people: contrast, touch targets, focus, labels and zoom.',
      prompt:`Role: Accessibility auditor producing verifiable findings and applicable fixes.

Objective: Review the [SCREEN] screen of [PRODUCT] on mobile and list accessibility problems by severity.

Input context:
- Screen description or available code: [SCREEN]
- Target audience, including disabled users: [TARGET_AUDIENCE]
- Technical constraints: [TECH_STACK]
- Applicable standard: [STANDARD]

Steps:
1. Check structure: headings, reading order, named regions, language.
2. Check text and interface element contrast using the supplied values.
3. Examine touch targets: size, spacing, precision.
4. Check keyboard and screen reader navigation: order, visible focus, labels, error messages.
5. Test zoom and text size increase.
6. Classify problems as blocking, important, minor, with the exact fix.

Expected output:
- A table: problem | evidence | severity | fix.
- Manual tests to perform.
- Verified compliant points.

Verification criteria:
- Every finding is observable, with the method used.
- No problem is declared without evidence.
- Fixes are concrete and feasible.

Constraints: claim no full conformance without real tests, invent no contrast measurement, and close with the three priority fixes.`,
      example:`## Findings

| Problem | Evidence | Severity | Fix |
|---|---|---|---|
| 28px touch target | Measured on the icon | Blocking | Minimum 44px |
| Invisible focus | Keyboard navigation | Blocking | Visible 3px outline |
| Icon without label | Screen reader | Important | Add accessible name |
| 14px text not resizable | 200% zoom | Important | Allow enlargement |

**Manual tests**: full keyboard path, screen reader, 200% zoom, high contrast mode.

**Verified compliant**: heading hierarchy, declared language, main text contrast.`
    }
  },
  {
    slug:'conversion-oriented-web-design',
    category:'design',
    subcategory:{fr:'Design de conversion',en:'Conversion design'},
    difficulty:'intermediate',
    tags:{fr:['Design','Conversion','Hiérarchie'],en:['Design','Conversion','Hierarchy']},
    compatible:['chatgpt','claude','gemini'],
    provenance:original,
    fr:{
      title:'Concevoir une page orientée conversion',
      description:'Organiser une page autour d’une action unique, avec une hiérarchie visuelle qui rend la décision évidente sans pression.',
      prompt:`Rôle : Designer orienté conversion, chargé d’une page claire et non manipulatoire.

Objectif : Concevoir la structure visuelle de la page [PAGE] pour [ENTREPRISE], avec l’action unique [OBJECTIF_CONVERSION].

Contexte à fournir :
- Offre et prix : [OFFRE]
- Public et niveau de connaissance : [TARGET_AUDIENCE]
- Preuves autorisées : [PREUVES]
- Identité visuelle : [IDENTITE]

Étapes :
1. Définis l’action unique et ce que le visiteur doit comprendre avant de l’accomplir.
2. Propose une hiérarchie visuelle : un titre dominant, un sous-titre explicatif, une preuve visible, une action.
3. Décris la composition par section, avec le poids visuel de chacune.
4. Place les objections à l’endroit où elles apparaissent réellement.
5. Précise les états de l’action et le comportement sur mobile.
6. Liste ce qu’il faut supprimer : éléments concurrents, animations inutiles, textes creux.

Format attendu :
- Un schéma de page section par section avec poids visuel.
- Un tableau « objection | emplacement | preuve ».
- Une liste d’éléments à supprimer.

Critères de vérification :
- Une seule action principale par écran.
- Aucune technique de pression artificielle n’est proposée.
- Les preuves citées existent réellement.

Contraintes : n’utilise pas de faux compte à rebours, ne promets pas de résultat, et termine par les trois éléments à tester en priorité.`,
      example:`## Hiérarchie

1. Titre : résultat concret attendu.
2. Sous-titre : pour qui et dans quel délai.
3. Preuve : cas documenté, visible sans défilement.
4. Action : bouton unique, libellé explicite.

| Objection | Emplacement | Preuve |
|---|---|---|
| « Est-ce pour moi ? » | Sous le titre | Segment décrit |
| « Combien de temps ? » | Avant l’action | Délai annoncé |
| « Et si ça ne marche pas ? » | Sous le bouton | Conditions claires |

**À supprimer** : bandeau promotionnel, carrousel automatique, second bouton concurrent.

**À tester d’abord** : titre, emplacement de la preuve, libellé du bouton.`
    },
    en:{
      title:'Design a conversion-oriented page',
      description:'Organise a page around one action, with a visual hierarchy that makes the decision obvious without pressure.',
      prompt:`Role: Conversion-oriented designer responsible for a clear, non-manipulative page.

Objective: Design the visual structure of the [PAGE] page for [BUSINESS_NAME], with the single action [CONVERSION_GOAL].

Input context:
- Offer and price: [OFFER]
- Audience and knowledge level: [TARGET_AUDIENCE]
- Authorised proof: [PROOF]
- Visual identity: [IDENTITY]

Steps:
1. Define the single action and what the visitor must understand before taking it.
2. Propose a visual hierarchy: one dominant headline, explanatory subheadline, visible proof, one action.
3. Describe the composition per section, with each section's visual weight.
4. Place objections where they actually appear.
5. Specify action states and mobile behaviour.
6. List what to remove: competing elements, useless animation, empty copy.

Expected output:
- A section-by-section page schematic with visual weight.
- A table: objection | placement | proof.
- A removal list.

Verification criteria:
- One primary action per screen.
- No artificial pressure technique is proposed.
- Cited proof genuinely exists.

Constraints: use no fake countdown, promise no outcome, and close with the three elements to test first.`,
      example:`## Hierarchy

1. Headline: the concrete result expected.
2. Subheadline: for whom and in what timeframe.
3. Proof: documented case, visible without scrolling.
4. Action: single button, explicit label.

| Objection | Placement | Proof |
|---|---|---|
| "Is this for me?" | Under the headline | Segment described |
| "How long?" | Before the action | Stated timeframe |
| "What if it fails?" | Under the button | Clear terms |

**Remove**: promo banner, auto-rotating carousel, competing second button.

**Test first**: headline, proof placement, button label.`
    }
  },
  {
    slug:'ui-component-specification',
    category:'design',
    subcategory:{fr:'Composants UI',en:'UI components'},
    difficulty:'intermediate',
    tags:{fr:['Composants','Spécification','États'],en:['Components','Specification','States']},
    compatible:['codex','chatgpt','claude'],
    provenance:adapted('Component Documentation'),
    fr:{
      title:'Spécifier un composant d’interface',
      description:'Décrire un composant utilisable par un développeur : variantes, états, comportement, accessibilité et cas limites.',
      prompt:`Rôle : Designer système travaillant avec des développeurs.

Objectif : Spécifier le composant [COMPOSANT] pour [PRODUIT], destiné à être implémenté dans [TECH_STACK].

Contexte à fournir :
- Usages prévus du composant : [USAGES]
- Contraintes de design existantes : [CONTRAINTES]
- Données ou actions qu’il manipule : [DONNEES]
- Navigateurs et appareils ciblés : [CIBLES]

Étapes :
1. Décris l’anatomie du composant : parties, ordre, contenu obligatoire et optionnel.
2. Liste les variantes réellement nécessaires, et celles qui n’existent pas.
3. Décris tous les états : repos, survol, focus, actif, désactivé, chargement, erreur, succès, vide.
4. Précise le comportement clavier, les rôles et attributs d’accessibilité attendus.
5. Définis les règles de contenu : longueur maximale, troncature, langue, pluriel.
6. Donne des critères d’acceptation testables pour l’implémentation.

Format attendu :
- Une anatomie décrite et nommée.
- Un tableau « état | apparence | comportement ».
- Une liste de critères d’acceptation.

Critères de vérification :
- Chaque état a un comportement décrit, pas seulement une couleur.
- Les règles d’accessibilité sont explicites.
- Aucune variante n’est ajoutée sans usage identifié.

Contraintes : ne spécifie pas de composant dépendant d’une bibliothèque non citée, et termine par les trois critères d’acceptation les plus importants.`,
      example:`## Anatomie

Conteneur, libellé, texte d’aide, message d’erreur, icône optionnelle.

| État | Apparence | Comportement |
|---|---|---|
| Repos | Bordure neutre | — |
| Focus | Contour visible | Déclenché au clavier |
| Erreur | Bordure et texte d’erreur | Annoncé au lecteur d’écran |
| Chargement | Indicateur intégré | Champ non modifiable |

**Clavier** : tabulation dans l’ordre, Entrée valide, Échap annule si applicable.

**Critères** : libellé toujours visible, erreur liée au champ, cible de 44 px minimum.`
    },
    en:{
      title:'Specify a UI component',
      description:'Describe a component a developer can build: variants, states, behaviour, accessibility and edge cases.',
      prompt:`Role: Design system designer working with developers.

Objective: Specify the [COMPONENT] component for [PRODUCT], to be implemented in [TECH_STACK].

Input context:
- Intended uses of the component: [USES]
- Existing design constraints: [CONSTRAINTS]
- Data or actions it handles: [DATA]
- Target browsers and devices: [TARGETS]

Steps:
1. Describe the anatomy: parts, order, required and optional content.
2. List the genuinely necessary variants, and the ones that do not exist.
3. Describe every state: rest, hover, focus, active, disabled, loading, error, success, empty.
4. Specify keyboard behaviour and expected accessibility roles and attributes.
5. Define content rules: maximum length, truncation, language, pluralisation.
6. Provide testable acceptance criteria for implementation.

Expected output:
- A named anatomy description.
- A table: state | appearance | behaviour.
- Acceptance criteria.

Verification criteria:
- Every state has described behaviour, not just a colour.
- Accessibility rules are explicit.
- No variant is added without an identified use.

Constraints: specify no component dependent on an unlisted library, and close with the three most important acceptance criteria.`,
      example:`## Anatomy

Container, label, helper text, error message, optional icon.

| State | Appearance | Behaviour |
|---|---|---|
| Rest | Neutral border | — |
| Focus | Visible outline | Triggered by keyboard |
| Error | Border and error text | Announced to screen readers |
| Loading | Inline indicator | Field not editable |

**Keyboard**: tab in order, Enter submits, Escape cancels where applicable.

**Criteria**: label always visible, error linked to the field, 44px minimum target.`
    }
  },
  {
    slug:'product-ux-audit',
    category:'design',
    subcategory:{fr:'Audit UX',en:'UX audit'},
    difficulty:'advanced',
    tags:{fr:['Audit','UX','Priorisation'],en:['Audit','UX','Prioritisation']},
    compatible:['chatgpt','claude','gemini'],
    provenance:adapted('Architecture & UI/UX Audit'),
    fr:{
      title:'Audit UX d’un produit existant',
      description:'Évaluer un parcours produit complet et prioriser les corrections selon la gêne réelle pour l’utilisateur, pas selon l’esthétique.',
      prompt:`Rôle : Auditeur UX produit, chargé d’un diagnostic priorisé et argumenté.

Objectif : Auditer le parcours [PARCOURS] de [PRODUIT] utilisé par [UTILISATEURS], et proposer un plan de correction.

Contexte à fournir :
- Étapes du parcours et écrans : [PARCOURS]
- Retours utilisateurs disponibles : [RETOURS]
- Données d’usage : [DONNEES]
- Contraintes techniques : [CONTRAINTES]

Étapes :
1. Décris le parcours étape par étape, avec l’objectif de l’utilisateur à chaque étape.
2. Identifie les points de rupture : incompréhension, attente, perte de contexte, erreur non récupérable.
3. Appuie chaque constat sur un retour, une donnée ou une observation d’écran.
4. Classe les problèmes par gêne utilisateur et fréquence, puis par effort de correction.
5. Propose un plan en trois vagues : corrections rapides, refonte ciblée, améliorations différées.
6. Définis la mesure de succès par vague.

Format attendu :
- Un tableau « étape | problème | preuve | gêne | effort ».
- Un plan en trois vagues.
- Une liste de mesures de succès.

Critères de vérification :
- Chaque problème est appuyé par une preuve.
- Les priorités ne reposent pas sur un avis esthétique.
- Les corrections rapides sont réellement réalisables.

Contraintes : ne propose pas de refonte totale sans preuve, n’invente pas de retour utilisateur, et termine par la première vague.`,
      example:`## Constats

| Étape | Problème | Preuve | Gêne | Effort |
|---|---|---|---|---|
| Création | Formulaire de 9 champs | Donnée d’abandon | Élevée | Moyen |
| Import | Aucun modèle fourni | Observation d’écran | Élevée | Faible |
| Erreur | Message technique | Capture | Moyenne | Faible |

## Plan

1. **Vague 1** : modèle d’import, message d’erreur lisible, réduction à 5 champs.
2. **Vague 2** : sauvegarde automatique du brouillon.
3. **Vague 3** : parcours guidé pour les nouveaux comptes.

**Mesures** : taux de complétion, reprises après erreur, temps jusqu’au premier import réussi.`
    },
    en:{
      title:'Product UX audit',
      description:'Assess a full product journey and prioritise fixes by real user friction, not aesthetics.',
      prompt:`Role: Product UX auditor delivering a prioritised, argued diagnosis.

Objective: Audit the [JOURNEY] journey of [PRODUCT] used by [USERS], and propose a correction plan.

Input context:
- Journey stages and screens: [JOURNEY]
- Available user feedback: [FEEDBACK]
- Usage data: [DATA]
- Technical constraints: [CONSTRAINTS]

Steps:
1. Describe the journey step by step with the user's goal at each stage.
2. Identify breakpoints: misunderstanding, waiting, lost context, unrecoverable error.
3. Support each finding with feedback, data or screen observation.
4. Rank problems by user friction and frequency, then by fix effort.
5. Propose a three-wave plan: quick fixes, targeted redesign, deferred improvements.
6. Define the success measure per wave.

Expected output:
- A table: stage | problem | evidence | friction | effort.
- A three-wave plan.
- Success measures.

Verification criteria:
- Every problem is supported by evidence.
- Priorities do not rest on aesthetic opinion.
- Quick fixes are genuinely feasible.

Constraints: propose no full redesign without evidence, invent no user feedback, and close with the first wave.`,
      example:`## Findings

| Stage | Problem | Evidence | Friction | Effort |
|---|---|---|---|---|
| Creation | Nine-field form | Drop-off data | High | Medium |
| Import | No template provided | Screen observation | High | Low |
| Error | Technical message | Screenshot | Medium | Low |

## Plan

1. **Wave 1**: import template, readable error message, reduce to five fields.
2. **Wave 2**: automatic draft saving.
3. **Wave 3**: guided journey for new accounts.

**Measures**: completion rate, retries after error, time to first successful import.`
    }
  }
];
