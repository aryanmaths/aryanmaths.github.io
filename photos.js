// Full-size viewer for the photo page: click a photo, use ← → or swipe, Esc to close.
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.grid a'));
  var lb = document.getElementById('lb');
  if (!links.length || !lb) return;
  var img = lb.querySelector('img'), cap = lb.querySelector('.lbcap'), cur = 0, x0 = null;

  function show(i) {
    cur = (i + links.length) % links.length;
    var a = links[cur], fig = a.parentNode.querySelector('figcaption');
    img.src = a.getAttribute('href');
    img.alt = a.querySelector('img').alt;
    cap.textContent = fig ? fig.textContent : '';
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function close() { lb.hidden = true; img.removeAttribute('src'); document.body.style.overflow = ''; }

  links.forEach(function (a, i) {
    a.addEventListener('click', function (e) { e.preventDefault(); show(i); });
  });
  lb.addEventListener('click', function (e) {
    if (e.target === img) { show(cur + (e.offsetX > img.clientWidth / 2 ? 1 : -1)); return; }
    close();
  });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') show(cur + 1);
    else if (e.key === 'ArrowLeft') show(cur - 1);
  });
  lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
  });
})();
