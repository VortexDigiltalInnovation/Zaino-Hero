/* Unica fonte della versione: usata da app.js e dal service worker. */
var APP_VERSION = '66';
var SW_CACHE_NAME = 'zaino-hero-v' + APP_VERSION;
try {
  if (typeof self !== 'undefined') {
    self.APP_VERSION = APP_VERSION;
    self.SW_CACHE_NAME = SW_CACHE_NAME;
  }
} catch (e) {}
try {
  if (typeof window !== 'undefined') {
    window.APP_VERSION = APP_VERSION;
  }
} catch (e) {}
