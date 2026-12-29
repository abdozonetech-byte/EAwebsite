(() => {
  "use strict";

  const LANG_KEY = "elboubakry-crm-language";
  const VALID_VIEWS = new Set(["dashboard", "leads", "intelligence", "appointments", "settings"]);
  const STATUS_ORDER = ["new", "contacted", "follow_up", "appointment", "no_show", "won", "not_interested"];
  const PRIORITIES = ["low", "medium", "high"];
  const LEAD_PAGE_SIZES = [10, 25, 50, 100];
  const SECTORS = CrmTaxonomy.SECTORS.map(s => s.id);
  const SOURCES = ["manual", "diagnostic_site", "casablanca_aesthetic_research", "spreadsheet_import", "whatsapp", "google_ads", "referral"];
  const ZERO_METRICS = { total: 0, new: 0, contacted: 0, followUp: 0, appointment: 0, noShow: 0, won: 0, notInterested: 0, today: 0 };

  const SOURCE_LABELS = {
    manual: { en: "Manual entry", fr: "Ajout manuel" },
    diagnostic_site: { en: "Website diagnostic", fr: "Diagnostic site" },
    chatgpt_mcp_discovery: { en: "ChatGPT MCP discovery", fr: "Découverte ChatGPT MCP" },
    whatsapp: { en: "WhatsApp", fr: "WhatsApp" },
    google_ads: { en: "Google Ads", fr: "Google Ads" },
    referral: { en: "Referral", fr: "Recommandation" },
    casablanca_aesthetic_research: { en: "Casablanca Aesthetic Research", fr: "Recherche esthétique Casablanca" },
    spreadsheet_import: { en: "Spreadsheet import", fr: "Import tableur" },
  };

  const strings = {
    en: {
      workspace: "WORKSPACE", dashboard: "Dashboard", leads: "Leads", intelligence: "AI Intelligence", appointments: "Appointments", calendar: "Calendar", settings: "Settings", administrator: "Administrator", logout: "Log out", search: "Search leads, companies, cities...", realData: "Live Supabase data",
      commandCenter: "LEAD COMMAND CENTER", greeting: "Good afternoon, Abdessamad.", dashboardSubtitle: "Here is what needs attention across your client pipeline.", newLead: "+ New lead",
      totalLeads: "Total leads", totalHelp: "All received leads", new: "New", newHelp: "Requests to qualify", contacted: "Contacted", contactedHelp: "Clients contacted", followUp: "Follow up", followUpHelp: "Follow-ups to plan", appointment: "Appointment", appointmentHelp: "Lead has an appointment", noShow: "No-show", noShowHelp: "Missed appointments", won: "Won clients", wonHelp: "Final conversions", notInterested: "Not interested", notInterestedHelp: "Closed as not interested", today: "Today", todayHelp: "Appointments today",
      priorities: "PRIORITIES", handleNow: "Handle now", newToQualify: "New lead to qualify", followUpAction: "Follow-up due", highPriority: "High-priority opportunity", agenda: "AGENDA", upcomingAppointments: "Upcoming appointments", schedule: "+ Schedule", recent: "RECENT ACTIVITY", latestLeads: "Latest website leads", viewAll: "View all", noPriorityLeads: "No priority leads yet", noPriorityLeadsText: "New and follow-up leads will appear here when they need attention.",
      leadsEyebrow: "PIPELINE", leadsTitle: "Lead management", leadsDescription: "Search, qualify and follow every website opportunity from one place.", filters: "Filters", allStatuses: "All statuses", allSectors: "All sectors", allSources: "All sources", clear: "Clear", results: "results", lead: "Lead", contact: "Contact", sector: "Sector", source: "Source", status: "Status", priority: "Priority", created: "Created", noLeads: "No leads yet", noLeadsText: "New leads will appear here when they are added or received from your website.", noLeadsFound: "No leads found", noLeadsFoundText: "Change the filters or search query and try again.", selectAll: "Select every lead on this page", leadActions: "Lead actions", viewLead: "Open lead", moreFilters: "More filters", fewerFilters: "Fewer filters", resetFilters: "Reset", selectedCount: "selected", clearSelection: "Clear selection", exportSelection: "Export selection", showingLeads: "Showing {from}\u2013{to} of {total} leads", perPage: "per page", previousPage: "Previous page", nextPage: "Next page", pageNumber: "Page {page}", kpiLabel: "Pipeline summary", allSubcategories: "All subcategories", allNeeds: "All needs", subcategory: "Subcategory", marketingNeed: "Marketing need",
      appointmentsEyebrow: "FOLLOW-UP", appointmentsTitle: "Appointments", appointmentsDescription: "Keep diagnostics, follow-ups and client meetings attached to the right lead.", scheduleAppointment: "+ Schedule appointment", dateTime: "Date & time", appointmentTitle: "Appointment", client: "Lead / client", notes: "Notes", scheduled: "Scheduled", completed: "Completed", cancelled: "Cancelled", noShowAppointment: "No-show", markComplete: "Complete", noAppointments: "No appointments yet", noAppointmentsText: "Appointments will appear here after they are scheduled for a lead.",
      calendarEyebrow: "PLANNING", calendarTitle: "Calendar", calendarDescription: "See scheduled client activity across the month.", previous: "Previous", next: "Next", goToday: "Today",
      settingsEyebrow: "WORKSPACE", settingsTitle: "Settings", settingsDescription: "CRM language, integration status and security controls.", interface: "Interface", language: "Language", officialLanguage: "Official language", english: "English", french: "French", languageHelp: "English is the official CRM language. French is available at any time.", dataAndIntegration: "Data & integration", dataMode: "Data mode", realDatabase: "Supabase database", databaseStatus: "Database status", supabaseConnected: "Supabase connected", databaseUnavailable: "Database unavailable", checkingDatabase: "Checking database", retry: "Retry", websiteFlow: "Website lead flow", leadFlowConnected: "Connected", security: "Security", cloudflareAuth: "Cloudflare authentication", serverProtected: "Server protected", session: "Session", sessionHelp: "24-hour signed HttpOnly cookie",
      leadProfile: "LEAD PROFILE", leadInfo: "Lead information", phone: "Phone", email: "Email", company: "Company", city: "City", message: "Message", actions: "Quick actions", whatsapp: "WhatsApp", call: "Call", emailAction: "Email", leadState: "Lead state", leadNotes: "Notes & activity", addNote: "Add note", notePlaceholder: "Add a private follow-up note...", noNotes: "No notes for this lead yet.", attribution: "Diagnostic attribution", landing: "Landing page", referrer: "Referrer", utmSource: "UTM source", utmMedium: "UTM medium", utmCampaign: "UTM campaign", nextFollowUp: "Next follow-up", close: "Close",
      addLeadTitle: "Add a new lead", editLeadTitle: "Edit lead", addLeadEyebrow: "MANUAL ENTRY", edit: "Edit", remove: "Delete", fullName: "Full name", businessSector: "Business sector", optional: "optional", saveLead: "Save lead", saveChanges: "Save changes", cancel: "Cancel", phonePlaceholder: "Phone number", companyPlaceholder: "Company / organization", cityPlaceholder: "City", messagePlaceholder: "Project context or lead request...", chooseSector: "Choose a sector", chooseSource: "Choose a source",
      addAppointmentTitle: "Schedule appointment", editAppointmentTitle: "Edit appointment", appointmentEyebrow: "CLIENT FOLLOW-UP", chooseLead: "Choose a lead", startsAt: "Starts at", titlePlaceholder: "Follow-up appointment", appointmentNotesPlaceholder: "Meeting objective or preparation notes...", saveAppointment: "Save appointment",
      deleteLeadTitle: "Delete this lead?", deleteLeadText: "This permanently removes the lead, its notes and appointments. This action cannot be undone.", deleteAppointmentTitle: "Delete this appointment?", deleteAppointmentText: "This appointment will be permanently removed.", deleteNoteTitle: "Delete this note?", deleteNoteText: "This note will be permanently removed.", confirmDelete: "Yes, delete", leadUpdated: "Lead updated.", leadDeleted: "Lead deleted.", appointmentUpdated: "Appointment updated.", appointmentDeleted: "Appointment deleted.", noteDeleted: "Note deleted.",
      loading: "Loading...", loadingCrm: "Loading CRM data...", loadingLead: "Loading lead details...", saving: "Saving...", saved: "Saved.", deleting: "Deleting...", loadError: "Could not load CRM data.", databaseError: "CRM database is not configured or unavailable.", retryLoading: "Retry loading", leadAdded: "Lead saved.", appointmentAdded: "Appointment scheduled.", noteAdded: "Note added.", statusUpdated: "Lead status updated.", priorityUpdated: "Lead priority updated.", appointmentCompleted: "Appointment marked as completed.", signedOut: "Signed out.", logoutFailed: "Could not contact the logout endpoint. Redirecting to login.", unauthorized: "Your CRM session expired. Please sign in again.",
      validationName: "Enter at least 2 characters.", validationPhone: "Enter a valid Moroccan mobile number.", validationEmail: "Enter a valid email address.", validationSector: "Choose a business sector.", validationLead: "Choose a lead.", validationAppointmentTitle: "Enter an appointment title.", validationAppointmentDate: "Choose a valid date and time.",
      low: "Low", medium: "Medium", high: "High",
    },
    fr: {
      workspace: "ESPACE DE TRAVAIL", dashboard: "Tableau de bord", leads: "Leads", intelligence: "Intelligence IA", appointments: "Rendez-vous", calendar: "Calendrier", settings: "Paramètres", administrator: "Administrateur", logout: "Déconnexion", search: "Rechercher leads, entreprises, villes...", realData: "Données Supabase en direct",
      commandCenter: "CENTRE DE PILOTAGE LEADS", greeting: "Bonjour, Abdessamad.", dashboardSubtitle: "Voici ce qui demande votre attention dans le pipeline clients.", newLead: "+ Nouveau lead",
      totalLeads: "Total leads", totalHelp: "Tous les leads reçus", new: "Nouveaux", newHelp: "Demandes à qualifier", contacted: "Contactés", contactedHelp: "Clients contactés", followUp: "À relancer", followUpHelp: "Relances à planifier", appointment: "Rendez-vous", appointmentHelp: "Lead avec rendez-vous", noShow: "No-show", noShowHelp: "Rendez-vous manqués", won: "Clients finaux", wonHelp: "Conversions finales", notInterested: "Non intéressés", notInterestedHelp: "Clôturés comme non intéressés", today: "Aujourd'hui", todayHelp: "Rendez-vous aujourd'hui",
      priorities: "PRIORITÉS", handleNow: "À traiter maintenant", newToQualify: "Nouveau lead à qualifier", followUpAction: "Relance à effectuer", highPriority: "Opportunité prioritaire", agenda: "AGENDA", upcomingAppointments: "Prochains rendez-vous", schedule: "+ Planifier", recent: "ACTIVITÉ RÉCENTE", latestLeads: "Derniers leads du site", viewAll: "Voir tout", noPriorityLeads: "Aucun lead prioritaire", noPriorityLeadsText: "Les nouveaux leads et relances apparaîtront ici lorsqu'une action sera nécessaire.",
      leadsEyebrow: "PIPELINE", leadsTitle: "Gestion des leads", leadsDescription: "Recherchez, qualifiez et suivez chaque opportunité du site depuis un seul espace.", filters: "Filtres", allStatuses: "Tous les statuts", allSectors: "Tous les secteurs", allSources: "Toutes les sources", clear: "Effacer", results: "résultats", lead: "Lead", contact: "Contact", sector: "Secteur", source: "Source", status: "Statut", priority: "Priorité", created: "Créé le", noLeads: "Aucun lead pour le moment", noLeadsText: "Les nouveaux leads apparaîtront ici lorsqu'ils seront ajoutés ou reçus depuis votre site.", noLeadsFound: "Aucun lead trouvé", noLeadsFoundText: "Modifiez les filtres ou la recherche et réessayez.", selectAll: "Sélectionner tous les leads de cette page", leadActions: "Actions du lead", viewLead: "Ouvrir le lead", moreFilters: "Plus de filtres", fewerFilters: "Moins de filtres", resetFilters: "Réinitialiser", selectedCount: "sélectionné(s)", clearSelection: "Effacer la sélection", exportSelection: "Exporter la sélection", showingLeads: "Affichage de {from}\u2013{to} sur {total} leads", perPage: "par page", previousPage: "Page précédente", nextPage: "Page suivante", pageNumber: "Page {page}", kpiLabel: "Synthèse du pipeline", allSubcategories: "Toutes les sous-catégories", allNeeds: "Tous les besoins", subcategory: "Sous-catégorie", marketingNeed: "Besoin marketing",
      appointmentsEyebrow: "SUIVI", appointmentsTitle: "Rendez-vous", appointmentsDescription: "Gardez les diagnostics, relances et réunions liés au bon lead.", scheduleAppointment: "+ Planifier un rendez-vous", dateTime: "Date et heure", appointmentTitle: "Rendez-vous", client: "Lead / client", notes: "Notes", scheduled: "Planifié", completed: "Terminé", cancelled: "Annulé", noShowAppointment: "No-show", markComplete: "Terminer", noAppointments: "Aucun rendez-vous", noAppointmentsText: "Les rendez-vous apparaîtront ici après leur planification pour un lead.",
      calendarEyebrow: "PLANIFICATION", calendarTitle: "Calendrier", calendarDescription: "Visualisez l'activité client planifiée sur le mois.", previous: "Précédent", next: "Suivant", goToday: "Aujourd'hui",
      settingsEyebrow: "ESPACE", settingsTitle: "Paramètres", settingsDescription: "Langue du CRM, état des intégrations et contrôles de sécurité.", interface: "Interface", language: "Langue", officialLanguage: "Langue officielle", english: "Anglais", french: "Français", languageHelp: "L'anglais est la langue officielle du CRM. Le français reste disponible à tout moment.", dataAndIntegration: "Données et intégrations", dataMode: "Mode de données", realDatabase: "Base de données Supabase", databaseStatus: "État de la base", supabaseConnected: "Supabase connecté", databaseUnavailable: "Base indisponible", checkingDatabase: "Vérification de la base", retry: "Réessayer", websiteFlow: "Flux de leads du site", leadFlowConnected: "Connecté", security: "Sécurité", cloudflareAuth: "Authentification Cloudflare", serverProtected: "Protégé côté serveur", session: "Session", sessionHelp: "Cookie HttpOnly signé valable 24 heures",
      leadProfile: "FICHE LEAD", leadInfo: "Informations du lead", phone: "Téléphone", email: "Email", company: "Entreprise", city: "Ville", message: "Message", actions: "Actions rapides", whatsapp: "WhatsApp", call: "Appeler", emailAction: "Email", leadState: "État du lead", leadNotes: "Notes et activité", addNote: "Ajouter la note", notePlaceholder: "Ajouter une note privée de suivi...", noNotes: "Aucune note pour ce lead.", attribution: "Attribution du diagnostic", landing: "Page d'arrivée", referrer: "Référent", utmSource: "UTM source", utmMedium: "UTM medium", utmCampaign: "UTM campagne", nextFollowUp: "Prochaine relance", close: "Fermer",
      addLeadTitle: "Ajouter un nouveau lead", editLeadTitle: "Modifier le lead", addLeadEyebrow: "AJOUT MANUEL", edit: "Modifier", remove: "Supprimer", fullName: "Nom complet", businessSector: "Secteur d'activité", optional: "optionnel", saveLead: "Enregistrer le lead", saveChanges: "Enregistrer les modifications", cancel: "Annuler", phonePlaceholder: "Numéro de téléphone", companyPlaceholder: "Entreprise / organisation", cityPlaceholder: "Ville", messagePlaceholder: "Contexte du projet ou demande du lead...", chooseSector: "Choisissez un secteur", chooseSource: "Choisissez une source",
      addAppointmentTitle: "Planifier un rendez-vous", editAppointmentTitle: "Modifier le rendez-vous", appointmentEyebrow: "SUIVI CLIENT", chooseLead: "Choisissez un lead", startsAt: "Début", titlePlaceholder: "Rendez-vous de suivi", appointmentNotesPlaceholder: "Objectif de la réunion ou notes de préparation...", saveAppointment: "Enregistrer le rendez-vous",
      deleteLeadTitle: "Supprimer ce lead ?", deleteLeadText: "Le lead, ses notes et ses rendez-vous seront supprimés définitivement. Cette action est irréversible.", deleteAppointmentTitle: "Supprimer ce rendez-vous ?", deleteAppointmentText: "Ce rendez-vous sera supprimé définitivement.", deleteNoteTitle: "Supprimer cette note ?", deleteNoteText: "Cette note sera supprimée définitivement.", confirmDelete: "Oui, supprimer", leadUpdated: "Lead modifié.", leadDeleted: "Lead supprimé.", appointmentUpdated: "Rendez-vous modifié.", appointmentDeleted: "Rendez-vous supprimé.", noteDeleted: "Note supprimée.",
      loading: "Chargement...", loadingCrm: "Chargement des données CRM...", loadingLead: "Chargement de la fiche lead...", saving: "Enregistrement...", saved: "Enregistré.", deleting: "Suppression...", loadError: "Impossible de charger les données CRM.", databaseError: "La base CRM n'est pas configurée ou est indisponible.", retryLoading: "Recharger", leadAdded: "Lead enregistré.", appointmentAdded: "Rendez-vous planifié.", noteAdded: "Note ajoutée.", statusUpdated: "Statut du lead mis à jour.", priorityUpdated: "Priorité du lead mise à jour.", appointmentCompleted: "Rendez-vous marqué comme terminé.", signedOut: "Déconnexion effectuée.", logoutFailed: "Impossible de contacter le point de déconnexion. Redirection vers la connexion.", unauthorized: "Votre session CRM a expiré. Veuillez vous reconnecter.",
      validationName: "Saisissez au moins 2 caractères.", validationPhone: "Saisissez un numéro mobile marocain valide.", validationEmail: "Saisissez une adresse email valide.", validationSector: "Choisissez un secteur d'activité.", validationLead: "Choisissez un lead.", validationAppointmentTitle: "Saisissez un titre de rendez-vous.", validationAppointmentDate: "Choisissez une date et une heure valides.",
      low: "Faible", medium: "Moyenne", high: "Haute",
    },
  };

  let locale = localStorage.getItem(LANG_KEY) === "fr" ? "fr" : "en";
  const initialHashView = location.hash.slice(1).split("/")[0];
  let currentView = initialHashView === "calendar" ? "appointments" : (VALID_VIEWS.has(initialHashView) ? initialHashView : "dashboard");
  let currentCalendarDate = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  let filters = { query: "", status: "all", sector: "all", source: "all" };
  let state = { loading: true, error: "", dashboard: null, leads: [], appointments: [], databaseStatus: "checking", leadDetails: new Map() };
  let leadRequestVersion = 0;
  const savedSectors = new Set();
  const savedSources = new Set();
  let toastTimer = null;
  let searchTimer = null;
  let lastFocused = null;
  let appointmentSector = "all";
  let leadPage = 1;
  let leadPageSize = 10;
  let moreFiltersOpen = false;
  const selectedLeads = new Set();
  let transferState = { parsed: null, mappedRows: [], preview: null, duplicateAction: "skip" };

  const content = document.getElementById("appContent");
  const toast = document.getElementById("toast");
  const drawer = document.getElementById("leadDrawer");
  const modal = document.getElementById("appModal");
  const globalSearch = document.getElementById("globalSearch");

  function t(key) { return strings[locale]?.[key] || strings.en[key] || key; }
  function tf(key, vars) { return Object.entries(vars).reduce((text, [name, value]) => text.replaceAll(`{${name}}`, String(value)), t(key)); }
  function esc(value) { return String(value ?? "").replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char]); }
  function pad(value) { return String(value).padStart(2, "0"); }
  function localDateTimeValue(date) { return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`; }
  function localeCode() { return locale === "fr" ? "fr-FR" : "en-GB"; }
  function formatDate(value) { return value ? new Intl.DateTimeFormat(localeCode(), { day: "2-digit", month: "short", year: "numeric" }).format(new Date(value)) : "-"; }
  function formatDateTime(value) { return value ? new Intl.DateTimeFormat(localeCode(), { dateStyle: "medium", timeStyle: "short" }).format(new Date(value)) : "-"; }
  function formatPhone(value) { const digits = String(value || "").replace(/\D/g, ""); return digits.startsWith("212") && digits.length >= 12 ? `+212 ${digits.slice(3, 4)} ${digits.slice(4, 6)} ${digits.slice(6, 8)} ${digits.slice(8, 10)} ${digits.slice(10, 12)}` : value || "-"; }
  function normalizePhone(value) { const digits = String(value || "").replace(/\D/g, ""); if (digits.startsWith("212")) return digits; if (digits.startsWith("0") && digits.length >= 10) return `212${digits.slice(1)}`; return digits; }
  function statusLabel(value) { const labels = { en: { new: "New", contacted: "Contacted", follow_up: "Follow up", appointment: "Appointment", no_show: "No-show", won: "Won", not_interested: "Not interested" }, fr: { new: "Nouveau", contacted: "Contacté", follow_up: "À relancer", appointment: "Rendez-vous", no_show: "No-show", won: "Client final", not_interested: "Non intéressé" } }; return labels[locale][value] || value; }
  function appointmentStatusLabel(value) { return value === "scheduled" ? t("scheduled") : value === "completed" ? t("completed") : value === "no_show" ? t("noShowAppointment") : t("cancelled"); }
  function priorityLabel(value) { return value === "low" ? t("low") : value === "high" ? t("high") : t("medium"); }
  function sectorLabel(value) { return CrmTaxonomy.sectorLabel(value, locale); }
  function sourceLabel(value) { return SOURCE_LABELS[value]?.[locale] || value || "-"; }
  function dayKey(date) { return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`; }
  function hasActiveFilters() { return Boolean(filters.query.trim() || filters.status !== "all" || filters.sector !== "all" || filters.source !== "all" || filters.city || filters.country || (filters.subcategory && filters.subcategory !== "all") || (filters.need && filters.need !== "all")); }
  function icon(name) { return `<svg aria-hidden="true"><use href="#icon-${name}"></use></svg>`; }

  for (const key of Object.keys(localStorage)) {
    if (key.startsWith("elboubakry-crm-") && key !== LANG_KEY) localStorage.removeItem(key);
  }

  async function api(path, options = {}) {
    const response = await fetch(`/api/crm/${path.replace(/^\/+/, "")}`, {
      method: options.method || "GET",
      credentials: "same-origin",
      headers: { Accept: "application/json", ...(options.body ? { "Content-Type": "application/json" } : {}) },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
    let data = null;
    try { data = await response.json(); } catch {}
    if (response.status === 401) {
      showToast(t("unauthorized"));
      location.assign("/crm/login/");
      throw new Error(t("unauthorized"));
    }
    if (!response.ok || data?.ok === false) throw new Error(data?.message || t("databaseError"));
    return data;
  }

  async function refreshHealth() {
    state.databaseStatus = "checking";
    render();
    try {
      await api("health");
      state.databaseStatus = "connected";
    } catch {
      state.databaseStatus = "unavailable";
    }
    render();
  }

  async function refreshDashboard() {
    const data = await api("dashboard");
    state.dashboard = data;
  }

  async function refreshLeads() {
    const requestVersion = ++leadRequestVersion;
    const requestedFilters = JSON.stringify(filters);
    const params = new URLSearchParams();
    if (filters.query.trim()) params.set("search", filters.query.trim());
    if (filters.status !== "all") params.set("status", filters.status);
    if (filters.sector !== "all") params.set("sector", filters.sector);
    if (filters.source !== "all") params.set("source", filters.source);
    if (filters.subcategory && filters.subcategory !== "all") params.set("subcategory", filters.subcategory);
    if (filters.need && filters.need !== "all") params.set("need", filters.need);
    if (filters.city) params.set("city", filters.city);
    if (filters.country) params.set("country", filters.country);
    const data = await api(`leads${params.toString() ? `?${params}` : ""}`);
    // A slow previous request must not replace the latest selection.
    if (requestVersion !== leadRequestVersion || requestedFilters !== JSON.stringify(filters)) return;
    state.leads = data.leads || [];
    leadPage = 1;
    selectedLeads.clear();
    // Keep the complete initial catalog while narrowing the visible result set.
    if (!hasActiveFilters()) { savedSectors.clear(); savedSources.clear(); }
    for (const lead of state.leads) {
      if (lead.businessSector) savedSectors.add(lead.businessSector);
      if (lead.source) savedSources.add(lead.source);
    }
  }

  async function refreshAppointments() {
    const data = await api("appointments");
    state.appointments = data.appointments || [];
  }

  async function loadApp() {
    state.loading = true;
    state.error = "";
    render();
    try {
      await Promise.all([refreshDashboard(), refreshLeads(), refreshAppointments()]);
      state.databaseStatus = "connected";
    } catch (error) {
      state.error = error.message || t("loadError");
      state.dashboard = { metrics: ZERO_METRICS, attention: [], upcoming: [], recent: [] };
      state.leads = [];
      state.appointments = [];
      state.databaseStatus = "unavailable";
    } finally {
      state.loading = false;
      render();
    }
  }

  async function reloadCurrentView() {
    try {
      if (currentView === "dashboard") await refreshDashboard();
      else if (currentView === "leads") await refreshLeads();
      else if (currentView === "appointments" || currentView === "calendar") await refreshAppointments();
      else if (currentView === "intelligence") await window.CrmIntelligence?.refresh();
      render();
    } catch (error) {
      showToast(error.message || t("loadError"));
    }
  }

  function getLead(id) {
    return state.leads.find((lead) => lead.id === id)
      || state.leadDetails.get(id)?.lead
      || state.dashboard?.recent?.find((lead) => lead.id === id)
      || state.dashboard?.attention?.find((lead) => lead.id === id)
      || state.dashboard?.upcoming?.find((item) => item.lead?.id === id)?.lead
      || null;
  }
  function getAppointment(id) {
    return state.appointments.find((item) => item.id === id)
      || [...state.leadDetails.values()].flatMap((details) => details.appointments || []).find((item) => item.id === id)
      || null;
  }
  function statusChip(status) { return `<span class="status-chip status-${esc(status)}">${esc(statusLabel(status))}</span>`; }
  function priorityChip(priority) { return `<span class="priority-chip priority-${esc(priority)}">${esc(priorityLabel(priority))}</span>`; }
  function metricCard(value, label, helper, tone, pct, iconName) { return `<article class="metric-card tone-${tone}"><div class="metric-top"><b>${Number(value) || 0}</b><span class="metric-icon">${icon(iconName)}</span></div><h2>${esc(label)}</h2><p>${esc(helper)}</p><span class="metric-progress" style="--pct:${Math.max(0, Math.min(100, pct || 0))}"></span></article>`; }
  function loadingState(message = t("loading")) { return `<div class="empty-state"><div class="empty-icon">...</div><h3>${esc(message)}</h3></div>`; }
  function errorState(message = t("loadError")) { return `<div class="empty-state"><div class="empty-icon">!</div><h3>${esc(message)}</h3><p>${esc(t("databaseError"))}</p><button class="button button-secondary" type="button" data-action="retry-load">${esc(t("retryLoading"))}</button></div>`; }
  function emptyState(icon, title, text) { return `<div class="empty-state"><div class="empty-icon">${esc(icon)}</div><h3>${esc(title)}</h3><p>${esc(text)}</p></div>`; }

  function renderDashboard() {
    if (state.loading) return loadingState(t("loadingCrm"));
    if (state.error) return errorState(state.error);
    const data = state.dashboard || { metrics: ZERO_METRICS, attention: [], upcoming: [], recent: [] };
    const m = { ...ZERO_METRICS, ...(data.metrics || {}) };
    const pct = (value) => m.total ? Math.round((value / m.total) * 100) : 0;
    const dateLabel = new Intl.DateTimeFormat(localeCode(), { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date());
    return `<div class="page-stack">
      <section class="dashboard-hero"><div><p class="hero-kicker">${esc(t("commandCenter"))}</p><h1>${esc(t("greeting"))} <span aria-hidden="true">&#128075;</span></h1><p>${esc(t("dashboardSubtitle"))}</p><small>${esc(dateLabel)}</small></div><div class="hero-actions"><span class="mode-pill"><span class="live-dot"></span>${esc(t("realData"))}</span><button class="button" data-action="add-lead" type="button">+ ${esc(t("newLead").replace(/^\+\s*/, ""))}</button></div></section>
      <section class="metric-grid" aria-label="Pipeline metrics">
        ${metricCard(m.total, t("totalLeads"), t("totalHelp"), "navy", 100, "leads")}
        ${metricCard(m.new, t("new"), t("newHelp"), "blue", pct(m.new), "plus")}
        ${metricCard(m.followUp, t("followUp"), t("followUpHelp"), "amber", pct(m.followUp), "arrow")}
        ${metricCard(m.today, t("today"), t("todayHelp"), "green", m.appointment ? Math.round((m.today / Math.max(1, m.appointment)) * 100) : 0, "calendar")}
      </section>
      <section class="dashboard-insights">
        <article class="panel"><div class="panel-header"><div><p class="eyebrow">${esc(locale === "fr" ? "PIPELINE COMMERCIAL" : "SALES PIPELINE")}</p><h2>${esc(locale === "fr" ? "Progression des opportunités" : "Opportunity progress")}</h2></div><span class="count-pill">${m.total}</span></div><div class="pipeline">
          ${[["new",m.new,"#2864ed"],["contacted",m.contacted,"#2e73df"],["followUp",m.followUp,"#d59616"],["appointment",m.appointment,"#7557db"],["won",m.won,"#0ba477"]].map(([key,value,color]) => `<div class="pipeline-row"><strong>${esc(t(key))}</strong><span class="pipeline-track"><span class="pipeline-fill" style="--pct:${pct(value)};--bar:${color}"></span></span><em>${Number(value)||0}</em></div>`).join("")}
        </div></article>
        <article class="panel source-card"><div class="source-donut" style="--share:${m.total ? Math.round(((data.recent || []).filter((lead) => lead.source === "diagnostic_site").length / Math.max(1,(data.recent || []).length)) * 100) : 0}"></div><div class="source-meta"><p class="eyebrow">${esc(locale === "fr" ? "ACQUISITION" : "ACQUISITION")}</p><h3>${esc(locale === "fr" ? "Leads du site" : "Website leads")}</h3><strong>${(data.recent || []).filter((lead) => lead.source === "diagnostic_site").length}</strong><p>${esc(locale === "fr" ? "Demandes récentes issues du diagnostic en ligne." : "Recent requests captured by the online diagnostic.")}</p></div></article>
      </section>
      <section class="dashboard-columns"><article class="panel"><div class="panel-header"><div><p class="eyebrow">${esc(t("priorities"))}</p><h2>${esc(t("handleNow"))}</h2></div><span class="count-pill">${data.attention?.length || 0}</span></div><div class="priority-list">${data.attention?.length ? data.attention.map((lead) => `<button class="priority-row" type="button" data-lead-id="${esc(lead.id)}"><span class="priority-indicator ${lead.priority === "high" ? "high" : "normal"}"></span><span><strong>${esc(lead.fullName)}</strong><small>${esc(lead.status === "new" ? t("newToQualify") : lead.status === "follow_up" ? t("followUpAction") : t("highPriority"))}</small></span><em>${esc(lead.company || sectorLabel(lead.sectorId || lead.businessSector))}</em></button>`).join("") : emptyState("L", t("noPriorityLeads"), t("noPriorityLeadsText"))}</div></article>
        <article class="panel"><div class="panel-header"><div><p class="eyebrow">${esc(t("agenda"))}</p><h2>${esc(t("upcomingAppointments"))}</h2></div><button class="text-button" data-action="add-appointment" type="button">${esc(t("schedule"))}</button></div><div class="appointment-mini-list">${data.upcoming?.length ? data.upcoming.map((item) => { const date = new Date(item.startsAt); return `<button class="appointment-mini-row" type="button" data-lead-id="${esc(item.leadId)}"><span class="appointment-date"><b>${pad(date.getDate())}</b><small>${esc(new Intl.DateTimeFormat(localeCode(), { month: "short" }).format(date))}</small></span><span><strong>${esc(item.title || t("appointmentTitle"))}</strong><small>${esc((item.lead?.fullName || t("lead")) + (item.lead ? " · " + sectorLabel(item.lead.sectorId || item.lead.businessSector) : ""))} - ${esc(formatDateTime(item.startsAt))}</small></span></button>`; }).join("") : emptyState("A", t("noAppointments"), t("noAppointmentsText"))}</div></article></section>
      <section class="panel"><div class="panel-header"><div><p class="eyebrow">${esc(t("recent"))}</p><h2>${esc(t("latestLeads"))}</h2></div><button class="text-button" type="button" data-view-link="leads">${esc(t("viewAll"))}</button></div>${renderLeadTable(data.recent || [], false)}</section>
    </div>`;
  }

  function initials(name) {
    return String(name || "").trim().split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "?";
  }

  function avatarTone(name) {
    let hash = 0;
    for (const char of String(name || "")) hash = (hash * 31 + char.charCodeAt(0)) % 6;
    return hash + 1;
  }

  function leadAvatar(lead) {
    return `<span class="lead-avatar tone-${avatarTone(lead.fullName)}" aria-hidden="true">${esc(initials(lead.fullName))}</span>`;
  }

  function leadKpis() {
    const metrics = { ...ZERO_METRICS, ...(state.dashboard?.metrics || {}) };
    const share = (value) => (metrics.total ? Math.round((value / metrics.total) * 100) : 0);
    const cards = [
      { tone: "navy", iconName: "leads", label: t("totalLeads"), value: metrics.total, helper: t("totalHelp"), pct: metrics.total ? 100 : 0 },
      { tone: "blue", iconName: "plus", label: t("new"), value: metrics.new, helper: t("newHelp"), pct: share(metrics.new) },
      { tone: "amber", iconName: "clock", label: t("followUp"), value: metrics.followUp, helper: t("followUpHelp"), pct: share(metrics.followUp) },
      { tone: "violet", iconName: "calendar", label: t("appointment"), value: metrics.appointment, helper: t("appointmentHelp"), pct: share(metrics.appointment) },
    ];
    return `<section class="leads-kpis" aria-label="${esc(t("kpiLabel"))}">${cards.map((card) => `<article class="kpi-card tone-${card.tone}"><span class="kpi-icon" aria-hidden="true">${icon(card.iconName)}</span><div class="kpi-body"><p>${esc(card.label)}</p><b>${Number(card.value) || 0}</b><small>${esc(card.helper)}</small></div><span class="kpi-share" aria-hidden="true"><i style="width:${Math.max(0, Math.min(100, card.pct))}%"></i></span></article>`).join("")}</section>`;
  }

  function rowMenu(lead) {
    return `<div class="row-actions"><button class="row-icon row-menu-toggle" type="button" data-action="row-menu" aria-haspopup="true" aria-expanded="false" aria-label="${esc(t("leadActions"))}">${icon("more")}</button><div class="row-menu" role="menu" hidden><button role="menuitem" type="button" data-action="view-lead" data-lead-id="${esc(lead.id)}">${icon("arrow")}<span>${esc(t("viewLead"))}</span></button><button role="menuitem" type="button" data-action="edit-lead" data-lead-id="${esc(lead.id)}">${icon("edit")}<span>${esc(t("edit"))}</span></button><button role="menuitem" type="button" class="danger" data-action="delete-lead" data-lead-id="${esc(lead.id)}">${icon("trash")}<span>${esc(t("remove"))}</span></button></div></div>`;
  }

  function pageLeadIds() {
    const start = (Math.max(1, leadPage) - 1) * leadPageSize;
    return state.leads.slice(start, start + leadPageSize).map((lead) => lead.id);
  }

  function pageNumbers(page, pages) {
    const values = new Set([1, pages, page - 1, page, page + 1]);
    if (page <= 3) [2, 3, 4].forEach((value) => values.add(value));
    if (page >= pages - 2) [pages - 1, pages - 2, pages - 3].forEach((value) => values.add(value));
    const ordered = [...values].filter((value) => value >= 1 && value <= pages).sort((a, b) => a - b);
    return ordered.reduce((items, value, index) => {
      if (index > 0 && value - ordered[index - 1] > 1) items.push(null);
      items.push(value);
      return items;
    }, []);
  }

  function renderSelectionBar() {
    return `<div class="bulk-bar" data-bulk-bar hidden><span class="bulk-count"><strong data-bulk-count>0</strong> <span>${esc(t("selectedCount"))}</span></span><div class="bulk-actions"><button class="button button-secondary button-sm" type="button" data-action="export-selection">${icon("download")} ${esc(t("exportSelection"))}</button><button class="button button-ghost button-sm" type="button" data-action="clear-selection">${esc(t("clearSelection"))}</button></div></div>`;
  }

  function renderLeadPagination(total) {
    const pages = Math.max(1, Math.ceil(total / leadPageSize));
    const page = Math.min(Math.max(1, leadPage), pages);
    const from = total ? (page - 1) * leadPageSize + 1 : 0;
    const to = Math.min(total, page * leadPageSize);
    const sizes = LEAD_PAGE_SIZES.map((size) => `<option value="${size}" ${size === leadPageSize ? "selected" : ""}>${size}</option>`).join("");
    const steps = pageNumbers(page, pages).map((value) => value === null
      ? `<span class="page-gap" aria-hidden="true">…</span>`
      : `<button class="page-btn ${value === page ? "active" : ""}" type="button" data-action="go-page" data-page="${value}" aria-current="${value === page ? "page" : "false"}" aria-label="${esc(tf("pageNumber", { page: value }))}">${value}</button>`).join("");
    return `<div class="leads-footer"><p class="leads-range">${esc(tf("showingLeads", { from, to, total }))}</p><div class="leads-pager"><label class="page-size"><select id="leadPageSize" aria-label="${esc(t("perPage"))}">${sizes}</select><span>${esc(t("perPage"))}</span></label><div class="pagination" role="navigation" aria-label="${esc(tf("pageNumber", { page }))}"><button class="page-btn page-prev" type="button" data-action="go-page" data-page="${page - 1}" aria-label="${esc(t("previousPage"))}" ${page <= 1 ? "disabled" : ""}>${icon("arrow")}</button>${steps}<button class="page-btn page-next" type="button" data-action="go-page" data-page="${page + 1}" aria-label="${esc(t("nextPage"))}" ${page >= pages ? "disabled" : ""}>${icon("arrow")}</button></div></div></div>`;
  }

  function syncSelectionUi() {
    const bar = document.querySelector("[data-bulk-bar]");
    const pageIds = pageLeadIds();
    if (bar) {
      bar.hidden = selectedLeads.size === 0;
      const count = bar.querySelector("[data-bulk-count]");
      if (count) count.textContent = String(selectedLeads.size);
    }
    const all = pageIds.length > 0 && pageIds.every((id) => selectedLeads.has(id));
    const some = pageIds.some((id) => selectedLeads.has(id));
    const bulkToggle = document.querySelector("[data-select-all]");
    if (bulkToggle) {
      bulkToggle.checked = all;
      bulkToggle.indeterminate = !all && some;
    }
    document.querySelectorAll("[data-select-lead]").forEach((input) => {
      const on = selectedLeads.has(input.dataset.selectLead);
      input.checked = on;
      input.closest("tr")?.classList.toggle("is-selected", on);
    });
  }

  function closeRowMenus() {
    document.querySelectorAll(".row-menu.on").forEach((menu) => {
      menu.classList.remove("on");
      menu.hidden = true;
      menu.removeAttribute("style");
    });
    document.querySelectorAll('.row-menu-toggle[aria-expanded="true"]').forEach((button) => button.setAttribute("aria-expanded", "false"));
  }

  function positionRowMenu(menu, button) {
    const rect = button.getBoundingClientRect();
    const width = menu.offsetWidth;
    const height = menu.offsetHeight;
    const left = Math.max(8, Math.min(rect.right - width, window.innerWidth - width - 8));
    const top = rect.bottom + height + 10 > window.innerHeight ? Math.max(8, rect.top - height - 6) : rect.bottom + 6;
    menu.style.left = `${left}px`;
    menu.style.top = `${top}px`;
  }

  function renderLeadTable(leads, includeCreated = true, options = {}) {
    if (!leads.length) {
      const filtered = hasActiveFilters();
      return emptyState("L", filtered ? t("noLeadsFound") : t("noLeads"), filtered ? t("noLeadsFoundText") : t("noLeadsText"));
    }
    const interactive = Boolean(options.interactive);
    const allSelected = interactive && leads.every((lead) => selectedLeads.has(lead.id));
    const head = `<tr>${interactive ? `<th class="col-check"><label class="row-check"><input type="checkbox" data-select-all aria-label="${esc(t("selectAll"))}" ${allSelected ? "checked" : ""}></label></th>` : ""}<th>${esc(t("lead"))} / ${esc(t("company"))}</th><th>${esc(t("contact"))}</th><th>${esc(t("sector"))}</th><th>${esc(t("source"))}</th><th>${esc(t("status"))}</th><th>${esc(t("priority"))}</th>${includeCreated ? `<th class="col-created">${esc(t("created"))}</th>` : ""}${interactive ? `<th class="col-actions"><span class="row-menu-label">${esc(t("leadActions"))}</span></th>` : ""}</tr>`;
    const rows = leads.map((lead) => {
      const selected = interactive && selectedLeads.has(lead.id);
      const sector = lead.sectorId || lead.businessSector;
      const subcategory = CrmTaxonomy.subcategoryLabel(sector, lead.businessSubcategory, locale);
      return `<tr data-lead-id="${esc(lead.id)}" class="${selected ? "is-selected" : ""}">${interactive ? `<td class="col-check"><label class="row-check"><input type="checkbox" data-select-lead="${esc(lead.id)}" aria-label="${esc(lead.fullName)}" ${selected ? "checked" : ""}></label></td>` : ""}<td class="lead-name"><div class="lead-identity">${leadAvatar(lead)}<div><strong>${esc(lead.fullName)}</strong><small>${esc(lead.company || lead.city || "-")}</small></div></div></td><td class="lead-contact"><span class="contact-line">${icon("phone")}<span>${esc(formatPhone(lead.phone))}</span></span><span class="contact-line">${icon("mail")}<span>${esc(lead.email || "-")}</span></span></td><td class="lead-sector"><strong>${esc(sectorLabel(sector))}</strong><small>${esc(subcategory)}</small></td><td class="lead-source"><span>${esc(sourceLabel(lead.source))}</span></td><td class="cell-chip">${statusChip(lead.status)}</td><td class="cell-chip">${priorityChip(lead.priority)}</td>${includeCreated ? `<td class="muted nowrap col-created">${esc(formatDate(lead.createdAt))}</td>` : ""}${interactive ? `<td class="col-actions">${rowMenu(lead)}</td>` : ""}</tr>`;
    }).join("");
    const cards = leads.map((lead) => `<button class="lead-card" type="button" data-lead-id="${esc(lead.id)}"><div class="lead-card-head"><div class="lead-identity">${leadAvatar(lead)}<div><h3>${esc(lead.fullName)}</h3><p>${esc(lead.company || sectorLabel(lead.sectorId || lead.businessSector))}</p></div></div>${statusChip(lead.status)}</div><div class="lead-card-meta"><div><small>${esc(t("phone"))}</small><strong>${esc(formatPhone(lead.phone))}</strong></div><div><small>${esc(t("priority"))}</small><strong>${esc(priorityLabel(lead.priority))}</strong></div><div><small>${esc(t("sector"))}</small><strong>${esc(sectorLabel(lead.sectorId || lead.businessSector))}</strong></div><div><small>${esc(t("source"))}</small><strong>${esc(sourceLabel(lead.source))}</strong></div></div></button>`).join("");
    return `<div class="table-wrap desktop-table"><table class="data-table leads-table"><thead>${head}</thead><tbody>${rows}</tbody></table></div><div class="lead-cards">${cards}</div>`;
  }

  function renderLeads() {
    if (state.loading) return loadingState(t("loadingCrm"));
    if (state.error) return errorState(state.error);
    const pages = Math.max(1, Math.ceil(state.leads.length / leadPageSize));
    const page = Math.min(Math.max(1, leadPage), pages);
    const visible = state.leads.slice((page - 1) * leadPageSize, (page - 1) * leadPageSize + leadPageSize);
    const sectorOptions = [...SECTORS, ...[...savedSectors].filter((value) => !CrmTaxonomy.sectorId(value))].map((value) => `<option value="${esc(value)}" ${filters.sector === value ? "selected" : ""}>${esc(sectorLabel(value))}</option>`).join("");
    const sourceOptions = [...new Set([...savedSources, ...(filters.source !== "all" ? [filters.source] : [])])].sort((a, b) => sourceLabel(a).localeCompare(sourceLabel(b), locale)).map((value) => `<option value="${esc(value)}" ${filters.source === value ? "selected" : ""}>${esc(sourceLabel(value))}</option>`).join("");
    const sectorSubcategories = filters.sector && filters.sector !== "all" ? CrmTaxonomy.subcategories(filters.sector) : [];
    const subcategoryOptions = sectorSubcategories.length
      ? sectorSubcategories.map((item) => `<option value="${esc(item.id)}" ${filters.subcategory === item.id ? "selected" : ""}>${esc(item[locale] || item.en)}</option>`).join("")
      : CrmTaxonomy.SECTORS.map((sector) => `<optgroup label="${esc(sector[locale] || sector.en)}">${sector.subcategories.map((item) => `<option value="${esc(item.id)}" ${filters.subcategory === item.id ? "selected" : ""}>${esc(item[locale] || item.en)}</option>`).join("")}</optgroup>`).join("");
    const needOptions = CrmTaxonomy.NEEDS.map((need) => `<option value="${esc(need.id)}" ${filters.need === need.id ? "selected" : ""}>${esc(need[locale] || need.en)}</option>`).join("");
    const statusOptions = STATUS_ORDER.map((value) => `<option value="${esc(value)}" ${filters.status === value ? "selected" : ""}>${esc(statusLabel(value))}</option>`).join("");
    return `<div class="page-stack leads-page">
      <section class="page-header leads-head"><div><p class="eyebrow">${esc(t("leadsEyebrow"))}</p><h1>${esc(t("leadsTitle"))}</h1><p>${esc(t("leadsDescription"))}</p></div><div class="header-actions transfer-actions"><button class="button button-secondary" data-action="import-leads" type="button">${icon("upload")} ${esc(locale === "fr" ? "Importer" : "Import")}</button><button class="button button-secondary" data-action="export-leads" type="button">${icon("download")} ${esc(locale === "fr" ? "Exporter" : "Export")}</button><button class="button" data-action="add-lead" type="button">${icon("plus")} ${esc(t("newLead").replace(/^\+\s*/, ""))}</button></div></section>
      ${leadKpis()}
      <section class="panel leads-panel">
        <div class="data-toolbar leads-toolbar">
          <label class="toolbar-search"><span>${icon("search")}</span><input id="leadSearch" value="${esc(filters.query)}" placeholder="${esc(t("search"))}" autocomplete="off" aria-label="${esc(t("search"))}"></label>
          <div class="filter-controls leads-filters">
            <label class="filter-field"><span>${esc(t("sector"))}</span><select id="sectorFilter"><option value="all">${esc(t("allSectors"))}</option>${sectorOptions}</select></label>
            <label class="filter-field"><span>${esc(t("status"))}</span><select id="statusFilter"><option value="all">${esc(t("allStatuses"))}</option>${statusOptions}</select></label>
            <label class="filter-field"><span>${esc(t("subcategory"))}</span><select id="subcategoryFilter"><option value="all">${esc(t("allSubcategories"))}</option>${subcategoryOptions}</select></label>
            <label class="filter-field"><span>${esc(t("marketingNeed"))}</span><select id="needFilter"><option value="all">${esc(t("allNeeds"))}</option>${needOptions}</select></label>
            <label class="filter-field"><span>${esc(t("source"))}</span><select id="sourceFilter"><option value="all">${esc(t("allSources"))}</option>${sourceOptions}</select></label>
          </div>
          <div class="toolbar-actions"><button class="text-button filter-reset" data-action="clear-filters" type="button">${esc(t("resetFilters"))}</button><button class="button button-secondary button-sm filter-toggle" data-action="toggle-more-filters" type="button" aria-expanded="${moreFiltersOpen}">${icon("filter")} ${esc(moreFiltersOpen ? t("fewerFilters") : t("moreFilters"))}</button></div>
        </div>
        <div class="lead-extra-filters" ${moreFiltersOpen ? "" : "hidden"}></div>
        ${renderSelectionBar()}
        ${renderLeadTable(visible, true, { interactive: true })}
        ${state.leads.length ? renderLeadPagination(state.leads.length) : ""}
      </section>
    </div>`;
  }

  function renderAppointments() {
    if (state.loading) return loadingState(t("loadingCrm"));
    if (state.error) return errorState(state.error);
    const items = state.appointments.filter(item => appointmentSector === "all" || (item.lead?.sectorId || CrmTaxonomy.sectorId(item.lead?.businessSector)) === appointmentSector).sort((a, b) => new Date(a.startsAt) - new Date(b.startsAt));
    const year = currentCalendarDate.getFullYear(), month = currentCalendarDate.getMonth();
    const first = new Date(year, month, 1), gridStart = new Date(year, month, 1 - ((first.getDay() + 6) % 7));
    const weekdays = Array.from({ length: 7 }, (_, index) => new Intl.DateTimeFormat(localeCode(), { weekday: "short" }).format(new Date(2026, 0, 5 + index)));
    const days = Array.from({ length: 42 }, (_, index) => { const date = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + index); const key = dayKey(date); const events = items.filter((item) => dayKey(new Date(item.startsAt)) === key); return `<div class="calendar-day ${date.getMonth() !== month ? "outside" : ""} ${key === dayKey(new Date()) ? "today" : ""}"><span class="calendar-number">${date.getDate()}</span><div class="calendar-events">${events.map((item) => `<button class="calendar-event ${item.status === "completed" ? "completed" : ""}" type="button" ${item.leadId ? `data-lead-id="${esc(item.leadId)}"` : ""}>${pad(new Date(item.startsAt).getHours())}:${pad(new Date(item.startsAt).getMinutes())} ${esc(item.title || t("appointmentTitle"))}</button>`).join("")}</div></div>`; });
    const monthLabel = new Intl.DateTimeFormat(localeCode(), { month: "long", year: "numeric" }).format(first);
    const scheduled = items.filter((item) => item.status === "scheduled").length, completed = items.filter((item) => item.status === "completed").length;
    return `<div class="page-stack"><section class="page-header"><div><p class="eyebrow">${esc(t("appointmentsEyebrow"))}</p><h1>${esc(t("appointmentsTitle"))}</h1><p>${esc(t("appointmentsDescription"))}</p></div><div class="header-actions"><button class="button" data-action="add-appointment" type="button">${icon("plus")} ${esc(t("scheduleAppointment").replace(/^\+\s*/, ""))}</button></div></section><section class="appointments-layout"><article class="panel"><div class="calendar-toolbar"><h2>${esc(monthLabel)}</h2><div class="calendar-actions"><button class="button button-secondary button-sm" data-action="calendar-prev" type="button" aria-label="${esc(t("previous"))}">&larr;</button><button class="button button-secondary button-sm" data-action="calendar-today" type="button">${esc(t("goToday"))}</button><button class="button button-secondary button-sm" data-action="calendar-next" type="button" aria-label="${esc(t("next"))}">&rarr;</button></div></div><div class="calendar-grid">${weekdays.map((day) => `<div class="calendar-weekday">${esc(day)}</div>`).join("")}${days.join("")}</div></article><aside class="panel appointment-summary"><h3>${esc(locale === "fr" ? "Vue d’ensemble" : "Overview")}</h3><div class="summary-stat"><span>${esc(t("scheduled"))}</span><strong>${scheduled}</strong></div><div class="summary-stat"><span>${esc(t("completed"))}</span><strong>${completed}</strong></div><div class="summary-stat"><span>${esc(t("today"))}</span><strong>${items.filter((item) => dayKey(new Date(item.startsAt)) === dayKey(new Date())).length}</strong></div></aside></section><section class="panel"><div class="panel-header"><div><p class="eyebrow">${esc(t("agenda"))}</p><h2>${items.length} ${esc(t("appointments"))}</h2></div><span class="count-pill">${items.length}</span></div>${items.length ? `<div class="appointment-list">${items.map((item) => { const date = new Date(item.startsAt); return `<div class="appointment-row"><div class="appointment-time"><strong>${pad(date.getHours())}:${pad(date.getMinutes())}</strong><small>${esc(formatDate(item.startsAt))}</small></div><div><h3>${esc(item.title || t("appointmentTitle"))}</h3><p>${esc(item.notes || "-")}</p></div><div class="appointment-lead">${item.leadId ? `<button class="text-button" type="button" data-lead-id="${esc(item.leadId)}">${esc((item.lead?.fullName || t("lead")) + (item.lead ? " · " + sectorLabel(item.lead.sectorId || item.lead.businessSector) : ""))}</button>` : `<span class="muted">-</span>`}</div><div class="appointment-status"><span class="status-chip ${item.status === "completed" ? "status-won" : item.status === "cancelled" ? "status-not_interested" : item.status === "no_show" ? "status-no_show" : "status-appointment"}">${esc(appointmentStatusLabel(item.status))}</span></div><div class="appointment-actions">${item.status === "scheduled" ? `<button class="mini-action" data-action="complete-appointment" data-appointment-id="${esc(item.id)}" type="button">${esc(t("markComplete"))}</button>` : ""}<button class="row-icon" data-action="edit-appointment" data-appointment-id="${esc(item.id)}" type="button" aria-label="${esc(t("edit"))}">${icon("edit")}</button><button class="row-icon danger" data-action="delete-appointment" data-appointment-id="${esc(item.id)}" type="button" aria-label="${esc(t("remove"))}">${icon("trash")}</button></div></div>`; }).join("")}</div>` : emptyState("A", t("noAppointments"), t("noAppointmentsText"))}</section></div>`;
  }

  function renderCalendar() {
    if (state.loading) return loadingState(t("loadingCrm"));
    if (state.error) return errorState(state.error);
    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();
    const first = new Date(year, month, 1);
    const weekStartsMonday = (first.getDay() + 6) % 7;
    const gridStart = new Date(year, month, 1 - weekStartsMonday);
    const weekdays = [];
    for (let index = 0; index < 7; index += 1) weekdays.push(new Intl.DateTimeFormat(localeCode(), { weekday: "short" }).format(new Date(2026, 0, 5 + index)));
    const days = [];
    for (let index = 0; index < 42; index += 1) {
      const date = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + index);
      const key = dayKey(date);
      const events = state.appointments.filter((item) => dayKey(new Date(item.startsAt)) === key).sort((a, b) => new Date(a.startsAt) - new Date(b.startsAt));
      days.push(`<div class="calendar-day ${date.getMonth() !== month ? "outside" : ""} ${key === dayKey(new Date()) ? "today" : ""}"><span class="calendar-number">${date.getDate()}</span><div class="calendar-events">${events.map((item) => `<button class="calendar-event ${item.status === "completed" ? "completed" : ""}" type="button" ${item.leadId ? `data-lead-id="${esc(item.leadId)}"` : ""} title="${esc(item.title || t("appointmentTitle"))}">${pad(new Date(item.startsAt).getHours())}:${pad(new Date(item.startsAt).getMinutes())} ${esc(item.title || t("appointmentTitle"))}</button>`).join("")}</div></div>`);
    }
    const monthLabel = new Intl.DateTimeFormat(localeCode(), { month: "long", year: "numeric" }).format(first);
    return `<div class="page-stack"><section class="page-header"><div><p class="eyebrow">${esc(t("calendarEyebrow"))}</p><h1>${esc(t("calendarTitle"))}</h1><p>${esc(t("calendarDescription"))}</p></div><div class="header-actions"><button class="button" data-action="add-appointment" type="button">+ ${esc(t("scheduleAppointment").replace(/^\+\s*/, ""))}</button></div></section><section class="calendar-shell"><div class="panel"><div class="calendar-toolbar"><h2>${esc(monthLabel)}</h2><div class="calendar-actions"><button class="button button-secondary button-sm" data-action="calendar-prev" type="button">&larr; ${esc(t("previous"))}</button><button class="button button-secondary button-sm" data-action="calendar-today" type="button">${esc(t("goToday"))}</button><button class="button button-secondary button-sm" data-action="calendar-next" type="button">${esc(t("next"))} &rarr;</button></div></div><div class="calendar-grid">${weekdays.map((day) => `<div class="calendar-weekday">${esc(day)}</div>`).join("")}${days.join("")}</div></div></section></div>`;
  }

  function renderSettings() {
    const statusText = state.databaseStatus === "connected" ? t("supabaseConnected") : state.databaseStatus === "checking" ? t("checkingDatabase") : t("databaseUnavailable");
    const statusClass = state.databaseStatus === "connected" ? "" : state.databaseStatus === "checking" ? "pending" : "error";
    return `<div class="page-stack"><section class="page-header"><div><p class="eyebrow">${esc(t("settingsEyebrow"))}</p><h1>${esc(t("settingsTitle"))}</h1><p>${esc(t("settingsDescription"))}</p></div></section><section class="settings-grid"><article class="panel setting-card"><h2>${esc(t("interface"))}</h2><p>${esc(t("languageHelp"))}</p><div class="setting-row"><div><strong>${esc(t("officialLanguage"))}</strong><small>${esc(t("languageHelp"))}</small></div><span class="status-pill">${esc(t("english"))}</span></div><div class="setting-row"><div><strong>${esc(t("language"))}</strong><small>EN / FR</small></div><div class="language-switch"><button type="button" data-lang="en" class="${locale === "en" ? "active" : ""}">EN</button><button type="button" data-lang="fr" class="${locale === "fr" ? "active" : ""}">FR</button></div></div></article><article class="panel setting-card"><h2>${esc(t("dataAndIntegration"))}</h2><p>${esc(t("settingsDescription"))}</p><div class="setting-row"><div><strong>${esc(t("dataMode"))}</strong><small>${esc(t("realDatabase"))}</small></div><span class="status-pill">${esc(t("realData"))}</span></div><div class="setting-row"><div><strong>${esc(t("databaseStatus"))}</strong><small>${esc(state.databaseStatus === "connected" ? t("supabaseConnected") : t("databaseUnavailable"))}</small></div><span class="status-pill ${statusClass}">${esc(statusText)}</span></div><div class="setting-row"><div><strong>${esc(t("websiteFlow"))}</strong><small>elboubakry.com/reserver-diagnostic/ &rarr; CRM</small></div><span class="status-pill">${esc(t("leadFlowConnected"))}</span></div><button class="button button-secondary button-sm" type="button" data-action="retry-health">${esc(t("retry"))}</button></article><article class="panel setting-card"><h2>${esc(t("security"))}</h2><p>${esc(t("cloudflareAuth"))}</p><div class="setting-row"><div><strong>${esc(t("cloudflareAuth"))}</strong><small>Cloudflare Pages Functions</small></div><span class="status-pill">${esc(t("serverProtected"))}</span></div><div class="setting-row"><div><strong>${esc(t("session"))}</strong><small>${esc(t("sessionHelp"))}</small></div><span class="status-pill">HttpOnly</span></div></article></section></div>`;
  }

  function render() {
    document.documentElement.lang = locale;
    localStorage.setItem(LANG_KEY, locale);
    currentView = VALID_VIEWS.has(currentView) ? currentView : "dashboard";
    const intelligenceDetail = currentView === "intelligence" && /^#intelligence\/lead\/[0-9a-f-]{36}$/i.test(location.hash);
    if (location.hash.slice(1) !== currentView && !intelligenceDetail) history.replaceState(null, "", `#${currentView}`);
    document.querySelectorAll("[data-view]").forEach((button) => button.classList.toggle("active", button.dataset.view === currentView));
    document.querySelectorAll("[data-lang]").forEach((button) => { const active = button.dataset.lang === locale; button.classList.toggle("active", active); button.setAttribute("aria-pressed", String(active)); });
    document.querySelectorAll("[data-i18n]").forEach((element) => { element.textContent = t(element.dataset.i18n); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => { element.placeholder = t(element.dataset.i18nPlaceholder); });
    if (currentView !== "leads") globalSearch.value = "";
    else globalSearch.value = filters.query;
    content.innerHTML = currentView === "dashboard" ? renderDashboard() : currentView === "leads" ? renderLeads() : currentView === "intelligence" ? window.CrmIntelligence.render({ locale }) : currentView === "appointments" ? renderAppointments() : renderSettings();
    if (currentView === "intelligence") window.CrmIntelligence.mount({ locale });
    if (currentView === "dashboard" && state.dashboard) content.querySelector(".page-stack")?.insertAdjacentHTML("beforeend", window.CrmClassification.analytics(state.dashboard.sectors, locale));
    if (currentView === "leads") syncSelectionUi();
    if (currentView === "leads" && window.CrmDiscovery) content.querySelector(".lead-extra-filters")?.insertAdjacentHTML("afterbegin", window.CrmDiscovery.filters(filters, locale).replaceAll('id="intel', 'id="leadLocation').replaceAll('data-intel-action=', 'data-action='));
    if (currentView === "appointments") content.querySelector(".page-header .header-actions")?.insertAdjacentHTML("afterbegin", `<label>${esc(t("sector"))}<select id="appointmentSector"><option value="all">${esc(t("allSectors"))}</option>${SECTORS.map(id=>`<option value="${id}"${appointmentSector===id?' selected':''}>${esc(sectorLabel(id))}</option>`).join('')}</select></label>`);
    if (currentView === "settings") content.insertAdjacentHTML("beforeend", `<section class="panel"><h2>${locale === "fr" ? "Classification" : "Classification"}</h2><p>${locale === "fr" ? "14 secteurs officiels. Taxonomie versionnée ; les changements passent par une migration contrôlée." : "14 official sectors. Version-controlled taxonomy; changes require a reviewed migration."}</p></section>`);
    document.title = `${t(currentView)} | Elboubakry Leads CRM`;
  }

  async function navigate(view) {
    if (!VALID_VIEWS.has(view)) return;
    currentView = view;
    location.hash = view;
    render();
    if (view === "settings") refreshHealth();
    content.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  function renderLeadDrawer(lead, notes = [], appointments = []) {
    const whatsappPhone = normalizePhone(lead.phone);
    drawer.innerHTML = `<div class="drawer-header"><div><p class="eyebrow">${esc(t("leadProfile"))}</p><h2 id="drawerTitle">${esc(lead.fullName)}</h2><p>${esc(lead.company || sectorLabel(lead.sectorId || lead.businessSector))}</p></div><div class="drawer-header-actions"><button class="icon-action" type="button" data-action="edit-lead" data-lead-id="${esc(lead.id)}" aria-label="${esc(t("edit"))}">${icon("edit")}</button><button class="icon-action danger" type="button" data-action="delete-lead" data-lead-id="${esc(lead.id)}" aria-label="${esc(t("remove"))}">${icon("trash")}</button><button class="close-button" type="button" data-action="close-drawer" aria-label="${esc(t("close"))}">X</button></div></div><div class="drawer-body"><section class="drawer-section"><h3>${esc(t("actions"))}</h3><div class="action-grid">${whatsappPhone ? `<a class="contact-action" href="https://wa.me/${esc(whatsappPhone)}" target="_blank" rel="noopener noreferrer">${esc(t("whatsapp"))}</a><a class="contact-action" href="tel:+${esc(whatsappPhone)}">${esc(t("call"))}</a>` : `<span class="contact-action muted">${esc(t("whatsapp"))}</span><span class="contact-action muted">${esc(t("call"))}</span>`}${lead.email ? `<a class="contact-action" href="mailto:${esc(lead.email)}">${esc(t("emailAction"))}</a>` : `<span class="contact-action muted">${esc(t("emailAction"))}</span>`}</div></section><section class="drawer-section"><h3>${esc(t("leadInfo"))}</h3><div class="detail-grid"><div class="detail-box"><small>${esc(t("phone"))}</small><strong>${esc(formatPhone(lead.phone))}</strong></div><div class="detail-box"><small>${esc(t("email"))}</small><strong>${esc(lead.email || "-")}</strong></div><div class="detail-box"><small>${esc(t("company"))}</small><strong>${esc(lead.company || "-")}</strong></div><div class="detail-box"><small>${esc(t("city"))}</small><strong>${esc(lead.city || "-")}</strong></div><div class="detail-box"><small>${esc(t("sector"))}</small><strong>${esc(sectorLabel(lead.sectorId || lead.businessSector))}</strong></div><div class="detail-box"><small>${esc(t("source"))}</small><strong>${esc(sourceLabel(lead.source))}</strong></div></div>${lead.message ? `<div class="detail-box" style="margin-top:10px"><small>${esc(t("message"))}</small><strong>${esc(lead.message)}</strong></div>` : ""}</section><section class="drawer-section"><h3>${esc(t("leadState"))}</h3><div class="drawer-selects"><label>${esc(t("status"))}<select class="field-control" data-lead-status="${esc(lead.id)}">${STATUS_ORDER.map((value) => `<option value="${value}" ${lead.status === value ? "selected" : ""}>${esc(statusLabel(value))}</option>`).join("")}</select></label><label>${esc(t("priority"))}<select class="field-control" data-lead-priority="${esc(lead.id)}">${PRIORITIES.map((value) => `<option value="${value}" ${lead.priority === value ? "selected" : ""}>${esc(priorityLabel(value))}</option>`).join("")}</select></label></div></section><section class="drawer-section"><h3>${esc(t("leadNotes"))}</h3><div class="note-list">${notes.length ? notes.map((note) => `<div class="note-item"><div><p>${esc(note.body)}</p><small>${esc(formatDateTime(note.createdAt))}</small></div><button class="row-icon danger" type="button" data-action="delete-note" data-note-id="${esc(note.id)}" data-parent-id="${esc(lead.id)}" aria-label="${esc(t("remove"))}">${icon("trash")}</button></div>`).join("") : `<p class="muted">${esc(t("noNotes"))}</p>`}</div><form class="note-form" data-note-form="${esc(lead.id)}"><label>${esc(t("addNote"))}<textarea name="note" maxlength="1000" placeholder="${esc(t("notePlaceholder"))}"></textarea></label><button class="button button-sm" type="submit">${esc(t("addNote"))}</button></form></section><section class="drawer-section"><h3>${esc(t("appointments"))}</h3>${appointments.length ? `<div class="note-list">${appointments.map((item) => `<div class="note-item"><div><p><strong>${esc(item.title || t("appointmentTitle"))}</strong></p><small>${esc(formatDateTime(item.startsAt))} - ${esc(appointmentStatusLabel(item.status))}</small></div><div class="inline-actions"><button class="row-icon" type="button" data-action="edit-appointment" data-appointment-id="${esc(item.id)}" aria-label="${esc(t("edit"))}">${icon("edit")}</button><button class="row-icon danger" type="button" data-action="delete-appointment" data-appointment-id="${esc(item.id)}" aria-label="${esc(t("remove"))}">${icon("trash")}</button></div></div>`).join("")}</div>` : `<p class="muted">${esc(t("noAppointments"))}</p>`}<button class="button button-secondary button-sm" type="button" data-action="add-appointment" data-lead-id="${esc(lead.id)}">${esc(t("schedule"))}</button></section><section class="drawer-section"><h3>${esc(t("attribution"))}</h3><div class="detail-grid"><div class="detail-box"><small>${esc(t("landing"))}</small><strong>${esc(lead.landingPageUrl || "-")}</strong></div><div class="detail-box"><small>${esc(t("referrer"))}</small><strong>${esc(lead.referrer || "-")}</strong></div><div class="detail-box"><small>${esc(t("utmSource"))}</small><strong>${esc(lead.utmSource || "-")}</strong></div><div class="detail-box"><small>${esc(t("utmMedium"))}</small><strong>${esc(lead.utmMedium || "-")}</strong></div><div class="detail-box"><small>${esc(t("utmCampaign"))}</small><strong>${esc(lead.utmCampaign || "-")}</strong></div><div class="detail-box"><small>${esc(t("nextFollowUp"))}</small><strong>${esc(lead.nextFollowUpAt ? formatDateTime(lead.nextFollowUpAt) : "-")}</strong></div></div></section></div>`;
    drawer.querySelector(".drawer-body")?.insertAdjacentHTML("afterbegin", window.CrmClassification.details(lead, locale));
  }

  async function openLead(id) {
    const listLead = getLead(id);
    if (!listLead) return;
    lastFocused = document.activeElement;
    drawer.innerHTML = `<div class="drawer-header"><div><p class="eyebrow">${esc(t("leadProfile"))}</p><h2 id="drawerTitle">${esc(listLead.fullName)}</h2><p>${esc(t("loadingLead"))}</p></div><button class="close-button" type="button" data-action="close-drawer" aria-label="${esc(t("close"))}">X</button></div><div class="drawer-body">${loadingState(t("loadingLead"))}</div>`;
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
    drawer.querySelector(".close-button")?.focus();
    try {
      const details = await api(`leads/${encodeURIComponent(id)}`);
      state.leadDetails.set(id, details);
      renderLeadDrawer(details.lead, details.notes || [], details.appointments || []);
    } catch (error) {
      drawer.querySelector(".drawer-body").innerHTML = errorState(error.message || t("loadError"));
    }
  }

  function closeDrawer() {
    document.body.classList.remove("drawer-open");
    drawer.setAttribute("aria-hidden", "true");
    drawer.innerHTML = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  function openModal(html) {
    lastFocused = document.activeElement;
    modal.innerHTML = html;
    const leadForm = modal.querySelector("#leadForm");
    if (leadForm && window.CrmDiscovery) {
      const lead = state.leads.find(row => row.id === leadForm.dataset.recordId) || state.leadDetails.get(leadForm.dataset.recordId)?.lead;
      leadForm.querySelector("#leadCity")?.closest(".form-field")?.insertAdjacentHTML("afterend", `<label class="form-field"><span>${locale === "fr" ? "Pays" : "Country"}</span><select name="country"><option value="">${locale === "fr" ? "Non renseigné" : "Not recorded"}</option>${window.CrmDiscovery.countries(lead?.country || "", locale)}</select></label>`);
      if (!lead?.country) leadForm.querySelector('[name="country"]').value = "";
    }
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modal.querySelector("input,select,textarea,button")?.focus();
  }
  function closeModal() { document.body.classList.remove("modal-open"); modal.setAttribute("aria-hidden", "true"); modal.innerHTML = ""; if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus(); }

  function importUploadTemplate() {
    return `<div class="transfer-wizard"><div class="modal-header"><div><p class="eyebrow">${esc(locale === "fr" ? "IMPORTATION SÉCURISÉE" : "SECURE IMPORT")}</p><h2 id="modalTitle">${esc(locale === "fr" ? "Importer des leads" : "Import leads")}</h2></div><button class="close-button" type="button" data-action="close-modal" aria-label="${esc(t("close"))}">X</button></div><div class="modal-body"><div class="wizard-steps" aria-label="Import progress"><span class="active">1. ${esc(locale === "fr" ? "Fichier" : "Upload")}</span><span>2. ${esc(locale === "fr" ? "Colonnes" : "Mapping")}</span><span>3. ${esc(locale === "fr" ? "Contrôle" : "Validate")}</span><span>4. ${esc(locale === "fr" ? "Résultat" : "Result")}</span></div><label class="file-drop" for="leadImportFile">${icon("upload")}<strong>${esc(locale === "fr" ? "Choisir un fichier de prospects" : "Choose a prospect file")}</strong><span>XLSX, CSV, XLS, XLSB or ODS · max 5 MB · max 5,000 rows</span><input id="leadImportFile" type="file" accept=".xlsx,.csv,.xls,.xlsb,.ods" hidden></label><div class="transfer-note"><strong>${esc(locale === "fr" ? "Avant toute écriture" : "Before anything is written")}</strong><p>${esc(locale === "fr" ? "Vous verrez les colonnes, les erreurs et les doublons. L'importation exige une confirmation explicite." : "You will review field mapping, validation errors and duplicates. Importing requires explicit confirmation.")}</p></div></div></div>`;
  }

  function mappingSelect(field, label, sheet, required = false) {
    const selected = sheet.mapping[field];
    return `<div class="form-field"><label>${esc(label)}${required ? " *" : ""}</label><select name="map_${esc(field)}"><option value="-1">${esc(locale === "fr" ? "Ne pas importer" : "Do not import")}</option>${sheet.headers.map((header, index) => `<option value="${index}" ${selected === index ? "selected" : ""}>${esc(header)}</option>`).join("")}</select></div>`;
  }

  function importMappingTemplate() {
    const parsed = transferState.parsed;
    const sheet = parsed.sheets.find((item) => item.name === parsed.selectedSheet) || parsed.sheets[0];
    const previewRows = sheet.rows.slice(sheet.headerRow + 1, sheet.headerRow + 5);
    return `<div class="transfer-wizard"><div class="modal-header"><div><p class="eyebrow">${esc(locale === "fr" ? "ÉTAPE 2 SUR 4" : "STEP 2 OF 4")}</p><h2 id="modalTitle">${esc(locale === "fr" ? "Associer les colonnes" : "Map spreadsheet fields")}</h2><p class="modal-subtitle">${esc(parsed.fileName)}</p></div><button class="close-button" type="button" data-action="close-modal" aria-label="${esc(t("close"))}">X</button></div><div class="modal-body"><div class="wizard-steps"><span class="done">1. ${esc(locale === "fr" ? "Fichier" : "Upload")}</span><span class="active">2. ${esc(locale === "fr" ? "Colonnes" : "Mapping")}</span><span>3. ${esc(locale === "fr" ? "Contrôle" : "Validate")}</span><span>4. ${esc(locale === "fr" ? "Résultat" : "Result")}</span></div><form id="importMapForm"><div class="import-sheet-row"><div class="form-field"><label for="importSheet">${esc(locale === "fr" ? "Feuille" : "Worksheet")}</label><select id="importSheet">${parsed.sheets.map((item) => `<option value="${esc(item.name)}" ${item.name === sheet.name ? "selected" : ""}>${esc(item.name)}</option>`).join("")}</select></div><div class="file-summary">${icon("file")}<span><strong>${sheet.rows.length - sheet.headerRow - 1} ${esc(locale === "fr" ? "lignes détectées" : "rows detected")}</strong><small>${esc(locale === "fr" ? `En-têtes à la ligne ${sheet.headerRow + 1}` : `Headers on row ${sheet.headerRow + 1}`)}</small></span></div></div>${sheet.hasFormulas ? `<div class="import-alert error">${esc(locale === "fr" ? "Cette feuille contient des formules. Remplacez-les par leurs valeurs avant l'importation." : "This worksheet contains formulas. Replace them with values before importing.")}</div>` : ""}<div class="mapping-grid">${mappingSelect("fullName", t("fullName"), sheet, true)}${mappingSelect("company", t("company"), sheet)}${mappingSelect("phone", t("phone"), sheet)}${mappingSelect("email", t("email"), sheet)}${mappingSelect("website", locale === "fr" ? "Site web" : "Website", sheet)}${mappingSelect("city", t("city"), sheet)}${mappingSelect("sectorId", locale === "fr" ? "Identifiant du secteur" : "Sector ID", sheet)}${mappingSelect("businessSector", t("businessSector"), sheet)}${mappingSelect("businessSubcategory", locale === "fr" ? "Sous-catégorie" : "Subcategory", sheet)}${mappingSelect("marketingNeeds", locale === "fr" ? "Besoins marketing" : "Marketing needs", sheet)}${mappingSelect("source", t("source"), sheet)}${mappingSelect("status", t("status"), sheet)}${mappingSelect("priority", t("priority"), sheet)}${mappingSelect("message", t("message"), sheet)}</div><div class="mini-preview"><h3>${esc(locale === "fr" ? "Aperçu source" : "Source preview")}</h3><div class="table-wrap"><table class="data-table"><thead><tr>${sheet.headers.slice(0, 6).map((header) => `<th>${esc(header)}</th>`).join("")}</tr></thead><tbody>${previewRows.map((row) => `<tr>${sheet.headers.slice(0, 6).map((_, index) => `<td>${esc(row[index] || "-")}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div><div class="modal-actions"><button class="button button-secondary" type="button" data-action="restart-import">${esc(locale === "fr" ? "Changer de fichier" : "Change file")}</button><button class="button" type="submit">${esc(locale === "fr" ? "Valider et rechercher les doublons" : "Validate & check duplicates")}</button></div></form></div></div>`;
  }

  function importPreviewTemplate() {
    const preview = transferState.preview;
    const s = preview.summary;
    const duplicateRows = preview.rows.filter((row) => row.duplicate);
    const invalidRows = preview.rows.filter((row) => row.issues?.length);
    return `<div class="transfer-wizard"><div class="modal-header"><div><p class="eyebrow">${esc(locale === "fr" ? "ÉTAPE 3 SUR 4" : "STEP 3 OF 4")}</p><h2 id="modalTitle">${esc(locale === "fr" ? "Contrôler avant import" : "Review before import")}</h2></div><button class="close-button" type="button" data-action="close-modal" aria-label="${esc(t("close"))}">X</button></div><div class="modal-body"><div class="wizard-steps"><span class="done">1. ${esc(locale === "fr" ? "Fichier" : "Upload")}</span><span class="done">2. ${esc(locale === "fr" ? "Colonnes" : "Mapping")}</span><span class="active">3. ${esc(locale === "fr" ? "Contrôle" : "Validate")}</span><span>4. ${esc(locale === "fr" ? "Résultat" : "Result")}</span></div><div class="import-summary-grid"><article><b>${s.total}</b><span>${esc(locale === "fr" ? "Lignes" : "Rows")}</span></article><article class="good"><b>${s.ready}</b><span>${esc(locale === "fr" ? "Prêtes" : "Ready")}</span></article><article class="warn"><b>${s.duplicates}</b><span>${esc(locale === "fr" ? "Doublons" : "Duplicates")}</span></article><article class="bad"><b>${s.invalid}</b><span>${esc(locale === "fr" ? "Invalides" : "Invalid")}</span></article></div><div class="form-field full"><label for="duplicateAction">${esc(locale === "fr" ? "Traitement des doublons" : "Duplicate handling")}</label><select id="duplicateAction"><option value="skip" ${transferState.duplicateAction === "skip" ? "selected" : ""}>${esc(locale === "fr" ? "Ignorer les doublons (recommandé)" : "Skip duplicates (recommended)")}</option><option value="update" ${transferState.duplicateAction === "update" ? "selected" : ""}>${esc(locale === "fr" ? "Mettre à jour les fiches existantes" : "Update existing CRM records")}</option><option value="import_anyway" ${transferState.duplicateAction === "import_anyway" ? "selected" : ""}>${esc(locale === "fr" ? "Importer quand même" : "Import duplicates anyway")}</option></select><small>${esc(locale === "fr" ? "Un changement relance le contrôle serveur." : "Changing this option re-runs the server check.")}</small></div>${invalidRows.length ? `<div class="import-alert error"><strong>${esc(locale === "fr" ? "Ces lignes seront ignorées" : "These rows will be skipped")}</strong><p>${invalidRows.slice(0, 8).map((row) => `#${row.index + 1}: ${row.issues.join(", ")}`).join(" · ")}</p><button class="text-button" type="button" data-action="download-errors">${esc(locale === "fr" ? "Télécharger le rapport d’erreurs" : "Download error report")}</button></div>` : ""}${duplicateRows.length ? `<div class="duplicate-list"><h3>${esc(locale === "fr" ? "Doublons détectés" : "Detected duplicates")}</h3>${duplicateRows.slice(0, 12).map((row) => `<div><span><strong>${esc(row.fullName)}</strong><small>${esc(row.duplicate.scope === "crm" ? (locale === "fr" ? "Déjà dans le CRM" : "Already in CRM") : (locale === "fr" ? "Doublon dans le fichier" : "Duplicate inside file"))}</small></span><em>${esc(row.duplicate.matchedBy)}</em></div>`).join("")}</div>` : `<div class="import-alert success">${icon("check")} ${esc(locale === "fr" ? "Aucun doublon détecté." : "No duplicates detected.")}</div>`}<label class="confirm-import"><input id="confirmImport" type="checkbox"><span><strong>${esc(locale === "fr" ? "Je confirme cette importation" : "I confirm this import")}</strong><small>${esc(locale === "fr" ? `${s.importable} ajout(s), ${s.updates} mise(s) à jour, ${s.skipped} ignoré(s).` : `${s.importable} insert(s), ${s.updates} update(s), ${s.skipped} skipped.`)}</small></span></label><div class="modal-actions"><button class="button button-secondary" type="button" data-action="back-to-mapping">${esc(locale === "fr" ? "Retour" : "Back")}</button><button class="button" type="button" data-action="commit-import">${esc(locale === "fr" ? "Importer maintenant" : "Import now")}</button></div></div></div>`;
  }

  function importResultTemplate(result) {
    return `<div class="transfer-wizard"><div class="modal-header"><div><p class="eyebrow">${esc(locale === "fr" ? "IMPORT TERMINÉ" : "IMPORT COMPLETE")}</p><h2 id="modalTitle">${esc(locale === "fr" ? "Les leads sont dans le CRM" : "Leads are now in the CRM")}</h2></div><button class="close-button" type="button" data-action="close-modal" aria-label="${esc(t("close"))}">X</button></div><div class="modal-body result-state"><div class="result-icon">${icon("check")}</div><div class="import-summary-grid"><article class="good"><b>${result.inserted}</b><span>${esc(locale === "fr" ? "Ajoutés" : "Inserted")}</span></article><article><b>${result.updated}</b><span>${esc(locale === "fr" ? "Mis à jour" : "Updated")}</span></article><article class="warn"><b>${result.skipped}</b><span>${esc(locale === "fr" ? "Ignorés" : "Skipped")}</span></article></div><p>${esc(locale === "fr" ? "L'importation n'envoie aucun message WhatsApp automatique aux prospects." : "This import does not send automatic WhatsApp messages to prospects.")}</p><div class="modal-actions"><button class="button" type="button" data-action="finish-import">${esc(locale === "fr" ? "Voir les leads" : "View leads")}</button></div></div></div>`;
  }

  function exportTemplate() {
    const columns = window.CrmDataTransfer?.EXPORT_COLUMNS || {};
    return `<div class="transfer-wizard"><div class="modal-header"><div><p class="eyebrow">${esc(locale === "fr" ? "EXPORT CRM" : "CRM EXPORT")}</p><h2 id="modalTitle">${esc(locale === "fr" ? "Exporter les leads" : "Export leads")}</h2></div><button class="close-button" type="button" data-action="close-modal" aria-label="${esc(t("close"))}">X</button></div><div class="modal-body"><form id="exportForm"><div class="form-grid"><div class="form-field"><label>${esc(locale === "fr" ? "Périmètre" : "Scope")}</label><select name="scope"><option value="filtered">${esc(locale === "fr" ? `Vue filtrée (${state.leads.length})` : `Current filtered view (${state.leads.length})`)}</option><option value="all">${esc(locale === "fr" ? "Tous les leads" : "All leads")}</option></select></div><div class="form-field"><label>${esc(locale === "fr" ? "Format" : "Format")}</label><select name="format"><option value="xlsx">Excel (.xlsx)</option><option value="csv">CSV (.csv)</option></select></div></div><fieldset class="export-columns"><legend>${esc(locale === "fr" ? "Colonnes" : "Columns")}</legend>${Object.entries(columns).map(([key, label]) => `<label><input type="checkbox" name="columns" value="${esc(key)}" ${["fullName","company","phone","email","sectorId","businessSector","businessSubcategory","marketingNeeds","city","source","status","priority","createdAt"].includes(key) ? "checked" : ""}><span>${esc(label)}</span></label>`).join("")}</fieldset><div class="transfer-note"><strong>${esc(locale === "fr" ? "Export sécurisé" : "Safe export")}</strong><p>${esc(locale === "fr" ? "Les téléphones restent du texte et les valeurs pouvant déclencher une formule sont neutralisées." : "Phone numbers remain text and formula-like values are neutralized.")}</p></div><div class="modal-actions"><button class="button button-secondary" type="button" data-action="close-modal">${esc(t("cancel"))}</button><button class="button" type="submit">${icon("download")} ${esc(locale === "fr" ? "Télécharger" : "Download")}</button></div></form></div></div>`;
  }

  async function previewImport(duplicateAction = "skip") {
    transferState.duplicateAction = duplicateAction;
    const preview = await api("leads/import", { method: "POST", body: { mode: "preview", duplicateAction, rows: transferState.mappedRows } });
    transferState.preview = preview;
    openModal(importPreviewTemplate());
  }

  function leadFormTemplate(lead = null) {
    const editing = Boolean(lead?.id);
    const value = (key) => esc(lead?.[key] || "");
    return `<div class="modal-header"><div><p class="eyebrow">${esc(t("addLeadEyebrow"))}</p><h2 id="modalTitle">${esc(editing ? t("editLeadTitle") : t("addLeadTitle"))}</h2></div><button class="close-button" type="button" data-action="close-modal" aria-label="${esc(t("close"))}">X</button></div><div class="modal-body"><form id="leadForm" data-record-id="${editing ? esc(lead.id) : ""}" novalidate><div class="form-grid"><div class="form-field"><label for="leadName">${esc(t("fullName"))} *</label><input id="leadName" name="fullName" value="${value("fullName")}" maxlength="120" required><span class="field-error" data-error="fullName"></span></div><div class="form-field"><label for="leadPhone">${esc(t("phone"))} *</label><input id="leadPhone" name="phone" value="${value("phone")}" placeholder="${esc(t("phonePlaceholder"))}" maxlength="30" required><span class="field-error" data-error="phone"></span></div><div class="form-field"><label for="leadEmail">${esc(t("email"))} (${esc(t("optional"))})</label><input id="leadEmail" name="email" value="${value("email")}" type="email" maxlength="160"><span class="field-error" data-error="email"></span></div><div class="form-field"><label for="leadCompany">${esc(t("company"))}</label><input id="leadCompany" name="company" value="${value("company")}" placeholder="${esc(t("companyPlaceholder"))}" maxlength="160"></div><div class="form-field"><label for="leadCity">${esc(t("city"))}</label><input id="leadCity" name="city" value="${value("city")}" placeholder="${esc(t("cityPlaceholder"))}" maxlength="100"></div><div class="form-field"><label for="leadSector">${esc(t("businessSector"))} *</label><select id="leadSector" name="businessSector" required><option value="">${esc(t("chooseSector"))}</option>${[...SECTORS, ...(lead?.businessSector && !CrmTaxonomy.sectorId(lead.businessSector) ? [lead.businessSector] : [])].map((option) => `<option value="${esc(option)}" ${(lead?.sectorId || CrmTaxonomy.sectorId(lead?.businessSector) || lead?.businessSector) === option ? "selected" : ""}>${esc(sectorLabel(option))}</option>`).join("")}</select><span class="field-error" data-error="businessSector"></span></div>${window.CrmClassification.fields(lead || {}, locale)}<div class="form-field"><label for="leadSource">${esc(t("source"))}</label><select id="leadSource" name="source"><option value="">${esc(t("chooseSource"))}</option>${[...new Set([...SOURCES,...savedSources,...(lead?.source?[lead.source]:[])])].map((option) => `<option value="${esc(option)}" ${(lead?.source || "manual") === option ? "selected" : ""}>${esc(sourceLabel(option))}</option>`).join("")}</select></div><div class="form-field"><label for="leadPriority">${esc(t("priority"))}</label><select id="leadPriority" name="priority">${PRIORITIES.map((option) => `<option value="${esc(option)}" ${(lead?.priority || "medium") === option ? "selected" : ""}>${esc(priorityLabel(option))}</option>`).join("")}</select></div><div class="form-field full"><label for="leadMessage">${esc(t("message"))}</label><textarea id="leadMessage" name="message" placeholder="${esc(t("messagePlaceholder"))}" maxlength="4000">${value("message")}</textarea></div></div><div class="modal-actions"><button class="button button-secondary" type="button" data-action="close-modal">${esc(t("cancel"))}</button><button class="button" type="submit">${esc(editing ? t("saveChanges") : t("saveLead"))}</button></div></form></div>`;
  }

  function appointmentFormTemplate(selectedLeadId = "", appointment = null) {
    const editing = Boolean(appointment?.id);
    const defaultDate = appointment?.startsAt ? new Date(appointment.startsAt) : new Date(Date.now() + 24 * 60 * 60 * 1000);
    if (!appointment?.startsAt) defaultDate.setHours(10, 0, 0, 0);
    const activeLeadId = appointment?.leadId || selectedLeadId;
    return `<div class="modal-header"><div><p class="eyebrow">${esc(t("appointmentEyebrow"))}</p><h2 id="modalTitle">${esc(editing ? t("editAppointmentTitle") : t("addAppointmentTitle"))}</h2></div><button class="close-button" type="button" data-action="close-modal" aria-label="${esc(t("close"))}">X</button></div><div class="modal-body"><form id="appointmentForm" data-record-id="${editing ? esc(appointment.id) : ""}" novalidate><div class="form-grid"><div class="form-field full"><label for="appointmentLead">${esc(t("lead"))} *</label><select id="appointmentLead" name="leadId" required><option value="">${esc(t("chooseLead"))}</option>${state.leads.map((lead) => `<option value="${esc(lead.id)}" ${activeLeadId === lead.id ? "selected" : ""}>${esc(lead.fullName)} - ${esc(lead.company || sectorLabel(lead.sectorId || lead.businessSector))}</option>`).join("")}</select><span class="field-error" data-error="leadId"></span></div><div class="form-field"><label for="appointmentTitle">${esc(t("appointmentTitle"))} *</label><input id="appointmentTitle" name="title" value="${esc(appointment?.title || "")}" placeholder="${esc(t("titlePlaceholder"))}" maxlength="160" required><span class="field-error" data-error="title"></span></div><div class="form-field"><label for="appointmentStartsAt">${esc(t("startsAt"))} *</label><input id="appointmentStartsAt" name="startsAt" type="datetime-local" value="${localDateTimeValue(defaultDate)}" required><span class="field-error" data-error="startsAt"></span></div>${editing ? `<div class="form-field full"><label for="appointmentStatus">${esc(t("status"))}</label><select id="appointmentStatus" name="status">${["scheduled","completed","no_show","cancelled"].map((option) => `<option value="${option}" ${appointment.status === option ? "selected" : ""}>${esc(appointmentStatusLabel(option))}</option>`).join("")}</select></div>` : ""}<div class="form-field full"><label for="appointmentNotes">${esc(t("notes"))}</label><textarea id="appointmentNotes" name="notes" placeholder="${esc(t("appointmentNotesPlaceholder"))}" maxlength="1000">${esc(appointment?.notes || "")}</textarea></div></div><div class="modal-actions"><button class="button button-secondary" type="button" data-action="close-modal">${esc(t("cancel"))}</button><button class="button" type="submit">${esc(editing ? t("saveChanges") : t("saveAppointment"))}</button></div></form></div>`;
  }

  function confirmDeleteTemplate(kind, id, secondaryId = "") {
    const title = kind === "lead" ? t("deleteLeadTitle") : kind === "appointment" ? t("deleteAppointmentTitle") : t("deleteNoteTitle");
    const text = kind === "lead" ? t("deleteLeadText") : kind === "appointment" ? t("deleteAppointmentText") : t("deleteNoteText");
    return `<div class="modal-header"><div><p class="eyebrow">${esc(t("remove"))}</p><h2 id="modalTitle">${esc(title)}</h2></div><button class="close-button" type="button" data-action="close-modal" aria-label="${esc(t("close"))}">X</button></div><div class="modal-body confirm-dialog"><div class="danger-mark">!</div><p>${esc(text)}</p><div class="modal-actions"><button class="button button-secondary" type="button" data-action="close-modal">${esc(t("cancel"))}</button><button class="button button-danger" type="button" data-action="confirm-delete-${kind}" data-record-id="${esc(id)}" ${secondaryId ? `data-parent-id="${esc(secondaryId)}"` : ""}>${esc(t("confirmDelete"))}</button></div></div>`;
  }

  function validateLead(formData) {
    const errors = {};
    if ((formData.get("fullName") || "").trim().length < 2) errors.fullName = t("validationName");
    if (!/^212[5-7]\d{8}$/.test(normalizePhone(formData.get("phone") || ""))) errors.phone = t("validationPhone");
    const email = (formData.get("email") || "").trim(); if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = t("validationEmail");
    if (!(formData.get("businessSector") || "").trim()) errors.businessSector = t("validationSector");
    return errors;
  }
  function validateAppointment(formData) {
    const errors = {};
    if (!(formData.get("leadId") || "")) errors.leadId = t("validationLead");
    if ((formData.get("title") || "").trim().length < 2) errors.title = t("validationAppointmentTitle");
    const date = new Date(formData.get("startsAt") || ""); if (!formData.get("startsAt") || Number.isNaN(date.getTime())) errors.startsAt = t("validationAppointmentDate");
    return errors;
  }
  function showErrors(form, errors) { form.querySelectorAll("[data-error]").forEach((element) => { element.textContent = errors[element.dataset.error] || ""; }); }
  function setFormPending(form, pending) { form.querySelectorAll("button,input,select,textarea").forEach((element) => { element.disabled = pending; }); }
  function showToast(message) { toast.textContent = message; toast.classList.add("on"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("on"), 2600); }

  async function patchLead(id, body) {
    const data = await api(`leads/${encodeURIComponent(id)}`, { method: "PATCH", body });
    state.leads = state.leads.map((lead) => lead.id === id ? data.lead : lead);
    if (state.leadDetails.has(id)) state.leadDetails.set(id, { ...state.leadDetails.get(id), lead: data.lead });
    await refreshDashboard();
    render();
    return data.lead;
  }

  document.addEventListener("click", (event) => {
    const viewButton = event.target.closest("[data-view]"); if (viewButton) { navigate(viewButton.dataset.view); return; }
    const viewLink = event.target.closest("[data-view-link]"); if (viewLink) { navigate(viewLink.dataset.viewLink); return; }
    const statusTab = event.target.closest("[data-status-tab]"); if (statusTab) { filters.status = statusTab.dataset.statusTab; refreshLeads().then(render).catch((error) => showToast(error.message || t("loadError"))); return; }
    const languageButton = event.target.closest("[data-lang]"); if (languageButton) { locale = languageButton.dataset.lang === "fr" ? "fr" : "en"; render(); if (document.body.classList.contains("drawer-open")) { const id = drawer.querySelector("[data-lead-status]")?.dataset.leadStatus; const details = state.leadDetails.get(id); if (details) renderLeadDrawer(details.lead, details.notes || [], details.appointments || []); } return; }
    if (!event.target.closest(".row-actions")) closeRowMenus();
    const leadTarget = event.target.closest("[data-lead-id]"); if (leadTarget && !event.target.closest("[data-action], [data-select-lead], [data-select-all], .row-check")) { openLead(leadTarget.dataset.leadId); return; }
    const action = event.target.closest("[data-action]"); if (!action) return;
    const name = action.dataset.action;
    if (name === "apply-location" || name === "clear-location") {
      filters.city = name === "clear-location" ? "" : document.getElementById("leadLocationCity")?.value.trim() || "";
      filters.country = name === "clear-location" ? "" : document.getElementById("leadLocationCountry")?.value || "";
      refreshLeads().then(render).catch(error => showToast(error.message || t("loadError"))); return;
    }
    if (name === "close-drawer") closeDrawer();
    else if (name === "close-modal") closeModal();
    else if (name === "row-menu") {
      const menu = action.nextElementSibling;
      const open = action.getAttribute("aria-expanded") === "true";
      closeRowMenus();
      if (!open && menu) {
        action.setAttribute("aria-expanded", "true");
        menu.hidden = false;
        positionRowMenu(menu, action);
        menu.classList.add("on");
      }
    }
    else if (name === "view-lead") { closeRowMenus(); openLead(action.dataset.leadId); }
    else if (name === "toggle-more-filters") { moreFiltersOpen = !moreFiltersOpen; render(); }
    else if (name === "go-page") { leadPage = Math.min(Math.max(1, Number(action.dataset.page) || 1), Math.max(1, Math.ceil(state.leads.length / leadPageSize))); render(); }
    else if (name === "clear-selection") { selectedLeads.clear(); syncSelectionUi(); }
    else if (name === "export-selection") {
      closeRowMenus();
      const rows = state.leads.filter((lead) => selectedLeads.has(lead.id));
      if (!rows.length) return;
      window.CrmDataTransfer.ensureSpreadsheetLibrary().then(() => {
        window.CrmDataTransfer.exportLeads(rows, "xlsx", ["fullName","company","phone","email","sectorId","businessSector","businessSubcategory","marketingNeeds","city","source","status","priority","createdAt"]);
        showToast(locale === "fr" ? `${rows.length} leads exportés.` : `${rows.length} leads exported.`);
      }).catch((error) => showToast(error.message || t("databaseError")));
    }
    else if (name === "import-leads") { transferState = { parsed: null, mappedRows: [], preview: null, duplicateAction: "skip" }; openModal(importUploadTemplate()); }
    else if (name === "export-leads") openModal(exportTemplate());
    else if (name === "restart-import") openModal(importUploadTemplate());
    else if (name === "back-to-mapping") openModal(importMappingTemplate());
    else if (name === "download-errors") window.CrmDataTransfer.downloadErrorReport(transferState.preview.rows);
    else if (name === "commit-import") {
      if (!document.getElementById("confirmImport")?.checked) { showToast(locale === "fr" ? "Confirmez l’importation." : "Confirm the import first."); return; }
      action.disabled = true; action.textContent = t("saving");
      api("leads/import", { method: "POST", body: { mode: "commit", duplicateAction: transferState.duplicateAction, confirmation: transferState.preview.confirmation, rows: transferState.mappedRows } })
        .then(async (data) => { await Promise.all([refreshLeads(), refreshDashboard()]); render(); openModal(importResultTemplate(data.result)); })
        .catch((error) => { action.disabled = false; action.textContent = locale === "fr" ? "Importer maintenant" : "Import now"; showToast(error.message || t("databaseError")); });
    }
    else if (name === "finish-import") { closeModal(); filters = { query: "", status: "all", sector: "all", source: transferState.mappedRows[0]?.source || "all", subcategory: "all", need: "all", city: "", country: "" }; refreshLeads().then(render).catch((error) => showToast(error.message || t("loadError"))); }
    else if (name === "add-lead") openModal(leadFormTemplate());
    else if (name === "add-appointment") openModal(appointmentFormTemplate(action.dataset.leadId || ""));
    else if (name === "edit-lead") { const lead = getLead(action.dataset.leadId); if (lead) openModal(leadFormTemplate(lead)); }
    else if (name === "delete-lead") openModal(confirmDeleteTemplate("lead", action.dataset.leadId));
    else if (name === "edit-appointment") { const appointment = getAppointment(action.dataset.appointmentId); if (appointment) openModal(appointmentFormTemplate(appointment.leadId, appointment)); }
    else if (name === "delete-appointment") openModal(confirmDeleteTemplate("appointment", action.dataset.appointmentId));
    else if (name === "delete-note") openModal(confirmDeleteTemplate("note", action.dataset.noteId, action.dataset.parentId));
    else if (name === "confirm-delete-lead") { action.disabled = true; action.textContent = t("deleting"); api(`leads/${encodeURIComponent(action.dataset.recordId)}`, { method: "DELETE" }).then(() => Promise.all([refreshLeads(), refreshAppointments(), refreshDashboard()])).then(() => { state.leadDetails.delete(action.dataset.recordId); closeModal(); closeDrawer(); render(); showToast(t("leadDeleted")); }).catch((error) => { action.disabled = false; action.textContent = t("confirmDelete"); showToast(error.message || t("databaseError")); }); }
    else if (name === "confirm-delete-appointment") { action.disabled = true; action.textContent = t("deleting"); api(`appointments/${encodeURIComponent(action.dataset.recordId)}`, { method: "DELETE" }).then(() => Promise.all([refreshAppointments(), refreshDashboard()])).then(() => { closeModal(); closeDrawer(); render(); showToast(t("appointmentDeleted")); }).catch((error) => { action.disabled = false; action.textContent = t("confirmDelete"); showToast(error.message || t("databaseError")); }); }
    else if (name === "confirm-delete-note") { const leadId = action.dataset.parentId; action.disabled = true; action.textContent = t("deleting"); api(`leads/${encodeURIComponent(leadId)}/notes/${encodeURIComponent(action.dataset.recordId)}`, { method: "DELETE" }).then(() => api(`leads/${encodeURIComponent(leadId)}`)).then((details) => { state.leadDetails.set(leadId, details); closeModal(); renderLeadDrawer(details.lead, details.notes || [], details.appointments || []); showToast(t("noteDeleted")); }).catch((error) => { action.disabled = false; action.textContent = t("confirmDelete"); showToast(error.message || t("databaseError")); }); }
    else if (name === "clear-filters") { filters = { query: "", status: "all", sector: "all", source: "all", subcategory: "all", need: "all", city: "", country: "" }; moreFiltersOpen = false; selectedLeads.clear(); globalSearch.value = ""; refreshLeads().then(render).catch((error) => showToast(error.message || t("loadError"))); }
    else if (name === "calendar-prev") { currentCalendarDate = new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth() - 1, 1); render(); }
    else if (name === "calendar-next") { currentCalendarDate = new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth() + 1, 1); render(); }
    else if (name === "calendar-today") { currentCalendarDate = new Date(new Date().getFullYear(), new Date().getMonth(), 1); render(); }
    else if (name === "retry-load") loadApp();
    else if (name === "retry-health") refreshHealth();
    else if (name === "complete-appointment") { action.disabled = true; api(`appointments/${encodeURIComponent(action.dataset.appointmentId)}`, { method: "PATCH", body: { status: "completed" } }).then(() => Promise.all([refreshAppointments(), refreshDashboard()])).then(() => { render(); showToast(t("appointmentCompleted")); }).catch((error) => { action.disabled = false; showToast(error.message || t("databaseError")); }); }
  });

  document.getElementById("drawerBackdrop").addEventListener("click", closeDrawer);
  document.getElementById("modalBackdrop").addEventListener("click", closeModal);

  document.addEventListener("change", async (event) => {
    if (event.target.id === "leadImportFile") {
      const file = event.target.files?.[0]; if (!file) return;
      const drop = event.target.closest(".file-drop"); drop?.classList.add("loading");
      try { transferState.parsed = await window.CrmDataTransfer.readFile(file); openModal(importMappingTemplate()); }
      catch (error) { drop?.classList.remove("loading"); showToast(error.message || (locale === "fr" ? "Fichier invalide." : "Invalid file.")); }
      return;
    }
    if (event.target.id === "importSheet") {
      transferState.parsed.selectedSheet = event.target.value;
      const sheet = transferState.parsed.sheets.find((item) => item.name === event.target.value); if (sheet) sheet.mapping = window.CrmDataTransfer.detectMapping(sheet.headers);
      openModal(importMappingTemplate()); return;
    }
    if (event.target.id === "duplicateAction") {
      event.target.disabled = true;
      try { await previewImport(event.target.value); } catch (error) { showToast(error.message || t("databaseError")); event.target.disabled = false; }
      return;
    }
    if (event.target.id === "appointmentSector") { appointmentSector = event.target.value; render(); return; }
    if (event.target.id === "leadPageSize") { leadPageSize = Number(event.target.value) || 10; leadPage = 1; render(); return; }
    if (event.target.matches("[data-select-all]")) {
      const pageIds = pageLeadIds();
      if (event.target.checked) pageIds.forEach((id) => selectedLeads.add(id));
      else pageIds.forEach((id) => selectedLeads.delete(id));
      syncSelectionUi();
      return;
    }
    if (event.target.matches("[data-select-lead]")) {
      const id = event.target.dataset.selectLead;
      if (event.target.checked) selectedLeads.add(id);
      else selectedLeads.delete(id);
      syncSelectionUi();
      return;
    }
    if (event.target.id === "statusFilter") { filters.status = event.target.value; refreshLeads().then(render).catch((error) => showToast(error.message || t("loadError"))); return; }
    if (event.target.id === "sectorFilter") { filters.sector = event.target.value; filters.subcategory = "all"; refreshLeads().then(render).catch((error) => showToast(error.message || t("loadError"))); return; }
    if (["subcategoryFilter", "needFilter"].includes(event.target.id)) { filters[event.target.id === "needFilter" ? "need" : "subcategory"] = event.target.value; refreshLeads().then(render).catch(error => showToast(error.message)); return; }
    if (event.target.id === "sourceFilter") { filters.source = event.target.value; refreshLeads().then(render).catch((error) => showToast(error.message || t("loadError"))); return; }
    if (event.target.matches("[data-lead-status]")) { const select = event.target; const id = select.dataset.leadStatus; if (STATUS_ORDER.includes(select.value)) { select.disabled = true; patchLead(id, { status: select.value }).then((lead) => { showToast(t("statusUpdated")); const details = state.leadDetails.get(id); if (details) renderLeadDrawer(lead, details.notes || [], details.appointments || []); }).catch((error) => { showToast(error.message || t("databaseError")); openLead(id); }); } }
    if (event.target.matches("[data-lead-priority]")) { const select = event.target; const id = select.dataset.leadPriority; if (PRIORITIES.includes(select.value)) { select.disabled = true; patchLead(id, { priority: select.value }).then((lead) => { showToast(t("priorityUpdated")); const details = state.leadDetails.get(id); if (details) renderLeadDrawer(lead, details.notes || [], details.appointments || []); }).catch((error) => { showToast(error.message || t("databaseError")); openLead(id); }); } }
  });

  document.addEventListener("input", (event) => {
    if (event.target.id === "leadSearch") {
      filters.query = event.target.value;
      globalSearch.value = filters.query;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => refreshLeads().then(render).catch((error) => showToast(error.message || t("loadError"))), 250);
    }
  });

  document.addEventListener("submit", async (event) => {
    if (event.target.id === "importMapForm") {
      event.preventDefault();
      const form = event.target; const formData = new FormData(form);
      const mapping = {};
      for (const field of ["fullName","company","phone","email","website","city","sectorId","businessSector","businessSubcategory","marketingNeeds","source","status","priority","message"]) mapping[field] = Number(formData.get(`map_${field}`));
      if (mapping.fullName < 0) { showToast(locale === "fr" ? "Associez la colonne du nom." : "Map the full-name column."); return; }
      setFormPending(form, true);
      try {
        const casablancaAesthetic = /casablanca.*aesthetic/i.test(transferState.parsed.fileName);
        transferState.mappedRows = window.CrmDataTransfer.mapRows(transferState.parsed, transferState.parsed.selectedSheet, mapping, { city: casablancaAesthetic ? "Casablanca" : "", businessSector: casablancaAesthetic ? "Santé / Cabinet médical" : "", source: casablancaAesthetic ? "casablanca_aesthetic_research" : "spreadsheet_import", status: "new" });
        if (!transferState.mappedRows.length) throw new Error(locale === "fr" ? "Aucune ligne à importer." : "No data rows to import.");
        await previewImport("skip");
      } catch (error) { setFormPending(form, false); showToast(error.message || t("databaseError")); }
      return;
    }
    if (event.target.id === "exportForm") {
      event.preventDefault();
      const form = event.target; const formData = new FormData(form); const columns = formData.getAll("columns");
      if (!columns.length) { showToast(locale === "fr" ? "Choisissez au moins une colonne." : "Choose at least one column."); return; }
      setFormPending(form, true);
      try {
        await window.CrmDataTransfer.ensureSpreadsheetLibrary();
        const leads = formData.get("scope") === "all" ? (await api("leads")).leads : state.leads;
        window.CrmDataTransfer.exportLeads(leads, formData.get("format"), columns);
        closeModal(); showToast(locale === "fr" ? `${leads.length} leads exportés.` : `${leads.length} leads exported.`);
      } catch (error) { setFormPending(form, false); showToast(error.message || t("databaseError")); }
      return;
    }
    if (event.target.id === "leadForm") {
      event.preventDefault();
      const form = event.target;
      const formData = new FormData(form);
      const errors = validateLead(formData);
      showErrors(form, errors);
      if (Object.keys(errors).length) return;
      setFormPending(form, true);
      try {
        const recordId = form.dataset.recordId;
        const body = { fullName: formData.get("fullName").trim(), phone: normalizePhone(formData.get("phone")), email: formData.get("email").trim(), company: formData.get("company").trim(), city: formData.get("city").trim(), ...window.CrmClassification.read(formData), source: formData.get("source") || "manual", priority: formData.get("priority") || "medium", message: formData.get("message").trim() };
        if (!recordId) body.status = "new";
        body.country = formData.get("country") || "";
        const response = await api(recordId ? `leads/${encodeURIComponent(recordId)}` : "leads", { method: recordId ? "PATCH" : "POST", body });
        if (recordId && state.leadDetails.has(recordId)) state.leadDetails.set(recordId, { ...state.leadDetails.get(recordId), lead: response.lead });
        closeModal();
        await Promise.all([refreshLeads(), refreshDashboard()]);
        render();
        if (recordId && document.body.classList.contains("drawer-open")) { const details = state.leadDetails.get(recordId); if (details) renderLeadDrawer(details.lead, details.notes || [], details.appointments || []); }
        showToast(t(recordId ? "leadUpdated" : "leadAdded"));
      } catch (error) {
        setFormPending(form, false);
        showToast(window.CrmClassification.errorMessage(error.message,locale) || t("databaseError"));
      }
      return;
    }
    if (event.target.id === "appointmentForm") {
      event.preventDefault();
      const form = event.target;
      const formData = new FormData(form);
      const errors = validateAppointment(formData);
      showErrors(form, errors);
      if (Object.keys(errors).length) return;
      setFormPending(form, true);
      try {
        const recordId = form.dataset.recordId;
        const body = { leadId: formData.get("leadId"), title: formData.get("title").trim(), startsAt: new Date(formData.get("startsAt")).toISOString(), notes: formData.get("notes").trim() };
        if (recordId) body.status = formData.get("status") || "scheduled";
        await api(recordId ? `appointments/${encodeURIComponent(recordId)}` : "appointments", { method: recordId ? "PATCH" : "POST", body });
        closeModal();
        await Promise.all([refreshLeads(), refreshAppointments(), refreshDashboard()]);
        render();
        if (recordId && document.body.classList.contains("drawer-open") && body.leadId) { const details = await api(`leads/${encodeURIComponent(body.leadId)}`); state.leadDetails.set(body.leadId, details); renderLeadDrawer(details.lead, details.notes || [], details.appointments || []); }
        showToast(t(recordId ? "appointmentUpdated" : "appointmentAdded"));
      } catch (error) {
        setFormPending(form, false);
        showToast(error.message || t("databaseError"));
      }
      return;
    }
    if (event.target.matches("[data-note-form]")) {
      event.preventDefault();
      const form = event.target;
      const body = form.elements.note.value.trim();
      if (!body) return;
      setFormPending(form, true);
      try {
        const leadId = form.dataset.noteForm;
        await api(`leads/${encodeURIComponent(leadId)}/notes`, { method: "POST", body: { body } });
        const details = await api(`leads/${encodeURIComponent(leadId)}`);
        state.leadDetails.set(leadId, details);
        renderLeadDrawer(details.lead, details.notes || [], details.appointments || []);
        showToast(t("noteAdded"));
      } catch (error) {
        setFormPending(form, false);
        showToast(error.message || t("databaseError"));
      }
    }
  });

  globalSearch.addEventListener("input", () => {
    filters.query = globalSearch.value;
    clearTimeout(searchTimer);
    if (currentView !== "leads" && filters.query.trim()) navigate("leads");
    searchTimer = setTimeout(() => refreshLeads().then(render).catch((error) => showToast(error.message || t("loadError"))), 250);
  });
  document.getElementById("logoutButton").addEventListener("click", async () => { try { await fetch("/api/crm/logout", { method: "POST", credentials: "same-origin", headers: { Accept: "application/json" } }); } catch { showToast(t("logoutFailed")); } finally { location.assign("/crm/login/"); } });
  window.addEventListener("hashchange", () => { const hash = location.hash.slice(1).split("/")[0]; const next = hash === "calendar" ? "appointments" : hash; if (VALID_VIEWS.has(next) && next !== currentView) { currentView = next; render(); if (next === "settings") refreshHealth(); } else if (next === "intelligence") { window.CrmIntelligence?.mount({ locale }); } });
  window.addEventListener("scroll", closeRowMenus, true);
  window.addEventListener("resize", closeRowMenus);
  function trapDialogFocus(event, container) {
    if (event.key !== "Tab" || !container) return;
    const focusable = [...container.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter((element) => element.offsetParent !== null);
    if (!focusable.length) { event.preventDefault(); container.focus?.(); return; }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }

  document.addEventListener("keydown", (event) => {
    const activeDialog = document.body.classList.contains("modal-open") ? modal : document.body.classList.contains("drawer-open") ? drawer : null;
    trapDialogFocus(event, activeDialog);
    if (event.key === "Escape") { if (document.querySelector(".row-menu.on")) { closeRowMenus(); event.stopPropagation(); return; } if (document.body.classList.contains("modal-open")) closeModal(); else if (document.body.classList.contains("drawer-open")) closeDrawer(); }
  });

  render();
  loadApp();
})();
