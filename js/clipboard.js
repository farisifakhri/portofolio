(function (global) {
  'use strict';

  const Portfolio = (global.Portfolio = global.Portfolio || {});

  /**
   * Copies text to clipboard using modern Clipboard API with legacy fallback.
   * @param {string} value
   * @returns {Promise<void>}
   */
  async function copyToClipboard(value) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(value);
      return;
    }

    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }

  /**
   * Initializes copy-email buttons and polite live-region toast announcements.
   */
  Portfolio.initClipboard = function initClipboard() {
    const toast = document.getElementById('toast');
    const buttons = document.querySelectorAll('.copy-email-btn');
    if (!buttons.length) return;

    let toastTimer = null;

    const showToast = (message) => {
      if (!toast) return;
      toast.textContent = message;
      toast.classList.add('is-visible');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.remove('is-visible');
      }, 3000);
    };

    buttons.forEach((button) => {
      button.addEventListener('click', async () => {
        const email = button.getAttribute('data-email') || 'mu.fakhrialfarisi@gmail.com';
        const label = button.querySelector('.copy-label');
        const icon = button.querySelector('i');

        try {
          await copyToClipboard(email);
          showToast('Email address copied to clipboard.');

          if (label) label.textContent = 'Copied';
          if (icon) icon.className = 'fas fa-check';

          setTimeout(() => {
            if (label) label.textContent = 'Copy Email';
            if (icon) icon.className = 'fas fa-copy';
          }, 2000);
        } catch (err) {
          showToast('Unable to copy email automatically.');
        }
      });
    });
  };
})(window);
