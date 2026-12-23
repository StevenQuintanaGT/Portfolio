(function () {
  try {
    var saved = localStorage.getItem('mq-theme');
    var theme = saved === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#000000' : '#F8F7F4');
  } catch (e) {
    document.documentElement.dataset.theme = 'light';
  }

  try {
    var path = window.location.pathname.replace(/\/+$/, '') || '/';
    var isHome = path === '/' || path === '/es';
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isHome && !window.location.hash && !reduced && !sessionStorage.getItem('mq-intro-seen')) {
      document.documentElement.dataset.intro = 'active';
    }
  } catch (e) {
    // Ignore storage restrictions
  }
})();
