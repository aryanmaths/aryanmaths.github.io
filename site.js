// Search, open/close all, open the problem named in the URL, and the e-mail address.
(function () {
  // Old links pointed at the home page (#monthly-12619); send them to the journal page.
  var m = location.hash.match(/^#([a-z]+)-(.+)$/);
  if (m && document.body.classList.contains('home-page') && ['monthly','crux','mathmag','cmj','gazette','elemente','gaceta','mathrefl','ssma','ems','pme','ims','parabola'].indexOf(m[1]) >= 0) { location.replace(m[1] + '.html' + location.hash); return; }
  var q = document.getElementById('q');
  var rows = Array.prototype.slice.call(document.querySelectorAll('[data-s]'));
  var hits = document.getElementById('hits'), empty = document.getElementById('empty');
  function filter() {
    var terms = (q.value || '').toLowerCase().trim().split(/\s+/).filter(Boolean), shown = 0;
    rows.forEach(function (r) {
      var ok = terms.every(function (t) { return r.getAttribute('data-s').indexOf(t) >= 0; });
      r.hidden = !ok; if (ok) shown++;
    });
    document.querySelectorAll('.group, .ix').forEach(function (g) {
      var any = g.querySelector('[data-s]:not([hidden])');
      g.hidden = !any;
      var h = g.previousElementSibling;
      if (h && h.classList.contains('issue')) h.hidden = !any;
    });
    if (hits) hits.textContent = terms.length ? shown + ' found' : '';
    if (empty) empty.hidden = shown > 0;
  }
  if (q) { q.addEventListener('input', filter); }
  var oa = document.getElementById('openall'), ca = document.getElementById('closeall');
  if (oa) oa.addEventListener('click', function () { document.querySelectorAll('details.sol:not([hidden])').forEach(function (d) { d.open = true; }); });
  if (ca) ca.addEventListener('click', function () { document.querySelectorAll('details.sol').forEach(function (d) { d.open = false; }); });
  function openHash() {
    var id = decodeURIComponent(location.hash.slice(1)); if (!id) return;
    var el = document.getElementById(id);
    if (el && el.tagName === 'DETAILS') { el.open = true; setTimeout(function () { window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 16, behavior: 'auto' }); }, 30); }
  }
  window.addEventListener('hashchange', openHash); openHash();
  // Assemble the address here so it is not sitting in the HTML for scrapers.
  var a = document.getElementById('mail');
  if (a) { var addr = a.getAttribute('data-u') + '@' + a.getAttribute('data-d'); a.href = 'mailto:' + addr; a.textContent = addr; }
})();
