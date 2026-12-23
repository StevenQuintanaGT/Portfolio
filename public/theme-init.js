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
})();
