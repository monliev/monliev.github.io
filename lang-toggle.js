(function () {
  var container = document.querySelector('[data-lang-root]');
  if (!container) return;

  var buttons = Array.prototype.slice.call(container.querySelectorAll('.lang-btn[data-set-lang]'));
  var sections = Array.prototype.slice.call(container.querySelectorAll('[data-lang]'));
  if (!buttons.length || !sections.length) return;

  function applyLang(lang, persist) {
    var valid = sections.some(function (el) { return el.getAttribute('data-lang') === lang; });
    var target = valid ? lang : (container.getAttribute('data-default-lang') || 'id');

    sections.forEach(function (el) {
      el.classList.toggle('is-hidden', el.getAttribute('data-lang') !== target);
    });
    buttons.forEach(function (btn) {
      var active = btn.getAttribute('data-set-lang') === target;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    document.documentElement.lang = target;

    if (persist) {
      try { localStorage.setItem('monliev_legal_lang', target); } catch (_) {}
      try {
        var url = new URL(window.location.href);
        url.searchParams.set('lang', target);
        window.history.replaceState({}, '', url.toString());
      } catch (_) {}
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLang(btn.getAttribute('data-set-lang'), true);
    });
  });

  var initial = container.getAttribute('data-default-lang') || 'id';
  try {
    var params = new URLSearchParams(window.location.search);
    var q = params.get('lang');
    if (q === 'id' || q === 'en') {
      initial = q;
    } else {
      var saved = localStorage.getItem('monliev_legal_lang');
      if (saved === 'id' || saved === 'en') initial = saved;
    }
  } catch (_) {}

  applyLang(initial, false);
})();
