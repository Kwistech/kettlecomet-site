/* kettlecomet.com: small enhancements only. No storage, no network. */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  root.classList.add('js');

  var reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function motionOff() { return root.classList.contains('still') || (reduce && reduce.matches); }

  var toggle = d.getElementById('motion-toggle');
  function setStill(on) {
    root.classList.toggle('still', on);
    if (toggle) { toggle.setAttribute('aria-pressed', on ? 'true' : 'false'); }
  }

  var learn = d.querySelector('.learn');
  function play() {
    if (!learn || motionOff()) { return; }
    learn.classList.remove('play');
    void learn.getBoundingClientRect();
    learn.classList.add('play');
  }
  if (learn) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { play(); io.disconnect(); } });
      }, { threshold: 0.4 });
      io.observe(learn);
    } else {
      learn.classList.add('play');
    }
  }

  var replay = d.getElementById('learn-replay');
  // "Play again" while paused turns the pause off, then plays; the automatic first play never does.
  if (replay) { replay.hidden = false; replay.addEventListener('click', function () { setStill(false); play(); }); }

  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener('click', function () { setStill(!root.classList.contains('still')); });
  }

  var hots = Array.prototype.slice.call(d.querySelectorAll('.spot details'));
  hots.forEach(function (h) {
    h.addEventListener('toggle', function () {
      if (h.open) { hots.forEach(function (o) { if (o !== h) { o.open = false; } }); }
    });
  });
  Array.prototype.slice.call(d.querySelectorAll('.spot .badge')).forEach(function (b) {
    b.addEventListener('click', function () {
      var t = d.getElementById(b.getAttribute('data-for'));
      if (!t) { return; }
      t.open = true;
      var s = t.querySelector('summary');
      if (s) { s.focus(); }
    });
  });
})();
