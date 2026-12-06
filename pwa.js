/*
 * PWA bootstrap: registers the service worker and drives the footer
 * "Install app" button. The state lives on <html data-pwa="...">:
 * "prompt" (the browser offered an install), "ios" (Safari on iOS, which
 * only installs through Share > Add to Home Screen), "installed" or unset.
 * The stylesheet shows the button only for "prompt" and "ios", so it stays
 * hidden when the app is installed or the browser cannot install it.
 */
(function () {
  /*
   * Inside another site's frame (an embedded CV, a preview) there is
   * nothing to install, so the script stays out of the way.
   */
  if (window.self !== window.top) return;
  var root = document.documentElement;
  var script = document.currentScript;
  var swUrl = (script && script.getAttribute('data-sw')) || '/sw.js';
  var deferred = null;
  var standalone =
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true;
  var ios =
    /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  function setState(state) {
    if (state) root.setAttribute('data-pwa', state);
    else root.removeAttribute('data-pwa');
  }

  function toggleHints(button) {
    var hints = document.querySelectorAll('[data-pwa-hint]');
    var open = button.getAttribute('aria-expanded') !== 'true';
    for (var i = 0; i < hints.length; i++) hints[i].hidden = !open;
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (standalone) setState('installed');
  else if (ios) setState('ios');

  window.addEventListener('beforeinstallprompt', function (event) {
    event.preventDefault();
    deferred = event;
    setState('prompt');
  });

  window.addEventListener('appinstalled', function () {
    deferred = null;
    setState('installed');
  });

  document.addEventListener('click', function (event) {
    var button = event.target.closest && event.target.closest('[data-pwa-install]');
    if (!button) return;
    if (deferred) {
      var prompt = deferred;
      deferred = null;
      prompt.prompt();
      prompt.userChoice.then(function (choice) {
        setState(choice.outcome === 'accepted' ? 'installed' : null);
      });
    } else if (root.getAttribute('data-pwa') === 'ios') {
      toggleHints(button);
    }
  });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register(swUrl).then(function (registration) {
        /*
         * Check for a new deploy whenever the tab comes back into view. The
         * worker activates at once and pages are fetched network-first, so
         * the next navigation already shows the new version.
         */
        document.addEventListener('visibilitychange', function () {
          if (document.visibilityState === 'visible') registration.update().catch(function () {});
        });
      }).catch(function () {});
    });
  }
})();
