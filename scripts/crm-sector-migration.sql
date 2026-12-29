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
-- TAXONOMY_SEEDS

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
