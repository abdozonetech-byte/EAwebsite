/**
 * Elboubakry first-party tracking layer.
 * Preserves GA4, Meta Pixel, UTM attribution and conversion events while loading
 * third-party network scripts after the critical render.
 */
(function () {
  'use strict';
  // Public production pages only; previews and private workspaces aren't prospects.
  if(!/^(www\.)?elboubakry\.com$/i.test(window.location.hostname)||/^\/(?:crm|admin|api)(?:\/|$)/i.test(window.location.pathname)||window.__elboubakryTrackingStarted)return;
  window.__elboubakryTrackingStarted=true;
  var config = window.ELBOUBAKRY_TRACKING || {};
  var GA_MEASUREMENT_ID = config.GA4_MEASUREMENT_ID || 'G-XXXXXXXXXX';
  var META_PIXEL_ID = config.META_PIXEL_ID || 'PASTE_META_PIXEL_ID_HERE';
  var ENABLE_GA4 = config.ENABLE_GA4 !== false;
  var isLibrary = window.location.pathname.indexOf('/prompts/')===0;
  // Avoid automatic pixel collection of searches or editable prompt content.
  var ENABLE_META_PIXEL = config.ENABLE_META_PIXEL !== false && !isLibrary;
  var IMPORTANT_INTERNAL_PATHS = ['/#contact','/#expertises','/#confiance','/reserver-diagnostic/','/en/diagnostic/','/about-elboubakry-abdessamad','/insights/','/en/guides/','/services/','/en/services/'];
  var SERVICE_PAGES = {'strategie-marketing-digital-maroc':'strategie_marketing_digital','publicite-digitale-maroc-meta-google-tiktok':'publicite_digitale','landing-page-generation-leads-maroc':'landing_page_generation_leads','generation-leads-qualifies-maroc':'generation_leads_qualifies','seo-content-strategy-maroc':'seo_content_strategy','seo-maroc-visibilite-entreprise':'seo_maroc','analytics-tracking-marketing-maroc':'analytics_tracking','automatisation-marketing-maroc':'automatisation_marketing','consultant-marketing-digital-maroc':'consultant_marketing_digital_maroc','consultant-marketing-digital-casablanca':'consultant_marketing_digital_casablanca','consultant-ia-business-maroc':'consultant_ia_business_maroc','ia-business-petite-entreprise':'ia_pme_maroc','ia-strategie-marketing':'marketing_assiste_ia_maroc'};
  var AI_REFERRERS = [
    {source:'chatgpt',pattern:/(^|\.)chatgpt\.com$|(^|\.)chat\.openai\.com$/i},
    {source:'gemini',pattern:/(^|\.)gemini\.google\.com$/i},
    {source:'perplexity',pattern:/(^|\.)perplexity\.ai$/i},
    {source:'copilot',pattern:/(^|\.)copilot\.microsoft\.com$/i},
    {source:'claude',pattern:/(^|\.)claude\.ai$/i}
  ];
  var scrollDepthSent = {};
  var formStarted = new WeakSet();
  var scrollFramePending = false;

  function isGaPlaceholder(){return !GA_MEASUREMENT_ID||GA_MEASUREMENT_ID==='G-XXXXXXXXXX'||!/^G-[A-Z0-9]+$/i.test(GA_MEASUREMENT_ID);}
  function isMetaPlaceholder(){return !META_PIXEL_ID||META_PIXEL_ID==='PASTE_META_PIXEL_ID_HERE'||!/^\d{8,20}$/.test(String(META_PIXEL_ID));}

  function prepareGoogleQueue(){
    if(!ENABLE_GA4||isGaPlaceholder()||window.__elboubakryGaPrepared)return;
    window.__elboubakryGaPrepared=true; window.dataLayer=window.dataLayer||[];
    window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
    window.gtag('js',new Date());
    window.gtag('config',GA_MEASUREMENT_ID,{
      anonymize_ip:true,send_page_view:true,linker:{domains:['elboubakry.com']},
      page_location:measurementUrl(),page_referrer:referringOrigin()
    });
    window.__elboubakryAnalyticsMeasurementId=GA_MEASUREMENT_ID;
  }
  function prepareMetaQueue(){
    if(!ENABLE_META_PIXEL||isMetaPlaceholder()||window.__elboubakryMetaPrepared)return;
    window.__elboubakryMetaPrepared=true;
    if(!window.fbq){var fbq=window.fbq=function(){fbq.callMethod?fbq.callMethod.apply(fbq,arguments):fbq.queue.push(arguments);}; if(!window._fbq)window._fbq=fbq; fbq.push=fbq; fbq.loaded=false; fbq.version='2.0'; fbq.queue=[];}
    window.fbq('init',META_PIXEL_ID); window.fbq('track','PageView'); window.__elboubakryMetaPixelId=META_PIXEL_ID;
  }
  function injectGoogleTag(){
    if(!ENABLE_GA4||isGaPlaceholder()||window.__elboubakryGaScriptLoaded)return;
    window.__elboubakryGaScriptLoaded=true; var script=document.createElement('script'); script.async=true; script.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(GA_MEASUREMENT_ID); document.head.appendChild(script);
  }
  function injectMetaPixel(){
    if(!ENABLE_META_PIXEL||isMetaPlaceholder()||window.__elboubakryMetaScriptLoaded)return;
    window.__elboubakryMetaScriptLoaded=true; var script=document.createElement('script'); script.async=true; script.src='https://connect.facebook.net/en_US/fbevents.js'; document.head.appendChild(script);
  }
  function loadThirdPartyScripts(){injectGoogleTag();injectMetaPixel();}
  function scheduleThirdPartyScripts(){
    var started=false; function schedule(){if(started)return;started=true;if('requestIdleCallback'in window)window.requestIdleCallback(loadThirdPartyScripts,{timeout:2500});else window.setTimeout(loadThirdPartyScripts,1200);}
    if(document.readyState==='complete')schedule();else window.addEventListener('load',schedule,{once:true});
    ['pointerdown','keydown','touchstart'].forEach(function(name){window.addEventListener(name,loadThirdPartyScripts,{once:true,passive:true});});
  }
  function cleanText(value){return(value||'').replace(/\s+/g,' ').trim().slice(0,120);}
  function pagePath(){return window.location.pathname;}
  function measurementUrl(){
    // Never forward free-text searches, fragments or arbitrary query parameters.
    var url=new URL(window.location.href);
    var clean=new URL(url.pathname,url.origin);
    if(!isLibrary) ['utm_source','utm_medium','utm_campaign','utm_content','gclid','fbclid'].forEach(function(key){
      var value=url.searchParams.get(key);
      if(value&&/^[a-z0-9_-]{1,150}$/i.test(value))clean.searchParams.set(key,value);
    });
    return clean.href;
  }
  function referringOrigin(){
    var source=document.referrer&&pageUrl(document.referrer);
    return source&&/^https?:$/.test(source.protocol)?source.origin+'/':'';
  }
  function pageUrl(href){try{return new URL(href,window.location.href);}catch(error){return null;}}
  function slugFromPath(){var file=window.location.pathname.replace(/\/+$/,'').split('/').pop()||'';return file.replace(/\.html$/,'');}
  function pageTitle(){var heading=document.querySelector('h1');return cleanText(heading?heading.textContent:document.title);}
  function locationFromElement(element){if(element.dataset&&element.dataset.trackLocation)return element.dataset.trackLocation;if(element.closest('.rs-banner-one,.hero,.ea-hero'))return'hero';if(element.closest('#footer-contact,footer'))return'footer';if(element.closest('#homecontact,#contact'))return'homepage_contact';if(element.closest('.ea-article-hero'))return'article_hero';if(element.closest('.ea-article-cta'))return'article_cta';if(element.closest('.ea-insights-cta'))return'insights_cta';if(element.closest('.ea-article-side-card'))return'sidebar';if(element.closest('.offcanvas-area'))return'mobile_menu';if(element.closest('header'))return'header';return'content';}
  function isWhatsApp(href){
    var url=pageUrl(href);
    return Boolean(url && (url.protocol==='whatsapp:' || /^(?:wa\.me|(?:api\.|web\.|www\.)?whatsapp\.com)$/i.test(url.hostname)));
  }
  function ctaTypeFromHref(href){if(/linkedin\.com/i.test(href))return'linkedin';if(isWhatsApp(href))return'whatsapp';if(/^mailto:/i.test(href))return'email';if(/^tel:/i.test(href))return'phone';if(/reserver-diagnostic|\/en\/diagnostic(?:\/|$)/i.test(href))return'diagnostic';if(/footer-contact|homecontact/i.test(href))return'consultation';return'internal';}
  function isImportantInternalLink(link){var href=link.getAttribute('href')||'';if(!href||/^(mailto:|tel:|sms:|javascript:)/i.test(href))return false;var url=pageUrl(href);if(!url||url.origin!==window.location.origin)return false;var target=url.pathname.replace(/\.html$/,'')+url.hash;return IMPORTANT_INTERNAL_PATHS.includes(target)||/^\/(?:insights|en\/guides|(?:en\/)?services)\/.+/.test(url.pathname);}
  function trackEvent(eventName,parameters){var payload=Object.assign({page_path:pagePath(),page_location:measurementUrl(),page_referrer:referringOrigin(),page_title:pageTitle(),transport_type:'beacon'},parameters||{});if(ENABLE_GA4&&typeof window.gtag==='function')window.gtag('event',eventName,payload);window.dispatchEvent(new CustomEvent('elboubakry:tracking',{detail:{event:eventName,parameters:payload}}));}
  function aiReferral(){if(!document.referrer)return null;var referrer=pageUrl(document.referrer);if(!referrer)return null;var host=referrer.hostname.toLowerCase();for(var i=0;i<AI_REFERRERS.length;i+=1){if(AI_REFERRERS[i].pattern.test(host))return{source:AI_REFERRERS[i].source,host:host};}return null;}
  function trackAiReferral(){var referral=aiReferral();if(!referral)return;var key='elboubakry_ai_referral_'+referral.source+'_'+window.location.pathname;try{if(window.sessionStorage.getItem(key))return;window.sessionStorage.setItem(key,'1');}catch(error){}trackEvent('ai_referral_visit',{ai_source:referral.source,referrer_host:referral.host,landing_page:window.location.pathname,market:'morocco'});}
  function trackGeoLandingView(){var slug=slugFromPath();if(!SERVICE_PAGES[slug])return;var city=slug.indexOf('casablanca')!==-1?'casablanca':'morocco';trackEvent('geo_landing_view',{service_slug:SERVICE_PAGES[slug],market:'morocco',location_focus:city});}
  function trackScopedCta(text,href){var slug=slugFromPath();if(!SERVICE_PAGES[slug])return;trackEvent('service_cta_click',{service_slug:SERVICE_PAGES[slug],service_name:pageTitle(),cta_type:ctaTypeFromHref(href),button_text:text});}
  function trackedEventForLink(link,href){var explicit=link.dataset?link.dataset.trackEvent:'';if(explicit)return explicit;if(isWhatsApp(href))return'whatsapp_click';if(/linkedin\.com/i.test(href))return'linkedin_click';if(/^mailto:/i.test(href))return'email_click';if(/^tel:/i.test(href))return'phone_click';if(/reserver-diagnostic|\/en\/diagnostic(?:\/|$)/i.test(href))return'diagnostic_cta_click';return'';}
  function handleTrackedClick(event){
    var link=event.target.closest('a,button,[data-track-event]');
    if(!link)return;
    var href=link.getAttribute('href')||'',url=pageUrl(href);
    var location=locationFromElement(link),tracked=trackedEventForLink(link,href);
    var contact=isWhatsApp(href)||/^(mailto|tel|sms):/i.test(href);
    var text=contact?tracked:cleanText((link.dataset&&link.dataset.trackLabel)||link.textContent||link.getAttribute('aria-label'));
    // Contact links can contain a phone number, email address or draft message.
    var destination=contact?ctaTypeFromHref(href):url&&url.origin===window.location.origin?url.pathname:url?.origin;
    if(tracked){
      trackEvent(tracked,{location:location,button_text:text||tracked,link_url:destination});
      trackScopedCta(text,href);
    }
    if(url&&url.origin!==window.location.origin&&/^https?:$/.test(url.protocol)){
      trackEvent('outbound_click',{link_url:destination,link_text:text,location:location});
    }
    if(isImportantInternalLink(link))trackEvent('internal_link_click',{target_page:url.pathname,location:location,link_text:text});
  }
  function isContactForm(form){
    return form && !form.matches('[role="search"],[method="dialog"],#ai-form');
  }
  function handleFormStart(event){var form=event.target&&event.target.closest?event.target.closest('form'):null;if(!isContactForm(form)||formStarted.has(form))return;formStarted.add(form);trackEvent('form_start',{form_name:form.getAttribute('name')||form.id||'contact_form',location:locationFromElement(form)});}
  function hasRequiredContactMethod(form){if(!form.hasAttribute('data-custom-validation'))return true;var phone=form.querySelector('[name="phone"]');var email=form.querySelector('[name="email"]');return Boolean((phone&&cleanText(phone.value))||(email&&cleanText(email.value)));}
  function handleFormSubmit(event){var form=event.target;if(!form||form.tagName!=='FORM'||!isContactForm(form)||form.hasAttribute('data-defer-submit-tracking'))return;if(typeof form.checkValidity==='function'&&!form.checkValidity())return;if(!hasRequiredContactMethod(form))return;trackEvent(form.hasAttribute('data-whatsapp-lead')?'consultation_whatsapp_submit':'contact_form_submit',{form_name:form.getAttribute('name')||form.id||'contact_form',location:locationFromElement(form)});}
  function handleScrollDepth(){var doc=document.documentElement;var scrollable=Math.max(doc.scrollHeight-window.innerHeight,1);var percent=Math.round((window.scrollY/scrollable)*100);[50,90].forEach(function(threshold){if(percent>=threshold&&!scrollDepthSent[threshold]){scrollDepthSent[threshold]=true;trackEvent('scroll_depth',{percent:threshold});}});}
  function requestScrollMeasurement(){if(scrollFramePending)return;scrollFramePending=true;window.requestAnimationFrame(function(){handleScrollDepth();scrollFramePending=false;});}

  prepareGoogleQueue(); prepareMetaQueue(); trackAiReferral(); trackGeoLandingView(); scheduleThirdPartyScripts();
  window.trackEvent=trackEvent;
  window.elboubakryTracking={ga4Configured:!isGaPlaceholder(),metaConfigured:!isMetaPlaceholder(),ga4MeasurementId:GA_MEASUREMENT_ID,metaPixelId:META_PIXEL_ID};
  document.addEventListener('click',handleTrackedClick,true);document.addEventListener('focusin',handleFormStart,true);document.addEventListener('submit',handleFormSubmit,true);window.addEventListener('scroll',requestScrollMeasurement,{passive:true});
}());
