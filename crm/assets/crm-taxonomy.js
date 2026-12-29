"use strict";
var CrmTaxonomy = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // crm/shared/taxonomy.mjs
  var taxonomy_exports = {};
  __export(taxonomy_exports, {
    DIMENSIONS: () => DIMENSIONS,
    NEEDS: () => NEEDS,
    SECTORS: () => SECTORS,
    TAXONOMY_VERSION: () => TAXONOMY_VERSION,
    classify: () => classify,
    needId: () => needId,
    needLabel: () => needLabel,
    normalize: () => normalize,
    perspective: () => perspective,
    qualification: () => qualification,
    sectorAnalytics: () => sectorAnalytics,
    sectorId: () => sectorId,
    sectorLabel: () => sectorLabel,
    subcategories: () => subcategories,
    subcategoryId: () => subcategoryId,
    subcategoryLabel: () => subcategoryLabel
  });
  var TAXONOMY_VERSION = 1;
  var SECTORS = [
    {
      "id": "aesthetic_clinics",
      "en": "Aesthetic & Dermatology Clinics",
      "fr": "Cliniques Esth\xE9tiques et Dermatologiques",
      "aliases": [
        "aesthetic clinic",
        "esthetic clinic",
        "Aesthetic clinics",
        "Cliniques esth\xE9tiques"
      ],
      "perspective": "Appointment inquiries, service landing pages, local visibility, advertising and CRM.",
      "subcategories": [
        {
          "id": "dermatology",
          "en": "Dermatology",
          "fr": "Dermatologie"
        },
        {
          "id": "aesthetic_medicine",
          "en": "Aesthetic Medicine",
          "fr": "M\xE9decine esth\xE9tique"
        },
        {
          "id": "cosmetic_surgery",
          "en": "Cosmetic Surgery",
          "fr": "Chirurgie esth\xE9tique"
        },
        {
          "id": "dental_aesthetics",
          "en": "Dental Aesthetics",
          "fr": "Esth\xE9tique dentaire"
        },
        {
          "id": "aesthetic_centers",
          "en": "Aesthetic Centers",
          "fr": "Centres esth\xE9tiques"
        }
      ]
    },
    {
      "id": "real_estate",
      "en": "Real Estate",
      "fr": "Immobilier",
      "aliases": [],
      "perspective": "Property inquiries, landing pages, lead capture, follow-up CRM, local SEO and advertising.",
      "subcategories": [
        {
          "id": "real_estate_agencies",
          "en": "Real Estate Agencies",
          "fr": "Agences immobili\xE8res"
        },
        {
          "id": "property_developers",
          "en": "Property Developers",
          "fr": "Promoteurs immobiliers"
        },
        {
          "id": "property_management",
          "en": "Property Management",
          "fr": "Gestion immobili\xE8re"
        },
        {
          "id": "luxury_real_estate",
          "en": "Luxury Real Estate",
          "fr": "Immobilier de luxe"
        },
        {
          "id": "rental_agencies",
          "en": "Rental Agencies",
          "fr": "Agences de location"
        }
      ]
    },
    {
      "id": "schools_training",
      "en": "Schools & Training",
      "fr": "\xC9coles et Formation",
      "aliases": [
        "\xC9ducation / Formation",
        "Education / Training"
      ],
      "perspective": "Student registrations, SEO/GEO, campaign pages, registration forms, CRM and follow-up automation.",
      "subcategories": [
        {
          "id": "private_schools",
          "en": "Private Schools",
          "fr": "\xC9coles priv\xE9es"
        },
        {
          "id": "professional_training_centers",
          "en": "Professional Training Centers",
          "fr": "Centres de formation professionnelle"
        },
        {
          "id": "universities",
          "en": "Universities",
          "fr": "Universit\xE9s"
        },
        {
          "id": "language_schools",
          "en": "Language Schools",
          "fr": "\xC9coles de langues"
        },
        {
          "id": "online_training",
          "en": "Online Training",
          "fr": "Formation en ligne"
        }
      ]
    },
    {
      "id": "healthcare",
      "en": "Healthcare & Medical Practices",
      "fr": "Sant\xE9 et Cabinets M\xE9dicaux",
      "aliases": [
        "Sant\xE9 / Cabinet m\xE9dical",
        "Healthcare / Medical practice",
        "Dental clinics",
        "Cabinets dentaires"
      ],
      "perspective": "Appointment access, accurate service information, local search, privacy-conscious contact and follow-up.",
      "subcategories": [
        {
          "id": "medical_clinics",
          "en": "Medical Clinics",
          "fr": "Cliniques m\xE9dicales"
        },
        {
          "id": "dental_clinics",
          "en": "Dental Clinics",
          "fr": "Cliniques dentaires"
        },
        {
          "id": "specialist_doctors",
          "en": "Specialist Doctors",
          "fr": "M\xE9decins sp\xE9cialistes"
        },
        {
          "id": "diagnostic_centers",
          "en": "Diagnostic Centers",
          "fr": "Centres de diagnostic"
        },
        {
          "id": "physiotherapy",
          "en": "Physiotherapy",
          "fr": "Kin\xE9sith\xE9rapie"
        }
      ]
    },
    {
      "id": "hotels_tourism",
      "en": "Hotels & Tourism",
      "fr": "H\xF4tels et Tourisme",
      "aliases": [],
      "perspective": "Direct bookings, multilingual discovery, local search and enquiry follow-up.",
      "subcategories": [
        {
          "id": "hotels",
          "en": "Hotels",
          "fr": "H\xF4tels"
        },
        {
          "id": "riads_guesthouses",
          "en": "Riads & Guesthouses",
          "fr": "Riads et maisons d\u2019h\xF4tes"
        },
        {
          "id": "travel_agencies",
          "en": "Travel Agencies",
          "fr": "Agences de voyages"
        },
        {
          "id": "tour_operators",
          "en": "Tour Operators",
          "fr": "Voyagistes"
        },
        {
          "id": "tourism_experiences",
          "en": "Tourism Experiences",
          "fr": "Exp\xE9riences touristiques"
        }
      ]
    },
    {
      "id": "construction",
      "en": "Construction & Home Services",
      "fr": "BTP et Services \xE0 Domicile",
      "aliases": [],
      "perspective": "Project portfolios, local search, quote requests and CRM follow-up.",
      "subcategories": [
        {
          "id": "construction_companies",
          "en": "Construction Companies",
          "fr": "Entreprises de construction"
        },
        {
          "id": "architects",
          "en": "Architects",
          "fr": "Architectes"
        },
        {
          "id": "interior_design",
          "en": "Interior Design",
          "fr": "D\xE9coration int\xE9rieure"
        },
        {
          "id": "renovation",
          "en": "Renovation",
          "fr": "R\xE9novation"
        },
        {
          "id": "home_maintenance",
          "en": "Home Maintenance",
          "fr": "Entretien \xE0 domicile"
        }
      ]
    },
    {
      "id": "professional_services",
      "en": "Professional Services",
      "fr": "Services Professionnels",
      "aliases": [],
      "perspective": "Service credibility, qualified consultations, search visibility and CRM.",
      "subcategories": [
        {
          "id": "law_firms",
          "en": "Law Firms",
          "fr": "Cabinets d\u2019avocats"
        },
        {
          "id": "accounting",
          "en": "Accounting",
          "fr": "Comptabilit\xE9"
        },
        {
          "id": "consulting",
          "en": "Consulting",
          "fr": "Conseil"
        },
        {
          "id": "recruitment",
          "en": "Recruitment",
          "fr": "Recrutement"
        },
        {
          "id": "business_advisory",
          "en": "Business Advisory",
          "fr": "Conseil aux entreprises"
        }
      ]
    },
    {
      "id": "automotive",
      "en": "Automotive",
      "fr": "Automobile",
      "aliases": [],
      "perspective": "Inventory discovery, bookings, quote requests, local visibility and follow-up.",
      "subcategories": [
        {
          "id": "car_dealerships",
          "en": "Car Dealerships",
          "fr": "Concessionnaires"
        },
        {
          "id": "car_rentals",
          "en": "Car Rentals",
          "fr": "Location de voitures"
        },
        {
          "id": "auto_repair",
          "en": "Auto Repair",
          "fr": "R\xE9paration automobile"
        },
        {
          "id": "auto_detailing",
          "en": "Auto Detailing",
          "fr": "Esth\xE9tique automobile"
        },
        {
          "id": "automotive_services",
          "en": "Automotive Services",
          "fr": "Services automobiles"
        }
      ]
    },
    {
      "id": "ecommerce_retail",
      "en": "E-commerce & Retail",
      "fr": "E-commerce et Commerce",
      "aliases": [
        "E-commerce / Vente en ligne",
        "E-commerce / Online sales",
        "Retail & e-commerce",
        "Commerce et e-commerce"
      ],
      "perspective": "Product discovery, online conversion, analytics, SEO and advertising.",
      "subcategories": [
        {
          "id": "online_stores",
          "en": "Online Stores",
          "fr": "Boutiques en ligne"
        },
        {
          "id": "fashion",
          "en": "Fashion",
          "fr": "Mode"
        },
        {
          "id": "electronics",
          "en": "Electronics",
          "fr": "\xC9lectronique"
        },
        {
          "id": "home_products",
          "en": "Home Products",
          "fr": "Produits pour la maison"
        },
        {
          "id": "specialty_retail",
          "en": "Specialty Retail",
          "fr": "Commerce sp\xE9cialis\xE9"
        }
      ]
    },
    {
      "id": "restaurants_cafes",
      "en": "Restaurants & Caf\xE9s",
      "fr": "Restaurants et Caf\xE9s",
      "aliases": [
        "Restaurant / Caf\xE9",
        "Restaurant / Cafe"
      ],
      "perspective": "Local discovery, menus, reservations, ordering and measurement.",
      "subcategories": [
        {
          "id": "restaurants",
          "en": "Restaurants",
          "fr": "Restaurants"
        },
        {
          "id": "cafes",
          "en": "Caf\xE9s",
          "fr": "Caf\xE9s"
        },
        {
          "id": "fast_food",
          "en": "Fast Food",
          "fr": "Restauration rapide"
        },
        {
          "id": "catering",
          "en": "Catering",
          "fr": "Traiteurs"
        },
        {
          "id": "bakeries",
          "en": "Bakeries",
          "fr": "Boulangeries"
        }
      ]
    },
    {
      "id": "beauty_wellness",
      "en": "Beauty & Wellness",
      "fr": "Beaut\xE9 et Bien-\xEAtre",
      "aliases": [
        "Fitness & wellness",
        "Sport et bien-\xEAtre"
      ],
      "perspective": "Appointments, memberships, local visibility and client follow-up.",
      "subcategories": [
        {
          "id": "beauty_salons",
          "en": "Beauty Salons",
          "fr": "Instituts de beaut\xE9"
        },
        {
          "id": "hair_salons",
          "en": "Hair Salons",
          "fr": "Salons de coiffure"
        },
        {
          "id": "spas",
          "en": "Spas",
          "fr": "Spas"
        },
        {
          "id": "fitness_centers",
          "en": "Fitness Centers",
          "fr": "Centres de fitness"
        },
        {
          "id": "wellness_studios",
          "en": "Wellness Studios",
          "fr": "Studios de bien-\xEAtre"
        }
      ]
    },
    {
      "id": "b2b_industry",
      "en": "B2B, Industry & Logistics",
      "fr": "B2B, Industrie et Logistique",
      "aliases": [],
      "perspective": "Professional credibility, quote requests, technical service pages, Google visibility and qualified B2B inquiries.",
      "subcategories": [
        {
          "id": "manufacturing",
          "en": "Manufacturing",
          "fr": "Fabrication"
        },
        {
          "id": "import_export",
          "en": "Import & Export",
          "fr": "Import et export"
        },
        {
          "id": "logistics",
          "en": "Logistics",
          "fr": "Logistique"
        },
        {
          "id": "wholesale",
          "en": "Wholesale",
          "fr": "Commerce de gros"
        },
        {
          "id": "industrial_services",
          "en": "Industrial Services",
          "fr": "Services industriels"
        }
      ]
    },
    {
      "id": "personal_brands",
      "en": "Personal Brands & Creators",
      "fr": "Marques Personnelles et Cr\xE9ateurs",
      "aliases": [
        "Marque personnelle",
        "Personal brand"
      ],
      "perspective": "Audience discovery, offers, enquiries, conversion and follow-up.",
      "subcategories": [
        {
          "id": "coaches",
          "en": "Coaches",
          "fr": "Coachs"
        },
        {
          "id": "consultants",
          "en": "Consultants",
          "fr": "Consultants"
        },
        {
          "id": "trainers",
          "en": "Trainers",
          "fr": "Formateurs"
        },
        {
          "id": "influencers",
          "en": "Influencers",
          "fr": "Influenceurs"
        },
        {
          "id": "content_creators",
          "en": "Content Creators",
          "fr": "Cr\xE9ateurs de contenu"
        }
      ]
    },
    {
      "id": "other",
      "en": "Other",
      "fr": "Autre",
      "aliases": [],
      "perspective": "Clarify the business model and audience before suggesting services.",
      "subcategories": [
        {
          "id": "general_unclassified",
          "en": "General / Unclassified",
          "fr": "G\xE9n\xE9ral / Non class\xE9"
        }
      ]
    }
  ];
  var NEEDS = [
    {
      "id": "website_development",
      "en": "Website Development",
      "fr": "Cr\xE9ation de site web"
    },
    {
      "id": "website_improvement",
      "en": "Website Improvement",
      "fr": "Am\xE9lioration de site web"
    },
    {
      "id": "landing_page",
      "en": "Landing Page",
      "fr": "Page de conversion"
    },
    {
      "id": "technical_seo",
      "en": "Technical SEO",
      "fr": "SEO technique"
    },
    {
      "id": "geo_ai_search_visibility",
      "en": "GEO / AI Search Visibility",
      "fr": "GEO / Visibilit\xE9 dans la recherche IA"
    },
    {
      "id": "google_business_local_seo",
      "en": "Google Business / Local SEO",
      "fr": "Google Business / SEO local"
    },
    {
      "id": "meta_ads",
      "en": "Meta Ads",
      "fr": "Publicit\xE9 Meta"
    },
    {
      "id": "google_ads",
      "en": "Google Ads",
      "fr": "Publicit\xE9 Google"
    },
    {
      "id": "lead_generation",
      "en": "Lead Generation",
      "fr": "G\xE9n\xE9ration de leads"
    },
    {
      "id": "crm_implementation",
      "en": "CRM Implementation",
      "fr": "Mise en place CRM"
    },
    {
      "id": "whatsapp_integration",
      "en": "WhatsApp Integration",
      "fr": "Int\xE9gration WhatsApp"
    },
    {
      "id": "marketing_automation",
      "en": "Marketing Automation",
      "fr": "Automatisation marketing"
    },
    {
      "id": "ai_automation",
      "en": "AI Automation",
      "fr": "Automatisation IA"
    },
    {
      "id": "conversion_optimization",
      "en": "Conversion Optimization",
      "fr": "Optimisation des conversions"
    },
    {
      "id": "website_security",
      "en": "Website Security",
      "fr": "S\xE9curit\xE9 du site web"
    },
    {
      "id": "analytics_tracking",
      "en": "Analytics & Tracking",
      "fr": "Analyse et suivi"
    }
  ];
  var normalize = (value) => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  var aliasMap = new Map(SECTORS.flatMap((s) => [s.id, s.en, s.fr, ...s.aliases].map((value) => [normalize(value), s.id])));
  var sectorId = (value) => aliasMap.get(normalize(value)) || null;
  var sectorLabel = (value, locale = "en") => SECTORS.find((s) => s.id === sectorId(value))?.[locale] || value || (locale === "fr" ? "Non class\xE9" : "Unclassified");
  var subcategories = (value) => SECTORS.find((s) => s.id === sectorId(value))?.subcategories || [];
  var legacyTypes = { "independent clinic": "aesthetic_centers", "dermatology practice": "dermatology", "laser treatment center": "aesthetic_centers", "medical aesthetic center": "aesthetic_centers", "dental practice": "dental_clinics", "dental clinic": "dental_clinics", "orthodontic practice": "dental_clinics", "private school": "private_schools", "training center": "professional_training_centers", "language school": "language_schools", "business school": "professional_training_centers" };
  var subcategoryId = (sector, value) => !value ? null : subcategories(sector).find((s) => [s.id, s.en, s.fr].some((v) => normalize(v) === normalize(value) || v === legacyTypes[normalize(value)]))?.id || null;
  var subcategoryLabel = (sector, value, locale = "en") => subcategories(sector).find((s) => s.id === subcategoryId(sector, value))?.[locale] || value || "";
  var needId = (value) => NEEDS.find((n) => [n.id, n.en, n.fr].some((v) => normalize(v) === normalize(value)))?.id || null;
  var needLabel = (id, locale = "en") => NEEDS.find((n) => n.id === id)?.[locale] || id;
  function classify(input = {}) {
    const raw = input.sectorId ?? input.businessSector ?? "";
    const id = sectorId(raw);
    const sub = subcategoryId(id, input.businessSubcategory);
    if (input.sectorId && !id) throw new Error("invalid_sector");
    if (input.businessSubcategory && !sub) throw new Error("invalid_subcategory");
    const values = input.marketingNeeds ?? [];
    if (!Array.isArray(values) || values.length > NEEDS.length || values.some((v) => !needId(v))) throw new Error("invalid_marketing_needs");
    return { sectorId: id, businessSubcategory: sub, marketingNeeds: [...new Set(values.map(needId))], classificationReview: Boolean(raw && !id) };
  }
  function perspective(value) {
    return `${SECTORS.find((s) => s.id === sectorId(value))?.perspective || "Clarify sector and business model."} These are research perspectives, not verified weaknesses. Distinguish verified issues with claim-specific URLs, unverified hypotheses, opportunities and recommended solutions. Recommendations require human review; never change lead status, priority or confirmed marketing needs automatically. Scores are advisory, not a probability of winning.`;
  }
  var DIMENSIONS = [
    { id: "technical", en: "Verified technical issues", fr: "Probl\xE8mes techniques v\xE9rifi\xE9s" },
    { id: "impact", en: "Business impact", fr: "Impact commercial" },
    { id: "fit", en: "Service fit", fr: "Ad\xE9quation des services" },
    { id: "evidence", en: "Evidence quality", fr: "Qualit\xE9 des preuves" },
    { id: "opportunity", en: "Commercial opportunity", fr: "Opportunit\xE9 commerciale" },
    { id: "readiness", en: "Contact readiness", fr: "Pr\xE9paration au contact" }
  ];
  function qualification(input) {
    if (input === null) return null;
    if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error("invalid_qualification");
    const scores = {};
    for (const { id } of DIMENSIONS) {
      const value = input.scores?.[id] ?? null;
      if (value !== null && (!Number.isInteger(value) || value < 0 || value > 4)) throw new Error("invalid_qualification_score");
      scores[id] = value;
    }
    const evidence = Array.isArray(input.evidence) ? input.evidence : [];
    if (evidence.length > 20 || evidence.some((e) => typeof e.claim !== "string" || !e.claim.trim() || e.claim.length > 1e3 || !/^https?:\/\/[^\s]+$/i.test(e.url || "") || e.url.length > 2e3)) throw new Error("invalid_qualification_evidence");
    if ((scores.technical > 0 || scores.evidence > 0) && !evidence.length) throw new Error("evidence_required");
    const review = input.review || "pending";
    if (!["pending", "reviewed", "overridden"].includes(review)) throw new Error("invalid_review");
    if (typeof (input.summary ?? "") !== "string" || (input.summary || "").length > 4e3) throw new Error("invalid_summary");
    const complete = Object.values(scores).every((v) => v !== null);
    return { version: 1, scores, score: complete ? Math.round(Object.values(scores).reduce((a, b) => a + b, 0) / 24 * 100) : null, summary: input.summary || "", evidence: evidence.map((e) => ({ claim: e.claim.trim(), url: e.url })), review, provenance: "human_review", assessedAt: (/* @__PURE__ */ new Date()).toISOString() };
  }
  function sectorAnalytics(leads, appointments) {
    const groups = new Map([...SECTORS.map((s) => [s.id, { sectorId: s.id, total: 0, high: 0, contacted: 0, appointments: 0, won: 0, statuses: {}, needs: {} }]), ["unclassified", { sectorId: "unclassified", total: 0, high: 0, contacted: 0, appointments: 0, won: 0, statuses: {}, needs: {} }]]);
    const byId = new Map(leads.map((l) => [l.id, l]));
    for (const l of leads) {
      const g = groups.get(l.sectorId || sectorId(l.businessSector) || "unclassified");
      g.total++;
      if (l.priority === "high") g.high++;
      if (l.status === "contacted") g.contacted++;
      if (l.status === "won") g.won++;
      g.statuses[l.status] = (g.statuses[l.status] || 0) + 1;
      for (const n of l.marketingNeeds || []) g.needs[n] = (g.needs[n] || 0) + 1;
    }
    for (const a of appointments) {
      const l = byId.get(a.leadId);
      if (l && a.status !== "cancelled") groups.get(l.sectorId || sectorId(l.businessSector) || "unclassified").appointments++;
    }
    return [...groups.values()].map((g) => ({ ...g, wonRate: g.total >= 5 ? g.won / g.total : null }));
  }
  return __toCommonJS(taxonomy_exports);
})();
