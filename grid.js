// Project 2060 mark: 100 dots, one per year since independence (1 Oct 1960),
// filled from the bottom-left. A new dot lights every 1 October.
// Grids marked data-animate fill dot by dot on load, in step with the timeline.
(function () {
  var now = new Date();
  var year = now.getFullYear();
  var lit = Math.max(0, Math.min(100, year - 1960 - (now < new Date(year, 9, 1) ? 1 : 0)));
  var pct = lit + '%';
  var DURATION = 1800;
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function order(i) { var r = Math.floor(i / 10), c = i % 10; return (9 - r) * 10 + c; }

  document.querySelectorAll('[data-grid]').forEach(function (el) {
    var on = el.getAttribute('data-on') || '#F2683A';
    var off = el.getAttribute('data-off') || 'rgba(244,239,230,.22)';
    var animate = el.hasAttribute('data-animate') && !still;
    var dots = [];
    for (var i = 0; i < 100; i++) {
      var dot = document.createElement('i');
      var k = order(i);
      dot.style.background = (k < lit && !animate) ? on : off;
      if (animate && k < lit) {
        dot.style.transition = 'background-color .25s ease';
        dots.push({ el: dot, k: k });
      }
      el.appendChild(dot);
    }
    if (animate) {
      requestAnimationFrame(function () {
        dots.forEach(function (d) {
          setTimeout(function () { d.el.style.background = on; }, Math.round(DURATION * (1 - Math.pow(1 - (d.k + 1) / lit, 1 / 3))));
        });
      });
    }
  });

  document.querySelectorAll('[data-lit]').forEach(function (el) { el.textContent = lit; });
  document.querySelectorAll('[data-left]').forEach(function (el) { el.textContent = 100 - lit; });

  var tl = document.querySelector('[data-timeline]');
  var yearEl = document.querySelector('[data-year]');
  var shownYear = 1960 + lit;
  if (tl) tl.style.setProperty('--pct', pct);
  if (tl) tl.setAttribute('aria-label', 'Timeline from 1960 to 2060: ' + lit + ' of 100 years have passed');
  if (!tl || !yearEl || still) { if (yearEl) yearEl.textContent = shownYear; return; }

  tl.classList.add('is-start');
  yearEl.textContent = 1960;
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      tl.classList.remove('is-start');
      var t0 = performance.now();
      (function tick(t) {
        var p = Math.min(1, (t - t0) / DURATION);
        var eased = 1 - Math.pow(1 - p, 3);
        yearEl.textContent = Math.round(1960 + (shownYear - 1960) * eased);
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    });
  });
})();
