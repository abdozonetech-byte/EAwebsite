// Existing routes only. These scenarios illustrate decisions and do not describe client outcomes.
const links = {
  fr: '<a href="/reserver-diagnostic/">Demander un diagnostic</a><a href="https://wa.me/212687321925">Écrire sur WhatsApp</a>',
  en: '<a href="/en/diagnostic/">Request a diagnostic</a><a href="https://wa.me/212687321925">Message me on WhatsApp</a>'
};

function brief(language, heading, text, more, isHub = false) {
  return `<section class="ea-brief${isHub?' ea-brief-wide':''}"><h2>${heading}</h2>${text}
    <div class="ea-brief-actions">${links[language]}</div>
    <p class="ea-brief-more">${more}</p></section>`;
}

const exampleFr = `<p>Pour une PME à Casablanca qui reçoit des demandes en français et en anglais, le premier choix dépend de ce que la réponse engage. Prenons une école qui reçoit « Avez-vous encore une place samedi et à quel tarif ? »</p>
<ul>
<li><strong>Règle simple.</strong> Si le tarif figure dans un catalogue à jour, afficher le prix avec sa source et sa date.</li>
<li><strong>Assistant conversationnel.</strong> Si la formation manque, demander laquelle intéresse la personne. Préparer ensuite une réponse dans sa langue à partir du programme validé.</li>
<li><strong>Validation humaine.</strong> Sans accès fiable aux inscriptions, transmettre la demande à l’équipe. Ne confirmer ni place ni paiement.</li>
</ul>
<h3>Comment tester le pilote avant sa mise en service ?</h3>
<p>Constituez un lot de demandes anonymisées, dont un tarif périmé, une question ambiguë et une session complète. Faites traiter le même lot avec et sans assistant. Comparez le temps de relecture et la part de réponses exactes. Une seule réservation inventée suffit à suspendre l’envoi automatique.</p>
<p>Pour préparer le diagnostic, décrivez le canal de réception, l’outil de suivi et la personne qui valide. Gardez les coordonnées des élèves et les accès au CRM hors du message.</p>`;

const exampleEn = `<p>A Moroccan SME can use a conversational AI assistant to clarify requests while its team keeps control of commitments. Consider a Casablanca school receiving this question in French or English. “Is there still a place on Saturday, and what does it cost?”</p>
<ul>
<li><strong>Use a rule for a known value.</strong> If a current fee is available in an approved catalogue, show the fee, source and effective date.</li>
<li><strong>Use an assistant for ambiguity.</strong> Ask which course the person means. Draft a reply in their language using the approved programme.</li>
<li><strong>Hand off a commitment.</strong> If enrolment records are unavailable, route the request to staff. Leave the booking and payment unconfirmed.</li>
</ul>
<h3>How can you test the pilot before launch?</h3>
<p>Build an anonymised set of enquiries that includes an outdated price, a vague request and a full session. Have staff handle the same set with and without the assistant. Compare review time and the proportion of correct replies. Stop automatic sending if even one test invents a booking.</p>
<p>For a diagnostic, describe the incoming channel, tracking tool and person who approves the reply. Leave student details and CRM credentials out of the brief.</p>`;

export const decisions = [
  {
    file:'en/guides/ai-business-consultant-morocco/index.html',
    anchor:'<section id="section-1">',
    html:brief('en','When does a business need conversational AI?',exampleEn,
      '<a href="/en/projects/#systeme-leads">See the lead management project</a> · <a href="/en/services/">Compare consulting services</a>')
  },
  {
    file:'insights/consultant-ia-business-maroc.html',
    anchor:'<section>\n<h2>À qui s’adresse cet accompagnement au Maroc ?',
    html:brief('fr','Quand choisir une IA conversationnelle pour votre entreprise ?',exampleFr,
      '<a href="/projets/#systeme-leads">Voir le projet de gestion des demandes</a> · <a href="/services/">Comparer les prestations</a>')
  },
  {
    file:'insights/consultant-marketing-digital-casablanca.html',
    anchor:'<section aria-labelledby="choisir-consultant">',
    html:brief('fr','Comment préparer un diagnostic à Casablanca ?',
      '<p>Indiquez votre zone de service, une offre précise et le point où les demandes se perdent. Par exemple, « Nous intervenons à Aïn Diab et à Maarif. Les clients demandent un devis sur WhatsApp, puis nous perdons le fil des relances. »</p><p>Pour la semaine écoulée, comparez les demandes reçues, celles qui correspondent à votre zone et celles qui ont obtenu un rendez-vous. Ces trois totaux suffisent pour commencer, sans partager de noms ni de conversations.</p>',
      '<a href="/projets/#systeme-leads">Examiner un exemple de suivi des demandes</a>')
  },
  {
    file:'en/services/index.html',
    anchor:'<section class="ea-section" id="services">',
    html:brief('en','Which part of your business needs attention?',
      '<p>Few relevant enquiries? Start with <a href="/en/guides/digital-marketing-consultant-morocco/">acquisition and targeting</a>. Losing enquiries after the first reply? Review <a href="/en/guides/marketing-automation-morocco/">CRM follow-up</a>. Repeating complex answers? <a href="/en/guides/ai-business-consultant-morocco/">Evaluate a conversational AI pilot</a>.</p><p>I work from Casablanca and remotely. Share one bottleneck and the outcome you want to measure. For enquiries outside Morocco, use WhatsApp or email.</p>',
      '<a href="/en/projects/#ia-automatisation">View an automation project</a> · <a href="mailto:abdozonetech@gmail.com">Email Abdessamad</a>',true)
  },
  {
    file:'services/index.html',
    anchor:'<section class="ea-services-section ea-services-section-white" id="offres">',
    html:brief('fr','Quel problème souhaitez-vous résoudre ?',
      '<p>Peu de demandes pertinentes ? Examinez <a href="/insights/consultant-marketing-digital-maroc">le ciblage et l’acquisition</a>. Des prospects oubliés après le premier échange ? Revoyez <a href="/insights/automatisation-marketing-maroc">le suivi dans le CRM</a>. Des réponses complexes à préparer chaque jour ? <a href="/insights/consultant-ia-business-maroc">Évaluez un pilote d’IA conversationnelle</a>.</p><p>Je travaille à Casablanca et à distance. Décrivez un blocage et le résultat à mesurer. Depuis l’étranger, vous pouvez utiliser WhatsApp ou le courriel.</p>',
      '<a href="/projets/#ia-automatisation">Voir un projet d’automatisation</a> · <a href="mailto:abdozonetech@gmail.com">Écrire à Abdessamad</a>',true)
  }
];
