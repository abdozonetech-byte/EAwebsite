(() => {
  "use strict";
  // Curated major-city choices, not a complete geocoder or a Maps data feed.
  const cities = {
    MA: ["Casablanca", "Rabat", "Marrakech", "Tanger", "Agadir", "Fès", "Meknès", "Oujda", "Tétouan", "Kénitra", "El Jadida", "Salé", "Mohammedia", "Safi", "Nador", "Béni Mellal", "Ouarzazate", "Essaouira", "Laâyoune", "Dakhla"],
    DZ: ["Alger", "Oran", "Constantine"], TN: ["Tunis", "Sfax", "Sousse"], EG: ["Cairo", "Alexandria", "Giza"],
    FR: ["Paris", "Lyon", "Marseille", "Toulouse", "Bordeaux", "Nice", "Lille"], ES: ["Madrid", "Barcelona", "Valencia", "Sevilla"], PT: ["Lisboa", "Porto", "Faro"],
    GB: ["London", "Manchester", "Birmingham", "Edinburgh"], US: ["New York", "Los Angeles", "Chicago", "Miami", "Houston"], CA: ["Toronto", "Montréal", "Vancouver", "Ottawa"],
    AE: ["Dubai", "Abu Dhabi", "Sharjah"], SA: ["Riyadh", "Jeddah", "Dammam"], QA: ["Doha", "Al Rayyan", "Al Wakrah"], BE: ["Bruxelles", "Antwerpen", "Liège"],
    CH: ["Zürich", "Genève", "Lausanne", "Bern"], DE: ["Berlin", "Hamburg", "München", "Frankfurt"], IT: ["Roma", "Milano", "Napoli"], NL: ["Amsterdam", "Rotterdam", "Den Haag"],
    SN: ["Dakar", "Thiès", "Saint-Louis"], CI: ["Abidjan", "Bouaké", "Yamoussoukro"], MR: ["Nouakchott", "Nouadhibou"], TR: ["İstanbul", "Ankara", "İzmir"],
    IN: ["Mumbai", "Delhi", "Bengaluru"], CN: ["Beijing", "Shanghai", "Guangzhou"], JP: ["Tokyo", "Osaka", "Kyoto"], AU: ["Sydney", "Melbourne", "Brisbane"],
    BR: ["São Paulo", "Rio de Janeiro", "Brasília"], ZA: ["Johannesburg", "Cape Town", "Durban"],
  };
  const areas = {
    "MA:Casablanca": ["Maârif", "Anfa", "Bourgogne", "Gauthier", "Racine", "Aïn Diab", "Sidi Maârouf", "Oasis", "Californie", "Centre-ville"],
    "MA:Rabat": ["Agdal", "Hay Riad", "Hassan", "Souissi", "Océan"],
    "MA:Marrakech": ["Guéliz", "Hivernage", "Médina", "Palmeraie"],
    "MA:Tanger": ["Malabata", "Iberia", "Marshan", "Centre-ville"],
    "MA:Agadir": ["Talborjt", "Founty", "Dakhla", "Hay Mohammadi"],
    "MA:Fès": ["Ville Nouvelle", "Fès el Bali", "Fès Jdid"],
  };
  const categories = CrmTaxonomy.SECTORS.map(s => [s.id, s.fr, s.en]);
  const types = Object.fromEntries(CrmTaxonomy.SECTORS.map(s => [s.id, s.subcategories.map(c => [c.id, c.fr, c.en])]));
  const keywords = [["booking", "Prise de rendez-vous"], ["local business", "Entreprise locale"], ["online sales", "Vente en ligne"], ["training", "Formation"], ["laser", "Laser"], ["consultation", "Consultation"], ["delivery", "Livraison"], ["B2B", "B2B"]];
  window.CrmDiscoveryOptions = { cities, areas, categories, types, keywords };
})();
