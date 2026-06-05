/* ==========================================================================
   HGS Landingpage – Interaktion
   Nav · Counter · Reveal · Karriere-Popup · Bewerbungs-Wizard (Vorqualifizierung)
   ========================================================================== */
(function () {
  'use strict';

  /* ----------------------------------------------------------------------
     Web3Forms – Versand-Endpoint (für Demo identisch zur Agentur-Site).
     GO-LIVE: eigenen HGS-Access-Key eintragen und im Web3Forms-Dashboard
     bewerbung@hgs-gmbh.de als Empfänger hinterlegen.
  ---------------------------------------------------------------------- */
  var WEB3FORMS_ACCESS_KEY = '2df05c94-c19f-46ed-a4c2-ea64cf4aa302';
  var WEB3FORMS_URL = 'https://api.web3forms.com/submit';

  /* Markiert die Seite als JS-fähig – erst dann werden Reveal-Elemente versteckt */
  document.documentElement.classList.add('has-js');

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ====================================================================
     MOBILE NAV
  ==================================================================== */
  var burger = $('#burger');
  var mobile = $('#topbarMobile');
  if (burger && mobile) {
    burger.addEventListener('click', function () {
      var open = mobile.classList.toggle('is-open');
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $all('a', mobile).forEach(function (a) {
      a.addEventListener('click', function () {
        mobile.classList.remove('is-open');
        burger.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ====================================================================
     STICKY HEADER + BACK-TO-TOP + FLOATING PILL
  ==================================================================== */
  var topbar = $('.topbar');
  var toTop = $('#toTop');
  var kpill = $('#kpill');
  function onScroll() {
    var y = window.pageYOffset;
    if (topbar) topbar.classList.toggle('is-scrolled', y > 8);
    if (toTop) toTop.classList.toggle('is-visible', y > 560);
    if (kpill) kpill.classList.toggle('is-visible', y > 560);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* ====================================================================
     SCROLL-SPY (aktiver Nav-Punkt)
  ==================================================================== */
  var navLinks = $all('.topbar__nav a[href^="#"]');
  var sections = navLinks.map(function (a) { return $(a.getAttribute('href')); }).filter(Boolean);
  if (sections.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var id = en.target.id;
          navLinks.forEach(function (a) {
            a.classList.toggle('is-active', a.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ====================================================================
     COUNTER (Daten & Fakten)
  ==================================================================== */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count')) || 0;
    var sep = el.getAttribute('data-sep') === 'true';
    var dur = 1500, start = null;
    function fmt(n) {
      n = Math.round(n);
      return sep ? n.toLocaleString('de-DE') : String(n);
    }
    function tick(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * eased);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = fmt(target);
    }
    requestAnimationFrame(tick);
  }
  var counters = $all('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    var cObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateCount(en.target); obs.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { cObs.observe(c); });
  } else {
    counters.forEach(function (c) { c.textContent = c.getAttribute('data-count'); });
  }

  /* ====================================================================
     REVEAL
  ==================================================================== */
  var reveals = $all('[data-reveal]');
  if (reveals.length && 'IntersectionObserver' in window) {
    var rObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); obs.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (r) { rObs.observe(r); });
  } else {
    reveals.forEach(function (r) { r.classList.add('is-in'); });
  }

  /* Jahr im Footer */
  $all('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ====================================================================
     KARRIERE-POPUP
  ==================================================================== */
  var kpop = $('#kpop');
  if (kpop) {
    var openPop = function () { kpop.classList.add('is-open'); document.body.style.overflow = 'hidden'; };
    var closePop = function () { kpop.classList.remove('is-open'); document.body.style.overflow = ''; };

    $all('[data-kpop-open]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); openPop(); }); });
    $all('[data-kpop-close]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); closePop(); }); });
    kpop.addEventListener('click', function (e) { if (e.target === kpop) closePop(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePop(); });

    /* Auto-Open einmal pro Session, kurz nach dem Laden */
    try {
      if (!sessionStorage.getItem('hgs_kpop_seen')) {
        setTimeout(function () {
          if (!kpop.classList.contains('is-open')) openPop();
          sessionStorage.setItem('hgs_kpop_seen', '1');
        }, 1400);
      }
    } catch (e) { /* sessionStorage evtl. blockiert */ }
  }

  /* ====================================================================
     KONTAKTFORMULAR (index.html)
  ==================================================================== */
  var contactForm = $('#contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (!contactForm.checkValidity()) { contactForm.reportValidity(); return; }
      var fd = new FormData(contactForm);
      var data = Object.fromEntries(fd.entries());
      var btn = contactForm.querySelector('button[type="submit"]');
      var orig = btn.innerHTML;
      btn.disabled = true; btn.innerHTML = 'Wird gesendet …';
      fd.append('access_key', WEB3FORMS_ACCESS_KEY);
      fd.append('subject', 'Kontaktanfrage über hgs-gmbh.de');
      fd.append('from_name', 'HGS Website');
      try {
        var res = await fetch(WEB3FORMS_URL, { method: 'POST', headers: { Accept: 'application/json' }, body: fd });
        var json = await res.json().catch(function () { return {}; });
        if (!res.ok || json.success === false) throw new Error('fail');
        contactForm.innerHTML = '<div class="form-success"><div class="form-success__icon">✓</div><h3>Vielen Dank, ' + esc(data.name) + '!</h3><p>Ihre Nachricht ist bei uns eingegangen. Wir melden uns zeitnah unter <b>' + esc(data.email) + '</b>.</p></div>';
      } catch (err) {
        btn.disabled = false; btn.innerHTML = orig;
        alert('Beim Senden ist etwas schiefgegangen. Bitte schreiben Sie uns direkt an info@hgs-gmbh.de oder rufen Sie 07121 / 77 07 5 an.');
      }
    });
  }

  /* ====================================================================
     BEWERBUNGS-WIZARD (nur auf karriere.html)
  ==================================================================== */
  var wizard = $('#wizard');
  if (!wizard) return;

  var steps = $all('.step', wizard);
  var bar = $('#wizardBar');
  var stepLabels = $all('#wizardSteps span');
  var current = 0;

  function clearErrors() {
    $all('.wizard__error', wizard).forEach(function (e) { e.classList.remove('is-shown'); });
  }

  function showStep(i) {
    current = Math.max(0, Math.min(i, steps.length - 1));
    steps.forEach(function (s, idx) { s.classList.toggle('is-active', idx === current); });
    if (bar) bar.style.width = ((current + 1) / steps.length * 100) + '%';
    stepLabels.forEach(function (l, idx) {
      l.classList.toggle('is-active', idx === current);
      l.classList.toggle('is-done', idx < current);
    });
    clearErrors();
    var top = wizard.getBoundingClientRect().top + window.pageYOffset - 110;
    window.scrollTo({ top: top, behavior: 'smooth' });
  }

  function fail(msg) {
    clearErrors();
    var box = $('.wizard__error', steps[current]);
    if (!box) return;
    box.textContent = msg;
    box.classList.add('is-shown');
  }

  /* --- Validierung je Schritt --- */
  function validateStep(i) {
    var stepEl = steps[i];
    var groups = {};
    /* Pflicht-Radiogruppen */
    $all('input[type="radio"][data-required]', stepEl).forEach(function (r) { groups[r.name] = groups[r.name] || false; if (r.checked) groups[r.name] = true; });
    var missingRadio = Object.keys(groups).some(function (k) { return !groups[k]; });
    if (missingRadio) { fail('Bitte beantworten Sie alle markierten Fragen, um fortzufahren.'); return false; }
    /* Pflicht-Selects/Inputs */
    var ok = true;
    $all('[data-required-field]', stepEl).forEach(function (f) {
      if (!f.value || (f.type === 'checkbox' && !f.checked)) ok = false;
    });
    if (!ok) { fail('Bitte füllen Sie alle Pflichtfelder aus.'); return false; }
    /* E-Mail-Format */
    var email = $('input[name="email"]', stepEl);
    if (email && email.value && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)) { fail('Bitte geben Sie eine gültige E-Mail-Adresse an.'); return false; }
    return true;
  }

  $all('[data-next]', wizard).forEach(function (b) {
    b.addEventListener('click', function () { if (validateStep(current)) showStep(current + 1); });
  });
  $all('[data-back]', wizard).forEach(function (b) {
    b.addEventListener('click', function () { showStep(current - 1); });
  });

  /* --- Bereich-Auswahl steuert Stellen-Dropdown --- */
  var STELLEN = {
    verwaltung: ['Kaufmännische Immobilienverwaltung', 'Objektmanagement', 'Gewerbeimmobilien', 'Handelsimmobilien', 'Vermietung', 'Mietermanagement'],
    technik: ['Technische Objektbetreuung', 'Facilitymanagement', 'Baubetreuung'],
    buchhaltung: ['Immobilienbuchhaltung', 'Buchhaltung', 'Nebenkostenabrechnung'],
    assistenz: ['Assistenz der Geschäftsführung', 'Projektassistenz Immobilien', 'Allgemeinverwaltung & Büroorganisation']
  };
  var stelleSelect = $('#stelleSelect');
  function fillStellen(bereich, preselect) {
    if (!stelleSelect) return;
    var list = STELLEN[bereich] || [];
    stelleSelect.innerHTML = '<option value="">Bitte wählen …</option>' +
      list.map(function (s) { return '<option value="' + esc(s) + '"' + (s === preselect ? ' selected' : '') + '>' + esc(s) + '</option>'; }).join('');
  }
  $all('input[name="bereich"]', wizard).forEach(function (r) {
    r.addEventListener('change', function () { if (r.checked) fillStellen(r.value); });
  });

  /* --- Direkt-Bewerbung: Stelle vorbelegen (aus Karten / Popup-Links) --- */
  function applyPrefill(bereich, stelle) {
    var radio = $('input[name="bereich"][value="' + bereich + '"]', wizard);
    if (radio) { radio.checked = true; fillStellen(bereich, stelle); }
    showStep(0);
  }
  $all('[data-apply]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      applyPrefill(el.getAttribute('data-apply'), el.getAttribute('data-stelle') || '');
      var top = wizard.getBoundingClientRect().top + window.pageYOffset - 110;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
  /* Stelle aus URL-Hash (#bewerben-<bereich>) */
  (function () {
    var m = (location.hash || '').match(/^#bewerben(?:-([a-z]+))?$/);
    if (m && m[1] && STELLEN[m[1]]) applyPrefill(m[1], '');
  })();

  /* ====================================================================
     SCORING – Vorqualifizierung
  ==================================================================== */
  var POINTS = {
    ausbildung: { immokaufmann: 30, studium: 28, technausbildung: 26, kaufmann: 20, quereinsteiger: 14, inausbildung: 11, keine: 0 },
    erfahrung: { 'gt5': 30, '3-5': 24, '1-3': 16, 'lt1': 8, keine: 0 },
    branche: { ja: 15, teils: 8, nein: 0 },
    verfuegbar: { sofort: 10, '1-3': 7, 'gt3': 3 },
    region: { region: 10, umzug: 8, pendeln: 6, remote: 0 }
  };
  var MAX = 30 + 30 + 15 + 15 + 10 + 10; // 110
  var THRESHOLD = 0.55; // 55 %

  function val(name) {
    var el = $('input[name="' + name + '"]:checked', wizard);
    return el ? el.value : '';
  }

  function computeScore() {
    var a = val('ausbildung'), e = val('erfahrung'), b = val('branche'), v = val('verfuegbar'), r = val('region');
    var skills = $all('input[name="kenntnisse"]:checked', wizard).length;
    var skillPts = skills >= 3 ? 15 : skills === 2 ? 10 : skills === 1 ? 6 : 0;
    var raw = (POINTS.ausbildung[a] || 0) + (POINTS.erfahrung[e] || 0) + (POINTS.branche[b] || 0) +
              skillPts + (POINTS.verfuegbar[v] || 0) + (POINTS.region[r] || 0);
    var pct = Math.round(raw / MAX * 100);
    /* harte Ausschlusskriterien für vor-Ort-Immobilienrollen */
    var knockout = (r === 'remote') || (a === 'keine' && e === 'keine');
    var passed = !knockout && (raw / MAX) >= THRESHOLD;
    return { raw: raw, pct: pct, passed: passed, knockout: knockout, skills: skills };
  }

  function collect() {
    var data = {};
    $all('input[type="radio"]:checked, select, input[type="text"], input[type="email"], input[type="tel"], textarea', wizard).forEach(function (el) {
      if (el.name) data[el.name] = el.value;
    });
    data.kenntnisse = $all('input[name="kenntnisse"]:checked', wizard).map(function (c) { return c.value; }).join(', ');
    return data;
  }

  function labelFor(name, value) {
    var el = $('input[name="' + name + '"][value="' + value + '"]', wizard);
    if (el) { var t = el.parentNode.querySelector('.opt__t'); if (t) return t.textContent.trim(); }
    return value;
  }

  /* ====================================================================
     SUBMIT / ERGEBNIS
  ==================================================================== */
  var resultBox = $('#wizardResult');

  async function sendToCompany(data, score, isPool) {
    var fd = new FormData();
    fd.append('access_key', WEB3FORMS_ACCESS_KEY);
    fd.append('subject', (isPool ? 'Talentpool (vorqualifiziert) · ' : '✅ Qualifizierte Bewerbung · ') + (data.stelle || data.bereich || 'HGS') + ' · Score ' + score.pct + '%');
    fd.append('from_name', 'HGS Karriere-Formular');
    fd.append('Status', isPool ? 'TALENTPOOL – nicht direkt weitergeleitet' : 'QUALIFIZIERT – an HGS weitergeleitet');
    fd.append('Eignungs-Score', score.pct + '% (' + score.raw + '/' + MAX + ')');
    fd.append('Bereich', data.bereich || '');
    fd.append('Stelle', data.stelle || '');
    fd.append('Ausbildung', labelFor('ausbildung', data.ausbildung));
    fd.append('Berufserfahrung', labelFor('erfahrung', data.erfahrung));
    fd.append('Branchenerfahrung', labelFor('branche', data.branche));
    fd.append('Kenntnisse', data.kenntnisse || '–');
    fd.append('Verfuegbarkeit', labelFor('verfuegbar', data.verfuegbar));
    fd.append('Arbeitsort', labelFor('region', data.region));
    fd.append('Pensum', data.pensum || '');
    fd.append('Name', (data.vorname || '') + ' ' + (data.nachname || ''));
    fd.append('E-Mail', data.email || '');
    fd.append('Telefon', data.telefon || '');
    fd.append('Gehaltsvorstellung', data.gehalt || '–');
    fd.append('Nachricht', data.nachricht || '–');
    fd.append('Profil-Link', data.profil || '–');
    try {
      var res = await fetch(WEB3FORMS_URL, { method: 'POST', headers: { Accept: 'application/json' }, body: fd });
      var json = await res.json().catch(function () { return {}; });
      return res.ok && json.success !== false;
    } catch (err) { return false; }
  }

  function renderResult(html) {
    if (!resultBox) return;
    $all('.step', wizard).forEach(function (s) { s.classList.remove('is-active'); });
    var prog = $('.wizard__progress', wizard); if (prog) prog.style.display = 'none';
    resultBox.innerHTML = html;
    resultBox.style.display = 'block';
    var top = wizard.getBoundingClientRect().top + window.pageYOffset - 110;
    window.scrollTo({ top: top, behavior: 'smooth' });
  }

  function passedScreen(data, score, sent) {
    renderResult(
      '<div class="form-success">' +
        '<div class="form-success__icon">✓</div>' +
        '<h3>Geschafft, ' + esc(data.vorname || '') + '!</h3>' +
        '<div class="match-meter"><div class="match-meter__bar"><i id="mm" style="background:linear-gradient(90deg,var(--good),#39c172)"></i></div>' +
        '<div class="match-meter__label">Ihr Eignungsprofil für <b>' + esc(data.stelle || data.bereich) + '</b>: <b>' + score.pct + '%</b> Übereinstimmung</div></div>' +
        '<p>Ihr Profil passt sehr gut. Ihre Bewerbung wurde ' + (sent ? '<b>direkt an die Geschäftsführung der HGS weitergeleitet</b>' : 'aufgenommen') +
        '. Sie hören innerhalb weniger Werktage von uns – in der Regel unter ' + esc(data.email || 'Ihrer E-Mail') + '.</p>' +
        (sent ? '' : '<p style="margin-top:10px;color:var(--muted);font-size:14px">Hinweis: automatischer Versand aktuell nicht erreichbar – bitte ggf. zusätzlich an bewerbung@hgs-gmbh.de schreiben.</p>') +
      '</div>'
    );
    setTimeout(function () { var mm = $('#mm'); if (mm) mm.style.width = score.pct + '%'; }, 120);
  }

  function poolScreen(data, score) {
    renderResult(
      '<div class="form-success form-success--soft">' +
        '<div class="form-success__icon">★</div>' +
        '<h3>Danke für Ihr Interesse, ' + esc(data.vorname || '') + '!</h3>' +
        '<div class="match-meter"><div class="match-meter__bar"><i id="mm" style="background:linear-gradient(90deg,var(--warn),#e0a64a)"></i></div>' +
        '<div class="match-meter__label">Aktuelle Passung für <b>' + esc(data.stelle || data.bereich) + '</b>: <b>' + score.pct + '%</b></div></div>' +
        '<p>Für diese Position sehen wir aktuell noch keine optimale Übereinstimmung mit dem gesuchten Profil. ' +
        'Gerne nehmen wir Sie in unseren <b>Talentpool</b> auf und melden uns, sobald eine passende Stelle frei wird.</p>' +
        '<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:22px">' +
          '<button type="button" class="btn btn--primary" id="poolConfirm">In den Talentpool aufnehmen</button>' +
          '<button type="button" class="btn btn--ghost" id="poolBack">Angaben anpassen</button>' +
        '</div>' +
      '</div>'
    );
    setTimeout(function () { var mm = $('#mm'); if (mm) mm.style.width = score.pct + '%'; }, 120);
    var pc = $('#poolConfirm'), pb = $('#poolBack');
    if (pc) pc.addEventListener('click', async function () {
      pc.disabled = true; pc.textContent = 'Wird gespeichert …';
      await sendToCompany(data, score, true);
      renderResult('<div class="form-success form-success--soft"><div class="form-success__icon">✓</div><h3>Sie sind im Talentpool</h3><p>Vielen Dank, ' + esc(data.vorname || '') + '. Wir kommen auf Sie zu, sobald eine passende Position verfügbar ist.</p></div>');
    });
    if (pb) pb.addEventListener('click', function () {
      resultBox.style.display = 'none';
      var prog = $('.wizard__progress', wizard); if (prog) prog.style.display = '';
      showStep(1);
    });
  }

  var submitBtn = $('#wizardSubmit');
  if (submitBtn) {
    submitBtn.addEventListener('click', async function () {
      if (!validateStep(current)) return;
      var data = collect();
      var score = computeScore();
      submitBtn.disabled = true;
      var orig = submitBtn.innerHTML;
      submitBtn.innerHTML = 'Wird geprüft …';
      if (score.passed) {
        var sent = await sendToCompany(data, score, false);
        passedScreen(data, score, sent);
      } else {
        poolScreen(data, score);
      }
      submitBtn.disabled = false;
      submitBtn.innerHTML = orig;
    });
  }

  /* Initialisierung */
  showStep(0);
})();
