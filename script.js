(function (global) {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const Portfolio = global.Portfolio || {};

    if (typeof Portfolio.initNavigation === 'function') {
      Portfolio.initNavigation();
    }

    if (typeof Portfolio.initClipboard === 'function') {
      Portfolio.initClipboard();
    }

    const currentYear = String(new Date().getFullYear());
    document.querySelectorAll('.current-year').forEach((el) => {
      el.textContent = currentYear;
    });
  });
})(window);
