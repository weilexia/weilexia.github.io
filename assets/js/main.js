(function () {
  'use strict';

  var root = document.documentElement;

  function readTheme() {
    try {
      return localStorage.getItem('theme');
    } catch (e) {
      return null;
    }
  }

  // 主题切换：手动选择后记住偏好
  var themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {
        // 隐私模式下 localStorage 不可用，忽略即可
      }
    });
  }

  // 未手动选择过时，跟随系统主题变化
  var mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  var onSystemChange = function (event) {
    var saved = readTheme();
    if (saved !== 'dark' && saved !== 'light') {
      root.setAttribute('data-theme', event.matches ? 'dark' : 'light');
    }
  };
  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener('change', onSystemChange);
  } else if (mediaQuery.addListener) {
    mediaQuery.addListener(onSystemChange);
  }

  // 移动端导航展开 / 收起
  var navToggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('site-nav');
  if (navToggle && nav) {
    var setOpen = function (open) {
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      nav.classList.toggle('is-open', open);
    };

    navToggle.addEventListener('click', function () {
      setOpen(navToggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    });
  }
})();
