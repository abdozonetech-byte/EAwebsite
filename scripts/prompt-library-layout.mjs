import {icon} from '../assets/js/prompt-library-icons.js';

const copy=(language,fr,en)=>language==='fr'?fr:en;
const options=items=>items.map(([key,label])=>`<option value="${key}">${label}</option>`).join('');

export function heroMarkup({language,prompts,categories}) {
  const text=(fr,en)=>copy(language,fr,en);
  return `<section class="pl-hero pl-container">
    <div class="pl-hero-copy">
      <span class="pl-eyebrow">AI RESOURCES / THE PROMPT ENGINEERING PLAYBOOK</span>
      <h1>${text('De meilleurs','Better')} <span>${text('prompts.','prompts.')}</span><br>${text('De meilleurs résultats.','Better results.')}</h1>
      <p>${text(`Explorez ${prompts.length} prompts pratiques pour le marketing, le développement, l’automatisation, le design et le business.`,`Explore ${prompts.length} practical prompts for marketing, development, automation, design and business.`)}</p>
      <div class="pl-hero-meta" aria-label="${text('Statistiques de la bibliothèque','Library statistics')}">
        <div class="pl-stat">${icon('layers')}<span><strong>${prompts.length}</strong><span>${text('Prompts','Prompts')}</span></span></div>
        <div class="pl-stat">${icon('design')}<span><strong>${categories.length}</strong><span>${text('Catégories','Categories')}</span></span></div>
        <div class="pl-stat">${icon('star')}<span><strong>${text('Gratuit','Free to use')}</strong><span>${text('Sans inscription','No account required')}</span></span></div>
      </div>
    </div>
    <div class="pl-hero-art" aria-hidden="true">
      <span class="pl-art-spark pl-art-spark-one">✦</span><span class="pl-art-spark pl-art-spark-two">✦</span>
      <span class="pl-art-corner pl-art-corner-top"></span><span class="pl-art-corner pl-art-corner-bottom"></span>
      <div class="pl-art-sheet pl-art-sheet-back"></div><div class="pl-art-sheet pl-art-sheet-mid"></div>
      <div class="pl-art-prompt"><div class="pl-art-prompt-head"><span class="pl-art-icon">${icon('prompt')}</span><strong>AI Prompt</strong><span class="pl-art-more">•••</span></div><span class="pl-art-line pl-art-line-long"></span><span class="pl-art-line pl-art-line-mid"></span><span class="pl-art-line pl-art-line-short"></span></div>
      <div class="pl-art-models"><span>ChatGPT</span><span>Claude</span><span>Gemini</span></div>
    </div>
  </section>`;
}

export function catalogMarkup({language,prompts,categories,models,levels,categoryName,card,escapeHTML}) {
  const text=(fr,en)=>copy(language,fr,en);
  const count=category=>prompts.filter(prompt=>prompt.category===category.id).length;
  const allCategory=`<button class="pl-category-chip is-all" type="button" data-category="" aria-pressed="true">${icon('layers')}<span>${text('Tous les prompts','All prompts')}</span><b>${prompts.length}</b></button>`;
  const chips=categories.map(category=>`<button class="pl-category-chip" type="button" data-category="${escapeHTML(category.id)}" aria-pressed="false">${icon(category.id)}<span>${escapeHTML(category.label)}</span><b>${count(category)}</b></button>`).join('');
  const filterCategories=`<button class="pl-filter-category" type="button" data-category="" aria-pressed="true"><span class="pl-check" aria-hidden="true"></span><span>${text('Toutes les catégories','All categories')}</span><b>${prompts.length}</b></button>${categories.map(category=>`<button class="pl-filter-category" type="button" data-category="${escapeHTML(category.id)}" aria-pressed="false"><span class="pl-check" aria-hidden="true"></span><span>${escapeHTML(category.label)}</span><b>${count(category)}</b></button>`).join('')}`;
  const topicOptions=[...new Set(prompts.flatMap(prompt=>prompt.tags))].sort((a,b)=>a.localeCompare(b,language));
  const filterNote=text('Suggestions fondées sur les capacités déclarées, sans test de modèle revendiqué.','Compatibility suggestions are not model test results.');
  return `<section class="pl-discovery pl-container" data-library aria-label="${text('Explorer la bibliothèque','Explore the library')}">
    <form class="pl-search-bar" id="pl-search-form" role="search">
      <label class="pl-search" for="pl-search">${icon('search')}<input id="pl-search" type="search" maxlength="200" placeholder="${text('Rechercher un prompt, un cas d’usage ou un outil IA…','Search prompts, use cases, or AI tools…')}" aria-label="${text('Rechercher dans les prompts','Search prompts')}" autocomplete="off"><kbd aria-hidden="true">/</kbd></label>
      <button class="pl-button pl-clear-search" type="button" id="pl-clear-search" hidden>${text('Effacer','Clear')}</button>
      <button class="pl-button pl-search-submit" type="submit">${icon('search')}${text('Rechercher','Search')}</button>
    </form>
    <nav class="pl-category-chips" aria-label="${text('Parcourir les catégories','Browse categories')}">${allCategory}${chips}</nav>
    <div class="pl-library-layout">
      <button class="pl-filter-scrim" id="pl-filter-scrim" type="button" aria-label="${text('Fermer les filtres','Close filters')}" hidden></button>
      <aside class="pl-filters" id="pl-filters" aria-label="${text('Filtres des prompts','Prompt filters')}" aria-labelledby="pl-filter-title">
        <div class="pl-filter-header"><h2 id="pl-filter-title">${icon('filters')}${text('Filtres','Filters')}</h2><button class="pl-filter-close" id="pl-close-filters" type="button" aria-label="${text('Fermer les filtres','Close filters')}">×</button></div>
        <div class="pl-filter-group"><h3>${text('Catégories','Categories')}</h3><div class="pl-filter-categories">${filterCategories}</div></div>
        <label class="pl-select-filter">${text('Compatible avec','Compatible with')}<select id="pl-model"><option value="">${text('Tous les outils IA','All AI tools')}</option>${options(Object.entries(models))}</select></label>
        <label class="pl-select-filter">${text('Niveau','Skill level')}<select id="pl-level"><option value="">${text('Tous les niveaux','All levels')}</option>${options(Object.entries(levels))}</select></label>
        <label class="pl-select-filter">${text('Thème','Topic')}<select id="pl-tag"><option value="">${text('Tous les thèmes','All topics')}</option>${options(topicOptions.map(topic=>[topic,topic]))}</select></label>
        <button class="pl-favorites-filter" type="button" id="pl-favorites" aria-pressed="false">${icon('star')}<span>${text('Favoris uniquement','Favorites only')}</span><span class="pl-switch" aria-hidden="true"></span></button>
        <button class="pl-reset-filter" type="button" id="pl-reset">${icon('reset')}<span>${text('Effacer les filtres','Clear filters')}</span></button>
        <button class="pl-button pl-mobile-results" type="button" id="pl-view-results">${text('Afficher les résultats','Show results')}</button>
        <p class="pl-filter-note">${filterNote}</p>
      </aside>
      <section class="pl-results" aria-labelledby="pl-catalog-title">
        <div class="pl-results-header"><div><h2 id="pl-catalog-title">${text('Tous les prompts','All prompts')}</h2><p id="pl-results-count" role="status" aria-live="polite">${prompts.length} ${text('prompts disponibles','prompts available')}</p></div><button class="pl-button pl-open-filters" type="button" id="pl-open-filters" aria-controls="pl-filters" aria-expanded="false">${icon('filters')}${text('Filtres','Filters')}<span id="pl-active-filter-count"></span></button><label class="pl-sort-filter">${text('Trier par','Sort by')}<select id="pl-sort">${options([['recommended',text('Sélection éditoriale','Recommended')],['updated',text('Mise à jour récente','Recently updated')],['alpha',text('Ordre alphabétique','Alphabetical')],['difficulty',text('Niveau de compétence','Skill level')]])}</select></label></div>
        <div class="pl-grid" id="pl-grid">${prompts.slice(0,9).map(prompt=>card(prompt)).join('')}</div><nav id="pl-pagination" class="pl-pagination" aria-label="${text('Pagination des prompts','Prompt pagination')}"></nav>
        <noscript><p>${text('Les filtres et la copie nécessitent JavaScript. Tous les prompts restent accessibles dans le répertoire ci-dessous.','Filters and copying require JavaScript. All prompts remain available in the directory below.')}</p></noscript>
      </section>
    </div>
  </section>`;
}

export function learningMarkup(language) {
  const text=(fr,en)=>copy(language,fr,en);
  return `<section class="pl-learning-banner pl-container"><div class="pl-guide-icon">${icon('book')}</div><div class="pl-guide-title"><h2>${text('Nouveau dans les prompts ?','New to prompting?')}</h2><strong>${text('Commencez par notre guide en 3 étapes.','Start with our 3-step guide.')}</strong></div><p>${text('Les fondamentaux, les bonnes pratiques et une méthode simple pour écrire de meilleurs prompts.','Learn the fundamentals, best practices and a simple framework for writing effective prompts.')}</p><a href="/prompts/guide/">${text('Lire le guide','Read the guide')} <span aria-hidden="true">→</span></a></section>`;
}
