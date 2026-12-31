/* مشتل أبو خالد لتنسيق الحدائق */
(function () {
  'use strict';

  var WHATSAPP = '966553486338';

  /* ---------- loader ---------- */
  var loader = document.getElementById('loader');
  function hideLoader() {
    if (!loader) return;
    loader.classList.add('done');
    setTimeout(function () { loader.style.display = 'none'; }, 700);
  }
  window.addEventListener('load', function () { setTimeout(hideLoader, 500); });
  setTimeout(hideLoader, 2200); // safety net

  /* ---------- header ---------- */
  var header = document.getElementById('header');
  var nav = document.getElementById('nav');
  var burger = document.getElementById('burger');
  function onScroll() {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      nav.classList.remove('open');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

  /* ---------- reveal on scroll ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- counters ---------- */
  var counters = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));
  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    var start = null;
    var dur = 1500;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString('en-US') + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { cio.observe(c); });
  } else {
    counters.forEach(function (c) {
      c.textContent = c.getAttribute('data-count') + (c.getAttribute('data-suffix') || '');
    });
  }

  /* ---------- gallery lightbox ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll('.g-item img'));
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbCap = document.getElementById('lbCap');
  var current = 0;

  function openLb(i) {
    current = (i + items.length) % items.length;
    var img = items[current];
    lbImg.src = img.getAttribute('src');
    lbImg.alt = img.getAttribute('alt') || '';
    var cap = img.parentElement.querySelector('figcaption');
    lbCap.textContent = cap ? cap.textContent : '';
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeLb() {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  items.forEach(function (img, i) {
    img.parentElement.addEventListener('click', function () { openLb(i); });
  });
  lb.querySelector('.lb-close').addEventListener('click', closeLb);
  lb.querySelector('.lb-next').addEventListener('click', function (e) { e.stopPropagation(); openLb(current - 1); });
  lb.querySelector('.lb-prev').addEventListener('click', function (e) { e.stopPropagation(); openLb(current + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });

  /* ---------- video modal ---------- */
  var vm = document.getElementById('videoModal');
  var vmVideo = document.getElementById('vmVideo');
  document.querySelectorAll('.v-card').forEach(function (card) {
    card.addEventListener('click', function () {
      vmVideo.src = card.getAttribute('data-video');
      vm.classList.add('open');
      vm.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      var p = vmVideo.play();
      if (p && p.catch) p.catch(function () {});
    });
  });
  function closeVideo() {
    vm.classList.remove('open');
    vm.setAttribute('aria-hidden', 'true');
    vmVideo.pause();
    vmVideo.removeAttribute('src');
    vmVideo.load();
    document.body.style.overflow = '';
  }
  vm.querySelector('.vm-close').addEventListener('click', closeVideo);
  vm.addEventListener('click', function (e) { if (e.target === vm) closeVideo(); });

  /* ---------- keyboard ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeLb(); closeVideo(); }
    if (!lb.classList.contains('open')) return;
    if (e.key === 'ArrowLeft') openLb(current + 1);
    if (e.key === 'ArrowRight') openLb(current - 1);
  });

  /* ---------- contact form -> whatsapp ---------- */
  var form = document.getElementById('contactForm');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.name.value.trim();
    var phone = form.phone.value.trim();
    var service = form.service.value;
    var area = form.area.value.trim();
    var message = form.message.value.trim();

    if (!name || !phone) {
      alert('اكتب الاسم ورقم الجوال لو سمحت.');
      return;
    }

    var lines = [
      'السلام عليكم، أرغب في خدمة: ' + service,
      'الاسم: ' + name,
      'الجوال: ' + phone
    ];
    if (area) lines.push('الحي: ' + area);
    if (message) lines.push('تفاصيل: ' + message);
    lines.push('(من موقع مشتل أبو خالد لتنسيق الحدائق)');

    var url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n'));
    window.open(url, '_blank', 'noopener');
  });

  /* ---------- year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
