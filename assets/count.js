// Cookie-free counts via hits.sh for the free resource pages. Never include this in /app.
(function () {
  if (location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) return;
  var base = 'https://hits.sh/zircon1011a-prog.github.io/tablenote/';
  function hit(key) { var i = new Image(); i.referrerPolicy = 'no-referrer'; i.src = base + key + '.svg'; }
  var page = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '');
  hit('r-visit');
  hit('p-' + page);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('app/') === 0) hit('r-open-app');
    else if (href.indexOf('#signup') > -1) hit('r-signup-link');
  });
})();
