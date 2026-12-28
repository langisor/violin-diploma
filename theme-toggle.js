(function () {
  var root = document.documentElement;
  var button = document.getElementById('theme-toggle');
  var themeColor = document.querySelector('meta[name="theme-color"]');

  function updateTheme(theme) {
    root.setAttribute('data-theme', theme);
    var isDark = theme === 'dark';

    button.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    button.setAttribute('title', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    themeColor.setAttribute('content', isDark ? '#171719' : '#faf7f2');
  }

  var currentTheme = root.getAttribute('data-theme') || 'light';
  updateTheme(currentTheme);

  button.addEventListener('click', function () {
    var nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    localStorage.setItem('violin-diploma-theme', nextTheme);
    updateTheme(nextTheme);
  });
})();
