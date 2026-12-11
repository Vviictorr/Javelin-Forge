/* Javelin Forge · núcleo: navegación persistida, instalación y copia de seguridad.
   Script clásico (sin módulos) para que el ZIP abierto como file:// siga funcionando.
   Regla de cada ronda: subir la caché de sw.js Y la marca de versión visible. */
(function (global) {
  'use strict';
  var APP_VERSION = 'Javelin Forge v1 · 11 dic 2026';
  var VIEWS = ['play', 'deck', 'chest'];
  var NAV_KEY = 'javelinforge_nav_v1';

  function isValidView(v) { return VIEWS.indexOf(v) !== -1; }

  function parseNavState(raw) {
    try {
      var s = typeof raw === 'string' ? JSON.parse(raw) : raw;
      if (s && isValidView(s.view)) return { view: s.view };
    } catch (e) { /* estado corrupto: se ignora */ }
    return { view: 'play' };
  }

  function serializeNavState(view) {
    return JSON.stringify({ view: isValidView(view) ? view : 'play' });
  }

  /* Estado del botón de instalación:
     installed = ya se ejecuta como app · ready = hay instalador nativo ·
     file = abierto como archivo local · unavailable = el navegador no lo ofrece */
  function getInstallState(opts) {
    opts = opts || {};
    if (opts.standalone) return 'installed';
    if (opts.protocol === 'file:') return 'file';
    if (opts.hasPrompt) return 'ready';
    return 'unavailable';
  }

  function num(v, min) {
    var n = Number(v);
    return isFinite(n) && n >= min ? n : null;
  }

  /* Valida y normaliza una copia de seguridad. Acepta el formato envuelto
     {app, version, data} y también el estado crudo. Devuelve {ok, data|error}.
     Nunca inventa progreso: lo que falte o esté mal se descarta o se rechaza. */
  function validateBackup(obj) {
    if (!obj || typeof obj !== 'object') return { ok: false, error: 'La copia no es un objeto válido.' };
    var d = obj.data && typeof obj.data === 'object' ? obj.data : obj;
    if (!d.cards || typeof d.cards !== 'object' || Array.isArray(d.cards)) {
      return { ok: false, error: 'La copia no contiene las cartas del juego.' };
    }
    var cards = {};
    Object.keys(d.cards).forEach(function (k) {
      var i = Number(k), c = d.cards[k];
      if (!Number.isInteger(i) || i < 0 || i > 11 || !c || typeof c !== 'object') return;
      var n = num(c.n, 0), l = num(c.l, 1);
      if (n === null || l === null) return;
      cards[i] = { n: Math.floor(n), l: Math.min(5, Math.floor(l)) };
    });
    if (!Object.keys(cards).length) return { ok: false, error: 'La copia no contiene ninguna carta válida.' };
    var fallback = [0, 3, 6, 9];
    var build = fallback.map(function (def, slot) {
      var v = Array.isArray(d.build) ? Number(d.build[slot]) : NaN;
      return Number.isInteger(v) && cards[v] ? v : (cards[def] ? def : Number(Object.keys(cards)[0]));
    });
    var coins = num(d.coins, 0), best = num(d.best, 0), chest = num(d.chest, 0);
    return {
      ok: true,
      data: {
        coins: coins === null ? 0 : Math.floor(coins),
        cards: cards,
        build: build,
        best: best === null ? 0 : best,
        chest: chest === null ? 0 : Math.floor(chest)
      }
    };
  }

  function makeBackup(state, now) {
    return {
      app: 'javelin-forge',
      version: 1,
      exportedAt: new Date(now || Date.now()).toISOString(),
      data: state
    };
  }

  var api = {
    APP_VERSION: APP_VERSION,
    VIEWS: VIEWS,
    NAV_KEY: NAV_KEY,
    isValidView: isValidView,
    parseNavState: parseNavState,
    serializeNavState: serializeNavState,
    getInstallState: getInstallState,
    validateBackup: validateBackup,
    makeBackup: makeBackup
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.JavelinCore = api;

  /* En el navegador: captura temprana del instalador, antes de que el
     resto de la app termine de cargar, para que el evento no se pierda. */
  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    global.__jfInstallPrompt = null;
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      global.__jfInstallPrompt = e;
      document.dispatchEvent(new Event('jf-install-ready'));
    });
    window.addEventListener('appinstalled', function () {
      global.__jfInstallPrompt = null;
      document.dispatchEvent(new Event('jf-installed'));
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);
