/* =========================================================
   main.js — Dark Terminal Portfolio
   Vanilla JS: typing effect, nav highlight, fade-in
   ========================================================= */

'use strict';

// --- 1. Typing Effect (Hero Tagline) ----------------------

(function initTyping() {
  const el = document.getElementById('typed-text');
  if (!el) return;

  const titles = [
    'Platform Engineer',
    'Cloud Architect: AWS / GCP / Azure / OCI',
    'Kubernetes Administrator (CKA)',
    'Security Automation Builder',
  ];

  let titleIndex  = 0;
  let charIndex   = 0;
  let isDeleting  = false;

  const TYPE_SPEED    = 75;
  const DELETE_SPEED  = 38;
  const PAUSE_TYPED   = 2200;
  const PAUSE_DELETED = 380;

  function tick() {
    const current = titles[titleIndex];

    if (isDeleting) {
      el.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    if (!isDeleting && charIndex === current.length) {
      setTimeout(function () {
        isDeleting = true;
        tick();
      }, PAUSE_TYPED);
      return;
    }

    if (isDeleting && charIndex === 0) {
      isDeleting  = false;
      titleIndex  = (titleIndex + 1) % titles.length;
      setTimeout(tick, PAUSE_DELETED);
      return;
    }

    setTimeout(tick, isDeleting ? DELETE_SPEED : TYPE_SPEED);
  }

  // Small initial delay so the page settles first
  setTimeout(tick, 600);
}());


// --- 2. Nav Active Highlight on Scroll --------------------

(function initNavHighlight() {
  var sections  = document.querySelectorAll('section[id]');
  var navLinks  = document.querySelectorAll('.nav-links a');
  if (!sections.length || !navLinks.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
        });
        var active = document.querySelector(
          '.nav-links a[href="#' + entry.target.id + '"]'
        );
        if (active) active.classList.add('active');
      }
    });
  }, {
    rootMargin: '-20% 0px -60% 0px',
  });

  sections.forEach(function (s) { observer.observe(s); });
}());


// --- 3. Fade-in on Scroll ---------------------------------

(function initFadeIn() {
  var els = document.querySelectorAll(
    '.job-card, .skill-category, .cert-card, .award-card'
  );
  if (!els.length) return;

  if (!('IntersectionObserver' in window)) {
    // Fallback: just show everything
    els.forEach(function (el) { el.classList.add('visible'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  els.forEach(function (el) { observer.observe(el); });
}());
