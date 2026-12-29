import {registryFor,libraryBase} from '../data/prompt-locales.js?v=20261228-index';
import { readState,stateQuery,filterPrompts,customize,readFavorites,saveFavorites,copyText,extractVariables,savePromptReturn,readPromptReturn,requestPromptReturn,consumePromptReturn } from './prompt-library-core.js?v=20261228-index';
import { card,categoryName } from './prompt-library-render.js?v=20261228-index';
const language=document.documentElement.lang==='fr'?'fr':'en',base=libraryBase(language),choose=(en,fr)=>language==='fr'?fr:en;
const {categories,models}=registryFor(language);
const $=id=>document.getElementById(id),catalog=document.querySelector('[data-library]');
// The static search form is already usable while the larger locale index downloads.
const search=$('pl-search'),searchForm=$('pl-search-form');
let searchSubmitted=false;
function queueSearch(event){event.preventDefault();searchSubmitted=true;}
if(catalog){
  searchForm.addEventListener('submit',queueSearch);
  document.addEventListener('keydown',event=>{
    if(event.key==='/'&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&!event.target.closest('input,textarea,select,[contenteditable="true"]')){
      event.preventDefault();
      search.focus();
    }
  });
}
const {prompts}=await import('../data/prompt-index-'+language+'.js?v=20261229').catch(error=>{
  const status=$('pl-results-count')||$('pl-status');
  if(status){
    status.textContent=choose('Could not load the prompt index. Reload the page to try again.','Impossible de charger les prompts. Rechargez la page pour réessayer.');
    status.classList.add('is-visible');
  }
  searchForm?.removeEventListener('submit',queueSearch);
  throw error;
});
searchForm?.removeEventListener('submit',queueSearch);
function syncLanguageLinks(){document.querySelectorAll('[data-pl-language-link]').forEach(link=>{link.search='';});}
const menu=document.querySelector('[data-shell-menu]');function menuLabel(){if(menu&&language==='en')menu.setAttribute('aria-label',menu.getAttribute('aria-expanded')==='true'?'Close menu':'Open menu');}menuLabel();menu?.addEventListener('click',menuLabel);window.addEventListener('resize',menuLabel);
let storage;try{storage=window.localStorage;}catch{storage=null;}
let returnStorage;try{returnStorage=window.sessionStorage;}catch{returnStorage=null;}
let favorites=readFavorites(storage,prompts),state=readState(location.search,prompts),statusTimer;
if(catalog){const restored=consumePromptReturn(returnStorage,base);if(restored){const url=new URL(restored,location.origin);if(url.pathname===base){state=readState(url.search,prompts);history.replaceState(null,'',base+stateQuery(state));}}}
function notify(text){clearTimeout(statusTimer);const node=$('pl-status');node.textContent=text;node.classList.add('is-visible');statusTimer=setTimeout(()=>node.classList.remove('is-visible'),5000);}
function syncFavorites(){document.querySelectorAll('[data-favorite]').forEach(button=>{const p=prompts.find(p=>p.id===button.dataset.favorite),saved=favorites.includes(p.id);button.setAttribute('aria-pressed',String(saved));button.setAttribute('aria-label',`${choose(saved?'Remove from favourites:':'Add to favourites:',saved?'Retirer des favoris :':'Ajouter aux favoris :')} ${p.title}`);button.classList.toggle('is-saved',saved);});if($('pl-favorite-count'))$('pl-favorite-count').textContent=favorites.length;}
function syncControls(){
  $('pl-search').value=state.q;for(const key of ['model','level','tag','sort'])$(`pl-${key}`).value=state[key];
  document.querySelectorAll('button[data-category]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.category===state.category)));
  $('pl-favorites').setAttribute('aria-pressed',String(state.fav));$('pl-clear-search').hidden=!state.q;
}
function render(updateURL=false){
  const found=filterPrompts(prompts,state,favorites,Object.fromEntries(categories.map(c=>[c.id,c.label])),models),size=9,pages=Math.max(1,Math.ceil(found.length/size));state.page=Math.min(state.page,pages);
   $('pl-grid').innerHTML=found.length?found.slice((state.page-1)*size,state.page*size).map(p=>card(p,favorites.includes(p.id),language)).join(''):`<div class="pl-empty"><h3>${state.fav?choose('No matching favourites.','Pas de favori correspondant.'):choose('No matching prompts.','Aucun prompt correspondant.')}</h3><p>${state.fav?choose('Save a prompt using its star, or broaden your filters.','Ajoutez un prompt avec l’étoile, ou élargissez vos filtres.'):choose('Try another keyword or remove a filter.','Essayez un autre mot-clé ou retirez un filtre.')}</p><button type="button" class="pl-button" data-reset>${choose('Show all prompts','Afficher tous les prompts')}</button></div>`;
  $('pl-catalog-title').textContent=state.fav?choose('Your favourites','Vos favoris'):state.category?categoryName(state.category,language):choose('All prompts','Tous les prompts');
  $('pl-results-count').textContent=`${found.length} ${choose('result','résultat')}${found.length!==1?'s':''} ${choose('from','sur')} ${prompts.length} prompts${pages>1?` · Page ${state.page}/${pages}`:''}`;
  $('pl-pagination').innerHTML=pages>1?`${state.page>1?`<button type="button" class="pl-button" data-page="${state.page-1}" aria-label="${choose('Previous page','Page précédente')}">← ${choose('Previous','Précédent')}</button>`:''}<label>Page <select id="pl-page-select" aria-label="${choose('Go to page','Aller à la page')}">${Array.from({length:pages},(_,i)=>`<option value="${i+1}"${i+1===state.page?' selected':''}>${i+1} / ${pages}</option>`).join('')}</select></label>${state.page<pages?`<button type="button" class="pl-button" data-page="${state.page+1}" aria-label="${choose('Next page','Page suivante')}">${choose('Next','Suivant')} →</button>`:''}`:'';
  $('pl-active-filter-count').textContent=[state.q,state.category,state.model,state.level,state.tag,state.fav?'favorites':''].filter(Boolean).length||'';
  syncControls();syncFavorites();if(updateURL)history.replaceState(null,'',location.pathname+stateQuery(state));syncLanguageLinks();
  document.querySelector('meta[name="robots"]').content=stateQuery(state)?'noindex, follow':'index, follow, max-image-preview:large';
}
const filterDrawer=$('pl-filters'),filterScrim=$('pl-filter-scrim'),openFilters=$('pl-open-filters'),closeFilters=$('pl-close-filters'),mobileFilters=matchMedia('(max-width:760px)');
let filterDrawerOpen=false;
function setFilterDrawer(open,returnFocus=true){
  if(!catalog||!mobileFilters.matches)return;
  filterDrawerOpen=open;
  filterDrawer.classList.toggle('is-open',open);
  filterDrawer.setAttribute('aria-hidden',String(!open));
  if(open){filterDrawer.setAttribute('role','dialog');filterDrawer.setAttribute('aria-modal','true');filterDrawer.removeAttribute('inert');}
  else{filterDrawer.removeAttribute('role');filterDrawer.removeAttribute('aria-modal');filterDrawer.setAttribute('inert','');}
  filterScrim.hidden=!open;openFilters.setAttribute('aria-expanded',String(open));
  document.documentElement.classList.toggle('pl-filter-open',open);
  if(open)requestAnimationFrame(()=>{if(filterDrawerOpen)closeFilters.focus();});else if(returnFocus)openFilters.focus();
}
function syncFilterDrawerMode(){
  if(!catalog)return;
  if(mobileFilters.matches){
    filterDrawer.setAttribute('aria-hidden',String(!filterDrawerOpen));
    if(!filterDrawerOpen)filterDrawer.setAttribute('inert','');
  }else{
    filterDrawerOpen=false;
    filterDrawer.classList.remove('is-open');
    filterDrawer.removeAttribute('aria-hidden');filterDrawer.removeAttribute('inert');
    filterDrawer.removeAttribute('role');filterDrawer.removeAttribute('aria-modal');
    filterScrim.hidden=true;document.documentElement.classList.remove('pl-filter-open');
    openFilters.setAttribute('aria-expanded','false');
  }
}
function announceResults(){$('pl-catalog-title').setAttribute('tabindex','-1');$('pl-catalog-title').focus({preventScroll:true});$('pl-catalog-title').scrollIntoView({block:'start'});}
if(catalog){
  openFilters.addEventListener('click',()=>setFilterDrawer(true));
  closeFilters.addEventListener('click',()=>setFilterDrawer(false));
  filterScrim.addEventListener('click',()=>setFilterDrawer(false,false));
}
mobileFilters.addEventListener('change',syncFilterDrawerMode);
syncFilterDrawerMode();
// Values stay in the editor. Report only registry metadata after a successful action.
function recordPrompt(action, item, variant) {
  if (!item) return;
  window.trackEvent?.(action, {prompt_id:item.id, prompt_category:item.category, language, variant});
}
async function copy(text,button,item=prompt){
  const label=button.querySelector('[data-copy-label]'),originalLabel=label?.textContent||button.textContent;
  const setLabel=value=>{if(label)label.textContent=value;else button.textContent=value;};
  const done=await copyText(text,{clipboard:navigator.clipboard,document,restoreFocus:()=>button.focus({preventScroll:true})});
  if(done){
    const variant=button.id==='pl-copy-example'?'example':button.id==='pl-copy-customized'&&text!==item.prompt?'customized':'original';
    recordPrompt('prompt_copy',item,variant);
    notify(choose("Text copied. Review it before use.","Texte copié. Vérifiez-le avant utilisation."));button.classList.add('pl-copied');setTimeout(()=>button.classList.remove('pl-copied'),1400);}
  else{const dialog=$('pl-copy-dialog');$('pl-copy-fallback').value=text;dialog.showModal();$('pl-copy-fallback').focus();$('pl-copy-fallback').select();notify(choose("Automatic copying is unavailable. The text is ready for manual copy.","Copie automatique indisponible. Le texte est prêt pour une copie manuelle."));}
  setLabel(originalLabel);
}
const detail=document.querySelector('[data-prompt-id]');
const original=detail?$('pl-original').textContent:'';
const prompt=detail?{...prompts.find(p=>p.id===detail.dataset.promptId),prompt:original,variables:extractVariables(original),exampleResult:JSON.parse($('pl-example-data').textContent)}:null;
const fullPromptCache=new Map();
async function fullPrompt(id){
  if(prompt?.id===id)return prompt;
  if(!prompts.some(p=>p.id===id))throw new Error(choose("Prompt not found.","Prompt introuvable."));
  if(!fullPromptCache.has(id))fullPromptCache.set(id,(async()=>{
    const response=await fetch(`/assets/data/prompt-details/${language}/${encodeURIComponent(id)}.json?v=20261229`,{credentials:'omit'});
    if(!response.ok)throw new Error(choose("Unable to load the prompt. Open its detail page to read and copy the text.","Chargement impossible. Ouvrez la page de détail pour lire et copier le texte."));
    const data=await response.json();if(data.id!==id||typeof data.prompt!=='string')throw new Error(choose("Invalid content.","Contenu invalide."));return data;
  })().catch(error=>{fullPromptCache.delete(id);throw error;}));
  return fullPromptCache.get(id);
}
if(detail){
 const params=new URLSearchParams(location.search),legacyReturn=params.get('from');
 if(legacyReturn){savePromptReturn(returnStorage,legacyReturn,base);history.replaceState(null,'',location.pathname+location.hash);}
 $('pl-back-results').href=base;
}
document.addEventListener('click',event=>{
 const languageLink=event.target.closest('a[data-pl-language-link]');
 if(languageLink&&catalog&&languageLink.dataset.plLanguageLink!==language){
  const target=languageLink.dataset.plLanguageLink,targetBase=libraryBase(target),next={...state,tag:'',page:1};
  savePromptReturn(returnStorage,`${targetBase}${stateQuery(next)}`,targetBase);
  requestPromptReturn(returnStorage,targetBase);
 }
 const detailLink=event.target.closest('a[data-pl-detail]');
 if(catalog&&detailLink)savePromptReturn(returnStorage,location.pathname+stateQuery(state),base);
 const backLink=event.target.closest('#pl-back-results');
 if(detail&&backLink)requestPromptReturn(returnStorage,base);
 const categoryLink=event.target.closest('a[data-pl-category-link]');
 if(detail&&categoryLink){
  const category=categoryLink.dataset.plCategoryLink;
  savePromptReturn(returnStorage,`${base}?category=${encodeURIComponent(category)}`,base);
  requestPromptReturn(returnStorage,base);
 }
});
let values={};
if (prompt) {
  const fields = [...document.querySelectorAll('[data-variable]')].map(input => {
    // A single-line control silently removes paragraph breaks from pasted drafts.
    const field=document.createElement('textarea');
    for (const name of ['id','data-variable','maxlength','autocomplete','placeholder']) {
      field.setAttribute(name,input.getAttribute(name));
    }
    field.rows=2;
    field.value=input.value;
    values[field.dataset.variable]=field.value;
    input.replaceWith(field);
    return field;
  });
  const sample=$('pl-load-example');
  if (sample) {
    const inputs=JSON.parse(sample.dataset.inputs);
    sample.hidden=false;
    sample.addEventListener('click',()=>{
      const empty=fields.filter(field=>!field.value.trim());
      if (!empty.length) {
        notify(choose('All fields contain text. Clear a field to try the sample.','Tous les champs sont remplis. Videz un champ pour essayer l’exemple.'));
        return;
      }
      for (const field of empty) {
        const key=field.dataset.variable;
        field.value=values[key]=inputs[key];
        field.setSelectionRange(0,0);
        field.scrollTop=0;
      }
      updateCustomized();
      clearTimeout(statusTimer);
      $('pl-status').classList.remove('is-visible');
      empty[0].focus();
      recordPrompt('prompt_sample_use',prompt,'sample');
    });
  }
}
function updateCustomized(){const complete=prompt.variables.filter(key=>String(values[key]||'').trim()).length;$('pl-customized').textContent=customize(prompt.prompt,values);$('pl-variable-status').textContent=`${complete}/${prompt.variables.length} ${choose('variables completed','variables complétées')}${complete<prompt.variables.length?choose(' · Empty fields retain their placeholders.',' · Les champs vides conservent leur emplacement.'):''}`;}
document.addEventListener('click',async event=>{
  const button=event.target.closest('button');if(!button)return;
  if(button.hasAttribute('data-copy')){button.disabled=true;const label=button.querySelector('[data-copy-label]'),oldLabel=label?.textContent||button.textContent,setLabel=value=>{if(label)label.textContent=value;else button.textContent=value;};setLabel(choose('Loading…','Chargement…'));try{const p=await fullPrompt(button.dataset.copy);setLabel(oldLabel);button.disabled=false;await copy(p.prompt,button,p);}catch(error){notify(error.message);}finally{setLabel(oldLabel);button.disabled=false;}return;}
  if(button.hasAttribute('data-favorite')){const id=button.dataset.favorite;if(!prompts.some(p=>p.id===id))return;favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];const saved=saveFavorites(storage,favorites);if(catalog&&state.fav){render();$('pl-favorites').focus({preventScroll:true});}else syncFavorites();notify(saved?choose("Favourites updated on this device.","Favoris mis à jour sur cet appareil."):choose("Storage unavailable: favourites last only for this visit.","Stockage indisponible : favoris conservés seulement pour cette visite."));return;}
  if(catalog){
    if(button.hasAttribute('data-category')){state.category=button.dataset.category;state.page=1;render(true);}
    if(button.id==='pl-favorites'){state.fav=!state.fav;state.page=1;render(true);}
    if(button.id==='pl-clear-search'){state.q='';state.page=1;render(true);$('pl-search').focus();}
    if(button.id==='pl-reset'||button.hasAttribute('data-reset')){state=readState('',prompts);render(true);if(button.hasAttribute('data-reset'))$('pl-search').focus();}
    if(button.id==='pl-view-results'){setFilterDrawer(false,false);announceResults();}
    if(button.hasAttribute('data-page')){state.page=Number(button.dataset.page);render(true);$('pl-catalog-title').setAttribute('tabindex','-1');$('pl-catalog-title').focus({preventScroll:true});$('pl-catalog-title').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
  }
  if(prompt){
    if(button.id==='pl-copy-customized')await copy(customize(prompt.prompt,values),button);
    if(button.id==='pl-copy-example')await copy(prompt.exampleResult,button);
    if(button.id==='pl-reset-variables'){values={};document.querySelectorAll('[data-variable]').forEach(input=>input.value='');updateCustomized();notify(choose("Variables reset. The original prompt is unchanged.","Variables réinitialisées. Le prompt original est inchangé."));}
  }
});
let inputTimer;
document.querySelector('#pl-search-form')?.addEventListener('submit',event=>{event.preventDefault();clearTimeout(inputTimer);state.q=$('pl-search').value.slice(0,200);state.page=1;render(true);announceResults();});
document.addEventListener('input',event=>{if(catalog&&event.target.id==='pl-search'){clearTimeout(inputTimer);state.q=event.target.value;state.page=1;inputTimer=setTimeout(()=>render(true),100);}if(prompt&&event.target.hasAttribute('data-variable')){values[event.target.dataset.variable]=event.target.value;updateCustomized();}});
document.addEventListener('change',event=>{if(catalog){for(const key of ['model','level','tag','sort'])if(event.target.id===`pl-${key}`){state[key]=event.target.value;state.page=1;render(true);}if(event.target.id==='pl-page-select'){state.page=Number(event.target.value);render(true);$('pl-catalog-title').setAttribute('tabindex','-1');$('pl-catalog-title').focus({preventScroll:true});$('pl-catalog-title').scrollIntoView({block:'start'});}}});
window.addEventListener('popstate',()=>{if(catalog){clearTimeout(inputTimer);state=readState(location.search,prompts);render();}});
window.addEventListener('storage',()=>{favorites=readFavorites(storage,prompts);if(catalog)render();else syncFavorites();});
document.addEventListener('keydown',event=>{
 if(filterDrawerOpen&&event.key==='Escape'){event.preventDefault();setFilterDrawer(false);return;}
 if(filterDrawerOpen&&event.key==='Tab'){
  const focusable=[...filterDrawer.querySelectorAll('button:not([disabled]),select,input,a[href]')].filter(node=>!node.hidden&&node.offsetParent!==null);
  const first=focusable[0],last=focusable.at(-1);
  if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
  else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
 }

 const menu=document.querySelector('[data-shell-menu]');if(event.key==='Escape'&&menu?.getAttribute('aria-expanded')==='true'){menu.click();menu.focus();}
});
if(catalog){
  const typed=Boolean(search.value||searchSubmitted);
  if(typed){state.q=search.value.slice(0,200);state.page=1;}
  render(typed);
  if(searchSubmitted)announceResults();
}
syncFavorites();syncLanguageLinks();if(prompt)updateCustomized();
