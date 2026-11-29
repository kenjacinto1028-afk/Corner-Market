'use strict';

(() => {
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const buttons = document.querySelectorAll('[data-install-app]');
  const dialog = document.querySelector('#install-app');
  const status = document.querySelector('#offline-status');
  let installPrompt;
  buttons.forEach(button => { button.hidden = standalone; });

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    buttons.forEach(button => { button.hidden = true; });
  });

  document.addEventListener('click', async event => {
    if (!event.target.closest('[data-install-app]')) return;
    if (installPrompt) {
      const prompt = installPrompt;
      installPrompt = null;
      try {
        await prompt.prompt();
        return;
      } catch {
        // Fall back to the browser's manual installation steps.
      }
    }
    dialog.showModal();
  });

  if (!window.isSecureContext || !('serviceWorker' in navigator)) {
    status.textContent = 'Open the HTTPS version to enable offline play on this device.';
    return;
  }
  status.textContent = 'Preparing the game for offline play…';
  navigator.serviceWorker.register('./sw.js')
    .then(() => navigator.serviceWorker.ready)
    .then(() => { status.textContent = 'Ready to play offline on this device.'; })
    .catch(() => { status.textContent = 'Offline setup couldn’t finish. Try reopening the game while online.'; });
})();
