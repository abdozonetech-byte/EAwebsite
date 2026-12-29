// Static production build; does not deploy or access private services.
(async function buildPlaybook(){
  const fs=await import('node:fs'),path=await import('node:path');
  const {fileURLToPath}=await import('node:url');
  const {prompts:frenchPrompts}=await import('../assets/data/prompts.js');
  const {prompts:englishPrompts}=await import('../assets/data/prompts-en.js');
  const {registryFor,libraryBase}=await import('../assets/data/prompt-locales.js');
  const {englishMarkup}=await import('../assets/js/prompt-library-i18n.js');
  const {learningTopics:frenchTopics}=await import('../assets/data/prompt-learning.js');
  const {learningTopics:englishTopics}=await import('../assets/data/prompt-learning-en.js');
  const {escapeHTML:e,normalize,validateCatalog}=await import('../assets/js/prompt-library-core.js');
  const {card:renderCard,categoryName:categoryLabel,favoriteButton:renderFavorite}=await import('../assets/js/prompt-library-render.js');
  const {heroMarkup,catalogMarkup,learningMarkup}=await import('./prompt-library-layout.mjs');
  const {formatExample}=await import('./prompt-example-renderer.mjs');
  const root=fileURLToPath(new URL('../',import.meta.url)),origin='https://elboubakry.com',version='20261228-index',guideLastmod='2026-10-28';
  for(const language of ['en','fr']){
  const prompts=language==='fr'?frenchPrompts:englishPrompts,learningTopics=language==='fr'?frenchTopics:englishTopics;
  const {categories,models,levels}=registryFor(language),base=libraryBase(language);
  const card=(p,saved=false,query='')=>renderCard(p,saved,language);
  const categoryName=id=>categoryLabel(id,language),favoriteButton=p=>renderFavorite(p,false,language);
  const localRoute=route=>language==='fr'?route.replace(/^\/prompts\/(?!fr\/)/,'/prompts/fr/'):route;
  validateCatalog(prompts,categories,models);
  for(const c of categories)if(!prompts.some(p=>p.category===c.id))throw Error(`Empty category: ${c.id}`);
  const service=fs.readFileSync(path.join(root,'services/index.html'),'utf8');
  const header=service.match(/<a class="ea-shell-skip"[\s\S]*?<\/header>/)[0].replace('aria-current="page" ','').replace('class="ea-nav-icon-link" href="/prompts/"','aria-current="page" class="ea-nav-icon-link" href="/prompts/"');
  const footer=service.match(/<footer[\s\S]*?<\/footer>/)[0];
  const scriptJSON=value=>JSON.stringify(value).replace(/</g,'\\u003c');
  const list=items=>`<ul>${items.map(item=>`<li>${e(item)}</li>`).join('')}</ul>`;
  const options=items=>items.map(([key,label])=>`<option value="${e(key)}">${e(label)}</option>`).join('');
  const breadcrumbs=items=>({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items.map(([name,route],i)=>({'@type':'ListItem',position:i+1,name,item:origin+route}))});
  const formatDate=iso=>new Intl.DateTimeFormat(language==='fr'?'fr-FR':'en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(iso+'T00:00:00Z'));
  const updatedLabel=iso=>language==='fr'?`Mis à jour le ${formatDate(iso)}`:`Updated ${formatDate(iso)}`;
  function promptMetaDescription(p){
    const category=categoryName(p.category).toLocaleLowerCase(language==='fr'?'fr':'en');
    const tail=language==='fr'
      ?` Prompt IA ${category} : ${p.variables.length} variables, exemple illustratif et conseils pratiques.`
      :` AI prompt for ${category}: ${p.variables.length} variables, illustrative example and practical tips.`;
    const max=160;let baseText=p.description.trim().replace(/\s+/g,' ');
    if(!/[.!?…]$/.test(baseText))baseText+='.';
    if(baseText.length+tail.length>max){
      const budget=max-tail.length-1;let cut=baseText.slice(0,budget);
      const space=cut.lastIndexOf(' ');if(space>budget*0.6)cut=cut.slice(0,space);
      baseText=cut.replace(/[\s,;:.!?…-]+$/,'')+'…';
    }
    return baseText+tail;
  }
  function layout(route,title,description,content,schema){
    let html=`<!doctype html>
<html lang="fr"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)} | Elboubakry</title><meta name="description" content="${e(description)}">
<meta name="robots" content="index, follow, max-image-preview:large"><meta name="author" content="Elboubakry Abdessamad"><meta name="theme-color" content="#0b55ff">
<link rel="canonical" href="${origin+route}"><link rel="icon" href="/assets/images/logo-e-blue.png" type="image/png">
<meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(description)}"><meta property="og:url" content="${origin+route}"><meta property="og:type" content="website"><meta property="og:locale" content="fr_MA"><meta property="og:site_name" content="Elboubakry"><meta property="og:image" content="${origin}/assets/images/elboubakry-social-card.jpg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${e(title)}"><meta name="twitter:description" content="${e(description)}"><meta name="twitter:image" content="${origin}/assets/images/elboubakry-social-card.jpg">
 <link rel="stylesheet" href="/assets/css/elboubakry-global-shell.css?v=20261027-nav1"><link rel="stylesheet" href="/assets/css/site-languages.css?v=20261030-1"><link rel="stylesheet" href="/assets/css/prompt-library.css?v=${version}">
<script src="/assets/js/tracking-config.js?v=20260928-1"></script><script defer src="/assets/js/analytics.js?v=20261228-events"></script><script defer src="/assets/js/site-languages.js?v=20261030-1"></script><script defer src="/assets/js/elboubakry-global-shell.js?v=20261027-nav1"></script>
 <script type="module" src="/assets/js/prompt-library.js?v=${version}"></script><script type="application/ld+json">${scriptJSON(schema)}</script>
</head><body class="pl-page" data-pl-language="${language}">${header}<main id="main-content">${content}</main>${footer}
<div class="pl-toast" id="pl-status" role="status" aria-live="polite" aria-atomic="true"></div>
<dialog id="pl-copy-dialog" aria-labelledby="pl-copy-title"><h2 id="pl-copy-title">Copie manuelle</h2><p>La copie automatique est indisponible. Sélectionnez le texte et utilisez votre commande de copie.</p><textarea id="pl-copy-fallback" readonly aria-label="Texte à copier" rows="10"></textarea><form method="dialog"><button class="pl-button" type="submit">Fermer</button></form></dialog>
</body></html>\n`;
    if(language==='en')html=englishMarkup(html).replace('<html lang="fr">','<html lang="en">').replace('content="fr_MA"','content="en_US"').replaceAll('"inLanguage":"fr"','"inLanguage":"en"');
    else html=html.replace(/\/prompts\/(?!fr\/)/g,'/prompts/fr/');
    const suffix=route.replace(/^\/prompts\//,''),en='/prompts/'+suffix,fr='/prompts/fr/'+suffix;
    const alternates=`<link rel="alternate" hreflang="en" href="${origin+en}"><link rel="alternate" hreflang="fr" href="${origin+fr}"><link rel="alternate" hreflang="x-default" href="${origin+en}">`;
    const siteLanguages=`<nav class="ea-language-switch" data-language="${language}" aria-label="${language==='fr'?'Langue du site':'Website language'}"><a data-pl-language-link="fr" href="${fr}" lang="fr" hreflang="fr"${language==='fr'?' aria-current="page"':''} title="Français">FR <span class="ea-language-name">Français</span></a><a data-pl-language-link="en" href="${en}" lang="en" hreflang="en"${language==='en'?' aria-current="page"':''} title="English">EN <span class="ea-language-name">English</span></a></nav>`;
    if(/<nav class="ea-language-switch"[\s\S]*?<\/nav>/.test(html))html=html.replace(/<nav class="ea-language-switch"[\s\S]*?<\/nav>/,siteLanguages);
    else html=html.replace('</header>',`<!-- core-language-switch:start --><div class="ea-language-row"><div class="ea-container"><div class="ea-language-control"><svg class="ea-language-globe" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a17 17 0 0 1 0 18 17 17 0 0 1 0-18Z"/></svg>${siteLanguages}</div></div></div><!-- core-language-switch:end --></header>`);
    return html.replace('</head>',alternates+'</head>');
  }
  const creator=`<section class="pl-author"><span class="pl-eyebrow">Created & Curated by</span><h2>Elboubakry Abdessamad</h2><p>Une collection centrée sur les applications pratiques de l’IA, du marketing digital, de l’automatisation et du développement web.</p><strong>DIGITAL MARKETING × AI AUTOMATION</strong><div><a href="/about-elboubakry-abdessamad">Profil</a><a href="/services/">Services</a><a href="/insights/">Guides</a><a href="/#contact">Contact</a></div></section>`;
  const index=prompts.map(p=>{
    const {id,slug,title,description,category,subcategory,tags,difficulty,compatibleModels,examplePreview,updatedAt,sourceType,provenance}=p;
    const searchText=[...new Set(normalize([title,description,category,categoryName(category),subcategory,...tags,p.sourceType==='imported'?'community prompts.chat':'',provenance.sourceTitle||'',p.prompt,...p.useCases,...compatibleModels.flatMap(m=>[m,models[m]])].join(' ')).split(/\s+/))].join(' ');
    return {id,slug,title,description,category,subcategory,tags,difficulty,compatibleModels,examplePreview,updatedAt,sourceType,sourceTitle:provenance.sourceTitle||null,promptPreview:p.prompt.slice(0,230)+'…',searchText};
  });
  const detailsDir=path.join(root,'assets/data/prompt-details',language);fs.mkdirSync(detailsDir,{recursive:true});
  for(const p of prompts)fs.writeFileSync(path.join(detailsDir,p.slug+'.json'),JSON.stringify(p)+'\n');
  fs.writeFileSync(path.join(root,`assets/data/prompt-index-${language}.js`),'// Generated by build:prompts. Full bodies are loaded only on demand.\nexport const prompts='+JSON.stringify(index)+';\n');
  const intro=heroMarkup({language,prompts,categories});
  const directory=`<section class="pl-container pl-directory"><details><summary>Explorer les ${prompts.length} prompts par catégorie</summary><div class="pl-directory-grid">${categories.map(c=>`<section><h2>${e(c.label)}</h2><ul>${prompts.filter(p=>p.category===c.id).map(p=>`<li><a href="/prompts/${p.slug}/">${e(p.title)}</a></li>`).join('')}</ul></section>`).join('')}</div></details>${creator}<p class="pl-source-note">${language==='fr'?`${prompts.filter(p=>p.sourceType==='imported'||p.provenance?.license==='CC0-1.0').length} prompts inspirés ou adaptés de prompts.chat (CC0), avec leur source et leur portée sur chaque fiche. Aucun classement de performance.`:`${prompts.filter(p=>p.sourceType==='imported'||p.provenance?.license==='CC0-1.0').length} prompts inspired by or adapted from prompts.chat (CC0), with their source and scope on each detail page. Not ranked by measured performance.`}</p></section>`;
  const catalog=`${intro}${catalogMarkup({language,prompts,categories,models,levels,categoryName,card,escapeHTML:e})}${learningMarkup(language)}${directory}`;
  function write(route,html){if(language==='fr')route=route.replace(/^prompts(?=\/|$)/,'prompts/fr');const file=path.join(root,route,'index.html');fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,html);}
  const indexTitle=language==='fr'?`Bibliothèque de Prompts IA — ${prompts.length} prompts professionnels`:`AI Prompt Library — ${prompts.length} Professional Prompts`;
  const indexDescription=language==='fr'?`${prompts.length} prompts IA en ${categories.length} catégories : marketing, développement, automatisation, design, SEO et plus. Exemples illustratifs, variables et copie gratuite.`:`${prompts.length} AI prompts across ${categories.length} categories: marketing, development, automation, design, SEO and more. Illustrative examples, editable variables and free use.`;
  write('prompts',layout('/prompts/',indexTitle,indexDescription,catalog,[{'@context':'https://schema.org','@type':'CollectionPage','@id':origin+'/prompts/#page',url:origin+'/prompts/',name:'ELBOUBAKRY AI PROMPT LIBRARY',inLanguage:'fr',creator:{'@id':origin+'/#person'},isPartOf:{'@id':origin+'/#website'},mainEntity:{'@type':'ItemList',numberOfItems:prompts.length,itemListElement:prompts.map((p,i)=>({'@type':'ListItem',position:i+1,name:p.title,url:origin+'/prompts/'+p.slug+'/'}))}},breadcrumbs([['Accueil','/'],['Prompts IA','/prompts/']])]));
  for(const p of prompts){
    const route='/prompts/'+p.slug+'/';
    const sample=p.workedExample;
    const sampleAction=sample?`<div class="pl-sample"><button type="button" hidden class="pl-button" id="pl-load-example" data-inputs="${e(JSON.stringify(sample.inputs))}">${language==='fr'?'Essayer avec des données fictives':'Try sample inputs'}</button><p class="pl-note">${language==='fr'?'Seuls les champs vides seront remplis.':'Only empty fields will be filled.'} ${e(sample.check)}</p></div>`:'';
    const related=p.relatedPromptIds.map(id=>prompts.find(q=>q.id===id));
    const adaptedCC0=p.sourceType==='revised'&&p.provenance?.license==='CC0-1.0';
    const source=p.sourceType==='imported'
      ?(language==='fr'?'prompts.chat · CC0 — adaptation éditoriale':'prompts.chat · CC0 — editorial adaptation')
      :adaptedCC0
        ?(language==='fr'?'Adaptation éditoriale d’un prompt prompts.chat (CC0)':'Editorial adaptation of a prompts.chat prompt (CC0)')
        :p.sourceType==='revised'
          ?(language==='fr'?'Contenu du dépôt préservé et enrichi':'Preserved and enriched repository content')
          :(language==='fr'?'Contenu original rédigé pour cette bibliothèque':'Original content authored for this library');
    const metaDescription=promptMetaDescription(p);
    const cc0Source=p.sourceType==='imported'||adaptedCC0;
    const cc0Url='https://creativecommons.org/publicdomain/zero/1.0/';
    let provenanceDetail='';
    if(p.sourceType==='imported'){
      provenanceDetail=`<p><a href="${e(p.provenance.sourceUrl)}" target="_blank" rel="noopener noreferrer">${e(p.provenance.sourceTitle)} · prompts.chat ↗</a> · <a href="${cc0Url}" target="_blank" rel="noopener noreferrer">CC0 1.0</a></p><p>${e(p.provenance.adaptation)}${p.provenance.contributor?` · ${language==='fr'?'Contributeur':'Contributor'} : ${e(p.provenance.contributor)}`:''}</p>`;
    }else if(adaptedCC0){
      provenanceDetail=`<p><a href="${e(p.provenance.sourceUrl)}" target="_blank" rel="noopener noreferrer">${language==='fr'?'Source prompts.chat':'prompts.chat source'} ↗</a> · <a href="${cc0Url}" target="_blank" rel="noopener noreferrer">CC0 1.0</a></p><p>${e(p.provenance.origin)}${p.provenance.revisionScope?` — ${e(p.provenance.revisionScope)}`:''}</p>`;
    }
    const resourceSchema={'@context':'https://schema.org','@type':'LearningResource','@id':origin+route+'#resource',url:origin+route,name:p.title,description:p.description,inLanguage:'fr',dateModified:p.updatedAt,isAccessibleForFree:true,learningResourceType:'Prompt et exemple illustratif',educationalLevel:levels[p.difficulty],text:p.prompt,keywords:p.tags,creator:{'@id':origin+'/#person',name:'Elboubakry Abdessamad'},isPartOf:{'@id':origin+'/prompts/#page'},...(cc0Source?{license:cc0Url,isBasedOn:p.provenance.sourceUrl}:{})};
    const content=`<div class="pl-container" data-prompt-id="${p.id}"><nav class="pl-breadcrumb" aria-label="Fil d’Ariane"><a href="/">Accueil</a><span aria-hidden="true">/</span><a href="/prompts/">Prompts IA</a><span aria-hidden="true">/</span><span>${e(p.title)}</span></nav>
<a class="pl-back-results" id="pl-back-results" href="/prompts/">← Retour aux résultats</a>
 <header class="pl-detail-heading"><div><a class="pl-category" data-pl-category-link="${e(p.category)}" href="/prompts/">${e(categoryName(p.category))}</a><h1>${e(p.title)}</h1><p>${e(p.description)}</p><div class="pl-detail-meta">${e(levels[p.difficulty])} · ${p.variables.length} variables · ${e(p.subcategory)} · ${e(updatedLabel(p.updatedAt))}</div></div>${favoriteButton(p)}</header>
<div class="pl-compatibility"><strong>Outils suggérés par capacités :</strong> ${p.compatibleModels.map(m=>e(models[m])).join(' · ')}<small>Aucun test de modèle ni résultat garanti. Les accès, outils et autorisations doivent être disponibles.</small></div>
<div class="pl-detail-panels"><section class="pl-panel" aria-labelledby="pl-prompt-heading"><header><span class="pl-eyebrow">01 — AI Prompt</span><h2 id="pl-prompt-heading">Définissez votre contexte.</h2></header><details class="pl-original" open><summary>Prompt original</summary><pre id="pl-original">${e(p.prompt)}</pre></details>
<div class="pl-editor"><h3>Personnaliser les variables</h3><p class="pl-note">Ne saisissez pas d’informations sensibles. Un champ vide conserve son emplacement.</p>${sampleAction}<div class="pl-variable-grid">${p.variables.map((v,i)=>`<label for="pl-var-${i}">${e(v.replaceAll('_',' '))}<input id="pl-var-${i}" data-variable="${e(v)}" type="text" maxlength="2000" autocomplete="off" placeholder="Votre contexte…"></label>`).join('')}</div><button class="pl-text-link" type="button" id="pl-reset-variables">Réinitialiser les variables</button><h3>Aperçu personnalisé</h3><p id="pl-variable-status" class="pl-note" role="status" aria-live="polite">${p.variables.length} variables à compléter</p><pre id="pl-customized">${e(p.prompt)}</pre><div class="pl-panel-actions"><button class="pl-button pl-primary" type="button" id="pl-copy-customized">Copier la version personnalisée</button><button class="pl-button" type="button" data-copy="${p.id}">Copier l’original</button></div></div><details class="pl-usage" open><summary>Comment l’utiliser</summary>${list(p.howToUse)}</details><noscript>Le texte reste sélectionnable. Activez JavaScript pour personnaliser et copier.</noscript></section>
<section class="pl-panel pl-output-panel" aria-labelledby="pl-example-heading"><header><span class="pl-eyebrow">02 — Example Result</span><h2 id="pl-example-heading">Un exemple concret à examiner.</h2></header><div class="pl-illustrative">Exemple rédigé à titre illustratif. Non testé avec un modèle IA ; ce n’est pas un résultat garanti. Il ne change pas avec vos variables.</div><div class="pl-example-rich">${formatExample(p.exampleResult)}</div><script type="application/json" id="pl-example-data">${scriptJSON(p.exampleResult)}</script><button class="pl-button" type="button" id="pl-copy-example">Copier l’exemple</button></section></div>
<section class="pl-detail-notes"><div><h2>Ce que vous obtenez</h2><p>${e(p.accomplishes)}</p><h3>Quand l’utiliser</h3>${list(p.useCases)}</div><div><h2>Conseils professionnels</h2>${list(p.proTips)}</div><div><h2>Erreurs à éviter</h2>${list(p.commonMistakes)}</div></section><aside class="pl-provenance"><strong>Provenance :</strong> ${source}.${provenanceDetail} Exemple illustratif, aucune vérification de modèle revendiquée.<p>Variables non sauvegardées ; favoris conservés uniquement sur votre appareil. <a href="/prompts/guide/">Apprendre à évaluer une réponse ↗</a></p></aside>
<section class="pl-related" aria-labelledby="pl-related-title"><div class="pl-section-heading"><h2 id="pl-related-title">Prompts complémentaires</h2><a href="/prompts/">Toute la bibliothèque ↗</a></div><div class="pl-grid">${related.map(q=>card(q)).join('')}</div></section>${creator}</div>`;
    write('prompts/'+p.slug,layout(route,p.title+' — Prompt IA & exemple',metaDescription,content,[resourceSchema,breadcrumbs([['Accueil','/'],['Prompts IA','/prompts/'],[p.title,route]])]));
  }
  const guide=`<article class="pl-container pl-guide"><nav class="pl-breadcrumb" aria-label="Fil d’Ariane"><a href="/">Accueil</a><span>/</span><a href="/prompts/">Prompts IA</a><span>/</span><span>Guide</span></nav><span class="pl-eyebrow">THE PROMPT ENGINEERING PLAYBOOK</span><h1>Le guide pratique du prompt engineering</h1><p class="pl-guide-intro">Une méthode pour demander, préciser, comparer et vérifier. Sans promesse de réponse infaillible ni classement universel des modèles.</p><nav class="pl-guide-toc" aria-label="Sommaire du guide"><ol>${learningTopics.map((t,i)=>`<li><a href="#etape-${i+1}">${e(t[0])}</a></li>`).join('')}</ol></nav>${learningTopics.map((t,i)=>`<section id="etape-${i+1}"><span class="pl-eyebrow">${String(i+1).padStart(2,'0')} / Méthode</span><h2>${e(t[0])}</h2><p>${e(t[1])}</p><a class="pl-text-link" href="/prompts/${t[2]}/">Essayer un prompt associé ↗</a></section>`).join('')}${creator}</article>`;
  write('prompts/guide',layout('/prompts/guide/','Guide du prompt engineering — Contexte, variables et vérification','Apprenez à cadrer une tâche IA, utiliser les variables, préciser un format et vérifier les réponses. Guide pratique par Elboubakry Abdessamad.',guide,[{'@context':'https://schema.org','@type':'LearningResource',url:origin+'/prompts/guide/',name:'Guide pratique du prompt engineering',inLanguage:'fr',dateModified:guideLastmod,isAccessibleForFree:true,creator:{'@id':origin+'/#person'}},breadcrumbs([['Accueil','/'],['Prompts IA','/prompts/'],['Guide','/prompts/guide/']])]));
  const routes=['/prompts/','/prompts/guide/',...prompts.map(p=>'/prompts/'+p.slug+'/')].map(localRoute);
  const updatedDates=new Map(prompts.map(p=>['/prompts/'+p.slug+'/',p.updatedAt]));
  const latestUpdatedAt=prompts.reduce((latest,p)=>p.updatedAt>latest?p.updatedAt:latest,'2026-10-28');
  const lastmodFor=route=>{
    if(route==='/prompts/'||route==='/prompts/fr/')return latestUpdatedAt;
    if(/\/guide\/$/.test(route))return guideLastmod;
    return updatedDates.get(route.replace(/^\/prompts\/fr\//,'/prompts/'))||guideLastmod;
  };
  let sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
  for(const route of routes){
    const loc=`<loc>${origin}${route}</loc>`,lastmod=lastmodFor(route);
    if(!sitemap.includes(loc))sitemap=sitemap.replace('</urlset>',`<url>${loc}<lastmod>${lastmod}</lastmod></url>\n</urlset>`);
    else{const start=sitemap.indexOf(loc),end=sitemap.indexOf('</url>',start);const entry=sitemap.slice(start,end).replace(/<lastmod>[^<]+<\/lastmod>/,`<lastmod>${lastmod}</lastmod>`);sitemap=sitemap.slice(0,start)+entry+sitemap.slice(end);}
  }
  fs.writeFileSync(path.join(root,'sitemap.xml'),sitemap);
  let redirects=fs.readFileSync(path.join(root,'_redirects'),'utf8');
  for(const route of routes.filter(r=>r!=='/prompts/')){const source=route.slice(0,-1);if(!redirects.includes(source+'  '))redirects+=`\n${source}  ${route}  301`;}
  fs.writeFileSync(path.join(root,'_redirects'),redirects.trimEnd()+'\n');
  console.log(`Built ${language}: ${prompts.length} prompts, ${categories.length} categories, ${routes.length} static pages.`);
  }
})();
