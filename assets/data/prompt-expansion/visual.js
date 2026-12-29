const adapted=(act)=>({status:'revised',origin:`Adapted from the prompts.chat CC0 prompt "${act}"`,sourceUrl:'https://github.com/f/prompts.chat',license:'CC0-1.0',revisionScope:'Topic selected from the CC0 corpus; prompt body, structure and verification criteria rewritten for this library. No source wording reproduced.'});
const original={status:'newly_authored',origin:'Original editorial prompt by Elboubakry',sourceUrl:'https://elboubakry.com/prompts/',license:'Site content',revisionScope:'Authored for the Elboubakry library; not a reproduction of an external prompt.'};

export default [
  {
    slug:'product-photography-brief',
    category:'image',
    subcategory:{fr:'Photographie produit',en:'Product photography'},
    difficulty:'intermediate',
    tags:{fr:['Photo produit','Image IA','Brief créatif'],en:['Product photo','AI image','Creative brief']},
    compatible:['chatgpt','claude','gemini','creative'],
    provenance:adapted('Mirror Product Photo'),
    fr:{
      title:'Brief de photographie produit',
      description:'Préparer un brief de visuel produit complet : usage, cadrage, lumière, matière et contraintes, sans dépendre d’un modèle précis.',
      prompt:`Rôle : Directeur artistique spécialisé en photographie produit.

Objectif : Rédiger le brief du visuel de [PRODUIT] pour [ENTREPRISE], destiné à [USAGE_VISUEL], avec la contrainte [CONTRAINTE_PRINCIPALE].

Contexte à fournir :
- Description du produit, matière et couleurs : [DESCRIPTION_PRODUIT]
- Public visé et canal de diffusion : [DIFFUSION]
- Ambiance souhaitée et références autorisées : [AMBIANCE]
- Contraintes de format et de texte à réserver : [FORMAT]

Étapes :
1. Définis la fonction du visuel : informer, rassurer, comparer ou illustrer un usage.
2. Décris le cadrage : plan, angle, hauteur de caméra, espace négatif pour le texte.
3. Précise la lumière : source, direction, dureté, reflets attendus sur [DESCRIPTION_PRODUIT].
4. Décris le décor et les accessoires, uniquement s’ils servent la compréhension du produit.
5. Rédige les indications de rendu : netteté, profondeur de champ, traitement des couleurs.
6. Liste ce que le visuel ne doit pas montrer : promesse d’usage non vérifiée, accessoire non inclus, logo trompeur.

Format attendu :
- Un brief structuré en cinq blocs : fonction, cadrage, lumière, décor, rendu.
- Une phrase de description réutilisable comme prompt image.
- Une liste d’interdits explicites.

Critères de vérification :
- Le brief décrit un produit réel, sans ajouter de caractéristique absente de [DESCRIPTION_PRODUIT].
- Aucune promesse de performance du produit n’est suggérée par l’image.
- Les contraintes de format et d’espace texte sont respectées.

Contraintes : ne suppose pas de logo ou de packaging non fourni, ne décris pas de personne réelle identifiable, et termine par les trois choix à valider avant production.`,
      example:`## Brief — visuel produit

**Fonction** : montrer la matière et la taille réelle du produit pour une fiche e-commerce.

**Cadrage** : plan rapproché à 30°, produit centré à gauche, 40 % d’espace négatif à droite pour le titre.

**Lumière** : source large à 45°, réflecteur à gauche, reflets doux sur les surfaces métalliques.

**Décor** : fond neutre uni, aucun accessoire, une ombre portée discrète.

**Rendu** : netteté sur l’ensemble du produit, couleurs conformes, pas de saturation excessive.

**Prompt réutilisable** : photographie produit en studio, fond neutre, lumière douce à 45°, plan rapproché, espace négatif à droite.

**Interdits** : ajouter un accessoire non inclus, suggérer une utilisation non documentée, afficher un logo non fourni.

**À valider** : angle, fond, présence d’une ombre.`
    },
    en:{
      title:'Product photography brief',
      description:'Prepare a complete product visual brief: purpose, framing, lighting, material and constraints, without depending on one model.',
      prompt:`Role: Art director specialising in product photography.

Objective: Write the brief for the [PRODUCT] visual at [BUSINESS_NAME], intended for [VISUAL_USE], with the main constraint [MAIN_CONSTRAINT].

Input context:
- Product description, material and colours: [PRODUCT_DESCRIPTION]
- Target audience and distribution channel: [DISTRIBUTION]
- Desired mood and authorised references: [MOOD]
- Format and reserved text space: [FORMAT]

Steps:
1. Define the visual's function: inform, reassure, compare or illustrate a use.
2. Describe framing: shot type, angle, camera height, negative space for text.
3. Specify lighting: source, direction, hardness, expected reflections on [PRODUCT_DESCRIPTION].
4. Describe set and props, only if they aid understanding of the product.
5. Write rendering guidance: sharpness, depth of field, colour treatment.
6. List what the visual must not show: unverified use claims, props not included, misleading logo.

Expected output:
- A brief in five blocks: function, framing, lighting, set, rendering.
- One reusable description sentence usable as an image prompt.
- An explicit prohibition list.

Verification criteria:
- The brief describes a real product and adds no feature absent from [PRODUCT_DESCRIPTION].
- No product performance claim is implied by the image.
- Format and text-space constraints are respected.

Constraints: assume no logo or packaging that was not supplied, describe no identifiable real person, and close with the three choices to approve before production.`,
      example:`## Brief — product visual

**Function**: show the material and real size of the product for a product page.

**Framing**: close shot at 30°, product centred left, 40% negative space on the right for the headline.

**Lighting**: large source at 45°, reflector on the left, soft highlights on metal surfaces.

**Set**: plain neutral background, no props, one subtle cast shadow.

**Rendering**: sharpness across the product, accurate colours, no excessive saturation.

**Reusable prompt**: studio product photograph, neutral background, soft 45° light, close shot, negative space on the right.

**Prohibited**: adding a prop that is not included, implying undocumented use, showing a logo that was not supplied.

**To approve**: angle, background, presence of a shadow.`
    }
  },
  {
    slug:'advertising-visual-concept',
    category:'image',
    subcategory:{fr:'Création publicitaire',en:'Advertising creative'},
    difficulty:'advanced',
    tags:{fr:['Publicité','Concept','Image IA'],en:['Advertising','Concept','AI image']},
    compatible:['chatgpt','claude','gemini','creative'],
    provenance:adapted('Role: AI Image Prompt Engineering Specialist'),
    fr:{
      title:'Concept visuel publicitaire',
      description:'Construire trois concepts visuels publicitaires distincts, chacun avec une idée lisible, une preuve et un cadrage exécutable.',
      prompt:`Rôle : Concepteur-rédacteur visuel, chargé d’idées publicitaires claires plutôt que d’images décoratives.

Objectif : Proposer trois concepts visuels pour la campagne [CAMPAGNE] de [ENTREPRISE], ciblant [TARGET_AUDIENCE], avec l’objectif [OBJECTIF].

Contexte à fournir :
- Offre et bénéfice réellement démontrable : [OFFRE]
- Preuves disponibles : [PREUVES]
- Contraintes de marque et formats : [CONTRAINTES]
- Ce que la concurrence communique déjà : [CONCURRENCE]

Étapes :
1. Formule l’idée centrale de la campagne en une phrase compréhensible sans visuel.
2. Propose trois concepts distincts : démonstration, comparaison et mise en situation.
3. Pour chaque concept, décris l’image : sujet, action, cadrage, lumière, texte éventuel.
4. Indique la preuve qui rend le concept honnête, et ce qui serait exagéré.
5. Précise les formats nécessaires et l’adaptation mobile.
6. Signale les risques de mauvaise interprétation ou de confusion avec un concurrent.

Format attendu :
- Un tableau « concept | idée | image | preuve | risque ».
- Une description exécutable par concept.
- Une liste de textes courts prêts à tester.

Critères de vérification :
- Chaque concept repose sur un bénéfice réel de [OFFRE].
- Aucune comparaison chiffrée n’est inventée.
- Les concepts restent lisibles sans le texte.

Contraintes : n’imite pas une campagne existante, n’utilise pas de visage réel identifiable, et termine par le concept à produire en premier.`,
      example:`## Concepts

| Concept | Idée | Image | Preuve | Risque |
|---|---|---|---|---|
| Démonstration | Le produit travaille seul | Gros plan sur l’action, sans mise en scène | Démonstration réelle | Peut sembler technique |
| Comparaison | Avant / après mesuré | Deux cadres identiques | Mesure documentée | Nécessite une mesure réelle |
| Situation | Le problème disparaît | Scène de travail ordinaire | Témoignage autorisé | Peut sembler générique |

**Textes courts** : « Le travail continue. », « Mesuré, pas promis. », « Moins d’attente, même équipe. »

**À produire d’abord** : démonstration, car elle ne dépend d’aucun témoignage.

**Adaptation mobile** : recadrage vertical sur le geste, texte limité à cinq mots.`
    },
    en:{
      title:'Advertising visual concept',
      description:'Build three distinct advertising visual concepts, each with a legible idea, proof and an executable framing.',
      prompt:`Role: Visual creative director responsible for clear advertising ideas rather than decorative images.

Objective: Propose three visual concepts for the [CAMPAIGN] campaign at [BUSINESS_NAME], targeting [TARGET_AUDIENCE], with the goal [OBJECTIVE].

Input context:
- Offer and genuinely demonstrable benefit: [OFFER]
- Available proof: [PROOF]
- Brand and format constraints: [CONSTRAINTS]
- What competitors already communicate: [COMPETITION]

Steps:
1. State the campaign's central idea in one sentence that works without the visual.
2. Propose three distinct concepts: demonstration, comparison and situation.
3. For each concept, describe the image: subject, action, framing, lighting, any text.
4. Name the proof that keeps the concept honest, and what would be exaggerated.
5. Specify required formats and the mobile adaptation.
6. Flag risks of misinterpretation or confusion with a competitor.

Expected output:
- A table: concept | idea | image | proof | risk.
- An executable description per concept.
- Short copy lines ready to test.

Verification criteria:
- Every concept rests on a real benefit of [OFFER].
- No quantified comparison is invented.
- Concepts remain legible without the text.

Constraints: imitate no existing campaign, use no identifiable real face, and close with the concept to produce first.`,
      example:`## Concepts

| Concept | Idea | Image | Proof | Risk |
|---|---|---|---|---|
| Demonstration | The product works on its own | Close-up of the action, no staging | Real demonstration | May feel technical |
| Comparison | Before / after, measured | Two identical frames | Documented measurement | Requires a real measurement |
| Situation | The problem disappears | Ordinary work scene | Authorised testimonial | May feel generic |

**Short copy**: "The work continues.", "Measured, not promised.", "Less waiting, same team."

**Produce first**: demonstration, since it depends on no testimonial.

**Mobile adaptation**: vertical crop on the gesture, text limited to five words.`
    }
  },
  {
    slug:'brand-visual-direction',
    category:'image',
    subcategory:{fr:'Identité visuelle',en:'Visual identity'},
    difficulty:'advanced',
    tags:{fr:['Marque','Identité','Direction artistique'],en:['Brand','Identity','Art direction']},
    compatible:['chatgpt','claude','gemini','creative'],
    provenance:original,
    fr:{
      title:'Direction visuelle de marque',
      description:'Définir une direction visuelle cohérente et transmissible : intention, palette, typographie, imagerie et règles d’usage.',
      prompt:`Rôle : Directeur artistique chargé d’une direction visuelle utilisable par une équipe non spécialiste.

Objectif : Définir la direction visuelle de [MARQUE], qui vend [OFFRE] à [TARGET_AUDIENCE], en cohérence avec [POSITIONNEMENT].

Contexte à fournir :
- Positionnement et ton de la marque : [POSITIONNEMENT]
- Supports existants et ce qui doit être conservé : [EXISTANT]
- Contraintes de production (budget, outils) : [RESSOURCES]
- Références autorisées et interdites : [REFERENCES]

Étapes :
1. Formule l’intention visuelle en trois adjectifs, chacun justifié par le positionnement.
2. Propose une palette avec rôles : fond, texte, accent, alerte, et les contrastes attendus.
3. Propose une approche typographique : une famille pour les titres, une pour le texte, avec les cas d’usage.
4. Définis l’imagerie : sujets, cadrages, lumière, ce qu’on ne montre jamais.
5. Donne cinq règles d’usage concrètes et cinq usages interdits.
6. Indique comment vérifier la cohérence d’un nouveau support en trois questions.

Format attendu :
- Une fiche de direction en quatre blocs : intention, couleur, typographie, imagerie.
- Un tableau « règle | exemple | interdit ».
- Une checklist de cohérence.

Critères de vérification :
- Chaque choix est relié au positionnement, pas à une préférence personnelle.
- Les contrastes proposés sont vérifiables.
- Aucune référence visuelle protégée n’est copiée.

Contraintes : ne propose pas de police payante sans le signaler, ne copie pas une identité existante, et termine par la première décision à valider.`,
      example:`## Intention

**Trois adjectifs** : précis, calme, vérifiable. Chacun vient du positionnement fondé sur la preuve plutôt que la promesse.

## Couleur

Fond clair neutre, texte principal très foncé, un accent unique pour les actions, une couleur réservée aux erreurs.

## Typographie

Titres en famille à forte lisibilité, texte en famille neutre, une seule graisse par niveau.

## Imagerie

Situations de travail réelles, cadrage large, lumière naturelle. Jamais de mise en scène spectaculaire ni de résultat chiffré en image.

| Règle | Exemple | Interdit |
|---|---|---|
| Un accent par écran | Bouton principal | Trois couleurs d’action |
| Photo non retouchée sur le réel | Scène documentée | Montage suggérant un résultat |

**Vérification** : le support exprime-t-il une preuve, respecte-t-il un seul accent, reste-t-il lisible en noir et blanc ?`
    },
    en:{
      title:'Brand visual direction',
      description:'Define a coherent visual direction others can apply: intent, palette, typography, imagery and usage rules.',
      prompt:`Role: Art director responsible for a visual direction a non-specialist team can use.

Objective: Define the visual direction for [BRAND], selling [OFFER] to [TARGET_AUDIENCE], consistent with [POSITIONING].

Input context:
- Brand positioning and tone: [POSITIONING]
- Existing assets and what must be kept: [EXISTING]
- Production constraints (budget, tools): [RESOURCES]
- Authorised and prohibited references: [REFERENCES]

Steps:
1. State the visual intent in three adjectives, each justified by the positioning.
2. Propose a palette with roles: background, text, accent, alert, and the expected contrasts.
3. Propose a typographic approach: one family for headings, one for text, with usage cases.
4. Define imagery: subjects, framing, lighting, what is never shown.
5. Give five concrete usage rules and five prohibited uses.
6. Explain how to check a new asset's consistency in three questions.

Expected output:
- A direction sheet in four blocks: intent, colour, typography, imagery.
- A table: rule | example | prohibited.
- A consistency checklist.

Verification criteria:
- Every choice maps to the positioning, not personal preference.
- Proposed contrasts are verifiable.
- No protected visual reference is copied.

Constraints: signal any paid font, copy no existing identity, and close with the first decision to approve.`,
      example:`## Intent

**Three adjectives**: precise, calm, verifiable. Each comes from positioning built on proof rather than promise.

## Colour

Light neutral background, very dark primary text, one accent reserved for actions, one colour reserved for errors.

## Typography

Headings in a highly legible family, text in a neutral family, one weight per level.

## Imagery

Real work situations, wide framing, natural light. Never dramatic staging or a quantified result shown in an image.

| Rule | Example | Prohibited |
|---|---|---|
| One accent per screen | Primary button | Three action colours |
| Unretouched photography of real work | Documented scene | A composite implying a result |

**Check**: does the asset express proof, use one accent, and stay legible in black and white?`
    }
  },
  {
    slug:'consistent-character-specification',
    category:'image',
    subcategory:{fr:'Personnage cohérent',en:'Character consistency'},
    difficulty:'advanced',
    tags:{fr:['Personnage','Cohérence','Image IA'],en:['Character','Consistency','AI image']},
    compatible:['chatgpt','claude','gemini','creative'],
    provenance:adapted('AI Character Creation Guide'),
    fr:{
      title:'Spécification d’un personnage cohérent',
      description:'Décrire un personnage fictif assez précisément pour garder le même rendu d’une image à l’autre, sans imiter une personne réelle.',
      prompt:`Rôle : Directeur de création de personnages pour une série visuelle.

Objectif : Écrire la fiche du personnage [PERSONNAGE] pour [PROJET], afin de conserver une apparence cohérente sur [NOMBRE_IMAGES] images.

Contexte à fournir :
- Univers et époque : [UNIVERS]
- Rôle narratif du personnage : [ROLE]
- Style visuel souhaité : [STYLE]
- Contraintes de production : [CONTRAINTES]

Étapes :
1. Décris la silhouette et les proportions générales, sans comparaison avec une personne réelle.
2. Précise le visage : forme, traits distinctifs, coiffure, absence ou présence de marques.
3. Décris la tenue principale et une variante, avec matières et couleurs.
4. Fixe trois attributs reconnaissables qui doivent rester identiques dans chaque image.
5. Indique ce qui peut varier : pose, angle, lumière, décor.
6. Rédige la fiche sous forme de blocs courts réutilisables, et signale les éléments ambigus à trancher.

Format attendu :
- Une fiche en cinq blocs : silhouette, visage, tenue, attributs, variables autorisées.
- Une description réutilisable en un paragraphe.
- Une liste de points à valider avant la première image.

Critères de vérification :
- Aucun trait ne désigne une personne réelle identifiable.
- Les attributs constants sont décrits de façon observable.
- Les variables autorisées sont explicitement listées.

Contraintes : ne reproduis pas un personnage protégé, ne décris pas de personne réelle, et termine par les trois attributs à verrouiller en priorité.`,
      example:`## Fiche personnage

**Silhouette** : stature moyenne, épaules droites, démarche posée.

**Visage** : visage ovale, sourcils épais, cheveux courts ondulés, aucune barbe.

**Tenue** : veste de travail bleu nuit, chemise claire, aucune inscription visible.

**Attributs constants** : cicatrice fine au sourcil gauche, montre au poignet droit, veste bleu nuit.

**Variables autorisées** : pose, angle de caméra, lumière du jour ou de fin de journée, décor intérieur ou extérieur.

**Description réutilisable** : personnage adulte fictif, stature moyenne, cheveux courts ondulés, veste bleu nuit, cicatrice fine au sourcil gauche, montre au poignet droit.

**À valider** : coiffure, cicatrice, couleur de la veste.`
    },
    en:{
      title:'Consistent character specification',
      description:'Describe a fictional character precisely enough to keep the same look across images, without imitating a real person.',
      prompt:`Role: Character design lead for a visual series.

Objective: Write the sheet for [CHARACTER] in [PROJECT] so the appearance stays consistent across [IMAGE_COUNT] images.

Input context:
- Setting and period: [SETTING]
- Narrative role of the character: [ROLE]
- Desired visual style: [STYLE]
- Production constraints: [CONSTRAINTS]

Steps:
1. Describe the silhouette and general proportions, without comparison to a real person.
2. Specify the face: shape, distinctive features, hair, presence or absence of marks.
3. Describe the main outfit and one variant, with materials and colours.
4. Fix three recognisable attributes that must stay identical in every image.
5. State what may vary: pose, angle, lighting, setting.
6. Write the sheet as short reusable blocks and flag ambiguous points to decide.

Expected output:
- A five-block sheet: silhouette, face, outfit, attributes, allowed variables.
- A one-paragraph reusable description.
- Items to approve before the first image.

Verification criteria:
- No feature points to an identifiable real person.
- Constant attributes are described observably.
- Allowed variables are explicitly listed.

Constraints: reproduce no protected character, describe no real person, and close with the three attributes to lock first.`,
      example:`## Character sheet

**Silhouette**: average height, square shoulders, steady walk.

**Face**: oval face, thick eyebrows, short wavy hair, no beard.

**Outfit**: midnight blue work jacket, light shirt, no visible lettering.

**Constant attributes**: thin scar on the left eyebrow, watch on the right wrist, midnight blue jacket.

**Allowed variables**: pose, camera angle, daylight or late-afternoon light, indoor or outdoor setting.

**Reusable description**: fictional adult character, average height, short wavy hair, midnight blue jacket, thin scar on the left eyebrow, watch on the right wrist.

**To approve**: hair, scar, jacket colour.`
    }
  },
  {
    slug:'cinematic-storyboard-plan',
    category:'video',
    subcategory:{fr:'Storyboard',en:'Storyboard'},
    difficulty:'advanced',
    tags:{fr:['Storyboard','Vidéo','Réalisation'],en:['Storyboard','Video','Direction']},
    compatible:['chatgpt','claude','gemini','creative'],
    provenance:adapted('6-Panel Storyboard Mastery'),
    fr:{
      title:'Storyboard cinématographique en six plans',
      description:'Construire un storyboard court qui raconte une action claire, avec plans, durées, mouvement et continuité vérifiable.',
      prompt:`Rôle : Réalisateur chargé d’un storyboard exécutable par une petite équipe.

Objectif : Écrire un storyboard de six plans pour [VIDEO] de [ENTREPRISE], d’une durée cible de [DUREE_CIBLE], destiné à [DIFFUSION].

Contexte à fournir :
- Message unique de la vidéo : [MESSAGE]
- Lieu et contraintes de tournage : [LIEU]
- Éléments disponibles (personnes, produit, décor) : [MOYENS]
- Format et ratio : [FORMAT]

Étapes :
1. Écris l’action en une phrase : qui veut quoi, et qu’est-ce qui change.
2. Découpe en six plans, chacun avec une fonction narrative : contexte, tension, action, preuve, réaction, sortie.
3. Pour chaque plan, précise le cadrage, le mouvement de caméra, la durée estimée et le son.
4. Vérifie la continuité : sens de déplacement, lumière, accessoires, axe de regard.
5. Indique le plan indispensable et ceux qui peuvent être supprimés si le tournage manque de temps.
6. Signale les besoins techniques : stabilisateur, deuxième caméra, prise de son.

Format attendu :
- Un tableau « plan | fonction | cadrage | mouvement | durée | son ».
- Une note de continuité en cinq lignes.
- Une liste de plans de secours.

Critères de vérification :
- Chaque plan a une fonction distincte, sans doublon.
- La durée totale estimée reste proche de [DUREE_CIBLE].
- La continuité est décrite, pas supposée.

Contraintes : ne prévois pas de moyen non listé, ne mise pas sur un effet spécial coûteux, et termine par le plan à tourner en premier.`,
      example:`## Storyboard

| Plan | Fonction | Cadrage | Mouvement | Durée | Son |
|---|---|---|---|---|---|
| 1 | Contexte | Large, lieu de travail | Fixe | 3 s | Ambiance |
| 2 | Tension | Moyen, personne devant l’écran | Léger travelling | 3 s | Clé, souffle |
| 3 | Action | Gros plan sur les mains | Fixe | 2 s | Interface |
| 4 | Preuve | Plan du résultat à l’écran | Aucun | 3 s | Silence |
| 5 | Réaction | Épaule, visage partiel | Fixe | 2 s | Respiration |
| 6 | Sortie | Large, personne qui repart | Travelling arrière | 3 s | Ambiance |

**Continuité** : déplacement toujours de gauche à droite, même source de lumière, même veste, écran orienté vers la caméra.

**Plans supprimables** : 2 et 5 en cas de contrainte de temps.

**À tourner d’abord** : plan 4, car il porte la preuve.`
    },
    en:{
      title:'Six-panel cinematic storyboard',
      description:'Build a short storyboard that tells one clear action, with shots, durations, movement and verifiable continuity.',
      prompt:`Role: Director responsible for a storyboard a small crew can execute.

Objective: Write a six-shot storyboard for [VIDEO] at [BUSINESS_NAME], with a target duration of [TARGET_DURATION], for [DISTRIBUTION].

Input context:
- Single message of the video: [MESSAGE]
- Location and shooting constraints: [LOCATION]
- Available elements (people, product, set): [RESOURCES]
- Format and ratio: [FORMAT]

Steps:
1. Write the action in one sentence: who wants what, and what changes.
2. Split into six shots, each with a narrative function: context, tension, action, proof, reaction, exit.
3. For each shot, specify framing, camera movement, estimated duration and sound.
4. Check continuity: direction of movement, lighting, props, eyeline.
5. Name the essential shot and those removable if time runs short.
6. State technical needs: stabiliser, second camera, sound recording.

Expected output:
- A table: shot | function | framing | movement | duration | sound.
- A five-line continuity note.
- A list of fallback shots.

Verification criteria:
- Every shot has a distinct function with no duplication.
- Total estimated duration stays close to [TARGET_DURATION].
- Continuity is described, not assumed.

Constraints: plan no resource that was not listed, rely on no expensive effect, and close with the shot to film first.`,
      example:`## Storyboard

| Shot | Function | Framing | Movement | Duration | Sound |
|---|---|---|---|---|---|
| 1 | Context | Wide, workplace | Static | 3 s | Ambience |
| 2 | Tension | Medium, person at screen | Slight dolly | 3 s | Keys, breath |
| 3 | Action | Close-up on hands | Static | 2 s | Interface |
| 4 | Proof | Screen result | None | 3 s | Silence |
| 5 | Reaction | Shoulder, partial face | Static | 2 s | Breath |
| 6 | Exit | Wide, person leaving | Dolly back | 3 s | Ambience |

**Continuity**: movement always left to right, same light source, same jacket, screen facing the camera.

**Removable shots**: 2 and 5 if time is short.

**Film first**: shot 4, because it carries the proof.`
    }
  },
  {
    slug:'video-advertising-script',
    category:'video',
    subcategory:{fr:'Script vidéo',en:'Video script'},
    difficulty:'intermediate',
    tags:{fr:['Vidéo','Script','Publicité'],en:['Video','Script','Advertising']},
    compatible:['chatgpt','claude','gemini','creative'],
    provenance:original,
    fr:{
      title:'Script de publicité vidéo',
      description:'Écrire un script vidéo court avec accroche, démonstration, preuve et appel à l’action, calibré à une durée réelle.',
      prompt:`Rôle : Scénariste publicitaire, chargé d’un script lisible à voix haute et tournable avec les moyens disponibles.

Objectif : Écrire un script de [DUREE_SECONDES] secondes pour [ENTREPRISE], présentant [OFFRE] à [TARGET_AUDIENCE] sur [PLATEFORME].

Contexte à fournir :
- Bénéfice principal réellement démontrable : [BENEFICE]
- Preuve disponible : [PREUVE]
- Moyens de tournage : [MOYENS]
- Contraintes de plateforme (son, sous-titres, durée) : [CONTRAINTES]

Étapes :
1. Écris trois accroches possibles de moins de huit mots, sans exagération.
2. Choisis la plus honnête et développe le script en quatre blocs : accroche, problème, démonstration, action.
3. Estime le nombre de mots par bloc selon [DUREE_SECONDES], à raison d’environ deux mots et demi par seconde.
4. Indique pour chaque bloc l’image correspondante et le son.
5. Prévois les sous-titres et une version sans son compréhensible.
6. Signale ce qui doit être tourné réellement et ce qui ne doit pas être simulé.

Format attendu :
- Un tableau « temps | voix | image | son ».
- Trois accroches alternatives.
- Une liste d’éléments à ne pas simuler.

Critères de vérification :
- Le script tient dans [DUREE_SECONDES] à la lecture.
- Chaque affirmation est démontrable avec [PREUVE].
- La version sans son reste compréhensible.

Contraintes : n’invente pas de témoignage, ne promets pas de résultat chiffré, et termine par la première image à tourner.`,
      example:`## Script — 30 secondes

| Temps | Voix | Image | Son |
|---|---|---|---|
| 0–4 s | « Votre demande attend encore une réponse ? » | Écran de boîte de réception | Notification |
| 4–12 s | « Nous centralisons les demandes et rappelons sous 24 heures. » | Tableau de suivi | Interface |
| 12–22 s | « Chaque demande est qualifiée avec trois questions. » | Formulaire en trois champs | Clavier |
| 22–30 s | « Testez le processus sur vos dix dernières demandes. » | Bouton unique à l’écran | Silence |

**Accroches alternatives** : « 24 heures, pas une semaine. », « Trois questions, pas un formulaire. », « Vos demandes, triées. »

**À ne pas simuler** : un témoignage client, un chiffre de résultat, une interface non existante.`
    },
    en:{
      title:'Video advertising script',
      description:'Write a short video script with hook, demonstration, proof and call to action, calibrated to a real duration.',
      prompt:`Role: Advertising scriptwriter responsible for a script that reads aloud well and can be filmed with available resources.

Objective: Write a [DURATION_SECONDS]-second script for [BUSINESS_NAME] presenting [OFFER] to [TARGET_AUDIENCE] on [PLATFORM].

Input context:
- Main genuinely demonstrable benefit: [BENEFIT]
- Available proof: [PROOF]
- Shooting resources: [RESOURCES]
- Platform constraints (sound, subtitles, duration): [CONSTRAINTS]

Steps:
1. Write three possible hooks under eight words, without exaggeration.
2. Choose the most honest one and develop the script in four blocks: hook, problem, demonstration, action.
3. Estimate word count per block for [DURATION_SECONDS], at roughly two and a half words per second.
4. State the matching image and sound for each block.
5. Plan subtitles and a version that works without sound.
6. Flag what must be filmed for real and what must not be simulated.

Expected output:
- A table: time | voice | image | sound.
- Three alternative hooks.
- A list of items not to simulate.

Verification criteria:
- The script fits [DURATION_SECONDS] when read aloud.
- Every claim is demonstrable with [PROOF].
- The silent version remains comprehensible.

Constraints: invent no testimonial, promise no quantified result, and close with the first image to film.`,
      example:`## Script — 30 seconds

| Time | Voice | Image | Sound |
|---|---|---|---|
| 0–4 s | "Still waiting for an answer to your enquiry?" | Inbox screen | Notification |
| 4–12 s | "We centralise enquiries and reply within 24 hours." | Tracking board | Interface |
| 12–22 s | "Every enquiry is qualified with three questions." | Three-field form | Keyboard |
| 22–30 s | "Test the process on your last ten enquiries." | Single button on screen | Silence |

**Alternative hooks**: "24 hours, not a week.", "Three questions, not a form.", "Your enquiries, sorted."

**Do not simulate**: a client testimonial, a result figure, an interface that does not exist.`
    }
  },
  {
    slug:'image-prompt-quality-check',
    category:'image',
    subcategory:{fr:'Qualité de prompt',en:'Prompt quality'},
    difficulty:'intermediate',
    tags:{fr:['Prompt image','Vérification','Cohérence'],en:['Image prompt','Verification','Consistency']},
    compatible:['chatgpt','claude','gemini','creative'],
    provenance:original,
    fr:{
      title:'Contrôle qualité d’un prompt image',
      description:'Relire un prompt image avant usage : intentions contradictoires, détails inutiles, risques juridiques et critères de réussite.',
      prompt:`Rôle : Relecteur de prompts image, chargé de repérer les ambiguïtés avant génération.

Objectif : Améliorer le prompt image [PROMPT] destiné à [USAGE], en conservant l’intention de [COMMANDITAIRE].

Contexte à fournir :
- Prompt actuel : [PROMPT]
- Usage prévu et format : [USAGE]
- Contraintes de marque ou légales : [CONTRAINTES]
- Critères de réussite du visuel : [CRITERES]

Étapes :
1. Sépare ce qui décrit le sujet, le cadrage, la lumière, le style et le rendu technique.
2. Repère les instructions contradictoires ou redondantes, et explique l’effet probable.
3. Vérifie les risques : personne réelle, marque protégée, style d’artiste identifiable, contenu trompeur.
4. Réécris le prompt en une version ordonnée, sans détail décoratif inutile.
5. Ajoute trois critères de réussite observables pour juger le résultat.
6. Propose une variante plus courte, si la longueur actuelle dilue l’intention.

Format attendu :
- Un tableau « problème | effet | correction ».
- Une version réécrite du prompt.
- Une liste de critères de réussite observables.

Critères de vérification :
- Chaque remarque porte sur une formulation présente dans [PROMPT].
- Aucun risque juridique n’est inventé, et aucun n’est ignoré.
- Les critères de réussite peuvent être jugés sans explication supplémentaire.

Contraintes : ne promets pas un rendu précis d’un modèle donné, ne réintroduis pas un élément retiré volontairement, et termine par les trois corrections prioritaires.`,
      example:`## Relecture

| Problème | Effet | Correction |
|---|---|---|
| « Lumière douce et contraste fort » | Instructions opposées | Choisir une lumière douce, contraste modéré |
| « Style d’un artiste connu » | Risque d’imitation | Décrire le rendu : trait net, aplats |
| « Ultra détaillé » | Détail sans fonction | Supprimer |

## Version réécrite

« Photographie produit en intérieur, fond neutre, lumière douce à 45°, plan rapproché, espace négatif à droite, couleurs fidèles. »

## Critères de réussite

1. La matière du produit est identifiable.
2. Le produit n’est pas déformé.
3. L’espace négatif permet d’ajouter un titre sans masquer le produit.

**Priorités** : retirer le style d’artiste, trancher la lumière, supprimer les détails inutiles.`
    },
    en:{
      title:'Image prompt quality check',
      description:'Review an image prompt before use: contradictory intent, useless detail, legal risk and success criteria.',
      prompt:`Role: Image prompt reviewer responsible for catching ambiguity before generation.

Objective: Improve the image prompt [PROMPT] intended for [USE], preserving the intent of [REQUESTER].

Input context:
- Current prompt: [PROMPT]
- Intended use and format: [USE]
- Brand or legal constraints: [CONSTRAINTS]
- Visual success criteria: [CRITERIA]

Steps:
1. Separate what describes subject, framing, lighting, style and technical rendering.
2. Find contradictory or redundant instructions and explain the probable effect.
3. Check risks: real person, protected brand, identifiable artist style, misleading content.
4. Rewrite the prompt as an ordered version without useless decorative detail.
5. Add three observable success criteria to judge the result.
6. Propose a shorter variant if current length dilutes the intent.

Expected output:
- A table: problem | effect | fix.
- A rewritten prompt.
- Observable success criteria.

Verification criteria:
- Every remark targets wording present in [PROMPT].
- No legal risk is invented, and none is ignored.
- Success criteria can be judged without further explanation.

Constraints: promise no specific output from a given model, reintroduce nothing deliberately removed, and close with the three priority fixes.`,
      example:`## Review

| Problem | Effect | Fix |
|---|---|---|
| "Soft light and high contrast" | Opposing instructions | Choose soft light, moderate contrast |
| "Style of a known artist" | Imitation risk | Describe the rendering: clean line, flat fills |
| "Ultra detailed" | Detail without function | Remove |

## Rewritten version

"Indoor product photograph, neutral background, soft 45° light, close shot, negative space on the right, faithful colours."

## Success criteria

1. The product material is identifiable.
2. The product is not distorted.
3. The negative space allows a headline without covering the product.

**Priorities**: remove the artist style, settle the lighting, delete useless detail.`
    }
  }
];
