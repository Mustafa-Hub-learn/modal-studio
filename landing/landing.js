/* Modal Studio landing page behaviour. No dependencies. */
(function () {
  'use strict';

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
    var info = form.querySelector('[data-step-info]');
    var back = form.querySelector('[data-back]');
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

    function showStep(n) {
      step1.hidden = n !== 1; step2.hidden = n !== 2; info.hidden = n !== 2;
      info.querySelector('[data-step-name]').textContent = f.business.value.trim() + ', ' + f.suburb.value.trim();
    }
    back.addEventListener('click', function () { clearError(); showStep(1); f.business.focus(); });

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
        showStep(2); f.contact.focus();
        return;
      }
      var c = f.contact.value.trim();
      if (!EMAIL.test(c) && !isPhone(c)) {
        showError(c ? 'That doesn’t look like an email or mobile number. Check it and try again.' : 'Add an email or mobile so we can send your results.', [f.contact]);
        return;
      }
      /* Send to the Modal Studio shared inbox via FormSubmit (form-to-email). */
      var btn = step2.querySelector('button');
      btn.setAttribute('aria-busy', 'true'); btn.disabled = back.disabled = true;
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
        btn.removeAttribute('aria-busy'); btn.disabled = back.disabled = false;
      });
    });

    /* Coming back from the confirmation page with the Back button: start fresh. */
    window.addEventListener('pageshow', function (e) {
      if (!e.persisted) return;
      var btn = step2.querySelector('button');
      btn.removeAttribute('aria-busy'); btn.disabled = back.disabled = false;
      form.reset(); clearError(); updateName(form);
      showStep(1);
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

  /* ---- Phones: show the sticky button only while neither form is on screen ---- */
  var stick = document.querySelector('.stick');
  if (stick && 'IntersectionObserver' in window) {
    var formsOnScreen = new Set();
    var formWatch = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { formsOnScreen[e.isIntersecting ? 'add' : 'delete'](e.target); });
      stick.classList.toggle('is-on', !formsOnScreen.size);
    });
    document.querySelectorAll('[data-check]').forEach(function (form) { formWatch.observe(form); });
  }

  /* ---- Links to the check land in the first field ---- */
  document.querySelectorAll('[data-focus-check]').forEach(function (a) {
    a.addEventListener('click', function () {
      var first = document.getElementById('hc-business');
      if (!first || first.closest('[hidden]')) return;
      setTimeout(function () { first.focus({ preventScroll: true }); }, 450);
    });
  });

  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 8x8 Bayer order: a cell is lit when its level beats limit[(y & 7) << 3 | (x & 7)] */
  var limit = new Float32Array(64);
  for (var cell = 0; cell < 64; cell++) {
    var order = 0;
    for (var bit = 0; bit < 3; bit++) {
      var bx = (cell >> bit) & 1, by = (cell >> (3 + bit)) & 1;
      order += ((bx ^ by) * 2 + by) << (2 * (2 - bit));
    }
    limit[cell] = (order + 0.5) / 64;
  }

  /* ---- The hero cloud breathes: the same dithered glow as glow.png, redrawn a few times a second ---- */
  var glow = document.querySelector('.scene__glow');
  var canvas = document.createElement('canvas');
  var ctx = glow && !calm && 'IntersectionObserver' in window && canvas.getContext('2d');
  if (ctx) (function () {
    var W = 720, H = 270, ROWS = 156; /* below ROWS the street covers it */
    canvas.width = W; canvas.height = H; canvas.className = 'scene__glow';
    var frame = ctx.createImageData(W, ROWS);
    var px = new Uint32Array(frame.data.buffer);
    var DOT = 0xFFC4582A; /* #2A58C4, stored as ABGR */
    var dist = new Float32Array(W * ROWS), waveX = new Float32Array(W);
    var i, x, y;
    for (y = 0; y < ROWS; y++) for (x = 0; x < W; x++) dist[y * W + x] = Math.hypot((x - 360) / 305, (y - 96.8) / 125);

    var draw = function (s) {
      var breath = Math.sin(s * Math.PI * 2 / 9); /* one breath every 9 seconds */
      var reach = 1 / (1.04 + 0.09 * breath), peak = 0.6 + 0.06 * breath;
      for (x = 0; x < W; x++) waveX[x] = 0.07 * Math.sin(x * 0.019 + s * 0.28) + 0.05 * Math.sin(x * 0.043 - s * 0.2);
      for (y = 0, i = 0; y < ROWS; y++) {
        var waveY = 0.06 * Math.sin(y * 0.055 - s * 0.24), row = (y & 7) << 3;
        for (x = 0; x < W; x++, i++) {
          var near = 1 - dist[i] * reach + waveX[x] + waveY;
          px[i] = near > 0 && peak * near * (0.45 + 0.55 * near) > limit[row | (x & 7)] ? DOT : 0;
        }
      }
      ctx.putImageData(frame, 0, 0);
    };
    draw(0);
    glow.replaceWith(canvas);

    /* 12 frames a second suits pixel art and costs little. Rests off screen, in a hidden tab, and while someone fills in the form. */
    var clock = 0, last = 0, onScreen = false, timer = 0;
    var hero = document.querySelector('.hero');
    var tick = function () {
      var now = performance.now();
      clock += Math.min(now - last, 200) / 1000; last = now;
      draw(clock);
    };
    var update = function () {
      var run = onScreen && !document.hidden && !hero.querySelector('input:focus');
      if (run && !timer) { last = performance.now(); timer = setInterval(tick, 1000 / 12); }
      if (!run && timer) { clearInterval(timer); timer = 0; }
    };
    new IntersectionObserver(function (e) { onScreen = e[e.length - 1].isIntersecting; update(); }).observe(canvas);
    document.addEventListener('visibilitychange', update);
    hero.addEventListener('focusin', update);
    hero.addEventListener('focusout', function () { setTimeout(update); });
  })();

  /* ---- Lists settle in once, as they arrive ---- */
  if (!calm && 'IntersectionObserver' in window) {
    var settle = '.services li, .score, .steps li, .wins li, .plan li, .about__who';
    if (!(window.CSS && CSS.supports('animation-timeline: view()'))) settle += ', .head > .h-xl, .job img, .close__title';
    var arrive = new IntersectionObserver(function (entries) {
      entries.filter(function (e) { return e.isIntersecting; }).forEach(function (e, n) {
        arrive.unobserve(e.target);
        e.target.animate([{ opacity: 0, transform: 'translateY(0.75rem)' }, { opacity: 1, transform: 'none' }],
          { duration: 600, delay: Math.min(n, 4) * 60, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'backwards' });
      });
    });
    document.querySelectorAll(settle).forEach(function (el) { arrive.observe(el); });
  }

  /* ---- Below the hero ---- */
  if (!calm && 'IntersectionObserver' in window) (function () {
    var $ = function (s) { return Array.from(document.querySelectorAll(s)); };
    var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
    /* Runs fn once when el is properly on screen. */
    var once = function (el, fn, amount) {
      if (!el) return;
      var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); fn(); } }, { threshold: amount || 0.35 });
      io.observe(el);
    };
    /* Calls draw(seconds) 12 times a second while el is on screen and the tab is visible. */
    var loop = function (el, draw, fps) {
      var t = 0, last = 0, timer = 0, on = false;
      var step = function () { var n = performance.now(); t += Math.min(n - last, 250) / 1000; last = n; draw(t); };
      var set = function () {
        var run = on && !document.hidden;
        if (run && !timer) { last = performance.now(); timer = setInterval(step, 1000 / (fps || 12)); }
        if (!run && timer) { clearInterval(timer); timer = 0; }
      };
      new IntersectionObserver(function (e) { on = e[e.length - 1].isIntersecting; set(); }, { threshold: 0.15 }).observe(el);
      document.addEventListener('visibilitychange', set);
      draw(0);
    };
    var BLUE = 0xFFE96127, WHITE = 0xFFFFFFFF, INK = 0xFF171312; /* ABGR */
    var out = function (p) { return 1 - Math.pow(1 - Math.min(Math.max(p, 0), 1), 3); };

    /* The three pictures and the dithered seams keep moving, on a 4px grid, only while on screen. */
    var W = 240, H = 300;
    var live = function (name, make) {
      var img = document.querySelector('.job img[src*="' + name + '"]');
      if (!img) return;
      var start = function () {
        var small = document.createElement('canvas'), big = document.createElement('canvas');
        small.width = W; small.height = H; big.width = W * 4; big.height = H * 4;
        var s = small.getContext('2d'), g = big.getContext('2d');
        s.imageSmoothingEnabled = g.imageSmoothingEnabled = false;
        s.drawImage(img, 0, 0, W, H);
        var frame = s.getImageData(0, 0, W, H), px = new Uint32Array(frame.data.buffer), base = px.slice();
        big.setAttribute('role', 'img'); big.setAttribute('aria-label', img.alt);
        var paint = make(px, base);
        img.replaceWith(big);
        loop(big, function (t) { px.set(base); paint(t); s.putImageData(frame, 0, 0); g.drawImage(small, 0, 0, W * 4, H * 4); });
      };
      if (img.complete && img.naturalWidth) start(); else img.addEventListener('load', start, { once: true });
    };
    /* Be found: a search ping spreads out from the pin across the rooftops. */
    live('found', function (px) {
      return function (t) {
        for (var n = 0; n < 2; n++) {
          var p = ((t + 0.4 - n * 0.55) % 3.8) / 2.6; if (p < 0 || p > 1) continue;
          var r = 14 + 118 * out(p) , power = 0.95 * (1 - p);
          for (var y = 100; y < H; y++) for (var x = 0; x < W; x++) {
            var dx = x - 120, dy = (y - 166) / 0.46, d = Math.abs(Math.sqrt(dx * dx + dy * dy) - r);
            if (d > 6) continue;
            var pin = y < 169 && (dx * dx + (y - 108) * (y - 108) < 960 || (y > 112 && Math.abs(dx) < (170 - y) * 0.5 + 1));
            if (!pin && power * (1 - d / 9) > limit[(y & 7) << 3 | (x & 7)]) px[y * W + x] = WHITE;
          }
        }
      };
    });
    /* Be chosen: the five stars switch on, then take turns to twinkle. */
    live('chosen', function (px, base) {
      var stars = [[65, 93], [91, 74], [123, 69], [156, 75], [181, 95]].map(function (c) {
        var cells = [];
        for (var y = c[1] - 18; y <= c[1] + 18; y++) for (var x = c[0] - 18; x <= c[0] + 18; x++) if (base[y * W + x] === WHITE && Math.hypot(x - c[0], y - c[1]) < 18.5) cells.push([x, y]);
        return cells;
      });
      return function (t) {
        stars.forEach(function (cells, n) {
          var on = 0.5 + n * 0.32, level = t < on ? 0 : t < on + 0.17 ? 0.5 : 1;
          var turn = t - 4 - n * 1.1; if (turn > 0 && turn % 5.5 < 0.34) level = 0.55;
          if (level < 1) cells.forEach(function (c) { if (level <= limit[(c[1] & 7) << 3 | (c[0] & 7)]) px[c[1] * W + c[0]] = (c[0] + c[1]) & 1 ? BLUE : INK; });
        });
      };
    });
    /* Be kept: the bell is pressed and the sound rings travel outwards. */
    live('kept', function (px, base) {
      return function (t) {
        var c = (t + 3.2) % 4, shift = 29.5 * out(c / 1.7), down = c < 0.2 ? 3 : 0, x, y;
        for (y = 0; y < 168; y++) for (x = 0; x < W; x++) {
          var dx = x - 120, r = y > 144 ? Math.abs(dx) : Math.hypot(dx, y - 144);
          if (r < 46 || (y > 126 && Math.hypot(x - 121, y - 180) < 54)) continue;
          var q = r - 57 - shift, near = Math.abs(q - 29.5 * Math.round(q / 29.5));
          var power = 0.86 - (r - 57) / 150; if (r < 57) power *= Math.max(0, (r - 46) / 11);
          px[y * W + x] = near < 5.2 && power > limit[(y & 7) << 3 | (x & 7)] ? WHITE : BLUE;
        }
        if (down) for (y = 129; y > 103; y--) for (x = 108; x < 134; x++) px[y * W + x] = y - down > 103 ? base[(y - down) * W + x] : BLUE;
      };
    });
    /* The two dithered seams lap slowly, like water. */
    $('.fade').forEach(function (el) {
      var c = document.createElement('canvas'), R = 56, cols = Math.ceil(Math.max(innerWidth, screen.width) / 2);
      c.width = cols; c.height = R; el.append(c); el.classList.add('is-live');
      c.style.width = cols * 2 + 'px';
      var g = c.getContext('2d'), f = g.createImageData(cols, R), p = new Uint32Array(f.data.buffer);
      loop(el, function (t) {
        for (var x = 0; x < cols; x++) {
          var w = 0.1 * Math.sin(x * 0.017 + t * 0.7) + 0.07 * Math.sin(x * 0.041 - t * 0.5);
          for (var y = 0; y < R; y++) { var e = (y + 0.5) / R; p[y * cols + x] = 1.04 - 1.08 * e + w * 4 * e * (1 - e) > limit[(y & 7) << 3 | (x & 7)] ? BLUE : INK; }
        }
        g.putImageData(f, 0, 0);
      });
    });

    /* The check runs: each part plays once as it arrives. */
    document.documentElement.classList.add('moves');
    $('.services li').forEach(function (li) { once(li, function () { li.classList.add('is-in'); }, 0.2); });
    var rows = $('.score li'); rows.forEach(function (r) { r.classList.add('is-wait'); });
    once(document.querySelector('.score'), async function () {
      await wait(500);
      for (var r of rows) {
        r.classList.replace('is-wait', 'is-checking'); await wait(720);
        r.classList.replace('is-checking', 'is-done'); await wait(120);
      }
    }, 0.4);
    var who = $('.about__who li'), now = -1;
    if (who.length) loop(who[0].parentNode, function (t) { var n = Math.floor(t / 1.5) % who.length; if (n !== now) { if (who[now]) who[now].classList.remove('is-now'); who[now = n].classList.add('is-now'); } }, 5);
    var steps = $('.plan li');
    if (innerWidth <= 760) steps.forEach(function (li) { once(li, function () { li.classList.add('is-on'); }, 0.6); });
    else once(document.querySelector('.plan'), async function () {
      await wait(300);
      for (var li of steps) { li.classList.add('is-on'); await wait(700); }
    }, 0.5);
  })();
})();
