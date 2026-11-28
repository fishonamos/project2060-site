// Project 2060 mark: 100 dots, one per year since independence (1 Oct 1960),
// filled from the bottom-left. A new dot lights every 1 October.
(function () {
  var now = new Date();
  var years = now.getFullYear() - 1960 - (now < new Date(now.getFullYear(), 9, 1) ? 1 : 0);
  var lit = Math.max(0, Math.min(100, years));

  document.querySelectorAll('[data-grid]').forEach(function (el) {
    var on = el.getAttribute('data-on') || '#F2683A';
    var off = el.getAttribute('data-off') || 'rgba(244,239,230,.22)';
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 100; i++) {
      var r = Math.floor(i / 10), c = i % 10;
      var k = (9 - r) * 10 + c;
      var dot = document.createElement('i');
      dot.style.background = k < lit ? on : off;
      frag.appendChild(dot);
    }
    el.appendChild(frag);
  });

  document.querySelectorAll('[data-lit]').forEach(function (el) { el.textContent = lit; });
  document.querySelectorAll('[data-left]').forEach(function (el) { el.textContent = 100 - lit; });
})();
