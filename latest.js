// Fill "Latest essays" on the home page from the blog's Atom feed (/blog/feed.xml).
// The list already in the HTML stays as a fallback if the feed can't be read.
(function () {
  var list = document.querySelector('[data-latest]');
  if (!list || !window.fetch || !window.DOMParser) return;

  function text(el, sel) { var n = el.querySelector(sel); return n ? n.textContent.trim() : ''; }
  function fmt(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return '';
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; }

  fetch('/blog/feed.xml').then(function (r) { return r.ok ? r.text() : Promise.reject(); }).then(function (xml) {
    var entries = new DOMParser().parseFromString(xml, 'application/xml').querySelectorAll('entry');
    if (!entries.length) return;
    var frag = document.createDocumentFragment();
    Array.prototype.slice.call(entries, 0, 5).forEach(function (e) {
      var link = e.querySelector('link[rel="alternate"]') || e.querySelector('link');
      var href = link ? link.getAttribute('href') : '/blog/';
      try { var u = new URL(href, location.href); href = u.pathname; } catch (_) {}
      var li = el('li');
      var meta = [fmt(text(e, 'published')), text(e, 'author name')].filter(Boolean).join(' · ');
      li.appendChild(el('p', 'post-meta', meta));
      var h = el('h3'); var a = el('a', '', text(e, 'title')); a.href = href; h.appendChild(a); li.appendChild(h);
      var s = text(e, 'summary');
      if (s) li.appendChild(el('p', 'summary', s.replace(/<[^>]+>/g, '').slice(0, 220)));
      frag.appendChild(li);
    });
    list.innerHTML = '';
    list.appendChild(frag);
  }).catch(function () {});
})();
