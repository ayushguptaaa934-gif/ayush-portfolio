/* Settings. formKey: free key from web3forms.com (sends the form to your Gmail once the site is on your own hosting). */
var SITE = {
  email: "ayushguptaaa934@gmail.com",
  formKey: "2a729b34-6943-41fa-8b62-a0aac330129d",
  techmanicoUrl: ""
};

(function () {
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var fine = window.matchMedia && window.matchMedia('(pointer:fine)').matches;

  /* nav */
  var shell = document.querySelector('.nav-shell'), btn = document.querySelector('.menu-btn');
  if (btn && shell) {
    btn.addEventListener('click', function () {
      var o = shell.classList.toggle('open'); btn.setAttribute('aria-expanded', o ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') shell.classList.remove('open'); });
  }

  /* optional links */
  if (SITE.techmanicoUrl) {
    document.querySelectorAll('[data-link="techmanico"]').forEach(function (a) {
      a.href = SITE.techmanicoUrl; a.target = '_blank'; a.rel = 'noopener'; a.removeAttribute('aria-disabled');
    });
    document.querySelectorAll('[data-text="techmanico"]').forEach(function (s) { s.textContent = SITE.techmanicoUrl.replace(/^https?:\/\//, ''); });
  }

  /* copy buttons */
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-copy'), old = b.textContent;
      function done() { b.textContent = 'Copied'; setTimeout(function () { b.textContent = old; }, 1600); }
      try { navigator.clipboard.writeText(v).then(done, function () { b.textContent = v; }); } catch (e) { b.textContent = v; }
    });
  });

  /* stage parallax (hero visuals on every page) */
  if (fine && !calm) {
    document.querySelectorAll('.stage').forEach(function (stage) {
      stage.addEventListener('pointermove', function (e) {
        var r = stage.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        stage.style.setProperty('--ry', (x * 14).toFixed(2) + 'deg');
        stage.style.setProperty('--rx', (-y * 10).toFixed(2) + 'deg');
      });
      stage.addEventListener('pointerleave', function () {
        stage.style.setProperty('--ry', '0deg'); stage.style.setProperty('--rx', '0deg');
      });
    });
  }

  /* hover tilt and spotlight on every card */
  var sel = '.card,.feature,.tl,.browser,.glass.pad,.quick,.facts';
  document.querySelectorAll(sel).forEach(function (el) {
    if (el.closest('.nav') || el.tagName === 'FORM' || el.classList.contains('stage')) return;
    el.classList.add('tilt');
    if (!fine || calm) return;
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      var max = r.width > 700 ? 2 : (el.classList.contains('sk') ? 0 : 5);
      el.style.setProperty('--try', ((x - .5) * 2 * max).toFixed(2) + 'deg');
      el.style.setProperty('--trx', ((.5 - y) * 2 * max).toFixed(2) + 'deg');
      el.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
      el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
    });
    el.addEventListener('pointerleave', function () {
      el.style.setProperty('--try', '0deg'); el.style.setProperty('--trx', '0deg');
    });
  });

  /* skills: the hovered card flies to the centre, and goes back when the pointer leaves */
  var orbit = document.querySelector('.orbit');
  if (orbit) {
    var slots = orbit.querySelectorAll('.sk-slot');
    function activate(slot) {
      var card = slot.querySelector('.sk');
      var o = orbit.getBoundingClientRect(), c = slot.getBoundingClientRect();
      card.style.setProperty('--tx', ((o.left + o.width / 2) - (c.left + c.width / 2)).toFixed(1) + 'px');
      card.style.setProperty('--ty', ((o.top + o.height / 2) - (c.top + c.height / 2)).toFixed(1) + 'px');
      orbit.classList.add('focus');
      slots.forEach(function (k) { var on = k === slot; k.classList.toggle('on', on); k.querySelector('.sk').classList.toggle('on', on); });
    }
    function reset(slot) {
      var card = slot.querySelector('.sk');
      card.style.setProperty('--tx', '0px'); card.style.setProperty('--ty', '0px');
      slot.classList.remove('on'); card.classList.remove('on');
      if (!orbit.querySelector('.sk-slot.on')) orbit.classList.remove('focus');
    }
    slots.forEach(function (slot) {
      var card = slot.querySelector('.sk');
      slot.addEventListener('pointerenter', function () { activate(slot); });
      slot.addEventListener('pointerleave', function () { reset(slot); });
      card.addEventListener('focus', function () { activate(slot); });
      card.addEventListener('blur', function () { reset(slot); });
    });
  }

  /* work filters */
  var fb = document.querySelectorAll('.fbtn');
  if (fb.length) {
    fb.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-f');
        fb.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        document.querySelectorAll('#workgrid>[data-type]').forEach(function (it) { it.hidden = !(f === 'all' || it.getAttribute('data-type') === f); });
      });
    });
  }

  /* resume download */
  var dls = document.querySelectorAll('[data-download]');
  if (dls.length && window.claude && window.claude.use) {
    window.claude.use('downloads').then(function (d) {
      if (!d) return;
      dls.forEach(function (a) {
        a.addEventListener('click', function (e) {
          e.preventDefault();
          fetch('resume.pdf').then(function (r) { return r.blob(); })
            .then(function (blob) { return d.save({ filename: 'Ayush-Gupta-Resume.pdf', data: blob }); })
            .catch(function (err) { if (!err || err.code !== 'declined') window.open('resume.pdf', '_blank'); });
        });
      });
    }).catch(function () {});
  }

  /* typewriter */
  var paras = Array.prototype.slice.call(document.querySelectorAll('.typed p'));
  if (paras.length && !calm) {
    var texts = paras.map(function (p) { return p.textContent; });
    paras.forEach(function (p) { p.style.minHeight = p.offsetHeight + 'px'; p.setAttribute('aria-label', p.textContent); p.textContent = ''; });
    var started = false;
    function start() {
      if (started) return; started = true;
      var i = 0;
      (function next() {
        if (i >= paras.length) return;
        var p = paras[i], t = texts[i], n = 0; p.classList.add('caret');
        var iv = setInterval(function () {
          n += 2; p.textContent = t.slice(0, n);
          if (n >= t.length) { clearInterval(iv); p.textContent = t; p.classList.remove('caret'); i++; setTimeout(next, 220); }
        }, 16);
      })();
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { start(); io.disconnect(); } }, { threshold: .2 });
      io.observe(paras[0]);
    } else start();
  }

  /* contact form */
  var form = document.getElementById('contact-form');
  if (form) {
    var stat = document.getElementById('fstat');
    function openMail(d, note) {
      var body = 'Hi Ayush,\n\n' + d.message + '\n\nFrom: ' + d.name + ' (' + d.email + ')';
      stat.textContent = note;
      window.location.href = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent(d.subject) + '&body=' + encodeURIComponent(body);
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = { name: form.name.value.trim(), email: form.email.value.trim(), subject: form.subject.value.trim() || 'Portfolio enquiry', message: form.message.value.trim() };
      if (!d.name || !d.email || !d.message) { stat.textContent = 'Please fill in your name, email and message.'; return; }
      if (SITE.formKey) {
        stat.textContent = 'Sending...';
        fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ access_key: SITE.formKey, name: d.name, email: d.email, subject: d.subject, message: d.message }) })
          .then(function (r) { return r.json(); })
          .then(function (j) { if (j.success) { stat.textContent = 'Message sent. I will reply to ' + d.email + '.'; form.reset(); } else { throw new Error(); } })
          .catch(function () { openMail(d, 'Could not send from this page, so I am opening your email app. If nothing opens, write to ' + SITE.email + '.'); });
      } else {
        var body = 'Hi Ayush,\n\n' + d.message + '\n\nFrom: ' + d.name + ' (' + d.email + ')';
        stat.textContent = 'Opening your email app. If nothing opens, write to ' + SITE.email + '.';
        window.location.href = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent(d.subject) + '&body=' + encodeURIComponent(body);
      }
    });
  }
})();
