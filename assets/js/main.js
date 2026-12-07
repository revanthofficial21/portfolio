/* Morla Revanth Kumar — portfolio interactions */
(function () {
  'use strict';

  var nav = document.getElementById('nav');
  function onScroll() { if (nav) nav.classList.toggle('scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var burger = document.getElementById('burger');
  var links = document.getElementById('navLinks');
  if (burger && links) {
    burger.addEventListener('click', function () {
      burger.classList.toggle('open');
      links.classList.toggle('open');
      burger.setAttribute('aria-expanded', links.classList.contains('open') ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        burger.classList.remove('open');
        links.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && links.classList.contains('open')) {
        burger.classList.remove('open');
        links.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        burger.focus();
      }
    });
  }

  var page = document.body.getAttribute('data-page');
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    if (a.getAttribute('data-nav') === page) {
      a.classList.add('active');
      a.setAttribute('aria-current', 'page');
    }
  });

  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  var counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var end = parseFloat(el.getAttribute('data-count'));
        var dec = parseInt(el.getAttribute('data-dec') || '0', 10);
        var suffix = el.getAttribute('data-suffix') || '';
        var start = performance.now(), dur = 900;
        function step(now) {
          var p = Math.min((now - start) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = (end * eased).toFixed(dec) + suffix;
          if (p < 1) requestAnimationFrame(step);
          else el.textContent = end.toFixed(dec) + suffix;
        }
        requestAnimationFrame(step);
        co.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { co.observe(c); });
  }

  var form = document.getElementById('contactForm');
  if (form) {
    var status = document.getElementById('cf-status');
    var rules = [
      { id: 'cf-name', err: 'cf-name-err', msg: 'Please enter your name.',
        ok: function (v) { return v.trim().length >= 2; } },
      { id: 'cf-email', err: 'cf-email-err', msg: 'Please enter a valid email address.',
        ok: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); } },
      { id: 'cf-msg', err: 'cf-msg-err', msg: 'Please write at least a sentence.',
        ok: function (v) { return v.trim().length >= 10; } }
    ];
    rules.forEach(function (r) {
      var input = document.getElementById(r.id);
      if (input) input.addEventListener('input', function () {
        this.setAttribute('aria-invalid', 'false');
        document.getElementById(r.err).textContent = '';
        status.textContent = '';
      });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var allGood = true, firstBad = null;
      rules.forEach(function (r) {
        var input = document.getElementById(r.id);
        var good = r.ok(input.value);
        input.setAttribute('aria-invalid', good ? 'false' : 'true');
        document.getElementById(r.err).textContent = good ? '' : r.msg;
        if (!good) { allGood = false; if (!firstBad) firstBad = input; }
      });
      if (!allGood) {
        status.textContent = 'Please fix the highlighted fields.';
        if (firstBad) firstBad.focus();
        return;
      }
      var name = document.getElementById('cf-name').value.trim();
      var email = document.getElementById('cf-email').value.trim();
      var role = document.getElementById('cf-role').value.trim();
      var msg = document.getElementById('cf-msg').value.trim();
      var subject = 'Portfolio enquiry from ' + name;
      var body = 'Name: ' + name + '\nEmail: ' + email + (role ? '\nRole / company: ' + role : '') + '\n\n' + msg;
      window.location.href = 'mailto:revanthofficial21@gmail.com?subject=' +
        encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      status.textContent = 'Opening your email app with the message filled in.';
    });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
