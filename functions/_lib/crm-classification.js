import {SECTORS, NEEDS, classify, sectorId, sectorLabel, qualification} from '../../crm/shared/taxonomy.mjs';
export function classificationFields(body, partial=false) {
 const data={};
 const has=k=>Object.prototype.hasOwnProperty.call(body||{},k);
 if (has('sectorId') || has('businessSector') || has('businessSubcategory')) {
  const c=classify(body);
  if (body.sectorId && body.businessSector && sectorId(body.businessSector) !== c.sectorId) throw new Error('sector_label_mismatch');
  if (!partial || has('sectorId') || has('businessSector')) data.sector_id=c.sectorId;
  if (has('sectorId') && c.sectorId && !has('businessSector')) data.business_sector=sectorLabel(c.sectorId);
  if (!partial || has('businessSubcategory') || has('sectorId') || has('businessSector')) data.business_subcategory=c.businessSubcategory;
 }
 if (has('marketingNeeds')) data.marketing_needs=classify({marketingNeeds:body.marketingNeeds}).marketingNeeds;
 if (has('qualification')) data.qualification=qualification(body.qualification);
 return data;
}
export function classificationFilters(params, search, key='sector') {
 const value=params.get(key);
 if (value && value!=='all') {
  const id=sectorId(value);
  if(value==='unclassified') search.sector_id='is.null';
  else if(id) search.sector_id=`eq.${id}`;
  else search.business_sector=`eq.${String(value).slice(0,160)}`;
 }
 const sub=params.get('subcategory');
 if(sub && sub!=='all') {
  if (!SECTORS.some(s=>s.subcategories.some(c=>c.id===sub))) throw new Error('invalid_subcategory');
  search.business_subcategory=`eq.${sub}`;
 }
 const need=params.get('need');
 if(need && need!=='all') {
  if(!NEEDS.some(n=>n.id===need)) throw new Error('invalid_marketing_need');
  search.marketing_needs=`cs.{${need}}`;
 }
 return search;
}
