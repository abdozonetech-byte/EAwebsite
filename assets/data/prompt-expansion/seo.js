const adapted=(act)=>({status:'revised',origin:`Adapted from the prompts.chat CC0 prompt "${act}"`,sourceUrl:'https://github.com/f/prompts.chat',license:'CC0-1.0',revisionScope:'Topic selected from the CC0 corpus; prompt body, structure and verification criteria rewritten for this library. No source wording reproduced.'});
const original={status:'newly_authored',origin:'Original editorial prompt by Elboubakry',sourceUrl:'https://elboubakry.com/prompts/',license:'Site content',revisionScope:'Authored for the Elboubakry library; not a reproduction of an external prompt.'};

export default [
  {
    slug:'technical-seo-audit',
    category:'seo',
    subcategory:{fr:'SEO technique',en:'Technical SEO'},
    difficulty:'advanced',
    tags:{fr:['SEO','Audit','Technique'],en:['SEO','Audit','Technical']},
    compatible:['chatgpt','claude','gemini'],
    provenance:adapted('SEO specialist'),
    fr:{
      title:'Audit SEO technique d’un site',
      description:'Prioriser les problèmes techniques qui bloquent réellement l’exploration et l’indexation, avec une méthode de vérification pour chaque constat.',
      prompt:`Rôle : Consultant SEO technique, chargé d’un audit vérifiable et non d’une liste de bonnes pratiques génériques.

Objectif : Auditer [SITE_URL] pour [ENTREPRISE] et produire une liste priorisée de problèmes d’exploration, d’indexation et de performance, chacun avec une preuve et une correction.

Contexte à fournir :
- URL du site et principales sections : [SITE_URL]
- Technologie et contraintes d’accès : [TECH_STACK]
- Données disponibles (Search Console, journaux, crawl) : [DONNEES]
- Objectif commercial du site : [BUSINESS_GOAL]

Étapes :
1. Sépare ce qui est vérifiable avec [DONNEES] de ce qui exige un accès supplémentaire.
2. Examine dans l’ordre : accessibilité aux robots, indexabilité, canoniques, doublons, pagination, redirections, données structurées, vitesse ressentie.
3. Pour chaque problème, indique l’URL concernée, la preuve observée, l’impact estimé et la correction exacte.
4. Classe par gravité en trois niveaux : bloquant, coûteux, à surveiller.
5. Signale les faux positifs fréquents à écarter avant d’agir.
6. Propose un ordre d’exécution sur quatre semaines avec un contrôle après chaque lot.

Format attendu :
- Un tableau « problème | preuve | impact | correction | effort ».
- Une liste des vérifications à faire dans Search Console.
- Un plan de contrôle après correction.

Critères de vérification :
- Chaque problème est appuyé par une preuve citée, pas par une supposition.
- Aucun volume de trafic ni gain de position n’est promises.
- Les éléments non vérifiables sont explicitement marqués comme tels.

Contraintes : n’invente pas de résultat d’audit, ne recommande pas de technique risquée sans avertissement, et termine par les cinq contrôles à faire avant de publier les corrections.`,
      example:`## Constats priorisés

| Problème | Preuve | Impact | Correction | Effort |
|---|---|---|---|---|
| Pages filtrées indexées | Deux URLs sans canonical | Doublons | Canonique vers la page mère | Faible |
| Redirections en chaîne | 301 vers 301 | Perte de signal | Redirection directe | Faible |
| Sitemap obsolète | URL retirée listée | Crawl inutile | Régénérer au build | Moyen |

**Non vérifiable sans accès** : vitesse serveur réelle, journaux d’accès, taux de couverture complet.

**Contrôles après correction** : indexation, canoniques, sitemap, erreurs 5xx, redirections.`
    },
    en:{
      title:'Technical SEO audit for a website',
      description:'Prioritise the technical issues that actually block crawling and indexing, with a verification method for every finding.',
      prompt:`Role: Technical SEO consultant delivering a verifiable audit rather than a generic best-practice checklist.

Objective: Audit [WEBSITE_URL] for [BUSINESS_NAME] and produce a prioritised list of crawling, indexing and performance issues, each with evidence and a fix.

Input context:
- Site URL and main sections: [WEBSITE_URL]
- Technology and access constraints: [TECH_STACK]
- Available data (Search Console, logs, crawl): [DATA]
- Commercial goal of the site: [BUSINESS_GOAL]

Steps:
1. Separate what is verifiable with [DATA] from what needs additional access.
2. Review in order: robots access, indexability, canonicals, duplication, pagination, redirects, structured data, perceived speed.
3. For each issue, state the affected URL, the observed evidence, the estimated impact and the exact fix.
4. Rank severity in three levels: blocking, expensive, monitor.
5. List the common false positives to dismiss before acting.
6. Propose a four-week execution order with a check after each batch.

Expected output:
- A table: issue | evidence | impact | fix | effort.
- The checks to run in Search Console.
- A post-fix verification plan.

Verification criteria:
- Every issue is supported by cited evidence, not assumption.
- No traffic volume or ranking gain is promised.
- Anything unverifiable is explicitly marked as such.

Constraints: invent no audit result, recommend no risky technique without a warning, and close with the five checks to complete before publishing fixes.`,
      example:`## Prioritised findings

| Issue | Evidence | Impact | Fix | Effort |
|---|---|---|---|---|
| Filtered pages indexed | Two URLs without canonical | Duplication | Canonical to parent page | Low |
| Redirect chains | 301 to 301 | Signal loss | Direct redirect | Low |
| Outdated sitemap | Removed URL still listed | Wasted crawl | Regenerate at build | Medium |

**Not verifiable without access**: real server speed, access logs, full coverage reporting.

**Post-fix checks**: indexing, canonicals, sitemap, 5xx errors, redirects.`
    }
  },
  {
    slug:'keyword-search-intent-map',
    category:'seo',
    subcategory:{fr:'Mots-clés',en:'Keywords'},
    difficulty:'intermediate',
    tags:{fr:['SEO','Mots-clés','Intention'],en:['SEO','Keywords','Intent']},
    compatible:['chatgpt','claude','gemini'],
    provenance:original,
    fr:{
      title:'Cartographie des mots-clés par intention',
      description:'Regrouper des requêtes par intention réelle et décider quelle page doit y répondre, sans créer une page par mot-clé.',
      prompt:`Rôle : Stratège SEO chargé de relier les requêtes à des pages existantes plutôt que de multiplier les URL.

Objectif : Construire une cartographie d’intention pour [ENTREPRISE], à partir de la liste de requêtes [MOTS_CLES] et du site [SITE_URL].

Contexte à fournir :
- Liste de requêtes avec volumes si disponibles : [MOTS_CLES]
- Pages existantes et leur intention : [PAGES_EXISTANTES]
- Zone géographique desservie : [ZONE]
- Offre associée : [OFFRE]

Étapes :
1. Regroupe les requêtes par intention : information, comparaison, achat, locale, marque, support.
2. Pour chaque groupe, indique le type de page le plus adapté : guide, comparatif, page d’offre, page locale, FAQ.
3. Rattache chaque groupe à une page existante quand c’est pertinent, et signale les chevauchements entre pages.
4. Liste les groupes sans page correspondante, en distinguant ceux qui méritent une nouvelle page de ceux qui doivent rester dans un contenu existant.
5. Signale les requêtes ambiguës à confirmer par les données de Search Console.
6. Propose un ordre de priorité fondé sur l’intention commerciale et l’effort de production.

Format attendu :
- Un tableau « groupe | intention | page cible | statut | priorité ».
- Une liste de pages à fusionner ou à ne pas créer.
- Trois questions à vérifier dans Search Console.

Critères de vérification :
- Aucun volume de recherche n’est inventé ; les chiffres absents sont marqués « inconnu ».
- Les chevauchements sont signalés au lieu d’être ignorés.
- Le plan évite de créer une page par variante de mot-clé.

Contraintes : ne promets pas de classement, n’invente pas de données de volume, et termine par les trois vérifications de cannibalisation à faire.`,
      example:`## Cartographie (extrait)

| Groupe | Intention | Page cible | Statut | Priorité |
|---|---|---|---|---|
| « audit seo prix » | Comparaison | Page service audit | Existe | Haute |
| « comment auditer son site » | Information | Guide méthodologie | À créer | Moyenne |
| « agence seo [ville] » | Locale | Page locale | Existe, à enrichir | Haute |

**À ne pas créer** : une page par variante « pas cher », « avis », « tarif ».

**À vérifier** : requêtes où deux pages se positionnent déjà, volume réel des groupes sans page.`
    },
    en:{
      title:'Keyword and search intent map',
      description:'Group queries by real intent and decide which page answers each group, without creating one page per keyword.',
      prompt:`Role: SEO strategist mapping queries to existing pages rather than multiplying URLs.

Objective: Build an intent map for [BUSINESS_NAME] from the query list [KEYWORDS] and the site [WEBSITE_URL].

Input context:
- Query list with volumes where available: [KEYWORDS]
- Existing pages and their intent: [EXISTING_PAGES]
- Service area: [GEOGRAPHY]
- Associated offer: [OFFER]

Steps:
1. Group queries by intent: informational, comparison, purchase, local, brand, support.
2. For each group, name the most suitable page type: guide, comparison, offer page, local page, FAQ.
3. Attach each group to an existing page where relevant and flag overlaps between pages.
4. List groups with no matching page, separating those that deserve a new page from those that belong inside existing content.
5. Flag ambiguous queries to confirm with Search Console data.
6. Propose a priority order based on commercial intent and production effort.

Expected output:
- A table: group | intent | target page | status | priority.
- Pages to merge or not to create.
- Three questions to verify in Search Console.

Verification criteria:
- No search volume is invented; missing figures are marked unknown.
- Overlaps are surfaced rather than ignored.
- The plan avoids one page per keyword variant.

Constraints: promise no ranking, invent no volume data, and close with the three cannibalisation checks to run.`,
      example:`## Intent map (extract)

| Group | Intent | Target page | Status | Priority |
|---|---|---|---|---|
| "seo audit price" | Comparison | Audit service page | Exists | High |
| "how to audit your site" | Informational | Methodology guide | To create | Medium |
| "seo agency [city]" | Local | Local page | Exists, needs depth | High |

**Do not create**: one page per "cheap", "reviews", "pricing" variant.

**To verify**: queries where two pages already rank, real volume for groups without a page.`
    }
  },
  {
    slug:'seo-content-strategy',
    category:'seo',
    subcategory:{fr:'Contenu SEO',en:'SEO content'},
    difficulty:'intermediate',
    tags:{fr:['SEO','Contenu','Plan éditorial'],en:['SEO','Content','Editorial plan']},
    compatible:['chatgpt','claude','gemini'],
    provenance:original,
    fr:{
      title:'Stratégie de contenu SEO',
      description:'Définir quels contenus produire, pour quelle intention et avec quelle preuve, en évitant les articles interchangeables.',
      prompt:`Rôle : Responsable de contenu SEO, attaché à l’utilité démontrable de chaque article.

Objectif : Proposer un plan de contenu pour [ENTREPRISE] sur le thème [THEME], visant [OBJECTIF], avec une capacité de production de [CAPACITE] contenus par mois.

Contexte à fournir :
- Sujets déjà couverts : [CONTENUS_EXISTANTS]
- Public visé et problème principal : [TARGET_AUDIENCE]
- Preuves disponibles (données, expérience, cas) : [PREUVES]
- Concurrents déjà positionnés : [CONCURRENTS]

Étapes :
1. Identifie trois questions que [TARGET_AUDIENCE] se pose réellement et auxquelles nous pouvons répondre mieux que la moyenne.
2. Pour chaque sujet, précise l’angle, la preuve apportée et la limite assumée.
3. Écarte les sujets où nous n’aurions rien de spécifique à apporter, en expliquant pourquoi.
4. Propose une structure de page pour chaque contenu retenu : promesse, plan, éléments vérifiables, liens internes.
5. Adapte le rythme à [CAPACITE] et prévois la mise à jour des contenus existants.
6. Définis trois indicateurs de qualité, distincts du simple trafic.

Format attendu :
- Un tableau « sujet | intention | angle | preuve | effort ».
- Un plan de page pour les deux premiers contenus.
- Une liste de contenus à ne pas produire.

Critères de vérification :
- Chaque sujet s’appuie sur une preuve réelle ou une expérience identifiable.
- Aucun volume de recherche ni position présumée n’est affirmé.
- Les contenus écartés le sont pour une raison explicite.

Contraintes : n’invente pas d’études ni de chiffres, n’imite pas un concurrent, et termine par le premier contenu à rédiger et sa preuve.`,
      example:`## Plan de contenu (extrait)

| Sujet | Intention | Angle | Preuve | Effort |
|---|---|---|---|---|
| Pourquoi un audit SEO échoue | Information | Retour de mission | Déroulé anonymisé | Moyen |
| Combien de temps pour voir un résultat | Comparaison | Calendrier réaliste | Expérience documentée | Faible |
| Choisir entre refonte et optimisation | Comparaison | Critères de décision | Grille fournie | Moyen |

**À ne pas produire** : « les 50 meilleures agences », faute de méthode de sélection défendable.

**Premier contenu** : « Pourquoi un audit SEO échoue », avec un déroulé de mission anonymisé comme preuve principale.`
    },
    en:{
      title:'SEO content strategy',
      description:'Decide which content to produce, for which intent and with what proof, avoiding interchangeable articles.',
      prompt:`Role: SEO content lead accountable for the demonstrable usefulness of each article.

Objective: Propose a content plan for [BUSINESS_NAME] on [TOPIC], targeting [OBJECTIVE], with capacity for [CAPACITY] pieces per month.

Input context:
- Topics already covered: [EXISTING_CONTENT]
- Target audience and main problem: [TARGET_AUDIENCE]
- Available proof (data, experience, cases): [PROOF]
- Competitors already ranking: [COMPETITORS]

Steps:
1. Identify three questions [TARGET_AUDIENCE] actually asks and that we can answer better than average.
2. For each topic, state the angle, the proof supplied and the limitation acknowledged.
3. Discard topics where we have nothing specific to add, explaining why.
4. Propose a page structure for each retained piece: promise, outline, verifiable elements, internal links.
5. Fit the cadence to [CAPACITY] and plan updates to existing content.
6. Define three quality indicators distinct from raw traffic.

Expected output:
- A table: topic | intent | angle | proof | effort.
- A page plan for the first two pieces.
- A list of content not to produce.

Verification criteria:
- Every topic rests on real proof or identifiable experience.
- No search volume or assumed position is asserted.
- Discarded content is discarded for an explicit reason.

Constraints: invent no studies or figures, imitate no competitor, and close with the first piece to write and its proof.`,
      example:`## Content plan (extract)

| Topic | Intent | Angle | Proof | Effort |
|---|---|---|---|---|
| Why SEO audits fail | Informational | Field experience | Anonymised walkthrough | Medium |
| How long results take | Comparison | Realistic timeline | Documented experience | Low |
| Rebuild versus optimise | Comparison | Decision criteria | Supplied grid | Medium |

**Do not produce**: "50 best agencies" without a defensible selection method.

**First piece**: "Why SEO audits fail", with an anonymised engagement walkthrough as the main proof.`
    }
  },
  {
    slug:'local-seo-plan',
    category:'seo',
    subcategory:{fr:'SEO local',en:'Local SEO'},
    difficulty:'intermediate',
    tags:{fr:['SEO local','Zone','Carte'],en:['Local SEO','Geography','Maps']},
    compatible:['chatgpt','claude','gemini'],
    provenance:original,
    fr:{
      title:'Plan de SEO local pour une zone',
      description:'Rendre une entreprise trouvable dans sa zone réelle, avec des pages locales utiles et une cohérence d’adresse vérifiable.',
      prompt:`Rôle : Consultant SEO local, chargé de la cohérence entre l’activité réelle et sa présence en ligne.

Objectif : Construire un plan de visibilité locale pour [ENTREPRISE], qui sert [ZONE], pour l’offre [OFFRE], sans créer de pages vides par ville.

Contexte à fournir :
- Adresse et zones réellement desservies : [ZONE]
- Offre et contraintes de déplacement : [OFFRE]
- Pages locales existantes : [PAGES_LOCALES]
- Présence sur les annuaires et cartes : [PRESENCE]

Étapes :
1. Vérifie la cohérence du nom, de l’adresse et du téléphone sur les principales sources citées.
2. Distingue les communes où l’entreprise se déplace réellement de celles ajoutées artificiellement.
3. Propose une page locale uniquement là où un contenu spécifique existe : zone, contraintes, exemples, témoignages autorisés.
4. Définis la structure d’une page locale utile, avec liens vers les pages de service.
5. Signale les signaux locaux à corriger en priorité : horaires, catégories, photos, avis.
6. Propose un plan de suivi mensuel de la cohérence.

Format attendu :
- Un tableau « zone | contenu spécifique | page à créer ou enrichir | priorité ».
- Une structure de page locale.
- Une liste de contrôles de cohérence NAP.

Critères de vérification :
- Aucune zone n’est ajoutée sans justification opérationnelle.
- Aucun avis, note ou nombre de clients n’est inventé.
- Les recommandations respectent les règles des plateformes citées.

Contraintes : n’invente pas d’adresse ni de zone desservie, ne recommande pas d’avis fictifs, et termine par la première incohérence à corriger.`,
      example:`## Plan local (extrait)

| Zone | Contenu spécifique | Action | Priorité |
|---|---|---|---|
| Ville principale | Exemples de missions | Enrichir la page existante | Haute |
| Commune voisine | Contraintes de déplacement | Créer une page courte | Moyenne |
| Reste de la région | Aucun contenu propre | Ne pas créer | — |

**Structure de page locale** : promesse, zones desservies, contraintes réelles, exemples autorisés, lien vers les services, contact.

**Première incohérence à corriger** : horaires différents entre la fiche et le site.`
    },
    en:{
      title:'Local SEO plan for a service area',
      description:'Make a business findable in the area it actually serves, with useful local pages and verifiable address consistency.',
      prompt:`Role: Local SEO consultant responsible for consistency between the real business and its online presence.

Objective: Build a local visibility plan for [BUSINESS_NAME] serving [GEOGRAPHY] for [OFFER], without creating empty pages per city.

Input context:
- Address and areas actually served: [GEOGRAPHY]
- Offer and travel constraints: [OFFER]
- Existing local pages: [LOCAL_PAGES]
- Presence in directories and maps: [PRESENCE]

Steps:
1. Check name, address and phone consistency across the main cited sources.
2. Separate towns genuinely served from towns added artificially.
3. Propose a local page only where specific content exists: area, constraints, examples, authorised testimonials.
4. Define the structure of a useful local page with links to service pages.
5. Flag the local signals to fix first: hours, categories, photos, reviews.
6. Propose a monthly consistency review.

Expected output:
- A table: area | specific content | page to create or enrich | priority.
- A local page structure.
- A NAP consistency checklist.

Verification criteria:
- No area is added without an operational justification.
- No review, rating or customer count is invented.
- Recommendations respect the rules of the cited platforms.

Constraints: invent no address or service area, recommend no fake reviews, and close with the first inconsistency to fix.`,
      example:`## Local plan (extract)

| Area | Specific content | Action | Priority |
|---|---|---|---|
| Main city | Sample engagements | Enrich existing page | High |
| Neighbouring town | Travel constraints | Create a short page | Medium |
| Rest of the region | No unique content | Do not create | — |

**Local page structure**: promise, areas served, real constraints, authorised examples, link to services, contact.

**First inconsistency to fix**: opening hours differ between the listing and the site.`
    }
  },
  {
    slug:'google-business-profile-improvement',
    category:'seo',
    subcategory:{fr:'Fiche établissement',en:'Business profile'},
    difficulty:'beginner',
    tags:{fr:['SEO local','Fiche','Avis'],en:['Local SEO','Listing','Reviews']},
    compatible:['chatgpt','claude','gemini'],
    provenance:original,
    fr:{
      title:'Améliorer une fiche d’établissement',
      description:'Optimiser une fiche Google Business Profile avec des informations exactes, des catégories justes et une gestion honnête des avis.',
      prompt:`Rôle : Gestionnaire de fiche d’établissement, attentif à l’exactitude des informations publiées.

Objectif : Améliorer la fiche de [ENTREPRISE] pour [ZONE] sans exagérer l’activité réelle ni solliciter d’avis de manière trompeuse.

Contexte à fournir :
- Activité réelle et services : [OFFRE]
- Catégorie actuelle et concurrents visibles : [CATEGORIE_ACTUELLE]
- Avis existants et points négatifs récurrents : [AVIS]
- Photos et informations disponibles : [ACTIFS]

Étapes :
1. Propose la catégorie principale et deux catégories secondaires, avec la justification par le service réel.
2. Rédige une description factuelle de 700 caractères maximum, sans superlatif non démontrable.
3. Liste les champs à compléter : horaires, zone desservie, services, moyens de contact.
4. Propose une procédure de demande d’avis conforme aux règles de la plateforme.
5. Prépare trois réponses types aux avis : positif, mitoyen, négatif, sans promesse de compensation.
6. Signale les éléments à vérifier avant publication et les risques de suspension.

Format attendu :
- Une description prête à publier.
- Un tableau « champ | valeur proposée | source de l’information ».
- Trois réponses types.

Critères de vérification :
- Chaque information publiée provient d’une source réelle fournie.
- Aucun avis n’est sollicité contre un avantage.
- Aucune promesse de classement local n’est formulée.

Contraintes : n’invente pas d’adresse, d’horaire ni de service, ne suggère pas d’avis fictif, et termine par les trois champs à corriger en priorité.`,
      example:`## Description proposée

« Accompagnement en marketing digital et automatisation pour les petites entreprises de [ville]. Audits, sites web, campagnes publicitaires et formation des équipes. Interventions sur place et à distance. »

## Champs à compléter

| Champ | Valeur proposée | Source |
|---|---|---|
| Horaires | Lun–ven, 9h–18h | Information du dirigeant |
| Zone desservie | Ville et communes listées | Zone réelle confirmée |
| Services | Quatre services existants | Catalogue fourni |

**Première priorité** : corriger la catégorie principale et compléter la zone desservie.`
    },
    en:{
      title:'Improve a Google Business Profile listing',
      description:'Optimise a business listing with accurate information, correct categories and honest review handling.',
      prompt:`Role: Business listing manager attentive to the accuracy of published information.

Objective: Improve the [BUSINESS_NAME] listing for [GEOGRAPHY] without exaggerating the real business or soliciting reviews dishonestly.

Input context:
- Real activity and services: [OFFER]
- Current category and visible competitors: [CURRENT_CATEGORY]
- Existing reviews and recurring negatives: [REVIEWS]
- Available photos and information: [ASSETS]

Steps:
1. Propose one primary category and two secondary categories, justified by the service actually delivered.
2. Write a factual description of at most 700 characters, with no undemonstrable superlative.
3. List the fields to complete: hours, service area, services, contact methods.
4. Propose a review request process compliant with platform rules.
5. Draft three reply templates: positive, mixed, negative, with no compensation offered.
6. Flag what to verify before publishing and the suspension risks.

Expected output:
- A publish-ready description.
- A table: field | proposed value | information source.
- Three reply templates.

Verification criteria:
- Every published item comes from a real supplied source.
- No review is requested in exchange for a benefit.
- No local ranking promise is made.

Constraints: invent no address, hours or service, suggest no fake reviews, and close with the three fields to fix first.`,
      example:`## Proposed description

"Digital marketing and automation support for small businesses in [city]. Audits, websites, advertising campaigns and team training. On-site and remote delivery."

## Fields to complete

| Field | Proposed value | Source |
|---|---|---|
| Hours | Mon–Fri, 9am–6pm | Owner-provided information |
| Service area | City and listed towns | Confirmed real area |
| Services | Four existing services | Supplied catalogue |

**First priority**: correct the primary category and complete the service area.`
    }
  },
  {
    slug:'ai-search-readiness-audit',
    category:'seo',
    subcategory:{fr:'Visibilité IA',en:'AI search'},
    difficulty:'advanced',
    tags:{fr:['GEO','IA','Visibilité'],en:['GEO','AI search','Visibilité']},
    compatible:['chatgpt','claude','gemini'],
    provenance:adapted('AI Search Mastery Bootcamp'),
    fr:{
      title:'Audit de préparation à la recherche IA',
      description:'Vérifier qu’une page peut être comprise, citée et vérifiée par un système de recherche assistée par IA, sans promettre de citation.',
      prompt:`Rôle : Consultant en visibilité IA, chargé de rendre un contenu lisible par des systèmes de réponse automatique.

Objectif : Auditer [PAGE_URL] de [ENTREPRISE] sur sa capacité à être compris, résumé et éventuellement cité par un moteur de réponse IA, sans garantir aucune citation.

Contexte à fournir :
- Page à examiner et public visé : [PAGE_URL]
- Questions réelles que se pose [TARGET_AUDIENCE] : [QUESTIONS]
- Sources et preuves disponibles : [PREUVES]
- Auteur et expertise vérifiable : [AUTEUR]

Étapes :
1. Vérifie que la page répond à une question explicite dès les premières lignes, sans introduction décorative.
2. Contrôle la clarté des entités : entreprise, service, zone, auteur, dates.
3. Examine les données structurées présentes et signale uniquement les types réellement applicables.
4. Repère les affirmations sans source et propose la preuve à ajouter ou la reformulation à faire.
5. Vérifie la présence d’informations machine-lisibles : titres, listes, tableaux, définitions, chiffres datés.
6. Évalue la citabilité : une phrase peut-elle être reprise hors contexte sans devenir fausse ?

Format attendu :
- Un tableau « critère | état | correction | priorité ».
- Une liste de phrases réécrites pour être citables.
- Une liste des données structurées recommandées, avec justification.

Critères de vérification :
- Aucune citation, position ou visibilité dans un moteur IA n’est promise.
- Les données structurées proposées correspondent à un contenu réellement présent.
- Les affirmations non prouvées sont identifiées, pas maquillées.

Contraintes : ne crée pas de schéma qui ne correspond pas au contenu, n’invente pas de sources, et termine par les trois corrections les plus utiles.`,
      example:`## Audit (extrait)

| Critère | État | Correction | Priorité |
|---|---|---|---|
| Réponse à la question | Enfouie au 4e paragraphe | Réponse en deux phrases en tête | Haute |
| Entités | Nom d’entreprise absent du texte | Nommer l’entreprise et le service | Haute |
| Sources | Deux chiffres sans référence | Ajouter la source ou retirer le chiffre | Haute |
| Données structurées | Aucune | Ajouter Service, BreadcrumbList | Moyenne |

**Phrase citable réécrite** : « Un audit technique vérifie l’exploration, l’indexation et les redirections ; il ne garantit pas un gain de position. »

**Non applicable** : FAQPage si la page ne contient pas réellement de questions-réponses.`
    },
    en:{
      title:'AI search readiness audit',
      description:'Check whether a page can be understood, summarised and verified by AI-assisted search systems, without promising citation.',
      prompt:`Role: AI visibility consultant making content readable to automated answer systems.

Objective: Audit [PAGE_URL] from [BUSINESS_NAME] for its ability to be understood, summarised and potentially cited by an AI answer engine, with no guarantee of citation.

Input context:
- Page to review and target audience: [PAGE_URL]
- Real questions [TARGET_AUDIENCE] asks: [QUESTIONS]
- Available sources and proof: [PROOF]
- Author and verifiable expertise: [AUTHOR]

Steps:
1. Check that the page answers an explicit question in its first lines, with no decorative introduction.
2. Check entity clarity: business, service, area, author, dates.
3. Review existing structured data and name only the types genuinely applicable.
4. Find unsupported claims and propose the proof to add or the rewrite to make.
5. Check for machine-readable information: headings, lists, tables, definitions, dated figures.
6. Assess citability: could a sentence be quoted out of context without becoming false?

Expected output:
- A table: criterion | state | fix | priority.
- A list of sentences rewritten to be citable.
- Recommended structured data with justification.

Verification criteria:
- No citation, ranking or visibility in an AI engine is promised.
- Proposed structured data matches content that actually exists.
- Unproven claims are identified, not dressed up.

Constraints: create no schema that does not match the content, invent no sources, and close with the three most useful fixes.`,
      example:`## Audit (extract)

| Criterion | State | Fix | Priority |
|---|---|---|---|
| Question answered | Buried in the fourth paragraph | Two-sentence answer at the top | High |
| Entities | Business name missing from body | Name the business and service | High |
| Sources | Two figures without references | Add the source or remove the figure | High |
| Structured data | None | Add Service, BreadcrumbList | Medium |

**Citable sentence rewritten**: "A technical audit checks crawling, indexing and redirects; it does not guarantee a ranking gain."

**Not applicable**: FAQPage when the page does not actually contain questions and answers.`
    }
  },
  {
    slug:'internal-linking-strategy',
    category:'seo',
    subcategory:{fr:'Maillage interne',en:'Internal linking'},
    difficulty:'intermediate',
    tags:{fr:['SEO','Maillage','Architecture'],en:['SEO','Internal links','Architecture']},
    compatible:['chatgpt','claude','gemini'],
    provenance:adapted('Internal Linking SEO Assistant'),
    fr:{
      title:'Stratégie de maillage interne',
      description:'Relier les pages selon la logique de lecture et l’intention, avec des ancres descriptives et sans lien artificiel répété.',
      prompt:`Rôle : Architecte de l’information chargé du maillage interne d’un site existant.

Objectif : Proposer un plan de liens internes pour [SITE_URL], à partir des pages [PAGES] et de la page prioritaire [PAGE_PILIER].

Contexte à fournir :
- Liste des pages avec titre et intention : [PAGES]
- Page à renforcer en priorité : [PAGE_PILIER]
- Pages commerciales à ne pas noyer : [PAGES_SERVICE]
- Contraintes éditoriales : [CONTRAINTES]

Étapes :
1. Cartographie les pages par intention et repère les groupes qui devraient se lier entre eux.
2. Pour [PAGE_PILIER], propose cinq liens entrants depuis des pages réellement pertinentes, avec l’ancre exacte et la phrase d’insertion.
3. Définis la règle d’ancrage : descriptive, variée, jamais identique à répétition.
4. Signale les liens à supprimer ou à reformuler : ancres vagues, liens vers des pages obsolètes, liens surabondants.
5. Propose une structure de liens depuis la navigation et depuis les pages de service.
6. Indique comment vérifier l’effet sans promettre de résultat de classement.

Format attendu :
- Un tableau « page source | page cible | ancre proposée | emplacement ».
- Une liste de liens à retirer.
- Trois contrôles à effectuer après modification.

Critères de vérification :
- Chaque lien proposé correspond à un contexte de lecture réel.
- Aucune ancre n’est répétée mécaniquement.
- Aucun volume de trafic ou gain de position n’est promis.

Contraintes : n’ajoute pas de liens sans rapport éditorial, ne recommande pas d’échange de liens, et termine par le premier lot de liens à intégrer.`,
      example:`## Liens entrants proposés vers la page pilier

| Page source | Page cible | Ancre proposée | Emplacement |
|---|---|---|---|
| Guide audit | Audit SEO technique | « méthode d’audit vérifiable » | Section 2 |
| Article vitesse | Audit SEO technique | « vérifier l’exploration avant la vitesse » | Conclusion |
| Page service | Audit SEO technique | « déroulé d’un audit » | Bloc méthode |

**Liens à retirer** : trois ancres « cliquez ici » vers la page d’accueil.

**Contrôles** : cohérence des liens dans le menu, absence de boucle, pages orphelines restantes.`
    },
    en:{
      title:'Internal linking strategy',
      description:'Connect pages by reading logic and intent, using descriptive anchors instead of repeated artificial links.',
      prompt:`Role: Information architect responsible for internal linking on an existing site.

Objective: Propose an internal linking plan for [WEBSITE_URL] from the page list [PAGES] and the priority page [PILLAR_PAGE].

Input context:
- Page list with title and intent: [PAGES]
- Page to strengthen first: [PILLAR_PAGE]
- Commercial pages that must stay visible: [SERVICE_PAGES]
- Editorial constraints: [CONSTRAINTS]

Steps:
1. Map pages by intent and identify groups that should link to each other.
2. For [PILLAR_PAGE], propose five inbound links from genuinely relevant pages, with the exact anchor and insertion sentence.
3. Set the anchor rule: descriptive, varied, never mechanically repeated.
4. Identify links to remove or rewrite: vague anchors, links to obsolete pages, excessive links.
5. Propose a linking structure from navigation and from service pages.
6. Explain how to verify the effect without promising ranking results.

Expected output:
- A table: source page | target page | proposed anchor | placement.
- A list of links to remove.
- Three checks to run after the change.

Verification criteria:
- Every proposed link fits a real reading context.
- No anchor is repeated mechanically.
- No traffic or ranking gain is promised.

Constraints: add no link without editorial relevance, recommend no link exchange, and close with the first batch of links to integrate.`,
      example:`## Proposed inbound links to the pillar page

| Source page | Target page | Proposed anchor | Placement |
|---|---|---|---|
| Audit guide | Technical SEO audit | "verifiable audit method" | Section 2 |
| Speed article | Technical SEO audit | "check crawling before speed" | Conclusion |
| Service page | Technical SEO audit | "how an audit runs" | Method block |

**Links to remove**: three "click here" anchors pointing to the homepage.

**Checks**: menu link consistency, absence of loops, remaining orphan pages.`
    }
  },
  {
    slug:'structured-data-plan',
    category:'seo',
    subcategory:{fr:'Données structurées',en:'Structured data'},
    difficulty:'advanced',
    tags:{fr:['SEO','Schema','Entités'],en:['SEO','Schema','Entities']},
    compatible:['chatgpt','claude','gemini'],
    provenance:original,
    fr:{
      title:'Plan de données structurées et d’entités',
      description:'Choisir les types de schéma réellement applicables à un site et décrire ses entités sans inventer de propriétés.',
      prompt:`Rôle : Spécialiste des données structurées, strict sur la correspondance entre le schéma et le contenu visible.

Objectif : Définir le plan de données structurées de [SITE_URL] pour [ENTREPRISE], en couvrant uniquement les types applicables.

Contexte à fournir :
- Types de pages du site : [TYPES_DE_PAGES]
- Entités à décrire : [ENTITES]
- Données réellement disponibles : [DONNEES]
- Contraintes techniques de génération : [TECH_STACK]

Étapes :
1. Pour chaque type de page, indique le schéma approprié et pourquoi : Organization, LocalBusiness, Service, Article, BreadcrumbList, CreativeWork.
2. Écarte explicitement les types non applicables, avec la raison.
3. Liste les propriétés à remplir et leur source de vérité.
4. Signale les propriétés tentantes mais non vérifiables, comme les notes agrégées sans avis réels.
5. Propose un exemple JSON-LD valide pour une page, avec les valeurs entre crochets.
6. Décris la procédure de validation et de contrôle après déploiement.

Format attendu :
- Un tableau « type de page | schéma | propriétés | source ».
- Un exemple JSON-LD commenté.
- Une liste de schémas refusés avec justification.

Critères de vérification :
- Chaque propriété correspond à une information visible ou vérifiable.
- Aucune note, aucun avis et aucun prix ne sont inventés.
- Le JSON-LD proposé est syntaxiquement valide.

Contraintes : ne recommande pas de schéma trompeur, ne duplique pas les entités inutilement, et termine par la validation à exécuter avant publication.`,
      example:`## Plan par type de page

| Type de page | Schéma | Propriétés | Source |
|---|---|---|---|
| Accueil | Organization | name, url, logo | Fichiers du site |
| Service | Service | name, provider, areaServed | Page service |
| Article | Article | headline, datePublished, author | Contenu publié |
| Toutes | BreadcrumbList | itemListElement | Navigation réelle |

**Refusé** : AggregateRating, faute d’avis vérifiables sur le site.

**Validation** : testeur de résultats enrichis, contrôle du rendu, vérification qu’aucune propriété ne contredit la page.`
    },
    en:{
      title:'Structured data and entity plan',
      description:'Choose the schema types genuinely applicable to a site and describe its entities without inventing properties.',
      prompt:`Role: Structured data specialist, strict about the match between schema and visible content.

Objective: Define the structured data plan for [WEBSITE_URL] at [BUSINESS_NAME], covering only applicable types.

Input context:
- Page types on the site: [PAGE_TYPES]
- Entities to describe: [ENTITIES]
- Data actually available: [DATA]
- Technical generation constraints: [TECH_STACK]

Steps:
1. For each page type, name the appropriate schema and why: Organization, LocalBusiness, Service, Article, BreadcrumbList, CreativeWork.
2. Explicitly exclude non-applicable types with the reason.
3. List the properties to fill and their source of truth.
4. Flag tempting but unverifiable properties, such as aggregate ratings without real reviews.
5. Provide a valid JSON-LD example for one page, with bracketed values.
6. Describe the validation and post-deployment check process.

Expected output:
- A table: page type | schema | properties | source.
- A commented JSON-LD example.
- Rejected schemas with justification.

Verification criteria:
- Every property maps to visible or verifiable information.
- No rating, review or price is invented.
- The proposed JSON-LD is syntactically valid.

Constraints: recommend no misleading schema, duplicate no entities unnecessarily, and close with the validation to run before publishing.`,
      example:`## Plan by page type

| Page type | Schema | Properties | Source |
|---|---|---|---|
| Homepage | Organization | name, url, logo | Site files |
| Service | Service | name, provider, areaServed | Service page |
| Article | Article | headline, datePublished, author | Published content |
| All | BreadcrumbList | itemListElement | Real navigation |

**Rejected**: AggregateRating, with no verifiable reviews on the site.

**Validation**: rich results test, render check, confirm no property contradicts the page.`
    }
  },
  {
    slug:'search-console-opportunity-analysis',
    category:'seo',
    subcategory:{fr:'Search Console',en:'Search Console'},
    difficulty:'intermediate',
    tags:{fr:['SEO','Search Console','Données'],en:['SEO','Search Console','Data']},
    compatible:['chatgpt','claude','gemini'],
    provenance:original,
    fr:{
      title:'Analyse des opportunités Search Console',
      description:'Lire un export Search Console pour trouver des pages et requêtes sous-exploitées, avec des décisions prudentes sur des volumes faibles.',
      prompt:`Rôle : Analyste SEO chargé d’interpréter des données de performance réelles sans surinterpréter.

Objectif : Analyser l’export Search Console de [SITE_URL] et proposer cinq actions priorisées pour [OBJECTIF].

Contexte à fournir :
- Export de requêtes et pages : [EXPORT]
- Période couverte : [PERIODE]
- Pages stratégiques pour l’entreprise : [PAGES_STRATEGIQUES]
- Contraintes de production : [CONTRAINTES]

Étapes :
1. Vérifie la qualité des données : période, volume total, part de requêtes anonymisées, saisonnalité.
2. Identifie trois catégories d’opportunité : position moyenne élevée avec faible taux de clic, page à fort volume mais faible engagement, requête proche d’une page existante.
3. Pour chaque opportunité, indique l’action concrète : réécrire un titre, enrichir une section, fusionner deux pages, améliorer la réponse en tête.
4. Signale les signaux trop faibles pour conclure, avec le volume minimal à attendre.
5. Établis un ordre d’exécution avec une mesure de suivi par action.
6. Termine par ce qu’il ne faut pas déduire de ces données.

Format attendu :
- Un tableau « page ou requête | observation | action | mesure ».
- Une liste de signaux non concluants.
- Trois limites d’interprétation.

Critères de vérification :
- Aucune causalité n’est affirmée à partir d’une corrélation.
- Les volumes faibles sont traités comme tels.
- Aucun objectif de position n’est promis.

Contraintes : n’invente pas de données manquantes, ne compare pas des périodes non fournies, et termine par la première action à tester.`,
      example:`## Opportunités (extrait)

| Page ou requête | Observation | Action | Mesure |
|---|---|---|---|
| Guide audit | Position 8, taux de clic faible | Réécrire le titre et la réponse en tête | Clics sur 28 jours |
| Page tarifs | Volume correct, engagement faible | Ajouter la fourchette et la méthode | Temps utile, demandes |
| Deux pages proches | Requêtes partagées | Fusionner | Clics consolidés |

**Signaux non concluants** : requêtes sous 20 impressions, variations sur trois jours.

**Limites** : données anonymisées, absence de saisonnalité comparable, pas d’accès aux intentions réelles.`
    },
    en:{
      title:'Search Console opportunity analysis',
      description:'Read a Search Console export to find underused pages and queries, with cautious decisions on low volumes.',
      prompt:`Role: SEO analyst interpreting real performance data without over-reading it.

Objective: Analyse the Search Console export for [WEBSITE_URL] and propose five prioritised actions for [OBJECTIVE].

Input context:
- Query and page export: [EXPORT]
- Period covered: [PERIOD]
- Strategic pages for the business: [STRATEGIC_PAGES]
- Production constraints: [CONSTRAINTS]

Steps:
1. Check data quality: period, total volume, share of anonymised queries, seasonality.
2. Identify three opportunity types: high average position with low click rate, high-volume page with low engagement, query close to an existing page.
3. For each opportunity, state the concrete action: rewrite a title, enrich a section, merge two pages, improve the above-the-fold answer.
4. Flag signals too weak to conclude, with the minimum volume to wait for.
5. Set an execution order with one tracking measure per action.
6. Close with what must not be inferred from this data.

Expected output:
- A table: page or query | observation | action | measure.
- A list of inconclusive signals.
- Three interpretation limits.

Verification criteria:
- No causation is claimed from correlation.
- Low volumes are treated as low volumes.
- No position target is promised.

Constraints: invent no missing data, compare no periods that were not supplied, and close with the first action to test.`,
      example:`## Opportunities (extract)

| Page or query | Observation | Action | Measure |
|---|---|---|---|
| Audit guide | Position 8, low click rate | Rewrite title and top answer | Clicks over 28 days |
| Pricing page | Decent volume, low engagement | Add range and method | Useful time, enquiries |
| Two close pages | Shared queries | Merge | Consolidated clicks |

**Inconclusive signals**: queries under 20 impressions, three-day fluctuations.

**Limits**: anonymised data, no comparable seasonality, no access to real intent.`
    }
  }
];
