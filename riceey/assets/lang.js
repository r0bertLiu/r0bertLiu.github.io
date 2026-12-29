// Shows English or Chinese. Order: ?lang=en|zh, then the last choice, then the browser language.
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('riceey-lang'); } catch (e) {}
  var param = new URLSearchParams(location.search).get('lang');
  var browserZh = (navigator.languages || [navigator.language || '']).some(function (l) {
    return /^zh/i.test(l);
  });
  var lang = param === 'zh' || param === 'en' ? param : saved || (browserZh ? 'zh' : 'en');

  function apply(next) {
    lang = next;
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang === 'zh' ? 'zh-Hans' : 'en');
    var title = root.getAttribute('data-title-' + lang);
    if (title) document.title = title;
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === lang));
    });
  }

  apply(lang);
  document.addEventListener('DOMContentLoaded', function () {
    apply(lang);
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        var next = b.getAttribute('data-set-lang');
        try { localStorage.setItem('riceey-lang', next); } catch (e) {}
        apply(next);
      });
    });
  });
})();
