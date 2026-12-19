/* Modal Studio landing page behaviour. No dependencies. */
(function () {
  'use strict';

  /* ---- Reveals: hero sequence, stamps, scorecard flip, close paste ---- */
  var revealEls = document.querySelectorAll('[data-reveal], [data-stamp], [data-flip]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.3 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---- The path: one hit at a time, on the row in the viewport's middle ---- */
  var rows = Array.prototype.slice.call(document.querySelectorAll('[data-path]'));
  function setActive(row) { rows.forEach(function (r) { r.classList.toggle('is-active', r === row); }); }
  if (rows.length && 'IntersectionObserver' in window) {
    var inBand = new Set();
    var pathIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) inBand.add(e.target); else inBand.delete(e.target); });
      if (!inBand.size) return; /* keep the last hit until another row reaches the middle */
      var mid = window.innerHeight / 2, best = null, bestD = Infinity;
      inBand.forEach(function (r) {
        var b = r.getBoundingClientRect(), d = Math.abs(b.top + b.height / 2 - mid);
        if (d < bestD) { bestD = d; best = r; }
      });
      setActive(best);
    }, { rootMargin: '-42% 0px -42% 0px' });
    rows.forEach(function (r) { pathIo.observe(r); });
  } else if (rows.length) {
    setActive(rows[0]);
  }

  /* ---- Live scorecard name: instant text update, no motion per keystroke ---- */
  var nameEl = document.querySelector('[data-score-name]');
  function updateName(form) {
    if (!nameEl) return;
    var b = form.elements.business.value.trim();
    var s = form.elements.suburb.value.trim();
    nameEl.textContent = (b || 'Your business') + (s ? ' · ' + s : '');
  }

  /* ---- Two-step health-check form ---- */
  var INBOX = 'modalstudioau@gmail.com';
  var INBOX_ENDPOINT = 'https://formsubmit.co/ajax/' + INBOX;
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function isPhone(v) { var d = v.replace(/[\s()+-]/g, ''); return /^\d{8,12}$/.test(d); }

  document.querySelectorAll('[data-check]').forEach(function (form) {
    var step1 = form.querySelector('[data-step="1"]');
    var step2 = form.querySelector('[data-step="2"]');
    var err = form.querySelector('[data-error]');
    var f = form.elements;

    function showError(msg, fields) {
      err.querySelector('span').textContent = msg;
      err.hidden = false;
      fields.forEach(function (el) { el.setAttribute('aria-invalid', 'true'); });
      fields[0].focus();
    }
    function clearError() {
      err.hidden = true;
      form.querySelectorAll('[aria-invalid]').forEach(function (el) { el.removeAttribute('aria-invalid'); });
    }

    [f.business, f.suburb].forEach(function (input) {
      input.addEventListener('input', function () {
        updateName(form);
        if (input.getAttribute('aria-invalid') && input.value.trim()) input.removeAttribute('aria-invalid');
      });
    });
    f.contact.addEventListener('input', function () { f.contact.removeAttribute('aria-invalid'); });

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      clearError();
      if (!step1.hidden) {
        var missing = [f.business, f.suburb].filter(function (el) { return !el.value.trim(); });
        if (missing.length) {
          showError(missing.length === 2
            ? 'Add your business name and suburb so we know who to check.'
            : (missing[0] === f.business ? 'Add your business name so we know who to check.' : 'Add your suburb or postcode so we check the right area.'), missing);
          return;
        }
        step1.hidden = true; step2.hidden = false; f.contact.focus();
        return;
      }
      var c = f.contact.value.trim();
      if (!EMAIL.test(c) && !isPhone(c)) {
        showError(c ? 'That doesn’t look like an email or mobile number. Check it and try again.' : 'Add an email or mobile so we can send your results.', [f.contact]);
        return;
      }
      /* Send to the Modal Studio shared inbox via FormSubmit (form-to-email). */
      var btn = step2.querySelector('button');
      btn.setAttribute('aria-busy', 'true'); btn.disabled = true;
      var payload = {
        _subject: 'Health check request: ' + f.business.value.trim() + ' (' + f.suburb.value.trim() + ')',
        _template: 'table',
        _captcha: 'false',
        _honey: form.elements._honey ? form.elements._honey.value : '',
        business: f.business.value.trim(),
        suburb: f.suburb.value.trim(),
        contact: c,
        page: location.href
      };
      if (EMAIL.test(c)) payload._replyto = c;
      fetch(INBOX_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }).then(function (data) {
        /* FormSubmit answers 200 even when it did not deliver (e.g. form not activated). */
        if (!data || String(data.success) !== 'true') throw new Error(data && data.message || 'Not delivered');
        /* Keep the details in this tab only: never in the URL, where ad and analytics tools would see them. */
        try {
          sessionStorage.setItem('ms-check', JSON.stringify({ business: payload.business, suburb: payload.suburb, contact: c }));
        } catch (e) { /* storage blocked: the page falls back to general wording */ }
        location.assign('confirmation'); /* button stays busy, so it can't be sent twice */
      }).catch(function () {
        showError('That didn\u2019t send. Try again, or email us at ' + INBOX + '.', [f.contact]);
        btn.removeAttribute('aria-busy'); btn.disabled = false;
      });
    });

    /* Coming back from the confirmation page with the Back button: start fresh. */
    window.addEventListener('pageshow', function (e) {
      if (!e.persisted) return;
      var btn = step2.querySelector('button');
      btn.removeAttribute('aria-busy'); btn.disabled = false;
      form.reset(); clearError(); updateName(form);
      step2.hidden = true; step1.hidden = false;
    });
  });

  /* ---- Confirmation page: repeat back what was sent ---- */
  var confirmEl = document.querySelector('[data-confirm]');
  if (confirmEl) {
    var sent = null;
    try { sent = JSON.parse(sessionStorage.getItem('ms-check')); } catch (e) { /* keep the general wording */ }
    if (sent && sent.business && sent.suburb && sent.contact) {
      confirmEl.textContent = 'We\u2019ll check ' + sent.business + ' in ' + sent.suburb +
        ' across every channel and send your one-page scorecard to ' + sent.contact + '.';
    }
  }

  /* ---- Links to the check land in the first field ---- */
  document.querySelectorAll('[data-focus-check]').forEach(function (a) {
    a.addEventListener('click', function () {
      var first = document.getElementById('hc-business');
      if (!first || first.closest('[hidden]')) return;
      setTimeout(function () { first.focus({ preventScroll: true }); }, 450);
    });
  });
})();
