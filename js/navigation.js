(function (global) {
  'use strict';

  const Portfolio = (global.Portfolio = global.Portfolio || {});

  /**
   * Initializes accessible mobile navigation menu behavior.
   */
  Portfolio.initNavigation = function initNavigation() {
    const toggleButton = document.getElementById('menu-toggle');
    const menu = document.getElementById('site-menu');
    if (!toggleButton || !menu) return;

    const setMenuOpen = (isOpen, restoreFocus = false) => {
      menu.classList.toggle('is-open', isOpen);
      toggleButton.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (!isOpen && restoreFocus) {
        toggleButton.focus();
      }
    };

    toggleButton.addEventListener('click', () => {
      const currentlyOpen = toggleButton.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!currentlyOpen);
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (menu.classList.contains('is-open')) {
          setMenuOpen(false);
        }
      });
    });

    document.addEventListener('click', (event) => {
      if (
        menu.classList.contains('is-open') &&
        !menu.contains(event.target) &&
        !toggleButton.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.classList.contains('is-open')) {
        setMenuOpen(false, true);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 680 && menu.classList.contains('is-open')) {
        setMenuOpen(false);
      }
    });
  };
})(window);
