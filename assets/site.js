(function () {
  'use strict';

  var topbar = document.getElementById('topbar');
  var progress = document.getElementById('scrollProgress');
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (topbar) topbar.classList.toggle('scrolled', y > 8);
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  var links = document.querySelectorAll('a[download]');
  links.forEach(function (a) {
    a.addEventListener('click', function () {
      this.setAttribute('data-clicked', 'true');
    });
  });

  var faq = document.querySelectorAll('.faq details');
  faq.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!this.open) return;
      faq.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  function bindCopy(btnId, elId) {
    var copyBtn = document.getElementById(btnId);
    var source = document.getElementById(elId);
    if (!copyBtn || !source) return;
    copyBtn.addEventListener('click', function () {
      var text = source.textContent.trim();
      var done = function () {
        var old = copyBtn.textContent;
        copyBtn.textContent = 'Скопировано';
        setTimeout(function () { copyBtn.textContent = old; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {});
      } else {
        var ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  }
  bindCopy('copyHash', 'hashText');
  bindCopy('copyHashAv', 'hashAv');
  bindCopy('copyHashGames', 'hashGames');

  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbCap = document.getElementById('lbCap');
  var shots = Array.prototype.slice.call(document.querySelectorAll('.shot-btn'));
  var current = -1;
  function show(i) {
    if (!lb || !shots.length) return;
    current = (i + shots.length) % shots.length;
    var b = shots[current];
    lbImg.src = b.getAttribute('data-full');
    lbImg.alt = b.querySelector('img') ? b.querySelector('img').alt : '';
    lbCap.textContent = b.getAttribute('data-caption') || '';
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function close() {
    if (!lb) return;
    lb.hidden = true;
    document.body.style.overflow = '';
    lbImg.removeAttribute('src');
  }
  shots.forEach(function (b, i) {
    b.addEventListener('click', function () { show(i); });
  });
  var lbClose = document.getElementById('lbClose');
  var lbPrev = document.getElementById('lbPrev');
  var lbNext = document.getElementById('lbNext');
  if (lbClose) lbClose.addEventListener('click', close);
  if (lbPrev) lbPrev.addEventListener('click', function () { show(current - 1); });
  if (lbNext) lbNext.addEventListener('click', function () { show(current + 1); });
  if (lb) lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (!lb || lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(current - 1);
    else if (e.key === 'ArrowRight') show(current + 1);
  });
})();
