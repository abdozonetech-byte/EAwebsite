import {registryFor,libraryBase} from '../data/prompt-locales.js?v=20261225-p5';
import {text} from './prompt-library-i18n.js?v=20261225-p5';
import { escapeHTML as e } from './prompt-library-core.js?v=20261225-p5';
import {icon} from './prompt-library-icons.js?v=20261225-p5';
export const categoryName = (id,language='en') => registryFor(language).categories.find(c=>c.id===id)?.label||id;
export const favoriteButton = (p,saved=false,language='en') => `<button type="button" class="pl-favorite" data-favorite="${p.id}" aria-pressed="${saved}" aria-label="${language==='fr'?(saved?'Retirer des favoris :':'Ajouter aux favoris :'):(saved?'Remove from favourites:':'Add to favourites:')} ${e(p.title)}">${icon('star')}</button>`;
export function card(p,saved=false,language='en') {
  const {models,levels}=registryFor(language),base=libraryBase(language),t=value=>text(value,language);
  const href=`${base}${p.slug}/`;
  const compatible=p.compatibleModels.filter(m=>m!=='general'),preview=p.promptPreview||p.prompt;
  return `<article class="pl-card">
  <div class="pl-card-top"><span class="pl-category-badge">${icon(p.category)}<span>${e(categoryName(p.category,language))}</span></span>${favoriteButton(p,saved,language)}</div>
  <h3><a data-pl-detail href="${e(href)}">${e(p.title)}</a></h3>
  <p class="pl-description">${e(p.description)}</p>
  <div class="pl-card-prompt-preview"><span aria-hidden="true">›</span><p>${e(preview)}</p></div>
  <div class="pl-card-meta"><span class="pl-level">${e(levels[p.difficulty])}</span><div class="pl-model-badges">${(compatible.length?compatible:['general']).map(model=>`<span class="pl-model-badge">${e(models[model])}</span>`).join('')}</div></div>
  <div class="pl-card-actions"><button type="button" class="pl-button pl-primary" data-copy="${p.id}">${icon('copy')}<span data-copy-label>${t("Copier le prompt")}</span></button><a data-pl-detail class="pl-preview-link" href="${e(href)}">${t("Prévisualiser ↗")}</a></div>
  </article>`;
}
