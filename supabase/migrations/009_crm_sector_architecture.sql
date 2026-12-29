begin;
create table if not exists public.crm_sectors(id text primary key,label_en text not null,label_fr text not null);
create table if not exists public.crm_subcategories(sector_id text references public.crm_sectors(id),id text,label_en text not null,label_fr text not null,primary key(sector_id,id));
create table if not exists public.crm_sector_aliases(alias text primary key,sector_id text not null references public.crm_sectors(id));
create table if not exists public.crm_marketing_needs(id text primary key,label_en text not null,label_fr text not null);
alter table public.crm_sectors enable row level security;
alter table public.crm_subcategories enable row level security;
alter table public.crm_sector_aliases enable row level security;
alter table public.crm_marketing_needs enable row level security;
revoke all on public.crm_sectors,public.crm_subcategories,public.crm_sector_aliases,public.crm_marketing_needs from anon,authenticated;
grant select on public.crm_sectors,public.crm_subcategories,public.crm_sector_aliases,public.crm_marketing_needs to service_role;
-- GENERATED from crm/shared/taxonomy.mjs. Do not edit seeds manually.
insert into public.crm_sectors(id,label_en,label_fr) values
('aesthetic_clinics','Aesthetic & Dermatology Clinics','Cliniques Esthétiques et Dermatologiques'),
('real_estate','Real Estate','Immobilier'),
('schools_training','Schools & Training','Écoles et Formation'),
('healthcare','Healthcare & Medical Practices','Santé et Cabinets Médicaux'),
('hotels_tourism','Hotels & Tourism','Hôtels et Tourisme'),
('construction','Construction & Home Services','BTP et Services à Domicile'),
('professional_services','Professional Services','Services Professionnels'),
('automotive','Automotive','Automobile'),
('ecommerce_retail','E-commerce & Retail','E-commerce et Commerce'),
('restaurants_cafes','Restaurants & Cafés','Restaurants et Cafés'),
('beauty_wellness','Beauty & Wellness','Beauté et Bien-être'),
('b2b_industry','B2B, Industry & Logistics','B2B, Industrie et Logistique'),
('personal_brands','Personal Brands & Creators','Marques Personnelles et Créateurs'),
('other','Other','Autre')
on conflict(id) do update set label_en=excluded.label_en,label_fr=excluded.label_fr;
insert into public.crm_subcategories(sector_id,id,label_en,label_fr) values
('aesthetic_clinics','dermatology','Dermatology','Dermatologie'),
('aesthetic_clinics','aesthetic_medicine','Aesthetic Medicine','Médecine esthétique'),
('aesthetic_clinics','cosmetic_surgery','Cosmetic Surgery','Chirurgie esthétique'),
('aesthetic_clinics','dental_aesthetics','Dental Aesthetics','Esthétique dentaire'),
('aesthetic_clinics','aesthetic_centers','Aesthetic Centers','Centres esthétiques'),
('real_estate','real_estate_agencies','Real Estate Agencies','Agences immobilières'),
('real_estate','property_developers','Property Developers','Promoteurs immobiliers'),
('real_estate','property_management','Property Management','Gestion immobilière'),
('real_estate','luxury_real_estate','Luxury Real Estate','Immobilier de luxe'),
('real_estate','rental_agencies','Rental Agencies','Agences de location'),
('schools_training','private_schools','Private Schools','Écoles privées'),
('schools_training','professional_training_centers','Professional Training Centers','Centres de formation professionnelle'),
('schools_training','universities','Universities','Universités'),
('schools_training','language_schools','Language Schools','Écoles de langues'),
('schools_training','online_training','Online Training','Formation en ligne'),
('healthcare','medical_clinics','Medical Clinics','Cliniques médicales'),
('healthcare','dental_clinics','Dental Clinics','Cliniques dentaires'),
('healthcare','specialist_doctors','Specialist Doctors','Médecins spécialistes'),
('healthcare','diagnostic_centers','Diagnostic Centers','Centres de diagnostic'),
('healthcare','physiotherapy','Physiotherapy','Kinésithérapie'),
('hotels_tourism','hotels','Hotels','Hôtels'),
('hotels_tourism','riads_guesthouses','Riads & Guesthouses','Riads et maisons d’hôtes'),
('hotels_tourism','travel_agencies','Travel Agencies','Agences de voyages'),
('hotels_tourism','tour_operators','Tour Operators','Voyagistes'),
('hotels_tourism','tourism_experiences','Tourism Experiences','Expériences touristiques'),
('construction','construction_companies','Construction Companies','Entreprises de construction'),
('construction','architects','Architects','Architectes'),
('construction','interior_design','Interior Design','Décoration intérieure'),
('construction','renovation','Renovation','Rénovation'),
('construction','home_maintenance','Home Maintenance','Entretien à domicile'),
('professional_services','law_firms','Law Firms','Cabinets d’avocats'),
('professional_services','accounting','Accounting','Comptabilité'),
('professional_services','consulting','Consulting','Conseil'),
('professional_services','recruitment','Recruitment','Recrutement'),
('professional_services','business_advisory','Business Advisory','Conseil aux entreprises'),
('automotive','car_dealerships','Car Dealerships','Concessionnaires'),
('automotive','car_rentals','Car Rentals','Location de voitures'),
('automotive','auto_repair','Auto Repair','Réparation automobile'),
('automotive','auto_detailing','Auto Detailing','Esthétique automobile'),
('automotive','automotive_services','Automotive Services','Services automobiles'),
('ecommerce_retail','online_stores','Online Stores','Boutiques en ligne'),
('ecommerce_retail','fashion','Fashion','Mode'),
('ecommerce_retail','electronics','Electronics','Électronique'),
('ecommerce_retail','home_products','Home Products','Produits pour la maison'),
('ecommerce_retail','specialty_retail','Specialty Retail','Commerce spécialisé'),
('restaurants_cafes','restaurants','Restaurants','Restaurants'),
('restaurants_cafes','cafes','Cafés','Cafés'),
('restaurants_cafes','fast_food','Fast Food','Restauration rapide'),
('restaurants_cafes','catering','Catering','Traiteurs'),
('restaurants_cafes','bakeries','Bakeries','Boulangeries'),
('beauty_wellness','beauty_salons','Beauty Salons','Instituts de beauté'),
('beauty_wellness','hair_salons','Hair Salons','Salons de coiffure'),
('beauty_wellness','spas','Spas','Spas'),
('beauty_wellness','fitness_centers','Fitness Centers','Centres de fitness'),
('beauty_wellness','wellness_studios','Wellness Studios','Studios de bien-être'),
('b2b_industry','manufacturing','Manufacturing','Fabrication'),
('b2b_industry','import_export','Import & Export','Import et export'),
('b2b_industry','logistics','Logistics','Logistique'),
('b2b_industry','wholesale','Wholesale','Commerce de gros'),
('b2b_industry','industrial_services','Industrial Services','Services industriels'),
('personal_brands','coaches','Coaches','Coachs'),
('personal_brands','consultants','Consultants','Consultants'),
('personal_brands','trainers','Trainers','Formateurs'),
('personal_brands','influencers','Influencers','Influenceurs'),
('personal_brands','content_creators','Content Creators','Créateurs de contenu'),
('other','general_unclassified','General / Unclassified','Général / Non classé')
on conflict(sector_id,id) do update set label_en=excluded.label_en,label_fr=excluded.label_fr;
insert into public.crm_sector_aliases(alias,sector_id) values
('aesthetic clinics','aesthetic_clinics'),
('aesthetic dermatology clinics','aesthetic_clinics'),
('cliniques esthetiques et dermatologiques','aesthetic_clinics'),
('aesthetic clinic','aesthetic_clinics'),
('esthetic clinic','aesthetic_clinics'),
('cliniques esthetiques','aesthetic_clinics'),
('real estate','real_estate'),
('immobilier','real_estate'),
('schools training','schools_training'),
('ecoles et formation','schools_training'),
('education formation','schools_training'),
('education training','schools_training'),
('healthcare','healthcare'),
('healthcare medical practices','healthcare'),
('sante et cabinets medicaux','healthcare'),
('sante cabinet medical','healthcare'),
('healthcare medical practice','healthcare'),
('dental clinics','healthcare'),
('cabinets dentaires','healthcare'),
('hotels tourism','hotels_tourism'),
('hotels et tourisme','hotels_tourism'),
('construction','construction'),
('construction home services','construction'),
('btp et services a domicile','construction'),
('professional services','professional_services'),
('services professionnels','professional_services'),
('automotive','automotive'),
('automobile','automotive'),
('ecommerce retail','ecommerce_retail'),
('e commerce retail','ecommerce_retail'),
('e commerce et commerce','ecommerce_retail'),
('e commerce vente en ligne','ecommerce_retail'),
('e commerce online sales','ecommerce_retail'),
('retail e commerce','ecommerce_retail'),
('commerce et e commerce','ecommerce_retail'),
('restaurants cafes','restaurants_cafes'),
('restaurants et cafes','restaurants_cafes'),
('restaurant cafe','restaurants_cafes'),
('beauty wellness','beauty_wellness'),
('beaute et bien etre','beauty_wellness'),
('fitness wellness','beauty_wellness'),
('sport et bien etre','beauty_wellness'),
('b2b industry','b2b_industry'),
('b2b industry logistics','b2b_industry'),
('b2b industrie et logistique','b2b_industry'),
('personal brands','personal_brands'),
('personal brands creators','personal_brands'),
('marques personnelles et createurs','personal_brands'),
('marque personnelle','personal_brands'),
('personal brand','personal_brands'),
('other','other'),
('autre','other')
on conflict(alias) do update set sector_id=excluded.sector_id;
insert into public.crm_marketing_needs(id,label_en,label_fr) values
('website_development','Website Development','Création de site web'),
('website_improvement','Website Improvement','Amélioration de site web'),
('landing_page','Landing Page','Page de conversion'),
('technical_seo','Technical SEO','SEO technique'),
('geo_ai_search_visibility','GEO / AI Search Visibility','GEO / Visibilité dans la recherche IA'),
('google_business_local_seo','Google Business / Local SEO','Google Business / SEO local'),
('meta_ads','Meta Ads','Publicité Meta'),
('google_ads','Google Ads','Publicité Google'),
('lead_generation','Lead Generation','Génération de leads'),
('crm_implementation','CRM Implementation','Mise en place CRM'),
('whatsapp_integration','WhatsApp Integration','Intégration WhatsApp'),
('marketing_automation','Marketing Automation','Automatisation marketing'),
('ai_automation','AI Automation','Automatisation IA'),
('conversion_optimization','Conversion Optimization','Optimisation des conversions'),
('website_security','Website Security','Sécurité du site web'),
('analytics_tracking','Analytics & Tracking','Analyse et suivi')
on conflict(id) do update set label_en=excluded.label_en,label_fr=excluded.label_fr;


-- Preserve existing overview column positions, dependencies and grants.
do $$
declare definition text;
begin
 if not exists(select 1 from information_schema.columns where table_schema='public' and table_name='leads' and column_name='sector_id') then
  definition := regexp_replace(pg_get_viewdef('public.lead_intelligence_overview'::regclass,true), ';\s*$', '');
  alter table public.leads
   add column sector_id text references public.crm_sectors(id),
   add column business_subcategory text,
   add column marketing_needs text[] not null default '{}',
   add column classification_review boolean not null default false,
   add column classification_search text not null default '',
   add column qualification jsonb,
   add constraint leads_subcategory_parent check(business_subcategory is null or sector_id is not null),
   add constraint leads_subcategory_fk foreign key(sector_id,business_subcategory) references public.crm_subcategories(sector_id,id),
   add constraint leads_qualification_object check(qualification is null or jsonb_typeof(qualification)='object');
  execute 'create or replace view public.lead_intelligence_overview with (security_invoker=true) as select previous.*, classification.sector_id,classification.business_subcategory,classification.marketing_needs,classification.classification_review,classification.classification_search,classification.qualification from (' || definition || ') previous join public.leads classification on classification.id=previous.id';
 end if;
end $$;

-- Fixed transliteration mirrors JS normalize; unknown values are retained verbatim.
create or replace function public.crm_normalize_sector(value text) returns text language sql immutable as $$
 select trim(regexp_replace(lower(translate(coalesce(value,''),'ÀÂÄÁÃÅàâäáãåÈÉÊËèéêëÌÍÎÏìíîïÒÓÔÖÕòóôöõÙÚÛÜùúûüÇçÑñ','AAAAAAaaaaaaEEEEeeeeIIIIiiiiOOOOOoooooUUUUuuuuCcNn')),'[^a-z0-9]+',' ','g'));
$$;
create or replace function public.crm_classify_lead() returns trigger language plpgsql set search_path=public,pg_temp as $$
declare normalized_id text; labels text; sublabels text; needlabels text;
begin
 if TG_OP='INSERT' then
  if new.sector_id is null then select sector_id into normalized_id from public.crm_sector_aliases where alias=public.crm_normalize_sector(new.business_sector); new.sector_id:=normalized_id; end if;
 elsif new.business_sector is distinct from old.business_sector and new.sector_id is not distinct from old.sector_id then
  select sector_id into normalized_id from public.crm_sector_aliases where alias=public.crm_normalize_sector(new.business_sector);
  new.sector_id:=normalized_id;
  if new.sector_id is distinct from old.sector_id then new.business_subcategory:=null; end if;
 end if;
 new.classification_review:=new.sector_id is null and nullif(trim(new.business_sector),'') is not null;
 if exists(select 1 from unnest(new.marketing_needs) n where not exists(select 1 from public.crm_marketing_needs m where m.id=n)) then raise exception 'Invalid marketing need' using errcode='23514'; end if;
 new.marketing_needs:=array(select distinct n from unnest(new.marketing_needs) n order by n);
 select label_en||' '||label_fr into labels from public.crm_sectors where id=new.sector_id;
 select label_en||' '||label_fr into sublabels from public.crm_subcategories where sector_id=new.sector_id and id=new.business_subcategory;
 select string_agg(label_en||' '||label_fr,' ') into needlabels from public.crm_marketing_needs where id=any(new.marketing_needs);
 new.classification_search:=concat_ws(' ',new.business_sector,new.sector_id,labels,new.business_subcategory,sublabels,needlabels);
 return new;
end $$;
drop trigger if exists leads_classification on public.leads;
create trigger leads_classification before insert or update of business_sector,sector_id,business_subcategory,marketing_needs on public.leads for each row execute function public.crm_classify_lead();

-- Initial backfill only: original text, UUIDs, contact data, lifecycle and relations stay intact.
-- Temporarily disable ONLY the timestamp trigger inside this transaction to preserve historical updated_at.
alter table public.leads disable trigger leads_set_updated_at;
update public.leads l set sector_id=a.sector_id from public.crm_sector_aliases a where l.sector_id is null and public.crm_normalize_sector(l.business_sector)=a.alias;
update public.leads set business_sector=business_sector where classification_search='';
alter table public.leads enable trigger leads_set_updated_at;
create index if not exists leads_sector_subcategory_idx on public.leads(sector_id,business_subcategory);
create index if not exists leads_marketing_needs_idx on public.leads using gin(marketing_needs);
revoke all on public.lead_intelligence_overview from anon,authenticated;
grant select on public.lead_intelligence_overview to service_role;
notify pgrst,'reload schema';
commit;
