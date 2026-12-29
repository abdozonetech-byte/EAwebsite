// Fictional inputs paired with human-written examples. No model or customer data.
const cases = {
  'reecriture-email-professionnel': {
    fr: {
      inputs: {BROUILLON:'Bonjour,\nOn attend encore le programme. On aimerait le relire avant jeudi si possible.\nMerci.', DESTINATAIRE:'La personne qui organise la formation', OBJECTIF:'Obtenir la version de travail ou une date de disponibilité', TON:'Cordial et direct'},
      result: '## Demander le programme sans imposer une date\nObjet proposé — Programme de la formation à relire\n\nBonjour, pourriez-vous nous transmettre la version de travail du programme avant jeudi si possible ? Si elle est encore en préparation, une date indicative nous aiderait à organiser la relecture. Merci pour votre aide.\n\n## Variante plus courte\nBonjour, le programme sera-t-il disponible avant jeudi pour relecture ? Sinon, quelle date vous conviendrait ? Merci.\n\nVérification — Jeudi reste un souhait. Personne ne s’est engagé à livrer le document ce jour-là.',
      check: 'Relisez la date dans les deux versions. Une préférence doit rester une préférence.'
    },
    en: {
      inputs: {DRAFT:'Hello,\nWe are still waiting for the training agenda. We would like to review it before Thursday if possible.\nThanks.', RECIPIENT:'Training coordinator', PURPOSE:'Ask for a draft or an estimated delivery date', TONE:'Warm and direct'},
      result: '## Ask for the agenda without setting a deadline\nSubject — Training agenda for review\n\nHello, could you share a draft agenda before Thursday if possible? If it is still in progress, an estimated date would help us plan the review. Thank you for your help.\n\n## Shorter alternative\nHello, would the draft agenda be available for review before Thursday? If another date works better, please let us know. Thanks.\n\nCheck — Thursday is a preference. The coordinator has made no commitment to deliver by then.',
      check: 'Compare the dates in both versions. A preferred date must stay optional.'
    }
  },
  'expliquer-article-scientifique': {
    fr: {
      inputs: {ARTICLE:'Extrait fictif — Deux classes ont choisi des horaires de révision différents. La classe du matin a obtenu une meilleure note moyenne. Le niveau initial des élèves est inconnu.', NIVEAU:'Première année à l’université', 'QUESTION PERSONNELLE':'Peut-on conclure que le matin améliore la mémoire ?'},
      result:'## Ce que montre cet extrait fictif\nLes deux classes ont révisé à des heures différentes. Celle du matin a obtenu une meilleure note. La note mesure la réussite à une épreuve, sans isoler la mémoire.\n\n## Ce qui reste incertain\nChaque classe a choisi son horaire. Des différences de niveau pouvaient donc exister avant la révision. Pour attribuer l’écart à l’horaire, il faudrait notamment comparer les niveaux de départ et examiner la répartition des élèves. L’extrait ne précise ni les effectifs ni l’ampleur de l’écart.',
      check:'Pour chaque conclusion, cherchez la phrase qui la justifie. Distinguez une association d’un lien de cause à effet.'
    },
    en: {
      inputs: {'PAPER TEXT':'Fictional excerpt — Two classes chose different revision times. The morning class had a higher average test score. Prior attainment was unknown.', 'READER LEVEL':'First-year undergraduate', QUESTION:'Does morning revision improve memory?'},
      result:'## What the fictional excerpt shows\nThe morning class scored higher on a test. A test score measures performance on that test. It cannot isolate memory on its own.\n\n## What remains uncertain\nThe classes chose their schedules and may already have differed before revision. To attribute the difference to timing, check starting scores and how students were assigned. Neither group size nor the size of the score difference is reported. The excerpt alone cannot support a causal claim.',
      check:'Trace each conclusion to the excerpt. Separate an observed association from a causal claim.'
    }
  },
  'plan-pitch-investisseur': {
    fr: {
      inputs:{PROJET:'Outil de réservation pour ateliers de réparation', 'PUBLIC INVESTISSEUR':'Investisseur en amorçage', PREUVES:'Prototype navigable et entretiens exploratoires, aucune vente', 'BESOIN FINANCEMENT':'Tester la réservation avec des ateliers pilotes. Montant à chiffrer.'},
      result:'## Trame pour un premier échange\n1. Problème à vérifier — Des créneaux sont-ils perdus lors des échanges téléphoniques ?\n2. Démonstration — Suivre une réservation du choix du créneau à sa confirmation dans le prototype.\n3. Preuves — Présenter les observations des entretiens séparément des ventes, encore inexistantes.\n4. Étape financée — Comparer les réservations confirmées aux demandes reçues pendant un pilote. Chiffrer intégration et assistance avant de fixer le montant demandé.',
      check:'Distinguez prototype, personnes interrogées et clients payants. Ne transformez pas une intention en revenu.'
    },
    en: {
      inputs:{BUSINESS:'Booking software for repair shops', EVIDENCE:'Clickable prototype and exploratory interviews, no sales yet', MODEL:'Test a monthly fee per workshop', 'FUNDING PURPOSE':'Run a pilot with repair shops. Budget still open.'},
      result:'## First investor conversation\n1. Problem to verify — How often do phone enquiries fail to turn into confirmed slots?\n2. Demo — Show one booking from slot selection to confirmation in the prototype.\n3. Evidence — Report interview observations separately from sales. No shop has paid yet.\n4. Use of funds — Test willingness to pay per workshop and count confirmed bookings against enquiries. Estimate integration and support costs before naming the funding amount.',
      check:'Keep prototype use, interview feedback and paying customers separate. Count revenue only when earned.'
    }
  },
  'plan-portfolio-professionnel': {
    fr: {
      inputs:{PUBLIC:'Responsable produit dans une PME', PROJETS:'Formulaire accessible et catalogue de démonstration', 'DROITS PUBLICATION':'Captures du catalogue autorisées, formulaire confidentiel', COMPETENCES:'Accessibilité et conception de parcours'},
      result:'## Deux projets, deux niveaux de preuve\n1. Catalogue public — Montrer la recherche au clavier, une capture autorisée et le retour au résultat sélectionné. Préciser les écrans réalisés personnellement.\n2. Formulaire confidentiel — Décrire la méthode de test et reconstruire un champ fictif avec une erreur lisible. Exclure le nom, les données et les captures du client.\n\nTerminer par un lien vers la démo et indiquer les limites du test.',
      check:'Classez chaque pièce selon les droits de publication. Signalez les reconstitutions.'
    },
    en: {
      inputs:{'TARGET AUDIENCE':'Product manager at a small company', 'REAL PROJECTS':'Accessible form and demonstration catalogue', PERMISSIONS:'Catalogue images approved, form confidential', FORMAT:'Two short web case studies'},
      result:'## Two projects with different evidence\n1. Public catalogue — Show a keyboard search, an approved screenshot and the return to a selected item. Explain which screens you built.\n2. Confidential form — Describe the test method and rebuild one fictional field with an accessible error. Omit the client name, records and screenshots.\n\nClose with a demo link and identify what the tests did and did not cover.',
      check:'Check publication rights for every item. Label reconstructed screens explicitly.'
    }
  }
};

export function applyWorkedExamples(prompts, language) {
  for (const [id, translations] of Object.entries(cases)) {
    const prompt = prompts.find(item => item.id === id);
    const {inputs, result, check} = translations[language];
    if (!prompt || prompt.variables.length !== Object.keys(inputs).length ||
        !prompt.variables.every(key => Object.hasOwn(inputs, key))) throw Error('Example fields changed for ' + id);
    prompt.workedExample = {inputs, check};
    prompt.exampleResult = result;
    prompt.examplePreview = result.replace(/^#+\s*/gm, '').replace(/\s+/g, ' ').slice(0, 155) + '…';
    prompt.updatedAt = '2026-12-29';
  }
}
