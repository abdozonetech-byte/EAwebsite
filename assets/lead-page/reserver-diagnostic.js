(() => {
  'use strict';

  const ENDPOINT = '/api/leads';
  const form = document.getElementById('diagnostic-form');
  if (!form) return;
  const english = document.documentElement.lang === 'en';
  const messages = {
    'Veuillez entrer un nom valide.': 'Please enter a valid full name.',
    'Veuillez entrer un numéro WhatsApp marocain valide.': 'Please enter a valid Moroccan WhatsApp number (06, 07 or +212).',
    'Veuillez entrer une adresse email valide.': 'Please enter a valid email address.',
    'Veuillez sélectionner votre secteur d’activité.': 'Please select your business sector.',
    'Corrigez les champs indiqués pour continuer.': 'Please correct the highlighted fields to continue.',
    'Merci de vérifier les informations avant l’envoi.': 'Please review your information before sending.',
    'Envoi en cours...': 'Sending...',
    'Une erreur est survenue. Veuillez réessayer ou me contacter sur WhatsApp.': 'Your request could not be sent. Please try again or contact me on WhatsApp.'
  };
  const t = (text) => english ? (messages[text] || text) : text;

  document.documentElement.classList.add('js-reveal');
  const progress = document.querySelector('.page-progress');
  const mobileCta = document.querySelector('.mobile-form-cta');
  const revealItems = document.querySelectorAll('[data-reveal]');

  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
  };
  updateProgress();
  window.addEventListener('scroll', updateProgress, { passive: true });

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));

    if (mobileCta) {
      const formObserver = new IntersectionObserver(([entry]) => {
        mobileCta.classList.toggle('is-hidden', entry.isIntersecting);
      }, { threshold: 0.08 });
      formObserver.observe(form);
    }
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const submitButton = form.querySelector('.submit-button');
  const statusBox = document.getElementById('form-status');
  const startedAt = Date.now();
  let hasUserInteracted = false;

  const fields = {
    name: document.getElementById('name'),
    phone: document.getElementById('phone'),
    email: document.getElementById('email'),
    sector: document.getElementById('sector')
  };

  const clean = (value) => String(value || '').replace(/\s+/g, ' ').trim();

  const normalizePhone = (value) => {
    let phone = String(value || '').replace(/[\s.\-()]/g, '');
    if (phone.startsWith('+212')) phone = phone.slice(1);
    else if (phone.startsWith('0')) phone = `212${phone.slice(1)}`;
    return phone;
  };

  const isValidName = (value) => {
    const name = clean(value).toLowerCase().replace(/\s+/g, '');
    return name.length >= 2 && !/^\d+$/.test(name) && !['ff', 'aa', 'aaa', 'test', '123', '.'].includes(name);
  };

  const isValidPhone = (value) => /^212[67]\d{8}$/.test(normalizePhone(value));
  const isValidEmail = (value) => !clean(value) || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean(value));

  const setError = (fieldName, message) => {
    const field = fields[fieldName];
    const error = document.getElementById(`${fieldName}-error`);
    if (field) field.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (error) error.textContent = message || '';
  };

  const getTracking = () => {
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get('utm_source') || '';
    const referrer = document.referrer || '';
    const sourceText = `${utmSource} ${referrer}`.toLowerCase();
    let source = 'Direct';
    if (/(facebook|instagram|meta)/.test(sourceText)) source = 'Facebook Ads';
    else if (sourceText.includes('google')) source = utmSource.toLowerCase().includes('google') ? 'Google Ads' : 'Organic Search';
    else if (sourceText.includes('linkedin')) source = 'LinkedIn';
    else if (referrer) source = 'Referral';

    return {
      source,
      utm_source: utmSource,
      utm_medium: params.get('utm_medium') || '',
      utm_campaign: params.get('utm_campaign') || '',
      utm_content: params.get('utm_content') || '',
      utm_term: params.get('utm_term') || '',
      fbclid: params.get('fbclid') || '',
      gclid: params.get('gclid') || '',
      referrer,
      landingPageUrl: window.location.href
    };
  };

  const validate = () => {
    const data = {
      name: clean(fields.name.value),
      phone: normalizePhone(fields.phone.value),
      email: clean(fields.email.value),
      sector: clean(fields.sector.value)
    };

    let firstInvalid = null;
    const errors = {
      name: isValidName(data.name) ? '' : t('Veuillez entrer un nom valide.'),
      phone: isValidPhone(fields.phone.value) ? '' : t('Veuillez entrer un numéro WhatsApp marocain valide.'),
      email: isValidEmail(data.email) ? '' : t('Veuillez entrer une adresse email valide.'),
      sector: data.sector ? '' : t('Veuillez sélectionner votre secteur d’activité.')
    };

    Object.entries(errors).forEach(([key, message]) => {
      setError(key, message);
      if (message && !firstInvalid) firstInvalid = fields[key];
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return null;
    }
    return data;
  };

  const sendLead = async (payload) => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      const result = await response.json().catch(() => ({}));
      // /api/leads distinguishes a new row (201) from a duplicate (200).
      // A challenge page or malformed 2xx response must never count as an enquiry.
      const created = response.status === 201 && result?.duplicate !== true;
      const duplicate = response.status === 200 && result?.duplicate === true;
      if (!response.ok || result?.ok !== true || !(created || duplicate)) {
        throw new Error('Lead submission was not confirmed.');
      }
      return result;
    } finally {
      window.clearTimeout(timeout);
    }
  };

  Object.entries(fields).forEach(([key, field]) => {
    field.addEventListener(field.tagName === 'SELECT' ? 'change' : 'input', () => {
      hasUserInteracted = true;
      setError(key, '');
      statusBox.textContent = '';
      statusBox.className = 'form-status';
    });
  });

  ['pointerdown', 'keydown', 'touchstart'].forEach((eventName) => {
    form.addEventListener(eventName, () => {
      hasUserInteracted = true;
    }, { passive: true });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submitButton.disabled) return;
    if (form.elements.contact_url_check.value) {
      console.warn('Honeypot triggered; submission ignored.');
      return;
    }

    const data = validate();
    if (!data) {
      statusBox.textContent = t('Corrigez les champs indiqués pour continuer.');
      statusBox.className = 'form-status error';
      return;
    }

    if (!hasUserInteracted && Date.now() - startedAt < 2500) {
      statusBox.textContent = t('Merci de vérifier les informations avant l’envoi.');
      statusBox.className = 'form-status error';
      return;
    }

    const tracking = getTracking();
    const payload = {
      fullName: data.name,
      phone: data.phone,
      email: data.email,
      businessSector: data.sector,
      message: '',
      contactUrlCheck: form.elements.contact_url_check.value,
      acquisitionSource: tracking.source,
      utmSource: tracking.utm_source,
      utmMedium: tracking.utm_medium,
      utmCampaign: tracking.utm_campaign,
      utmContent: tracking.utm_content,
      utmTerm: tracking.utm_term,
      fbclid: tracking.fbclid,
      gclid: tracking.gclid,
      referrer: tracking.referrer,
      landingPageUrl: tracking.landingPageUrl
    };

    const originalLabel = submitButton.querySelector('span').textContent;
    submitButton.disabled = true;
    submitButton.querySelector('span').textContent = t('Envoi en cours...');
    statusBox.textContent = '';
    statusBox.className = 'form-status';

    try {
      const result = await sendLead(payload);
      if (result.duplicate) {
        // Keep the normal confirmation journey without arming any conversion fallback.
        try {
          sessionStorage.removeItem('lead_submitted');
          sessionStorage.removeItem('lead_conversion_recorded');
        } catch (_) {}
        window.location.href = english ? '/en/thank-you/' : '/merci/';
        return;
      }
      // Record only server-confirmed leads, before the redirect can be interrupted.
      try {
        if (typeof window.trackEvent === 'function') {
          window.trackEvent('generate_lead', {
            form_name: 'diagnostic_form',
            conversion_location: 'server_confirmed',
            sector_id: data.sector,
            language: english ? 'en' : 'fr'
          });
          try { sessionStorage.setItem('lead_conversion_recorded', 'true'); } catch (_) {}
          window.trackEvent('consultation_form_submit', {form_name: 'diagnostic_form', location: 'reserver_diagnostic'});
        }
      } catch (trackingError) {
        console.warn('Lead event could not be queued.', trackingError);
      }
      try { sessionStorage.setItem('lead_submitted', 'true'); } catch (_) {}
      window.location.href = english ? '/en/thank-you/' : '/merci/';
    } catch (error) {
      console.error(error);
      submitButton.disabled = false;
      submitButton.querySelector('span').textContent = originalLabel;
      statusBox.textContent = t('Une erreur est survenue. Veuillez réessayer ou me contacter sur WhatsApp.');
      statusBox.className = 'form-status error';
      statusBox.setAttribute('tabindex','-1');
      statusBox.focus();
    }
  });
})();
