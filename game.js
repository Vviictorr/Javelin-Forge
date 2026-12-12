/* Javelin Forge v7.6 · interfaz y partido. La lógica pura vive en core.js. */
(function () {
  'use strict';
  var JF = window.JF;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var fmt = function (n) { return Math.round(n).toLocaleString('es-ES'); };
  var fmtM = function (n) { return n ? n.toFixed(2).replace('.', ',') + ' m' : '—'; };


  /* ---------- Iconos propios (SVG, sin emojis) ---------- */
  var ICON_PATHS = {
    marca: '<path d="M5 19 L17 7"/><path d="M17 7 l3-3-1 5z" fill="currentColor" stroke="none"/><path d="M5 19 l4-1-3-3z" fill="currentColor" stroke="none"/>',
    moneda: '<circle cx="12" cy="12" r="8"/><path d="M12 8v8M9.5 10.2c.6-.8 4.4-.8 5 .4.5 1-.4 1.7-2.5 2s-3 1-2.5 2c.6 1.2 4.4 1.2 5 .4"/>',
    trofeo: '<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4M12 14v3M8 20h8M10 17h4l.6 3H9.4z"/>',
    ayuda: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5A2.6 2.6 0 1 1 12 12.4V14"/><circle cx="12" cy="17" r=".6" fill="currentColor"/>',
    sonido: '<path d="M4 10v4h3l5 4V6l-5 4z"/><path d="M15.5 9.5a4 4 0 0 1 0 5M18 7a7.5 7.5 0 0 1 0 10"/>',
    silencio: '<path d="M4 10v4h3l5 4V6l-5 4z"/><path d="M16 10l5 5M21 10l-5 5"/>',
    inicio: '<path d="M4 11l8-7 8 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
    cartas: '<rect x="5" y="4" width="12" height="16" rx="2"/><path d="M9 4l8 2-3 14"/>',
    sobre: '<path d="M6 8h12l-1 12H7z"/><path d="M6 8l2-4h8l2 4M9 12h6"/>',
    pase: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h4"/>',
    perfil: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c1.4-3.4 4-5 7-5s5.6 1.6 7 5"/>',
    buscar: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    llama: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.6 2.2-5C10 9.4 10.6 11 12 11.6 11.4 8.8 11.6 5.8 12 3z"/>',
    diana: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/>',
    viento: '<path d="M3 8h10a3 3 0 1 0-3-3M3 13h14a3 3 0 1 1-3 3M3 18h7"/>',
    rayo: '<path d="M13 2L5 13h5l-1.5 9L17 11h-5z"/>',
    estadio: '<path d="M4 20V10M20 20V10M4 10c2.7-2 5.3-3 8-3s5.3 1 8 3M4 14c2.7-1.6 5.3-2.4 8-2.4s5.3.8 8 2.4M2 20h20"/>',
    medalla: '<circle cx="12" cy="14" r="5.5"/><path d="M8.5 9.5L6 3h4l2 4 2-4h4l-2.5 6.5"/>',
    diamante: '<path d="M7 4h10l3 5-8 11L4 9z"/><path d="M4 9h16M12 20L8.5 9l2-5M12 20l3.5-11-2-5"/>',
    globo: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.3 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.3-3.8-8.5s1.2-6.1 3.8-8.5z"/>',
    corona: '<path d="M4 18h16M4 18L3 8l6 4 3-7 3 7 6-4-1 10z"/>',
    origen: '<path d="M12 21v-8"/><path d="M12 13c0-4 3-6.5 7-6.5 0 4-2.5 6.5-7 6.5zM12 10C12 6.5 9.5 4.5 6 4.5c0 3.5 2 5.5 6 5.5z"/>',
    forja: '<path d="M14 4l6 6M11 7l6 6-3 3-6-6z"/><path d="M8 13L3 18l3 3 5-5"/>',
    conjunto: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    evento: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
    cohete: '<path d="M12 3c3 2.4 4.5 6 4.5 10l-4.5 4.5L7.5 13C7.5 9 9 5.4 12 3z"/><circle cx="12" cy="9" r="1.8"/><path d="M7.5 13L4 17l3.5-.5M16.5 13L20 17l-3.5-.5"/>',
    estrella: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"/>',
    dados: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="8.5" cy="8.5" r="1.3" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.3" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8.5" r="1.3" fill="currentColor" stroke="none"/><circle cx="8.5" cy="15.5" r="1.3" fill="currentColor" stroke="none"/>',
    candado: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    fragmento: '<path d="M12 3l5 7-5 11L7 10z"/><path d="M7 10h10M12 3L9.5 10 12 21l2.5-11z"/>',
    punta: '<path d="M4 20L17 7"/><path d="M17 7l3.5-3.5L19 10z" fill="currentColor" stroke="none"/>',
    asta: '<path d="M3 21L21 3"/><path d="M8 16l2 2M13 11l2 2"/>',
    encordado: '<path d="M3 21L21 3"/><path d="M9 12l3 3M11.5 9.5l3 3M14 7l3 3"/>',
    cola: '<path d="M7 17L21 3"/><path d="M7 17l-3.5-.5L6 13M7 17l-.5 3.5L10 18"/>',
    botas: '<path d="M7 3v10l9 3.5V20H7z"/><path d="M7 20v1.5M12 20v1.5M16 20v1.5"/>',
    guante: '<path d="M8 21v-9a2.5 2.5 0 0 1 5 0V7a2.5 2.5 0 0 1 5 0v6a7 7 0 0 1-7 8z"/>',
    zapatillas: '<path d="M3 17c4-.5 7-2 9.5-5l2 2.5c2 .8 4.2 1.3 6.5 1.5v3H3z"/><path d="M6 19v2M11 19v2M16 19v2"/>',
    camiseta: '<path d="M9 4L4 7l2 4 2-1v10h8V10l2 1 2-4-5-3a3 3 0 0 1-6 0z"/>',
    faja: '<rect x="3" y="9" width="18" height="7" rx="2"/><path d="M3 12.5h18M12 9v7"/><rect x="10" y="10.5" width="4" height="4" rx="1"/>',
    codera: '<path d="M6 4l7 7a5 5 0 0 0 7 5"/><path d="M4 8l6 6M9 3l6 6"/><circle cx="13" cy="11" r="3.2"/>'
  };
  function icon(name, cls) {
    return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" ' +
      'aria-hidden="true">' + (ICON_PATHS[name] || ICON_PATHS.estrella) + '</svg>';
  }
  function hydrateIcons(root) {
    Array.prototype.forEach.call((root || document).querySelectorAll('[data-icon]'), function (el) {
      el.innerHTML = icon(el.dataset.icon);
    });
  }

  /* ---------- Estado y guardado a prueba de balas (v7.6) ----------
     Hoy el progreso vive SOLO en este dispositivo (localStorage).
     La clave principal no cambia al actualizar; cada guardado lleva
     fecha y huella, se escribe primero en una clave temporal y se
     verifica leyéndolo, y quedan tres copias internas rotativas
     (reciente / horaria / diaria). Al arrancar, si la principal está
     corrupta se recupera la copia interna más nueva en vez de
     empezar de cero. La copia a un archivo (Perfil) es la forma de
     llevar el progreso a otro móvil hasta que exista la nube. */
  var JF_CLOUD_CONFIG = null; /* Sin configuración: nube desactivada y segura.
    Cuando Víctor cree su proyecto Firebase, su configuración irá aquí
    (nunca claves de sus otras apps) y se enchufará Auth + Firestore. */
  var saveInfo = { lastSavedAt: 0, recovered: false, source: 'nuevo',
    error: '', persistent: null, legacy: false };
  var state;
  (function loadSavedGame() {
    var texts = [null, null, null, null];
    try {
      texts[0] = localStorage.getItem(JF.SAVE_KEY);
      JF.SAVE_BACKUP_KEYS.forEach(function (k, i) { texts[i + 1] = localStorage.getItem(k); });
    } catch (e) { /* sin acceso a localStorage: partida nueva en memoria */ }
    var chosen = JF.chooseSavedGame(texts);
    state = chosen.state;
    saveInfo.recovered = chosen.recovered;
    saveInfo.source = chosen.source;
    saveInfo.legacy = chosen.legacy;
    saveInfo.lastSavedAt = chosen.savedAt || 0;
    /* Guardado antiguo sin sobre: antes de migrarlo, su texto tal cual
       queda guardado en la copia diaria. Actualizar nunca borra. */
    if (chosen.legacy && texts[0]) {
      try {
        if (!texts[3]) localStorage.setItem(JF.SAVE_BACKUP_KEYS[2], texts[0]);
      } catch (e) { /* ok */ }
    }
  })();
  var saveWarned = false;
  var lastSavedHash = '';
  function stateHash() {
    try { return JF.saveChecksum(JSON.stringify(state)); } catch (e) { return ''; }
  }
  function readBackupAts() {
    return JF.SAVE_BACKUP_KEYS.map(function (k) {
      try {
        var parsed = JF.parseSavedGame(localStorage.getItem(k));
        return parsed.ok ? parsed.savedAt : 0;
      } catch (e) { return 0; }
    });
  }
  function writeSaveText(text, now) {
    /* Temporal -> verificar -> principal -> verificar. Si algo falla
       a mitad, la principal anterior sigue intacta. */
    localStorage.setItem(JF.SAVE_TMP_KEY, text);
    if (localStorage.getItem(JF.SAVE_TMP_KEY) !== text) throw new Error('verificación temporal');
    localStorage.setItem(JF.SAVE_KEY, text);
    if (localStorage.getItem(JF.SAVE_KEY) !== text) throw new Error('verificación principal');
    try { localStorage.removeItem(JF.SAVE_TMP_KEY); } catch (e) { /* ok */ }
    var refresh = JF.backupSlotsToRefresh(readBackupAts(), now);
    JF.SAVE_BACKUP_KEYS.forEach(function (k, i) {
      if (!refresh[i]) return;
      try { localStorage.setItem(k, text); } catch (e) { /* la principal ya está */ }
    });
    try {
      localStorage.setItem(JF.SAVE_META_KEY, JSON.stringify(
        { lastSavedAt: now, version: '7.6' }));
    } catch (e) { /* ok */ }
  }
  function save() {
    var now = Date.now();
    try {
      writeSaveText(JF.makeSaveEnvelope(state, now), now);
      saveInfo.lastSavedAt = now; saveInfo.error = ''; saveWarned = false;
      lastSavedHash = stateHash();
      renderSaveStatus();
      return true;
    } catch (e) {
      /* Si el navegador va justo de espacio, suelta lo prescindible
         (temporal y navegación) y reintenta solo la principal.
         Nunca se borran las copias internas para hacer sitio. */
      try {
        localStorage.removeItem(JF.SAVE_TMP_KEY);
        localStorage.removeItem('javelinforge_nav_v2');
        localStorage.setItem(JF.SAVE_KEY, JF.makeSaveEnvelope(state, now));
        saveInfo.lastSavedAt = now; saveInfo.error = ''; saveWarned = false;
        lastSavedHash = stateHash();
        renderSaveStatus();
        return true;
      } catch (e2) {
        saveInfo.error = 'No se pudo guardar en este dispositivo.';
        renderSaveStatus();
        if (!saveWarned) {
          saveWarned = true;
          setTimeout(function () {
            toast('⚠ No se pudo guardar tu progreso en este dispositivo. ' +
              'Ve a Perfil → Tu progreso y guarda una copia en un archivo.');
          }, 600);
        }
        return false;
      }
    }
  }
  /* Antes de sustituir el progreso (importar) o borrarlo (reiniciar),
     el actual queda en la copia interna reciente: si luego algo sale
     mal, hay a qué volver. Reiniciar además limpia las copias viejas
     para que una recuperación no resucite lo borrado a propósito. */
  function stashCurrentSave() {
    try {
      localStorage.setItem(JF.SAVE_BACKUP_KEYS[0],
        JF.makeSaveEnvelope(state, Date.now()));
    } catch (e) { /* ok */ }
  }
  function clearInternalBackups() {
    JF.SAVE_BACKUP_KEYS.forEach(function (k) {
      try { localStorage.removeItem(k); } catch (e) { /* ok */ }
    });
  }
  function fmtSaveDate(ts) {
    if (!ts) return 'todavía no';
    try {
      return new Date(ts).toLocaleString('es-ES',
        { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    } catch (e) { return 'hace poco'; }
  }
  function renderSaveStatus() {
    var el = $('save-status');
    if (!el) return;
    var cloud = JF.cloudSaveStatus(JF_CLOUD_CONFIG);
    var info = state.saveInfo || {};
    el.innerHTML =
      (saveInfo.error
        ? '<p class="save-error"><b>' + esc(saveInfo.error) + '</b> ' +
          'Guarda una copia en un archivo ahora para no perder tu progreso.</p>'
        : '<p>Guardado automático en este dispositivo: <b>' +
          (saveInfo.lastSavedAt ? 'última vez ' + esc(fmtSaveDate(saveInfo.lastSavedAt)) : 'al jugar') +
          '</b>. Hay copias internas de seguridad por si un guardado se daña.</p>') +
      '<p>Última copia en un archivo: <b>' + esc(fmtSaveDate(info.lastExportAt)) + '</b>.</p>' +
      '<p class="muted">' + esc(cloud.label) + '</p>';
  }
  /* Dos pestañas (v6.2): si otra pestaña guarda progreso más nuevo,
     esta lo adopta en vez de sobrescribirlo al cerrarse. En pleno
     partido se espera a salir para no cambiar el suelo bajo los pies. */
  var pendingExternalState = null;
  window.addEventListener('storage', function (e) {
    if (!e || e.key !== JF.SAVE_KEY || !e.newValue) return;
    try {
      var parsedIncoming = JF.parseSavedGame(e.newValue);
      if (!parsedIncoming.ok) return;
      var incoming = parsedIncoming.state;
      if (match && !$('match').classList.contains('hidden')) { pendingExternalState = incoming; return; }
      state = incoming; rival = JF.makeRival(state.division);
      saveInfo.lastSavedAt = parsedIncoming.savedAt || saveInfo.lastSavedAt;
      lastSavedHash = stateHash(); renderAll();
      toast('Progreso actualizado desde otra pestaña.');
    } catch (err) { /* copia ilegible: se ignora */ }
  });
  var rival = JF.makeRival(state.division);
  var selectedMode = 'liga';
  var dailyMode = false;
  var slotFilter = 'todas';
  /* Cartas v6.4: dos subpestañas y vista 360° arrastrable. */
  var cardsTab = 'jabalina';
  var JAVELIN_SLOTS = ['punta', 'asta', 'encordado', 'cola'];
  var ATHLETE_SLOTS = ['camiseta', 'faja', 'codera', 'guante', 'botas', 'zapatillas'];
  var javelinAngle = 25, athleteAngle = 0;
  try {
    cardsTab = localStorage.getItem('javelinforge_cards_tab') === 'personaje' ? 'personaje' : 'jabalina';
  } catch (e) { /* ok */ }
  var cardSearch = '', rarityFilter = 'todas', setFilter = 'todos';
  var onlyNew = false, onlyFav = false;
  var eventMode = false;
  var pendingDrill = null; /* ejercicio del entrenador elegido en Inicio (v5.2) */
  var currentView = 'home';
  var dirtyViews = {}; /* vistas por repintar cuando se abran (v6.3) */
  var toastTimer = null, toastQueue = [], toastBusy = false;
  /* v3.5: cola de avisos. Ningún aviso (racha diaria incluida) tapa el
     VS ni el partido: si hay partido abierto se guarda y sale al volver
     a Inicio, uno tras otro, sin pisarse entre ellos. */
  function toast(msg) {
    if (!msg) return;
    toastQueue.push(String(msg));
    pumpToast();
  }
  function pumpToast() {
    if (toastBusy || !toastQueue.length) return;
    if (document.body.classList.contains('match-open')) return;
    var t = $('toast'); if (!t) return;
    toastBusy = true;
    t.onclick = dismissToast; /* v5.8: tocar el aviso lo cierra */
    t.title = 'Toca para cerrar';
    t.textContent = toastQueue.shift();
    t.classList.remove('hidden');
    t.classList.remove('toast-in'); void t.offsetWidth; t.classList.add('toast-in');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(dismissToast, 3000);
  }
  function dismissToast() {
    var t = $('toast');
    clearTimeout(toastTimer);
    if (t) t.classList.add('hidden');
    toastBusy = false; pumpToast();
  }
  function holdToastsForMatch() {
    var t = $('toast');
    if (t && !t.classList.contains('hidden') && t.textContent) {
      toastQueue.unshift(t.textContent);
    }
    clearTimeout(toastTimer); toastBusy = false;
    if (t) t.classList.add('hidden');
  }

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  /* v3.6 modo tranquilo: ajuste propio además del sistema. */
  function calmVisuals() { return reducedMotion.matches || !!state.calmMode; }
  /* v4.2 texto grande: ajuste opcional guardado, sin tocar progreso. */
  function applyTextSize() {
    document.body.classList.toggle('large-text', !!state.largeText);
  }
  /* v4.9 colores seguros: azul/naranja en vez de verde/rojo. */
  function applyColorSafe() {
    document.body.classList.toggle('color-safe', !!state.colorSafe);
    document.body.classList.toggle('calm-mode', calmVisuals());
  }
  function safePalette() { return JF.colorSafePalette(!!state.colorSafe); }
  /* Vibración háptica opcional (ajuste en Perfil, guardado en el estado). */
  function buzz(pattern) {
    if (state.haptics === false) return;
    try {
      if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) {
        navigator.vibrate(pattern);
      }
    } catch (e) { /* sin vibración */ }
  }
  /* Logros recién desbloqueados: paga core, aquí solo se anuncia. */
  function announceAchievements(fresh) {
    if (!fresh || !fresh.length) return;
    var total = fresh.reduce(function (a, x) { return a + x.reward; }, 0);
    toast(fresh.length > 2
      ? fresh.length + ' logros desbloqueados (+' + total + ' monedas). Míralos en Perfil'
      : fresh.map(function (x) { return x.name; }).join(' · ') +
        ' (+' + total + ' monedas)');
    buzz([30, 50, 30, 50, 90]);
    sfx.rare();
  }

  /* ---------- Sonido (WebAudio generado, sin archivos) ---------- */
  var audioCtx = null;
  function audioOut(gainNode, pan, dur) {
    /* v4.2: estéreo cuando el navegador lo permite. pan numérico fijo o
       'sweep' para que el vuelo cruce de izquierda a derecha. */
    try {
      if (pan != null && audioCtx.createStereoPanner) {
        var panner = audioCtx.createStereoPanner();
        if (pan === 'sweep') {
          panner.pan.setValueAtTime(-0.65, audioCtx.currentTime);
          panner.pan.linearRampToValueAtTime(0.65, audioCtx.currentTime + Math.max(0.1, dur || 0.5));
        } else panner.pan.value = Math.max(-1, Math.min(1, pan));
        gainNode.connect(panner); panner.connect(audioCtx.destination); return;
      }
    } catch (e) { /* mono */ }
    gainNode.connect(audioCtx.destination);
  }
  function beep(freq, dur, type, vol, slideTo, pan) {
    if (!state.sound) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      var o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = type || 'sine'; o.frequency.value = freq;
      if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, audioCtx.currentTime + dur);
      g.gain.setValueAtTime(vol || 0.12, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      o.connect(g); audioOut(g, pan, dur);
      o.start(); o.stop(audioCtx.currentTime + dur);
    } catch (e) { /* sin audio */ }
  }
  function noise(dur, vol, filterFreq, slideTo, pan) {
    if (!state.sound) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      var len = Math.floor(audioCtx.sampleRate * dur);
      var buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      var data = buf.getChannelData(0);
      for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      var src = audioCtx.createBufferSource(); src.buffer = buf;
      var filter = audioCtx.createBiquadFilter(); filter.type = 'bandpass';
      filter.frequency.value = filterFreq || 800; filter.Q.value = 0.8;
      if (slideTo) filter.frequency.exponentialRampToValueAtTime(slideTo, audioCtx.currentTime + dur);
      var g = audioCtx.createGain();
      g.gain.setValueAtTime(vol || 0.1, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      src.connect(filter); filter.connect(g); audioOut(g, pan, dur);
      src.start();
    } catch (e) { /* sin audio */ }
  }
  var sfx = {
    click: function () { beep(660, 0.07, 'triangle', 0.06); },
    charge: function () { beep(220, 0.35, 'sawtooth', 0.04, 520); noise(0.3, 0.03, 300, 700); },
    steps: function () { noise(0.09, 0.05, 220); },
    throwIt: function () { beep(900, 0.5, 'sine', 0.08, 240, 'sweep'); noise(0.55, 0.09, 1400, 300, 'sweep'); },
    land: function (big) { beep(big ? 92 : 120, big ? 0.34 : 0.22, 'sine', big ? 0.24 : 0.18, 48); noise(big ? 0.3 : 0.18, big ? 0.17 : 0.12, big ? 150 : 180); if (big) noise(0.55, 0.06, 650, 1100); },
    foul: function () { beep(200, 0.35, 'square', 0.07, 120); noise(0.4, 0.05, 500, 240); },
    cheer: function (big) {
      noise(big ? 1.4 : 0.8, big ? 0.16 : 0.09, 900, 1300);
      if (big) [784, 988, 1175].forEach(function (f, i) {
        setTimeout(function () { beep(f, 0.25, 'triangle', 0.1); }, 120 + i * 110);
      });
    },
    win: function () {
      [523, 659, 784, 1046, 1318].forEach(function (f, i) {
        setTimeout(function () { beep(f, 0.26, 'triangle', 0.12); }, i * 120);
      });
      noise(1.2, 0.12, 1000, 1500);
    },
    pack: function () { noise(0.35, 0.1, 2400, 700); [392, 523, 659].forEach(function (f, i) { setTimeout(function () { beep(f, 0.18, 'triangle', 0.1); }, 120 + i * 90); }); },
    flip: function () { noise(0.12, 0.06, 1800, 900); },
    /* v5.6: cofre y carta a carta, con más fanfarria según rareza. */
    chest: function () {
      noise(0.5, 0.12, 500, 1800);
      [262, 392, 523].forEach(function (f, i) {
        setTimeout(function () { beep(f, 0.22, 'triangle', 0.1); }, 90 + i * 110);
      });
    },
    cardReveal: function (rarity) {
      var r = Math.max(0, Math.min(5, rarity || 0));
      noise(0.16 + r * 0.05, 0.05 + r * 0.012, 1600 + r * 350, 900);
      var base = [523, 587, 659, 784, 880, 1046][r];
      var notes = r === 0 ? [base] : r === 1 ? [base, base * 1.25]
        : r === 2 ? [base, base * 1.25, base * 1.5]
        : [base, base * 1.25, base * 1.5, base * 2];
      notes.forEach(function (f, i) {
        setTimeout(function () { beep(f, 0.24 + r * 0.04, 'triangle', 0.09 + r * 0.012); }, i * (r >= 3 ? 130 : 90));
      });
      if (r >= 3) noise(0.8, 0.1, 900, 2400);
      if (r >= 4) setTimeout(function () { beep(1568, 0.55, 'sine', 0.12, 2093); }, 520);
    },
    rare: function () { beep(1180, 0.4, 'sine', 0.14, 1760); beep(1568, 0.5, 'sine', 0.08, 2093); },
    /* v2.8: silbato de inicio/final, murmullo de la grada y cofre de
       recompensas con conteo, como en un juego de móvil de verdad. */
    whistle: function (long) {
      beep(2350, long ? 0.55 : 0.22, 'square', 0.045, 2280);
      noise(long ? 0.5 : 0.2, 0.03, 3200);
    },
    gasp: function () { noise(0.7, 0.1, 650, 1150); },
    reward: function () {
      [880, 1108, 1318, 1760].forEach(function (f, i) {
        setTimeout(function () { beep(f, 0.16, 'triangle', 0.09); }, i * 85);
      });
      noise(0.5, 0.04, 4200, 2600);
    },
    tick: function () { beep(1560, 0.045, 'triangle', 0.035); },
    /* v6.0: ruleta de altura: tic al entrar en el verde y golpe
       según la banda donde la paras (verde celebra, rojo duele). */
    rouletteGreen: function () { beep(1320, 0.07, 'triangle', 0.05); },
    /* v7.0: cada apoyo suena según el ritmo; el combo sube el tono. */
    tapBeat: function (rating, combo) {
      var base = rating === 'perfecto' ? 880 : rating === 'bien' ? 660 : 330;
      beep(base + Math.min(8, combo || 0) * 55, 0.07, 'triangle', 0.055);
    },
    rouletteHit: function (zone) {
      if (zone === 'verde') [880, 1175, 1568].forEach(function (f, i) {
        setTimeout(function () { beep(f, 0.18, 'triangle', 0.1); }, i * 70);
      });
      else if (zone === 'amarillo') beep(740, 0.16, 'triangle', 0.09);
      else if (zone === 'naranja') beep(440, 0.2, 'triangle', 0.09, 330);
      else { beep(220, 0.3, 'square', 0.07, 140); noise(0.25, 0.06, 400, 180); }
    },
    /* v3.3: la grada respira con el partido: murmullo que crece en la
       carrera del rival y estalla al clavar; pisada seca en el bloqueo. */
    crowdSwell: function () { noise(1.1, 0.07, 700, 1250); },
    blockHit: function () { noise(0.12, 0.14, 260); beep(95, 0.16, 'sine', 0.14, 60); },
    /* v3.4: ambiente propio de cada estadio al entrar al partido. */
    ambience: function (venueId) {
      if (venueId === 'costa') { noise(1.8, 0.07, 420, 760); noise(1.4, 0.045, 900, 500); }
      else if (venueId === 'nocturno') {
        [4200, 4600, 4200].forEach(function (f, i) {
          setTimeout(function () { beep(f, 0.09, 'sine', 0.025); }, 180 + i * 260);
        });
        noise(1.2, 0.035, 700, 1000);
      } else if (venueId === 'olimpico' || venueId === 'nacional') {
        noise(1.6, 0.09, 800, 1250);
      } else if (venueId === 'barrio') {
        noise(0.7, 0.045, 520, 820); beep(1180, 0.12, 'sine', 0.03, 1560);
      } else noise(1.0, 0.055, 700, 1050);
    },
    /* v3.8: latido grave en el tiro decisivo, dos golpes como un
       corazón antes de la carrera. Respeta el ajuste de sonido. */
    heartbeat: function () {
      [0, 320, 760, 1080].forEach(function (ms, i) {
        setTimeout(function () {
          beep(i % 2 ? 58 : 66, 0.16, 'sine', 0.2, 44);
          noise(0.1, 0.05, 160);
        }, ms);
      });
    },
    /* v3.9: el viento se oye en vuelo: en contra silba más agudo y
       presente (el aire te viene de cara), a favor empuja grave. */
    windFlight: function (wind) {
      var w = isFinite(wind) ? wind : 0;
      if (Math.abs(w) < 0.8) return;
      var strong = Math.min(1, Math.abs(w) / 6);
      if (w < 0) noise(3.2, 0.05 + strong * 0.09, 1500 + strong * 900, 700, 'sweep');
      else noise(3.2, 0.04 + strong * 0.07, 520, 980 + strong * 500, 'sweep');
    },
    grade: function (g) {
      if (g === 'S' || g === 'A') { sfx.rare(); }
      else if (g === 'B') beep(880, 0.16, 'triangle', 0.08);
    },
    /* v5.2: ejercicio del entrenador cumplido o a medias. */
    drill: function (pass) {
      if (pass) [659, 880, 1175].forEach(function (f, i) {
        setTimeout(function () { beep(f, 0.18, 'triangle', 0.1); }, i * 95);
      });
      else beep(330, 0.22, 'triangle', 0.07, 262);
    }
  };


  /* Música de menú y ambiente (v6.1): bucle generado con WebAudio,
     sin archivos. Marimba pentatónica + bajo suave en el menú; en el
     partido baja a murmullo de estadio. Arranca con el primer toque
     (los navegadores no dejan sonar antes) y respeta el ajuste de
     sonido, la pestaña oculta y el modo tranquilo. */
  var musicTimer = null, musicStep = 0;
  /* Dos frases que se responden (v6.3) con silencios y colchón de
     acorde: el bucle de 16 notas cansaba en sesiones largas. */
  var MUSIC_NOTES = [523, 587, 659, 784, 880, 784, 659, 587,
    523, 659, 784, 1046, 880, 784, 659, 587,
    440, 523, 587, 659, 784, 659, 587, 523,
    587, 659, 784, 880, 1046, 880, 784, 0];
  var MUSIC_BASS = [131, 98, 110, 98, 110, 87, 98, 131];
  function musicTick() {
    if (!state.sound || document.hidden) return;
    var inMatch = match && !$('match').classList.contains('hidden');
    if (inMatch) {
      if (!calmVisuals() && musicStep % 8 === 0) noise(2.2, 0.016, 650, 900);
    } else if (!calmVisuals()) {
      var note = MUSIC_NOTES[musicStep % MUSIC_NOTES.length];
      if (note) {
        beep(note, 0.34, 'triangle', 0.028);
        beep(note * 2, 0.18, 'sine', 0.008);
      }
      if (musicStep % 4 === 0) beep(MUSIC_BASS[(musicStep / 4) % MUSIC_BASS.length | 0], 0.9, 'sine', 0.035);
      if (musicStep % 16 === 0) {
        var root = MUSIC_BASS[(musicStep / 16) % MUSIC_BASS.length | 0] * 2;
        beep(root, 2.6, 'sine', 0.012);
        beep(root * 1.5, 2.6, 'sine', 0.009);
      }
      if (musicStep % 16 === 8) noise(1.6, 0.012, 700, 1000);
      /* Percusión suave y respuesta cada dos vueltas (v6.5): el
         bucle respira y no suena a metrónomo en sesiones largas. */
      if (musicStep % 2 === 1) noise(0.05, 0.006, 5200, 3800);
      if (musicStep % 64 >= 48 && musicStep % 8 === 4) beep(1318, 0.22, 'sine', 0.01);
    }
    musicStep += 1;
  }
  function startMusic() {
    if (musicTimer || !state.sound) return;
    musicTimer = setInterval(musicTick, 430);
  }
  function stopMusic() {
    if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
  }
  document.addEventListener('pointerdown', function () { startMusic(); }, { passive: true });
  document.addEventListener('keydown', function () { startMusic(); });
  var musicGestured = false;
  document.addEventListener('pointerdown', function () { musicGestured = true; }, { passive: true });
  document.addEventListener('keydown', function () { musicGestured = true; });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stopMusic(); else if (musicGestured) startMusic();
  });

  /* ---------- Confeti de celebración ---------- */
  function confetti(n) {
    var c = $('confetti-canvas');
    if (!c || calmVisuals()) return;
    c.width = innerWidth; c.height = innerHeight;
    var ctx = c.getContext('2d');
    var colors = ['#ffd24a', '#3ddc97', '#4aa8ff', '#ff4d6d', '#b06bff', '#ffffff'];
    var parts = [];
    for (var i = 0; i < (n || 120); i++) {
      parts.push({
        x: Math.random() * c.width, y: -20 - Math.random() * c.height * 0.35,
        vx: (Math.random() - 0.5) * 2.4, vy: 2.2 + Math.random() * 3.2,
        w: 5 + Math.random() * 7, h: 8 + Math.random() * 8,
        rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.25,
        color: colors[i % colors.length]
      });
    }
    var start = performance.now();
    (function frame(now) {
      var t = (now - start) / 1000;
      ctx.clearRect(0, 0, c.width, c.height);
      parts.forEach(function (pt) {
        pt.x += pt.vx; pt.y += pt.vy; pt.rot += pt.vr;
        ctx.save(); ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot);
        ctx.fillStyle = pt.color; ctx.globalAlpha = Math.max(0, 1 - t / 2.6);
        ctx.fillRect(-pt.w / 2, -pt.h / 2, pt.w, pt.h);
        ctx.restore();
      });
      if (t < 2.7) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, c.width, c.height);
    })(start);
  }
  /* En pantalla completa real solo se renderiza lo que hay dentro del
     elemento en fullscreen (#match): el confeti y el toast se mudan
     dentro durante el partido y vuelven al body al salir. Sin esto, la
     celebración del resultado era invisible en el móvil (v2.8). */
  function moveOverlaysIntoMatch() {
    var m = $('match');
    if (!m) return;
    ['confetti-canvas', 'toast'].forEach(function (id) {
      var el = $(id);
      if (el && el.parentNode !== m) m.appendChild(el);
    });
  }
  function restoreOverlays() {
    ['confetti-canvas', 'toast'].forEach(function (id) {
      var el = $(id);
      if (el && el.parentNode !== document.body) document.body.appendChild(el);
    });
  }
  /* Conteo animado de recompensas (monedas del resultado). Respeta
     prefers-reduced-motion: entonces el número aparece de golpe. */
  function countUp(el, target, prefix) {
    if (!el) return;
    var end = Math.round(target) || 0;
    if (calmVisuals() || end <= 0) {
      el.textContent = (prefix || '') + fmt(end);
      return;
    }
    var start = performance.now(), dur = 850, lastTick = 0;
    (function frame(now) {
      var p = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (prefix || '') + fmt(end * eased);
      if (p < 1) {
        if (now - lastTick > 110) { lastTick = now; sfx.tick(); }
        requestAnimationFrame(frame);
      }
    })(start);
  }

  /* ---------- Dibujo: estadio y jabalina ---------- */
  var VENUE_ART = {
    barrio:       { sky: ['#7fb2dd', '#cfe3f2'], stand: '#8a6f55', standH: 0.1, crowd: 90,
                    grass: ['#7d9b4e', '#5d7a38'], runway: '#b08968', dirt: true },
    municipal:    { sky: ['#5b93d6', '#bcd9f2'], stand: '#44507a', standH: 0.16, crowd: 170,
                    grass: ['#4c9a52', '#2f7038'], runway: '#c65b3a' },
    universitaria:{ sky: ['#6aa3d8', '#c9e2f4'], stand: '#5a6b8c', standH: 0.14, crowd: 150,
                    grass: ['#55a35c', '#357a3e'], runway: '#b85438', buildings: true },
    costa:        { sky: ['#4f9fd8', '#d8f0f8'], stand: '#3f6b8a', standH: 0.12, crowd: 130,
                    grass: ['#5aa860', '#3a7d42'], runway: '#c65b3a', sea: true },
    nacional:     { sky: ['#4a84cc', '#b8d4f0'], stand: '#2e3a63', standH: 0.22, crowd: 300,
                    grass: ['#44924e', '#2a6b34'], runway: '#c25436', banners: true },
    nocturno:     { sky: ['#0d1526', '#24304d'], stand: '#1c2742', standH: 0.2, crowd: 260,
                    grass: ['#2e6b3c', '#1e4d2a'], runway: '#a34a30', night: true },
    olimpico:     { sky: ['#3f7fc9', '#cfe6f8'], stand: '#33406e', standH: 0.24, crowd: 340,
                    grass: ['#3f9450', '#276b34'], runway: '#c25436', arches: true }
  };

  /* Luz según la hora real (v4.2), cacheada por minuto: amanecer y
     atardecer tiñen el cielo de cálido, de noche bajan las luces y se
     encienden los focos. El estadio nocturno ya trae su noche propia. */
  var daylightCache = { minute: -1, phase: null };
  function currentDaylight() {
    var now = new Date();
    var minute = now.getHours() * 60 + now.getMinutes();
    if (daylightCache.minute !== minute) {
      daylightCache = { minute: minute, phase: JF.daylightPhase(now) };
    }
    return daylightCache.phase;
  }
  function applyDaylight(ctx, W, H, alreadyNight) {
    var d = currentDaylight();
    if (alreadyNight) return d;
    if (d.warmth > 0.03) {
      var warm = ctx.createLinearGradient(0, 0, 0, H);
      warm.addColorStop(0, 'rgba(255,150,70,' + (0.03 + d.warmth * 0.09) + ')');
      warm.addColorStop(0.55, 'rgba(255,110,80,' + (d.warmth * 0.07) + ')');
      warm.addColorStop(1, 'rgba(70,40,90,' + (d.warmth * 0.08) + ')');
      ctx.fillStyle = warm; ctx.fillRect(0, 0, W, H);
    }
    if (d.darkness > 0.03) {
      ctx.fillStyle = 'rgba(8,16,52,' + (d.darkness * 0.22) + ')';
      ctx.fillRect(0, 0, W, H);
    }
    if (d.floodlights) {
      [0.07, 0.93].forEach(function (fx) {
        var glow = ctx.createRadialGradient(W * fx, H * 0.08, 4, W * fx, H * 0.08, H * 0.52);
        glow.addColorStop(0, 'rgba(255,244,200,.30)');
        glow.addColorStop(1, 'rgba(255,244,200,0)');
        ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H * 0.66);
        ctx.fillStyle = 'rgba(57,65,90,.85)'; ctx.fillRect(W * fx - 2, H * 0.08, 4, H * 0.16);
        ctx.fillStyle = '#fff3c4';
        for (var fl = 0; fl < 4; fl++) ctx.fillRect(W * fx - 14 + fl * 8, H * 0.045, 6, 6);
      });
    }
    return d;
  }
  function drawStadium(ctx, W, H, camX, camScale, time, excitement, venue) {
    var art = VENUE_ART[venue && venue.id] || VENUE_ART.municipal;
    var sky = ctx.createLinearGradient(0, 0, 0, H * 0.72);
    sky.addColorStop(0, art.sky[0]); sky.addColorStop(1, art.sky[1]);
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H * 0.72);
    if (art.night) {
      ctx.fillStyle = 'rgba(255,255,255,.85)';
      for (var st = 0; st < 70; st++) {
        ctx.fillRect((st * 173) % W, (st * 97) % (H * 0.3), 2, 2);
      }
      ctx.fillStyle = '#e8ecf4';
      ctx.beginPath(); ctx.arc(W * 0.86, H * 0.12, 17, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = art.sky[0];
      ctx.beginPath(); ctx.arc(W * 0.86 + 8, H * 0.11, 14, 0, Math.PI * 2); ctx.fill();
    } else {
      var dl2 = currentDaylight();
      if (dl2.darkness > 0.92) {
        ctx.fillStyle = 'rgba(255,255,255,.8)';
        for (var st2 = 0; st2 < 45; st2++) ctx.fillRect((st2 * 173) % W, (st2 * 97) % (H * 0.3), 2, 2);
        ctx.fillStyle = '#e8ecf4';
        ctx.beginPath(); ctx.arc(W * 0.86, H * 0.12, 17, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.fillStyle = dl2.warmth > 0.35 ? 'rgba(255,176,102,.97)' : 'rgba(255,236,170,.95)';
        ctx.beginPath();
        ctx.arc(W * dl2.sunX, H * (0.30 - dl2.sunAltitude * 0.19), 24, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (art.sea) {
      ctx.fillStyle = '#2e7fb8'; ctx.fillRect(0, H * 0.3, W, H * 0.1);
      ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = 2;
      for (var wv = 0; wv < 5; wv++) {
        ctx.beginPath();
        for (var wx = 0; wx <= W; wx += 26) {
          var wy = H * (0.32 + wv * 0.016) + Math.sin(wx / 34 + (time || 0) * 2 + wv) * 2.4;
          if (wx === 0) ctx.moveTo(wx, wy); else ctx.lineTo(wx, wy);
        }
        ctx.stroke();
      }
    }
    if (art.buildings) {
      ctx.fillStyle = 'rgba(70,88,120,.55)';
      [0.04, 0.2, 0.68, 0.84].forEach(function (bx, bi) {
        var bw = W * 0.11, bh = H * (0.16 + (bi % 3) * 0.045);
        ctx.fillRect(W * bx, H * 0.42 - bh, bw, bh);
        ctx.fillStyle = 'rgba(255,240,190,.8)';
        for (var wy2 = 0; wy2 < 4; wy2++) for (var wx2 = 0; wx2 < 3; wx2++) {
          if ((wx2 + wy2 + bi) % 2) ctx.fillRect(W * bx + 8 + wx2 * (bw / 3.4), H * 0.42 - bh + 8 + wy2 * (bh / 4.6), 7, 9);
        }
        ctx.fillStyle = 'rgba(70,88,120,.55)';
      });
    }
    if (art.dirt) {
      /* casas bajas y árboles tras la valla */
      ctx.fillStyle = 'rgba(120,96,74,.8)';
      [0.06, 0.3, 0.58, 0.82].forEach(function (hx) {
        ctx.fillRect(W * hx, H * 0.34, W * 0.13, H * 0.12);
        ctx.beginPath();
        ctx.moveTo(W * hx - 5, H * 0.34); ctx.lineTo(W * hx + W * 0.065, H * 0.27);
        ctx.lineTo(W * hx + W * 0.13 + 5, H * 0.34); ctx.closePath();
        ctx.fillStyle = 'rgba(150,84,58,.9)'; ctx.fill();
        ctx.fillStyle = 'rgba(120,96,74,.8)';
      });
      [0.22, 0.48, 0.74].forEach(function (tx) {
        ctx.fillStyle = '#5d7a38';
        ctx.beginPath(); ctx.arc(W * tx, H * 0.36, 22, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#6e5136'; ctx.fillRect(W * tx - 3, H * 0.38, 6, H * 0.08);
      });
    }
    /* grada */
    var standTop = H * (0.56 - art.standH);
    ctx.fillStyle = art.stand; ctx.fillRect(0, standTop, W, H * 0.56 - standTop);
    ctx.fillStyle = 'rgba(0,0,0,.18)';
    for (var row = 1; row < 5; row++) {
      ctx.fillRect(0, standTop + (H * 0.56 - standTop) * row / 5, W, 2);
    }
    var bounce = (excitement || 0) * 3;
    var crowdColors = ['#d8d3c3', '#b8544a', '#4a7a5c', '#e8e4da', '#54688c', '#c9a24a'];
    var skinTones = ['#c98a5e', '#8a5a3b', '#e8b48c', '#6e452a'];
    for (var i = 0; i < art.crowd * 2; i++) {
      var px = ((i * 2654435761) >>> 0) % W;
      var py = standTop + 8 + (((i * 2654435761) >>> 8) % Math.max(8, (H * 0.56 - standTop) - 18)) -
        Math.abs(Math.sin((time || 0) * 6 + i)) * bounce;
      ctx.globalAlpha = 0.92;
      ctx.fillStyle = crowdColors[i % crowdColors.length];
      ctx.beginPath(); ctx.ellipse(px, py + 6, 4.4, 5.8, 0, 0, Math.PI * 2); ctx.fill();
      if (i % 5 === 0) { ctx.fillStyle = '#ffd24a'; ctx.fillRect(px - 4, py + 2, 8, 2.4); }
      ctx.fillStyle = skinTones[i % 4];
      ctx.beginPath(); ctx.arc(px, py, 3.3, 0, Math.PI * 2); ctx.fill();
      if ((excitement || 0) > 0.6 && i % 6 === 0) {
        ctx.strokeStyle = crowdColors[(i + 2) % crowdColors.length]; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(px - 3, py + 4); ctx.lineTo(px - 6, py - 3);
        ctx.moveTo(px + 3, py + 4); ctx.lineTo(px + 6, py - 3);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    if (art.banners) {
      ['#b8544a', '#e8e4da', '#54688c'].forEach(function (bc, bi) {
        ctx.fillStyle = bc;
        ctx.fillRect(W * (0.14 + bi * 0.3), standTop + 4, W * 0.18, 13);
      });
    }
    if (art.arches) {
      ctx.strokeStyle = 'rgba(240,244,250,.9)'; ctx.lineWidth = 5;
      [0.16, 0.5, 0.84].forEach(function (ax) {
        ctx.beginPath(); ctx.arc(W * ax, standTop + 2, W * 0.13, Math.PI, 0); ctx.stroke();
      });
      /* pebetero */
      ctx.fillStyle = '#8a93a8'; ctx.fillRect(W * 0.5 - 4, standTop - 34, 8, 30);
      ctx.fillStyle = '#e8762e';
      ctx.beginPath();
      ctx.moveTo(W * 0.5, standTop - 58 + Math.sin((time || 0) * 9) * 3);
      ctx.quadraticCurveTo(W * 0.5 + 11, standTop - 42, W * 0.5, standTop - 34);
      ctx.quadraticCurveTo(W * 0.5 - 11, standTop - 42, W * 0.5, standTop - 58);
      ctx.fill();
    }
    if (state.cosmetics && state.cosmetics.goldBanner) {
      ctx.fillStyle = '#c9a24a';
      ctx.fillRect(W * 0.34, H * 0.52, W * 0.32, 12);
      ctx.fillStyle = '#3a2c08'; ctx.font = '700 10px system-ui'; ctx.textAlign = 'center';
      ctx.fillText('JAVELIN FORGE', W * 0.5, H * 0.52 + 10);
    }
    /* focos */
    if (art.night || art.arches) {
      [0.07, 0.93].forEach(function (fx) {
        var grd = ctx.createRadialGradient(W * fx, H * 0.09, 4, W * fx, H * 0.09, H * 0.5);
        grd.addColorStop(0, 'rgba(255,244,200,.55)'); grd.addColorStop(1, 'rgba(255,244,200,0)');
        ctx.fillStyle = grd; ctx.fillRect(0, 0, W, H * 0.62);
        ctx.fillStyle = '#39415a'; ctx.fillRect(W * fx - 3, H * 0.09, 6, H * 0.3);
        ctx.fillStyle = '#fff3c4';
        for (var fl = 0; fl < 4; fl++) ctx.fillRect(W * fx - 14 + fl * 8, H * 0.055, 6, 6);
      });
    }
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(0, H * 0.52, W, H * 0.04);
    /* campo */
    var groundY = H * 0.86;
    var grass = ctx.createLinearGradient(0, H * 0.56, 0, H);
    grass.addColorStop(0, art.grass[0]); grass.addColorStop(1, art.grass[1]);
    ctx.fillStyle = grass; ctx.fillRect(0, H * 0.56, W, H * 0.44);
    ctx.fillStyle = art.dirt ? 'rgba(150,116,80,.35)' : 'rgba(255,255,255,.06)';
    var stripeW = 10 * camScale;
    var offset = -((camX * camScale) % (stripeW * 2));
    for (var sx = offset; sx < W; sx += stripeW * 2) ctx.fillRect(sx, H * 0.56, stripeW, H * 0.44);
    /* pasillo de lanzamiento */
    ctx.fillStyle = art.runway;
    var runwayY = groundY - 4;
    ctx.fillRect(0, runwayY, Math.max(0, (0 - camX) * camScale + 90), 10);
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    ctx.fillRect(0, runwayY, Math.max(0, (0 - camX) * camScale + 90), 2);
    /* arco de falta en 0 m */
    var foulX = (0 - camX) * camScale + 90;
    ctx.fillStyle = '#ffffff'; ctx.fillRect(foulX - 3, runwayY - 16, 6, 26);
    /* marcas de distancia */
    ctx.font = '700 14px system-ui'; ctx.textAlign = 'center';
    for (var m = 10; m <= 100; m += 10) {
      var mx = (m - camX) * camScale + 90;
      if (mx < -40 || mx > W + 40) continue;
      ctx.fillStyle = m % 20 === 0 ? 'rgba(255,236,170,.95)' : 'rgba(255,255,255,.8)';
      ctx.fillRect(mx - 1.5, groundY - 2, 3, 14);
      ctx.fillText(m + '', mx, groundY + 30);
    }
    applyDaylight(ctx, W, H, !!art.night);
    return groundY;
  }
  function rarityColor(r) { return JF.RARITIES[Math.max(0, Math.min(4, Math.round(r)))].color; }
  /* Jabalina por partes (v2.9): punta, asta, encordado y cola se tiñen
     con la carta equipada en cada parte, para que las mejoras se vean. */
  function drawJavelin(ctx, x, y, angleRad, len, rarity) {
    var look = JF.athleteLook(state);
    ctx.save(); ctx.translate(x, y); ctx.rotate(-angleRad);
    ctx.lineCap = 'round';
    function seg(x1, x2, color, w) {
      ctx.strokeStyle = color; ctx.lineWidth = Math.max(2.5, len * w);
      ctx.beginPath(); ctx.moveTo(x1, 0); ctx.lineTo(x2, 0); ctx.stroke();
    }
    seg(-len / 2, -len * 0.34, look.cola.color, 0.05);            /* cola */
    seg(-len * 0.34, -len * 0.07, look.asta.color, 0.045);        /* asta trasera */
    seg(-len * 0.07, len * 0.09, '#5a3a1e', 0.075);               /* encordado */
    seg(-len * 0.07, len * 0.09, look.encordado.color, 0.04);
    seg(len * 0.09, len / 2, look.asta.color, 0.045);             /* asta delantera */
    ctx.fillStyle = look.punta.color;                              /* punta */
    ctx.beginPath();
    ctx.moveTo(len / 2 + len * 0.1, 0); ctx.lineTo(len / 2 - 2, -len * 0.04);
    ctx.lineTo(len / 2 - 2, len * 0.04); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  /* Atleta 2D con proporciones de persona y equipamiento visible (v2.9).
     pose: 'frente' | 'cruce' | 'bloqueo' | 'throw' | 'watch' | 'celebrate'
     (las antiguas 'run' se tratan como carrera de frente). */
  function drawAthlete(ctx, x, groundY, pose, t, lookOverride) {
    if (pose === 'run') pose = 'frente';
    var look = lookOverride || JF.athleteLook(state);
    var ap = look.appearance || {};
    var h = 104 * (ap.height || 1), hipY = groundY - h * 0.50, shoulderY = groundY - h * 0.80;
    var bw = ap.width || 1; /* físico: ligero / atlético / fuerte */
    var cycle = Math.sin(t * 13), cycle2 = Math.cos(t * 13);
    var lean = pose === 'frente' ? 10 : pose === 'cruce' ? 2 : pose === 'bloqueo' ? -6 : 8;
    var hipX = x, shX = x + lean;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    /* Miembros con volumen (v6.3): contorno tinta, vientre muscular
       (segmento a segmento, más grueso en el muslo/brazo que en la
       caña) y luz cenital. El mismo atleta alimenta Inicio, VS,
       avatar, vestuario y perfil: mejora una vez, mejora todo. */
    function limb(points, color, w) {
      function trace(width, style, dy) {
        ctx.strokeStyle = style;
        for (var i = 1; i < points.length; i++) {
          ctx.lineWidth = width * (i === 1 ? 1.12 : 0.82);
          ctx.beginPath();
          ctx.moveTo(points[i - 1][0], points[i - 1][1] + (dy || 0));
          ctx.lineTo(points[i][0], points[i][1] + (dy || 0));
          ctx.stroke();
        }
        points.forEach(function (pt, i) {
          if (!i || i === points.length - 1) return;
          ctx.fillStyle = style;
          ctx.beginPath(); ctx.arc(pt[0], pt[1] + (dy || 0), width * 0.42, 0, Math.PI * 2); ctx.fill();
        });
      }
      trace(w + 3.4, 'rgba(8,14,48,.55)');
      trace(w, color);
      trace(Math.max(2, w * 0.34), 'rgba(255,255,255,.28)', -w * 0.22);
    }
    function shoe(fx, fy, color, flip) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(fx - 5, fy); ctx.lineTo(fx + (flip ? -13 : 15), fy);
      ctx.lineTo(fx + (flip ? -13 : 15), fy - 4); ctx.lineTo(fx + 2, fy - 7);
      ctx.lineTo(fx - 5, fy - 5); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.9)';
      ctx.fillRect(fx - 5, fy - 2, 20, 2);
    }
    var kneeL, footL, kneeR, footR;
    /* Misma zancada que en 3D (v5.9): apoyos quietos y cruce alterno
       continuo, también en Inicio y en el VS. */
    var gait2 = (pose === 'frente' || pose === 'cruce')
      ? JF.gaitPose(t * 2.9, pose === 'cruce' ? 1 : 0, 0.75) : null;
    function g2(p) { return [x + p.x * 54, groundY - p.y * 54]; }
    if (gait2) {
      kneeL = g2(gait2.kneeL); footL = g2(gait2.footL);
      kneeR = g2(gait2.kneeR); footR = g2(gait2.footR);
      hipX = x + gait2.hip.x * 54; hipY = groundY - gait2.hip.y * 54;
      shX = x + gait2.chest.x * 54; shoulderY = groundY - gait2.chest.y * 54;
    } else if (pose === 'bloqueo' || pose === 'throw') {
      kneeL = [hipX + 22, hipY + 24]; footL = [hipX + 38, groundY];       /* bloqueo recto */
      kneeR = [hipX - 20, hipY + 30]; footR = [hipX - 34, groundY - 6];   /* arrastre */
    } else {
      kneeL = [hipX + 12, hipY + 27]; footL = [hipX + 16, groundY];
      kneeR = [hipX - 12, hipY + 27]; footR = [hipX - 16, groundY];
    }
    var skin = ap.skin || '#c98a5e', skinDark = ap.skinDark || '#b57a50';
    limb([[hipX, hipY], kneeR, footR], skinDark, 14.5 * bw);
    limb([[hipX, hipY], kneeL, footL], skin, 14.5 * bw);
    shoe(footR[0], footR[1], look.botas.color, false);
    shoe(footL[0], footL[1], look.zapatillas.color, false);
    /* Torso poligonal con volumen (v6.3): hombros anchos, cintura
       estrecha, sombra lateral y luz; pantalón con perneras. */
    var torsoGrad = ctx.createLinearGradient(hipX - 14 * bw, shoulderY, hipX + 14 * bw, hipY);
    torsoGrad.addColorStop(0, look.jersey || '#1f6feb');
    torsoGrad.addColorStop(0.55, look.jersey || '#1f6feb');
    torsoGrad.addColorStop(1, 'rgba(8,14,48,.88)');
    ctx.fillStyle = torsoGrad;
    ctx.strokeStyle = 'rgba(8,14,48,.6)'; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(shX - 19 * bw, shoulderY + 2);
    ctx.lineTo(shX + 19 * bw, shoulderY + 2);
    ctx.lineTo(hipX + 11 * bw, hipY - 2);
    ctx.lineTo(hipX - 11 * bw, hipY - 2);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.30)';
    ctx.beginPath();
    ctx.moveTo(shX - 14 * bw, shoulderY + 3);
    ctx.lineTo(shX - 3 * bw, shoulderY + 3);
    ctx.lineTo(hipX - 5 * bw, hipY - 3);
    ctx.lineTo(hipX - 10 * bw, hipY - 3);
    ctx.closePath(); ctx.fill();
    /* Hombros y pecho con volumen (v6.5), no un trapecio plano. */
    ctx.fillStyle = 'rgba(255,255,255,.20)';
    ctx.beginPath(); ctx.ellipse(shX, shoulderY + 10, 13 * bw, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(8,14,48,.35)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(shX, shoulderY + 8); ctx.lineTo((shX + hipX) / 2, hipY - 8); ctx.stroke();
    ctx.fillStyle = '#17204a';
    ctx.strokeStyle = 'rgba(8,14,48,.6)';
    ctx.beginPath();
    ctx.moveTo(hipX - 11 * bw, hipY - 7);
    ctx.lineTo(hipX + 11 * bw, hipY - 7);
    ctx.lineTo(hipX + 10 * bw, hipY + 8);
    ctx.lineTo(hipX + 2, hipY + 4);
    ctx.lineTo(hipX - 2, hipY + 8);
    ctx.lineTo(hipX - 10 * bw, hipY + 8);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    /* cuello */
    limb([[shX + 2, shoulderY + 4], [shX + 4, shoulderY - 7]], skinDark, 7 * bw);
    /* faja lumbar equipada: banda firme en la cintura */
    if (look.faja) {
      var beltY = hipY - 13;
      limb([[hipX - 11 * bw, beltY], [hipX + 11 * bw, beltY]], look.faja.color, 13);
      limb([[hipX - 11 * bw, beltY - 6], [hipX + 11 * bw, beltY - 6]], '#ffd24a', 2.6);
      limb([[hipX - 11 * bw, beltY + 6], [hipX + 11 * bw, beltY + 6]], '#ffd24a', 2.6);
      ctx.fillStyle = '#ffd24a';
      ctx.fillRect(hipX - 4, beltY - 4.5, 8, 9);
    }
    /* brazos: el de lanzar atrás con la jabalina en cruce/bloqueo */
    var elbowT, handT, elbowF, handF;
    if (pose === 'celebrate') {
      elbowT = [shX + 16, shoulderY - 16]; handT = [shX + 24, shoulderY - 36];
      elbowF = [shX - 16, shoulderY - 16]; handF = [shX - 24, shoulderY - 34];
    } else if (gait2) {
      elbowT = g2(gait2.elbowT); handT = g2(gait2.handT);
      elbowF = g2(gait2.elbowF); handF = g2(gait2.handF);
    } else if (pose === 'bloqueo') {
      elbowT = [shX - 24, shoulderY - 4]; handT = [shX - 46, shoulderY - 12];
      elbowF = [shX + 20, shoulderY + 12]; handF = [shX + 34, shoulderY + 2];
    } else if (pose === 'throw') {
      elbowT = [shX + 18, shoulderY - 18]; handT = [shX + 36, shoulderY - 30];
      elbowF = [shX - 14, shoulderY + 16]; handF = [shX - 26, shoulderY + 30];
    } else {
      elbowT = [shX + 8 - cycle2 * 8, shoulderY + 16]; handT = [shX + 16 - cycle2 * 10, shoulderY - 8];
      elbowF = [shX - 6 + cycle2 * 10, shoulderY + 18]; handF = [shX + 4 + cycle2 * 14, shoulderY + 2];
    }
    limb([[shX, shoulderY], elbowF, handF], skinDark, 11.5 * bw);
    limb([[shX, shoulderY], elbowT, handT], skin, 11.5 * bw);
    /* codera equipada (v5.8): banda sobre el codo, no una bola */
    if (look.codera) {
      var codDx = handT[0] - elbowT[0], codDy = handT[1] - elbowT[1];
      var codLen = Math.hypot(codDx, codDy) || 1;
      var codUx = codDx / codLen, codUy = codDy / codLen;
      ctx.strokeStyle = look.codera.color; ctx.lineWidth = 12 * bw; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(elbowT[0] - codUx * 4, elbowT[1] - codUy * 4);
      ctx.lineTo(elbowT[0] + codUx * 6, elbowT[1] + codUy * 6);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(8,14,48,.55)'; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(elbowT[0] + codUx * 6, elbowT[1] + codUy * 6);
      ctx.lineTo(elbowT[0] + codUx * 6 - codUy * 4.5, elbowT[1] + codUy * 6 + codUx * 4.5);
      ctx.stroke();
    }
    /* guante en la mano de lanzar (v5.8): menor y con contorno */
    ctx.fillStyle = look.guante.color;
    ctx.beginPath(); ctx.arc(handT[0], handT[1], 5.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(8,14,48,.6)'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = skin;
    ctx.beginPath(); ctx.arc(handF[0], handF[1], 5, 0, Math.PI * 2); ctx.fill();
    /* cabeza con pelo y oreja: persona, no muñeco */
    var headX = shX + (pose === 'cruce' ? 8 : 5), headY = shoulderY - 17;
    ctx.fillStyle = skin;
    ctx.beginPath(); ctx.arc(headX, headY, 11.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(8,14,48,.45)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.28)';
    ctx.beginPath(); ctx.ellipse(headX - 4, headY - 5, 5, 3.4, -0.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = ap.hairColor || '#2b2118';
    if (ap.hairStyle === 'rapado') {
      ctx.beginPath(); ctx.arc(headX - 1, headY - 4, 11.4, Math.PI * 1.05, Math.PI * 1.95); ctx.fill();
    } else if (ap.hairStyle === 'cresta') {
      ctx.beginPath();
      ctx.moveTo(headX - 9, headY - 8); ctx.lineTo(headX - 2, headY - 22);
      ctx.lineTo(headX + 3, headY - 10); ctx.lineTo(headX + 9, headY - 18);
      ctx.lineTo(headX + 11, headY - 6); ctx.closePath(); ctx.fill();
    } else {
      ctx.beginPath(); ctx.arc(headX - 1, headY - 3, 12, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
      if (ap.hairStyle === 'coleta') {
        limb([[headX - 10, headY - 6], [headX - 20, headY + 12]], ap.hairColor || '#2b2118', 6);
      }
    }
    ctx.fillStyle = skinDark;
    ctx.beginPath(); ctx.arc(headX - 4, headY + 2, 3.4, 0, Math.PI * 2); ctx.fill();
    /* Cara mínima (v6.1): ojo, ceja, nariz y boca de esfuerzo. */
    ctx.fillStyle = '#1c140e';
    ctx.beginPath(); ctx.arc(headX + 6, headY - 1, 1.7, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = ap.hairColor || '#2b2118'; ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(headX + 2.5, headY - 5.5); ctx.lineTo(headX + 9, headY - 4.5); ctx.stroke();
    ctx.strokeStyle = skinDark; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(headX + 10.5, headY + 1); ctx.lineTo(headX + 8.5, headY + 4); ctx.stroke();
    ctx.strokeStyle = 'rgba(70,32,24,.85)';
    ctx.beginPath(); ctx.arc(headX + 6.5, headY + 7, 3, 0.15 * Math.PI, 0.75 * Math.PI); ctx.stroke();
    /* Dorsal y franja de la camiseta: equipación con patrón. */
    ctx.fillStyle = 'rgba(255,255,255,.92)';
    ctx.font = '900 11px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('1', (hipX + shX) / 2, (hipY + shoulderY) / 2 + 4);
    return { hand: handT, head: [headX, headY] };
  }
  function shadeColor(hex, f) {
    var m = /^#?([0-9a-f]{6})$/i.exec(String(hex || ''));
    if (!m) return hex || '#888';
    var n = parseInt(m[1], 16);
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    function ch(v) {
      v = f >= 0 ? v + (255 - v) * f : v * (1 + f);
      return Math.max(0, Math.min(255, Math.round(v)));
    }
    return 'rgb(' + ch(r) + ',' + ch(g) + ',' + ch(b) + ')';
  }
  /* Cuerpo UNO 360° (v7.3): una sola malla (JF.bodyMesh) con la
     ropa pintada en la superficie. Víctor: «le sigue desapareciendo
     la ropa y sigue yendo por secciones, quiero que el cuerpo sea
     uno». Ya no hay esferas, cilindros ni piezas que se tapen: se
     proyectan los vértices compartidos, se descartan las caras que
     miran hacia dentro, se ordenan las demás por profundidad y se
     rellenan con luz según su normal. Al girar, cada zona de ropa
     se escorza y se oculta tras el cuerpo de forma continua, como
     una skin de Fortnite o un jugador de FIFA. */
  var bodyMeshCache = {}, bodyMeshCacheOrder = [];
  function getBodyMesh(bw, hairStyle, number, detail, pose, poseKey) {
    /* v7.4: la pose entra en la clave (cuantizada por quien llama:
       pasos de zancada y mezclas redondeadas), así el partido
       reutiliza mallas en vez de tejer una por fotograma. La caché
       expulsa la más vieja, no se vacía entera de golpe. */
    var key = bw.toFixed(3) + '|' + hairStyle + '|' + number + '|' +
      (detail || 'hi') + '|' + (poseKey || 'stand');
    if (!bodyMeshCache[key]) {
      bodyMeshCache[key] = JF.bodyMesh(bw, hairStyle, number, detail, pose);
      bodyMeshCacheOrder.push(key);
      while (bodyMeshCacheOrder.length > 160) {
        delete bodyMeshCache[bodyMeshCacheOrder.shift()];
      }
    }
    return bodyMeshCache[key];
  }
  function bodyZoneColors(look) {
    var ap = look.appearance || {};
    var skin = ap.skin || '#c98a5e';
    var jersey = look.jersey || '#1f6feb';
    function slotColor(slot, fallback) {
      return look[slot] && look[slot].color ? look[slot].color : fallback;
    }
    return {
      skin: skin, skinDark: ap.skinDark || '#b57a50',
      cheek: shadeColor(skin, -0.14), hair: ap.hairColor || '#2b2118',
      eye: '#241610', eyeWhite: shadeColor(skin, 0.38), lip: '#9c463c',
      jersey: jersey, jerseyDark: shadeColor(jersey, -0.30),
      stripe: look.kitAccent || '#ffffff', number: '#ffffff', crest: '#ffd24a',
      faja: slotColor('faja', '#e63950'), fajaTrim: '#ffd24a', buckle: '#ffd24a',
      shorts: '#141c42', shortsStripe: look.kitAccent || '#5a6db0',
      shortsHem: shadeColor('#141c42', 0.22), sock: '#f4f7ff',
      shoeL: slotColor('zapatillas', '#f4f6f7'),
      shoeR: slotColor('botas', '#f4f6f7'), sole: '#ffffff',
      codera: slotColor('codera', '#ff8a3d'), coderaTrim: '#ffffff',
      glove: slotColor('guante', '#ffd24a'),
      javCola: slotColor('cola', '#d5d8dc'), javAsta: slotColor('asta', '#d5d8dc'),
      javGrip: slotColor('encordado', '#5a3a1e'),
      javGripDark: shadeColor(slotColor('encordado', '#5a3a1e'), -0.35),
      javPunta: slotColor('punta', '#d5d8dc')
    };
  }
  function drawBody360(ctx, cx, groundY, heightPx, angleDeg, lookOverride, opts) {
    opts = opts || {};
    var look = lookOverride || JF.athleteLook(state);
    var ap = look.appearance || {};
    var bw = ap.width || 1;
    var vol = JF.bodyVolume(angleDeg, bw);
    var cosA = vol.cos, sinA = vol.sin;
    var scale = heightPx / 1.98;
    var skin = ap.skin || '#c98a5e', skinDark = ap.skinDark || '#b57a50';
    var jersey = look.jersey || '#1f6feb';
    var hair = ap.hairColor || '#2b2118';
    var shorts = '#141c42';
    function slotColor(slot, fallback) {
      return look[slot] && look[slot].color ? look[slot].color : fallback;
    }
    var zoneColors = {
      skin: skin, skinDark: skinDark, cheek: shadeColor(skin, -0.14),
      hair: hair, eye: '#241610', eyeWhite: shadeColor(skin, 0.38), lip: '#9c463c',
      jersey: jersey, jerseyDark: shadeColor(jersey, -0.30),
      stripe: look.kitAccent || '#ffffff', number: '#ffffff', crest: '#ffd24a',
      faja: slotColor('faja', '#e63950'), fajaTrim: '#ffd24a', buckle: '#ffd24a',
      shorts: shorts, shortsStripe: look.kitAccent || shadeColor(shorts, 0.45),
      shortsHem: shadeColor(shorts, 0.22), sock: '#f4f7ff',
      shoeL: slotColor('zapatillas', '#f4f6f7'),
      shoeR: slotColor('botas', '#f4f6f7'), sole: '#ffffff',
      codera: slotColor('codera', '#ff8a3d'), coderaTrim: '#ffffff',
      glove: slotColor('guante', '#ffd24a'),
      javCola: slotColor('cola', '#d5d8dc'), javAsta: slotColor('asta', '#d5d8dc'),
      javGrip: slotColor('encordado', '#5a3a1e'),
      javGripDark: shadeColor(slotColor('encordado', '#5a3a1e'), -0.35),
      javPunta: slotColor('punta', '#d5d8dc')
    };
    if (opts.zoneColors) {
      Object.keys(opts.zoneColors).forEach(function (k) {
        zoneColors[k] = opts.zoneColors[k];
      });
    }
    if (opts.shadow !== false) {
      ctx.save();
      ctx.fillStyle = 'rgba(4,8,32,.20)';
      ctx.beginPath();
      ctx.ellipse(cx, groundY + heightPx * 0.014, heightPx * 0.30,
        heightPx * 0.040, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(4,8,32,.34)';
      ctx.beginPath();
      ctx.ellipse(cx, groundY + heightPx * 0.010, heightPx * 0.21,
        heightPx * 0.028, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.restore();
    }
    var mesh = getBodyMesh(bw, ap.hairStyle || 'corto', opts.number || '1',
      opts.detail, opts.pose, opts.poseKey);
    /* Proyección de todos los vértices compartidos (arrays planos:
       girar arrastrando repinta miles de caras y tiene que ir fino). */
    if (!mesh._flat) {
      var fv = new Float32Array(mesh.vertices.length * 3);
      mesh.vertices.forEach(function (v, i) {
        fv[i * 3] = v[0]; fv[i * 3 + 1] = v[1]; fv[i * 3 + 2] = v[2];
      });
      var ff = new Uint32Array(mesh.faces.length * 4);
      var fn = new Float32Array(mesh.faces.length * 3);
      var fc = new Float32Array(mesh.faces.length * 3);
      var fz = new Array(mesh.faces.length);
      mesh.faces.forEach(function (f, i) {
        ff.set(f.v, i * 4); fn.set(f.n, i * 3); fc.set(f.c, i * 3);
        fz[i] = f.zone;
      });
      mesh._flat = { v: fv, f: ff, n: fn, c: fc, z: fz };
    }
    var flat = mesh._flat, nv = mesh.vertices.length, nf = mesh.faces.length;
    var px = new Float32Array(nv), py = new Float32Array(nv);
    for (var i = 0; i < nv; i++) {
      var vx = flat.v[i * 3], vy = flat.v[i * 3 + 1], vz = flat.v[i * 3 + 2];
      var sx = vx * cosA + vz * sinA;
      var depth = -vx * sinA + vz * cosA;
      var persp = 4.6 / (4.6 - depth * 0.55);
      px[i] = cx + sx * scale * persp;
      py[i] = groundY - vy * scale * persp;
    }
    /* Caras visibles ordenadas de lejos a cerca: la oclusión la
       resuelve la propia superficie, no el orden de las piezas. */
    var order = [], depths = new Float32Array(nf);
    var light = new Float32Array(nf);
    for (var fi = 0; fi < nf; fi++) {
      var zone = flat.z[fi];
      if (opts.javelin === false && zone.indexOf('jav') === 0) continue;
      var nnx = flat.n[fi * 3], nny = flat.n[fi * 3 + 1], nnz = flat.n[fi * 3 + 2];
      var nz = -nnx * sinA + nnz * cosA;
      if (nz <= 0.012) continue; /* mira hacia dentro del cuerpo */
      var nx = nnx * cosA + nnz * sinA;
      depths[fi] = -flat.c[fi * 3] * sinA + flat.c[fi * 3 + 2] * cosA;
      /* Luz de estudio: foco arriba a la izquierda + contorno
         luminoso en la silueta, como presentación de videojuego. */
      var dot = nx * -0.42 + nny * 0.52 + nz * 0.74;
      var rim = (1 - nz) * (1 - nz) * 0.16;
      light[fi] = Math.max(-0.48, Math.min(0.30,
        -0.34 + 0.52 * Math.max(0, dot) + rim));
      order.push(fi);
    }
    order.sort(function (a, b) { return depths[a] - depths[b]; });
    var shadeCache = {};
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(0.7, heightPx * 0.0016);
    for (var vi = 0; vi < order.length; vi++) {
      var idx = order[vi], base = zoneColors[flat.z[idx]] || '#888888';
      var fill = base;
      if (!opts.flat) {
        var level = Math.round(light[idx] * 24);
        var ck = flat.z[idx] + '|' + base + '|' + level;
        fill = shadeCache[ck] ||
          (shadeCache[ck] = shadeColor(base, level / 24));
      }
      ctx.fillStyle = fill;
      ctx.strokeStyle = fill; /* mismo color: sella sin crear secciones */
      var o = idx * 4;
      ctx.beginPath();
      ctx.moveTo(px[flat.f[o]], py[flat.f[o]]);
      ctx.lineTo(px[flat.f[o + 1]], py[flat.f[o + 1]]);
      ctx.lineTo(px[flat.f[o + 2]], py[flat.f[o + 2]]);
      ctx.lineTo(px[flat.f[o + 3]], py[flat.f[o + 3]]);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    return vol;
  }
  /* Cuerpo bueno EN COMPETICIÓN (v7.4): la misma malla única de
     Cartas (JF.bodyMesh, detalle ligero), animada por articulaciones
     con pesos suaves precalculados. Víctor: «en competición también
     ponme el cuerpo bueno». Ya no hay atleta por piezas en el
     partido: camiseta, faja con ribetes dorados, codera, guante,
     botas y zapatillas son la superficie del cuerpo y se ven con el
     color de la carta equipada corriendo, cruzando y bloqueando.
     J.joints: [cadera, pecho, cabeza, rodillaL, pieL, rodillaR,
     pieR, hombroL, codoL, manoL, hombroR, codoR, manoR] en mundo. */
  /* Cuerpo bueno EN COMPETICIÓN (v7.4, rehecho en v7.5): la misma
     malla única de Cartas, posada de verdad con las articulaciones
     de la zancada IK. Víctor vio el cuerpo «muy raro» en la foto y
     tenía razón: la v7.4 deformaba la malla por traslaciones hacia
     las articulaciones (miembros que se estiraban y encogían,
     membrana entre tronco y brazo) y la cámara miraba desde detrás
     con el brazo de lanzar tapado. Ahora los tubos de brazos y
     piernas siguen hombro-codo-mano y cadera-rodilla-tobillo con su
     radio intacto, el tronco se inclina y gira como una superficie
     y el lado de lanzar queda hacia la cámara lateral: cara de
     perfil, codera y guante visibles, jabalina en la mano.
     J.joints: [cadera, pecho, cabeza, rodillaL, pieL, rodillaR,
     pieR, hombroL, codoL, manoL, hombroR, codoR, manoR] en mundo. */
  function drawCompetitionBody(ctx, proj, cam, look, J) {
    var ap = look.appearance || {};
    var bw = ap.width || 1;
    var zoneColors = bodyZoneColors(look);
    var twist = Math.max(0, Math.min(1, J.twist || 0));
    var hip = J.joints[0], chest = J.joints[1];
    /* Mundo -> malla: x de la malla = lateral (lanzar +z hacia
       cámara), z de la malla = avance. Pose cuantizada a 4 cm para
       reutilizar mallas de la caché entre fotogramas y tiros. */
    function q(v) { return Math.round(v / 0.04) * 0.04; }
    function toMesh(j, dy) {
      return [q(j.z), q(j.y + (dy || 0)), q(j.x - J.ax)];
    }
    var pose = {
      noJavelin: true,
      lean: Math.max(-0.35, Math.min(0.45, (chest.x - hip.x) / 0.55)),
      twist: twist * 0.6,
      legL: { knee: toMesh(J.joints[3]),
        ankle: toMesh({ x: J.joints[4].x - 0.04, y: J.joints[4].y + 0.10, z: J.joints[4].z }) },
      legR: { knee: toMesh(J.joints[5]),
        ankle: toMesh({ x: J.joints[6].x - 0.04, y: J.joints[6].y + 0.10, z: J.joints[6].z }) },
      armF: { elbow: toMesh(J.joints[8]), hand: toMesh(J.joints[9]) },
      armT: { elbow: toMesh(J.joints[11]), hand: toMesh(J.joints[12]) }
    };
    var poseKey = 'comp|' + JSON.stringify(pose);
    var mesh = getBodyMesh(bw, ap.hairStyle || 'corto', J.number || '1',
      'comp', pose, poseKey);
    var dy = (hip.y - 0.87) * 0.7; /* el bote de la zancada, sin despegar los pies */
    var nv = mesh.vertices.length;
    var px = new Float32Array(nv), py = new Float32Array(nv),
        pz = new Float32Array(nv), ok = new Uint8Array(nv);
    var wx = new Float32Array(nv), wy = new Float32Array(nv),
        wz = new Float32Array(nv);
    for (var i = 0; i < nv; i++) {
      var p = mesh.vertices[i];
      wx[i] = J.ax + p[2]; wy[i] = Math.max(0.012, p[1] + dy); wz[i] = p[0];
      var sp = proj({ x: wx[i], y: wy[i], z: wz[i] });
      if (sp) { px[i] = sp.x; py[i] = sp.y; pz[i] = sp.z; ok[i] = 1; }
    }
    var order = [], depths = new Float32Array(mesh.faces.length);
    var light = new Float32Array(mesh.faces.length);
    for (var fi = 0; fi < mesh.faces.length; fi++) {
      var f = mesh.faces[fi];
      var a = f.v[0], b = f.v[1], c = f.v[2], d2 = f.v[3];
      if (!ok[a] || !ok[b] || !ok[c] || !ok[d2]) continue;
      var cxw = (wx[a] + wx[b] + wx[c] + wx[d2]) / 4;
      var cyw = (wy[a] + wy[b] + wy[c] + wy[d2]) / 4;
      var czw = (wz[a] + wz[b] + wz[c] + wz[d2]) / 4;
      var nx = f.n[2], ny = f.n[1], nz = f.n[0];
      var toCamX = cam.x - cxw, toCamY = cam.y - cyw, toCamZ = cam.z - czw;
      if (nx * toCamX + ny * toCamY + nz * toCamZ <= 0.004) continue;
      depths[fi] = (pz[a] + pz[b] + pz[c] + pz[d2]) / 4;
      var dot = nx * -0.35 + ny * 0.62 + nz * 0.55;
      light[fi] = Math.max(-0.46, Math.min(0.28,
        -0.32 + 0.52 * Math.max(0, dot)));
      order.push(fi);
    }
    order.sort(function (u, v) { return depths[v] - depths[u]; });
    var shadeCache = {};
    ctx.lineJoin = 'round'; ctx.lineWidth = 1;
    for (var vi = 0; vi < order.length; vi++) {
      var idx = order[vi], face = mesh.faces[idx];
      var base = zoneColors[face.zone] || '#888888';
      var level = Math.round(light[idx] * 20);
      var ck = face.zone + '|' + base + '|' + level;
      var fill = shadeCache[ck] ||
        (shadeCache[ck] = shadeColor(base, level / 20));
      ctx.fillStyle = fill; ctx.strokeStyle = fill;
      ctx.beginPath();
      ctx.moveTo(px[face.v[0]], py[face.v[0]]);
      ctx.lineTo(px[face.v[1]], py[face.v[1]]);
      ctx.lineTo(px[face.v[2]], py[face.v[2]]);
      ctx.lineTo(px[face.v[3]], py[face.v[3]]);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  }
  var heroAnim = null;
  /* Lobby de Inicio (v7.4): tú y tu rival con el CUERPO BUENO
     (malla única) en grande, como el lobby de Clash Royale/Fortnite.
     Los cuerpos se prerenderizan una vez por equipación y cada
     fotograma solo se pegan: fluido en móvil y se ve todo lo que
     llevas puesto (camiseta, faja, codera, guante, zapatillas). */
  var heroSprites = {};
  function heroBodySprite(look, number, angle) {
    var ap = look.appearance || {};
    var key = [number, angle, look.jersey, look.kitAccent,
      look.faja.color, look.codera.color, look.guante.color,
      look.zapatillas.color, look.botas.color, look.camiseta.color,
      ap.skin, ap.hairStyle, ap.hairColor, ap.width].join('|');
    if (heroSprites[key]) return heroSprites[key];
    if (Object.keys(heroSprites).length > 5) heroSprites = {};
    var c = document.createElement('canvas');
    c.width = 400; c.height = 460;
    drawBody360(c.getContext('2d'), 200, 448, 432, angle, look,
      { number: number });
    heroSprites[key] = c;
    return c;
  }
  function drawHero() {
    var c = $('hero-canvas'), ctx = c.getContext('2d');
    function compose(now) {
      var t = (now % 4200) / 4200;
      var groundY = drawStadium(ctx, c.width, c.height, -6, 8,
        now / 1000, t > 0.82 ? 1 : 0.25, JF.currentVenue(state));
      var spot = ctx.createRadialGradient(255, groundY - 170, 30,
        255, groundY - 170, 330);
      spot.addColorStop(0, 'rgba(255,240,180,.36)');
      spot.addColorStop(1, 'rgba(255,240,180,0)');
      ctx.fillStyle = spot; ctx.fillRect(0, 0, c.width, c.height);
      /* Rival enfrente, más pequeño: «tú contra él» de un vistazo. */
      var rivalSprite = heroBodySprite(JF.rivalLook(rival), '7', -28);
      ctx.drawImage(rivalSprite, 648, groundY - 318, 252, 290);
      /* Tú, protagonista, con un leve balanceo de lobby. */
      var bob = calmVisuals() ? 0 : Math.sin(now / 620) * 5;
      var youSprite = heroBodySprite(JF.athleteLook(state), '1', 26);
      ctx.drawImage(youSprite, 72, groundY - 408 + bob, 354, 408);
      /* Jabalina volando sobre el estadio, sin rótulos raros. */
      if (t >= 0.1) {
        var u2 = Math.min(1, (t - 0.1) / 0.72);
        var jx = 300 + u2 * 470;
        var jy = (groundY - 330) - Math.sin(u2 * Math.PI) * 92 + u2 * 250;
        var ang = Math.atan2(-Math.cos(u2 * Math.PI) * 92 * Math.PI + 250, 560);
        for (var k = 1; k <= 6; k++) {
          var uu = Math.max(0, u2 - k * 0.022);
          ctx.fillStyle = 'rgba(255,210,74,' + (0.32 - k * 0.04) + ')';
          ctx.beginPath();
          ctx.arc(300 + uu * 470,
            (groundY - 330) - Math.sin(uu * Math.PI) * 92 + uu * 250,
            6.5 - k * 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
        drawJavelin(ctx, jx, jy, -ang, 118, JF.equippedRarity(state));
      }
      return groundY;
    }
    if (calmVisuals()) {
      if (heroAnim) { cancelAnimationFrame(heroAnim); heroAnim = null; }
      compose(1600);
      return;
    }
    function frame(now) {
      if (document.hidden || $('view-home').classList.contains('hidden') ||
          document.body.classList.contains('match-open') || calmVisuals()) {
        heroAnim = null; return;
      }
      compose(now);
      heroAnim = requestAnimationFrame(frame);
    }
    if (!heroAnim) heroAnim = requestAnimationFrame(frame);
  }
  /* Rendimiento (v4.5): el héroe de Inicio no anima con la pestaña
     oculta; al volver se reanuda solo si Inicio sigue visible. */
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && !$('view-home').classList.contains('hidden')) drawHero();
  });
  /* Jabalina 360° (v6.4): gira alrededor del eje vertical; cada
     parte equipada se ve con su color y rareza desde cualquier
     ángulo, escorzada al apuntar hacia ti. Arrastra para girar. */
  function equippedChip(slotId) {
    var slot = JF.SLOTS.filter(function (x) { return x.id === slotId; })[0];
    var card = JF.CARD_BY_ID[state.equipped[slotId]];
    var look = JF.athleteLook(state);
    var col = look[slotId] ? look[slotId].color : JF.RARITIES[card.rarity].color;
    var lvl = state.owned[card.id] ? state.owned[card.id].level : 1;
    return '<button type="button" class="equipped-chip" data-equip-slot="' + slotId +
      '" aria-label="Ver cartas de ' + esc(slot.name) + ': equipada ' + esc(card.name) + '">' +
      '<span class="chip-top"><span class="wardrobe-dot" style="background:' + col + '"></span>' +
      '<small>' + esc(slot.name) + '</small><em>Nv. ' + lvl + '</em></span>' +
      '<b>' + esc(card.name) + '</b></button>';
  }
  function bindEquippedChips(root) {
    if (!root) return;
    Array.prototype.forEach.call(root.querySelectorAll('[data-equip-slot]'), function (btn) {
      btn.addEventListener('click', function () {
        slotFilter = btn.dataset.equipSlot; sfx.click(); renderCards();
        $('slot-filters').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }
  function drawEquippedJavelin() {
    var c = $('javelin-canvas'); if (!c) return;
    var ctx = c.getContext('2d');
    var W = c.width, H = c.height;
    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#8fd4ff'); bg.addColorStop(0.62, '#dff3ff');
    bg.addColorStop(0.63, '#58b84d'); bg.addColorStop(1, '#2c7a38');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    /* pedestal y sombra que gira con la jabalina */
    var spin = JF.spinPose(javelinAngle);
    var cos = spin.cos, sin = spin.sin;
    ctx.fillStyle = 'rgba(10,30,15,.35)';
    ctx.beginPath();
    ctx.ellipse(W / 2, H - 52, 110 + spin.shadowScale * 260, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(13,20,64,.82)';
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(W / 2 - 130, H - 46, 260, 26, 13); else ctx.rect(W / 2 - 130, H - 46, 260, 26);
    ctx.fill();
    /* Plataforma giratoria (v6.5): anillos en perspectiva y marcas
       que se mueven con el giro, como un visor de coleccionables. */
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 3;
    [0.42, 0.62, 0.84].forEach(function (k) {
      ctx.beginPath(); ctx.ellipse(W / 2, H - 42, 330 * k, 34 * k, 0, 0, Math.PI * 2); ctx.stroke();
    });
    ctx.fillStyle = '#ffd24a';
    for (var ti = 0; ti < 12; ti++) {
      var ta = (ti / 12) * Math.PI * 2 + javelinAngle * Math.PI / 180;
      ctx.beginPath();
      ctx.arc(W / 2 + Math.cos(ta) * 278, H - 42 + Math.sin(ta) * 29, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(13,20,64,.88)';
    ctx.font = '900 25px system-ui'; ctx.textAlign = 'left';
    ctx.fillText('360° · ' + spin.facing, 28, 42);
    var look = JF.athleteLook(state);
    var cx = W / 2, cy = H * 0.44;
    /* Proyección 3D real (v6.5): cada punto del eje tiene X/Z y se
       proyecta con perspectiva; la punta crece al apuntar a cámara
       y la cola mengua, y al revés. Ya no se encoge de lado. */
    var L = 800, F = 620, tilt = -0.13;
    /* Zoom del visor (v7.1): al apuntar a cámara la jabalina se
       acerca, como en un visor de coleccionables; de perfil no se
       queda en un puntito. */
    var viewerZoom = 1 + Math.abs(sin) * Math.abs(sin) * 1.15;
    function pt(u) { /* u -0.5 cola .. 0.5 punta; [x,y,escala] */
      var X = u * L * cos, Z = u * L * sin;
      var sc = F / (F - Z) * viewerZoom;
      return [cx + X * sc, cy + u * L * tilt * (0.22 + 0.78 * Math.abs(cos)) * sc, sc];
    }
    var dx = cos >= 0 ? 1 : -1;
    /* Cilindro con volumen (v7.0): cada parte es un tubo cónico con
       luz cilíndrica y su sección circular en el extremo cercano;
       al apuntar a cámara se ve la sección, no un globo ni una línea. */
    function axisDir(a, b) {
      var ddx = b[0] - a[0], ddy = b[1] - a[1];
      var len = Math.hypot(ddx, ddy) || 1;
      return { x: ddx / len, y: ddy / len, nx: -ddy / len, ny: ddx / len, len: len };
    }
    function sectionEllipse(p, r, dir, color) {
      ctx.fillStyle = shadeColor(color, 0.12);
      ctx.strokeStyle = 'rgba(8,14,48,.55)'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(p[0], p[1], Math.max(1.6, r * p[2] * Math.abs(sin)),
        Math.max(2.2, r * p[2]), Math.atan2(dir.y, dir.x), 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.75)';
      ctx.beginPath();
      ctx.ellipse(p[0] - r * p[2] * 0.3, p[1] - r * p[2] * 0.38,
        Math.max(1, r * p[2] * 0.2), Math.max(1.2, r * p[2] * 0.3), -0.4, 0, Math.PI * 2);
      ctx.fill();
    }
    function seg(u0, u1, slotId, w0, w1) {
      var card = JF.CARD_BY_ID[state.equipped[slotId]];
      var col = look[slotId] ? look[slotId].color : JF.RARITIES[card.rarity].color;
      var a = pt(u0), b = pt(u1);
      var dir = axisDir(a, b);
      var r0 = w0 / 2 * a[2], r1 = w1 / 2 * b[2];
      var grad = ctx.createLinearGradient(
        (a[0] + b[0]) / 2 - dir.nx * r0, (a[1] + b[1]) / 2 - dir.ny * r0,
        (a[0] + b[0]) / 2 + dir.nx * r0, (a[1] + b[1]) / 2 + dir.ny * r0);
      grad.addColorStop(0, shadeColor(col, -0.45));
      grad.addColorStop(0.3, shadeColor(col, 0.38));
      grad.addColorStop(0.58, col);
      grad.addColorStop(1, shadeColor(col, -0.52));
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(a[0] - dir.nx * r0, a[1] - dir.ny * r0);
      ctx.lineTo(b[0] - dir.nx * r1, b[1] - dir.ny * r1);
      ctx.lineTo(b[0] + dir.nx * r1, b[1] + dir.ny * r1);
      ctx.lineTo(a[0] + dir.nx * r0, a[1] + dir.ny * r0);
      ctx.closePath(); ctx.fill();
      /* sección del extremo cercano, con alfa continuo (v7.1):
         crece al apuntar a cámara, nunca aparece de golpe. */
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, (Math.abs(sin) - 0.08) / 0.5));
      if (b[2] > a[2]) sectionEllipse(b, w1 / 2, dir, col);
      else sectionEllipse(a, w0 / 2, dir, col);
      ctx.restore();
    }
    /* Orden por profundidad continuo (v7.1): cada pieza (cola, asta,
       encordado, punta, aletas) se dibuja de lejos a cerca según su
       escala en este ángulo exacto. Sin cambios de orden de golpe ni
       piezas que aparezcan/desaparezcan al girar: una sola jabalina. */
    var drawables = [];
    function addDrawable(uMid, fn) { drawables.push({ depth: pt(uMid)[2], fn: fn }); }
    addDrawable(-0.42, function () { seg(-0.50, -0.32, 'cola', 10, 14); });
    addDrawable(-0.16, function () { seg(-0.36, 0.04, 'asta', 16, 15); });
    addDrawable(0.11, function () { seg(0.02, 0.20, 'encordado', 21, 19); });
    addDrawable(0.25, function () { seg(0.16, 0.32, 'asta', 14, 12); });
    addDrawable(0.41, function () {
      /* Punta cónica con facetas y base circular. */
      var tipBase = pt(0.30), tip = pt(0.52);
      var tipCard = JF.CARD_BY_ID[state.equipped.punta];
      var tipCol = look.punta ? look.punta.color : JF.RARITIES[tipCard.rarity].color;
      var tdir = axisDir(tipBase, tip);
      var tw = 8 * tipBase[2];
      [[-1, 0.28], [1, -0.38]].forEach(function (facet) {
        ctx.fillStyle = shadeColor(tipCol, facet[1]);
        ctx.beginPath();
        ctx.moveTo(tipBase[0] + tdir.nx * tw * facet[0], tipBase[1] + tdir.ny * tw * facet[0]);
        ctx.lineTo(tip[0], tip[1]);
        ctx.lineTo(tipBase[0], tipBase[1]);
        ctx.closePath(); ctx.fill();
      });
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, (Math.abs(sin) - 0.08) / 0.5)) *
        (tipBase[2] >= tip[2] ? 1 : 0.35);
      sectionEllipse(tipBase, 8, tdir, tipCol);
      ctx.restore();
    });
    addDrawable(-0.46, function () {
      /* Aletas de la cola en dos planos que se cruzan al girar. */
      var tail = pt(-0.50), tailIn = pt(-0.40);
      var tailCol = look.cola ? look.cola.color : '#9fb3c8';
      var finV = 30 * tail[2] * (0.3 + 0.7 * Math.abs(cos));
      ctx.fillStyle = shadeColor(tailCol, 0.1);
      ctx.strokeStyle = 'rgba(8,14,48,.55)'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(tailIn[0], tailIn[1]);
      ctx.lineTo(tail[0] - dx * 16 * tail[2] * Math.abs(cos), tail[1] - finV);
      ctx.lineTo(tail[0], tail[1]);
      ctx.lineTo(tail[0] - dx * 16 * tail[2] * Math.abs(cos), tail[1] + finV);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = shadeColor(tailCol, -0.28);
      ctx.beginPath();
      ctx.moveTo(tailIn[0], tailIn[1]);
      ctx.lineTo(tail[0] + 30 * tail[2] * sin, tail[1] + 13 * tail[2] * Math.abs(sin));
      ctx.lineTo(tail[0], tail[1]);
      ctx.lineTo(tail[0] - 30 * tail[2] * sin, tail[1] - 13 * tail[2] * Math.abs(sin));
      ctx.closePath(); ctx.fill(); ctx.stroke();
    });
    drawables.sort(function (a, b) { return a.depth - b.depth; });
    drawables.forEach(function (d) { d.fn(); });
    /* encordado: vueltas como anillos alrededor del tubo */
    for (var i = 0; i < 7; i++) {
      var pu = 0.035 + i * 0.023;
      var p0 = pt(pu), p1 = pt(pu + 0.012);
      var gdir = axisDir(p0, p1);
      ctx.strokeStyle = 'rgba(8,14,48,.65)'; ctx.lineWidth = Math.max(1.6, 2.4 * p0[2]);
      ctx.beginPath();
      ctx.ellipse(p0[0], p0[1], Math.max(1.4, 9.5 * p0[2] * Math.abs(sin)),
        9.5 * p0[2], Math.atan2(gdir.y, gdir.x), 0, Math.PI * 2);
      ctx.stroke();
    }
    /* Brillo de rareza que viaja por el asta al girar (v6.5). */
    var glowR = JF.equippedRarity(state);
    if (glowR >= 2) {
      var gp = pt(-0.4 + ((spin.deg % 180) / 180) * 0.8);
      var gg = ctx.createRadialGradient(gp[0], gp[1], 2, gp[0], gp[1], 54);
      gg.addColorStop(0, JF.RARITIES[glowR].color); gg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.globalAlpha = 0.35; ctx.fillStyle = gg;
      ctx.beginPath(); ctx.arc(gp[0], gp[1], 54, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
    }
    var deg = spin.deg;
    if ($('javelin-spin-deg')) $('javelin-spin-deg').textContent = deg + '°';
    var range = $('javelin-spin');
    if (range && document.activeElement !== range) range.value = deg;
    var chips = $('equipped-javelin');
    if (chips) { chips.innerHTML = JAVELIN_SLOTS.map(equippedChip).join(''); bindEquippedChips(chips); }
  }
  /* Giro 360° arrastrable + deslizador accesible, para ambas vistas. */
  function bindSpin(canvasId, rangeId, getAngle, setAngle, redraw) {
    var c = $(canvasId), range = $(rangeId);
    if (!c || c.dataset.spinBound) return;
    c.dataset.spinBound = '1';
    var drag = null, spinVel = 0, spinAnim = null;
    c.addEventListener('pointerdown', function (e) {
      if (spinAnim) { cancelAnimationFrame(spinAnim); spinAnim = null; }
      spinVel = 0;
      drag = { x: e.clientX, angle: getAngle(), lastX: e.clientX, lastT: performance.now() };
      try { c.setPointerCapture(e.pointerId); } catch (err) { /* ok */ }
    });
    c.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var now = performance.now(), dt = Math.max(1, now - drag.lastT);
      spinVel = (e.clientX - drag.lastX) * 0.55 / dt * 16;
      drag.lastX = e.clientX; drag.lastT = now;
      setAngle(drag.angle + (e.clientX - drag.x) * 0.55);
      redraw();
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) {
      c.addEventListener(ev, function () {
        if (!drag) return;
        drag = null;
        /* Inercia con imán suave a 0/90/180/270 (v6.5). */
        if (calmVisuals() || Math.abs(spinVel) < 0.4) return;
        var stepSpin = function () {
          spinVel *= 0.94;
          setAngle(getAngle() + spinVel);
          var near = Math.round(getAngle() / 90) * 90;
          if (Math.abs(spinVel) < 1.2 && Math.abs(getAngle() - near) < 7) {
            setAngle(getAngle() + (near - getAngle()) * 0.25);
            if (Math.abs(getAngle() - near) < 0.4) { setAngle(near); redraw(); spinAnim = null; return; }
          }
          redraw();
          if (Math.abs(spinVel) > 0.08) spinAnim = requestAnimationFrame(stepSpin);
          else spinAnim = null;
        };
        spinAnim = requestAnimationFrame(stepSpin);
      });
    });
    if (range) range.addEventListener('input', function () {
      setAngle(Number(range.value)); redraw();
    });
    c.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      setAngle(getAngle() + (e.key === 'ArrowRight' ? 15 : -15));
      redraw();
    });
  }

  /* ---------- Render general ---------- */
  function renderWallet() {
    $('coins').textContent = fmt(state.coins);
    $('trophies').textContent = fmt(state.trophies);
    $('division-label').textContent = JF.DIVISIONS[state.division].name +
      (state.equippedTitle && JF.TITLE_BY_ID[state.equippedTitle]
        ? ' · ' + JF.TITLE_BY_ID[state.equippedTitle].name : '');
    $('sound-btn').innerHTML = icon(state.sound ? 'sonido' : 'silencio');
  }
  /* Ilustración de cada parte dibujada en SVG, teñida por la rareza. */
  /* Motivo de conjunto (v6.1): cada conjunto se reconoce sin leer,
     como los materiales de las cartas de los juegos famosos. */
  function setMotif(card) {
    var set = JF.SET_BY_ID[card.set] || {};
    var col = set.color || '#fff';
    var common = 'stroke="' + col + '" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"';
    switch (card.set) {
      case 'viento': return '<g ' + common + '><path d="M4 24 q16 -8 30 0 M2 36 q14 -7 26 0 M70 66 q16 -8 30 0"/></g>';
      case 'forja': return '<g fill="' + col + '" opacity=".85"><path d="M10 78 l6 -14 l6 14 Z M82 78 l6 -14 l6 14 Z"/></g>';
      case 'campeones': return '<g ' + common + '><path d="M8 14 l8 8 M96 14 l-8 8"/><circle cx="52" cy="12" r="5"/></g>';
      case 'olimpo': return '<path d="M88 6 L76 26 L86 26 L72 46 L96 22 L85 22 Z" fill="' + col + '" opacity=".9"/>';
      case 'leyendas': return '<path d="M8 20 L16 10 L24 20 L20 27 L12 27 Z" fill="' + col + '" opacity=".95"/>';
      default: return '<g ' + common + '><path d="M4 72 q10 -10 20 0 M80 72 q10 -10 20 0"/></g>';
    }
  }
  /* Escenario de conjunto a sangre completa (v6.3): el conjunto se
     reconoce por el fondo, no por una pegatina en la esquina.
     Patrón además de color, para el modo colores seguros. */
  function setBackdrop(card) {
    var set = JF.SET_BY_ID[card.set] || {};
    var col = set.color || '#fff';
    switch (card.set) {
      case 'viento': return '<g stroke="' + col + '" stroke-width="4" fill="none" stroke-linecap="round" opacity=".5">' +
        '<path d="M-6 20 q30 -12 58 -2 M-6 38 q36 -14 70 -2 M40 70 q34 -12 70 -2"/></g>';
      case 'forja': return '<rect x="0" y="0" width="104" height="88" fill="rgba(30,10,4,.55)"/>' +
        '<g fill="' + col + '" opacity=".8"><circle cx="16" cy="70" r="2.6"/><circle cx="34" cy="80" r="2"/><circle cx="72" cy="74" r="2.8"/><circle cx="90" cy="62" r="2"/><circle cx="54" cy="82" r="2.2"/></g>' +
        '<path d="M0 88 L26 58 L48 88 L72 52 L104 88 Z" fill="rgba(255,110,40,.28)"/>';
      case 'campeones': return '<g stroke="' + col + '" stroke-width="3" opacity=".45">' +
        '<path d="M52 44 L6 6 M52 44 L52 2 M52 44 L98 6 M52 44 L102 44 M52 44 L2 44 M52 44 L10 82 M52 44 L94 82"/></g>';
      case 'olimpo': return '<g fill="rgba(255,255,255,.5)"><ellipse cx="22" cy="76" rx="26" ry="9"/><ellipse cx="58" cy="82" rx="30" ry="10"/><ellipse cx="92" cy="74" rx="24" ry="9"/></g>' +
        '<g fill="' + col + '" opacity=".55"><rect x="8" y="18" width="7" height="44"/><rect x="89" y="18" width="7" height="44"/></g>';
      case 'leyendas': return '<g stroke="#ffd24a" stroke-width="3" opacity=".6">' +
        '<path d="M52 44 L6 6 M52 44 L52 2 M52 44 L98 6 M52 44 L102 44 M52 44 L2 44"/></g>' +
        '<circle cx="52" cy="44" r="34" fill="none" stroke="#ffd24a" stroke-width="2" opacity=".5"/>';
      default: return '<path d="M0 62 L104 62 L104 88 L0 88 Z" fill="rgba(46,125,50,.45)"/>' +
        '<path d="M0 62 L104 62" stroke="' + col + '" stroke-width="3" opacity=".7"/>' +
        '<g stroke="rgba(255,255,255,.5)" stroke-width="2.4"><path d="M18 88 L34 62 M52 88 L58 62 M86 88 L82 62"/></g>';
    }
  }
  /* Variante por carta (v6.3): bandas/accesorio según la carta, para
     que las 15 de una parte no sean la misma silueta recoloreada. */
  function cardVariant(card) {
    var h = 0, id = String(card.id);
    for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
    var bands = h % 4; /* 0-3 bandas */
    var out = '';
    for (var b = 0; b < bands; b++) {
      var x = 30 + b * 13, y = 60 - b * 6.5;
      out += '<path d="M' + (x - 5) + ' ' + (y + 6) + ' L' + (x + 5) + ' ' + (y - 6) +
        '" stroke="rgba(255,255,255,.9)" stroke-width="3.6" stroke-linecap="round"/>';
    }
    if (h % 3 === 0) {
      out += '<circle cx="16" cy="16" r="6" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="2.6"/>';
    } else if (h % 3 === 1) {
      out += '<path d="M10 22 L16 10 L22 22 Z" fill="rgba(255,255,255,.85)"/>';
    }
    return out;
  }
  function cardArt(card) {
    var c = card.edition === 'dorada' ? '#ffd24a' : JF.RARITIES[card.rarity].color;
    var bodyC = card.color || c;
    var common = 'stroke="' + c + '" stroke-width="5" stroke-linecap="round" fill="none"';
    var art = {
      punta: '<path d="M14 62 L86 30 L96 26 L88 40 L30 70 Z" fill="' + c + '" opacity=".9"/>' +
             '<path d="M30 70 L14 62 L44 56" ' + common + '/>',
      asta: '<path d="M10 74 L92 22" ' + common + ' stroke-width="7"/>' +
            '<path d="M10 74 L92 22" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".65"/>',
      encordado: '<path d="M12 70 L92 26" ' + common + ' stroke-width="6"/>' +
             [0, 1, 2, 3, 4, 5].map(function (i) {
               var x = 38 + i * 6, y = 56 - i * 3.4;
               return '<path d="M' + (x - 4) + ' ' + (y + 7) + ' L' + (x + 4) + ' ' + (y - 7) + '" stroke="#20264a" stroke-width="5" stroke-linecap="round"/>';
             }).join(''),
      cola: '<path d="M16 66 L90 28" ' + common + ' stroke-width="6"/>' +
            '<path d="M16 66 L6 44 M16 66 L30 46 M16 66 L4 70" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>',
      botas: '<path d="M30 18 L30 52 L74 52 L86 64 L86 70 L30 70 Z" fill="' + c + '" opacity=".95"/>' +
             '<path d="M30 34 L46 34 M30 44 L46 44" stroke="rgba(0,0,0,.35)" stroke-width="4"/>' +
             '<path d="M38 70 l0 7 M56 70 l0 7 M74 70 l0 7" stroke="#e8ecf4" stroke-width="4" stroke-linecap="round"/>',
      zapatillas: '<path d="M12 62 C30 60 44 52 56 38 L66 48 C76 54 86 56 94 57 L94 66 L12 66 Z" fill="' + c + '" opacity=".95"/>' +
             '<path d="M14 66 L94 66" stroke="#e8ecf4" stroke-width="5" stroke-linecap="round"/>' +
             '<path d="M24 66 l0 7 M44 66 l0 7 M64 66 l0 7 M84 66 l0 7" stroke="#e8ecf4" stroke-width="3.6" stroke-linecap="round"/>' +
             '<path d="M30 58 C44 56 58 50 70 42" stroke="rgba(255,255,255,.85)" stroke-width="4" fill="none" stroke-linecap="round"/>' +
             '<path d="M52 44 l6 5 M58 39 l6 5" stroke="rgba(0,0,0,.4)" stroke-width="3.4" stroke-linecap="round"/>',
      guante: '<path d="M38 74 L38 40 a7 7 0 0 1 14 0 L52 30 a7 7 0 0 1 14 0 L66 44 a14 14 0 0 1 12 12 L74 74 Z" fill="' + c + '" opacity=".92"/>',
      camiseta: '<path d="M38 16 L18 28 L28 44 L36 38 L36 74 L68 74 L68 38 L76 44 L86 28 L66 16 A14 10 0 0 1 38 16 Z" fill="' + bodyC + '" opacity=".96"/>' +
             '<path d="M36 62 L68 62 M52 30 L52 74" stroke="rgba(255,255,255,.75)" stroke-width="4"/>' +
             '<text x="52" y="56" text-anchor="middle" font-size="17" font-weight="900" fill="rgba(255,255,255,.95)">1</text>',
      faja: '<rect x="12" y="32" width="80" height="26" rx="8" fill="' + bodyC + '" opacity=".96"/>' +
             '<path d="M12 45 L92 45" stroke="rgba(255,255,255,.7)" stroke-width="4"/>' +
             '<rect x="42" y="36" width="20" height="18" rx="4" fill="none" stroke="#ffd24a" stroke-width="4"/>' +
             '<path d="M24 32 L24 58 M80 32 L80 58" stroke="rgba(0,0,0,.35)" stroke-width="4"/>',
      codera: '<path d="M22 16 L52 46 A18 18 0 0 0 82 62" stroke="' + bodyC + '" stroke-width="17" fill="none" stroke-linecap="round"/>' +
             '<circle cx="52" cy="46" r="14" fill="' + bodyC + '" opacity=".96"/>' +
             '<circle cx="52" cy="46" r="14" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="3.4"/>' +
             '<path d="M34 28 L46 40 M64 56 L76 64" stroke="rgba(0,0,0,.35)" stroke-width="4" stroke-linecap="round"/>'
    };
    /* v3.2: arte con volumen: degradado de rareza, resplandor tras la
       pieza, sombra en el suelo y brillo superior. Deja de ser plano. */
    var gid = 'cg' + String(card.id).replace(/[^a-z0-9]/gi, '');
    var artHtml = (art[card.slot] || art.asta)
      .split('fill="' + c + '"').join('fill="url(#' + gid + ')"');
    return '<svg class="card-art" viewBox="0 0 104 88" aria-hidden="true">' +
      '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="0.7" y2="1">' +
      '<stop offset="0" stop-color="#ffffff" stop-opacity=".95"/>' +
      '<stop offset=".32" stop-color="' + c + '"/>' +
      '<stop offset="1" stop-color="#101a4a" stop-opacity=".88"/></linearGradient>' +
      '<radialGradient id="' + gid + 'r" cx=".5" cy=".42" r=".62">' +
      '<stop offset="0" stop-color="' + c + '" stop-opacity=".5"/>' +
      '<stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient></defs>' +
      '<rect x="0" y="0" width="104" height="88" fill="url(#' + gid + 'r)"/>' +
      setBackdrop(card) +
      '<ellipse cx="52" cy="76" rx="38" ry="6" fill="rgba(4,10,34,.5)"/>' +
      '<path d="M0 78 L104 78" stroke="rgba(255,255,255,.35)" stroke-width="2"/>' +
      '<path d="M8 84 L96 84" stroke="rgba(255,255,255,.16)" stroke-width="2"/>' +
      setMotif(card) +
      (card.rarity >= 2
        ? '<g fill="' + c + '">' + [0,1,2].slice(0, card.rarity - 1).map(function (i) {
            return '<path d="M' + (88 + i * 0) + ' ' + (12 + i * 11) + ' l5 6 l-5 6 l-5 -6 Z" opacity="' + (0.95 - i * 0.18) + '"/>';
          }).join('') + '</g>'
        : '') +
      (card.edition === 'dorada'
        ? '<circle cx="52" cy="44" r="40" fill="none" stroke="#ffd24a" stroke-width="2.4" stroke-dasharray="5 5" opacity=".9"/>' +
          '<path d="M38 16 L46 8 L52 17 L58 8 L66 16 L63 23 L41 23 Z" fill="#c9a24a"/>'
        : '') +
      /* Pieza protagonista sobre pedestal (v6.5): centrada y sin
         recortes, como la carta de un coleccionable famoso. */
      '<g opacity=".55" stroke="' + c + '" stroke-width="2.4">' +
      '<path d="M52 44 L14 8 M52 44 L52 4 M52 44 L90 8 M52 44 L100 44 M52 44 L4 44"/></g>' +
      '<ellipse cx="52" cy="74" rx="34" ry="7" fill="rgba(8,14,48,.75)"/>' +
      '<ellipse cx="52" cy="72" rx="34" ry="7" fill="' + c + '" opacity=".35"/>' +
      ((card.slot === 'botas' || card.slot === 'zapatillas')
        ? '<g transform="translate(40 34) scale(.72) translate(-52 -44)" opacity=".55">' + artHtml + '</g>' : '') +
      (card.slot === 'guante'
        ? '<path d="M6 84 L98 18" stroke="#d8dee9" stroke-width="6" stroke-linecap="round" opacity=".8"/>' : '') +
      '<g transform="translate(52 42) scale(1.04) translate(-52 -44)" style="filter:drop-shadow(0 5px 4px rgba(3,6,28,.55))">' + artHtml + '</g>' +
      cardVariant(card) +
      '<path d="M10 12 C34 4 70 4 94 12" stroke="rgba(255,255,255,.55)" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
  }
  function cardHTML(card, opts) {
    opts = opts || {};
    var owned = state.owned[card.id];
    var level = owned ? owned.level : 1;
    var rarity = JF.RARITIES[card.rarity];
    var slot = JF.SLOTS.filter(function (s) { return s.id === card.slot; })[0];
    var equipped = state.equipped[card.slot] === card.id;
    var up = owned ? JF.canUpgrade(state, card.id) : { ok: false };
    var prog = owned ? JF.upgradeProgress(state, card.id) : null;
    var arenaLocked = !owned && !JF.cardUnlocked(state, card);
    var unlockVenue = JF.VENUES[card.unlockVenue || 0];
    var topStats = JF.STATS.slice().sort(function (a, b) {
      return card.stats[b] - card.stats[a];
    }).slice(0, 3);
    var cs = JF.cardStatsAt(card, level);
    var tag = opts.static ? 'div' : 'button';
    var set = JF.SET_BY_ID[card.set];
    var isFav = !!(state.favorites && state.favorites[card.id]);
    var isNewCard = opts.isNew || !!(state.newCards && state.newCards[card.id]);
    return '<' + tag + (opts.static ? '' : ' type="button"') + ' class="game-card set-' + card.set + ' rarity-' + card.rarity +
      (owned ? '' : ' locked') + (arenaLocked ? ' arena-locked' : '') +
      (prog && prog.ready ? ' ready-upgrade' : '') + (equipped ? ' equipped' : '') +
      (card.edition === 'dorada' ? ' edition-dorada' : '') +
      '" data-card="' + card.id + '" aria-label="' + esc(card.name) + ', ' +
      (card.edition === 'dorada' ? 'Leyenda Dorada' : rarity.name) + ', conjunto ' + esc(set.name) + '"' +
      ' style="--rc:' + (card.edition === 'dorada' ? '#ffd24a' : rarity.color) +
      ';--glow:' + (card.edition === 'dorada' ? 'rgba(255,210,74,.75)' : rarity.glow) + ';--sc:' + set.color + '">' +
      /* Carta limpia estilo Clash Royale (v6.4): arte, nombre,
         potencia y barrita. El detalle vive en la ficha al tocar. */
      '<span class="power">' + JF.cardPowerAt(card, level) + '</span>' +
      cardArt(card) +
      '<span class="name">' + esc(card.name) + '</span>' +
      '<span class="card-sub">' + esc(slot.name) + (owned ? ' · Nv. ' + level : arenaLocked
        ? ' · ' + esc(unlockVenue.short) : ' · En sobres') + '</span>' +
      (owned
        ? '<div class="upgrade-bar' + (prog.ready ? ' ready' : '') + '" role="progressbar" ' +
          'aria-label="Copias para mejorar ' + esc(card.name) + '" aria-valuenow="' + prog.pct +
          '" aria-valuemin="0" aria-valuemax="100"><div style="width:' + prog.pct + '%"></div>' +
          '<span>' + (prog.maxed ? 'NIVEL MÁXIMO'
            : prog.copies + '/' + prog.need + ' copias' +
              (prog.ready ? ' · ¡LISTA!' : prog.copiesReady ? ' · faltan monedas' : '')) +
          '</span></div>'
        : '') +
      (arenaLocked ? '<span class="arena-lock" aria-hidden="true">' + icon('candado') + '</span>' : '') +
      (equipped ? '<span class="badge">EQUIPADA</span>' : '') +
      (up.ok ? '<span class="upgrade-dot" aria-label="Lista para mejorar">⬆ ¡MEJORAR!</span>' : '') +
      (isNewCard && owned ? '<span class="badge badge-new">¡NUEVA!</span>' : '') +
      (isFav ? '<span class="badge badge-fav" aria-hidden="true">' + icon('estrella', 'ic-sm') + '</span>' : '') +
      '</' + tag + '>';
  }
  /* Cara a cara (v3.7): resumen contra este rival si ya os habéis visto. */
  function h2hText(name) {
    var h = JF.headToHead(state.history, name);
    if (!h) return '';
    return ' Cara a cara: ' + h.wins + 'V-' + h.draws + 'E-' + h.losses + 'D en ' +
      h.played + (h.played === 1 ? ' partido' : ' partidos') + '. ' + h.label + '.';
  }
  function renderHome() {
    var stats = JF.teamStats(state);
    var venue = JF.currentVenue(state);
    $('hero-venue').textContent = venue.name;
    $('record').textContent = fmtM(state.record);
    $('team-power').textContent = stats.total;
    var deck = JF.deckRating(state);
    if ($('deck-rating')) { $('deck-rating').textContent = deck.label; $('deck-rating').title = deck.advice; }
    $('wins').textContent = state.wins;
    $('rival-name').textContent = rival.name;
    $('rival-division').textContent = JF.DIVISIONS[state.division].name;
    $('rival-phrase').textContent = rival.phrase || '';
    var mode = JF.modeById(selectedMode);
    var reward = Math.round(JF.DIVISIONS[state.division].reward * mode.rewardMult * venue.rewardMult);
    $('rival-info').textContent = (rival.styleName ? rival.styleName + '. ' + rival.styleDesc + ' ' : '') +
      'En ' + venue.short + '. Suele lanzar entre ' + Math.round(rival.skill * 0.85) + ' y ' +
      Math.round(rival.skill * 1.05) + ' m. Premio: ' + reward + ' monedas y ' +
      JF.DIVISIONS[state.division].trophies + ' trofeos.' + h2hText(rival.name);
    var er = JF.RARITIES[rival.equipRarity || 0];
    $('rival-equip').innerHTML = 'Su jabalina: <b style="color:' + er.color + '">' + er.name +
      '</b> · Potencia de equipo ' + (rival.equipPower || '—') +
      ' · La tuya: <b>' + stats.total + '</b>';
    var plan = JF.matchPlan(state, rival, venue, selectedMode);
    $('match-plan').innerHTML = '<span class="plan-outlook plan-' + plan.outlook.toLowerCase() + '">' +
      esc(plan.outlook) + '</span><span>Objetivo orientativo: <b>' + fmtM(plan.target) +
      '</b></span><ul>' + plan.tips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
    /* Parte de competición + peligro del rival (v5.3): cielo, rango
       de viento, superficie y dónde puede hacerte daño, antes de jugar. */
    var brief = JF.competitionBrief(state, venue, selectedMode, JF.dayKey());
    var danger = JF.rivalDangerReport(state, rival);
    var briefBox = $('competition-brief');
    if (briefBox) {
      briefBox.innerHTML =
        '<div class="brief-head"><span>' + icon('viento', 'ic-sm') + '<b>Parte de competición</b></span>' +
        '<span class="danger-pill danger-' + (danger.score >= 78 ? 'max' : danger.score >= 62 ? 'high' : danger.score >= 45 ? 'mid' : 'low') +
        '" role="img" aria-label="Peligro del rival ' + danger.score + ' de 100: ' + esc(danger.label) + '">' +
        esc(danger.label) + ' · ' + danger.score + '/100</span></div>' +
        '<p><b>' + esc(brief.headline) + '.</b> ' + esc(brief.windLabel) + '. ' + esc(brief.surface) + '</p>' +
        '<p>' + esc(brief.cue) + '</p>' +
        '<div class="progress brief-danger" role="progressbar" aria-label="Peligro del rival" aria-valuenow="' +
        danger.score + '" aria-valuemin="0" aria-valuemax="100"><div style="width:' + danger.score + '%"></div></div>' +
        '<p class="muted small">' + esc(danger.detail) + ' ' + esc(danger.cue) + '</p>';
    }
    var ra = $('rival-avatar');
    ra.style.borderColor = er.color;
    ra.innerHTML = '<canvas width="200" height="230" aria-hidden="true"></canvas>';
    var raCtx = ra.querySelector('canvas').getContext('2d');
    drawBody360(raCtx, 100, 224, 216, -24, JF.rivalLook(rival),
      { number: '7', detail: 'low' });
    $('mode-chips').innerHTML = JF.MODES.map(function (m) {
      return '<button type="button" role="tab" aria-selected="' + (m.id === selectedMode) +
        '" class="mode-chip' +
        (m.id === selectedMode ? ' active' : '') + '" data-mode="' + m.id + '">' +
        icon(m.icon, 'ic-sm') + esc(m.name) + '</button>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('[data-mode]'), function (btn) {
      btn.addEventListener('click', function () {
        selectedMode = btn.dataset.mode; dailyMode = false; sfx.click(); renderHome();
      });
    });
    $('mode-desc').textContent = mode.desc +
      (mode.rewardMult > 1 ? ' Premio ×' + String(mode.rewardMult).replace('.', ',') + '.' : '');
    $('play-btn').innerHTML = (selectedMode === 'liga' ? '¡JUGAR!'
      : selectedMode === 'serie' ? '¡JUGAR LA SERIE!'
      : '¡JUGAR · ' + esc(mode.name.toUpperCase()) + '!') +
      '<small>' + esc(mode.name) + ' · premio ' + fmt(reward) + ' monedas · ' +
      JF.DIVISIONS[state.division].trophies + ' trofeos</small>';
    /* Barra de liga bajo el botón: cuánto falta para la siguiente, siempre
       a la vista como en los juegos de arenas. */
    var lp = JF.leagueProgress(state.trophies);
    var hl = $('home-league');
    if (hl) {
      hl.innerHTML = '<div class="home-league-head"><span>' + icon('trofeo', 'ic-sm') +
        esc(lp.divisionName) + ' · ' + fmt(state.trophies) + ' trofeos</span>' +
        '<span>Te faltan <b>' + fmt(lp.remaining) + '</b> para ' + esc(lp.nextName) + '</span></div>' +
        '<div class="progress home-league-bar" role="progressbar" aria-label="Progreso de liga" ' +
        'aria-valuenow="' + lp.pct + '" aria-valuemin="0" aria-valuemax="100">' +
        '<div style="width:' + lp.pct + '%"></div></div>';
    }
    /* Reto del día */
    var daily = JF.dailyChallenge(JF.dayKey(), state.division);
    var dailyModeObj = JF.modeById(daily.modeId);
    var dailyDone = state.dailyDoneDay === JF.dayKey();
    $('daily-title').textContent = dailyModeObj.name +
      (daily.target ? ' · Objetivo ' + String(daily.target).replace('.', ',') + ' m' : '');
    $('daily-info').textContent = dailyDone
      ? 'Reto de hoy completado. Mañana, otro.'
      : 'Gana este modo hoy y llévate +' + daily.bonus + ' monedas extra.';
    $('daily-btn').disabled = dailyDone;
    $('daily-btn').textContent = dailyDone ? '✔ Hecho hoy' : 'Aceptar reto';
    /* Evento semanal rotativo */
    var ev = JF.weeklyEvent(new Date(), state.division);
    var es = JF.ensureEventState(state);
    $('event-week').textContent = 'semana ' + ev.week.split('-W')[1];
    $('event-title').textContent = ev.name;
    $('event-info').textContent = ev.desc + ' Victorias esta semana: ' +
      Math.min(es.wins, ev.goalWins) + '/' + ev.goalWins + '. ' +
      (es.claimed ? 'Premio de esta semana ya cobrado ✔. El lunes, evento nuevo.'
        : 'Al llegar a ' + ev.goalWins + ': +' + fmt(ev.coinReward) + ' monedas y una Leyenda Dorada.');
    $('event-progress').style.width = Math.min(100, es.wins / ev.goalWins * 100) + '%';
    $('event-btn').textContent = es.claimed ? 'Seguir jugando el evento' : 'Jugar evento';
    var syn = stats.synergy;
    $('home-equipped').innerHTML =
      (syn && syn.pct ? '<div class="synergy-mini">Sinergia ' +
        esc(JF.SET_BY_ID[syn.setId].name) +
        ' ×' + syn.count + ' · +' + syn.pct + ' % a todo</div>' : '') +
      JF.SLOTS.map(function (slot) {
      var card = JF.CARD_BY_ID[state.equipped[slot.id]];
      return '<div><small class="muted">' + esc(slot.name) + '</small><b style="color:' +
        JF.RARITIES[card.rarity].color + '">' + esc(card.name) + '</b></div>';
    }).join('');
    renderTrainingDrills();
    renderVenues();
    renderGoals();
    renderMissions();
    var today = JF.dayKey();
    var freeReady = state.lastPackDay !== today;
    $('free-pack-btn').disabled = !freeReady;
    $('free-pack-text').textContent = freeReady
      ? 'Tu cofre Bronce gratis de hoy está listo.'
      : 'Ya abriste el de hoy. Mañana tienes otro.';
    var streak = state.dailyStreak || { count: 0 };
    $('streak-card').hidden = !streak.count;
    if (streak.count) {
      $('streak-title').textContent = 'Racha diaria: ' + streak.count +
        (streak.count === 1 ? ' día' : ' días') + ' ';
      $('streak-text').textContent = 'Vuelve mañana para seguirla: el premio de entrada sube ' +
        'hasta 100 monedas. Si fallas un día, la racha empieza de nuevo.';
    }
    drawHero();
  }

  /* Sesión del entrenador (v5.2): ejercicios jugables desde Inicio.
     No pagan extra ni acortan la curva: abren el modo que entrena
     cada objetivo y el resultado comprueba si se cumplió. */
  function renderTrainingDrills() {
    var box = $('training-drills');
    if (!box) return;
    var drills = JF.trainingDrills(state);
    box.innerHTML = drills.map(function (d, i) {
      var mode = JF.modeById(d.modeId);
      return '<article class="drill-card drill-' + esc(d.kind) + '">' +
        '<small>' + icon(mode.icon, 'ic-sm') + esc(mode.name) + '</small>' +
        '<h4>' + esc(d.title) + '</h4>' +
        '<p><b>Objetivo:</b> ' + esc(d.objective) + '</p>' +
        '<p class="muted small">' + esc(d.cue) + '</p>' +
        '<button type="button" class="btn btn-ghost small-btn" data-drill="' + i +
        '" aria-label="Entrenar: ' + esc(d.title) + '. ' + esc(d.objective) + '">Entrenar</button></article>';
    }).join('');
    Array.prototype.forEach.call(box.querySelectorAll('[data-drill]'), function (btn) {
      btn.addEventListener('click', function () {
        var drill = JF.trainingDrills(state)[Number(btn.dataset.drill)];
        if (!drill) return;
        pendingDrill = drill;
        selectedMode = drill.modeId;
        dailyMode = false; eventMode = false;
        sfx.click(); startMatch();
      });
    });
  }
  function renderVenues() {
    var current = JF.currentVenue(state);
    var recommended = JF.recommendedVenue(state);
    var unlocked = JF.unlockedVenues(state).length;
    $('venue-count').textContent = unlocked + ' de ' + JF.VENUES.length + ' desbloqueados';
    $('venue-list').innerHTML = JF.VENUES.map(function (v) {
      var open = JF.venueUnlocked(state, v);
      var sel = v.id === current.id;
      return '<button type="button" role="tab" aria-selected="' + sel +
        '" class="venue-chip venue-' + v.id +
        (sel ? ' active' : '') + (open ? '' : ' locked') + '" data-venue="' + v.id + '"' +
        (open ? '' : ' disabled') + ' aria-label="' + esc(v.name) +
        (open ? '' : ', bloqueado') + '">' +
        '<span class="venue-swatch" aria-hidden="true"></span>' +
        '<span class="venue-name">' + esc(v.short) + '</span>' +
        '<span class="venue-meta">' + (open
          ? (sel ? 'Jugando aquí' : v.id === recommended.id ? 'Recomendado' : 'Premio ×' +
              String(v.rewardMult).replace('.', ','))
          : icon('candado', 'ic-sm') + JF.DIVISIONS[v.unlockDivision].name.replace('Liga de ', '').replace('Liga del ', '') +
            ' o ' + v.unlockRecord + ' m') +
        '<br>' + JF.cardsUnlockedAt(JF.VENUES.indexOf(v)).length + ' cartas' +
        (open ? ' desbloqueadas' : ' por desbloquear') + '</span></button>';
    }).join('');
    $('venue-desc').textContent = current.desc +
      (state.venueWins && state.venueWins[current.id]
        ? ' Victorias aquí: ' + state.venueWins[current.id] + '.' : '');
    Array.prototype.forEach.call(document.querySelectorAll('[data-venue]'), function (btn) {
      btn.addEventListener('click', function () {
        var v = JF.venueById(btn.dataset.venue);
        if (!v || !JF.venueUnlocked(state, v)) return;
        state.venueId = v.id; sfx.click(); save(); renderAll();
        toast('Estadio: ' + v.name);
      });
    });
  }
  function renderGoals() {
    var goals = [];
    var ready = JF.readyToUpgrade(state);
    if (ready.length) {
      goals.push({ icon: 'cartas',
        text: ready.length + (ready.length > 1 ? ' cartas listas' : ' carta lista') + ' para mejorar',
        sub: ready.slice(0, 3).map(function (id) { return JF.CARD_BY_ID[id].name; }).join(' · ') +
          (ready.length > 3 ? '…' : '') + ' · entra en Cartas' });
    }
    if (state.division < JF.DIVISIONS.length - 1) {
      var nextDiv = JF.DIVISIONS[state.division + 1];
      goals.push({ icon: 'trofeo', text: 'Sube a ' + nextDiv.name,
        sub: 'Te faltan ' + Math.max(0, JF.trophiesForDivision(state.division + 1) - state.trophies) + ' trofeos' });
    } else {
      goals.push({ icon: 'corona', text: 'Prestigio ' + (JF.prestigeForTrophies(state.trophies) + 1),
        sub: 'Te faltan ' + Math.max(0, JF.nextPrestigeAt(state.trophies) - state.trophies) + ' trofeos' });
    }
    var nextVenue = JF.VENUES.filter(function (v) { return !JF.venueUnlocked(state, v); })[0];
    if (nextVenue) {
      var nvIndex = JF.VENUES.indexOf(nextVenue);
      goals.push({ icon: 'estadio', text: 'Desbloquea ' + nextVenue.name,
        sub: JF.DIVISIONS[nextVenue.unlockDivision].name + ' o récord de ' + nextVenue.unlockRecord +
          ' m · +' + JF.cardsUnlockedAt(nvIndex).length + ' cartas nuevas en los sobres' });
    }
    var album = JF.setAlbum(state).filter(function (r) { return !r.complete; })
      .sort(function (a, b) { return (b.owned / b.total) - (a.owned / a.total); })[0];
    if (album) {
      goals.push({ icon: 'conjunto', text: 'Completa el conjunto ' + album.set.name,
        sub: album.owned + '/' + album.total + ' cartas · premio ' + fmt(album.reward) + ' monedas y Leyenda Dorada' });
    }
    if (state.pass) {
      var pp = JF.passProgress(state.pass.xp);
      var claimable = JF.passClaimable(state);
      goals.push({ icon: 'pase',
        text: claimable ? 'Tienes ' + claimable + ' recompensa' + (claimable > 1 ? 's' : '') + ' del pase por cobrar'
          : pp.level >= JF.PASS_LEVELS ? 'Pase de temporada completado'
          : 'Pase: nivel ' + (pp.level + 1) + ' de ' + JF.PASS_LEVELS,
        sub: claimable ? 'Entra en Pase y cóbralas'
          : pp.level >= JF.PASS_LEVELS ? 'El mes que viene, temporada nueva'
          : 'Te faltan ' + (pp.need - pp.into) + ' XP · siguiente: ' +
            JF.passReward(pp.level + 1, 'free').label });
    }
    var focus = JF.trainingFocus(state.history);
    if (focus) {
      goals.unshift({ icon: 'diana', text: focus.label,
        sub: focus.weakest.drill + ' · tu fuerte: ' + focus.strongest.name +
          ' (' + focus.strongest.pct + ' %)' });
    }
    var chase = JF.milestoneChase(state.record);
    goals.unshift({ icon: 'diana', text: chase.label,
      sub: chase.detail + (chase.next ? ' · ' + chase.pct + ' % del tramo' : '') });
    var form = JF.formGuide(state.history);
    if (form) {
      goals.unshift({ icon: 'llama', text: 'Tu forma: ' + form.marks,
        sub: form.label + ' · mejor reciente ' + fmtM(form.best) });
    }
    $('goals').innerHTML = goals.map(function (g) {
      return '<div class="goal"><span class="goal-icon">' + icon(g.icon) + '</span>' +
        '<div><b>' + esc(g.text) + '</b><small class="muted">' + esc(g.sub) + '</small></div></div>';
    }).join('');
    var momentum = JF.momentumReport(state.history);
    var momentumHtml = momentum ? '<div class="momentum-card"><div><b>' + esc(momentum.label) +
      '</b><small class="muted">' + esc(momentum.marks) + ' · ' + momentum.points + '/' + momentum.maxPoints +
      ' puntos · ' + esc(momentum.advice) + '</small></div><span>' + momentum.pct + '%</span>' +
      '<div class="progress momentum-bar" role="progressbar" aria-label="Momento competitivo" aria-valuenow="' +
      momentum.pct + '" aria-valuemin="0" aria-valuemax="100"><div style="width:' + momentum.pct + '%"></div></div></div>' : '';
    $('roadmap').innerHTML = momentumHtml + '<div class="session-plan"><h4>Plan de hoy</h4>' +
      JF.sessionPlan(state).map(function (it, i) {
        return '<div class="session-row"><span class="session-num" aria-hidden="true">' + (i + 1) +
          '</span><div><b>' + esc(it.title) + '</b><small class="muted">' +
          esc(it.detail) + '</small></div></div>';
      }).join('') + '</div><h4>Hoja de ruta</h4>' + JF.progressRoadmap(state).map(function (r) {
      return '<div class="roadmap-row"><div><b>' + esc(r.name) + '</b><small class="muted">' +
        esc(r.detail) + '</small></div><span>' + r.pct + '%</span>' +
        '<div class="progress roadmap-bar" role="progressbar" aria-label="' + esc(r.name) +
        '" aria-valuenow="' + r.pct + '" aria-valuemin="0" aria-valuemax="100"><div style="width:' +
        r.pct + '%"></div></div></div>';
    }).join('');
  }
  function passRewardCell(level, track, lvl) {
    var r = JF.passReward(level, track);
    var claimed = track === 'premium' ? state.pass.claimedPremium[level] : state.pass.claimedFree[level];
    var lockedPremium = track === 'premium' && !state.pass.premium;
    var reached = lvl >= level;
    var iconName = r.type === 'coins' ? 'moneda' : r.type === 'fragments' ? 'fragmento'
      : r.type === 'pack' ? 'sobre' : r.type === 'legend' ? 'corona'
      : r.type === 'title' ? 'estrella' : r.type === 'cosmetic' ? 'estadio' : 'cartas';
    var stateHtml;
    if (claimed) stateHtml = '<span class="pass-done">Cobrado</span>';
    else if (reached && !lockedPremium) {
      stateHtml = '<button type="button" class="btn small-btn" data-pass-claim="' + level +
        '" data-pass-track="' + track + '">Cobrar</button>';
    } else if (lockedPremium) stateHtml = '<span class="muted small">Premium</span>';
    else stateHtml = '<span class="muted small">Nivel ' + level + '</span>';
    return '<div class="pass-cell' + (claimed ? ' claimed' : '') + (reached && !claimed && !lockedPremium ? ' ready' : '') + '">' +
      '<span class="pass-reward-icon">' + icon(iconName) + '</span>' +
      '<span class="pass-reward-label">' + esc(r.label) + '</span>' + stateHtml + '</div>';
  }
  function renderPass() {
    JF.ensurePass(state);
    var season = JF.seasonOf();
    var pp = JF.passProgress(state.pass.xp);
    var today = new Date();
    var daysLeft = season.daysInMonth - today.getDate() + 1;
    $('pass-name').textContent = season.name;
    $('pass-dates').textContent = 'Del ' + season.startDay.slice(8) + ' al ' +
      season.endDay.slice(8) + ' · quedan ' + daysLeft + (daysLeft === 1 ? ' día' : ' días') +
      (state.pass.premium ? ' · Premium activo' : '');
    $('pass-level-badge').textContent = 'Nivel ' + pp.level + ' / ' + JF.PASS_LEVELS;
    $('pass-progress-bar').style.width = (pp.need ? pp.into / pp.need * 100 : 100) + '%';
    $('pass-progress-text').textContent = pp.level >= JF.PASS_LEVELS
      ? 'Pase completado. Cobra lo que te quede y a por la temporada siguiente.'
      : pp.into + ' / ' + pp.need + ' XP para el nivel ' + (pp.level + 1) +
        ' · ' + fmt(pp.xp) + ' XP en total esta temporada';
    $('pass-xp-how').textContent = 'XP: partido +' + JF.PASS_XP.match + ', victoria +' +
      JF.PASS_XP.win + ', misión diaria +' + JF.PASS_XP.mission + ', victoria de evento +' +
      JF.PASS_XP.eventWin + ', sobre +' + JF.PASS_XP.pack + ', entrar cada día +' + JF.PASS_XP.daily + '.';
    var claimable = JF.passClaimable(state);
    $('pass-claim-all').disabled = !claimable;
    $('pass-claim-all').textContent = claimable ? 'Cobrar todo (' + claimable + ')' : 'Nada por cobrar';
    var premBtn = $('pass-premium-btn');
    if (state.pass.premium) { premBtn.disabled = true; premBtn.textContent = 'Premium activo'; }
    else {
      premBtn.disabled = state.coins < JF.PASS_PREMIUM_COST;
      premBtn.textContent = 'Activar premium · ' + fmt(JF.PASS_PREMIUM_COST) + ' monedas';
    }
    var wk = JF.weekKey();
    JF.settlePassWeek(state); if (!state.pass.week) state.pass.week = wk;
    $('pass-weekly').innerHTML = JF.passWeeklyMissions(wk).map(function (m) {
      var prog = Math.min(m.goal, state.pass.weekly[m.metric] || 0);
      var claimed = !!state.pass.weeklyClaimed[m.id];
      var done = prog >= m.goal;
      return '<div class="mission"><div>' + esc(m.text) +
        '<small>' + prog + ' / ' + m.goal + ' · +' + JF.PASS_XP.weeklyMission + ' XP del pase</small></div>' +
        (claimed ? '<span class="done">Cobrada</span>'
          : done ? '<button type="button" class="btn small-btn" data-pass-weekly="' + m.id + '">Cobrar XP</button>'
          : '<span class="muted">En curso</span>') + '</div>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('[data-pass-weekly]'), function (btn) {
      btn.addEventListener('click', function () {
        var r = JF.claimPassWeekly(state, btn.dataset.passWeekly);
        if (!r.ok) return;
        sfx.pack(); save(); renderAll();
        toast('+' + r.xp + ' XP del pase');
      });
    });
    var rows = '';
    for (var lvl = 1; lvl <= JF.PASS_LEVELS; lvl++) {
      rows += '<div class="pass-row' + (lvl === pp.level + 1 ? ' next' : '') + '">' +
        '<span class="pass-row-level">' + lvl + '</span>' +
        passRewardCell(lvl, 'free', pp.level) +
        passRewardCell(lvl, 'premium', pp.level) + '</div>';
    }
    $('pass-levels').innerHTML = rows;
    var nextRow = document.querySelector('#pass-levels .pass-row.next');
    if (nextRow && nextRow.scrollIntoView) {
      try { nextRow.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) { /* sin scroll */ }
    }
    Array.prototype.forEach.call(document.querySelectorAll('[data-pass-claim]'), function (btn) {
      btn.addEventListener('click', function () {
        var r = JF.claimPassReward(state, Number(btn.dataset.passClaim), btn.dataset.passTrack);
        if (!r.ok) return;
        sfx.pack(); buzz(25); save(); renderAll();
        toast(r.text);
      });
    });
    var badge = $('pass-badge');
    badge.textContent = claimable || '';
    badge.classList.toggle('hidden', !claimable);
  }
  function missionState() {
    var today = JF.dayKey();
    if (!state.missions[today]) state.missions[today] = { progress: {}, claimed: {} };
    return state.missions[today];
  }
  function renderMissions() {
    var ms = missionState();
    $('missions').innerHTML = JF.missionsForDay(JF.dayKey()).map(function (m) {
      var p = Math.min(m.goal, ms.progress[m.metric] || 0);
      var claimed = !!ms.claimed[m.id];
      var done = p >= m.goal;
      return '<div class="mission"><div>' + esc(m.text) +
        '<small>' + p + ' / ' + m.goal + ' · Premio ' + m.reward + ' monedas</small></div>' +
        (claimed ? '<span class="done">✔ Cobrada</span>'
          : done ? '<button type="button" class="btn small-btn" data-claim="' + m.id + '">Cobrar</button>'
          : '<span class="muted">En curso</span>') + '</div>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('[data-claim]'), function (btn) {
      btn.addEventListener('click', function () {
        var m = JF.MISSION_POOL.filter(function (x) { return x.id === btn.dataset.claim; })[0];
        var ms2 = missionState();
        if (!m || ms2.claimed[m.id] || (ms2.progress[m.metric] || 0) < m.goal) return;
        ms2.claimed[m.id] = true; state.coins += m.reward;
        JF.recordPassActivity(state, 'missions', 1);
        sfx.pack(); save(); renderAll();
        toast('+' + m.reward + ' monedas de misión · +' + JF.PASS_XP.mission + ' XP del pase');
      });
    });
  }
  function bumpMission(metric, amount) {
    var ms = missionState();
    ms.progress[metric] = (ms.progress[metric] || 0) + (amount || 1);
  }

  /* Vestuario (v5.7): la persona grande con todo lo equipado
     (camiseta, faja, codera, guante, botas, zapatillas y jabalina)
     y controles de físico, piel, pelo y color de equipación. El
     cambio se ve al momento y se guarda en el perfil. */
  function renderWardrobe() {
    var c = $('wardrobe-canvas');
    if (!c) return;
    var ctx = c.getContext('2d');
    var look = JF.athleteLook(state);
    var ap = look.appearance;
    /* Escenario de presentación (v7.2): estudio oscuro con foco,
       pedestal y personaje GRANDE, como la carta de un FIFA. */
    var sky = ctx.createLinearGradient(0, 0, 0, c.height);
    sky.addColorStop(0, '#0a1440'); sky.addColorStop(0.55, '#16307a');
    sky.addColorStop(0.82, '#1d4a3a'); sky.addColorStop(1, '#123524');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, c.width, c.height);
    var glow = ctx.createRadialGradient(c.width / 2, c.height * 0.42, 40,
      c.width / 2, c.height * 0.42, c.width * 0.62);
    glow.addColorStop(0, 'rgba(140,200,255,.42)');
    glow.addColorStop(0.55, 'rgba(90,140,255,.16)');
    glow.addColorStop(1, 'rgba(90,140,255,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = 'rgba(255,244,200,.10)';
    ctx.beginPath();
    ctx.moveTo(c.width * 0.38, 0); ctx.lineTo(c.width * 0.62, 0);
    ctx.lineTo(c.width * 0.86, c.height); ctx.lineTo(c.width * 0.14, c.height);
    ctx.closePath(); ctx.fill();
    var spinA = JF.spinPose(athleteAngle);
    ctx.strokeStyle = 'rgba(255,210,74,.75)'; ctx.lineWidth = 4;
    [0.42, 0.62, 0.82].forEach(function (k) {
      ctx.beginPath();
      ctx.ellipse(c.width / 2, c.height - 34, c.width * 0.40 * k, 34 * k, 0, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.fillStyle = '#ffd24a';
    for (var ti2 = 0; ti2 < 12; ti2++) {
      var ta2 = (ti2 / 12) * Math.PI * 2 + athleteAngle * Math.PI / 180;
      ctx.beginPath();
      ctx.arc(c.width / 2 + Math.cos(ta2) * c.width * 0.33,
        c.height - 34 + Math.sin(ta2) * 28, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,255,255,.92)';
    ctx.font = '900 27px system-ui'; ctx.textAlign = 'left';
    ctx.fillText('360° · ' + spinA.facing, 28, 44);
    drawBody360(ctx, c.width / 2, c.height - 26, c.height - 64, athleteAngle, look, { number: '1' });
    var degA = spinA.deg;
    if ($('athlete-spin-deg')) $('athlete-spin-deg').textContent = degA + '°';
    var rangeA = $('athlete-spin');
    if (rangeA && document.activeElement !== rangeA) rangeA.value = degA;
    $('wardrobe-equipped').innerHTML = ATHLETE_SLOTS.map(equippedChip).join('');
    bindEquippedChips($('wardrobe-equipped'));
    function group(label, key, options, current) {
      return '<div class="wardrobe-group"><span>' + label + '</span><div class="wardrobe-options">' +
        options.map(function (o) {
          return '<button type="button" class="filter-btn' + (o.id === current ? ' active' : '') +
            '" data-appearance="' + key + '" data-value="' + o.id +
            '" aria-pressed="' + (o.id === current) + '">' + esc(o.name) + '</button>';
        }).join('') + '</div></div>';
    }
    function swatches(label, key, colors, current, autoLabel) {
      return '<div class="wardrobe-group"><span>' + label + '</span><div class="wardrobe-options">' +
        colors.map(function (col) {
          var name = col === '' ? (autoLabel || 'Auto') : col;
          return '<button type="button" class="swatch' + (col === current ? ' active' : '') +
            '" data-appearance="' + key + '" data-value="' + col + '"' +
            (col ? ' style="background:' + col + '"' : '') +
            ' aria-label="' + label + ' ' + name + '" aria-pressed="' + (col === current) + '">' +
            (col === '' ? 'Auto' : '') + '</button>';
        }).join('') + '</div></div>';
    }
    var cur = JF.cleanAppearance(state.appearance);
    $('wardrobe-controls').innerHTML =
      group('Físico', 'build', JF.APPEARANCE.builds, cur.build) +
      group('Tono de piel', 'skin', JF.APPEARANCE.skins, cur.skin) +
      group('Pelo', 'hairStyle', JF.APPEARANCE.hairStyles, cur.hairStyle) +
      swatches('Color de pelo', 'hairColor', JF.APPEARANCE.hairColors, cur.hairColor) +
      swatches('Color de equipación', 'kitColor', JF.APPEARANCE.kitColors, cur.kitColor, 'Auto (camiseta)');
    Array.prototype.forEach.call(
      document.querySelectorAll('#wardrobe-controls [data-appearance]'),
      function (btn) {
        btn.addEventListener('click', function () {
          var patch = {};
          patch[btn.dataset.appearance] = btn.dataset.value;
          JF.setAppearance(state, patch);
          save(); sfx.click(); buzz(18);
          renderWardrobe(); drawHero();
          toast('Aspecto guardado: se ve en Inicio, en el VS y en el partido.');
        });
      });
  }
  function renderCards() {
    var stats = JF.teamStats(state);
    $('team-stats').innerHTML = JF.STATS.map(function (k) {
      var pct = Math.min(100, stats[k] / 2.4);
      return '<div class="stat-bar"><label>' + JF.STAT_NAMES[k] + '<b>' + stats[k] + '</b></label>' +
        '<div class="progress"><div style="width:' + pct + '%"></div></div></div>';
    }).join('');
    var syn = stats.synergy;
    $('synergy-line').innerHTML = syn && syn.pct
      ? '<b>Sinergia activa:</b> ' +
        esc(JF.SET_BY_ID[syn.setId].name) + ' ×' + syn.count + ' piezas · <b>+' + syn.pct +
        ' %</b> a todas las estadísticas.' +
        (syn.pct < 10 ? ' Con ' + (syn.count + 1) + ' piezas del conjunto, más sinergia (máx. +10 %).'
          : ' Sinergia máxima.')
      : 'Sin sinergia: equipa 2 o más piezas del mismo conjunto para ganar hasta +10 % a todo.';
    var planEl = $('upgrade-plan');
    if (planEl) {
      var upPlan = JF.upgradePlan(state, 3);
      planEl.innerHTML = '<div class="card-head"><h3>Plan de mejoras</h3><span class="muted small">Prioridad del entrenador</span></div>' +
        (upPlan.length ? upPlan.map(function (r, i) {
          return '<button type="button" class="upgrade-plan-row" data-upgrade-card="' + r.id + '">' +
            '<span class="session-num" aria-hidden="true">' + (i + 1) + '</span><span class="upgrade-plan-main"><b>' +
            esc(r.name) + '</b><small class="muted">Nivel ' + r.level + ' · ' + r.copies + '/' + r.need +
            ' copias · +' + r.gain + ' potencia · ' + fmt(r.cost) + ' monedas' + (r.equipped ? ' · equipada' : '') +
            '</small><span class="progress upgrade-plan-bar" role="progressbar" aria-label="Copias para mejorar ' +
            esc(r.name) + '" aria-valuenow="' + r.pct + '" aria-valuemin="0" aria-valuemax="100"><span style="width:' +
            r.pct + '%"></span></span></span><b class="upgrade-plan-action' + (r.ready ? ' ready' : '') + '">' +
            esc(r.action) + '</b></button>';
        }).join('') : '<p class="muted">Equipo al máximo: a por el Olimpo.</p>');
      Array.prototype.forEach.call(planEl.querySelectorAll('[data-upgrade-card]'), function (btn) {
        btn.addEventListener('click', function () { sfx.click(); openCardDetail(btn.dataset.upgradeCard); });
      });
    }
    var collectionEl = $('collection-plan');
    if (collectionEl) {
      var cPlan = JF.collectionPlan(state);
      var target = cPlan.target;
      collectionEl.innerHTML = '<div class="card-head"><h3>Plan de colección</h3>' +
        '<span class="muted small">' + cPlan.completeSets + '/' + cPlan.totalSets + ' conjuntos</span></div>' +
        '<p class="collection-plan-head"><b>' + esc(cPlan.headline) + '</b></p>' +
        (target ? '<div class="roadmap-row"><div><b>Conjunto ' + esc(target.setName) + '</b>' +
          '<small class="muted">' + target.owned + '/' + target.total + ' cartas · faltan ' + target.missing +
          ' · ' + target.available + ' ya desbloqueadas' +
          (target.locked ? ' · ' + target.locked + ' en estadios futuros' : '') + '</small></div>' +
          '<span>' + target.pct + '%</span>' +
          '<div class="progress roadmap-bar" role="progressbar" aria-label="Conjunto ' + esc(target.setName) +
          '" aria-valuenow="' + target.pct + '" aria-valuemin="0" aria-valuemax="100">' +
          '<div style="width:' + target.pct + '%"></div></div></div>' +
          '<p class="muted small">Tienes ' + fmt(cPlan.fragments) + ' fragmentos. Fabricar todo lo desbloqueado que falta de este conjunto costaría ' +
          fmt(target.craftTotal) + ' fragmentos' +
          (target.missingFragmentsTotal ? ' (te faltan ' + fmt(target.missingFragmentsTotal) + ')' : '') + '.</p>' +
          (cPlan.nextLocked ? '<p class="muted small">Siguiente carta bloqueada: <b>' + esc(cPlan.nextLocked.name) +
            '</b>, se desbloquea en ' + esc(cPlan.nextLocked.venueName) + '.</p>' : '')
        : '<p class="muted">Todos los conjuntos están completos: a por niveles y prestigio.</p>');
    }
    var loadEl = $('loadouts');
    if (loadEl) {
      loadEl.innerHTML = '<div class="card-head"><h3>Equipaciones guardadas</h3>' +
        '<span class="muted small">Cambia de equipo de un toque</span></div>' +
        '<p class="muted small">Guarda tres equipos: competición, control y viento. Solo guardan cartas que ya tienes; no dan potencia extra.</p>' +
        '<div class="loadout-grid">' + JF.loadoutSummary(state).map(function(l){
          return '<div class="loadout-card' + (l.active ? ' active' : '') + '">' +
            '<b>' + esc(l.name) + '</b>' +
            '<small class="muted">' + (l.saved ? l.pieces + '/10 piezas · potencia ' + l.power +
              (l.synergyPct ? ' · sinergia +' + l.synergyPct + ' %' : '') : 'Hueco libre') + '</small>' +
            '<small class="loadout-headline">' + esc(l.headline) + '</small>' +
            '<div class="btn-row loadout-actions">' +
            '<button type="button" class="btn btn-ghost small-btn" data-save-loadout="' + l.index + '">Guardar actual</button>' +
            '<button type="button" class="btn small-btn" data-apply-loadout="' + l.index + '"' +
              (!l.saved || l.active ? ' disabled' : '') + '>' + (l.active ? 'Puesta ✔' : 'Aplicar') + '</button>' +
            '</div></div>';
        }).join('') + '</div>';
      Array.prototype.forEach.call(loadEl.querySelectorAll('[data-save-loadout]'), function(btn){
        btn.addEventListener('click', function(){
          var res = JF.saveLoadout(state, Number(btn.dataset.saveLoadout));
          if (!res.ok) return;
          save(); sfx.click(); buzz(20); renderCards();
          toast('Equipación «' + res.name + '» guardada.');
        });
      });
      Array.prototype.forEach.call(loadEl.querySelectorAll('[data-apply-loadout]'), function(btn){
        btn.addEventListener('click', function(){
          var res = JF.applyLoadout(state, Number(btn.dataset.applyLoadout));
          if (!res.ok) return;
          save(); sfx.win(); buzz([25,40,25]); renderAll();
          toast(res.changed ? 'Equipación «' + res.name + '» aplicada (' + res.changed + ' cambios).'
            : 'Esa equipación ya estaba puesta.');
        });
      });
    }
    /* Subpestañas (v6.4): cada vista con sus partes y sus cartas. */
    Array.prototype.forEach.call(document.querySelectorAll('[data-cards-tab]'), function (btn) {
      var active = btn.dataset.cardsTab === cardsTab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active);
    });
    $('panel-jabalina').classList.toggle('hidden', cardsTab !== 'jabalina');
    $('panel-personaje').classList.toggle('hidden', cardsTab !== 'personaje');
    var tabSlots = cardsTab === 'jabalina' ? JAVELIN_SLOTS : ATHLETE_SLOTS;
    if (slotFilter !== 'todas' && tabSlots.indexOf(slotFilter) < 0) slotFilter = 'todas';
    var filters = [{ id: 'todas', name: 'Todas' }].concat(
      JF.SLOTS.filter(function (x) { return tabSlots.indexOf(x.id) >= 0; }));
    $('slot-filters').innerHTML = filters.map(function (f) {
      return '<button type="button" role="tab" aria-selected="' + (slotFilter === f.id) +
        '" class="filter-btn' + (slotFilter === f.id ? ' active' : '') +
        '" data-slot="' + f.id + '">' + esc(f.name) + '</button>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('#slot-filters .filter-btn'), function (btn) {
      btn.addEventListener('click', function () { slotFilter = btn.dataset.slot; sfx.click(); renderCards(); });
    });
    var cards = JF.filterCards(state, {
      search: cardSearch, slot: slotFilter, rarity: rarityFilter, set: setFilter,
      onlyNew: onlyNew, onlyFavorites: onlyFav
    }).filter(function (c) { return tabSlots.indexOf(c.slot) >= 0; });
    $('card-count').textContent = cards.length + ' carta' + (cards.length === 1 ? '' : 's');
    $('card-grid').innerHTML = cards.length
      ? cards.map(function (c) { return cardHTML(c); }).join('')
      : '<p class="muted empty-grid">Ninguna carta con esos filtros. Prueba a quitar alguno.</p>';
    bindCardClicks($('card-grid'));
    renderWardrobe();
    renderCollection();
    drawEquippedJavelin();
  }
  function renderCollection() {
    var cp = JF.collectionProgress(state);
    $('collection-title').textContent = 'Tu colección · ' + cp.owned + '/' + cp.total + ' cartas · álbum de conjuntos';
    var slotBars = JF.SLOTS.map(function (slot) {
      var b = cp.bySlot[slot.id];
      return '<div class="collection-row"><span>' + esc(slot.name) + '</span>' +
        '<div class="progress"><div style="width:' + (b.total ? b.owned / b.total * 100 : 0) + '%"></div></div>' +
        '<b>' + b.owned + '/' + b.total + '</b></div>';
    }).join('');
    var rarityChips = JF.RARITIES.map(function (r, i) {
      var b = cp.byRarity[i];
      return '<span class="rarity-chip" style="--rc:' + r.color + '">' + r.name +
        ' <b>' + b.owned + '/' + b.total + '</b></span>';
    }).join('');
    $('collection-progress').innerHTML =
      '<p class="collection-total"><b>' + cp.owned + ' / ' + cp.total + ' cartas</b> · ' + cp.pct + '% de la colección' +
      (cp.owned >= cp.total ? ' · ¡Completa!' : ' · Te faltan ' + (cp.total - cp.owned)) + '</p>' +
      '<div class="progress collection-main"><div style="width:' + cp.pct + '%"></div></div>' +
      slotBars + '<div class="rarity-chips">' + rarityChips + '</div>' +
      '<p class="muted small">Estadio alcanzado: <b>' + esc(JF.VENUES[JF.currentArena(state)].name) +
      '</b>. Los sobres solo dan cartas de tu estadio o anteriores; al subir de estadio se ' +
      'desbloquean cartas nuevas. Las bloqueadas salen con candado y su estadio.</p>' +
      '<p class="muted small">Toca una carta para ver su ficha y compararla con la equipada. ' +
      'Tienes <b>' + fmt(state.fragments || 0) + ' fragmentos</b>: vender copias repetidas da fragmentos ' +
      'para fabricar la carta concreta que te falta.</p>';
    $('set-album').innerHTML = JF.setAlbum(state).map(function (row) {
      var x = row.set;
      var pct = row.total ? row.owned / row.total * 100 : 0;
      return '<div class="set-row' + (row.complete ? ' complete' : '') + '" style="--sc:' + x.color + '">' +
        '<span class="set-icon" style="color:' + x.color + '" aria-hidden="true">' + icon(x.icon) + '</span>' +
        '<div class="set-main"><b>' + esc(x.name) + '</b> <span class="muted small">' +
        row.owned + '/' + row.total + '</span>' +
        '<div class="progress"><div style="width:' + pct + '%"></div></div>' +
        '<small class="muted">' + esc(x.desc) + '</small></div>' +
        (row.claimed ? '<span class="done">✔ Premio cobrado</span>'
          : row.complete
            ? '<button type="button" class="btn small-btn" data-claim-set="' + x.id + '">Cobrar +' +
              fmt(row.reward) + ' monedas</button>'
            : '<span class="muted small">Premio: ' + fmt(row.reward) + ' monedas +</span>') +
        '</div>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('[data-claim-set]'), function (btn) {
      btn.addEventListener('click', function () {
        var res = JF.claimSetReward(state, btn.dataset.claimSet);
        if (!res.ok) return;
        var freshAch = JF.checkAchievements(state);
        save(); sfx.win(); buzz([30, 50, 30, 50, 90]); confetti(180);
        renderAll();
        toast('Conjunto completo: +' + fmt(res.coins) + ' monedas' +
          (res.legendId ? ' y ' + JF.CARD_BY_ID[res.legendId].name + '' : ''));
        announceAchievements(freshAch);
      });
    });
  }
  function bindCardClicks(root) {
    Array.prototype.forEach.call(root.querySelectorAll('[data-card]'), function (el) {
      el.addEventListener('click', function () { openCardDetail(el.dataset.card); });
    });
  }
  function openCardDetail(id) {
    var card = JF.CARD_BY_ID[id];
    if (state.newCards && state.newCards[id]) { delete state.newCards[id]; save(); }
    var owned = state.owned[id];
    var slot = JF.SLOTS.filter(function (s) { return s.id === card.slot; })[0];
    var rarity = JF.RARITIES[card.rarity];
    var level = owned ? owned.level : 1;
    var stats = JF.cardStatsAt(card, level);
    var nextStats = owned && level < JF.MAX_LEVEL ? JF.cardStatsAt(card, level + 1) : null;
    var up = owned ? JF.canUpgrade(state, id) : null;
    var equipped = state.equipped[card.slot] === id;
    var cmp = JF.compareCard(state, id);
    var html = '<div class="detail-hero" style="--rc:'+(card.edition==='dorada'?'#ffd24a':rarity.color)+'">' + cardArt(card) + '</div>' +
      '<h2>' + esc(card.name) + '</h2>' +
      '<p><b style="color:' + (card.edition === 'dorada' ? '#ffd24a' : rarity.color) + '">' +
      (card.edition === 'dorada' ? 'Leyenda Dorada (edición especial)' : rarity.name) + '</b> · ' + esc(slot.name) +
      (card.kind ? ' · ' + esc(card.kind) : '') +
      ' · Conjunto ' + esc(JF.SET_BY_ID[card.set].name) +
      (owned ? ' · Nivel ' + level + ' · Potencia ' + JF.cardPowerAt(card, level) : ' · Sin desbloquear') + '</p>' +
      '<p class="muted">' + esc(slot.desc) + '</p>' +
      '<div class="detail-stats">' + JF.STATS.map(function (k) {
        var d = cmp.isEquipped ? 0 : cmp.delta[k];
        var dHtml = cmp.isEquipped ? '' :
          ' <span class="delta ' + (d > 0 ? 'up' : d < 0 ? 'down' : 'same') + '">' +
          (d > 0 ? '+' : '') + String(d).replace('.', ',') + '</span>';
        return '<div>' + JF.STAT_NAMES[k] + ': <b>' + String(stats[k]).replace('.', ',') + '</b>' + dHtml +
          (nextStats && nextStats[k] > stats[k] ? ' <span style="color:var(--accent)">→ ' + String(nextStats[k]).replace('.', ',') + '</span>' : '') + '</div>';
      }).join('') + '</div>' +
      (cmp.isEquipped
        ? '<p class="muted small">Esta es la carta equipada en ' + esc(slot.name) + '.</p>'
        : '<p class="compare-line">Contra la equipada (<b>' + esc(JF.CARD_BY_ID[cmp.equippedId].name) +
          '</b>, potencia ' + cmp.equippedPower + '): <b class="delta ' +
          (cmp.powerDelta > 0 ? 'up' : cmp.powerDelta < 0 ? 'down' : 'same') + '">' +
          (cmp.powerDelta > 0 ? '+' : '') + cmp.powerDelta + ' de potencia</b></p>');
    if (!owned) {
      var craft = JF.canCraft(state, id);
      var lockedHere = !JF.cardUnlocked(state, card);
      html += '<p class="muted">' + (card.edition === 'dorada'
        ? 'No sale en sobres: se gana completando un conjunto del álbum o ganando 3 partidos del evento semanal.'
        : lockedHere
          ? 'Esta carta se desbloquea en <b>' + esc(JF.VENUES[card.unlockVenue || 0].name) +
            '</b>. Hasta entonces no sale en los sobres ni se puede fabricar.'
          : 'Sale en los sobres de tu estadio, o fabrícala con fragmentos: tienes ' +
            fmt(state.fragments || 0) + ' y cuesta ' + JF.craftCost(card) + '.') + '</p>';
      if (card.edition !== 'dorada') {
        html += '<div class="btn-row" style="justify-content:center">' +
          '<button class="btn" type="button" id="craft-btn"' + (craft.ok ? '' : ' disabled') +
          '>Fabricar · ' + JF.craftCost(card) + ' fragmentos</button></div>';
      }
    } else {
      var progD = JF.upgradeProgress(state, id);
      html += '<div class="upgrade-detail' + (progD.ready ? ' ready' : '') + '">' +
        '<div class="upgrade-detail-head"><b>' +
        (progD.maxed ? 'Nivel máximo alcanzado'
          : progD.ready ? '¡Lista para mejorar al nivel ' + (level + 1) + '!'
          : 'Mejora al nivel ' + (level + 1)) + '</b><span>' +
        (progD.maxed ? 'Nv. ' + level + '/' + JF.MAX_LEVEL
          : progD.copies + '/' + progD.need + ' copias · ' + fmt(progD.cost) + ' monedas') +
        '</span></div>' +
        '<div class="upgrade-bar big' + (progD.ready ? ' ready' : '') + '" role="progressbar" ' +
        'aria-label="Progreso de mejora" aria-valuenow="' + progD.pct +
        '" aria-valuemin="0" aria-valuemax="100"><div style="width:' + progD.pct + '%"></div>' +
        '<span>' + progD.pct + '%</span></div>' +
        (progD.maxed ? ''
          : '<p class="muted small">Potencia ' + progD.powerNow + ' → <b>' + progD.powerNext + '</b>' +
            (progD.missingCopies ? ' · te faltan ' + progD.missingCopies + ' copias (salen en sobres)'
              : progD.ready ? ' · pulsa Mejorar y a volar'
              : ' · copias listas, te faltan monedas') + '</p>') +
        '</div>';
      html += '<div class="btn-row" style="justify-content:center">' +
        (equipped ? '<button class="btn" type="button" disabled>Equipada ✔</button>'
                  : '<button class="btn" type="button" id="equip-btn">Equipar</button>') +
        (level >= JF.MAX_LEVEL
          ? '<button class="btn btn-ghost" type="button" disabled>Nivel máximo</button>'
          : '<button class="btn btn-ghost" type="button" id="upgrade-btn"' + (up.ok ? '' : ' disabled') +
            '>Mejorar (' + up.need + ' copia' + (up.need > 1 ? 's' : '') + ' + ' + up.cost + ' monedas)</button>') +
        (owned.copies > 0
          ? '<button class="btn btn-ghost" type="button" id="sell-btn">Vender copias (' +
            owned.copies + ' × ' + JF.sellValue(card) + ' monedas y ' +
            JF.FRAGMENTS_PER_COPY[card.rarity] + ' fragmentos)</button>' : '') +
        '<button class="btn btn-ghost" type="button" id="fav-btn" aria-pressed="' +
        (!!(state.favorites && state.favorites[id])) + '">' +
        (state.favorites && state.favorites[id] ? 'Favorita' : 'Marcar favorita') + '</button>' +
        '</div>' +
        (up && !up.ok && up.reason === 'copies'
          ? '<p class="muted small">Te faltan copias: salen en los sobres al repetir carta.</p>' : '') +
        (up && !up.ok && up.reason === 'coins'
          ? '<p class="muted small">Te faltan monedas: gana partidos y misiones.</p>' : '');
    }
    html += '<div class="btn-row" style="justify-content:center;margin-top:14px">' +
      '<button class="btn btn-ghost" type="button" id="modal-close">Cerrar</button></div>';
    showModal(html);
    $('modal-close').addEventListener('click', closeModal);
    var eq = $('equip-btn');
    if (eq) eq.addEventListener('click', function () {
      state.equipped[card.slot] = id; sfx.click(); buzz(15); save(); renderAll(); openCardDetail(id);
      toast(card.name + ' equipada');
    });
    var upBtn = $('upgrade-btn');
    if (upBtn) upBtn.addEventListener('click', function () {
      var beforePower = JF.cardPowerAt(card, level);
      var res = JF.upgradeCard(state, id);
      if (res.ok) {
        sfx.rare(); buzz([20, 40, 60]); confetti(90); save(); renderAll(); openCardDetail(id);
        var box = $('modal-box'); if (box) box.classList.add('upgrade-pop');
        toast('¡' + card.name + ' nivel ' + res.level + '! Potencia ' + beforePower +
          ' → ' + JF.cardPowerAt(card, res.level));
      }
    });
    var fav = $('fav-btn');
    if (fav) fav.addEventListener('click', function () {
      JF.toggleFavorite(state, id); sfx.click(); save(); renderAll(); openCardDetail(id);
    });
    var sell = $('sell-btn');
    if (sell) sell.addEventListener('click', function () {
      var res = JF.sellCopies(state, id);
      if (!res.ok) return;
      sfx.pack(); save(); renderAll(); openCardDetail(id);
      toast('+' + res.coins + ' monedas y +' + res.fragments + ' fragmentos');
    });
    var craftBtn = $('craft-btn');
    if (craftBtn) craftBtn.addEventListener('click', function () {
      var res = JF.craftCard(state, id);
      if (!res.ok) return;
      var freshAch = JF.checkAchievements(state);
      sfx.rare(); buzz([25, 40, 60]); save(); renderAll(); openCardDetail(id);
      toast(card.name + ' fabricada');
      announceAchievements(freshAch);
    });
  }

  function renderPacks() {
    var arena = JF.currentArena(state);
    var nextV = JF.VENUES[arena + 1];
    var note = $('pack-arena-note');
    if (note) {
      note.innerHTML = 'Cartas de tu estadio: <b>' + esc(JF.VENUES[arena].short) + '</b> y anteriores.' +
        (nextV ? ' Al llegar a <b>' + esc(nextV.short) + '</b> se desbloquean <b>' +
          JF.cardsUnlockedAt(arena + 1).length + ' cartas nuevas</b> en los sobres.'
          : ' Ya tienes todas las cartas desbloqueadas.');
    }
    /* Piedad a la vista: cuánto falta para cada rareza garantizada. */
    var pityCard = $('pity-card');
    if (pityCard) {
      pityCard.innerHTML = '<h3>Cartas garantizadas</h3>' +
        '<p class="muted small">Sin sequías eternas: si un sobre no trae la rareza, el contador sube ' +
        'y al llegar al tope viene garantizada (cuando tu estadio ya la desbloquea).</p>' +
        JF.pityProgress(state).map(function (p) {
          var venue = JF.VENUES[p.unlockVenue];
          var label = !p.unlocked
            ? 'Se desbloquea en ' + esc(venue.short)
            : p.guaranteedNext ? '¡Garantizada en tu próximo sobre!'
            : 'Garantizada en ' + p.remaining + (p.remaining === 1 ? ' sobre' : ' sobres') + ' como máximo';
          return '<div class="pity-row' + (p.guaranteedNext ? ' ready' : '') + '">' +
            '<span class="pity-name" style="color:' + JF.RARITIES[p.rarity].color + '">' + esc(p.name) + '</span>' +
            '<div class="upgrade-bar pity-bar" role="progressbar" aria-label="Piedad ' + esc(p.name) +
            '" aria-valuenow="' + p.pct + '" aria-valuemin="0" aria-valuemax="100">' +
            '<div style="width:' + p.pct + '%"></div><span>' + p.count + '/' + p.goal + ' sobres</span></div>' +
            '<span class="pity-label">' + label + '</span></div>';
        }).join('');
    }
    $('pack-list').innerHTML = JF.PACKS.map(function (pack) {
      var vouchers = (state.packVouchers && state.packVouchers[pack.id]) || 0;
      var rarityVenue = [0, 1, 3, 5, 6];
      var odds = pack.odds.map(function (o, i) {
        if (!(o > 0)) return '';
        return '<span style="color:' + JF.RARITIES[i].color + '">' + JF.RARITIES[i].name + ' ' +
          (arena >= rarityVenue[i]
            ? (o * 100).toFixed(o < 0.01 ? 1 : 0) + '%'
            : 'desde ' + esc(JF.VENUES[rarityVenue[i]].short)) + '</span>';
      }).filter(Boolean).join('<br>');
      return '<div class="pack" style="--pc:' + pack.color + '">' +
        '<span class="pack-icon" aria-hidden="true">' + icon('sobre') + '</span><h3>' + esc(pack.name) + '</h3>' +
        '<div class="muted">' + pack.cards + ' cartas</div>' +
        '<div class="odds">' + odds + '</div>' +
        (vouchers
          ? '<button type="button" class="btn btn-gold" data-voucher="' + pack.id + '">Usar vale (' + vouchers + ')</button>'
          : '') +
        '<button type="button" class="btn" data-pack="' + pack.id + '"' +
        (state.coins < pack.cost ? ' disabled' : '') + '>Abrir · ' + fmt(pack.cost) + ' monedas</button></div>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('[data-voucher]'), function (btn) {
      btn.addEventListener('click', function () {
        var pack = JF.PACKS.filter(function (p) { return p.id === btn.dataset.voucher; })[0];
        if (!state.packVouchers[pack.id]) return;
        state.packVouchers[pack.id] -= 1;
        revealPack(pack);
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-pack]'), function (btn) {
      btn.addEventListener('click', function () {
        var pack = JF.PACKS.filter(function (p) { return p.id === btn.dataset.pack; })[0];
        if (state.coins < pack.cost) return;
        state.coins -= pack.cost;
        revealPack(pack);
      });
    });
  }
  /* Apertura de sobres carta a carta (v5.6), espíritu Clash Royale sin
     copiar sus assets: cofre que se abre, cartas saliendo de una en una
     de menor a mayor rareza (la mejor, la última, para el clímax) y
     animación, sonido y vibración crecientes según rareza. Las cartas
     ya están aplicadas y guardadas antes de animar: saltar o cerrar
     nunca pierde nada. Economía y probabilidades intactas. */
  function revealPack(pack) {
    var ids = JF.openPackWithPity(state, pack);
    var results = JF.applyCards(state, ids);
    state.packsOpened += 1;
    bumpMission('packs', 1);
    JF.recordPassActivity(state, 'packs', 1);
    var freshAch = JF.checkAchievements(state);
    save();
    renderWallet();
    function tierOf(card) { return card.edition === 'dorada' ? 5 : card.rarity; }
    var order = results.map(function (r, i) { return i; }).sort(function (a, b) {
      var ca = JF.CARD_BY_ID[results[a].id], cb = JF.CARD_BY_ID[results[b].id];
      return tierOf(ca) - tierOf(cb) || (results[a].isNew ? 1 : 0) - (results[b].isNew ? 1 : 0) || a - b;
    });
    var calm = calmVisuals();
    var ANTICIPATION = calm ? [40, 40, 40, 40, 40, 40] : [200, 450, 800, 1200, 1550, 1750];
    var PARTICLES = calm ? [0, 0, 0, 0, 0, 0] : [8, 18, 32, 54, 84, 100];
    var BUZZ = [12, 25, [25, 40, 60], [35, 50, 35, 50, 110], [45, 60, 45, 60, 160], [55, 70, 55, 70, 200]];
    var TEASE = ['Sale una carta…', 'Brilla un poco más…', '¡Luz morada! Algo grande viene…',
      '¡La luz es dorada! ¡Esto es serio!', '¡EL COFRE ARDE! ¡MÍTICA!', '¡LUZ DORADA DE LEYENDA!'];
    var stageState = 'chest'; /* chest -> anticipation -> shown -> summary */
    var idx = -1, timer = null, dead = false;
    var html = '<div class="pack-opening' + (calm ? ' calm' : '') + '" style="--pc:' + pack.color + '">' +
      '<h2>' + esc(pack.name) + '</h2>' +
      '<p class="reveal-counter" id="reveal-counter" aria-live="polite">' +
        results.length + (results.length === 1 ? ' carta dentro' : ' cartas dentro') + '</p>' +
      '<div class="pack-pips" id="pack-pips" aria-hidden="true">' +
        results.map(function () { return '<span></span>'; }).join('') + '</div>' +
      '<div class="pack-stage-btn" id="pack-stage" role="button" tabindex="0" ' +
        'aria-label="Abrir el cofre y revelar cartas">' +
        '<span class="chest" id="pack-chest" aria-hidden="true">' +
          '<span class="chest-glow"></span><span class="chest-lid"></span>' +
          '<span class="chest-body">' + icon('sobre') + '</span>' +
          '<span class="chest-lock"></span></span>' +
        '<span class="pack-card-slot" id="pack-card-slot"></span>' +
        '<span class="pack-burst" id="pack-burst" aria-hidden="true"></span>' +
        '<span class="pack-banner hidden" id="pack-banner" aria-hidden="true"></span>' +
      '</div>' +
      '<p class="muted reveal-hint" id="reveal-hint" aria-live="polite">Toca el cofre para abrirlo…</p>' +
      '<div class="btn-row" style="justify-content:center">' +
      '<button class="btn btn-ghost" type="button" id="reveal-skip">Saltar al resumen</button>' +
      '<button class="btn btn-big" type="button" id="reveal-next">¡Abrir el cofre!</button></div>' +
      '<div id="reveal-summary" class="hidden"></div></div>';
    showModal(html, { onClose: function () { dead = true; renderAll(); } });
    var stage = $('pack-stage'), slot = $('pack-card-slot'), burst = $('pack-burst');
    var hint = $('reveal-hint'), counter = $('reveal-counter'), nextBtn = $('reveal-next');
    var skipBtn = $('reveal-skip'), banner = $('pack-banner'), chest = $('pack-chest');
    if (nextBtn) nextBtn.focus();
    function alive() { return !dead && stage && document.body.contains(stage) && !$('modal').classList.contains('hidden'); }
    function burstParticles(tier, big) {
      if (!burst || calm) return;
      var card = JF.CARD_BY_ID[results[order[idx]].id];
      var color = card.edition === 'dorada' ? '#ffd24a' : JF.RARITIES[card.rarity].color;
      var n = Math.round(PARTICLES[tier] * (big ? 1 : 0.45));
      var parts = '';
      for (var k = 0; k < n; k++) {
        var ang = Math.random() * Math.PI * 2;
        var dist = 70 + Math.random() * (big ? 190 : 110);
        parts += '<span style="--tx:' + Math.round(Math.cos(ang) * dist) + 'px;--ty:' +
          Math.round(Math.sin(ang) * dist - 40) + 'px;--rot:' + Math.round(Math.random() * 540 - 270) +
          'deg;--delay:' + (Math.random() * 0.18).toFixed(2) + 's;background:' +
          (k % 4 === 0 ? '#ffffff' : color) + '"></span>';
      }
      burst.innerHTML = parts;
      burst.classList.remove('go'); void burst.offsetWidth; burst.classList.add('go');
    }
    function updateCounter() {
      var pips = $('pack-pips');
      if (pips) Array.prototype.forEach.call(pips.children, function (pip, k) {
        pip.className = k < idx ? 'done' : k === idx ? 'current' : '';
      });
      if (idx < 0) {
        counter.textContent = results.length + (results.length === 1 ? ' carta dentro' : ' cartas dentro');
        return;
      }
      var left = results.length - idx - 1;
      counter.textContent = 'Carta ' + (idx + 1) + ' de ' + results.length +
        (left > 0 ? ' · quedan ' + left + ' por salir' : ' · ¡la última!');
    }
    function nextCard() {
      if (!alive()) return;
      idx += 1;
      var r = results[order[idx]];
      var card = JF.CARD_BY_ID[r.id];
      var tier = tierOf(card);
      stageState = 'anticipation';
      banner.classList.add('hidden');
      slot.innerHTML = '<span class="pack-card-wrap tier-' + tier + ' anticipation' +
        (card.edition === 'dorada' ? ' edition-dorada' : '') + '" style="--rc:' +
        (card.edition === 'dorada' ? '#ffd24a' : JF.RARITIES[card.rarity].color) + ';--glow:' +
        (card.edition === 'dorada' ? 'rgba(255,210,74,.85)' : JF.RARITIES[card.rarity].glow) + '">' +
        '<span class="pack-rays" aria-hidden="true"></span>' +
        '<span class="pack-card-inner">' +
        '<span class="reveal-face reveal-back">' + icon('marca') + '<small>JAVELIN<br>FORGE</small></span>' +
        '<span class="reveal-face reveal-front">' + cardHTML(card, { isNew: r.isNew, static: true }) + '</span>' +
        '</span></span>';
      hint.textContent = TEASE[tier];
      nextBtn.textContent = '¡Revelar ya!';
      updateCounter();
      burstParticles(tier, false);
      if (tier >= 2) buzz(tier >= 3 ? [30, 60, 30, 60, 30] : 30);
      clearTimeout(timer);
      timer = setTimeout(revealNow, ANTICIPATION[tier]);
    }
    function revealNow() {
      if (!alive() || stageState !== 'anticipation') return;
      clearTimeout(timer);
      var r = results[order[idx]];
      var card = JF.CARD_BY_ID[r.id];
      var tier = tierOf(card);
      stageState = 'shown';
      var wrap = slot.querySelector('.pack-card-wrap');
      if (wrap) {
        wrap.classList.remove('anticipation');
        wrap.classList.add('shown');
        var innerCard = wrap.querySelector('.game-card');
        if (innerCard && tier >= 2) innerCard.classList.add('foil');
      }
      if (tier >= 2) {
        banner.textContent = card.edition === 'dorada' ? '¡LEYENDA DORADA!'
          : '¡' + JF.RARITIES[card.rarity].name.toUpperCase() + '!';
        banner.className = 'pack-banner tier-' + tier;
      } else banner.classList.add('hidden');
      sfx.cardReveal(tier);
      buzz(BUZZ[tier]);
      burstParticles(tier, true);
      if (tier >= 3 && !calm) confetti(tier >= 5 ? 260 : tier >= 4 ? 220 : 150);
      hint.textContent = card.name + ' · ' +
        (card.edition === 'dorada' ? 'Leyenda Dorada' : JF.RARITIES[card.rarity].name) +
        (r.isNew ? ' · ¡NUEVA en tu colección!' : ' · copia para mejorar');
      nextBtn.textContent = idx >= results.length - 1 ? 'Ver resumen' : 'Siguiente carta';
      updateCounter();
    }
    function showSummary() {
      if (!alive() || stageState === 'summary') return;
      clearTimeout(timer);
      stageState = 'summary';
      stage.classList.add('hidden');
      skipBtn.classList.add('hidden');
      nextBtn.classList.add('hidden');
      counter.textContent = '¡Sobre abierto! ' + results.length +
        (results.length === 1 ? ' carta' : ' cartas');
      var pips = $('pack-pips');
      if (pips) Array.prototype.forEach.call(pips.children, function (pip) { pip.className = 'done'; });
      var bestFirst = order.slice().reverse();
      var summary = $('reveal-summary');
      summary.classList.remove('hidden');
      summary.innerHTML =
        '<div class="reveal-grid">' + bestFirst.map(function (oi) {
          var r = results[oi], card = JF.CARD_BY_ID[r.id];
          return '<button type="button" class="reveal-card flipped" data-summary-card="' + r.id +
            '" aria-label="Ver ficha de ' + esc(card.name) + '">' +
            '<span class="reveal-inner"><span class="reveal-face reveal-front">' +
            cardHTML(card, { isNew: r.isNew, static: true }) + '</span></span></button>';
        }).join('') + '</div>' +
        (freshAch.length
          ? '<p class="ach-unlocked">Logro: ' +
            freshAch.map(function (a) { return esc(a.name) + ' (+' + a.reward + ' monedas)'; }).join(' · ') + '</p>'
          : '') +
        '<p class="muted">Las repetidas se convierten en copias para mejorar o vender por fragmentos. Las Leyendas Doradas no salen en sobres: álbum de conjuntos y evento semanal.' +
        (state.pityEpic > 0 && JF.currentArena(state) >= 3
          ? ' Épica garantizada en ' + (JF.PITY_EPIC - state.pityEpic) + ' sobres como máximo.'
          : '') + '</p>' +
        '<div class="btn-row" style="justify-content:center">' +
        '<button class="btn btn-big" type="button" id="modal-close">¡A equipar!</button></div>';
      hint.textContent = 'Toca una carta para ver su ficha.';
      Array.prototype.forEach.call(summary.querySelectorAll('[data-summary-card]'), function (el) {
        el.addEventListener('click', function () { dead = true; openCardDetail(el.dataset.summaryCard); });
      });
      var closeBtn = $('modal-close');
      closeBtn.addEventListener('click', function () { dead = true; closeModal(); renderAll(); });
      /* Resumen desde arriba: enfocar sin desplazar el modal a las
         cartas peores del final de la parrilla. */
      try { closeBtn.focus({ preventScroll: true }); } catch (e) { closeBtn.focus(); }
      var box = $('modal-box'); if (box) box.scrollTop = 0;
    }
    function advance() {
      if (!alive()) return;
      if (stageState === 'chest') {
        chest.classList.add('open');
        stage.classList.add('opened');
        sfx.chest(); buzz([25, 40, 70]);
        hint.textContent = '¡Se abre! Sale la primera carta…';
        nextBtn.textContent = '¡Revelar ya!';
        setTimeout(function () { if (alive() && stageState === 'opening') nextCard(); }, calm ? 60 : 520);
        stageState = 'opening';
      } else if (stageState === 'opening') {
        /* Tocar durante la apertura acelera: primera carta ya. */
        nextCard();
      } else if (stageState === 'anticipation') {
        revealNow();
      } else if (stageState === 'shown') {
        if (idx >= results.length - 1) showSummary();
        else nextCard();
      }
    }
    stage.addEventListener('click', advance);
    stage.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); advance(); }
    });
    nextBtn.addEventListener('click', advance);
    skipBtn.addEventListener('click', showSummary);
  }

  function renderLeague() {
    var div = JF.DIVISIONS[state.division];
    $('league-icon').innerHTML = icon(div.icon);
    $('league-icon').style.color = div.color;
    $('league-name').textContent = div.name;
    var nextAt = state.division < JF.DIVISIONS.length - 1
      ? JF.trophiesForDivision(state.division + 1) : null;
    var base = JF.trophiesForDivision(state.division);
    if (nextAt) {
      var pct = Math.min(100, (state.trophies - base) / (nextAt - base) * 100);
      $('league-progress').style.width = pct + '%';
      $('league-progress-text').textContent = state.trophies + ' trofeos · Te faltan ' +
        (nextAt - state.trophies) + ' para ' + JF.DIVISIONS[state.division + 1].name + '.';
    } else {
      var prestige = JF.prestigeForTrophies(state.trophies);
      var pBase = JF.trophiesForDivision(JF.DIVISIONS.length - 1) + prestige * JF.PRESTIGE_STEP;
      $('league-progress').style.width =
        Math.min(100, (state.trophies - pBase) / JF.PRESTIGE_STEP * 100) + '%';
      $('league-progress-text').textContent = state.trophies + ' trofeos · Prestigio ' + prestige +
        ' · Te faltan ' + (JF.nextPrestigeAt(state.trophies) - state.trophies) +
        ' para el Prestigio ' + (prestige + 1) + ' (premio en monedas).';
    }
    var journey = JF.leagueJourney(state);
    var journeyEl = $('league-journey');
    if (journeyEl) {
      journeyEl.innerHTML = '<div class="journey-head"><b>Camino al Olimpo</b><span>' + esc(journey.label) + '</span></div>' +
        '<div class="journey-track">' + journey.stops.map(function (st) {
          return '<div class="journey-stop ' + st.status + '" title="' + esc(st.name) + ' · ' + st.at + ' trofeos">' +
            '<span class="journey-dot" style="--stop:' + st.color + '">' + icon(st.icon, 'ic-sm') + '</span>' +
            '<small>' + esc(st.name.replace('Liga de ', '').replace('Liga del ', '').replace('Liga ', '')) + '</small>' +
            '<em>' + (st.status === 'done' ? '✔' : st.status === 'current' ? 'Tú' : st.missing) + '</em></div>';
        }).join('<span class="journey-line" aria-hidden="true"></span>') + '</div>';
    }
    $('division-list').innerHTML = JF.DIVISIONS.map(function (d, i) {
      var cls = i === state.division ? ' current' : (i > state.division ? ' locked' : '');
      return '<div class="division-row' + cls + '"><div><b><span style="color:' + d.color + '">' + icon(d.icon, 'ic-sm') + '</span>' + esc(d.name) + '</b>' +
        '<div class="muted small">Rivales de ' + d.aiMin + '–' + d.aiMax + ' m · Premio ' +
        d.reward + ' monedas · ' + d.trophies + ' trofeos</div></div>' +
        '<b>' + (i === state.division ? 'Estás aquí' : i < state.division ? '✔ Superada' :
          JF.trophiesForDivision(i) + ' trofeos') + '</b></div>';
    }).join('');
  }

  /* Laboratorio de viento (v4.7): misma física del partido, sin premios.
     La curva dorada es tu ángulo; la verde discontinua, el ideal para
     ese viento. En contra se ve bajar la ventana; a favor, subirla. */
  function renderWindLab() {
    var windEl = $('wind-lab-wind'), angleEl = $('wind-lab-angle');
    if (!windEl || !angleEl) return;
    var lab = JF.windLab(state, Number(windEl.value), Number(angleEl.value));
    $('wind-lab-wind-value').textContent = lab.label;
    $('wind-lab-angle-value').textContent = String(lab.angle).replace('.', ',') + '°';
    var delta = lab.deltaToIdeal;
    $('wind-lab-output').innerHTML =
      '<div class="wind-lab-metrics">' +
      '<div><small>Previsión</small><b>' + fmtM(lab.distance) + '</b></div>' +
      '<div><small>Ideal ' + String(lab.ideal).replace('.', ',') + '°</small><b>' + fmtM(lab.idealDistance) + '</b></div>' +
      '<div><small>Ventana</small><b>' + String(lab.windowLow).replace('.', ',') + '–' + String(lab.windowHigh).replace('.', ',') + '°</b></div>' +
      '<div><small>Ápice · vuelo</small><b>' + String(lab.apex).replace('.', ',') + ' m · ' + String(lab.flightTime).replace('.', ',') + ' s</b></div></div>' +
      '<p><b class="' + (lab.inWindow ? 'wind-lab-good' : 'wind-lab-warn') + '">' + esc(lab.verdict) + '</b> ' +
      esc(lab.advice) + (Math.abs(delta) >= 0.05
        ? ' Frente al ideal: ' + (delta > 0 ? '+' : '') + String(delta).replace('.', ',') + ' m.' : '') +
      ' El viento ' + (lab.windDelta >= 0 ? 'suma ' : 'resta ') +
      String(Math.abs(lab.windDelta)).replace('.', ',') + ' m frente a calma.</p>' +
      '<div class="wind-lab-angles" aria-label="Previsión por ángulo">' + lab.rows.map(function (r) {
        var pct = lab.bestDistance ? Math.round(r.distance / lab.bestDistance * 100) : 0;
        return '<span class="' + (r.angle === lab.bestAngle ? 'best' : '') + '"><i style="height:' + pct + '%"></i><small>' + r.angle + '°</small></span>';
      }).join('') + '</div>';
    var c = $('wind-lab-canvas'); if (!c) return;
    var ctx = c.getContext('2d'), W = c.width, H = c.height;
    var ground = H - 42, left = 54, right = W - 34;
    var maxX = Math.max(55, Math.ceil((Math.max(lab.distance, lab.idealDistance) + 8) / 10) * 10);
    var maxY = Math.max(18, lab.apex + 5);
    function X(x) { return left + x / maxX * (right - left); }
    function Y(y) { return ground - y / maxY * (ground - 34); }
    var sky = ctx.createLinearGradient(0, 0, 0, ground);
    sky.addColorStop(0, '#173d8f'); sky.addColorStop(.62, '#3d8fd1'); sky.addColorStop(1, '#b9e7ff');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, ground);
    ctx.fillStyle = 'rgba(255,255,255,.72)';
    [[150,54,54],[650,42,70],[790,82,44]].forEach(function (cl) {
      ctx.beginPath(); ctx.ellipse(cl[0], cl[1], cl[2], 15, 0, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = 'rgba(10,24,74,.38)'; ctx.fillRect(0, ground - 54, W, 54);
    ctx.fillStyle = 'rgba(255,255,255,.55)';
    for (var seat = 0; seat < 90; seat++) ctx.fillRect(12 + seat * 10, ground - 44 + (seat % 3) * 12, 4, 4);
    for (var stripe = 0; stripe < 12; stripe++) {
      ctx.fillStyle = stripe % 2 ? '#2f9e44' : '#37b24d';
      ctx.fillRect(stripe * W / 12, ground, W / 12 + 1, H - ground);
    }
    ctx.strokeStyle = 'rgba(255,255,255,.72)'; ctx.lineWidth = 2;
    ctx.font = '700 17px system-ui'; ctx.textAlign = 'center';
    for (var d = 0; d <= maxX; d += 10) {
      ctx.beginPath(); ctx.moveTo(X(d), ground); ctx.lineTo(X(d) - 10, H - 8); ctx.stroke();
      ctx.fillStyle = d === 80 ? '#ffd24a' : '#fff'; ctx.fillText(d + '', X(d), H - 10);
    }
    /* Estelas: rosas hacia ti en contra, verdes empujando a favor. */
    if (lab.kind !== 'calma') {
      ctx.strokeStyle = lab.kind === 'contra' ? 'rgba(244,114,182,.82)' : 'rgba(74,222,128,.85)';
      ctx.lineWidth = 4; ctx.lineCap = 'round';
      for (var wi = 0; wi < 7; wi++) {
        var wy = 58 + wi * 25, wx = 120 + (wi % 3) * 230, len = 54 + Math.abs(lab.wind) * 9;
        var dir = lab.kind === 'contra' ? -1 : 1;
        ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + dir * len, wy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(wx + dir * len, wy);
        ctx.lineTo(wx + dir * (len - 13), wy - 7); ctx.lineTo(wx + dir * (len - 13), wy + 7); ctx.closePath();
        ctx.fillStyle = ctx.strokeStyle; ctx.fill();
      }
    }
    function trajectory(points, color, width, dash) {
      ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash || []);
      ctx.shadowColor = color; ctx.shadowBlur = width > 4 ? 12 : 0;
      ctx.beginPath();
      points.forEach(function (pt, i) { if (i === 0) ctx.moveTo(X(pt.x), Y(pt.y)); else ctx.lineTo(X(pt.x), Y(pt.y)); });
      ctx.stroke(); ctx.restore();
    }
    trajectory(lab.idealPoints, 'rgba(74,222,128,.92)', 4, [10, 9]);
    trajectory(lab.points, '#ffd24a', 7, []);
    var landX = X(lab.distance);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(landX, ground + 3); ctx.lineTo(landX, ground - 58); ctx.stroke();
    ctx.fillStyle = lab.inWindow ? '#3ddc97' : '#ff5d73';
    ctx.beginPath(); ctx.moveTo(landX, ground - 58); ctx.lineTo(landX + 42, ground - 46);
    ctx.lineTo(landX, ground - 34); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = '1000 25px system-ui'; ctx.textAlign = 'left';
    ctx.fillText(fmtM(lab.distance), Math.min(W - 150, landX + 12), ground - 68);
    ctx.font = '800 18px system-ui'; ctx.fillStyle = 'rgba(255,255,255,.92)';
    ctx.fillText(lab.label + ' · ' + String(lab.angle).replace('.', ',') + '°', 18, 30);
    c.setAttribute('aria-label', 'Laboratorio de viento: ' + lab.label + ', ángulo ' +
      lab.angle + ' grados, previsión ' + fmtM(lab.distance) + '. ' + lab.verdict);
  }
  /* Gráficos de tele (v4.8): trayectorias del partido y tendencia de
     forma. Se dibujan una vez al enseñar el resultado/Perfil, sin
     coste durante el partido. */
  function trajectoryColor(row) {
    var palSafe = safePalette();
    var youColors = state.colorSafe ? ['#ffd24a', palSafe.you, '#7fd4ff'] : ['#ffd24a', '#3ddc97', '#4aa8ff'];
    var rivalColors = state.colorSafe ? [palSafe.rival, '#ffb02e', '#b06bff'] : ['#ff5d73', '#ff8a3d', '#b06bff'];
    var list = row.side === 'rival' ? rivalColors : youColors;
    return list[(row.round - 1) % list.length];
  }
  function drawTrajectoryChart(canvas, data, rivalName) {
    if (!canvas || !data) return;
    var ctx = canvas.getContext('2d'), W = canvas.width, H = canvas.height;
    var left = 78, right = W - 34, ground = H - 44, top = 48;
    function X(x) { return left + x / data.maxX * (right - left); }
    function Y(y) { return ground - y / data.maxY * (ground - top); }
    var sky = ctx.createLinearGradient(0, 0, 0, ground);
    sky.addColorStop(0, '#13265f'); sky.addColorStop(.58, '#2f6fb8'); sky.addColorStop(1, '#9ed8f2');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, ground);
    ctx.fillStyle = 'rgba(255,255,255,.68)';
    [[150,48,58],[650,38,76],[800,76,46]].forEach(function (cl) {
      ctx.beginPath(); ctx.ellipse(cl[0], cl[1], cl[2], 14, 0, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = 'rgba(8,18,58,.42)'; ctx.fillRect(0, ground - 48, W, 48);
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    for (var seat = 0; seat < 88; seat++) ctx.fillRect(14 + seat * 10, ground - 39 + (seat % 3) * 11, 4, 4);
    if (data.maxX > 80) {
      ctx.fillStyle = 'rgba(255,210,74,.24)';
      ctx.fillRect(X(80), top, X(data.maxX) - X(80), ground - top);
    }
    for (var stripe = 0; stripe < 12; stripe++) {
      ctx.fillStyle = stripe % 2 ? '#2f9e44' : '#37b24d';
      ctx.fillRect(stripe * W / 12, ground, W / 12 + 1, H - ground);
    }
    ctx.font = '800 24px system-ui'; ctx.textAlign = 'center';
    for (var d = 0; d <= data.maxX; d += 10) {
      ctx.strokeStyle = d === 80 ? 'rgba(255,210,74,.9)' : 'rgba(255,255,255,.42)';
      ctx.lineWidth = d === 80 ? 3 : 1.5;
      ctx.beginPath(); ctx.moveTo(X(d), top); ctx.lineTo(X(d) - 8, ground); ctx.stroke();
      ctx.fillStyle = d === 80 ? '#ffd24a' : '#fff';
      ctx.fillText(d + '', X(d), H - 10);
    }
    ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = 1;
    [10, 20].forEach(function (h) {
      if (h >= data.maxY) return;
      ctx.beginPath(); ctx.moveTo(left, Y(h)); ctx.lineTo(right, Y(h)); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.86)'; ctx.textAlign = 'right';
      ctx.fillText(h + ' m', left - 7, Y(h) + 5); ctx.textAlign = 'center';
    });
    data.series.forEach(function (row) {
      var color = trajectoryColor(row);
      ctx.save();
      ctx.strokeStyle = color; ctx.lineWidth = row.best ? 7 : 4;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.setLineDash(row.foul ? [9, 8] : []);
      ctx.shadowColor = color; ctx.shadowBlur = row.best ? 14 : 5;
      ctx.beginPath();
      row.points.forEach(function (pt, i) {
        if (i === 0) ctx.moveTo(X(pt.x), Y(pt.y)); else ctx.lineTo(X(pt.x), Y(pt.y));
      });
      ctx.stroke(); ctx.restore();
      var end = row.points[row.points.length - 1];
      var ex = X(end.x), ey = Y(end.y);
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(ex, ground + 2); ctx.lineTo(ex, ground - 42); ctx.stroke();
      ctx.fillStyle = row.foul ? '#e63950' : color;
      ctx.beginPath(); ctx.moveTo(ex, ground - 42); ctx.lineTo(ex + 34, ground - 32);
      ctx.lineTo(ex, ground - 22); ctx.closePath(); ctx.fill();
      if (row.foul) {
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(ex - 9, ground - 58); ctx.lineTo(ex + 9, ground - 40);
        ctx.moveTo(ex + 9, ground - 58); ctx.lineTo(ex - 9, ground - 40);
        ctx.stroke();
      }
      if (row.best) {
        var bestText = (row.side === 'rival' ? (rivalName || 'Rival') : 'Tú') + ' ' +
          fmtM(row.distance);
        ctx.font = '1000 29px system-ui';
        var bestW = ctx.measureText(bestText).width + 24;
        var bestX = Math.max(8, Math.min(W - bestW - 8, ex - bestW / 2));
        var bestY = row.side === 'rival' ? ground - 154 : ground - 86;
        ctx.fillStyle = 'rgba(8,14,48,.86)';
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(bestX, bestY, bestW, 40, 14);
        else ctx.rect(bestX, bestY, bestW, 40);
        ctx.fill();
        ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
        ctx.fillText(bestText, bestX + bestW / 2, bestY + 30);
      }
    });
    ctx.fillStyle = 'rgba(255,255,255,.94)'; ctx.font = '1000 29px system-ui';
    ctx.textAlign = 'left'; ctx.fillText('Trayectorias del partido', 18, 36);
    canvas.setAttribute('aria-label', 'Gráfico de trayectorias. ' +
      data.series.map(function (r) {
        return r.label + (r.foul ? ' falta' : ' ' + fmtM(r.distance));
      }).join('. ') + '.');
  }
  function drawFormTrend(canvas, trend) {
    if (!canvas || !trend || !trend.points.length) return;
    var ctx = canvas.getContext('2d'), W = canvas.width, H = canvas.height;
    var left = 72, right = W - 96, top = 54, ground = H - 48;
    var values = trend.points.map(function (p) { return p.you; });
    var min = Math.max(0, Math.floor((Math.min.apply(null, values) - 4) / 5) * 5);
    var max = Math.ceil((Math.max.apply(null, values) + 4) / 5) * 5;
    if (max - min < 15) max = min + 15;
    function X(i) {
      return trend.points.length === 1 ? (left + right) / 2
        : left + i / (trend.points.length - 1) * (right - left);
    }
    function Y(v) { return ground - (v - min) / (max - min) * (ground - top); }
    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#172b68'); bg.addColorStop(.62, '#1d4f86'); bg.addColorStop(1, '#123d35');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    ctx.font = '800 23px system-ui';
    for (var g = min; g <= max; g += 5) {
      ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(left, Y(g)); ctx.lineTo(right, Y(g)); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.82)'; ctx.textAlign = 'right';
      ctx.fillText(g + '', left - 8, Y(g) + 5);
    }
    if (trend.average != null) {
      ctx.save(); ctx.strokeStyle = 'rgba(255,210,74,.9)'; ctx.lineWidth = 3;
      ctx.setLineDash([10, 8]); ctx.beginPath();
      ctx.moveTo(left, Y(trend.average)); ctx.lineTo(right, Y(trend.average));
      ctx.stroke(); ctx.restore();
      ctx.fillStyle = '#ffd24a'; ctx.textAlign = 'left'; ctx.font = '900 24px system-ui';
      ctx.fillText('media ' + fmtM(trend.average), left + 8, Y(trend.average) - 10);
    }
    if (trend.points.length > 1) {
      var area = ctx.createLinearGradient(0, top, 0, ground);
      area.addColorStop(0, 'rgba(61,220,151,.42)'); area.addColorStop(1, 'rgba(61,220,151,.02)');
      ctx.fillStyle = area; ctx.beginPath();
      trend.points.forEach(function (p, i) {
        if (i === 0) ctx.moveTo(X(i), Y(p.you)); else ctx.lineTo(X(i), Y(p.you));
      });
      ctx.lineTo(X(trend.points.length - 1), ground); ctx.lineTo(X(0), ground);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#3ddc97'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.lineJoin = 'round'; ctx.shadowColor = '#3ddc97'; ctx.shadowBlur = 12;
      ctx.beginPath();
      trend.points.forEach(function (p, i) {
        if (i === 0) ctx.moveTo(X(i), Y(p.you)); else ctx.lineTo(X(i), Y(p.you));
      });
      ctx.stroke(); ctx.shadowBlur = 0;
    }
    trend.points.forEach(function (p, i) {
      ctx.fillStyle = p.result === 'win' ? '#ffd24a' : p.result === 'draw' ? '#d7e3ff' : '#ff5d73';
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(X(i), Y(p.you), 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (p.you === trend.best || i === trend.points.length - 1) {
        ctx.fillStyle = '#fff'; ctx.font = '1000 27px system-ui'; ctx.textAlign = 'center';
        ctx.fillText(fmtM(p.you), Math.min(W - 76, X(i)), Math.max(32, Y(p.you) - 18));
      }
      ctx.fillStyle = 'rgba(255,255,255,.82)'; ctx.font = '800 20px system-ui';
      ctx.fillText(String(i + 1), X(i), H - 18);
    });
    ctx.fillStyle = '#fff'; ctx.font = '1000 30px system-ui'; ctx.textAlign = 'left';
    ctx.fillText(trend.label, 28, 40);
    canvas.setAttribute('aria-label', 'Tendencia de forma: ' + trend.label +
      '. Media ' + fmtM(trend.average) + ', mejor ' + fmtM(trend.best) +
      ', en ' + trend.matches + ' partidos.');
  }
  function renderProfile() {
    /* Tarjeta de jugador (v6.1): identidad primero, datos después. */
    var deck = JF.deckRating(state);
    if ($('player-rating')) $('player-rating').textContent = deck.label;
    if ($('player-title')) $('player-title').textContent =
      (state.equippedTitle && JF.TITLE_BY_ID[state.equippedTitle] ? JF.TITLE_BY_ID[state.equippedTitle].name + ' · ' : '') +
      JF.DIVISIONS[state.division].name;
    if ($('player-lines')) $('player-lines').innerHTML =
      '<span>Récord <b>' + fmtM(state.record) + '</b></span>' +
      '<span>Equipo <b>' + deck.total + '</b></span>' +
      '<span>Sinergia <b>+' + deck.synergyPct + '%</b></span>' +
      '<small>' + esc(deck.advice) + '</small>';
    var pc = $('player-canvas');
    if (pc) {
      var pctx = pc.getContext('2d');
      var pgrad = pctx.createLinearGradient(0, 0, 0, pc.height);
      pgrad.addColorStop(0, '#16307a'); pgrad.addColorStop(0.75, '#1d4a3a');
      pgrad.addColorStop(1, '#123524');
      pctx.fillStyle = pgrad; pctx.fillRect(0, 0, pc.width, pc.height);
      var pglow = pctx.createRadialGradient(190, 170, 20, 190, 170, 230);
      pglow.addColorStop(0, 'rgba(255,240,180,.40)');
      pglow.addColorStop(1, 'rgba(255,240,180,0)');
      pctx.fillStyle = pglow; pctx.fillRect(0, 0, pc.width, pc.height);
      drawBody360(pctx, 190, pc.height - 12, pc.height - 28, 26, null,
        { number: '1' });
    }
    var ownedCount = Object.keys(state.owned).length;
    var ps = JF.personalStats(state);
    var items = [
      ['Récord', fmtM(state.record)], ['Partidos', state.matches],
      ['Victorias', state.wins + (state.matches ? ' (' + ps.winPct + '%)' : '')],
      ['Lanzamientos', state.throws],
      ['Faltas', state.fouls + (state.throws ? ' (' + ps.foulPct + '%)' : '')],
      ['Cartas', ownedCount + ' / ' + JF.CARDS.length],
      ['Fragmentos', fmt(state.fragments || 0)],
      ['Estadios', JF.unlockedVenues(state).length + ' / ' + JF.VENUES.length],
      ['Sobres abiertos', state.packsOpened], ['Mejor racha', state.bestStreak],
      ['Racha diaria', (function (n) { return n + (n === 1 ? ' día' : ' días'); })(state.dailyStreak ? state.dailyStreak.count : 0)],
      ['Técnica media', ps.techAverage == null ? '—' : ps.techAverage + '/100'],
      ['Mejor técnica', ps.techBest == null ? '—' : ps.techBest + '/100']
    ];
    $('profile-stats').innerHTML = '<div class="profile-grid">' + items.map(function (it) {
      return '<div><small>' + it[0] + '</small><b>' + it[1] + '</b></div>';
    }).join('') + '</div>';
    renderAchievements();
    renderHistory(ps);
    renderTitles();
    var hb = $('haptics-btn');
    hb.textContent = state.haptics === false ? 'Vibración: no' : 'Vibración: sí';
    hb.setAttribute('aria-pressed', state.haptics === false ? 'false' : 'true');
    var cb = $('calm-btn');
    cb.textContent = state.calmMode ? 'Modo tranquilo: sí' : 'Modo tranquilo: no';
    cb.setAttribute('aria-pressed', state.calmMode ? 'true' : 'false');
    var lb = $('large-text-btn');
    if (lb) {
      lb.textContent = state.largeText ? 'Texto grande: sí' : 'Texto grande: no';
      lb.setAttribute('aria-pressed', state.largeText ? 'true' : 'false');
    }
    var csb = $('color-safe-btn');
    if (csb) {
      csb.textContent = state.colorSafe ? 'Colores seguros: sí' : 'Colores seguros: no';
      csb.setAttribute('aria-pressed', state.colorSafe ? 'true' : 'false');
    }
    applyTextSize(); applyColorSafe();
    renderSaveStatus();
    renderWindLab();
  }
  function renderAchievements() {
    var done = JF.ACHIEVEMENTS.filter(function (a) { return state.achievements[a.id]; }).length;
    $('achievements-summary').textContent = done + ' de ' + JF.ACHIEVEMENTS.length +
      ' logros conseguidos. Cada uno paga monedas una sola vez.';
    $('achievements').innerHTML = JF.ACHIEVEMENTS.map(function (a) {
      var unlocked = !!state.achievements[a.id];
      var value = JF.achievementValue(state, a);
      var shown = a.metric === 'record' ? fmtM(Math.min(value, a.goal)) : Math.min(value, a.goal);
      var goalShown = a.metric === 'record' ? a.goal + ' m' : a.goal;
      return '<div class="achievement' + (unlocked ? ' unlocked' : '') + '">' +
        '<span class="ach-icon" aria-hidden="true">' + icon(unlocked ? a.icon : 'candado') + '</span>' +
        '<div><b>' + esc(a.name) + '</b><small>' + esc(a.desc) + '</small>' +
        '<small class="ach-progress">' + (unlocked ? '✔ Conseguido · +' + a.reward + ' monedas'
          : shown + ' / ' + goalShown + ' · Premio ' + a.reward + ' monedas') + '</small></div></div>';
    }).join('');
  }
  function renderHistory(ps) {
    var best = ps.bestThrows.length
      ? '<p><b>Mejores tiros:</b> ' + ps.bestThrows.map(function (t) { return fmtM(t); }).join(' · ') + '</p>'
      : '<p class="muted">Tus mejores tiros aparecerán aquí tras tu primer partido.</p>';
    var modeRows = ps.modes.filter(function (m) { return m.matches > 0; }).map(function (m) {
      return '<div class="history-row"><span>' + icon(m.icon, 'ic-sm') + esc(m.name) + '</span>' +
        '<span class="muted">' + m.wins + '/' + m.matches + ' victorias (' + m.winPct + '%) · ' +
        'mejor ' + fmtM(m.best) + ' · media ' + fmtM(m.avgBest) + '</span></div>';
    }).join('');
    /* Técnica por fase (v3.7): barras de frente/cruce/bloqueo con el
       foco de entrenamiento, desde el historial guardado. */
    var focus = JF.trainingFocus(state.history);
    var phaseHtml = focus
      ? '<h4>Tu técnica por fases</h4>' + focus.phases.map(function (ph) {
          return '<div class="roadmap-row"><div><b>' + esc(ph.name) + '</b>' +
            (ph.id === focus.weakest.id && ph.pct < 85
              ? '<small class="muted">A entrenar: ' + esc(ph.drill) + '</small>' : '') +
            '</div><span>' + ph.pct + '%</span>' +
            '<div class="progress roadmap-bar" role="progressbar" aria-label="' + esc(ph.name) +
            '" aria-valuenow="' + ph.pct + '" aria-valuemin="0" aria-valuemax="100">' +
            '<div style="width:' + ph.pct + '%"></div></div></div>';
        }).join('') +
        '<p class="muted small">Media de tus últimos ' + focus.matches +
        (focus.matches === 1 ? ' partido' : ' partidos') + ' con nota técnica.</p>'
      : '';
    /* Regularidad y récords por estadio (v3.8), desde el historial. */
    var cons = JF.consistencyReport(state.history);
    var consHtml = cons
      ? '<h4>Tu regularidad</h4>' +
        '<div class="roadmap-row"><div><b>' + esc(cons.label) + '</b>' +
        '<small class="muted">' + esc(cons.advice) + '</small></div>' +
        '<span>' + cons.score + '/100</span>' +
        '<div class="progress roadmap-bar" role="progressbar" aria-label="Regularidad" ' +
        'aria-valuenow="' + cons.score + '" aria-valuemin="0" aria-valuemax="100">' +
        '<div style="width:' + cons.score + '%"></div></div></div>' +
        '<p class="muted small">Media de tu mejor tiro: ' + fmtM(cons.average) +
        ' · horquilla ' + fmtM(cons.worst) + ' – ' + fmtM(cons.best) +
        ' · nulos ' + cons.nulls + '/' + cons.throws +
        ' en tus últimos ' + cons.matches + ' partidos.</p>'
      : '';
    var vb = JF.venueBests(state.history);
    var venueHtml = vb.length
      ? '<h4>Tu mejor marca por estadio</h4>' + vb.map(function (r) {
          return '<div class="history-row"><span>' + esc(r.name) + '</span>' +
            '<span class="muted">' + r.wins + '/' + r.matches + ' victorias</span>' +
            '<b>' + fmtM(r.best) + '</b></div>';
        }).join('')
      : '';
    var chaseP = JF.milestoneChase(state.record);
    var chaseHtml = '<h4>Tu siguiente hito</h4>' +
      '<div class="roadmap-row"><div><b>' + esc(chaseP.label) + '</b>' +
      '<small class="muted">' + esc(chaseP.detail) + '</small></div>' +
      '<span>' + chaseP.pct + '%</span>' +
      '<div class="progress roadmap-bar" role="progressbar" aria-label="' + esc(chaseP.label) +
      '" aria-valuenow="' + chaseP.pct + '" aria-valuemin="0" aria-valuemax="100">' +
      '<div style="width:' + chaseP.pct + '%"></div></div></div>';
    var trend = JF.formTrend(state.history, 12);
    var trendHtml = trend
      ? '<h4>Tu tendencia de forma</h4>' +
        '<div class="form-trend-card"><canvas id="form-trend-canvas" width="900" height="260" ' +
        'role="img" aria-label="Gráfico de tu tendencia de forma"></canvas>' +
        '<div class="form-trend-meta"><span><b>' + esc(trend.label) + '</b>' +
        (trend.delta != null ? ' · ' + (trend.delta > 0 ? '+' : '') +
          String(trend.delta).replace('.', ',') + ' m entre la primera y la segunda mitad' : '') +
        '</span><span>Media ' + fmtM(trend.average) + ' · mejor ' + fmtM(trend.best) +
        (trend.techAverage != null ? ' · técnica ' + trend.techAverage + '/100' : '') +
        '</span></div><p class="muted small">' + esc(trend.advice) +
        ' Puntos dorados: victoria; rosas: derrota.</p></div>'
      : '';
    var windPerf = JF.windPerformance(state.history);
    var windHtml = windPerf
      ? '<h4>Tu rendimiento según el viento</h4>' + windPerf.rows.map(function (r) {
          return '<div class="history-row"><span>' + esc(r.name) + '</span>' +
            '<span class="muted">' + r.wins + '/' + r.matches + ' victorias (' + r.winPct + '%) · media ' + fmtM(r.average) + '</span>' +
            '<b>' + fmtM(r.best) + '</b></div>';
        }).join('') + '<p class="muted small">' + esc(windPerf.advice) + '</p>'
      : '';
    /* v5.0: perfil de lanzador, maestría por estadio y ritmo semanal,
       todo derivado del historial ya guardado. */
    var dna = JF.throwerProfile(state);
    var dnaHtml = dna
      ? '<h4>Tu perfil de lanzador</h4><div class="dna-card"><b>' + esc(dna.archetype) +
        '</b><p>' + esc(dna.detail) + '</p><p class="muted small">' +
        dna.matches + ' partidos · ' + dna.winPct + '% victorias' +
        (dna.consistency != null ? ' · regularidad ' + dna.consistency + '/100' : '') +
        (dna.bestWind ? ' · tu viento: ' + esc(dna.bestWind.name.toLowerCase()) +
          ' (media ' + fmtM(dna.bestWind.average) + ')' : '') +
        '</p><p class="muted small">' + esc(dna.advice) + '</p></div>'
      : '';
    var mastery = JF.venueMastery(state).filter(function (v) { return v.matches > 0; });
    var masteryHtml = mastery.length
      ? '<h4>Maestría por estadio</h4>' + mastery.map(function (v) {
          return '<div class="roadmap-row"><div><b>' + esc(v.name) + ' · ' +
            esc(v.tierLabel) + '</b><small class="muted">' + esc(v.goal) +
            ' Mejor ' + fmtM(v.best) + '.</small></div><span>' + v.pct + '%</span>' +
            '<div class="progress roadmap-bar" role="progressbar" aria-label="Maestría en ' +
            esc(v.name) + '" aria-valuenow="' + v.pct +
            '" aria-valuemin="0" aria-valuemax="100"><div style="width:' +
            v.pct + '%"></div></div></div>';
        }).join('')
      : '';
    var rhythm = JF.weeklyRhythm(state.history);
    var rhythmHtml = rhythm && rhythm.total > 0
      ? '<h4>Tu ritmo de la semana</h4><div class="rhythm-row" role="img" aria-label="' +
        esc(rhythm.label) + '">' + rhythm.days.map(function (d) {
          var h = d.matches ? Math.min(100, 25 + d.matches * 25) : 6;
          return '<span class="rhythm-day" title="' + esc(d.day) + ': ' +
            d.matches + ' partidos"><i style="height:' + h + '%"></i><small>' +
            esc(d.day.slice(8)) + '</small></span>';
        }).join('') + '</div><p class="muted small">' + esc(rhythm.label) +
        ' ' + rhythm.total + (rhythm.total === 1 ? ' partido' : ' partidos') +
        ' en 7 días.</p>'
      : '';
    /* Diario de competición y riesgo de nulos (v5.4), desde el historial. */
    var diary = JF.competitionDiary(state.history, 7);
    var diaryHtml = diary
      ? '<h4>Tu diario de competición</h4><p class="muted small">' + esc(diary.label) + '</p>' +
        diary.days.map(function (d) {
          return '<div class="diary-row"><div><b>' + esc(d.day) + '</b>' +
            '<small class="muted">' + esc(d.headline) + '</small></div>' +
            '<span>' + d.wins + 'V · ' + d.draws + 'E · ' + d.losses + 'D</span>' +
            '<b>' + fmtM(d.best) + '</b>' +
            '<small class="muted">' + d.matches + (d.matches === 1 ? ' partido' : ' partidos') +
            ' · media ' + fmtM(d.average) +
            (d.techAverage != null ? ' · técnica ' + d.techAverage + '/100' : '') +
            (d.windAverage != null ? ' · viento medio ' +
              String(d.windAverage).replace('.', ',') + ' m/s' : '') + '</small></div>';
        }).join('')
      : '';
    var foulRisk = JF.foulRiskReport(state.history);
    var foulHtml = foulRisk
      ? '<h4>Tu riesgo de nulos</h4>' +
        '<div class="roadmap-row"><div><b>' + esc(foulRisk.label) + '</b>' +
        '<small class="muted">' + esc(foulRisk.advice) + '</small></div>' +
        '<span>' + foulRisk.pct + '%</span>' +
        '<div class="progress roadmap-bar" role="progressbar" aria-label="Riesgo de nulos" ' +
        'aria-valuenow="' + foulRisk.pct + '" aria-valuemin="0" aria-valuemax="100">' +
        '<div style="width:' + foulRisk.pct + '%"></div></div></div>'
      : '';
    /* Mapa de caída (v5.5): bandas de distancia de tus tiros. */
    var throwMap = JF.throwMapReport(state.history);
    var throwMapHtml = throwMap
      ? '<h4>Tu mapa de caída</h4><p class="muted small">' + esc(throwMap.label) + ' ' +
        esc(throwMap.advice) + '</p>' + throwMap.bands.map(function (b) {
          return '<div class="roadmap-row"><div><b>' + esc(b.label) + '</b>' +
            '<small class="muted">' + b.count + (b.count === 1 ? ' tiro' : ' tiros') +
            ' de ' + throwMap.valid + ' válidos</small></div>' +
            '<span>' + b.pct + '%</span>' +
            '<div class="progress roadmap-bar" role="progressbar" aria-label="Caídas en ' +
            esc(b.label) + '" aria-valuenow="' + b.pct +
            '" aria-valuemin="0" aria-valuemax="100"><div style="width:' + b.pct + '%"></div></div></div>';
        }).join('')
      : '';
    $('personal-stats').innerHTML = best + dnaHtml + diaryHtml + throwMapHtml + trendHtml + chaseHtml + windHtml + consHtml + foulHtml + phaseHtml + masteryHtml + rhythmHtml + venueHtml + modeRows;
    if (trend) drawFormTrend($('form-trend-canvas'), trend);
    var hist = state.history || [];
    $('history').innerHTML = hist.length
      ? '<h4>Últimos partidos</h4>' + hist.slice(0, 10).map(function (h) {
          var mode = JF.modeById(h.modeId);
          var icon = h.result === 'win' ? 'Victoria' : h.result === 'draw' ? 'Empate' : 'Derrota';
          return '<div class="history-row"><span>' + icon + ' contra ' + esc(h.rival) +
            ' <small class="muted">' + esc(h.day) + '</small></span>' +
            '<b>' + fmtM(h.you) + ' – ' + fmtM(h.them) + '</b>' +
            (h.techGrade ? ' <span class="tech-grade grade-' + h.techGrade.toLowerCase() + '">' + h.techGrade + '</span>' : '') +
            (JF.windSeriesSummary(h.winds)
              ? ' <small class="muted" title="' + esc(JF.windSeriesSummary(h.winds).detail) + '">' +
                esc(JF.windSeriesSummary(h.winds).label) + ' · serie</small>'
              : isFinite(h.wind) ? ' <small class="muted">' + esc(JF.windRead(h.wind).label) + '</small>' : '') + '</div>';
        }).join('')
      : '<p class="muted small">Aún no hay partidos en el historial (empieza a contar desde ahora).</p>';
  }
  function renderTitles() {
    var owned = JF.TITLES.filter(function (t) { return state.titles && state.titles[t.id]; });
    $('title-text').textContent = owned.length
      ? 'Título actual: ' + (state.equippedTitle ? JF.TITLE_BY_ID[state.equippedTitle].name : 'ninguno') +
        '. Se enseña junto a tu liga.'
      : 'Los títulos se ganan en el pase de temporada.';
    $('title-list').innerHTML = owned.map(function (t) {
      var active = state.equippedTitle === t.id;
      return '<button type="button" class="btn ' + (active ? '' : 'btn-ghost') +
        ' small-btn" data-title="' + t.id + '">' + esc(t.name) + (active ? ' · en uso' : '') + '</button>';
    }).join('') + (owned.length
      ? '<button type="button" class="btn btn-ghost small-btn" data-title="">Sin título</button>' : '');
    Array.prototype.forEach.call(document.querySelectorAll('[data-title]'), function (btn) {
      btn.addEventListener('click', function () {
        state.equippedTitle = btn.dataset.title;
        sfx.click(); save(); renderAll();
      });
    });
  }
  /* Repintado por vista (v6.3): antes cada renderAll repintaba las
     6 vistas (160 cartas incluidas) aunque solo se viera una, y en
     gama baja se notaba. Ahora se repinta la visible y las demás
     quedan marcadas; al abrirlas se pintan frescas. La cartera y la
     insignia del pase se actualizan siempre. */
  var VIEW_RENDERERS = null;
  function renderView(view) {
    if (!VIEW_RENDERERS) VIEW_RENDERERS = { home: renderHome, cards: renderCards,
      packs: renderPacks, pass: renderPass, league: renderLeague, profile: renderProfile };
    if (VIEW_RENDERERS[view]) { VIEW_RENDERERS[view](); dirtyViews[view] = false; }
  }
  function renderAll(forceAll) {
    renderWallet();
    var badge = $('pass-badge');
    if (badge) {
      var claimable = JF.passClaimable(state);
      badge.textContent = claimable || '';
      badge.classList.toggle('hidden', !claimable);
    }
    ['home', 'cards', 'packs', 'pass', 'league', 'profile'].forEach(function (v) {
      if (forceAll || v === currentView) renderView(v);
      else dirtyViews[v] = true;
    });
  }

  /* ---------- Modal ---------- */
  var lastFocused = null, modalOnClose = null;
  function showModal(html, opts) {
    if ($('modal').classList.contains('hidden')) lastFocused = document.activeElement;
    modalOnClose = opts && opts.onClose ? opts.onClose : null;
    $('modal-box').innerHTML = html;
    $('modal').classList.remove('hidden');
    /* Foco seguro (v6.6): nunca el «Sí» destructivo por defecto. */
    var safe = $('modal-box').querySelector('[data-safe-focus]');
    if (!safe) Array.prototype.forEach.call(
      $('modal-box').querySelectorAll('button:not([disabled])'), function (b) {
        if (!safe && /cancelar|cerrar|seguir|volver|no,/i.test(b.textContent)) safe = b;
      });
    var first = safe || $('modal-box').querySelector('button:not([disabled]), [href], input');
    if (first) first.focus();
  }
  function closeModal() {
    $('modal').classList.add('hidden');
    var cb = modalOnClose; modalOnClose = null;
    if (cb) cb();
    if (lastFocused && document.body.contains(lastFocused) && lastFocused.focus) lastFocused.focus();
  }
  $('modal').addEventListener('click', function (e) { if (e.target === $('modal')) closeModal(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !$('modal').classList.contains('hidden')) closeModal();
    /* Trampa de foco (v3.7): con un diálogo abierto, Tab no se escapa
       a los botones de detrás. Vale para modal, abandono y resultado. */
    if (e.key !== 'Tab') return;
    var open = null;
    if (!$('modal').classList.contains('hidden')) open = $('modal-box');
    else if (match && !$('quit-confirm').classList.contains('hidden')) open = $('quit-confirm');
    else if (match && !$('match-result').classList.contains('hidden')) open = $('match-result');
    if (!open) return;
    var focusables = Array.prototype.filter.call(
      open.querySelectorAll('button:not([disabled]), [href], input, select'),
      function (el) { return !el.classList.contains('hidden') && el.offsetParent !== null; });
    if (!focusables.length) return;
    var first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    else if (focusables.indexOf(document.activeElement) < 0) { e.preventDefault(); first.focus(); }
  });

  /* Wake lock (v6.6): la pantalla no se apaga en una Serie larga. */
  var wakeLock = null;
  function requestWakeLock() {
    try {
      if (navigator.wakeLock && !wakeLock) {
        navigator.wakeLock.request('screen').then(function (wl) {
          wakeLock = wl;
          wl.addEventListener('release', function () { wakeLock = null; });
        }).catch(function () { /* sin wake lock */ });
      }
    } catch (e) { /* sin wake lock */ }
  }
  function releaseWakeLock() {
    try { if (wakeLock) wakeLock.release(); } catch (e) { /* ok */ }
    wakeLock = null;
  }
  /* ---------- Partido ---------- */
  var match = null;
  var rafId = null;
  var matchSeq = 0;
  var matchTimers = [];
  var watchdogId = null;
  /* Temporizadores del partido con token: si abandonas o empieza otro
     partido, los callbacks viejos no resucitan nada. */
  function matchTimeout(fn, ms) {
    var token = match ? match.token : 0;
    var id = setTimeout(function () {
      if (!match || match.token !== token || match.finished) return;
      fn();
    }, ms);
    matchTimers.push(id);
    return id;
  }
  function clearMatchTimers() {
    matchTimers.forEach(clearTimeout); matchTimers = [];
    if (watchdogId) { clearInterval(watchdogId); watchdogId = null; }
  }
  /* Watchdog anti-atasco (v2.5): cada 500 ms pregunta a la lógica pura si
     el flujo lleva demasiado en vuelo/turno rival o si el botón quedó
     deshabilitado en fase de habilidad, y recupera sin abandonar. */
  function startWatchdog() {
    if (watchdogId) clearInterval(watchdogId);
    watchdogId = setInterval(function () {
      if (!match || match.finished) { clearInterval(watchdogId); watchdogId = null; return; }
      var action = JF.throwWatchdog({
        phase: match.phase, phaseSince: match.phaseSince,
        animating: match.animating, buttonDisabled: $('throw-btn').disabled,
        finished: match.finished
      }, Date.now());
      if (action === 'complete-flight' && match.flightDone) match.flightDone();
      else if (action === 'complete-rival' && match.rivalDone) match.rivalDone();
      else if (action === 'rearm-button') {
        match.animating = false; $('throw-btn').disabled = false; startNeedle();
      }
    }, 500);
  }
  function newWind() {
    if (match && match.drill && match.drill.kind === 'viento') {
      return JF.drillWind(match.drill, match.venue);
    }
    return JF.venueWind(match ? match.venue : JF.currentVenue(state),
      match ? match.modeId : 'liga');
  }
  function windText(w) {
    if (Math.abs(w) < 0.4) return 'Calma';
    return (w > 0 ? 'A favor ' : 'En contra ') + Math.abs(w).toFixed(1).replace('.', ',') + ' m/s';
  }
  /* Pantalla completa del partido (v2.7): se pide con el gesto de pulsar
     JUGAR; si el navegador no la concede (iOS, iframe, file://) el partido
     ocupa igualmente todo el viewport por CSS. Nunca bloquea el juego. */
  function enterMatchFullscreen() {
    var el = $('match');
    try {
      if (document.fullscreenElement || !el.requestFullscreen) return;
      var p = el.requestFullscreen({ navigationUI: 'hide' });
      if (p && p.catch) p.catch(function () { /* sin pantalla completa: viewport entero */ });
    } catch (err) { /* idem */ }
  }
  function exitMatchFullscreen() {
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        var p = document.exitFullscreen();
        if (p && p.catch) p.catch(function () {});
      }
    } catch (err) { /* ok */ }
  }
  /* ---------- Flujo de salida del partido (v2.8) ----------
     Arreglo del error que reportó Víctor: al acabar, el resultado era un
     modal FUERA de #match. Como #match ocupa todo (z-index 80 frente a 60
     del modal) y además es el elemento a pantalla completa real —donde
     solo se renderiza lo que lleva dentro—, el resultado quedaba tapado
     o ni existía en pantalla y la única salida visible era Abandonar.
     Ahora resultado y confirmación de abandono viven dentro de #match,
     Abandonar solo existe a mitad de partido y el flujo puro
     JF.matchFlowNext decide qué se puede hacer en cada momento. */
  function setMatchFlow(event) {
    if (!match) return null;
    match.flow = JF.matchFlowNext(match.flow || 'playing', event);
    return match.flow;
  }
  function hideMatchSheets() {
    $('match').classList.remove('replaying');
    $('match-result').classList.add('hidden');
    $('quit-confirm').classList.add('hidden');
  }
  function showResultSheet(focusAgain) {
    $('quit-confirm').classList.add('hidden');
    $('match-result').classList.remove('hidden');
    var box = document.querySelector('#match-result .result-box');
    if (box) box.scrollTop = 0;
    if (focusAgain !== false) {
      var btn = $('result-again');
      if (btn) btn.focus();
    }
  }
  /* Salir a Inicio: única puerta de salida además de Jugar otra partida.
     Sale de pantalla completa, devuelve confeti/toast al body y deja la
     app en Inicio con todo actualizado. */
  function exitMatchToHome() {
    document.querySelectorAll('.topbar, main, .bottom-nav').forEach(function (el) { el.inert = false; });
    if (match) { match.finished = true; match.flow = 'home'; }
    clearMatchTimers();
    cancelAnimationFrame(rafId);
    hideMatchSheets();
    $('match').classList.add('hidden');
    $('match').classList.remove('finished');
    document.body.classList.remove('match-open'); releaseWakeLock();
    exitMatchFullscreen();
    restoreOverlays();
    tutorialHint(null);
    rival = JF.makeRival(state.division);
    renderAll();
    showView('home');
    pumpToast();
    var play = $('play-btn');
    if (play) play.focus();
  }
  function playAgainFromResult() {
    if (!match || (match.flow !== 'result' && match.flow !== 'replay')) return;
    var wasEvent = !!match.event;
    pendingDrill = wasEvent ? null : (match.drill || null);
    setMatchFlow('again');
    dailyMode = false;
    hideMatchSheets();
    sfx.click();
    startMatch(null, wasEvent);
  }
  function replayFromResult() {
    if (!match || match.flow !== 'result' || !match.bestResult || match.bestResult.foul) return;
    var token = match.token;
    /* Repetición de tele por capítulos (v5.4): salida, subida, ápice,
       caída y clavada con rótulo, como en una retransmisión. */
    var plan = JF.replayPlan(match.you, match.rivalThrows, {
      wind: match.bestResult.wind, apex: match.bestResult.apex });
    setMatchFlow('replay');
    /* v5.8: en la repetición manda el viento de ese tiro, no el último */
    $('wind-label').textContent = windText(match.bestResult.wind);
    $('match').classList.add('replaying');
    $('match-result').classList.add('hidden');
    $('match-message').textContent = plan
      ? plan.title + ' · ' + plan.subtitle
      : 'Repetición a cámara lenta: ' + fmtM(match.bestResult.distance);
    sfx.click();
    var lastChapter = '';
    animateFlight(match.bestResult, function () {
      /* Al acabar la repetición se vuelve al resultado (antes te echaba
         a Inicio sin preguntar). Si ya saliste o empezaste otro partido,
         este callback viejo no resucita nada. */
      if (!match || match.token !== token || match.flow !== 'replay') return;
      $('wind-label').textContent = windText(match.wind);
      $('match').classList.remove('replaying');
      setMatchFlow('replay-done');
      $('match-message').textContent = JF.throwGrade(match.bestResult.distance) +
        ' ' + fmtM(match.bestResult.distance);
      showResultSheet();
    }, plan ? plan.slowFactor : 2.1, null, function (p) {
      if (!plan || !match || match.token !== token || match.flow !== 'replay') return;
      var chapter = JF.replayChapterAt(plan, p);
      if (chapter && chapter.id !== lastChapter) {
        lastChapter = chapter.id;
        $('match-message').textContent = chapter.label + ' · ' + chapter.caption;
      }
    });
  }
  function askQuitMatch() {
    if (!match || !JF.canQuitMatch(match.flow || 'playing')) return;
    setMatchFlow('quit');
    match._confirmAt = performance.now();
    $('quit-confirm').classList.remove('hidden');
    var stay = $('quit-stay');
    if (stay) stay.focus();
    sfx.click();
  }
  function cancelQuitMatch() {
    if (!match || match.flow !== 'confirm-quit') return;
    setMatchFlow('cancel-quit');
    $('quit-confirm').classList.add('hidden');
    /* La carrera no corre mientras dudabas: se desplaza su reloj. */
    if (match._confirmAt) {
      var pausedMs = performance.now() - match._confirmAt;
      if (match.phase === 'power' && match.runStart) shiftRunClock(pausedMs);
      if (match.rouletteStart) match.rouletteStart += pausedMs;
    }
    match._confirmAt = 0;
    sfx.click();
  }
  function startMatch(daily, isEvent) {
    var ev = isEvent ? JF.weeklyEvent(new Date(), state.division) : null;
    var mode = JF.modeById(ev ? ev.modeId : selectedMode);
    var venue = JF.currentVenue(state);
    var drill = (!daily && !ev && pendingDrill) ? pendingDrill : null;
    match = {
      rival: rival, round: 0, you: [], rivalThrows: [], venue: venue,
      phase: 'power', power: 0, angle: 38, stability: 1, aimOffset: 0,
      runTaps: [], runStart: 0, runDeadline: 0, drag: null, swipe: null,
      tech: null, attack: 5, coachLines: [],
      wind: drill && drill.kind === 'viento' ? JF.drillWind(drill, venue) : JF.venueWind(venue, mode.id), windLog: [], charging: false, chargeDir: 1, needle: 0, needleDir: 1,
      animating: false, finished: false, flow: 'playing',
      modeId: mode.id, mode: mode, throwsTotal: mode.throws,
      target: mode.id === 'diana'
        ? (daily && daily.target ? daily.target : JF.dianaTarget(state.division)) : null,
      daily: daily || null, dailyDay: daily ? JF.dayKey() : '', event: ev, drill: drill,
      startDay: JF.dayKey(), startWeek: JF.weekKey(), startSeason: JF.seasonOf().id,
      bestResult: null, ghostPoints: null, excitement: 0.25,
      prestigeBefore: JF.prestigeForTrophies(state.trophies),
      arenaBefore: JF.currentArena(state), crowd: 0.25,
      token: ++matchSeq, phaseSince: Date.now(), flightDone: null, rivalDone: null,
      heldPointers: {}, heldKeys: {}, judge: null
    };
    pendingDrill = null;
    match.weather = JF.venueWeather(venue.id, JF.dayKey(), match.wind);
    clearMatchTimers();
    hideMatchSheets();
    $('match').classList.remove('finished');
    $('quit-match').classList.remove('hidden');
    $('match').classList.remove('hidden');
    holdToastsForMatch();
    document.body.classList.add('match-open'); requestWakeLock();
    moveOverlaysIntoMatch();
    enterMatchFullscreen();
    resizeMatchCanvas();
    $('score-rival-name').textContent = rival.name.split(' ')[0];
    updateScore();
    setPhase('power');
    drawMatchScene(null, 0);
    /* Foco dentro del partido (v6.2): Enter no reinicia desde ¡JUGAR!
       y Tab no se escapa a controles tapados por el overlay. */
    document.querySelectorAll('.topbar, main, .bottom-nav').forEach(function (el) { el.inert = true; });
    var tb = $('throw-btn'); if (tb) tb.focus({ preventScroll: true });
    showVsSplash();
    startWatchdog();
    sfx.click(); sfx.ambience(venue.id);
  }
  /* Sorpresa v2.5: pantalla VS al empezar, como en los juegos de móvil.
     Se va sola y nunca bloquea el lanzamiento. */
  function showVsSplash() {
    var vs = $('vs-splash');
    if (!vs || !match) return;
    $('vs-you').textContent = 'TÚ';
    $('vs-rival').textContent = match.rival.name;
    $('vs-venue').textContent = match.venue.name + ' · ' + match.mode.name +
      ' · ' + JF.DIVISIONS[state.division].name;
    var vsInfo = $('vs-info');
    if (vsInfo) {
      /* VS simple (v7.4): dos datos y el consejo de viento, sin
         muro de texto. El plan completo vive en Inicio. */
      vsInfo.textContent = 'Tu equipo ' + JF.teamStats(state).total +
        ' · Rival ' + (match.rival.styleName || '—') + '. ' +
        JF.windAdvice(match.wind).short +
        (match.drill ? ' Ejercicio: ' + match.drill.objective + '.' : '');
    }
    /* v3.2: VS cara a cara de verdad: tú y el rival, grandes, cada
       uno con su jabalina, mirándose. Nada de placa de nombre sola. */
    var vsCanvas = $('vs-athlete');
    if (vsCanvas) {
      var vctx = vsCanvas.getContext('2d');
      vctx.clearRect(0, 0, vsCanvas.width, vsCanvas.height);
      drawBody360(vctx, 170, 348, 336, 38, null, { number: '1' });
      var lookVs = JF.athleteLook(state);
      vctx.fillStyle = 'rgba(255,255,255,.95)';
      vctx.font = '800 15px system-ui'; vctx.textAlign = 'center';
      vctx.fillText(lookVs.zapatillas.name, 170, 368);
    }
    var vsRivalCanvas = $('vs-rival-athlete');
    if (vsRivalCanvas) {
      var rctx = vsRivalCanvas.getContext('2d');
      rctx.clearRect(0, 0, vsRivalCanvas.width, vsRivalCanvas.height);
      /* Rival espejado, con su color y su jabalina de rareza. */
      /* rival con identidad propia (v6.1) y cuerpo sólido (v7.0) */
      drawBody360(rctx, 170, 348, 336, -38, JF.rivalLook(match.rival), { number: '7' });
      rctx.fillStyle = 'rgba(255,255,255,.95)';
      rctx.font = '800 15px system-ui'; rctx.textAlign = 'center';
      rctx.fillText('Jabalina ' + JF.RARITIES[match.rival.equipRarity || 0].name, 170, 368);
    }
    vs.classList.remove('hidden');
    vs.classList.remove('vs-out');
    sfx.whistle(false); sfx.cheer(false); buzz(30);
    matchTimeout(function () {
      vs.classList.add('vs-out');
      setTimeout(function () { vs.classList.add('hidden'); }, 320);
    }, 1600);
  }
  /* Reacción del rival en bocadillo: presente en cada tiro, como en un
     juego de verdad. Nunca bloquea el flujo. */
  var RIVAL_REACT = {
    youBig: ['«¡Qué tiro! Me toca responder…»', '«Vale, eso ha dolido.»', '«¡La grada está contigo!»'],
    youFoul: ['«¡Falta! Gracias por el regalo.»', '«La línea no perdona.»'],
    youSmall: ['«Eso lo supero yo.»', '«Calentando, ¿eh?»'],
    youClose: ['«Uy, por poco. No te relajes.»', '«Casi me pillas… casi.»'],
    rivalBig: ['«¡Así se lanza!»', '«¿Has visto eso?»'],
    rivalLead: ['«Voy por delante. A ver qué haces ahora.»', '«Esa es la marca a batir.»'],
    rivalBehind: ['«No me vale. Necesito más.»', '«Todavía queda partido, tranquilo.»'],
    rivalFoul: ['«¡No! ¡La línea!»', '«Se me ha ido…»'],
    decisive: ['«Último tiro. Todo o nada.»', '«Aquí se decide el partido.»'],
    endWin: ['«Buen partido. Hoy mando yo.»', '«La próxima será otra historia… o no.»'],
    endLoss: ['«Me has ganado bien. La revancha, cuando quieras.»', '«Vale… hoy eras tú.»'],
    endDraw: ['«Empate. Esto pide revancha.»', '«Ni tú ni yo. A repetir.»']
  };
  function rivalReact(kind) {
    var bubble = $('rival-bubble');
    if (!bubble || !match) return;
    var pool = RIVAL_REACT[kind] || [];
    if (!pool.length) return;
    bubble.textContent = match.rival.name.split(' ')[0] + ': ' +
      pool[Math.floor(Math.random() * pool.length)];
    bubble.classList.remove('hidden');
    bubble.classList.remove('bubble-pop');
    void bubble.offsetWidth;
    bubble.classList.add('bubble-pop');
    matchTimeout(function () { bubble.classList.add('hidden'); }, 2600);
  }
  function isDecisiveThrow() {
    return match && match.round === match.throwsTotal - 1 && match.throwsTotal > 1;
  }
  function bestOf(arr) {
    var valid = arr.filter(function (t) { return !t.foul; }).map(function (t) { return t.distance; });
    return valid.length ? Math.max.apply(null, valid) : 0;
  }
  function fmtM1(n) { return n ? n.toFixed(1).replace('.', ',') + ' m' : '—'; }
  function updateScore() {
    $('score-you').textContent = fmtM1(bestOf(match.you));
    $('score-rival').textContent = fmtM1(bestOf(match.rivalThrows));
    $('throws-you').textContent = match.you.map(function (t) {
      return t.foul ? '✖' : t.distance.toFixed(1).replace('.', ',');
    }).join(' · ');
    $('throws-rival').textContent = match.rivalThrows.map(function (t) {
      return t.foul ? '✖' : t.distance.toFixed(1).replace('.', ',');
    }).join(' · ');
    $('match-round').textContent = match.round < match.throwsTotal
      ? 'Tiro ' +
        (match.round + 1) + ' de ' + match.throwsTotal +
        (match.modeId === 'serie' ? (match.round >= 3 ? ' · Mejora' : ' · Primera ronda') : '') +
        (match.target ? ' · ' + String(match.target).replace('.', ',') + ' m' : '')
      : 'Resultado final';
    $('wind-label').textContent = windText(match.wind);
    /* Momento del partido (v6.1): barra de impulso de retransmisión. */
    var mom = JF.matchMomentum(match.you, match.rivalThrows, match.throwsTotal);
    var momEl = $('match-momentum');
    if (momEl) {
      $('momentum-fill').style.width = mom.pctYou + '%';
      $('momentum-dot').style.left = mom.pctYou + '%';
      $('momentum-label').textContent = mom.label + ' · ' + mom.stakes;
      $('momentum-rival').textContent = (match.rival.name || 'Rival').split(' ')[0].toUpperCase();
      momEl.setAttribute('aria-label', 'Momento del partido: ' + mom.label + '. ' + mom.stakes);
      momEl.className = 'match-momentum leader-' + mom.leader + ' pressure-' + mom.pressure;
    }
    /* Estrategia de serie (v4.1): lectura del entrenador según el
       marcador y los tiros que quedan. Solo se reescribe si cambia,
       para no repetir el anuncio de lector de pantalla. */
    var stratEl = $('series-strategy');
    if (stratEl) {
      if (match.round >= match.throwsTotal) {
        stratEl.classList.add('hidden');
      } else {
        var strat = JF.seriesStrategy({
          round: match.round, total: match.throwsTotal,
          youBest: bestOf(match.you), rivalBest: bestOf(match.rivalThrows),
          youFouls: match.you.filter(function (t) { return t.foul; }).length,
          modeId: match.modeId, target: match.target
        });
        var stratText = strat.label + ' · ' + strat.headline;
        if (stratEl.textContent !== stratText) {
          stratEl.textContent = stratText;
          stratEl.title = strat.detail;
          stratEl.setAttribute('aria-label', strat.label + '. ' + strat.headline + '. ' + strat.detail);
        }
        stratEl.className = 'series-strategy risk-' + strat.risk;
      }
    }
    var mid = document.querySelector('.match-mid');
    if (mid) mid.classList.toggle('decisive', isDecisiveThrow());
    if (isDecisiveThrow() && match.phase === 'power') {
      $('match-round').textContent = '¡TIRO DECISIVO! ' + $('match-round').textContent;
    }
  }
  var RUN_WINDOW_MS = 3600;
  function tutorialHint(text) {
    /* v3.0: la instrucción de cada sección vive en su panel, siempre
       visible y sin tapar al muñeco. El cartel flotante ya no se usa. */
    var el = $('match-tutorial');
    if (el) el.classList.add('hidden');
  }
  /* Sección separada del lanzamiento (v3.0): título grande, una
     instrucción y un solo control. Al cambiar de sección se enseña
     la calidad de la anterior, como un semáforo. */
  /* Medidor accesible (v3.7): el valor ARIA sigue al relleno visual. */
  function setMeterFill(pct) {
    var v = Math.max(0, Math.min(100, isFinite(pct) ? pct : 0));
    $('meter-fill').style.width = v + '%';
    $('meter').setAttribute('aria-valuenow', String(Math.round(v)));
  }
  var SECTION_INFO = {
    frente:  { title: '1 · Carrera de frente', instruction: 'Toca al ritmo del metrónomo: perfecto a perfecto, sin machacar.' },
    cruce:   { title: '2 · Pasos cruzados', instruction: 'Alterna izquierda y derecha al ritmo, sin perder velocidad.' },
    bloqueo: { title: '3 · Bloqueo', instruction: 'Clava en el centro verde; el borde tardío arriesga la falta.' },
    apunta:  { title: '4 · Altura', instruction: 'La aguja oscila: toca y suelta cuando pase por el verde.' },
    suelta:  { title: '5 · Suelta', instruction: 'Desliza hacia arriba acelerando al final: latigazo recto.' },
    vuelo:   { title: '¡Vuela!', instruction: 'Mira dónde clava la jabalina.' },
    rival:   { title: 'Turno del rival', instruction: 'A ver qué marca pone.' }
  };
  /* Anuncios para lector de pantalla (v3.8): cada sección y el
     resultado se dicen en voz alta sin cambiar nada visual. Se limpia
     antes de escribir para que repetir el mismo texto también suene. */
  function announce(text) {
    var el = $('sr-announcer');
    if (!el || !text) return;
    el.textContent = '';
    setTimeout(function () { el.textContent = text; }, 40);
  }
  function setSection(stage, quality) {
    var info = SECTION_INFO[stage] || SECTION_INFO.frente;
    var title = $('section-title'), ins = $('section-instruction');
    if (title) title.textContent = info.title;
    if (ins) {
      if (stage === 'apunta') {
        var brief = JF.preThrowBrief(match.wind, JF.seriesStrategy({
          round: match.round, total: match.throwsTotal, youBest: bestOf(match.you),
          rivalBest: bestOf(match.rivalThrows),
          youFouls: match.you.filter(function (t) { return t.foul; }).length,
          modeId: match.modeId, target: match.target }));
        ins.textContent = brief.headline + ' ' + brief.detail + ' Para la aguja en el verde.';
      } else ins.textContent = info.instruction;
    }
    var panel = $('section-panel');
    if (panel) {
      panel.dataset.stage = stage;
      panel.classList.remove('section-in');
      void panel.offsetWidth;
      panel.classList.add('section-in');
    }
    if (quality != null) showSectionQuality(quality);
    announce(info.title + '. ' + (ins ? ins.textContent : info.instruction));
    updateTechSteps(stage);
  }
  function showSectionQuality(quality) {
    if (quality != null) {
      if (quality >= 0.88) { buzz([18, 30, 18]); sfx.tick(); }
      else if (quality < 0.45) buzz(35);
    }
    var el = $('section-quality');
    if (!el) return;
    var pct = Math.round(Math.max(0, Math.min(1, quality)) * 100);
    el.textContent = pct >= 85 ? '¡Perfecta! ' + pct + '%'
      : pct >= 65 ? 'Bien · ' + pct + '%'
      : pct >= 45 ? 'Regular · ' + pct + '%' : 'Floja · ' + pct + '%';
    el.className = 'section-quality ' + (pct >= 85 ? 'q-great' : pct >= 65 ? 'q-good' : pct >= 45 ? 'q-mid' : 'q-bad');
  }
  /* Feedback toque a toque (v7.0): perfecto/bien/pronto/tarde y combo
     en el momento, como un juego de ritmo. La calidad numérica de la
     sección no cambia: esto es lectura inmediata para corregir. */
  function showTapFeedback(beat, combo) {
    var el = $('section-quality');
    if (!el || !beat) return;
    el.textContent = beat.label + (combo >= 3 ? ' · Combo ×' + combo : '');
    el.className = 'section-quality ' + (beat.rating === 'perfecto' ? 'q-great'
      : beat.rating === 'bien' ? 'q-good' : 'q-bad');
    el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
  }
  /* Flujo encadenado (v7.1): cada sección alimenta la cadena; el
     juego celebra encadenar como FIFA/NBA 2K sin tocar la calidad
     numérica ni la curva. */
  function pushFlow(quality) {
    if (!match || quality == null) return null;
    match.flowEvents = match.flowEvents || [];
    match.flowEvents.push(quality);
    var flow = JF.flowChain(match.flowEvents);
    match.throwFlow = flow; /* ojo: match.flow es el estado del partido */
    if (flow.flow >= 5 && !calmVisuals()) { sfx.crowdSwell(); }
    return flow;
  }
  function hitstop() {
    if (calmVisuals()) return;
    var c = $('match-canvas');
    if (!c) return;
    c.classList.remove('hitstop'); void c.offsetWidth; c.classList.add('hitstop');
  }
  function clearSwipeTrail() {
    var tc = $('swipe-trail');
    if (tc) tc.getContext('2d').clearRect(0, 0, tc.width, tc.height);
  }
  function drawSwipeTrail(points) {
    var tc = $('swipe-trail');
    if (!tc || !points || points.length < 2) return;
    var rect = tc.getBoundingClientRect();
    if (tc.width !== Math.round(rect.width)) tc.width = Math.round(rect.width);
    if (tc.height !== Math.round(rect.height)) tc.height = Math.round(rect.height);
    var ctx = tc.getContext('2d');
    ctx.clearRect(0, 0, tc.width, tc.height);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (var i = 1; i < points.length; i++) {
      var f = i / points.length;
      ctx.strokeStyle = 'rgba(255,210,74,' + (0.25 + f * 0.7).toFixed(2) + ')';
      ctx.lineWidth = 3 + f * 7;
      ctx.beginPath();
      ctx.moveTo(points[i - 1].x - rect.left, points[i - 1].y - rect.top);
      ctx.lineTo(points[i].x - rect.left, points[i].y - rect.top);
      ctx.stroke();
    }
    var last = points[points.length - 1];
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(last.x - rect.left, last.y - rect.top, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  function hideSectionQuality() {
    var el = $('section-quality');
    if (el) el.classList.add('hidden');
  }
  /* Técnica por fases (v2.9): frente -> cruzando -> bloqueo -> altura
     según viento -> suelta, como un lanzamiento de verdad. Vive dentro
     de la fase 'power' hasta el bloqueo para no tocar el watchdog. */
  var TECH_DUR = { frente: 2800, cruce: 2100, bloqueo: 1150 };
  function shiftRunClock(delta) {
    if (!match || !delta) return;
    if (match.runStart) match.runStart += delta;
    if (match.runDeadline) match.runDeadline += delta;
    match.runTaps = (match.runTaps || []).map(function (t) { return t + delta; });
    if (match.tech) {
      if (match.tech.stageStart) match.tech.stageStart += delta;
      if (match.tech.deadline) match.tech.deadline += delta;
      match.tech.frontTaps = match.tech.frontTaps.map(function (t) { return t + delta; });
      match.tech.crossTaps = match.tech.crossTaps.map(function (t) { return t + delta; });
    }
  }
  function updateTechSteps(active) {
    var el = $('tech-steps');
    if (!el) return;
    var order = ['frente', 'cruce', 'bloqueo', 'apunta', 'suelta'];
    var ai = order.indexOf(active);
    Array.prototype.forEach.call(el.querySelectorAll('[data-tech]'), function (sp) {
      var i = order.indexOf(sp.dataset.tech);
      sp.classList.toggle('active', i === ai);
      sp.classList.toggle('done', i < ai);
    });
  }
  /* Entrada fresca por sección (v5.7): si el dedo ya estaba apoyado
     en la fase anterior (p. ej. cruzando), al cambiar de sección ese
     puntero queda «viejo»: su mover/soltar no cuenta en la fase nueva
     hasta que se levante y toque de nuevo. Igual con teclas mantenidas.
     Sin esto, el toque pensado para los cruces caía directo en el
     bloqueo y lo disparaba al instante. */
  var hintHideTimer = null;
  function showInputHint(msg) {
    var el = $('input-hint');
    if (!el) return;
    if (hintHideTimer) { clearTimeout(hintHideTimer); hintHideTimer = null; }
    el.textContent = msg || 'Suelta y toca de nuevo';
    el.classList.remove('hidden');
  }
  function hideInputHint() {
    var el = $('input-hint');
    if (el) el.classList.add('hidden');
  }
  function anyStaleHeld() {
    if (!match) return false;
    var stale = false;
    Object.keys(match.heldPointers || {}).forEach(function (id) {
      if (match.heldPointers[id]) stale = true;
    });
    Object.keys(match.heldKeys || {}).forEach(function (code) {
      if (match.heldKeys[code]) stale = true;
    });
    return stale;
  }
  function markHeldStale() {
    if (!match) return;
    match.heldPointers = match.heldPointers || {};
    match.heldKeys = match.heldKeys || {};
    Object.keys(match.heldPointers).forEach(function (id) { match.heldPointers[id] = true; });
    Object.keys(match.heldKeys).forEach(function (code) { match.heldKeys[code] = true; });
    /* El gesto viejo no manda en la sección nueva: otro dedo fresco
       sí puede tocar aunque el viejo siga apoyado. */
    match.activePointerId = null;
    match.drag = null; match.swipe = null; match.charging = false;
    if (anyStaleHeld()) showInputHint('Suelta y toca de nuevo');
    else hideInputHint();
  }
  function isStalePointer(e) {
    return !!(e && e.pointerId != null && match && match.heldPointers &&
      match.heldPointers[e.pointerId]);
  }
  function releaseHeldPointer(e) {
    if (!match || !e || e.pointerId == null || !match.heldPointers) return;
    delete match.heldPointers[e.pointerId];
    /* El aviso se queda un momento tras soltar para que se lea. */
    if (!anyStaleHeld()) {
      if (hintHideTimer) clearTimeout(hintHideTimer);
      hintHideTimer = setTimeout(function () {
        hintHideTimer = null;
        if (!anyStaleHeld()) hideInputHint();
      }, 1000);
    }
  }
  function setTechStage(stage) {
    if (!match || !match.tech) return;
    var now = performance.now();
    var prevQuality = null;
    var base0 = match.runStart || now;
    if (stage === 'cruce') {
      prevQuality = JF.frontRunQuality(match.tech.frontTaps.map(function (t) { return t - base0; })).quality;
    } else if (stage === 'bloqueo') {
      prevQuality = JF.crossoverQuality(match.tech.crossTaps.map(function (t) { return t - base0; }),
        match.tech.crossSides).quality;
    }
    match.tech.stage = stage;
    /* Guarda de entrada (v5.7): el toque pensado para la sección
       anterior no debe caer en esta. En cruce y bloqueo los primeros
       instantes no cuentan y la aguja arranca tras la guarda, así la
       ventana verde no se acorta. */
    var guardMs = stage === 'bloqueo' ? 350 : stage === 'cruce' ? 180 : 0;
    match.tech.stageStart = now + guardMs;
    match.tech.deadline = match.tech.stageStart + (TECH_DUR[stage] || 1500);
    match.inputGuardUntil = now + guardMs;
    match.combo = 0; match.lastTapAt = 0; match._blockBuzzed = false;
    markHeldStale();
    match.runDeadline = match.tech.deadline;
    var zone = $('meter-zone'), btn = $('throw-btn');
    if (stage === 'frente') {
      $('meter-title').textContent = 'Ritmo de carrera';
      zone.style.left = '62%'; zone.style.width = '28%';
      btn.textContent = '¡TOCA CON RITMO!';
    } else if (stage === 'cruce') {
      $('meter-title').textContent = 'Alternancia del cruce';
      zone.style.left = '55%'; zone.style.width = '45%';
      btn.textContent = '¡CRUZA! IZQUIERDA · DERECHA';
      sfx.whistle(false); buzz(20);
    } else if (stage === 'bloqueo') {
      $('meter-title').textContent = 'Ventana de bloqueo';
      zone.style.left = '62%'; zone.style.width = '20%';
      btn.textContent = '¡BLOQUEA EN VERDE!';
    }
    var flowNow = prevQuality != null ? pushFlow(prevQuality) : null;
    setSection(stage, prevQuality);
    if (flowNow && flowNow.flow >= 3) {
      $('match-message').textContent = flowNow.label + ' · flujo ×' + flowNow.flow;
    }
    if (prevQuality != null && prevQuality >= 0.88) hitstop();
    scheduleRunEnd();
    drawMatchScene(null, now / 1000);
  }
  function advanceTechStage() {
    if (!match || match.phase !== 'power' || !match.tech) return;
    if (match.tech.stage === 'frente') setTechStage('cruce');
    else if (match.tech.stage === 'cruce') setTechStage('bloqueo');
    else if (match.tech.stage === 'bloqueo') finishRun(1);
  }
  /* Ruleta de altura (v6.0): la aguja oscila de arriba a abajo
     sobre las bandas de colores y el verde se mueve con el viento.
     Se fija al soltar un toque/arrastre nuevo o la tecla Espacio;
     el dedo que venía de fases anteriores no la dispara (v5.7). */
  function setupRoulette() {
    match.roulette = JF.heightRoulette(match.wind, {
      division: state.division, modeId: match.modeId, calm: calmVisuals() });
    match.rouletteStart = performance.now() + 320;
    match.rouletteZone = null;
    match.angle = match.roulette.min;
    match.aimOffset = 0;
    var el = $('height-roulette'), track = $('roulette-track');
    if (el && track) {
      var stops = match.roulette.zones.map(function (z) {
        var a = (z.from - match.roulette.min) / (match.roulette.max - match.roulette.min) * 100;
        var b = (z.to - match.roulette.min) / (match.roulette.max - match.roulette.min) * 100;
        var col = state.colorSafe
          ? ({ rojo: '#7a4a21', naranja: '#ff8a3d', amarillo: '#ffd23f', verde: '#2f7fe0' }[z.id] || z.color)
          : z.color;
        return col + ' ' + a.toFixed(1) + '%, ' + col + ' ' + b.toFixed(1) + '%';
      }).join(', ');
      track.style.background = 'linear-gradient(to top, ' + stops + ')';
      var tag = $('roulette-green-tag');
      if (tag) tag.style.bottom = match.roulette.greenCenterPct + '%';
      var windEl = $('roulette-wind');
      if (windEl) windEl.textContent = JF.windRead(match.wind).label + ' · ' + match.roulette.advice;
      el.classList.remove('hidden', 'locked', 'in-green');
    }
    updateRoulette(performance.now());
  }
  function hideRoulette() {
    var el = $('height-roulette');
    if (el) el.classList.add('hidden');
  }
  function currentRouletteAngle(nowMs) {
    if (!match || !match.roulette) return match ? match.angle : 38;
    return JF.rouletteAngleAt((nowMs || performance.now()) - match.rouletteStart, match.roulette);
  }
  function updateRoulette(nowMs) {
    if (!match || match.phase !== 'angle' || !match.roulette) return;
    match.angle = currentRouletteAngle(nowMs);
    var zone = JF.rouletteZoneAt(match.angle, match.roulette);
    var pct = (match.angle - match.roulette.min) /
      (match.roulette.max - match.roulette.min) * 100;
    var needle = $('roulette-needle'), deg = $('roulette-deg'), el = $('height-roulette');
    if (needle) needle.style.bottom = pct + '%';
    if (deg) deg.textContent = Math.round(match.angle) + '°';
    if (el) el.classList.toggle('in-green', zone.id === 'verde');
    if (zone.id === 'verde' && match.rouletteZone !== 'verde') { sfx.rouletteGreen(); buzz(6); }
    match.rouletteZone = zone.id;
    setMeterFill(pct);
    $('meter-needle').style.left = pct + '%';
    $('meter-value').textContent = Math.round(match.angle) + '° · ' + zone.label +
      ' · verde ' + Math.round(match.roulette.greenLow) + '–' +
      Math.round(match.roulette.greenHigh) + '°';
  }
  function setPhase(phase) {
    markHeldStale();
    match.phase = phase;
    match.phaseSince = Date.now();
    match.animating = false;
    match.needle = 0;
    match.needleDir = 1;
    match.drag = null; match.swipe = null;
    var btn = $('throw-btn'), zone = $('meter-zone');
    if (phase === 'power') {
      match.judge = null;
      match.runTaps = []; match.runStart = 0; match.runDeadline = 0; match.power = 0;
      match.angle = JF.windIdealAngle(match.wind); match.aimOffset = 0;
      match.tech = { stage: 'frente', stageStart: 0, deadline: 0,
        frontTaps: [], crossTaps: [], crossSides: [], blockTiming: null, result: null };
      match._runAnim = null; match._camSmooth = null; /* zancada nueva (v5.9) */
      match.flowEvents = []; match.throwFlow = null; clearSwipeTrail();
      hideRoulette();
      match.coachLines = [];
      setMeterFill(0);
      $('meter-needle').style.left = '0%';
      $('meter-title').textContent = 'Ritmo de carrera';
      $('meter-value').textContent = '0 toques';
      zone.style.left = '62%'; zone.style.width = '28%';
      btn.textContent = '¡TOCA CON RITMO!';
      hideSectionQuality();
      setSection('frente');
      if (isDecisiveThrow()) { rivalReact('decisive'); sfx.whistle(false); sfx.heartbeat(); buzz([40, 60, 40]); }
      $('match-message').textContent = (isDecisiveThrow() ? '¡Último lanzamiento!' : '') +
        (match.target ? 'Objetivo: ' + String(match.target).replace('.', ',') + ' m' : '');
    } else if (phase === 'angle') {
      /* v3.3/v5.6: soltar el dedo o la tecla que bloqueó no debe fijar
         la altura de rebote. La guarda solo descarta ese soltar suelto
         (sin arrastre empezado en esta fase); un arrastre nuevo, aunque
         empiece enseguida, siempre cuenta y al soltar fija la altura. */
      match.phaseInputAt = Date.now() + 400;
      setupRoulette();
      var win = { low: match.roulette.greenLow, high: match.roulette.greenHigh };
      $('meter-title').textContent = 'Ruleta de altura';
      zone.style.left = ((win.low - 20) / 32 * 100) + '%';
      zone.style.width = ((win.high - win.low) / 32 * 100) + '%';
      btn.textContent = '¡SUELTA EN EL VERDE!';
      setSection('apunta', match.tech && match.tech.result
        ? JF.blockQuality(match.tech.blockTiming).quality : null);
      $('match-message').textContent = '';
    } else if (phase === 'stability') {
      match.phaseInputAt = Date.now() + 300;
      hideRoulette();
      $('meter-title').textContent = 'Latigazo';
      var idealQ = match.rouletteResult ? match.rouletteResult.quality
        : Math.max(0, 1 - Math.abs(match.angle - JF.windIdealAngle(match.wind)) / 14);
      setSection('suelta', idealQ);
      $('meter-value').textContent = '';
      $('match-message').textContent = '';
      zone.style.left = '44%'; zone.style.width = '12%';
      setMeterFill(0);
      $('meter-needle').style.left = '50%';
      btn.textContent = '¡DESLIZA ARRIBA!';
    }
    btn.disabled = false;
    startNeedle();
    drawMatchScene(null, performance.now() / 1000);
  }
  function finishRun(blockTiming) {
    if (!match || match.phase !== 'power' || match.finished || !match.tech) return;
    if (match.tech.blockTiming == null) {
      match.tech.blockTiming = blockTiming == null ? 1 : blockTiming;
    }
    var base = match.runStart || performance.now();
    var tech = JF.techniqueThrow({
      frontTaps: match.tech.frontTaps.map(function (t) { return t - base; }),
      crossTaps: match.tech.crossTaps.map(function (t) { return t - base; }),
      crossSides: match.tech.crossSides,
      blockTiming: match.tech.blockTiming
    });
    match.tech.result = tech;
    pushFlow(JF.blockFeedback(match.tech.blockTiming).quality);
    if (JF.blockFeedback(match.tech.blockTiming).id === 'clavado') hitstop();
    match.power = tech.power;
    match.attack = tech.attack;
    $('meter-value').textContent = 'Técnica ' + tech.score + '/100 · ' +
      Math.round(tech.power * 100) + '%';
    $('match-message').textContent = 'Técnica ' + tech.score + '/100';
    buzz(25); sfx.steps();
    setPhase('angle');
  }
  /* La carrera también termina por temporizador, no solo por
     requestAnimationFrame: si el navegador pausa la animación (pestaña
     en segundo plano, ahorro de energía), la fase no se queda pillada.
     Si el reloj se desplazó (ocultar la pestaña, confirmar abandono),
     se reprograma para el nuevo final. */
  function scheduleRunEnd() {
    if (!match || match.phase !== 'power' || !match.runStart) return;
    var token = match.token;
    var wait = Math.max(30, match.runDeadline - performance.now() + 40);
    setTimeout(function () {
      if (!match || match.token !== token || match.finished || match.phase !== 'power') return;
      if (match.flow === 'confirm-quit') { scheduleRunEnd(); return; }
      if (performance.now() < match.runDeadline - 30) { scheduleRunEnd(); return; }
      advanceTechStage();
    }, wait);
  }
  function startNeedle() {
    cancelAnimationFrame(rafId);
    function step(now) {
      if (!match || match.finished) return;
      if (match.flow === 'confirm-quit') { rafId = requestAnimationFrame(step); return; }
      noteFrameTime(now);
      if (match.phase === 'power' && match.runStart && match.tech) {
        var left = match.tech.deadline - now;
        var base = match.runStart;
        if (match.tech.stage === 'bloqueo') {
          var bt = Math.max(0, Math.min(1, (now - match.tech.stageStart) / TECH_DUR.bloqueo));
          setMeterFill(bt * 100);
          $('meter-needle').style.left = (bt * 100) + '%';
          $('meter-value').textContent = bt > 0.82 ? '¡TARDE!'
            : bt >= 0.76 ? '¡AL LÍMITE!'
            : bt >= 0.62 ? '¡AHORA! ¡CLAVA!'
            : bt >= 0.48 ? 'Prepárate…' : 'Espera la verde…';
          if (bt >= 0.62 && !match._blockBuzzed) {
            match._blockBuzzed = true; buzz(14); sfx.rouletteGreen();
          }
        } else if (match.tech.stage === 'cruce') {
          var cross = JF.crossoverQuality(
            match.tech.crossTaps.map(function (t) { return t - base; }), match.tech.crossSides);
          setMeterFill(cross.quality * 100);
          $('meter-needle').style.left = (cross.quality * 100) + '%';
          $('meter-value').textContent = cross.taps + ' cruces · alternancia ' +
            Math.round(cross.alternation * 100) + '% · ' + cross.cadenceLabel +
            (match.combo >= 3 ? ' · Combo ×' + match.combo : '');
        } else {
          var front = JF.frontRunQuality(match.tech.frontTaps.map(function (t) { return t - base; }));
          setMeterFill(front.quality * 100);
          $('meter-needle').style.left = (front.quality * 100) + '%';
          $('meter-value').textContent = front.taps + ' toques · ritmo ' +
            Math.round(front.rhythm * 100) + '% · ' + front.cadenceLabel +
            (match.combo >= 3 ? ' · Combo ×' + match.combo : '');
        }
        drawMatchScene(null, now / 1000);
        if (left <= 0) { advanceTechStage(); if (!match || match.phase !== 'power') return; }
      } else if (match.phase === 'angle') {
        updateRoulette(now);
        drawMatchScene(null, now / 1000);
      }
      rafId = requestAnimationFrame(step);
    }
    rafId = requestAnimationFrame(step);
  }
  /* Nuevo gesto (v2.7): tocar para correr, arrastrar para apuntar y
     deslizar para soltar. Vale en la escena y en el botón grande; con
     teclado: Espacio toca/fija y las flechas apuntan. */
  function pressDown(e) {
    if (!match || match.animating || match.finished || (match.flow && match.flow !== 'playing')) return;
    /* El VS tapa la pantalla (v6.2): tocar a ciegas no arranca la carrera. */
    var vsEl = $('vs-splash');
    if (vsEl && !vsEl.classList.contains('hidden') && !vsEl.classList.contains('vs-out')) return;
    if (isStalePointer(e)) { showInputHint('Suelta y toca de nuevo'); return; }
    if (e && e.code && match.heldKeys && match.heldKeys[e.code]) {
      showInputHint('Suelta la tecla y pulsa de nuevo'); return;
    }
    /* Un solo puntero manda (v5.6): el segundo dedo no roba el gesto
       ni su soltar puede fijar la altura del primero. */
    if (e && e.pointerId != null) {
      if (match.activePointerId != null && match.activePointerId !== e.pointerId) return;
      match.activePointerId = e.pointerId;
    }
    if (e && e.code === 'Space') {
      match.spaceDownPhase = match.phase;
      match.spaceDownAt = performance.now();
    }
    if (e && e.preventDefault) e.preventDefault();
    var now = performance.now();
    var x = e && e.clientX != null ? e.clientX : 0;
    var y = e && e.clientY != null ? e.clientY : 0;
    if (match.phase === 'power' && match.tech) {
      if (match.inputGuardUntil && now < match.inputGuardUntil &&
          (match.tech.stage === 'cruce' || match.tech.stage === 'bloqueo')) {
        /* Toque de la sección anterior: no cuenta aquí. Suelta y toca. */
        showInputHint(match.tech.stage === 'bloqueo'
          ? '¡Espera la verde! Suelta y toca' : 'Suelta y cruza de nuevo');
        return;
      }
      hideInputHint();
      if (!match.runStart) {
        match.runStart = now;
        match.tech.stageStart = now;
        match.tech.deadline = now + TECH_DUR.frente;
        match.runDeadline = match.tech.deadline;
        sfx.charge();
        scheduleRunEnd();
      }
      match.charging = true;
      if (match.tech.stage === 'bloqueo') {
        var bt2 = Math.max(0, Math.min(1, (now - match.tech.stageStart) / TECH_DUR.bloqueo));
        match.tech.blockTiming = bt2;
        sfx.blockHit();
        buzz(bt2 >= 0.62 && bt2 <= 0.82 ? [25, 30, 25] : 40);
        var bf = JF.blockFeedback(bt2);
        $('match-message').textContent = bf.label +
          (bf.id === 'limite' ? ' Transferencia máxima, rozando la línea.'
            : bf.id === 'clavado' ? ' Transferencia perfecta.'
            : bf.id === 'seguro' ? ' Sin riesgo, un pelín pronto.' : '');
        finishRun(bt2);
        return;
      }
      match.runTaps.push(now);
      /* Ritmo en vivo (v7.0): cada apoyo se juzga contra la cadencia. */
      var beatTarget = match.tech.stage === 'cruce'
        ? JF.CADENCE_TARGET_MS.cruce : JF.CADENCE_TARGET_MS.frente;
      var beat = JF.tapBeat(match.lastTapAt ? now - match.lastTapAt : 0, beatTarget);
      /* Rejilla de pulso (v7.1): si el intervalo falló pero caes en
         el pulso de la sección, cuenta como en ritmo. */
      var grid = JF.beatGrid(now - (match.tech.stageStart || now), beatTarget);
      if (!beat.combo && (grid.rating === 'perfecto' || grid.rating === 'bien') &&
          match.lastTapAt) {
        beat = { rating: grid.rating, label: grid.label, score: grid.score, combo: true };
      }
      match.lastTapAt = now;
      match.combo = beat.combo ? (match.combo || 0) + 1 : 0;
      showTapFeedback(beat, match.combo);
      sfx.tapBeat(beat.rating, match.combo);
      if (match.combo === 6) { sfx.crowdSwell(); buzz([14, 30, 14]); }
      /* El toque se siente en la zancada (v5.9): impulso breve que
         sube cadencia y velocidad; repetir lado cruzando, tropiezo. */
      if (match._runAnim) match._runAnim.impulse = 1;
      if (match.tech.stage === 'frente') {
        match.tech.frontTaps.push(now);
        if (match.tech.frontTaps.length >= 12) { setTechStage('cruce'); return; }
      } else if (match.tech.stage === 'cruce') {
        var side;
        if (e && e.code === 'ArrowLeft') side = -1;
        else if (e && e.code === 'ArrowRight') side = 1;
        else if (e && e.code === 'Space') {
          var last = match.tech.crossSides[match.tech.crossSides.length - 1];
          side = last === -1 ? 1 : -1;
        } else {
          var rect = $('match').getBoundingClientRect();
          side = x < rect.left + rect.width / 2 ? -1 : 1;
        }
        if (match.tech.crossSides.length &&
            match.tech.crossSides[match.tech.crossSides.length - 1] === side) {
          if (match._runAnim) match._runAnim.stumble = 1;
          match.combo = 0;
          showTapFeedback({ rating: 'pronto', label: '¡Mismo lado! Alterna' }, 0);
          buzz(30);
        }
        match.tech.crossTaps.push(now);
        match.tech.crossSides.push(side);
        if (match.tech.crossTaps.length >= 8) { setTechStage('bloqueo'); return; }
      }
      sfx.steps(); buzz(8);
      drawMatchScene(null, now / 1000);
    } else if (match.phase === 'angle') {
      hideInputHint();
      /* Sin guarda al bajar (v5.6): antes, empezar a arrastrar en los
         400 ms tras el bloqueo se ignoraba y al soltar no pasaba nada.
         El rebote que hay que evitar es el soltar sin arrastre nuevo. */
      match.drag = { x: x, y: y, lastX: x, lastY: y, angle: match.angle,
        offset: match.aimOffset, pointerId: e && e.pointerId != null ? e.pointerId : null,
        startedAt: now };
    } else if (match.phase === 'stability') {
      hideInputHint();
      match.swipe = { x: x, y: y, lastX: x, lastY: y, t: now,
        pointerId: e && e.pointerId != null ? e.pointerId : null,
        points: [{ x: x, y: y, t: now }] };
    }
  }
  function pressMove(e) {
    if (!match || match.animating || match.finished || (match.flow && match.flow !== 'playing')) return;
    if (isStalePointer(e)) return; /* dedo de la fase anterior: no apunta ni desliza */
    if (e && e.pointerId != null && match.activePointerId != null &&
        match.activePointerId !== e.pointerId) return;
    var x = e && e.clientX != null ? e.clientX : 0;
    var y = e && e.clientY != null ? e.clientY : 0;
    if (match.phase === 'angle' && match.drag) {
      /* Ruleta (v6.0): arrastrar no apunta, la aguja sigue oscilando
         y se fija al soltar. Solo se recuerda el dedo. */
      if (e && e.preventDefault) e.preventDefault();
      match.drag.lastX = x; match.drag.lastY = y;
    } else if (match.phase === 'stability' && match.swipe) {
      if (e && e.preventDefault) e.preventDefault();
      match.swipe.lastX = x; match.swipe.lastY = y;
      match.swipe.points.push({ x: x, y: y, t: performance.now() });
      /* Guía de suelta en vivo (v7.1): estela del dedo y lectura
         de dirección/recorrido/velocidad mientras deslizas. */
      drawSwipeTrail(match.swipe.points);
      var guide = JF.releaseGuide(match.swipe.points);
      var swDx = x - match.swipe.x;
      setMeterFill(guide.progress * 100);
      $('meter-needle').style.left = Math.max(0, Math.min(100,
        50 + swDx / 2.4)) + '%';
      $('meter-value').textContent = guide.label;
      $('throw-btn').textContent = guide.state === 'listo' ? '¡SUELTA YA!'
        : guide.state === 'torcido' ? '¡RECTO!' : '¡DESLIZA ARRIBA!';
    }
  }
  /* Fijar la altura (v5.6): idempotente y sin condiciones de distancia.
     Vale soltar tras arrastrar mucho, poco o nada (un toque fija la
     altura que se ve), soltar fuera del botón/panel, que el sistema
     cancele el puntero o perder la captura: nunca se queda pillado. */
  function finalizeAngle(e) {
    if (!match || match.phase !== 'angle' || match.finished) return false;
    /* La aguja aún no arrancó (v6.2): no fijar el 20° de nacimiento. */
    if (match.rouletteStart && performance.now() < match.rouletteStart) return false;
    /* Se para la aguja donde está en el instante de soltar, no en
       el último fotograma dibujado: precisión de ruleta de verdad. */
    match.angle = currentRouletteAngle(performance.now());
    match.aimOffset = 0;
    match.rouletteResult = JF.rouletteQuality(match.angle, match.wind, {
      division: state.division, modeId: match.modeId, calm: calmVisuals() });
    match.drag = null;
    match.activePointerId = null;
    match.spaceDownPhase = null;
    var el = $('height-roulette');
    if (el) el.classList.add('locked');
    sfx.rouletteHit(match.rouletteResult.zone);
    buzz(match.rouletteResult.zone === 'verde' ? [25, 35, 25]
      : match.rouletteResult.zone === 'rojo' ? 55 : 18);
    pushFlow(match.rouletteResult.quality);
    if (match.rouletteResult.quality >= 0.97) {
      match.perfectRoulette = true;
      sfx.crowdSwell(); hitstop();
    }
    $('match-message').textContent = match.rouletteResult.quality >= 0.97
      ? '¡PERFECTA! ' + Math.round(match.angle) + '° en el centro del verde'
      : match.rouletteResult.zone === 'verde'
      ? '¡En el verde! ' + Math.round(match.angle) + '°'
      : match.rouletteResult.label + ' · ' + Math.round(match.angle) + '° (verde ' +
        Math.round(match.rouletteResult.greenLow) + '–' +
        Math.round(match.rouletteResult.greenHigh) + '°)';
    setPhase('stability');
    return true;
  }
  function pressUp(e) {
    if (!match || match.animating || match.finished || (match.flow && match.flow !== 'playing')) return;
    if (isStalePointer(e)) { releaseHeldPointer(e); return; }
    if (e && e.code && match.heldKeys && match.heldKeys[e.code]) {
      delete match.heldKeys[e.code];
      if (!anyStaleHeld()) hideInputHint();
      return;
    }
    if (e && e.pointerId != null && match.activePointerId != null &&
        match.activePointerId !== e.pointerId) return;
    if (e && e.preventDefault) e.preventDefault();
    var now = performance.now();
    var x = e && e.clientX != null ? e.clientX : 0;
    var y = e && e.clientY != null ? e.clientY : 0;
    if (match.phase === 'power') {
      /* Cada toque cuenta al bajar; soltar no hace nada en la carrera. */
      match.activePointerId = null;
      if (e && e.code === 'Space') match.spaceDownPhase = null;
      return;
    } else if (match.phase === 'angle') {
      /* Solo fija quien empezó el gesto en esta fase: levantar el dedo
         o la tecla del bloqueo (sin arrastre nuevo) no salta el apuntado,
         pero cualquier arrastre o toque nuevo fija al soltar, sea
         corto, largo, rápido o fuera de la escena. */
      var fromKeyboard = e && e.code === 'Space' && match.spaceDownPhase === 'angle';
      if (!match.drag && !fromKeyboard) {
        match.activePointerId = null;
        if (e && e.code === 'Space') match.spaceDownPhase = null;
        return;
      }
      finalizeAngle(e);
    } else if (match.phase === 'stability') {
      var sw = match.swipe;
      var spaceHere = e && e.code === 'Space' && match.spaceDownPhase === 'stability';
      if (!sw && !spaceHere) {
        match.activePointerId = null;
        if (e && e.code === 'Space') match.spaceDownPhase = null;
        return;
      }
      match.swipe = null;
      match.activePointerId = null;
      match.spaceDownPhase = null;
      clearSwipeTrail();
      if (sw && !(e && e.code === 'Space') && (e.clientY != null)) {
        /* Suelta por trayectoria (v7.0): velocidad punta, rectitud
           real del camino y latigazo al final del gesto. */
        var relPts = (sw.points || []).concat([{ x: x, y: y, t: now }]);
        var rel = JF.releaseQuality(relPts);
        match.stability = rel.stability;
        match.releaseLabel = rel.label;
        $('match-message').textContent = rel.label;
        var flowEnd = pushFlow(rel.stability);
        if (rel.stability >= 0.92) hitstop();
        showTapFeedback({ rating: rel.stability >= 0.88 ? 'perfecto'
          : rel.stability >= 0.72 ? 'bien' : 'pronto',
          label: rel.label + (flowEnd && flowEnd.flow >= 5 ? ' · ' + flowEnd.label : '') }, 0);
      } else {
        /* Teclado con carga (v7.0): mantén Espacio un instante y
           suelta en el punto dulce; ni toque seco ni carga eterna. */
        var heldMs = match.spaceDownAt ? now - match.spaceDownAt : 260;
        var charge = Math.exp(-Math.pow(Math.log(Math.max(40, heldMs) / 300), 2) / 0.72);
        match.stability = Math.round((0.62 + charge * 0.32) * 1000) / 1000;
        match.releaseLabel = charge >= 0.85 ? '¡Latigazo perfecto!'
          : charge >= 0.55 ? 'Suelta limpia' : 'Carga fuera de punto';
        $('match-message').textContent = match.releaseLabel;
      }
      if (!state.tutorial3dDone) {
        state.tutorial3dDone = true; save(); tutorialHint(null);
      }
      doThrow();
    }
  }
  function doThrow() {
    if (!match || match.animating || match.finished || match.phase !== 'stability') return;
    match.phase = 'flight';
    match.phaseSince = Date.now();
    setSection('vuelo');
    $('throw-btn').textContent = '¡Vuela!';
    match.animating = true;
    $('throw-btn').disabled = true;
    cancelAnimationFrame(rafId);
    var stats = JF.teamStats(state);
    /* Falta de línea: cargar de más con poco control la arriesga. */
    var foulRisk = (match.power > 0.92
      ? (match.power - 0.92) * 6 * (1 - Math.min(0.8, stats.control / 180)) : 0) +
      (match.tech && match.tech.result ? match.tech.result.foulRisk * 0.55 : 0);
    foulRisk *= (match.venue ? match.venue.foulMult : 1);
    var foulLine = Math.random() < foulRisk;
    var result = JF.simulateThrow({
      power: match.power, angle: match.angle, stability: match.stability,
      wind: match.wind, stats: stats, foulLine: foulLine, attack: match.attack
    });
    result.wind = match.wind;
    result.chosenAngle = match.angle;
    if (match.tech && match.tech.result) {
      result.tech = match.tech.result;
      result.techGrade = JF.techniqueGrade(match.tech.result.score).grade;
    }
    match.coachLines = JF.coachFeedback(match.tech ? match.tech.result : null, result, match.wind);
    match.lastReview = JF.throwReview(match.tech ? match.tech.result : null, result, match.wind, match.angle);
    match.lastCoach = match.coachLines.join(' ');
    sfx.throwIt(); buzz(18);
    var flightSettled = false;
    var flightToken = match.token;
    match.flightDone = function () {
      /* v6.2: un vuelo abandonado no se inyecta en el partido siguiente. */
      if (flightSettled || !match || match.token !== flightToken || match.finished) return;
      flightSettled = true;
      match.flightDone = null;
      try { onFlightDone(); } catch (err) {
        /* Pase lo que pase, el partido sigue: nunca pillado en la suelta. */
        match.animating = false;
        matchTimeout(rivalTurn, 400);
      }
    };
    animateFlight(result, match.flightDone);
    function onFlightDone() {
      /* Juez del pasillo (v5.7): levanta el banderín blanco si vale
         y el rojo si es nulo, con silbato y vibración acordes. */
      match.judge = { foul: !!result.foul, at: performance.now(), who: 'you' };
      if (result.foul) buzz([90, 50, 90]); else { sfx.whistle(false); buzz([25, 40, 25]); }
      announce(result.foul ? 'Juez: banderín rojo, lanzamiento nulo.'
        : 'Juez: banderín blanco, lanzamiento válido.');
      drawMatchScene({ x: result.rawDistance || result.distance || 0, y: 0,
        landed: true, foul: result.foul }, performance.now() / 1000);
      var bestBefore = bestOf(match.you);
      var rivalBest = bestOf(match.rivalThrows);
      match.you.push(result);
      if (!match.windLog) match.windLog = [];
      match.windLog.push(result.wind);
      if (!result.foul && (!match.bestResult || result.distance > match.bestResult.distance)) {
        match.bestResult = result;
        /* Fantasma (v4.1): la trayectoria de tu mejor tiro se queda
           como referencia visual en los siguientes vuelos. */
        if (result.points && result.points.length > 2) {
          match.ghostPoints = result.points.slice();
        }
      }
      match.excitement = JF.crowdReaction({ distance: result.distance, record: state.record, foul: result.foul, decisive: isDecisiveThrow() }).level;
      match.crowd = match.excitement;
      rivalReact(result.foul ? 'youFoul'
        : result.distance >= Math.max(55, rivalBest) ? 'youBig'
        : rivalBest > 0 && rivalBest - result.distance <= 2 ? 'youClose' : 'youSmall');
      if (!result.foul && result.distance >= 65) confetti(70);
      if (result.techGrade) sfx.grade(result.techGrade);
      state.throws += 1; bumpMission('throws', 1);
      var isRecord = !result.foul && result.distance > state.record && state.record > 0;
      /* Comentario en vivo (v2.8): qué ha pasado y cómo queda el partido. */
      var comment = JF.throwCommentary({
        distance: result.distance, foul: result.foul, isRecord: isRecord,
        modeId: match.modeId, target: match.target,
        rivalBest: rivalBest, bestBefore: bestBefore
      });
      $('match-message').textContent = (result.foul ? '✖ ' : '') + comment.headline +
        (comment.detail ? ' ' + comment.detail : '') +
        (match.lastReview
          ? ' Revisión: ' + match.lastReview.headline + ' ' + match.lastReview.correction : '') +
        (match.coachLines && match.coachLines.length
          ? ' Entrenador: ' + match.coachLines.join(' ') : '');
      if (result.foul) {
        state.fouls += 1; sfx.gasp(); sfx.foul(); buzz([80, 40, 80]);
      } else {
        sfx.land(result.distance >= 65 || isRecord);
        if (result.distance > state.record) state.record = result.distance;
        if (result.distance >= 65) sfx.gasp();
        sfx.cheer(JF.crowdReaction({ distance: result.distance, record: state.record, decisive: isDecisiveThrow() }).big || isRecord);
        if (isRecord) { confetti(160); buzz([30, 50, 30, 50, 90]); }
        else buzz(25);
        if (result.distance > 55) { bumpMission('big55', 1); JF.recordPassActivity(state, 'big55', 1); }
        if (result.distance > 65) bumpMission('big65', 1);
      }
      save(); updateScore();
      matchTimeout(rivalTurn, 1100);
    }
  }
  function rivalTurn() {
    if (!match || match.finished) return;
    match.judge = null;
    match.phase = 'rival';
    match.phaseSince = Date.now();
    match.animating = true;
    /* v3.3: el rival lanza de verdad en pantalla, no aparece la
       jabalina de la nada: su sección, su carrera de frente, sus
       pasos cruzados y su bloqueo antes del vuelo. */
    setSection('rival');
    hideSectionQuality();
    $('throw-btn').textContent = 'Turno del rival';
    $('match-message').textContent = match.rival.name + ' coge carrerilla…';
    match.rivalPose = 'frente'; match.rivalRunProgress = 0;
    sfx.crowdSwell();
    drawMatchScene(null, performance.now() / 1000, 'rival');
    var rivalSettled = false;
    var rivalToken = match.token;
    match.rivalDone = function () {
      if (rivalSettled || !match || match.token !== rivalToken || match.finished) return;
      rivalSettled = true;
      match.rivalDone = null;
      try { onRivalDone(); } catch (err) {
        match.animating = false;
        matchTimeout(function () {
          if (match.round >= match.throwsTotal) finishMatch();
          else { match.wind = newWind(); updateScore(); setPhase('power'); drawMatchScene(null, 0); }
        }, 400);
      }
    };
    /* El rival también lanza en pantalla: primero su carrera completa
       (frente, cruzando, bloqueo) y luego el arco hasta su marca.
       Todo con temporizadores del partido: si abandonas, no resucita,
       y el watchdog sigue cubriendo el turno entero. */
    var preview = JF.aiThrow(match.rival, null, match.round, match.throwsTotal);
    /* En Diana el ajuste se hace antes de animar: la trayectoria que
       ves clava donde luego dice el marcador, sin saltos. */
    if (match.modeId === 'diana' && !preview.foul) {
      preview.distance = Math.round((preview.distance * 0.45 + match.target * 0.55 +
        (Math.random() - 0.5) * 6) * 100) / 100;
    }
    preview.wind = match.wind;
    preview.rawDistance = preview.distance;
    preview.flightTime = 2;
    if (!preview.foul && preview.distance > 5) {
      var previewPts = [], previewPeak = Math.max(6.5, preview.distance * 0.2);
      for (var pi = 0; pi <= 40; pi++) {
        var pf = pi / 40;
        previewPts.push({ x: preview.distance * pf,
          y: Math.max(0, 1.9 + previewPeak * 4 * pf * (1 - pf)), t: pf * 2 });
      }
      preview.points = previewPts;
      preview.apex = Math.round((1.9 + previewPeak) * 10) / 10;
    }
    match._rivalPreview = preview;
    var runupMs = reducedMotion.matches ? 120 : 1050;
    var runupStart = performance.now();
    (function rivalRunup(now) {
      if (!match || match.finished || match.phase !== 'rival' || rivalSettled) return;
      var p = Math.max(0, Math.min(1, (now - runupStart) / runupMs));
      match.rivalRunProgress = p;
      match.rivalPose = p < 0.48 ? 'frente' : p < 0.86 ? 'cruce' : 'bloqueo';
      if (p >= 0.86 && !match._rivalBlocked) {
        match._rivalBlocked = true; sfx.blockHit(); buzz(12);
        $('match-message').textContent = match.rival.name + ' bloquea y… ¡suelta!';
      }
      drawMatchScene(null, now / 1000, 'rival');
      if (p < 1) requestAnimationFrame(rivalRunup);
    })(runupStart);
    matchTimeout(function () {
      match._rivalBlocked = false;
      if (!preview.foul && preview.distance > 5) {
        sfx.throwIt();
        animateFlight(preview,
          function () { matchTimeout(match.rivalDone, 250); }, 0, 'rival');
        /* Red de seguridad extra: si la animación no volviera, el
           watchdog (complete-rival) y este temporizador fuerzan el turno. */
        matchTimeout(match.rivalDone,
          JF.flightPresentation(preview, { rival: true }).durationMs + 1600);
      } else {
        matchTimeout(match.rivalDone, 500);
      }
    }, runupMs + 60);
    function onRivalDone() {
      var t = match._rivalPreview || JF.aiThrow(match.rival, null, match.round, match.throwsTotal);
      match.judge = { foul: !!t.foul, at: performance.now(), who: 'rival' };
      if (t.foul) buzz([70, 40, 70]); else sfx.whistle(false);
      announce(t.foul ? 'Juez: banderín rojo para el rival, nulo.'
        : 'Juez: banderín blanco para el rival, válido.');
      match._rivalPreview = null;
      match.rivalThrows.push(t);
      if (t.foul) { sfx.gasp(); sfx.foul(); rivalReact('rivalFoul');
        $('match-message').textContent = '✖ ' + match.rival.name + ' hace falta.' +
          (match.round + 1 >= match.throwsTotal ? '' : ' Tu turno.'); }
      else {
        sfx.land(t.distance >= 75);
        match.excitement = JF.crowdReaction({ distance: t.distance }).level; match.crowd = match.excitement;
        var yourBest = bestOf(match.you), rivalBestNow = bestOf(match.rivalThrows);
        if (t.distance >= 60) sfx.cheer(t.distance >= 75);
        rivalReact(t.distance >= 65 ? 'rivalBig'
          : rivalBestNow > yourBest ? 'rivalLead'
          : yourBest - rivalBestNow >= 5 ? 'rivalBehind' : 'rivalBig');
        $('match-message').textContent = match.rival.name + ': ' + fmtM(t.distance) +
          (match.modeId === 'diana' ? '.'
            : rivalBestNow > yourBest
              ? ' Va por delante por ' + fmtM(rivalBestNow - yourBest) + '.'
              : yourBest > rivalBestNow
                ? ' Sigues por delante por ' + fmtM(yourBest - rivalBestNow) + '.'
                : ' Empate a ' + fmtM(yourBest) + '.');
      }
      match.round += 1;
      match.animating = false;
      updateScore();
      /* Corte de mejora (v5.1): en la serie completa, tras el tercer
         tiro de cada uno la final respira como en la pista: lectura
         del corte, grada arriba y tres tiros más por delante. */
      var isCut = match.modeId === 'serie' && match.round === 3 && !match.cutShown;
      if (isCut) {
        match.cutShown = true;
        var cut = JF.serieCut(match.you, match.rivalThrows);
        match.excitement = Math.max(match.excitement || 0, 0.75);
        match.crowd = match.excitement;
        $('match-message').textContent = cut.headline + '. ' + cut.detail;
        sfx.whistle(true); sfx.cheer(true); buzz([30, 40, 30]);
        announce(cut.headline + '. ' + cut.detail);
      }
      matchTimeout(function () {
        if (match.round >= match.throwsTotal) finishMatch();
        else { match.wind = newWind(); updateScore(); setPhase('power'); drawMatchScene(null, 0); }
      }, isCut ? 2100 : 1100);
    }
  }
  function finishMatch() {
    if (!match || match.finished) return;
    match.finished = true;
    match.phase = 'done';
    /* Flujo v2.8: de jugando (o de la confirmación de abandono) se pasa
       siempre al resultado dentro del partido. Abandonar desaparece. */
    setMatchFlow('finish');
    $('quit-confirm').classList.add('hidden');
    $('match').classList.add('finished');
    $('quit-match').classList.add('hidden');
    tutorialHint(null);
    clearMatchTimers();
    cancelAnimationFrame(rafId);
    var coinsBefore = state.coins;
    var summary = JF.matchSummary(match.you, match.rivalThrows, match.modeId, match.target);
    var you = summary.you.best, them = summary.rival.best;
    var youScore = summary.you.score, themScore = summary.rival.score;
    var div = JF.DIVISIONS[state.division];
    var venueMult = match.venue ? match.venue.rewardMult : 1;
    state.matches += 1;
    JF.recordPassActivity(state, 'matches', 1);
    var clean = match.you.every(function (t) { return !t.foul; });
    if (clean) bumpMission('clean', 1);
    var title, body, coins, trophies = 0;
    var eventMult = match.event ? match.event.rewardMult : 1;
    if (youScore > themScore) {
      coins = Math.round(div.reward * match.mode.rewardMult * eventMult * venueMult); trophies = div.trophies;
      state.wins += 1; bumpMission('wins', 1);
      state.streak += 1; state.bestStreak = Math.max(state.bestStreak, state.streak);
      title = 'Victoria';
      body = match.modeId === 'diana'
        ? 'Objetivo <b>' + String(match.target).replace('.', ',') + ' m</b>: tu tiro más cercano fue <b>' +
          fmtM(match.you.reduce(function (a, t) {
            return JF.dianaScore(t.foul ? 0 : t.distance, match.target) >
              JF.dianaScore(a.foul ? 0 : a.distance, match.target) ? t : a;
          }).distance) + '</b> y el de ' + esc(match.rival.name) + ' se pasó o se quedó más lejos.'
        : 'Tu mejor tiro: <b>' + fmtM(you) + '</b> contra ' + fmtM(them) + ' de ' + esc(match.rival.name) + '.';
      sfx.win();
    } else if (youScore === themScore) {
      coins = Math.round(div.reward * match.mode.rewardMult * eventMult * venueMult / 2);
      title = 'Empate';
      body = 'Los dos en <b>' + fmtM(you) + '</b>. ¡Qué igualdad!';
    } else {
      coins = Math.round(div.reward * match.mode.rewardMult * eventMult * venueMult * 0.3);
      state.streak = 0;
      title = 'Derrota';
      body = esc(match.rival.name) + ' gana con <b>' + fmtM(them) + '</b> contra tu ' + fmtM(you) +
        '. Mejora tus cartas y vuelve a por él.';
      sfx.foul();
    }
    if (youScore > themScore) {
      JF.recordPassActivity(state, 'wins', 1);
      if (match.venue) {
        if (!state.venueWins) state.venueWins = {};
        state.venueWins[match.venue.id] = (state.venueWins[match.venue.id] || 0) + 1;
      }
      state.modeWins[match.modeId] = (state.modeWins[match.modeId] || 0) + 1;
      /* Reto anclado a su día (v6.3): si el partido cruza medianoche,
         cobras el reto que empezaste sin marcar hecho el de hoy. */
      if (match.daily && state.dailyDoneDay !== match.dailyDay) {
        if (match.dailyDay === JF.dayKey()) state.dailyDoneDay = match.dailyDay;
        coins += match.daily.bonus;
        body += '<br><br><b>¡Reto del día completado!</b> +' + match.daily.bonus + ' monedas extra.';
      }
    }
    if (match.event) {
      /* Evento anclado a su semana (v6.3), igual que el reto a su día. */
      var esNow = JF.recordEventResultForWeek(state, youScore > themScore, match.event.week);
      if (youScore > themScore) JF.recordPassActivity(state, 'eventWins', 1);
      body += '<br><br><b>' + esc(match.event.name) + ':</b> ' +
        Math.min(esNow.wins, match.event.goalWins) + '/' + match.event.goalWins +
        ' victorias esta semana' + (youScore > themScore ? ' (premio +50 % incluido).' : '.');
      var evReward = JF.claimEventRewardForWeek(state, match.event.week, match.event.coinReward);
      if (evReward.ok) {
        body += '<br><b>¡Premio del evento!</b> +' + fmt(evReward.coins) + ' monedas' +
          (evReward.legendId ? ' y <b>' + esc(JF.CARD_BY_ID[evReward.legendId].name) + '</b>' : '') + '.';
        setTimeout(function () { confetti(220); sfx.rare(); }, 350);
      }
    }
    state.coins += coins;
    var techSummaryEarly = JF.techniqueSummary(match.you);
    JF.recordMatch(state, {
      day: JF.dayKey(), modeId: match.modeId, rival: match.rival.name,
      venueId: match.venue ? match.venue.id : 'barrio',
      you: you, them: them,
      result: youScore > themScore ? 'win' : youScore === themScore ? 'draw' : 'loss',
      throws: match.you.map(function (t) { return t.foul ? 0 : t.distance; }),
      techScore: techSummaryEarly ? techSummaryEarly.average : null,
      techGrade: techSummaryEarly ? techSummaryEarly.grade.grade : '',
      techPhases: techSummaryEarly ? techSummaryEarly.phases.reduce(function (acc, ph) {
        acc[ph.id] = ph.pct; return acc;
      }, {}) : null,
      winds: match.windLog || [],
      wind: JF.windSeriesSummary(match.windLog) ? JF.windSeriesSummary(match.windLog).average : match.wind
    });
    var oldDivision = state.division;
    var trophyOutcome = JF.trophyResult(state.trophies,
      youScore > themScore ? trophies
        : youScore < themScore ? JF.trophyDelta(state.division, 'loss') : 0);
    var trophyLoss = trophyOutcome.lost;
    state.trophies = trophyOutcome.after;
    state.division = JF.divisionForTrophies(state.trophies);
    var promoted = state.division > oldDivision;
    if (promoted) {
      var bonus = 300 + state.division * 150;
      state.coins += bonus;
      body += '<br><br><b>Ascenso a ' + esc(JF.DIVISIONS[state.division].name) + '.</b> Bonus de ' + bonus + ' monedas.';
      var newVenue = JF.VENUES.filter(function (v) {
        return v.unlockDivision === state.division;
      })[0];
      if (newVenue) {
        body += '<br>Nuevo estadio desbloqueado: <b>' + esc(newVenue.name) + '</b>.';
      }
    }
    var arenaNow = JF.currentArena(state);
    if (arenaNow > (match.arenaBefore || 0)) {
      var freshCards = [];
      for (var av = (match.arenaBefore || 0) + 1; av <= arenaNow; av++) {
        freshCards = freshCards.concat(JF.cardsUnlockedAt(av));
      }
      body += '<br><br><b>¡Nuevas cartas en ' + esc(JF.VENUES[arenaNow].name) + '!</b> ' +
        freshCards.length + ' cartas nuevas ya salen en tus sobres: ' +
        freshCards.slice(0, 4).map(function (c) { return esc(c.name); }).join(', ') +
        (freshCards.length > 4 ? ' y más…' : '') + '.';
      setTimeout(function () { confetti(240); sfx.rare(); buzz([40, 60, 40, 60, 120]); }, 500);
    }
    var prestigeNow = JF.prestigeForTrophies(state.trophies);
    if (prestigeNow > (match.prestigeBefore || 0)) {
      var prestigeBonus = 2000 + prestigeNow * 500;
      state.coins += prestigeBonus;
      body += '<br><br><b>Prestigio ' + prestigeNow + '.</b> Bonus de ' + fmt(prestigeBonus) + ' monedas.';
    }
    var passClaimableNow = JF.passClaimable(state);
    if (passClaimableNow) {
      body += '<br><br>Tienes ' + passClaimableNow + ' recompensa' +
        (passClaimableNow > 1 ? 's' : '') + ' del pase por cobrar.';
    }
    var freshAch = JF.checkAchievements(state);
    if (freshAch.length) {
      body += '<br><br><b>Logro' + (freshAch.length > 1 ? 's' : '') + ':</b> ' +
        freshAch.map(function (a) { return esc(a.name) + ' (+' + a.reward + ' monedas)'; }).join(' · ');
    }
    if (youScore > themScore) buzz([30, 50, 30, 50, 90]);
    save();
    rival = JF.makeRival(state.division);
    /* Resultado dentro del partido (v2.8): banner, tabla de tiros,
       recompensas con conteo y barra de liga. Los botones de salida son
       fijos en index.html (Jugar otra partida / Volver a Inicio /
       Repetición) y quedan siempre a la vista, sin depender de
       Abandonar, que ya ni se enseña. */
    var totalCoins = Math.max(0, state.coins - coinsBefore);
    var endPool = RIVAL_REACT[summary.outcome === 'win' ? 'endLoss'
      : summary.outcome === 'loss' ? 'endWin' : 'endDraw'];
    var endPhrase = endPool[Math.floor(Math.random() * endPool.length)];
    var lpNow = JF.leagueProgress(state.trophies);
    function throwCell(t, isBest) {
      if (!t) return '<td class="muted">—</td>';
      var techChip = t.techGrade
        ? ' <span class="tech-grade grade-' + t.techGrade.toLowerCase() +
          '" title="Nota técnica ' + (t.tech ? t.tech.score : '') + '/100">' +
          t.techGrade + '</span>' : '';
      if (t.foul) return '<td class="foul-cell">✖ Falta' + techChip + '</td>';
      return '<td' + (isBest ? ' class="best-cell"' : '') + '>' +
        (isBest ? '★ ' : '') + fmtM(t.distance) + techChip + '</td>';
    }
    var techSummary = techSummaryEarly;
    var techSummaryHtml = techSummary
      ? '<div class="tech-summary"><span class="tech-grade grade-' +
        techSummary.grade.grade.toLowerCase() + ' big">' + techSummary.grade.grade + '</span>' +
        '<div><b>' + esc(techSummary.grade.label) + '</b> · media ' +
        techSummary.average + '/100<br><span class="muted">Tu fuerte: ' +
        esc(techSummary.strongest.name) + ' · A entrenar: ' +
        esc(techSummary.weakest.name) + '</span></div></div>' : '';
    var recap = JF.matchRecap(match.you, match.rivalThrows, match.modeId, summary.outcome);
    var recapHtml = recap ? '<div class="match-recap" role="group" aria-label="Resumen del partido: ' +
      esc(recap.headline) + ' ' + esc(recap.advice) + '">' +
      '<div class="recap-head"><b>' + esc(recap.headline) + '</b><span>' +
      (recap.decisiveRound ? 'Tiro decisivo: ' + recap.decisiveRound : 'Sin marca válida') +
      ' · margen ' + fmtM(recap.margin) + '</span></div>' +
      '<div class="recap-timeline" aria-hidden="true">' + recap.timeline.map(function (r) {
        return '<span class="recap-dot' + (r.decisive ? ' decisive' : '') +
          (r.youBestSoFar > r.rivalBestSoFar ? ' ahead' : r.youBestSoFar < r.rivalBestSoFar ? ' behind' : '') +
          '" title="Tiro ' + r.round + '">' + r.round + '</span>';
      }).join('<i></i>') + '</div>' +
      '<p>' + esc(recap.advice) + '</p></div>' : '';
    var trajectoryData = JF.trajectoryChartData(match.you, match.rivalThrows);
    var windSeries = JF.windSeriesSummary(match.windLog);
    var trajectoryHtml = trajectoryData
      ? '<div class="trajectory-card"><div class="trajectory-head"><b>Trayectorias del partido</b>' +
        '<span>' + (windSeries ? esc(windSeries.detail) : esc(windText(match.wind))) + '</span></div>' +
        '<canvas id="result-trajectory" width="900" height="300" role="img" ' +
        'aria-label="Gráfico de trayectorias del partido"></canvas>' +
        '<div class="trajectory-legend">' + trajectoryData.series.map(function (row) {
          return '<span><i style="background:' + trajectoryColor(row) + '"></i>' +
            esc(row.side === 'rival' ? match.rival.name.split(' ')[0] + ' ' + row.round : row.label) +
            ' · ' + (row.foul ? 'falta' : fmtM(row.distance)) +
            (row.best ? ' ★' : '') + '</span>';
        }).join('') + '</div></div>'
      : '';
    var drillOutcome = match.drill ? JF.drillCheck(match.drill, match.you) : null;
    var drillHtml = drillOutcome
      ? '<div class="drill-result ' + (drillOutcome.pass ? 'pass' : 'miss') + '" role="group" aria-label="' +
        esc(drillOutcome.headline) + ': ' + esc(drillOutcome.title) + '. ' + esc(drillOutcome.detail) + '">' +
        '<div class="drill-result-head"><b>' + (drillOutcome.pass ? '✓ ' : '◐ ') +
        esc(drillOutcome.headline) + '</b><span>' + esc(drillOutcome.title) + ' · ' +
        drillOutcome.score + '/' + drillOutcome.target + '</span></div>' +
        '<div class="progress drill-progress" role="progressbar" aria-label="Progreso del ejercicio" ' +
        'aria-valuenow="' + drillOutcome.progress + '" aria-valuemin="0" aria-valuemax="100">' +
        '<div style="width:' + drillOutcome.progress + '%"></div></div>' +
        '<p>' + esc(drillOutcome.detail) + '</p></div>' : '';
    var throwsTable = '<table class="result-throws' + (match.throwsTotal > 3 ? ' many-throws' : '') + '"><thead><tr><th></th><th>Tú</th><th>' +
      esc(match.rival.name.split(' ')[0]) + '</th></tr></thead><tbody>' +
      summary.rounds.map(function (r) {
        return '<tr><th>' + (match.throwsTotal > 1 ? 'Tiro ' + r.round : 'Tu tiro') + '</th>' +
          throwCell(r.you, r.youBest) + throwCell(r.rival, r.rivalBest) + '</tr>';
      }).join('') + '</tbody></table>' +
      (match.modeId === 'diana'
        ? '<p class="muted small">Objetivo: ' + String(match.target).replace('.', ',') +
          ' m · pasarte penaliza el doble.</p>' : '');
    $('result-content').innerHTML =
      '<div class="result-banner ' + summary.outcome + '">' +
      '<h2 id="result-title">' + (summary.outcome === 'win' ? '¡VICTORIA!' : title.toUpperCase()) + '</h2>' +
      '<div class="result-score"><span>Tú <b>' + fmtM(you) + '</b></span><span class="result-vs">VS</span>' +
      '<span>' + esc(match.rival.name.split(' ')[0]) + ' <b>' + fmtM(them) + '</b></span></div>' +
      '<p class="result-venue">' + esc(match.venue.name) + ' · ' + esc(match.mode.name) + '</p></div>' +
      '<p class="result-rival-phrase">' + esc(match.rival.name.split(' ')[0]) + ': ' + esc(endPhrase) + '</p>' +
      throwsTable + drillHtml + trajectoryHtml + recapHtml + techSummaryHtml +
      '<p class="result-body">' + body + '</p>' +
      '<div class="result-rewards"><span class="reward-chip coin-chip">' + icon('moneda', 'ic-sm') +
      '<b id="result-coins">+0</b> monedas</span>' +
      (trophies ? '<span class="reward-chip">' + icon('trofeo', 'ic-sm') + '<b>+' + trophies + '</b> trofeos</span>' : '') +
      (trophyLoss ? '<span class="reward-chip loss-chip">' + icon('trofeo', 'ic-sm') + '<b>−' + trophyLoss + '</b> trofeos</span>' : '') +
      '</div>' +
      '<div class="result-league"><div class="home-league-head"><span>' +
      esc(lpNow.divisionName) + ' · ' + fmt(state.trophies) + ' trofeos</span>' +
      '<span>Te faltan <b>' + fmt(lpNow.remaining) + '</b> para ' + esc(lpNow.nextName) + '</span></div>' +
      '<div class="progress home-league-bar" role="progressbar" aria-label="Progreso de liga" ' +
      'aria-valuenow="' + lpNow.pct + '" aria-valuemin="0" aria-valuemax="100">' +
      '<div style="width:' + lpNow.pct + '%"></div></div></div>';
    if (trajectoryData) drawTrajectoryChart($('result-trajectory'), trajectoryData,
      match.rival.name.split(' ')[0]);
    var actions = JF.matchResultActions(!!(match.bestResult && !match.bestResult.foul));
    $('result-replay').classList.toggle('hidden', actions.indexOf('replay') < 0);
    updateScore();
    showResultSheet();
    announce((summary.outcome === 'win' ? 'Victoria' : summary.outcome === 'draw' ? 'Empate' : 'Derrota') +
      '. Tú ' + fmtM(you) + ', ' + match.rival.name + ' ' + fmtM(them) + '.');
    sfx.whistle(true);
    var celeb = JF.celebrationPlan(summary.outcome, Math.abs(you - them), promoted,
      techSummary && techSummary.grade ? techSummary.grade.grade : '');
    if (celeb.confetti && !calmVisuals()) confetti(celeb.confetti);
    if (celeb.sound === 'reward') sfx.reward(); else sfx.foul();
    buzz(celeb.buzz);
    if (drillOutcome) { sfx.drill(drillOutcome.pass); if (drillOutcome.pass) buzz([25, 45, 25, 45, 80]); }
    countUp($('result-coins'), totalCoins, '+');
    renderAll();
    checkPeriodRollover();
  }

  /* ---------- Escena 3D del partido (v2.7) ----------
     Proyección 3D en canvas, sin dependencias: cámara con lookAt sobre el
     pasillo, el campo con líneas de distancia, gradas a los lados, atleta
     articulado, jabalina con sombra y estela, y cámara que sigue el vuelo
     con zoom al aterrizaje. Si algo falla, se cae a la escena 2D anterior
     (reserva) y el watchdog sigue cubriendo el flujo. */
  /* Rendimiento adaptativo (v3.4): en pantallas enormes o móviles
     justos se baja la resolución interna para sostener el partido
     fluido; la escena se sigue viendo nítida a tamaño de móvil. */
  var matchDprCap = 2;
  function resizeMatchCanvas() {
    var c = $('match-canvas');
    if (!c || !c.clientWidth) return;
    var area = c.clientWidth * c.clientHeight;
    var cores = navigator.hardwareConcurrency || 4;
    var cap = area > 1400000 || cores <= 4 ? 1.5 : 2;
    var dpr = Math.min(matchDprCap, cap, window.devicePixelRatio || 1);
    var w = Math.round(c.clientWidth * dpr), h = Math.round(c.clientHeight * dpr);
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  }
  /* Si un fotograma tarda demasiado de forma repetida, baja un peldaño
     la resolución interna; nunca sube a mitad de partido. */
  var slowFrames = 0, lastFrameAt = 0;
  function noteFrameTime(now) {
    if (lastFrameAt && now - lastFrameAt > 34) slowFrames += 1;
    else slowFrames = Math.max(0, slowFrames - 1);
    lastFrameAt = now;
    if (slowFrames >= 24 && matchDprCap > 1.15) {
      matchDprCap = Math.max(1.15, matchDprCap - 0.35);
      slowFrames = 0;
      resizeMatchCanvas();
    }
  }
  function venuePalette(venue) {
    var id = venue ? venue.id : 'barrio';
    if (id === 'nocturno') return { sky: ['#0a1030', '#1d2a5e'], grass: ['#1d6b3a', '#175c31'], track: '#8a3b34', stand: '#232c52', crowd: ['#ffd24a', '#f2f5ff', '#4aa8ff', '#ff8a3d'], night: true };
    if (id === 'costa') return { sky: ['#57b6ff', '#cdeffd'], grass: ['#37a852', '#2c9446'], track: '#c65b4a', stand: '#e8e4da', crowd: ['#ff5d73', '#ffd24a', '#ffffff', '#3ddc97'], sea: true };
    if (id === 'barrio') return { sky: ['#7ec8ff', '#dff4ff'], grass: ['#5da84e', '#4f9642'], track: '#b98a5a', stand: '#cbb59a', crowd: ['#e8e4da', '#b8544a', '#54688c', '#ffd24a'] };
    if (id === 'olimpico') return { sky: ['#3a7bd5', '#bfe3ff'], grass: ['#2f9e4f', '#278a43'], track: '#b03a30', stand: '#dfe6f2', crowd: ['#ff5d73', '#ffd24a', '#4aa8ff', '#ffffff', '#3ddc97'] };
    return { sky: ['#5aa9e6', '#d6efff'], grass: ['#35a04c', '#2b8a40'], track: '#b8544a', stand: '#d8dee9', crowd: ['#e8e4da', '#4aa8ff', '#ffd24a', '#ff8a3d'] };
  }
  /* Clima del estadio (v4.9): lluvia inclinada por el viento, sombras
     de nube y charcos con reflejo. Ambiente visual; la física sigue
     mandada por el viento sorteado. En modo tranquilo, casi quieto. */
  function drawWeatherOverlay(ctx, W, H, time, night) {
    var weather = match && match.weather
      ? match.weather : JF.venueWeather(JF.currentVenue(state).id, JF.dayKey(), match ? match.wind : 0);
    if (!weather || weather.type === 'despejado') return;
    var calm = calmVisuals();
    ctx.save();
    /* velo de nube */
    ctx.fillStyle = night ? 'rgba(20,30,70,.20)' : 'rgba(70,90,120,.16)';
    ctx.fillRect(0, 0, W, H * 0.34);
    /* sombras de nube cruzando el campo */
    for (var ci = 0; ci < 3; ci++) {
      var cxw = (((ci * 0.37 + (calm ? 0 : time * 0.012)) % 1.3) - 0.15) * W;
      var cyw = H * (0.52 + ci * 0.14);
      var grad = ctx.createRadialGradient(cxw, cyw, 4, cxw, cyw, W * 0.24);
      grad.addColorStop(0, 'rgba(15,35,60,.20)');
      grad.addColorStop(1, 'rgba(15,35,60,0)');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.ellipse(cxw, cyw, W * 0.24, H * 0.075, 0, 0, Math.PI * 2); ctx.fill();
    }
    if (weather.rain > 0) {
      var wind = match ? match.wind : 0;
      var slant = wind * 2.4;
      var drops = Math.round((calm ? 40 : 130) * weather.rain);
      ctx.strokeStyle = night ? 'rgba(190,215,255,.55)' : 'rgba(220,240,255,.65)';
      ctx.lineWidth = Math.max(1, W / 700); ctx.lineCap = 'round';
      ctx.beginPath();
      for (var di = 0; di < drops; di++) {
        var seed = di * 2654435761 % 100000;
        var dx = (seed % 1000) / 1000 * W;
        var dy = ((seed >> 4) % 1000) / 1000 * H;
        if (!calm) dy = (dy + time * H * (0.55 + (di % 5) * 0.07)) % H;
        var len = H * 0.028 + (di % 4) * 3;
        ctx.moveTo(dx, dy); ctx.lineTo(dx + slant, dy + len);
      }
      ctx.stroke();
      /* charcos con reflejo y salpicaduras en el suelo */
      for (var pi = 0; pi < 9; pi++) {
        var pseed2 = pi * 40503 % 100000;
        var px = W * (0.08 + (pseed2 % 840) / 1000);
        var py = H * (0.66 + ((pseed2 >> 3) % 260) / 1000);
        var pw = W * (0.035 + (pi % 4) * 0.014);
        ctx.fillStyle = night ? 'rgba(150,190,255,.30)' : 'rgba(190,225,255,.42)';
        ctx.beginPath(); ctx.ellipse(px, py, pw, pw * 0.22, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.5)';
        ctx.beginPath(); ctx.ellipse(px - pw * 0.3, py - 1, pw * 0.35, pw * 0.07, 0, 0, Math.PI * 2); ctx.fill();
        if (!calm) {
          var splash = (time * 2.2 + pi * 0.37) % 1;
          ctx.strokeStyle = 'rgba(230,245,255,' + (0.55 * (1 - splash)).toFixed(2) + ')';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.ellipse(px, py, pw * 0.25 + splash * pw * 0.5, (pw * 0.25 + splash * pw * 0.5) * 0.25, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    }
    ctx.restore();
  }
  /* Juez con banderines (v5.7): figura al final del pasillo en la
     escena 3D y, para que el veredicto se lea siempre en móvil
     aunque la cámara siga a la jabalina, el mismo juez en una
     esquina de la pantalla como en la tele. Banderín blanco =
     válido, rojo = nulo; sin veredicto, los dos abajo. */
  function judgeVerdict(flight) {
    if (match && match.judge) return match.judge;
    if (flight && flight.landed) return { foul: !!flight.foul, at: 0 };
    return null;
  }
  function drawJudgeInset(ctx, W, H, flight, time) {
    if (!match || match.finished) return;
    var verdict = judgeVerdict(flight);
    var raise = 1;
    if (verdict && verdict.at) {
      raise = calmVisuals() ? 1
        : Math.max(0, Math.min(1, (performance.now() - verdict.at) / 380));
      raise = 1 - Math.pow(1 - raise, 3);
    }
    var s = Math.max(46, Math.min(78, Math.min(W, H) * 0.16));
    if (!verdict) s *= 0.78; /* v5.8: sin veredicto no roba escena */
    var cx = W - s * 0.72, baseY = H * 0.30;
    ctx.save();
    ctx.globalAlpha = verdict ? 1 : 0.82;
    ctx.fillStyle = 'rgba(8,14,48,.78)';
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(cx - s * 0.62, baseY - s * 1.22, s * 1.24, s * 1.86, 14);
    else ctx.rect(cx - s * 0.62, baseY - s * 1.22, s * 1.24, s * 1.86);
    ctx.fill();
    ctx.strokeStyle = verdict ? (verdict.foul ? '#e63950' : '#ffffff')
      : 'rgba(255,255,255,.45)';
    ctx.lineWidth = verdict ? 3 : 1.6; ctx.stroke();
    var hipY = baseY + s * 0.18, shY = baseY - s * 0.34, headY = baseY - s * 0.58;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#18213d'; ctx.lineWidth = s * 0.13;
    ctx.beginPath(); ctx.moveTo(cx, hipY); ctx.lineTo(cx - s * 0.16, baseY + s * 0.34);
    ctx.moveTo(cx, hipY); ctx.lineTo(cx + s * 0.16, baseY + s * 0.34); ctx.stroke();
    ctx.strokeStyle = '#f2f5ff'; ctx.lineWidth = s * 0.24;
    ctx.beginPath(); ctx.moveTo(cx, hipY); ctx.lineTo(cx, shY); ctx.stroke();
    function arm(side, up, color) {
      var handX = cx + side * s * (0.3 + up * 0.14);
      var handY = shY + s * (0.34 - up * 0.78);
      ctx.strokeStyle = '#f0b48a'; ctx.lineWidth = s * 0.1;
      ctx.beginPath(); ctx.moveTo(cx, shY + s * 0.04); ctx.lineTo(handX, handY); ctx.stroke();
      var wave = calmVisuals() ? 0 : Math.sin(time * 7 + side) * s * 0.03;
      ctx.strokeStyle = '#dfe6f2'; ctx.lineWidth = Math.max(2, s * 0.035);
      ctx.beginPath(); ctx.moveTo(handX, handY + s * 0.1);
      ctx.lineTo(handX, handY - s * 0.34); ctx.stroke();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(handX, handY - s * 0.34);
      ctx.lineTo(handX + side * s * 0.4, handY - s * 0.26 + wave);
      ctx.lineTo(handX + side * s * 0.4, handY - s * 0.05 + wave);
      ctx.lineTo(handX, handY - s * 0.1);
      ctx.closePath(); ctx.fill();
      if (color === '#ffffff') {
        ctx.strokeStyle = 'rgba(24,33,61,.55)'; ctx.lineWidth = 1.4; ctx.stroke();
      }
    }
    arm(-1, verdict && verdict.foul ? raise : 0, '#e63950');
    arm(1, verdict && !verdict.foul ? raise : 0, '#ffffff');
    ctx.fillStyle = '#f0b48a';
    ctx.beginPath(); ctx.arc(cx, headY, s * 0.17, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#18213d';
    ctx.beginPath(); ctx.arc(cx, headY - s * 0.04, s * 0.17, Math.PI, Math.PI * 2); ctx.fill();
    ctx.fillRect(cx - s * 0.17, headY - s * 0.06, s * 0.42, s * 0.05);
    if (verdict) {
      ctx.font = '900 ' + Math.round(s * 0.24) + 'px system-ui';
      ctx.textAlign = 'center';
      ctx.fillStyle = verdict.foul ? '#ff8fa3' : '#ffffff';
      ctx.fillText(verdict.foul ? '¡NULO!' : '¡VÁLIDO!', cx, baseY + s * 0.54);
    }
    ctx.restore();
  }
  function drawMatchScene3D(flight, t, who) {
    resizeMatchCanvas();
    var c = $('match-canvas'), ctx = c.getContext('2d');
    var W = c.width, H = c.height;
    if (!W || !H) return;
    var venue = match ? match.venue : JF.currentVenue(state);
    var pal = venuePalette(venue);
    var time = t || 0;
    /* Cámara: detrás del atleta al correr/apuntar; sigue a la jabalina en
       vuelo desde el lateral y acerca al aterrizaje. */
    /* Posición del atleta antes que la cámara: en v3.0 la cámara lo
       sigue de cerca y el muñeco se ve grande en cada sección.
       v5.9: la posición ya no salta con cada toque (antes el atleta
       y la cámara pegaban un tirón por toque y otro al cambiar de
       fase). El objetivo avanza con el reloj de la sección y con los
       toques, y la posición real lo persigue suavizada, sin retroceder
       nunca dentro del tiro. El estado de zancada (ciclo, mezcla
       frente/cruce, cadencia según tus toques) vive en el partido. */
    var animNow = performance.now();
    var isRivalScene = who === 'rival' && match && match.phase === 'rival';
    var anim = null;
    if (match && !flight) {
      var animKey = isRivalScene ? '_rivalAnim' : '_runAnim';
      anim = match[animKey] || (match[animKey] = { x: null, cycle: 0, blend: 0,
        blockBlend: 0, cadence: 2.4, lastT: animNow, impulse: 0, stumble: 0,
        contactL: false, contactR: false, dust: [] });
      var adt = Math.max(0, Math.min(0.05, (animNow - anim.lastT) / 1000));
      anim.lastT = animNow;
      anim.impulse = Math.max(0, anim.impulse - adt * 2.4);
      anim.stumble = Math.max(0, anim.stumble - adt * 1.8);
      var targetX, blendTarget = 0, cadenceTarget = 0;
      if (isRivalScene) {
        var rp = match.rivalRunProgress || 0;
        targetX = -9.5 + rp * 8.1;
        blendTarget = rp >= 0.48 ? 1 : 0;
        cadenceTarget = rp < 0.48 ? 3.1 : rp < 0.86 ? 2.5 : 0.8;
        anim.blockBlend = Math.max(0, Math.min(1, anim.blockBlend +
          (rp >= 0.86 ? adt / 0.3 : -adt / 0.3)));
      } else if (match.phase === 'power' && match.tech) {
        var stage = match.tech.stage;
        var elapsed = match.runStart ? animNow - (match.tech.stageStart || animNow) : 0;
        var frac = 0;
        if (stage === 'frente') {
          frac = match.runStart ? Math.max(elapsed / TECH_DUR.frente,
            match.tech.frontTaps.length / 12) : 0;
          targetX = -14 + Math.min(1, frac) * 0.45 * 12.6;
          cadenceTarget = tapCadence(match.tech.frontTaps, 2.3, 3.8, animNow);
        } else if (stage === 'cruce') {
          frac = Math.max(elapsed / (TECH_DUR.cruce + 180),
            match.tech.crossTaps.length / 8);
          targetX = -14 + (0.45 + Math.min(1, frac) * 0.4) * 12.6;
          blendTarget = 1;
          cadenceTarget = tapCadence(match.tech.crossTaps, 1.9, 3.0, animNow);
        } else { /* bloqueo: últimos pasos hasta plantar */
          frac = Math.max(0, Math.min(1, elapsed / TECH_DUR.bloqueo));
          targetX = -14 + (0.85 + frac * 0.1) * 12.6;
          blendTarget = 1; cadenceTarget = 1.1;
        }
        anim.blockBlend = Math.max(0, Math.min(1, anim.blockBlend +
          (stage === 'bloqueo' ? adt / 0.38 : -adt / 0.38)));
        if (!match.runStart) { targetX = -14; cadenceTarget = 0; anim.cycle = 0; }
      } else if (match.phase === 'angle' || match.phase === 'stability') {
        targetX = match.phase === 'angle' ? -2.05 : -1.85;
        blendTarget = 1; cadenceTarget = 0;
        anim.blockBlend = Math.min(1, anim.blockBlend + adt / 0.3);
      } else {
        targetX = -1.4; blendTarget = 1; anim.blockBlend = 1;
      }
      if (anim.x == null || Math.abs(targetX - anim.x) > 4.5) anim.x = targetX;
      else {
        var prevX = anim.x;
        anim.x += (targetX - anim.x) * (1 - Math.exp(-adt * 2.7));
        if ((isRivalScene || match.phase === 'power') && anim.x < prevX) anim.x = prevX;
      }
      /* Cadencia con inercia: tus toques mandan, sin toques se apaga */
      anim.cadence += (cadenceTarget - anim.cadence) * (1 - Math.exp(-adt * 3.2));
      anim.cycle += adt * anim.cadence * (1 - anim.stumble * 0.35);
      var blendStep = adt / 0.55;
      anim.blend += Math.max(-blendStep, Math.min(blendStep, blendTarget - anim.blend));
      anim.speed01 = Math.max(0, Math.min(1,
        (anim.cadence - 1.5) / 2.1 + anim.impulse * 0.12));
      /* polvo de apoyos: partículas que nacen en el pie al plantar */
      anim.dust = anim.dust.filter(function (d) {
        d.life -= adt; d.x += d.vx * adt; d.y += d.vy * adt; d.vy -= adt * 0.6;
        return d.life > 0;
      });
      var athleteX0 = anim.x;
    } else {
      var athleteX0 = flight ? 0 : -1.4;
    }
    function tapCadence(taps, lo, hi, nowMs) {
      if (!taps || taps.length < 2) return lo + 0.5;
      var last = taps[taps.length - 1];
      if (nowMs - last > 850) return lo - 0.55; /* sin tocar: se frena */
      var from = Math.max(1, taps.length - 4), sum = 0, n = 0;
      for (var i = from; i < taps.length; i++) { sum += taps[i] - taps[i - 1]; n++; }
      var rate = n && sum > 0 ? 1000 / (sum / n) : 2.5;
      return Math.max(lo, Math.min(hi, 1.55 + rate * 0.52));
    }
    var cam, target, flightPlan = null;
    if (flight) {
      /* Cámara que va con la jabalina (v6.0): persecución de tres
         cuartos en la salida, lateral abierto en el crucero para
         leer sector y marcas, y zoom de clavada al aterrizar.
         El plan es puro (core.js) y suave por construcción. */
      flightPlan = JF.flightCameraPlan({ p: flight.p, x: flight.x, y: flight.y,
        landed: flight.landed, calm: calmVisuals(), portrait: W < H });
      cam = flightPlan.cam; target = flightPlan.target;
    } else {
      /* Lateral cercana, a la altura del atleta y siguiéndolo en la
         carrera: el muñeco ocupa buena parte de la pantalla y se le
         ve el equipamiento. En altura/suelta se abre un poco para
         ver la trayectoria prevista sin perder al atleta. */
      var aiming = match && (match.phase === 'angle' || match.phase === 'stability');
      /* v3.2: en vertical la cámara se abre y desplaza al atleta a la
         derecha del encuadre: el brazo de lanzar y la cola de la
         jabalina ya no se salen por el borde izquierdo en cruzando,
         bloqueo y altura. En apaisado se aleja un poco y sube el
         horizonte para que el panel no tape las piernas. */
      var portrait = W < H, landscapeLow = W > H && H < W * 0.62;
      /* v7.5: cámara lateral de retransmisión, casi de perfil y
         solo un pelín detrás. Antes estaba 4,4 m detrás y se veía
         la espalda del atleta (dorsal, cabeza sin cara y el brazo
         de lanzar tapado por el tronco): el cuerpo «muy raro» de
         la foto. De perfil se le ve la cara, el brazo de lanzar
         hacia cámara y la técnica como en la tele. */
      cam = aiming
        ? { x: athleteX0 - (portrait ? 2.2 : 2.6), y: 2.5, z: portrait ? 8.8 : 7.8 }
        : { x: athleteX0 - (portrait ? 1.5 : 1.9), y: 2.2, z: portrait ? 7.9 : (landscapeLow ? 7.2 : 6.2) };
      target = aiming
        ? { x: athleteX0 + (portrait ? 0.35 : 0.9), y: 1.55, z: 0 }
        : { x: athleteX0 + (portrait ? 0.15 : 0.55), y: landscapeLow ? 1.05 : 1.02, z: 0 };
    }
    /* Cámara suavizada (v5.9): persigue su objetivo sin saltos al
       cambiar de sección ni al salir la jabalina; solo se reinicia
       si el salto es de otro tiro. */
    if (match) {
      var cs = match._camSmooth;
      var camDt = cs ? Math.max(0, Math.min(0.05, (animNow - cs.lastT) / 1000)) : 0;
      if (!cs || Math.abs(cam.x - cs.cam.x) > 26 || Math.abs(cam.z - cs.cam.z) > 26) {
        cs = match._camSmooth = { cam: { x: cam.x, y: cam.y, z: cam.z },
          target: { x: target.x, y: target.y, z: target.z }, lastT: animNow };
      } else {
        var ck = 1 - Math.exp(-camDt * (flight ? 5.2 : 4.2));
        ['x', 'y', 'z'].forEach(function (ax2) {
          cs.cam[ax2] += (cam[ax2] - cs.cam[ax2]) * ck;
          cs.target[ax2] += (target[ax2] - cs.target[ax2]) * ck;
        });
        cs.lastT = animNow;
      }
      cam = cs.cam; target = cs.target;
    }
    var fwd = norm3(sub3(target, cam));
    var right = norm3(cross3(fwd, { x: 0, y: 1, z: 0 }));
    var up = cross3(right, fwd);
    var focal = Math.max(W, H) * (W < H ? 0.94 : 0.86);
    if (flightPlan) focal *= flightPlan.focalBoost;
    var cx = W * (flight ? 0.5 : (W < H ? 0.55 : 0.5)), cy = H * (flight ? 0.5 : (W > H ? 0.43 : 0.4));
    /* Cámara con vida: balanceo suave de retransmisión y sacudida
       breve al clavar la jabalina. */
    if (!calmVisuals()) {
      cx += Math.sin(time * 0.9) * W * 0.004;
      cy += Math.cos(time * 1.13) * H * 0.004;
      if (flight && flight.landed) {
        var shakeT = Math.max(0, 1 - (time % 1));
        cx += Math.sin(time * 61) * 3.2 * shakeT;
        cy += Math.cos(time * 53) * 2.4 * shakeT;
      }
    }
    function sub3(a, b) { return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z }; }
    function cross3(a, b) {
      return { x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x };
    }
    function norm3(a) {
      var l = Math.sqrt(a.x * a.x + a.y * a.y + a.z * a.z) || 1;
      return { x: a.x / l, y: a.y / l, z: a.z / l };
    }
    function proj(p) {
      var rel = sub3(p, cam);
      var zc = rel.x * fwd.x + rel.y * fwd.y + rel.z * fwd.z;
      if (zc < 0.6) return null;
      var xc = rel.x * right.x + rel.y * right.y + rel.z * right.z;
      var yc = rel.x * up.x + rel.y * up.y + rel.z * up.z;
      return { x: cx + xc / zc * focal, y: cy - yc / zc * focal, s: focal / zc, z: zc };
    }
    function camSpace(p) {
      var rel = sub3(p, cam);
      return {
        x: rel.x * right.x + rel.y * right.y + rel.z * right.z,
        y: rel.x * up.x + rel.y * up.y + rel.z * up.z,
        z: rel.x * fwd.x + rel.y * fwd.y + rel.z * fwd.z
      };
    }
    function poly(points, fill) {
      /* Recorte contra el plano cercano: sin esto, el suelo y las gradas
         que cruzan detrás de la cámara desaparecían enteros. */
      var pts = points.map(camSpace), clipped = [], NEAR = 0.8;
      for (var i = 0; i < pts.length; i++) {
        var a = pts[i], b = pts[(i + 1) % pts.length];
        if (a.z >= NEAR) clipped.push(a);
        if ((a.z >= NEAR) !== (b.z >= NEAR)) {
          var tt = (NEAR - a.z) / (b.z - a.z);
          clipped.push({ x: a.x + (b.x - a.x) * tt, y: a.y + (b.y - a.y) * tt, z: NEAR });
        }
      }
      if (clipped.length < 3) return;
      ctx.fillStyle = fill;
      ctx.beginPath();
      clipped.forEach(function (q, j) {
        var sx = cx + q.x / q.z * focal, sy = cy - q.y / q.z * focal;
        if (j === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      });
      ctx.closePath(); ctx.fill();
    }
    function line3(a, b, color, widthM) {
      /* v7.1: recorte contra el plano cercano. Antes, si un extremo
         cruzaba detrás de la cámara, el segmento entero desaparecía
         (un cacho de jabalina se esfumaba en pleno vuelo). */
      var seg = JF.nearClipSegment(camSpace(a), camSpace(b), 0.8);
      if (!seg) return;
      function toScreen(q) {
        return { x: cx + q.x / q.z * focal, y: cy - q.y / q.z * focal, s: focal / q.z };
      }
      var pa = toScreen(seg.a), pb = toScreen(seg.b);
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(1, (widthM || 0.08) * (pa.s + pb.s) / 2);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(pa.x, pa.y); ctx.lineTo(pb.x, pb.y); ctx.stroke();
    }
    /* Cielo */
    var sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, pal.sky[0]); sky.addColorStop(0.62, pal.sky[1]);
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    if (pal.night) {
      ctx.fillStyle = '#f6f2d8';
      ctx.beginPath(); ctx.arc(W * 0.84, H * 0.12, Math.min(W, H) * 0.035, 0, Math.PI * 2); ctx.fill();
      for (var st = 0; st < 60; st++) {
        ctx.fillStyle = 'rgba(255,255,255,' + (0.35 + ((st * 37) % 10) / 18) + ')';
        ctx.fillRect((st * 173) % W, (st * 97) % (H * 0.4), 2, 2);
      }
    } else {
      var dl3 = currentDaylight();
      if (dl3.darkness > 0.92) {
        ctx.fillStyle = '#f6f2d8';
        ctx.beginPath(); ctx.arc(W * 0.84, H * 0.12, Math.min(W, H) * 0.035, 0, Math.PI * 2); ctx.fill();
        for (var st3 = 0; st3 < 50; st3++) {
          ctx.fillStyle = 'rgba(255,255,255,' + (0.3 + ((st3 * 37) % 10) / 20) + ')';
          ctx.fillRect((st3 * 173) % W, (st3 * 97) % (H * 0.38), 2, 2);
        }
      } else {
        ctx.fillStyle = dl3.warmth > 0.35 ? 'rgba(255,176,102,.97)' : 'rgba(255,236,160,.95)';
        ctx.beginPath();
        ctx.arc(W * dl3.sunX, H * (0.28 - dl3.sunAltitude * 0.18), Math.min(W, H) * 0.045, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    /* Nubes a la deriva y halo del sol: cielo con vida, no un fondo plano. */
    if (!pal.night) {
      var dlGlow = currentDaylight();
      var sunX = W * dlGlow.sunX, sunY = H * (0.28 - dlGlow.sunAltitude * 0.18);
      var glow = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, Math.min(W, H) * 0.34);
      glow.addColorStop(0, 'rgba(255,240,180,.75)');
      glow.addColorStop(1, 'rgba(255,240,180,0)');
      ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H * 0.62);
      for (var cl = 0; cl < 7; cl++) {
        var clx = ((cl * 271 + time * 7) % (W + 260)) - 130;
        var cly = H * (0.05 + (cl % 3) * 0.055);
        var cls = Math.min(W, H) * (0.05 + (cl % 4) * 0.014);
        ctx.fillStyle = 'rgba(255,255,255,.88)';
        [[0, 0, 1.5], [1.1, 0.18, 1.05], [-1.05, 0.22, 0.95], [0.35, -0.32, 0.9]].forEach(function (b) {
          ctx.beginPath();
          ctx.ellipse(clx + b[0] * cls, cly + b[1] * cls, cls * b[2], cls * b[2] * 0.52, 0, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.fillStyle = 'rgba(190,215,245,.55)';
        ctx.beginPath();
        ctx.ellipse(clx, cly + cls * 0.42, cls * 1.45, cls * 0.34, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      /* pájaros lejanos */
      ctx.strokeStyle = 'rgba(30,50,90,.65)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
      for (var bd = 0; bd < 5; bd++) {
        var bx = ((bd * 331 + time * 16) % (W + 120)) - 60;
        var by = H * 0.14 + Math.sin(time * 2 + bd * 2) * 6 + bd * 9;
        var flap = Math.sin(time * 9 + bd * 3) * 4;
        ctx.beginPath();
        ctx.moveTo(bx - 9, by + flap); ctx.quadraticCurveTo(bx - 3, by - 4, bx, by);
        ctx.quadraticCurveTo(bx + 3, by - 4, bx + 9, by + flap);
        ctx.stroke();
      }
    }
    /* Silueta lejana: montañas/ciudad tras el estadio, con niebla. */
    (function () {
      var horizon = proj({ x: 118, y: 0, z: 0 });
      var hy = horizon ? horizon.y : H * 0.42;
      ctx.fillStyle = pal.night ? 'rgba(18,26,64,.9)' : 'rgba(90,130,180,.55)';
      ctx.beginPath(); ctx.moveTo(0, hy);
      for (var mx = 0; mx <= 10; mx++) {
        ctx.lineTo(W * mx / 10, hy - H * (0.05 + ((mx * 37) % 5) * 0.022));
      }
      ctx.lineTo(W, hy); ctx.closePath(); ctx.fill();
      var fog = ctx.createLinearGradient(0, hy - H * 0.16, 0, hy + H * 0.1);
      fog.addColorStop(0, 'rgba(255,255,255,0)');
      fog.addColorStop(1, pal.night ? 'rgba(30,42,94,.35)' : 'rgba(230,244,255,.45)');
      ctx.fillStyle = fog; ctx.fillRect(0, hy - H * 0.16, W, H * 0.26);
    })();
    if (pal.sea) {
      var seaL = proj({ x: 130, y: 0, z: -70 }), seaR = proj({ x: 130, y: 0, z: 70 });
      if (seaL && seaR) {
        var seaY = Math.min(seaL.y, seaR.y) - H * 0.05;
        var seaGrad = ctx.createLinearGradient(0, seaY, 0, seaY + H * 0.07);
        seaGrad.addColorStop(0, '#63c7ee'); seaGrad.addColorStop(1, '#1d76bd');
        ctx.fillStyle = seaGrad;
        ctx.fillRect(0, seaY, W, H * 0.07);
        /* Olas y espuma moviéndose: la costa huele a mar. */
        ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
        for (var wv = 0; wv < 18; wv++) {
          var wvx = ((wv * 137 + (reducedMotion.matches ? 0 : time * 22)) % (W + 90)) - 45;
          var wvy = seaY + H * 0.012 + (wv % 4) * H * 0.013;
          ctx.beginPath(); ctx.moveTo(wvx, wvy);
          ctx.quadraticCurveTo(wvx + 16, wvy - 4, wvx + 34, wvy); ctx.stroke();
        }
        /* Velero lejano */
        var boatX = W * 0.76, boatY = seaY + H * 0.028;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.moveTo(boatX, boatY); ctx.lineTo(boatX, boatY - H * 0.045);
        ctx.lineTo(boatX + W * 0.026, boatY); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#22306e'; ctx.fillRect(boatX - W * 0.012, boatY, W * 0.05, 4);
      }
    }
    /* Ambiente propio de cada estadio (v3.4): cada zona se reconoce
       de un vistazo, no es el mismo campo repintado. */
    (function venueMood() {
      var vid = venue ? venue.id : 'barrio';
      var horizonP = proj({ x: 118, y: 0, z: 0 });
      var hy2 = horizonP ? horizonP.y : H * 0.42;
      if (vid === 'olimpico' && !pal.night) {
        /* Pebetero olímpico con llama viva al fondo */
        var fx = W * 0.09, fy = hy2 - H * 0.02;
        ctx.strokeStyle = '#33406e'; ctx.lineWidth = Math.max(4, W * 0.008); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx, fy - H * 0.13); ctx.stroke();
        ctx.fillStyle = '#ffd24a';
        ctx.beginPath(); ctx.ellipse(fx, fy - H * 0.135, W * 0.02, H * 0.012, 0, 0, Math.PI * 2); ctx.fill();
        var flick = reducedMotion.matches ? 0 : Math.sin(time * 11) * H * 0.006;
        var flame = ctx.createRadialGradient(fx, fy - H * 0.16, 2, fx, fy - H * 0.16, H * 0.055);
        flame.addColorStop(0, 'rgba(255,240,180,.95)');
        flame.addColorStop(0.45, 'rgba(255,150,50,.75)');
        flame.addColorStop(1, 'rgba(255,90,40,0)');
        ctx.fillStyle = flame;
        ctx.beginPath();
        ctx.ellipse(fx + flick, fy - H * 0.165, W * 0.016, H * 0.04, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (vid === 'universitaria') {
        /* Edificios del campus con ventanas encendidas por el sol */
        for (var bld = 0; bld < 6; bld++) {
          var bx3 = W * (0.04 + bld * 0.16), bw3 = W * 0.1;
          var bh3 = H * (0.09 + (bld % 3) * 0.035);
          ctx.fillStyle = bld % 2 ? 'rgba(70,92,140,.82)' : 'rgba(96,118,160,.82)';
          ctx.fillRect(bx3, hy2 - bh3, bw3, bh3);
          ctx.fillStyle = 'rgba(255,236,170,.9)';
          for (var win = 0; win < 12; win++) {
            if ((win * 7 + bld * 3) % 4 === 0) continue;
            ctx.fillRect(bx3 + 6 + (win % 4) * bw3 * 0.22,
              hy2 - bh3 + 7 + Math.floor(win / 4) * bh3 * 0.28, bw3 * 0.12, bh3 * 0.14);
          }
        }
      } else if (vid === 'barrio') {
        /* Casas bajas y una canasta: pista de tierra de barrio */
        for (var hs = 0; hs < 5; hs++) {
          var hx = W * (0.03 + hs * 0.2), hw = W * 0.14, hh = H * 0.075;
          ctx.fillStyle = ['#d9b48c', '#c99f78', '#e3c39c'][hs % 3];
          ctx.fillRect(hx, hy2 - hh, hw, hh);
          ctx.fillStyle = '#9a4a38';
          ctx.beginPath(); ctx.moveTo(hx - 4, hy2 - hh); ctx.lineTo(hx + hw / 2, hy2 - hh - H * 0.04);
          ctx.lineTo(hx + hw + 4, hy2 - hh); ctx.closePath(); ctx.fill();
          ctx.fillStyle = 'rgba(60,40,30,.85)';
          ctx.fillRect(hx + hw * 0.4, hy2 - hh * 0.55, hw * 0.2, hh * 0.55);
        }
      } else if (vid === 'nacional') {
        /* Torre de retransmisión con antena y luz roja */
        var tx3 = W * 0.9;
        ctx.strokeStyle = 'rgba(34,48,110,.9)'; ctx.lineWidth = Math.max(3, W * 0.006);
        ctx.beginPath(); ctx.moveTo(tx3 - W * 0.025, hy2); ctx.lineTo(tx3, hy2 - H * 0.24);
        ctx.lineTo(tx3 + W * 0.025, hy2); ctx.stroke();
        ctx.fillStyle = (Math.floor(time * 1.6) % 2 || reducedMotion.matches) ? '#ff4d6d' : 'rgba(255,77,109,.25)';
        ctx.beginPath(); ctx.arc(tx3, hy2 - H * 0.25, Math.max(3, W * 0.006), 0, Math.PI * 2); ctx.fill();
      }
    })();
    /* Campo: franjas de siega en dos direcciones, como un estadio de
       verdad, con textura de briznas cerca de la cámara. */
    for (var gx = -24; gx < 116; gx += 10) {
      for (var gz = -42; gz < 42; gz += 10.5) {
        var checker = (Math.abs(Math.round(gx / 10)) + Math.abs(Math.round(gz / 10.5))) % 2;
        poly([{ x: gx, y: 0, z: gz }, { x: gx + 10, y: 0, z: gz },
              { x: gx + 10, y: 0, z: gz + 10.5 }, { x: gx, y: 0, z: gz + 10.5 }],
             checker ? pal.grass[0] : pal.grass[1]);
      }
    }
    var detailScale = W * H > 900000 ? 1 : 0.62;
    for (var tuft = 0; tuft < 260 * detailScale; tuft++) {
      var tseed = tuft * 2654435761 % 100000;
      var tx2 = -18 + (tseed % 9000) / 100;
      var tz2 = -26 + ((tseed >> 3) % 5200) / 100;
      if (Math.abs(tz2) < 2.6 && tx2 < 2) continue; /* no en el pasillo */
      var tp4 = proj({ x: tx2, y: 0.02, z: tz2 });
      if (!tp4 || tp4.x < 0 || tp4.x > W || tp4.y < 0 || tp4.y > H) continue;
      var th = Math.max(2, tp4.s * 0.09);
      ctx.strokeStyle = tuft % 3 ? 'rgba(20,90,35,.55)' : 'rgba(150,220,120,.6)';
      ctx.lineWidth = Math.max(1, tp4.s * 0.02);
      var sway = reducedMotion.matches ? 0
        : Math.sin(time * 2.4 + tx2 * 0.35 + tz2) * th * 0.18 +
          (match ? match.wind * th * 0.055 : 0);
      ctx.beginPath();
      ctx.moveTo(tp4.x, tp4.y); ctx.lineTo(tp4.x - th * 0.4 + sway, tp4.y - th);
      ctx.moveTo(tp4.x, tp4.y); ctx.lineTo(tp4.x + th * 0.35 + sway, tp4.y - th * 1.15);
      ctx.stroke();
    }
    /* Manchas de desgaste y riego en la hierba: el campo deja de ser
       un tablero perfecto de ajedrez. */
    for (var patch = 0; patch < 46; patch++) {
      var pseed = patch * 15485863 % 100000;
      var pcx = -16 + (pseed % 11000) / 100;
      var pcz = -34 + ((pseed >> 4) % 6800) / 100;
      if (Math.abs(pcz) < 3 && pcx < 4) continue;
      var pr = 2.2 + (pseed % 40) / 10;
      poly([{ x: pcx - pr, y: 0.012, z: pcz - pr * 0.5 },
            { x: pcx + pr, y: 0.012, z: pcz - pr * 0.42 },
            { x: pcx + pr * 0.8, y: 0.012, z: pcz + pr * 0.5 },
            { x: pcx - pr * 0.85, y: 0.012, z: pcz + pr * 0.44 }],
           patch % 3 ? 'rgba(24,96,40,.20)' : 'rgba(190,220,120,.14)');
    }
    /* Sector de caída y líneas de distancia */
    var sector = Math.tan(14.5 * Math.PI / 180);
    /* v3.3: el sector se lee como en la tele: cuñas alternas con brillo
       de siega y la zona de 80+ teñida de dorado, la tierra prometida. */
    for (var wedge = 0; wedge < 100; wedge += 10) {
      var wHalf0 = wedge * sector, wHalf1 = (wedge + 10) * sector;
      poly([{ x: wedge, y: 0.014, z: -wHalf0 }, { x: wedge + 10, y: 0.014, z: -wHalf1 },
            { x: wedge + 10, y: 0.014, z: wHalf1 }, { x: wedge, y: 0.014, z: wHalf0 }],
           wedge >= 80 ? 'rgba(255,196,64,.20)'
             : (wedge / 10) % 2 ? 'rgba(255,255,230,.07)' : 'rgba(8,60,26,.10)');
    }
    line3({ x: 0, y: 0.02, z: 0 }, { x: 105, y: 0.02, z: -105 * sector }, 'rgba(255,255,255,.85)', 0.07);
    line3({ x: 0, y: 0.02, z: 0 }, { x: 105, y: 0.02, z: 105 * sector }, 'rgba(255,255,255,.85)', 0.07);
    ctx.textAlign = 'center';
    for (var d = 10; d <= 100; d += 10) {
      var half = d * sector;
      line3({ x: d, y: 0.02, z: -half }, { x: d, y: 0.02, z: half },
        d % 20 === 0 ? 'rgba(255,210,74,.95)' : 'rgba(255,255,255,.55)', 0.09);
      var lp = proj({ x: d, y: 0.05, z: -half - 2.2 });
      if (lp && lp.x > 0 && lp.x < W && lp.y > 0 && lp.y < H) {
        ctx.fillStyle = 'rgba(255,255,255,.92)';
        ctx.font = '900 ' + Math.max(11, Math.min(30, lp.s * 0.55)) + 'px system-ui';
        ctx.fillText(d + '', lp.x, lp.y);
      }
    }
    /* Pasillo de lanzamiento y línea de falta */
    poly([{ x: -32, y: 0.03, z: -2 }, { x: 0, y: 0.03, z: -2 },
          { x: 0, y: 0.03, z: 2 }, { x: -32, y: 0.03, z: 2 }], pal.track);
    poly([{ x: -32, y: 0.035, z: -0.7 }, { x: 0, y: 0.035, z: -0.7 },
          { x: 0, y: 0.035, z: 0.7 }, { x: -32, y: 0.035, z: 0.7 }], shade(pal.track, 14));
    line3({ x: -32, y: 0.05, z: -2 }, { x: 0, y: 0.05, z: -2 }, 'rgba(255,255,255,.9)', 0.09);
    line3({ x: -32, y: 0.05, z: 2 }, { x: 0, y: 0.05, z: 2 }, 'rgba(255,255,255,.9)', 0.09);
    for (var rx = -30; rx < 0; rx += 5) {
      line3({ x: rx, y: 0.04, z: -2 }, { x: rx, y: 0.04, z: 2 }, 'rgba(255,255,255,.35)', 0.05);
    }
    /* Desgaste central del pasillo y marcas de talonamiento */
    poly([{ x: -30, y: 0.042, z: -0.34 }, { x: 0, y: 0.042, z: -0.34 },
          { x: 0, y: 0.042, z: 0.34 }, { x: -30, y: 0.042, z: 0.34 }],
         'rgba(255,240,220,.16)');
    [-12, -8, -4].forEach(function (mx2) {
      line3({ x: mx2, y: 0.05, z: -0.5 }, { x: mx2, y: 0.05, z: 0.5 }, 'rgba(255,210,74,.8)', 0.06);
    });
    for (var grain = 0; grain < 170 * detailScale; grain++) {
      var gseed = grain * 40503 % 100000;
      var gxp = -30 + (gseed % 3000) / 100;
      var gzp = -1.9 + ((gseed >> 4) % 380) / 100;
      var gp = proj({ x: gxp, y: 0.045, z: gzp });
      if (!gp || gp.x < 0 || gp.x > W || gp.y < 0 || gp.y > H) continue;
      ctx.fillStyle = grain % 2 ? 'rgba(255,255,255,.28)' : 'rgba(60,25,15,.3)';
      ctx.beginPath(); ctx.arc(gp.x, gp.y, Math.max(1, gp.s * 0.025), 0, Math.PI * 2); ctx.fill();
    }
    /* Arco de salida del pasillo con el nombre del estadio */
    line3({ x: -16, y: 0, z: -2.6 }, { x: -16, y: 4.4, z: -2.6 }, '#22306e', 0.22);
    line3({ x: -16, y: 0, z: 2.6 }, { x: -16, y: 4.4, z: 2.6 }, '#22306e', 0.22);
    poly([{ x: -16, y: 4.4, z: -2.6 }, { x: -16, y: 4.4, z: 2.6 },
          { x: -16, y: 3.5, z: 2.6 }, { x: -16, y: 3.5, z: -2.6 }], '#ffd24a');
    line3({ x: 0.09, y: 0.048, z: -2.4 }, { x: 0.09, y: 0.048, z: 2.4 }, '#e63950', 0.05);
    line3({ x: 0, y: 0.055, z: -2.4 }, { x: 0, y: 0.055, z: 2.4 }, '#ffffff', 0.08);
    [-2.75, 2.75].forEach(function (cz) {
      poly([{ x: -0.22, y: 0.05, z: cz - 0.15 }, { x: 0.22, y: 0.05, z: cz - 0.15 },
            { x: 0.22, y: 0.05, z: cz + 0.15 }, { x: -0.22, y: 0.05, z: cz + 0.15 }],
           '#ffd24a');
    });
    /* Manga de viento (v3.7) junto a la línea, como en una pista de
       verdad: apunta a favor del viento y se levanta con su fuerza,
       para leerlo de un vistazo antes de elegir altura. En contra
       apunta hacia el pasillo: bajita y plana, que el viento la sube. */
    (function () {
      var w = match ? match.wind : 0;
      var dir = w >= 0 ? 1 : -1;
      var lift = Math.min(1, Math.abs(w) / 5);
      var base = { x: 3.4, y: 0, z: -4.4 };
      line3(base, { x: base.x, y: 2.7, z: base.z }, '#e8edf7', 0.09);
      line3({ x: base.x - 0.5, y: 0.02, z: base.z }, { x: base.x + 0.5, y: 0.02, z: base.z }, '#22306e', 0.16);
      var wave = calmVisuals() ? 0 : Math.sin(time * 6) * 0.06 * (0.4 + lift);
      var prevTop = { x: base.x, y: 2.7, z: base.z };
      var prevBot = { x: base.x, y: 2.14, z: base.z };
      for (var seg = 0; seg < 4; seg++) {
        var f0 = seg / 4, f1 = (seg + 1) / 4;
        var drop0 = (1 - lift) * 0.85 * f0 * f0, drop1 = (1 - lift) * 0.85 * f1 * f1;
        var top1 = { x: base.x + dir * 2.3 * f1, y: 2.7 - drop1 + wave * f1, z: base.z };
        var bot1 = { x: base.x + dir * 2.3 * f1, y: 2.7 - drop1 + wave * f1 - 0.56 * (1 - f1 * 0.72), z: base.z };
        poly([prevTop, top1, bot1, prevBot], seg % 2 ? '#ffffff' : '#ff7a1a');
        prevTop = top1; prevBot = bot1;
      }
      var sockLabel = proj({ x: base.x, y: 3.05, z: base.z });
      if (sockLabel && sockLabel.s > 5 && sockLabel.x > 0 && sockLabel.x < W) {
        ctx.fillStyle = 'rgba(255,255,255,.95)';
        ctx.font = '900 ' + Math.max(10, Math.min(24, sockLabel.s * 0.34)) + 'px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText(Math.abs(w) < 0.4 ? 'CALMA' : (w > 0 ? 'A FAVOR ' : 'EN CONTRA ') +
          Math.abs(w).toFixed(1).replace('.', ',') + ' m/s', sockLabel.x, sockLabel.y);
      }
      /* Carteles de distancia de pie en el sector (40/60/80), como los
         de las competiciones: referencias reales al seguir el vuelo. */
      [40, 60, 80].forEach(function (bd) {
        var bz = bd * sector + 1.6;
        poly([{ x: bd - 1.1, y: 0.85, z: bz }, { x: bd + 1.1, y: 0.85, z: bz },
              { x: bd + 1.1, y: 0, z: bz }, { x: bd - 1.1, y: 0, z: bz }],
             bd >= 80 ? '#ffd24a' : '#f4f7ff');
        poly([{ x: bd - 1.1, y: 0.85, z: bz }, { x: bd + 1.1, y: 0.85, z: bz },
              { x: bd + 1.1, y: 0.68, z: bz }, { x: bd - 1.1, y: 0.68, z: bz }], '#22306e');
        var bp2 = proj({ x: bd, y: 0.36, z: bz - 0.05 });
        if (bp2 && bp2.s > 6 && bp2.x > 0 && bp2.x < W && bp2.y > 0 && bp2.y < H) {
          ctx.fillStyle = '#22306e';
          ctx.font = '900 ' + Math.max(9, Math.min(30, bp2.s * 0.5)) + 'px system-ui';
          ctx.textAlign = 'center';
          ctx.fillText(bd + '', bp2.x, bp2.y);
        }
      });
    })();
    /* Vallas publicitarias alrededor del campo, como en la tele */
    (function () {
      var boards = ['JAVELIN FORGE', 'LANZA LEJOS', 'LIGA DEL OLIMPO', 'SIN DINERO REAL', 'TÉCNICA REAL'];
      for (var bi = 0; bi < 9; bi++) {
        var bx0 = -14 + bi * 13;
        poly([{ x: bx0, y: 0.95, z: -15.5 }, { x: bx0 + 12.4, y: 0.95, z: -15.5 },
              { x: bx0 + 12.4, y: 0, z: -15.5 }, { x: bx0, y: 0, z: -15.5 }],
             bi % 2 ? '#22306e' : '#f4f7ff');
        var bp = proj({ x: bx0 + 6.2, y: 0.48, z: -15.4 });
        if (bp && bp.x > 0 && bp.x < W && bp.s > 7) {
          ctx.fillStyle = bi % 2 ? '#ffd24a' : '#22306e';
          ctx.font = '900 ' + Math.max(8, Math.min(26, bp.s * 0.42)) + 'px system-ui';
          ctx.textAlign = 'center';
          ctx.fillText(boards[bi % boards.length], bp.x, bp.y);
        }
      }
      /* sombra larga de las vallas sobre la hierba */
      poly([{ x: -14, y: 0.015, z: -15.4 }, { x: 103, y: 0.015, z: -15.4 },
            { x: 106, y: 0.015, z: -12.6 }, { x: -11, y: 0.015, z: -12.6 }],
           'rgba(10,40,20,.22)');
      /* árboles tras la valla */
      for (var tri = 0; tri < 14; tri++) {
        var trx = -18 + tri * 9 + (tri % 3) * 2;
        var trunk = proj({ x: trx, y: 0, z: -18.5 });
        var top = proj({ x: trx, y: 3.4 + (tri % 4) * 0.5, z: -18.5 });
        if (!trunk || !top || top.x < -60 || top.x > W + 60) continue;
        ctx.strokeStyle = '#5a3d24'; ctx.lineWidth = Math.max(2, top.s * 0.09);
        ctx.beginPath(); ctx.moveTo(trunk.x, trunk.y); ctx.lineTo(top.x, top.y); ctx.stroke();
        [[0, 0, 1], [-0.8, 0.35, 0.75], [0.8, 0.3, 0.8]].forEach(function (blob, bidx) {
          ctx.fillStyle = bidx ? '#2e7d3f' : '#35934c';
          ctx.beginPath();
          ctx.arc(top.x + blob[0] * top.s * 0.55, top.y + blob[1] * top.s * 0.55,
            Math.max(4, top.s * 0.62 * blob[2]), 0, Math.PI * 2);
          ctx.fill();
        });
      }
    })();
    /* Gradas laterales con público */
    [-1, 1].forEach(function (sideSign) {
      for (var row = 0; row < 5; row++) {
        var z0 = sideSign * (21 + row * 2.6), y0 = 1 + row * 1.15;
        poly([{ x: -26, y: y0, z: z0 }, { x: 112, y: y0, z: z0 },
              { x: 112, y: y0 + 1.15, z: z0 + sideSign * 2.6 },
              { x: -26, y: y0 + 1.15, z: z0 + sideSign * 2.6 }],
             row % 2 ? shade(pal.stand, -6) : shade(pal.stand, -30));
      }
      /* Techo de la grada y pancarta del estadio */
      var roofZ = sideSign * 35, roofY = 9.4;
      poly([{ x: -26, y: roofY, z: roofZ }, { x: 112, y: roofY, z: roofZ },
            { x: 112, y: roofY - 1.2, z: sideSign * 23 },
            { x: -26, y: roofY - 1.2, z: sideSign * 23 }], shade(pal.stand, -22));
      poly([{ x: -10, y: 6.9, z: sideSign * 22.4 }, { x: 66, y: 6.9, z: sideSign * 22.4 },
            { x: 66, y: 5.7, z: sideSign * 22.4 }, { x: -10, y: 5.7, z: sideSign * 22.4 }],
           sideSign < 0 ? '#22306e' : '#e63950');
      var bannerP = proj({ x: 28, y: 6.3, z: sideSign * 22.3 });
      if (bannerP && bannerP.x > 0 && bannerP.x < W) {
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 ' + Math.max(11, Math.min(30, bannerP.s * 0.62)) + 'px system-ui';
        ctx.textAlign = 'center';
        ctx.fillText('JAVELIN FORGE', bannerP.x, bannerP.y);
      }
      /* Filas de asientos y estructura del techo */
      for (var seatRow = 0; seatRow < 10; seatRow++) {
        var srz = sideSign * (21.6 + seatRow * 1.32), sry = 1.35 + seatRow * 0.58;
        line3({ x: -26, y: sry, z: srz }, { x: 112, y: sry, z: srz },
              seatRow % 2 ? 'rgba(0,0,0,.16)' : 'rgba(255,255,255,.20)', 0.07);
      }
      for (var truss = 0; truss < 12; truss++) {
        var trx2 = -22 + truss * 12;
        line3({ x: trx2, y: roofY - 0.1, z: roofZ },
              { x: trx2 + 5, y: roofY - 1.15, z: sideSign * 23.4 }, 'rgba(20,28,60,.55)', 0.09);
        line3({ x: trx2 + 5, y: roofY - 0.1, z: roofZ },
              { x: trx2, y: roofY - 1.15, z: sideSign * 23.4 }, 'rgba(20,28,60,.4)', 0.07);
      }
      /* Banderas ondeando sobre la grada */
      for (var flag = 0; flag < 7; flag++) {
        var fx2 = -8 + flag * 15, fz2 = sideSign * 24.5;
        line3({ x: fx2, y: 7.2, z: fz2 }, { x: fx2, y: 9.1, z: fz2 }, '#e8eefc', 0.05);
        var wave = Math.sin(time * 5 + flag * 1.7) * 0.22;
        poly([{ x: fx2, y: 9.1, z: fz2 },
              { x: fx2 + 1.7, y: 8.86 + wave, z: fz2 },
              { x: fx2 + 1.7, y: 8.3 + wave, z: fz2 },
              { x: fx2, y: 8.5, z: fz2 }],
             pal.crowd[flag % pal.crowd.length]);
      }
      var excitement = match ? (match.crowd || 0.25) : 0.25;
      for (var ci = 0; ci < 560 * detailScale; ci++) {
        var seed = ci * 7919 + (sideSign > 0 ? 104729 : 1299709);
        var px = -22 + (seed % 128);
        var row2 = (seed >> 4) % 5;
        var pz = sideSign * (22.2 + row2 * 2.6);
        var jump = excitement > 0.55 ? Math.abs(Math.sin(time * 7 + ci)) * 0.35 * excitement
          + Math.max(0, Math.sin(time * 2.2 - px * 0.11)) * 0.3 * excitement : 0;
        var pp = proj({ x: px, y: 1.7 + row2 * 1.15 + jump, z: pz });
        if (!pp || pp.x < -6 || pp.x > W + 6 || pp.y < 0 || pp.y > H) continue;
        var bodyR = Math.max(1.7, pp.s * 0.21);
        /* v3.2: público con torso, hombros y bufanda, no puntitos */
        ctx.fillStyle = pal.crowd[ci % pal.crowd.length];
        ctx.beginPath();
        ctx.ellipse(pp.x, pp.y + bodyR * 1.25, bodyR * 1.08, bodyR * 1.45, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(0,0,0,.20)';
        ctx.beginPath();
        ctx.ellipse(pp.x + bodyR * 0.42, pp.y + bodyR * 1.35, bodyR * 0.55, bodyR * 1.2, 0, 0, Math.PI * 2);
        ctx.fill();
        if (ci % 4 === 1) { /* bufanda del equipo */
          ctx.strokeStyle = pal.crowd[(ci + 2) % pal.crowd.length];
          ctx.lineWidth = Math.max(1.2, bodyR * 0.42); ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(pp.x - bodyR * 0.8, pp.y + bodyR * 0.72);
          ctx.lineTo(pp.x + bodyR * 0.8, pp.y + bodyR * 0.72);
          ctx.stroke();
        }
        ctx.fillStyle = ['#c98a5e', '#8a5a3b', '#e8b48c', '#6e452a'][ci % 4];
        ctx.beginPath();
        ctx.arc(pp.x, pp.y, bodyR * 0.72, 0, Math.PI * 2);
        ctx.fill();
        if (ci % 3 === 0) { /* pelo / gorra */
          ctx.fillStyle = ['#2b2118', '#57402a', '#d8d3c3', '#22306e'][ci % 4];
          ctx.beginPath();
          ctx.arc(pp.x, pp.y - bodyR * 0.28, bodyR * 0.66, Math.PI, Math.PI * 2);
          ctx.fill();
        }
        if (!calmVisuals() && excitement > 0.6 && (ci * 31 + Math.floor(time * 3)) % 97 === 0) {
          /* v3.3: flashes de cámaras cuando la grada se viene arriba */
          ctx.fillStyle = 'rgba(255,255,255,.95)';
          ctx.beginPath(); ctx.arc(pp.x + bodyR * 0.9, pp.y - bodyR * 0.4,
            Math.max(1.6, bodyR * 0.5), 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,230,.8)'; ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(pp.x + bodyR * 0.9 - bodyR, pp.y - bodyR * 0.4);
          ctx.lineTo(pp.x + bodyR * 0.9 + bodyR, pp.y - bodyR * 0.4);
          ctx.moveTo(pp.x + bodyR * 0.9, pp.y - bodyR * 1.4);
          ctx.lineTo(pp.x + bodyR * 0.9, pp.y + bodyR * 0.6);
          ctx.stroke();
        }
        if (pal.night && ci % 23 === 0) { /* linternas del público */
          ctx.fillStyle = 'rgba(255,250,210,.95)';
          ctx.beginPath(); ctx.arc(pp.x + bodyR, pp.y - bodyR * 1.6, Math.max(1.4, bodyR * 0.4), 0, Math.PI * 2); ctx.fill();
        }
        if ((excitement > 0.55 && ci % 4 === 0) || ci % 17 === 0) {
          ctx.strokeStyle = pal.crowd[(ci + 2) % pal.crowd.length];
          ctx.lineWidth = Math.max(1, bodyR * 0.4);
          ctx.beginPath();
          ctx.moveTo(pp.x - bodyR, pp.y + bodyR * 0.4);
          ctx.lineTo(pp.x - bodyR * 1.7, pp.y - bodyR * 1.2);
          ctx.moveTo(pp.x + bodyR, pp.y + bodyR * 0.4);
          ctx.lineTo(pp.x + bodyR * 1.7, pp.y - bodyR * 1.2);
          ctx.stroke();
        }
      }
    });
    /* Focos */
    [[-14, -20], [-14, 20], [70, -24], [70, 24]].forEach(function (fp) {
      line3({ x: fp[0], y: 0, z: fp[1] }, { x: fp[0], y: 13, z: fp[1] }, '#3a4566', 0.16);
      var hp = proj({ x: fp[0], y: 13.4, z: fp[1] });
      if (hp) {
        ctx.fillStyle = pal.night ? '#fff6bf' : '#e8eefc';
        var hs = Math.max(4, hp.s * 0.7);
        ctx.fillRect(hp.x - hs, hp.y - hs * 0.5, hs * 2, hs);
        if (pal.night) {
          ctx.fillStyle = 'rgba(255,246,191,.18)';
          ctx.beginPath(); ctx.arc(hp.x, hp.y, hs * 3.2, 0, Math.PI * 2); ctx.fill();
          var beam = ctx.createLinearGradient(hp.x, hp.y, W / 2, H * 0.72);
          beam.addColorStop(0, 'rgba(255,246,191,.20)');
          beam.addColorStop(1, 'rgba(255,246,191,0)');
          ctx.fillStyle = beam;
          ctx.beginPath();
          ctx.moveTo(hp.x - hs, hp.y);
          ctx.lineTo(hp.x + hs, hp.y);
          ctx.lineTo(W / 2 + (fp[0] < 0 ? -W * 0.16 : W * 0.2), H * 0.78);
          ctx.lineTo(W / 2 + (fp[0] < 0 ? W * 0.05 : -W * 0.02), H * 0.78);
          ctx.closePath(); ctx.fill();
        }
      }
    });
    function shade(hex, amt) {
      var n = parseInt(hex.slice(1), 16);
      var r = Math.max(0, Math.min(255, (n >> 16) + amt));
      var g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
      var b = Math.max(0, Math.min(255, (n & 255) + amt));
      return 'rgb(' + r + ',' + g + ',' + b + ')';
    }
    /* Objetivo de diana */
    if (match && match.target) {
      var tz = match.target * sector;
      line3({ x: match.target, y: 0.06, z: -tz }, { x: match.target, y: 0.06, z: tz }, '#ffd24a', 0.3);
      line3({ x: match.target, y: 0, z: 0 }, { x: match.target, y: 3.4, z: 0 }, '#ffffff', 0.09);
      poly([{ x: match.target, y: 3.4, z: 0 }, { x: match.target + 2.4, y: 3.0, z: 0 },
            { x: match.target, y: 2.6, z: 0 }], '#ffd24a');
    }
    /* Marcas a batir sobre el campo (v2.8): la del rival en rojo y tu
       mejor en verde, con bandera y distancia, para saber de un vistazo
       dónde tienes que clavar la jabalina. */
    if (match && !match.target) {
      var marks = [
        { d: bestOf(match.rivalThrows), color: '#ff5d73', label: 'A batir ', side: -1 },
        { d: bestOf(match.you), color: '#3ddc97', label: 'Tu mejor ', side: 1 }
      ];
      marks.forEach(function (mk) {
        if (!(mk.d > 0)) return;
        var mz = mk.d * sector;
        line3({ x: mk.d, y: 0.07, z: -mz }, { x: mk.d, y: 0.07, z: mz }, mk.color, 0.16);
        var fz = mz * 0.55 * (mk.side || 1);
        line3({ x: mk.d, y: 0, z: fz }, { x: mk.d, y: 2.6, z: fz }, '#ffffff', 0.07);
        poly([{ x: mk.d, y: 2.6, z: fz }, { x: mk.d + 1.9, y: 2.28, z: fz },
              { x: mk.d, y: 1.96, z: fz }], mk.color);
        var mp = proj({ x: mk.d, y: 3.2, z: fz });
        if (mp && mp.x > 0 && mp.x < W && mp.y > 0 && mp.y < H) {
          ctx.font = '900 ' + Math.max(13, Math.min(28, mp.s * 0.55)) + 'px system-ui';
          ctx.textAlign = 'center';
          ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(8,14,48,.85)';
          var mkText = mk.label + mk.d.toFixed(1).replace('.', ',') + ' m';
          ctx.strokeText(mkText, mp.x, mp.y);
          ctx.fillStyle = mk.color;
          ctx.fillText(mkText, mp.x, mp.y);
        }
      });
    }
    /* Trayectoria prevista al apuntar */
    if (match && match.phase === 'angle' && !flight) {
      var statsAim = JF.teamStats(state);
      /* Rendimiento (v4.1): la trayectoria prevista se recalculaba en
         cada fotograma; se cachea por ángulo/potencia/viento/equipo
         redondeados y solo se resimula cuando algo cambia de verdad. */
      var aimKey = [Math.round(match.angle * 2), Math.round(match.power * 50),
        Math.round(match.wind * 10), statsAim.total].join('|');
      if (!match.aimPreview || match.aimPreviewKey !== aimKey) {
        match.aimPreviewKey = aimKey;
        match.aimPreview = JF.simulateThrow({
          power: match.power, angle: match.angle, stability: 0.92,
          wind: match.wind, stats: statsAim, rng: function () { return 0.5; }
        });
      }
      var preview = match.aimPreview;
      ctx.fillStyle = 'rgba(255,210,74,.95)';
      preview.points.forEach(function (pt, i) {
        if (i % 3) return;
        var pp2 = proj({ x: pt.x, y: pt.y, z: match.aimOffset * pt.x / 60 });
        if (!pp2) return;
        ctx.beginPath();
        ctx.arc(pp2.x, pp2.y, Math.max(1.6, pp2.s * 0.045), 0, Math.PI * 2);
        ctx.fill();
      });
      var landP = proj({ x: preview.rawDistance, y: 0.05, z: match.aimOffset * preview.rawDistance / 60 });
      if (landP) {
        ctx.strokeStyle = '#ffd24a'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(landP.x, landP.y, Math.max(7, landP.s * 0.5), 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.font = '900 ' + Math.max(13, landP.s * 0.6) + 'px system-ui';
        ctx.fillText('≈' + Math.round(preview.rawDistance) + ' m', landP.x, landP.y - Math.max(12, landP.s * 0.7));
      }
    }
    /* Atleta (tú o el rival) articulado en 3D */
    var isRival = who === 'rival';
    var runPhase = match && match.phase === 'power' && match.runStart;
    var techProg = 0;
    if (runPhase && match.tech) {
      techProg = match.tech.stage === 'frente'
        ? Math.min(1, match.tech.frontTaps.length / 11) * 0.45
        : match.tech.stage === 'cruce'
          ? 0.45 + Math.min(1, match.tech.crossTaps.length / 7) * 0.4 : 0.92;
    }
    var athleteX = athleteX0;
    drawAthlete3D(athleteX, isRival);
    drawRunwayJudge();
    /* Juez al final del pasillo (v5.7), junto a la línea de falta,
       con un banderín en cada mano. Al caer la jabalina levanta el
       blanco si el tiro vale y el rojo si es nulo. */
    function drawRunwayJudge() {
      var verdict = judgeVerdict(flight);
      var raise = 1;
      if (verdict && verdict.at) {
        raise = calmVisuals() ? 1
          : Math.max(0, Math.min(1, (performance.now() - verdict.at) / 380));
        raise = 1 - Math.pow(1 - raise, 3);
      }
      var jx = 1.7, jz2 = 3.6;
      var wave = calmVisuals() ? 0 : Math.sin(time * 7) * 0.05;
      line3({ x: jx, y: 0, z: jz2 - 0.16 }, { x: jx, y: 0.86, z: jz2 - 0.05 }, '#18213d', 0.17);
      line3({ x: jx, y: 0, z: jz2 + 0.16 }, { x: jx, y: 0.86, z: jz2 + 0.05 }, '#232c52', 0.17);
      line3({ x: jx, y: 0.82, z: jz2 }, { x: jx, y: 1.38, z: jz2 }, '#f2f5ff', 0.3);
      var jHead = proj({ x: jx, y: 1.58, z: jz2 });
      if (jHead) {
        ctx.fillStyle = '#f0b48a';
        ctx.beginPath(); ctx.arc(jHead.x, jHead.y, Math.max(3, jHead.s * 0.14), 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#18213d';
        ctx.beginPath(); ctx.arc(jHead.x, jHead.y - Math.max(1, jHead.s * 0.05),
          Math.max(3, jHead.s * 0.14), Math.PI, Math.PI * 2); ctx.fill();
      }
      function flagArm(side, up, color) {
        var hand = { x: jx + side * 0.1, y: 1.02 + up * 0.72, z: jz2 + side * (0.34 + up * 0.14) };
        line3({ x: jx, y: 1.34, z: jz2 + side * 0.14 }, hand, '#f0b48a', 0.11);
        var top = { x: hand.x, y: hand.y + 0.52, z: hand.z };
        line3({ x: hand.x, y: hand.y - 0.12, z: hand.z }, top, '#dfe6f2', 0.035);
        poly([top,
              { x: top.x + 0.62, y: top.y - 0.08 + wave, z: top.z },
              { x: top.x + 0.62, y: top.y - 0.42 + wave, z: top.z },
              { x: top.x, y: top.y - 0.34, z: top.z }], color);
      }
      flagArm(-1, verdict && verdict.foul ? raise : 0, '#e63950');
      flagArm(1, verdict && !verdict.foul ? raise : 0, '#ffffff');
    }
    function drawAthlete3D(ax, rival) {
      /* Persona real con equipamiento visible (v2.9): proporciones y
         articulaciones creíbles, camiseta del conjunto, zapatillas,
         botas, guante y jabalina por partes según cartas equipadas.
         Postura según la fase técnica: frente, cruzando, bloqueo,
         apuntar/suelta o vuelo. El rival lleva su propio equipo. */
      var look = rival && match ? JF.rivalLook(match.rival) : JF.athleteLook(state);
      var ap = look.appearance || {};
      var jersey = look.jersey;
      var skin = ap.skin || '#c98a5e';
      var skinDark = ap.skinDark || '#b57a50';
      var bw = ap.width || 1; /* físico: el tuyo o el del rival (v6.3) */
      var shorts = rival ? '#232c52' : '#17204a';
      var stage = flight ? 'vuelo'
        : rival && match && match.phase === 'rival' ? (match.rivalPose || 'frente')
        : match && match.phase === 'power' && match.tech ? match.tech.stage
        : match && match.phase === 'angle' ? 'apunta'
        : match && match.phase === 'stability' ? 'bloqueo' : 'frente';
      var running = (stage === 'frente' || stage === 'cruce') && match &&
        (match.runStart || (rival && match.phase === 'rival')) && !flight;
      /* Zancada de verdad (v5.9): JF.gaitPose da apoyos quietos en el
         suelo, balanceos con rodilla alta y cruce alterno continuo;
         el estado anim mezcla frente->cruce y cruce->bloqueo sin
         saltos de postura. Antes era un seno: pies que patinaban,
         cruce que se reiniciaba y torso que giraba de golpe. */
      var ga = anim || { cycle: time * 2.9, blend: stage === 'frente' ? 0 : 1,
        blockBlend: stage === 'bloqueo' || stage === 'apunta' ? 1 : 0,
        speed01: 0.65, stumble: 0, dust: [] };
      var pose = JF.gaitPose(ga.cycle, ga.blend, ga.speed01 == null ? 0.65 : ga.speed01);
      function gp(p) { return { x: ax + p.x, y: p.y, z: p.z }; }
      var hip = gp(pose.hip), chest = gp(pose.chest), head = gp(pose.head);
      var kneeL = gp(pose.kneeL), footL = gp(pose.footL);
      var kneeR = gp(pose.kneeR), footR = gp(pose.footR);
      var gaitElbowT = gp(pose.elbowT), gaitHandT = gp(pose.handT);
      var gaitElbowF = gp(pose.elbowF), gaitHandF = gp(pose.handF);
      if (ga.stumble > 0) { /* repetir lado en el cruce: tropiezo breve */
        hip.y -= ga.stumble * 0.05; chest.x -= ga.stumble * 0.09;
        head.x -= ga.stumble * 0.05;
      }
      /* Apoyos: polvo en el pie que planta, como en la pista */
      if (running && anim) {
        [['contactL', footL], ['contactR', footR]].forEach(function (pair) {
          var nowContact = pose[pair[0]];
          if (nowContact && !anim[pair[0]] && !calmVisuals()) {
            for (var di = 0; di < 4; di++) {
              anim.dust.push({ x: pair[1].x - 0.05, y: 0.06, z: pair[1].z,
                vx: -0.5 - Math.random() * 0.7, vy: 0.35 + Math.random() * 0.5,
                life: 0.4 + Math.random() * 0.25 });
            }
          }
          anim[pair[0]] = nowContact;
        });
      }
      /* Mezcla hacia la postura de bloqueo: la pierna izquierda
         planta recta delante y la derecha arrastra, sin corte. */
      var bb = (stage === 'bloqueo' || stage === 'apunta' || stage === 'vuelo')
        ? Math.max(0, Math.min(1, ga.blockBlend == null ? 1 : ga.blockBlend)) : 0;
      if (stage === 'vuelo') bb = 1;
      if (!running && stage === 'frente') { /* esperando el primer toque */
        kneeL = { x: ax + 0.24, y: 0.50, z: -0.15 }; footL = { x: ax + 0.28, y: 0.04, z: -0.17 };
        kneeR = { x: ax - 0.24, y: 0.50, z: 0.15 }; footR = { x: ax - 0.28, y: 0.04, z: 0.17 };
        hip = { x: ax, y: 0.90, z: 0 }; chest = { x: ax + 0.12, y: 1.40, z: 0 };
        head = { x: chest.x + 0.09, y: 1.70, z: 0 };
      }
      function mixJ(a2, b2) {
        return { x: a2.x + (b2.x - a2.x) * bb, y: a2.y + (b2.y - a2.y) * bb,
          z: a2.z + (b2.z - a2.z) * bb };
      }
      if (bb > 0) {
        var bHip = { x: ax, y: 0.88, z: 0 };
        var bChest = { x: ax - 0.06, y: 1.38, z: 0.04 };
        var bHead = { x: ax + 0.07, y: 1.68, z: 0.02 };
        hip = mixJ(hip, bHip); chest = mixJ(chest, bChest); head = mixJ(head, bHead);
        kneeL = mixJ(kneeL, { x: ax + 0.30, y: 0.48, z: -0.16 });
        footL = mixJ(footL, { x: ax + 0.56, y: 0.04, z: -0.18 });
        kneeR = mixJ(kneeR, { x: ax - 0.30, y: 0.46, z: 0.18 });
        footR = mixJ(footR, { x: ax - 0.54, y: 0.08, z: 0.2 });
      }
      /* Estelas de velocidad (v5.1): líneas de aire tras el atleta en
         carrera, más largas cuanto más rápido va el ciclo; en modo
         tranquilo desaparecen. Dan sensación de pasillo de verdad. */
      if (running && !calmVisuals()) {
        for (var streak = 0; streak < 7; streak++) {
          var sPh = (time * 3.1 + streak / 7) % 1;
          var sY = 0.35 + (streak % 4) * 0.38;
          var sLen = 0.7 + sPh * 1.5;
          line3({ x: ax - 0.55 - sPh * 0.9, y: sY, z: Math.sin(streak * 2.3) * 0.3 },
            { x: ax - 0.55 - sPh * 0.9 - sLen, y: sY, z: Math.sin(streak * 2.3) * 0.3 },
            'rgba(255,255,255,' + (0.34 * (1 - sPh)).toFixed(3) + ')', 0.035);
        }
      }
      /* Sombra direccional suave + contacto bajo cada pie: el atleta
         pisa el suelo, no flota sobre él. */
      var sh = proj({ x: ax + 0.35, y: 0.04, z: 0.25 });
      if (sh) {
        var shGrad = ctx.createRadialGradient(sh.x, sh.y, 2, sh.x, sh.y, sh.s * 0.85);
        shGrad.addColorStop(0, 'rgba(10,30,15,.42)');
        shGrad.addColorStop(1, 'rgba(10,30,15,0)');
        ctx.fillStyle = shGrad;
        ctx.beginPath(); ctx.ellipse(sh.x, sh.y, sh.s * 0.85, sh.s * 0.2, 0, 0, Math.PI * 2); ctx.fill();
      }
      [footL, footR].forEach(function (f) {
        var fp = proj({ x: f.x + 0.08, y: 0.03, z: f.z + 0.05 });
        if (fp && f.y < 0.22) {
          ctx.fillStyle = 'rgba(10,30,15,' + (0.34 - f.y) + ')';
          ctx.beginPath(); ctx.ellipse(fp.x, fp.y, fp.s * 0.24, fp.s * 0.06, 0, 0, Math.PI * 2); ctx.fill();
        }
      });
      /* Extremidad cónica con luz: polígono que se estrecha hacia la
         articulación, borde oscuro y brillo muscular. Sustituye a las
         líneas gruesas planas: piernas y brazos con volumen. */
      function limb3(a, b, w1, w2, color) {
        var pa = proj(a), pb = proj(b);
        if (!pa || !pb) return;
        var dx = pb.x - pa.x, dy = pb.y - pa.y;
        var len = Math.sqrt(dx * dx + dy * dy) || 1;
        var nx = -dy / len, ny = dx / len;
        var r1 = w1 * pa.s / 2, r2 = w2 * pb.s / 2;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(pa.x + nx * r1, pa.y + ny * r1);
        ctx.quadraticCurveTo((pa.x + pb.x) / 2 + nx * (r1 + r2) * 0.62,
          (pa.y + pb.y) / 2 + ny * (r1 + r2) * 0.62, pb.x + nx * r2, pb.y + ny * r2);
        ctx.lineTo(pb.x - nx * r2, pb.y - ny * r2);
        ctx.quadraticCurveTo((pa.x + pb.x) / 2 - nx * (r1 + r2) * 0.5,
          (pa.y + pb.y) / 2 - ny * (r1 + r2) * 0.5, pa.x - nx * r1, pa.y - ny * r1);
        ctx.closePath(); ctx.fill();
        /* v3.2: sombra inferior y vientre muscular: deja de ser un tubo */
        ctx.strokeStyle = 'rgba(70,35,15,.38)';
        ctx.lineWidth = Math.max(1.2, r1 * 0.42); ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(pa.x - nx * r1 * 0.55, pa.y - ny * r1 * 0.55);
        ctx.quadraticCurveTo((pa.x + pb.x) / 2 - nx * (r1 + r2) * 0.72,
          (pa.y + pb.y) / 2 - ny * (r1 + r2) * 0.72,
          pb.x - nx * r2 * 0.5, pb.y - ny * r2 * 0.5);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,240,220,.28)';
        ctx.beginPath();
        ctx.ellipse((pa.x + pb.x) / 2 + nx * r1 * 0.28, (pa.y + pb.y) / 2 + ny * r1 * 0.28,
          Math.max(2, len * 0.24), Math.max(1.4, r1 * 0.5),
          Math.atan2(dy, dx), 0, Math.PI * 2);
        ctx.fill();
        /* luz cenital sobre el músculo */
        ctx.strokeStyle = 'rgba(255,235,210,.5)';
        ctx.lineWidth = Math.max(1.2, r1 * 0.34); ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(pa.x + nx * r1 * 0.45, pa.y + ny * r1 * 0.45);
        ctx.lineTo(pb.x + nx * r2 * 0.45, pb.y + ny * r2 * 0.45);
        ctx.stroke();
        /* v3.3: luz de borde del sol sobre el músculo */
        ctx.strokeStyle = 'rgba(255,244,214,.65)';
        ctx.lineWidth = Math.max(1, r1 * 0.22); ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(pa.x + nx * r1 * 0.92, pa.y + ny * r1 * 0.92);
        ctx.quadraticCurveTo((pa.x + pb.x) / 2 + nx * (r1 + r2) * 0.58,
          (pa.y + pb.y) / 2 + ny * (r1 + r2) * 0.58,
          pb.x + nx * r2 * 0.9, pb.y + ny * r2 * 0.9);
        ctx.stroke();
        /* articulación redonda */
        ctx.fillStyle = color;
        ctx.beginPath(); ctx.arc(pb.x, pb.y, Math.max(1.6, r2 * 0.92), 0, Math.PI * 2); ctx.fill();
      }
      function shoe3(foot, color) {
        var heel = { x: foot.x - 0.13, y: Math.max(0.09, foot.y + 0.03), z: foot.z };
        var toe = { x: foot.x + 0.3, y: Math.max(0.045, foot.y - 0.01), z: foot.z };
        var ankle = { x: foot.x - 0.02, y: Math.max(0.16, foot.y + 0.13), z: foot.z };
        poly([heel, ankle, { x: foot.x + 0.16, y: Math.max(0.09, foot.y + 0.04), z: foot.z }, toe], color);
        line3({ x: heel.x, y: Math.max(0.035, foot.y - 0.025), z: foot.z },
              { x: toe.x, y: Math.max(0.025, foot.y - 0.035), z: foot.z }, '#ffffff', 0.05);
        line3(ankle, { x: foot.x + 0.14, y: Math.max(0.1, foot.y + 0.05), z: foot.z },
              'rgba(255,255,255,.85)', 0.035);
        /* clavos */
        if (foot.y < 0.14) {
          ctx.fillStyle = 'rgba(240,244,250,.95)';
          [0.02, 0.14, 0.26].forEach(function (off) {
            var sp = proj({ x: foot.x + off, y: 0.015, z: foot.z });
            if (sp) { ctx.beginPath(); ctx.arc(sp.x, sp.y, Math.max(1.2, sp.s * 0.018), 0, Math.PI * 2); ctx.fill(); }
          });
        }
      }
      /* Polvo de los apoyos (v5.9): nace en el pie que planta y se
         queda atrás; ya no es una nube genérica tras el atleta. */
      if (anim && anim.dust && anim.dust.length && !calmVisuals()) {
        anim.dust.forEach(function (d) {
          var dustP = proj(d);
          if (!dustP) return;
          ctx.fillStyle = 'rgba(214,178,128,' + (0.42 * Math.min(1, d.life * 2.4)) + ')';
          ctx.beginPath();
          ctx.arc(dustP.x, dustP.y, Math.max(2, dustP.s * 0.09), 0, Math.PI * 2);
          ctx.fill();
        });
      }
      /* Brazos de la zancada (v5.9): de frente la mano de lanzar va
         quieta junto a la oreja y solo bombea la libre; al cruzar se
         extiende atrás con la mezcla, sin corte. En bloqueo/apunta
         se mezcla a la postura final y en vuelo, al latigazo. */
      var elbowT = gaitElbowT, handT = gaitHandT, elbowF = gaitElbowF, handF = gaitHandF;
      if (bb > 0 && stage !== 'vuelo') {
        elbowT = mixJ(elbowT, { x: chest.x - 0.33, y: chest.y + 0.02, z: -0.3 });
        handT = mixJ(handT, { x: chest.x - 0.58, y: chest.y + 0.13, z: -0.34 });
        elbowF = mixJ(elbowF, { x: chest.x + 0.24, y: chest.y - 0.20, z: 0.3 });
        handF = mixJ(handF, { x: chest.x + 0.46, y: chest.y - 0.04, z: 0.32 });
      }
      if (stage === 'vuelo') {
        elbowT = { x: chest.x + 0.24, y: chest.y + 0.24, z: -0.28 };
        handT = { x: chest.x + 0.44, y: chest.y + 0.42, z: -0.3 };
        elbowF = { x: chest.x - 0.20, y: chest.y - 0.26, z: 0.3 };
        handF = { x: chest.x - 0.36, y: chest.y - 0.46, z: 0.34 };
      }
      if (!running && stage === 'frente') {
        elbowT = { x: chest.x + 0.02, y: chest.y - 0.10, z: -0.48 };
        handT = { x: chest.x + 0.12, y: chest.y + 0.18, z: -0.30 };
        elbowF = { x: chest.x - 0.04, y: chest.y - 0.28, z: 0.3 };
        handF = { x: chest.x + 0.10, y: chest.y - 0.10, z: 0.32 };
      }
      /* Cuerpo bueno en competición (v7.4): la malla única de
         Cartas animada con estas articulaciones. Fuera el atleta
         por piezas: la equipación es la superficie del cuerpo. */
      /* v7.5: el brazo de lanzar va hacia la cámara (+z) y el libre
         al fondo. Antes el de lanzar quedaba tras el tronco y la
         jabalina parecía atravesarle la cabeza. La zancada da el
         lado de lanzar en -z; aquí se espeja solo para pintar. */
      elbowT = { x: elbowT.x, y: elbowT.y, z: -elbowT.z };
      handT = { x: handT.x, y: handT.y, z: -handT.z };
      elbowF = { x: elbowF.x, y: elbowF.y, z: -elbowF.z };
      handF = { x: handF.x, y: handF.y, z: -handF.z };
      var meshTwist = Math.max(pose.twist || 0, bb);
      drawCompetitionBody(ctx, proj, cam, look, {
        ax: ax, twist: meshTwist, number: rival ? '7' : '1',
        joints: [hip, chest, head, kneeL, footL, kneeR, footR,
          { x: chest.x + meshTwist * 0.14, y: chest.y + 0.04, z: chest.z - 0.24 * bw },
          elbowF, handF,
          { x: chest.x - meshTwist * 0.18, y: chest.y + 0.04, z: chest.z + 0.24 * bw },
          elbowT, handT]
      });
      if (!flight) {
        var ang = (match ? match.angle : 38) * Math.PI / 180;
        /* Punta estable en carrera: casi plana de frente y subiendo
           un poco al cruzar, mezclado sin saltos (v5.9). */
        if (stage === 'frente' || stage === 'cruce') {
          ang = 0.07 + pose.blend * 0.08 + Math.sin(ga.cycle * Math.PI) * 0.008;
        }
        var dir = { x: Math.cos(ang), y: Math.sin(ang) };
        function jpt(along) {
          return { x: handT.x + dir.x * along, y: handT.y + dir.y * along, z: handT.z };
        }
        var jc = { cola: look.cola.color, asta: look.asta.color,
          encordado: look.encordado.color, punta: look.punta.color };
        line3(jpt(-1.3), jpt(-0.82), jc.cola, 0.055);
        line3(jpt(-0.82), jpt(-0.14), jc.asta, 0.05);
        line3(jpt(-0.14), jpt(0.18), '#5a3a1e', 0.085);
        line3(jpt(-0.14), jpt(0.18), jc.encordado, 0.05);
        line3(jpt(0.18), jpt(1.32), jc.asta, 0.05);
        line3(jpt(1.32), jpt(1.58), jc.punta, 0.07);
      }
    }
    /* Fantasma de tu mejor trayectoria (v4.1): arco discontinuo verde
       para comparar el vuelo actual con tu mejor tiro del partido. */
    if (flight && match && match.ghostPoints && match.ghostPoints.length > 2 &&
        who !== 'rival') {
      ctx.save();
      ctx.strokeStyle = 'rgba(61,220,151,.55)';
      ctx.lineWidth = 2;
      ctx.setLineDash([7, 7]);
      ctx.beginPath();
      var ghostStarted = false;
      match.ghostPoints.forEach(function (gp, gi) {
        if (gi % 2) return;
        var gz = (match.aimOffset || 0) * gp.x / 60;
        var gpp = proj({ x: gp.x, y: gp.y, z: gz });
        if (!gpp) return;
        if (!ghostStarted) { ctx.moveTo(gpp.x, gpp.y); ghostStarted = true; }
        else ctx.lineTo(gpp.x, gpp.y);
      });
      if (ghostStarted) ctx.stroke();
      ctx.restore();
    }
    /* Jabalina en vuelo: sombra, estela y cuerpo orientado */
    if (flight) {
      var jz = (match ? (match.aimOffset || 0) : 0) * flight.x / 60;
      var shadow = proj({ x: flight.x, y: 0.04, z: jz });
      if (shadow) {
        /* Sombra de vuelo (v3.9): cuanto más alta va la jabalina, más
           pequeña, clara y desplazada cae su sombra, como de verdad. */
        var shH = Math.max(0, Math.min(1, flight.y / 18));
        ctx.fillStyle = 'rgba(0,0,0,' + (0.38 - shH * 0.22).toFixed(2) + ')';
        ctx.beginPath();
        ctx.ellipse(shadow.x + shadow.s * shH * 0.7, shadow.y,
          Math.max(3, shadow.s * (0.95 - shH * 0.45)),
          Math.max(1.5, shadow.s * (0.2 - shH * 0.08)), 0, 0, Math.PI * 2);
        ctx.fill();
      }
      if (flight.trail && flight.trail.length > 2 && !flight.landed) {
        /* Cinta de estela con grosor, como en los juegos de deporte */
        ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        for (var rib = 1; rib < flight.trail.length; rib++) {
          var ra = flight.trail[rib - 1], rb = flight.trail[rib];
          var raz = (match ? (match.aimOffset || 0) : 0) * ra.x / 60;
          var rbz = (match ? (match.aimOffset || 0) : 0) * rb.x / 60;
          var rpa = proj({ x: ra.x, y: ra.y, z: raz });
          var rpb = proj({ x: rb.x, y: rb.y, z: rbz });
          if (!rpa || !rpb) continue;
          ctx.strokeStyle = 'rgba(255,210,74,' + (0.05 + rib / flight.trail.length * 0.3) + ')';
          ctx.lineWidth = Math.max(1.5, rpb.s * 0.16 * rib / flight.trail.length);
          ctx.beginPath(); ctx.moveTo(rpa.x, rpa.y); ctx.lineTo(rpb.x, rpb.y); ctx.stroke();
        }
      }
      if (flight.trail) {
        flight.trail.forEach(function (tp, i) {
          var tpz = (match ? (match.aimOffset || 0) : 0) * tp.x / 60;
          var pp3 = proj({ x: tp.x, y: tp.y, z: tpz });
          if (!pp3) return;
          ctx.fillStyle = 'rgba(255,210,74,' + (0.08 + i / Math.max(1, flight.trail.length) * 0.35) + ')';
          ctx.beginPath();
          ctx.arc(pp3.x, pp3.y, Math.max(1.5, pp3.s * 0.07), 0, Math.PI * 2);
          ctx.fill();
        });
      }
      var ja = flight.pitch != null ? flight.pitch : (flight.angle || 0);
      /* Jabalina entera en vuelo (v7.1): tramos solapados de cola a
         punta (JF.flightJavelinSegments, sin huecos) con los colores
         equipados y flexión continua: los extremos no se mueven y el
         centro cede, como la de verdad. Nada desaparece. */
      var lookF = JF.athleteLook(state);
      var flexAmp = flight.landed ? 0 : Math.sin(time * 26) * 0.035 * (1 - (flight.p || 0));
      function javPt(t) {
        var flexHere = flexAmp * Math.sin(Math.PI * (t + 1.72) / 3.56);
        return {
          x: flight.x + Math.cos(ja) * t - Math.sin(ja) * flexHere,
          y: Math.max(0.03, flight.y + Math.sin(ja) * t + Math.cos(ja) * flexHere),
          z: jz
        };
      }
      var javColors = {
        cola: lookF.cola ? lookF.cola.color : rarityColor(JF.equippedRarity(state)),
        astaTrasera: lookF.asta ? lookF.asta.color : '#dfe8f2',
        encordado: lookF.encordado ? lookF.encordado.color : '#5a3a1e',
        astaDelantera: lookF.asta ? lookF.asta.color : '#dfe8f2',
        punta: lookF.punta ? lookF.punta.color : '#ffd24a'
      };
      JF.flightJavelinSegments().forEach(function (sg) {
        line3(javPt(sg.from), javPt(sg.to), javColors[sg.id] || '#dfe8f2', sg.width);
      });
      /* Luz sobre el asta: hilo claro continuo cola->punta. */
      line3(javPt(-1.6), javPt(1.7), 'rgba(255,255,255,.5)', 0.028);
      var tipJ = javPt(1.84);
      /* Brillo metálico en la punta */
      var glint = proj(tipJ);
      if (glint && !flight.landed) {
        var gs = Math.max(5, glint.s * 0.34) * (0.75 + Math.sin(time * 14) * 0.25);
        ctx.strokeStyle = 'rgba(255,255,230,.95)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(glint.x - gs, glint.y); ctx.lineTo(glint.x + gs, glint.y);
        ctx.moveTo(glint.x, glint.y - gs); ctx.lineTo(glint.x, glint.y + gs);
        ctx.stroke();
      }
      /* Ápice (v3.8): marca el punto más alto alcanzado, como el
         gráfico de trayectoria de la tele, con su altura. */
      if (flight.trail && flight.trail.length > 4) {
        var apexPt = flight.trail.reduce(function (a, tp) {
          return tp.y > a.y ? tp : a;
        }, flight.trail[0]);
        if (apexPt.y > 3 && flight.y < apexPt.y - 0.4) {
          var apexZ = (match ? (match.aimOffset || 0) : 0) * apexPt.x / 60;
          var apexP = proj({ x: apexPt.x, y: apexPt.y, z: apexZ });
          if (apexP) {
            var apexGround = proj({ x: apexPt.x, y: 0.05, z: apexZ });
            if (apexGround) {
              ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = 1.6;
              ctx.setLineDash([4, 6]);
              ctx.beginPath(); ctx.moveTo(apexP.x, apexP.y); ctx.lineTo(apexGround.x, apexGround.y); ctx.stroke();
              ctx.setLineDash([]);
            }
            ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 2;
            ctx.setLineDash([5, 5]);
            ctx.beginPath(); ctx.arc(apexP.x, apexP.y, 10, 0, Math.PI * 2); ctx.stroke();
            ctx.setLineDash([]);
            ctx.font = '800 ' + Math.max(11, Math.min(16, apexP.s * 0.34)) + 'px system-ui';
            ctx.textAlign = 'center';
            ctx.fillStyle = 'rgba(8,14,48,.75)';
            var apexText = 'ápice ' + apexPt.y.toFixed(1).replace('.', ',') + ' m';
            var apexW = ctx.measureText(apexText).width + 16;
            /* Placa acotada al lienzo: en móvil el ápice puede caer
               cerca del borde y el texto se cortaba (v3.9). */
            var apexCx = Math.max(apexW / 2 + 4, Math.min(W - apexW / 2 - 4, apexP.x));
            var apexY = apexP.y < 96 ? apexP.y + 16 : apexP.y - 38;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(apexCx - apexW / 2, apexY, apexW, 24, 8);
            else ctx.rect(apexCx - apexW / 2, apexY, apexW, 24);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.fillText(apexText, apexCx, apexY + 17);
          }
        }
      }
      /* Estelas de viento en vuelo (v3.9, reforzadas): nueve líneas
         de aire con punta de flecha junto a la jabalina; dirección,
         largo y color dicen el viento de un vistazo (verdes a favor,
         rosas en contra) y el rótulo bajo la distancia lo confirma. */
      var wRead = JF.windRead(match ? match.wind : 0);
      if (!flight.landed && match && Math.abs(match.wind) > 0.6 && !calmVisuals()) {
        ctx.lineCap = 'round';
        for (var ws = 0; ws < 9; ws++) {
          var wOff = (ws - 4) * 0.72;
          var wPhase = ((time * (2.4 + Math.abs(match.wind) * 0.7) + ws * 0.23) % 1);
          var wX = flight.x + (wPhase - 0.5) * 18 * wRead.direction;
          var wY = Math.max(0.35, flight.y + wOff + Math.sin(time * 3.4 + ws * 1.7) * 0.28);
          var wLen = wRead.direction * (1.1 + Math.abs(match.wind) * 0.42);
          var wA = proj({ x: wX, y: wY, z: jz + wOff * 0.45 });
          var wB = proj({ x: wX + wLen, y: wY, z: jz + wOff * 0.45 });
          if (!wA || !wB) continue;
          var wAlpha = (0.14 + wPhase * 0.5) * (0.45 + wRead.intensity * 0.75);
          ctx.strokeStyle = wRead.streakColor + wAlpha.toFixed(2) + ')';
          ctx.lineWidth = 2.2 + wRead.intensity * 1.8;
          ctx.beginPath(); ctx.moveTo(wA.x, wA.y); ctx.lineTo(wB.x, wB.y);
          /* punta de flecha en el sentido del viento */
          var ah = 6 + wRead.intensity * 5;
          ctx.moveTo(wB.x, wB.y);
          ctx.lineTo(wB.x - wRead.direction * ah, wB.y - ah * 0.55);
          ctx.moveTo(wB.x, wB.y);
          ctx.lineTo(wB.x - wRead.direction * ah, wB.y + ah * 0.55);
          ctx.stroke();
        }
      }
      /* distancia en vivo */
      ctx.fillStyle = 'rgba(8,14,48,.78)';
      var bw = Math.min(240, W * 0.42);
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(W / 2 - bw / 2, H * 0.16, bw, 52, 16);
      else ctx.rect(W / 2 - bw / 2, H * 0.16, bw, 52);
      ctx.fill();
      ctx.fillStyle = '#ffd24a';
      ctx.font = '900 ' + Math.round(Math.min(34, W * 0.07)) + 'px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(flight.x.toFixed(1).replace('.', ',') + ' m', W / 2, H * 0.16 + 37);
      if (!flight.landed && match && Math.abs(match.wind) > 0.6) {
        ctx.font = '800 ' + Math.max(11, Math.min(15, W * 0.032)) + 'px system-ui';
        var wLabel = wRead.label + ' · ideal ' + Math.round(wRead.ideal) + '°';
        var wLabW = ctx.measureText(wLabel).width + 22;
        ctx.fillStyle = wRead.kind === 'favor' ? 'rgba(6,60,38,.82)' : 'rgba(74,10,38,.82)';
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(W / 2 - wLabW / 2, H * 0.16 + 58, wLabW, 26, 13);
        else ctx.rect(W / 2 - wLabW / 2, H * 0.16 + 58, wLabW, 26);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillText(wLabel, W / 2, H * 0.16 + 76);
      }
      /* Lectura en directo (v4.8): cuánto falta para la marca a batir
         mientras vuela, como el gráfico de la tele. */
      if (match) {
        var chaseTarget = match.modeId === 'diana' ? match.target
          : who === 'rival' ? bestOf(match.you) : bestOf(match.rivalThrows);
        var chaseText = JF.liveChaseLabel(flight.x, chaseTarget, match.modeId);
        if (chaseText) {
          ctx.font = '900 ' + Math.max(11, Math.min(16, W * 0.034)) + 'px system-ui';
          var chaseW = ctx.measureText(chaseText).width + 24;
          var chaseY = H * 0.16 + (Math.abs(match.wind) > 0.6 && !flight.landed ? 92 : 60);
          ctx.fillStyle = chaseText.indexOf('¡') === 0
            ? 'rgba(6,80,48,.88)' : 'rgba(8,14,48,.82)';
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(W / 2 - chaseW / 2, chaseY, chaseW, 27, 13);
          else ctx.rect(W / 2 - chaseW / 2, chaseY, chaseW, 27);
          ctx.fill();
          ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
          ctx.fillText(chaseText, W / 2, chaseY + 19);
        }
      }
      if (flight.landed) {
        /* Bandera y anillo donde ha clavado la jabalina (v2.8). */
        line3({ x: flight.x, y: 0, z: jz }, { x: flight.x, y: 2.4, z: jz }, '#ffffff', 0.08);
        poly([{ x: flight.x, y: 2.4, z: jz }, { x: flight.x + 1.8, y: 2.1, z: jz },
              { x: flight.x, y: 1.8, z: jz }], '#ffd24a');
        var ringP = proj({ x: flight.x, y: 0.06, z: jz });
        if (ringP) {
          ctx.strokeStyle = 'rgba(255,210,74,.95)'; ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.ellipse(ringP.x, ringP.y, Math.max(14, ringP.s * 1.1),
            Math.max(5, ringP.s * 0.3), 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        /* v3.3: ondas en la hierba donde clava, como el impacto en la tele */
        if (!reducedMotion.matches) {
          for (var ringI = 0; ringI < 3; ringI++) {
            var ringP2 = ((time * 0.9 + ringI / 3) % 1);
            var rp3 = proj({ x: flight.x, y: 0.05, z: jz });
            if (!rp3) break;
            ctx.strokeStyle = 'rgba(255,210,74,' + (0.55 * (1 - ringP2)) + ')';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.ellipse(rp3.x, rp3.y, Math.max(10, rp3.s * (0.5 + ringP2 * 2.4)),
              Math.max(4, rp3.s * (0.16 + ringP2 * 0.7)), 0, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
        /* Medición oficial (v3.4): cinta desde la marca hacia el
           pasillo y placa con la distancia junto a la bandera. */
        line3({ x: flight.x, y: 0.07, z: jz }, { x: Math.max(0, flight.x - 9), y: 0.07, z: jz * 0.72 },
          'rgba(255,255,255,.92)', 0.055);
        for (var tape = 1; tape <= 8; tape++) {
          var tapeX = flight.x - tape;
          if (tapeX < 0) break;
          line3({ x: tapeX, y: 0.075, z: jz * (1 - tape * 0.03) - 0.22 },
                { x: tapeX, y: 0.075, z: jz * (1 - tape * 0.03) + 0.22 },
                tape % 2 ? 'rgba(230,57,80,.9)' : 'rgba(34,48,110,.9)', 0.05);
        }
        var plateP = proj({ x: flight.x + 0.7, y: 1.15, z: jz });
        if (plateP) {
          var plateText = flight.x.toFixed(2).replace('.', ',') + ' m';
          ctx.font = '900 ' + Math.max(13, Math.min(26, plateP.s * 0.5)) + 'px system-ui';
          var plateW = ctx.measureText(plateText).width + 22;
          ctx.fillStyle = 'rgba(8,14,48,.88)';
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(plateP.x - plateW / 2, plateP.y - 20, plateW, 36, 10);
          else ctx.rect(plateP.x - plateW / 2, plateP.y - 20, plateW, 36);
          ctx.fill();
          ctx.strokeStyle = '#ffd24a'; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center';
          ctx.fillText(plateText, plateP.x, plateP.y + 5);
        }
        /* Club de metros (v5.0): cartel de tele cuando el tiro entra
           en un club redondo (40, 45, 50…), como en retransmisión. */
        if (flight.x >= 40) {
          var club = Math.floor(flight.x / 5) * 5;
          var clubP = proj({ x: flight.x, y: 3.4, z: jz });
          if (clubP) {
            var clubText = 'CLUB DE LOS ' + club;
            ctx.font = '900 ' + Math.max(12, Math.min(24, clubP.s * 0.46)) + 'px system-ui';
            var clubW = ctx.measureText(clubText).width + 26;
            var pulse = calmVisuals() ? 1 : 1 + Math.sin(time * 5) * 0.03;
            ctx.save();
            ctx.translate(clubP.x, clubP.y); ctx.scale(pulse, pulse);
            ctx.fillStyle = 'rgba(120,72,0,.92)';
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(-clubW / 2, -19, clubW, 38, 12);
            else ctx.rect(-clubW / 2, -19, clubW, 38);
            ctx.fill();
            ctx.strokeStyle = '#ffd24a'; ctx.lineWidth = 2.5; ctx.stroke();
            ctx.fillStyle = '#ffe9a8'; ctx.textAlign = 'center';
            ctx.fillText(clubText, 0, 7);
            ctx.restore();
          }
        }
        /* Juez de sector (v4.4): bandera blanca si el tiro vale y roja
           si es falta, junto a la marca como en una competición real. */
        var judgeX = flight.x + 2.6, judgeZ = jz + 2.2;
        var judgeWave = calmVisuals() ? 0 : Math.sin(time * 7) * 0.08;
        line3({ x: judgeX, y: 0, z: judgeZ }, { x: judgeX, y: 0.82, z: judgeZ }, '#18213d', 0.16);
        line3({ x: judgeX, y: 0.82, z: judgeZ }, { x: judgeX, y: 1.34, z: judgeZ }, '#f2f5ff', 0.24);
        line3({ x: judgeX, y: 1.28, z: judgeZ },
              { x: judgeX + 0.52, y: 1.62 + judgeWave, z: judgeZ }, '#f0b48a', 0.11);
        var judgeHead = proj({ x: judgeX, y: 1.52, z: judgeZ });
        if (judgeHead) {
          ctx.fillStyle = '#f0b48a';
          ctx.beginPath(); ctx.arc(judgeHead.x, judgeHead.y, Math.max(3, judgeHead.s * 0.13), 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#18213d';
          ctx.beginPath(); ctx.arc(judgeHead.x, judgeHead.y - Math.max(1, judgeHead.s * 0.05),
            Math.max(3, judgeHead.s * 0.13), Math.PI, Math.PI * 2); ctx.fill();
        }
        poly([{ x: judgeX + 0.52, y: 1.62 + judgeWave, z: judgeZ },
              { x: judgeX + 1.28, y: 1.78 + judgeWave, z: judgeZ },
              { x: judgeX + 1.28, y: 1.38 + judgeWave, z: judgeZ },
              { x: judgeX + 0.52, y: 1.30 + judgeWave, z: judgeZ }],
             flight.foul ? '#e63950' : '#ffffff');
        for (var dd = 0; dd < 14; dd++) {
          var dp = proj({ x: flight.x + Math.sin(dd * 2.4) * 0.8, y: Math.abs(Math.cos(dd * 1.7)) * 0.7, z: jz + Math.cos(dd * 1.9) * 0.5 });
          if (!dp) continue;
          ctx.fillStyle = 'rgba(120,84,40,.9)';
          ctx.beginPath(); ctx.arc(dp.x, dp.y, Math.max(2, dp.s * 0.06), 0, Math.PI * 2); ctx.fill();
        }
        /* v4.0: salpicadura de hierba al clavar, briznas saliendo del
           impacto como en la repetición de la tele. */
        if (!calmVisuals()) {
          ctx.strokeStyle = 'rgba(74,190,92,.9)'; ctx.lineCap = 'round';
          for (var gb = 0; gb < 18; gb++) {
            var gph = (time * 1.4 + gb / 18) % 1;
            var gp = proj({ x: flight.x + Math.sin(gb * 2.9) * (0.25 + gph * 1.15),
              y: 0.08 + Math.sin(gph * Math.PI) * (0.45 + (gb % 4) * 0.16),
              z: jz + Math.cos(gb * 2.2) * (0.2 + gph * 0.75) });
            if (!gp) continue;
            ctx.lineWidth = Math.max(1.5, gp.s * 0.045);
            ctx.beginPath(); ctx.moveTo(gp.x, gp.y);
            ctx.lineTo(gp.x + Math.sin(gb * 3.7) * gp.s * 0.22,
              gp.y - gp.s * (0.16 + (gb % 3) * 0.06)); ctx.stroke();
          }
        }
        /* v5.4: polvo de tiza y destellos dorados en la clavada, como
           el plano cerrado de la repetición. Fuera en modo tranquilo. */
        if (!calmVisuals()) {
          for (var ck = 0; ck < 12; ck++) {
            var cph = (time * 0.8 + ck / 12) % 1;
            var cp2 = proj({ x: flight.x + Math.sin(ck * 2.1) * (0.3 + cph * 1.5),
              y: 0.06 + cph * 0.55, z: jz + Math.cos(ck * 1.8) * (0.25 + cph) });
            if (!cp2) continue;
            ctx.fillStyle = 'rgba(255,252,240,' + (0.34 * (1 - cph)) + ')';
            ctx.beginPath();
            ctx.ellipse(cp2.x, cp2.y, Math.max(3, cp2.s * (0.12 + cph * 0.3)),
              Math.max(2, cp2.s * (0.05 + cph * 0.12)), 0, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = 'rgba(255,210,74,.95)';
          for (var sp = 0; sp < 8; sp++) {
            var sph = (time * 1.7 + sp / 8) % 1;
            var spp = proj({ x: flight.x + Math.sin(sp * 2.8) * (0.2 + sph * 0.9),
              y: 0.25 + sph * 1.1, z: jz + Math.cos(sp * 2.4) * 0.5 });
            if (!spp) continue;
            var sr = Math.max(1.5, spp.s * 0.07 * (1 - sph * 0.5));
            ctx.beginPath();
            ctx.moveTo(spp.x, spp.y - sr * 2.2); ctx.lineTo(spp.x + sr, spp.y);
            ctx.lineTo(spp.x, spp.y + sr * 2.2); ctx.lineTo(spp.x - sr, spp.y);
            ctx.closePath(); ctx.fill();
          }
        }
      }
    }
    /* Charcos de luz de focos de noche / rayos de sol de día (v3.4) */
    if (pal.night) {
      [[18, 0], [48, 0], [78, 0]].forEach(function (pool) {
        var pp4 = proj({ x: pool[0], y: 0.03, z: pool[1] });
        if (!pp4) return;
        var poolGrad = ctx.createRadialGradient(pp4.x, pp4.y, 4, pp4.x, pp4.y, pp4.s * 7);
        poolGrad.addColorStop(0, 'rgba(255,246,191,.20)');
        poolGrad.addColorStop(1, 'rgba(255,246,191,0)');
        ctx.fillStyle = poolGrad;
        ctx.beginPath();
        ctx.ellipse(pp4.x, pp4.y, pp4.s * 7, pp4.s * 1.7, 0, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (!reducedMotion.matches) {
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      for (var ray = 0; ray < 4; ray++) {
        var rayGrad = ctx.createLinearGradient(W * 0.86, H * 0.1, W * (0.2 + ray * 0.18), H);
        rayGrad.addColorStop(0, 'rgba(255,238,180,.10)');
        rayGrad.addColorStop(1, 'rgba(255,238,180,0)');
        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(W * 0.86, H * 0.1);
        ctx.lineTo(W * (0.12 + ray * 0.2), H);
        ctx.lineTo(W * (0.24 + ray * 0.2), H);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }
    /* Viñeta suave: foco en el atleta y la jabalina. */
    var vig = ctx.createRadialGradient(W / 2, H * 0.44, Math.min(W, H) * 0.42,
      W / 2, H * 0.5, Math.max(W, H) * 0.78);
    vig.addColorStop(0, 'rgba(4,8,32,0)');
    vig.addColorStop(1, 'rgba(4,8,32,.34)');
    ctx.fillStyle = vig; ctx.fillRect(0, 0, W, H);
    /* v3.2: luz de retransmisión: calor del sol arriba a la derecha y
       suelo con profundidad (más oscuro y saturado cerca de cámara). */
    var sunWash = ctx.createLinearGradient(W, 0, 0, H);
    sunWash.addColorStop(0, pal.night ? 'rgba(120,150,255,.10)' : 'rgba(255,214,120,.16)');
    sunWash.addColorStop(0.55, 'rgba(255,214,120,0)');
    sunWash.addColorStop(1, 'rgba(8,30,18,.20)');
    ctx.fillStyle = sunWash; ctx.fillRect(0, 0, W, H);
    /* v3.5: grado de retransmisión: contraste cálido arriba, sombra
       fría abajo y motas de polvo/polen flotando en la luz. Barato
       (dos degradados + 22 motas) y da profundidad de tele. */
    var grade = ctx.createLinearGradient(0, 0, 0, H);
    grade.addColorStop(0, pal.night ? 'rgba(70,100,220,.10)' : 'rgba(255,190,90,.10)');
    grade.addColorStop(0.5, 'rgba(0,0,0,0)');
    grade.addColorStop(1, 'rgba(6,20,44,.16)');
    ctx.fillStyle = grade; ctx.fillRect(0, 0, W, H);
    if (!calmVisuals()) {
      for (var mote = 0; mote < 22; mote++) {
        var mx2 = ((mote * 197 + time * (9 + mote % 5)) % (W + 40)) - 20;
        var my2 = H * (0.18 + (mote % 7) * 0.1) + Math.sin(time * 0.8 + mote * 2.1) * 7;
        ctx.fillStyle = pal.night ? 'rgba(190,210,255,.35)' : 'rgba(255,244,200,.42)';
        ctx.beginPath(); ctx.arc(mx2, my2, 1.4 + (mote % 3), 0, Math.PI * 2); ctx.fill();
      }
    }
    /* Viento visible: partículas que cruzan el campo */
    if (match && Math.abs(match.wind) > 0.4) {
      ctx.strokeStyle = match.wind > 0 ? safePalette().windFavor : safePalette().windContra;
      ctx.lineWidth = 3; ctx.lineCap = 'round';
      for (var wi = 0; wi < 26; wi++) {
        var wx = ((wi * 23 + time * match.wind * 7) % 110 + 110) % 110 - 8;
        var wy = 1 + (wi % 5) * 0.9;
        var wz = -12 + (wi * 7) % 24;
        var wa = proj({ x: wx, y: wy, z: wz });
        var wb = proj({ x: wx + Math.sign(match.wind) * 2.2, y: wy, z: wz });
        if (!wa || !wb) continue;
        ctx.beginPath(); ctx.moveTo(wa.x, wa.y);
        ctx.quadraticCurveTo((wa.x + wb.x) / 2, (wa.y + wb.y) / 2 - 7, wb.x, wb.y); ctx.stroke();
        if (wi % 4 === 0) { /* hojas que delatan el viento de un vistazo */
          ctx.fillStyle = match.wind > 0 ? 'rgba(150,230,160,.9)' : 'rgba(255,190,150,.9)';
          ctx.save(); ctx.translate(wb.x, wb.y); ctx.rotate(time * 6 + wi);
          ctx.beginPath(); ctx.ellipse(0, 0, 6, 3, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        }
      }
    }
    applyDaylight(ctx, W, H, !!pal.night);
    drawWeatherOverlay(ctx, W, H, time, !!pal.night);
    /* v5.2 profundidad de retransmisión: siluetas de público en las
       esquinas inferiores y rótulo del ejercicio activo. Solo bordes:
       el muñeco, la jabalina y el panel de sección quedan libres. */
    ctx.save();
    ctx.fillStyle = pal.night ? 'rgba(3,6,24,.52)' : 'rgba(8,18,44,.38)';
    [-0.02, 0.035, 0.09].forEach(function (fx, i) {
      var hx = W * fx, hy = H * (1.015 - i * 0.012), hr = Math.min(W, H) * (0.045 + i * 0.008);
      ctx.beginPath(); ctx.arc(hx, hy - hr * 1.25, hr, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(hx, hy + hr * 0.55, hr * 1.55, hr * 1.05, 0, Math.PI, Math.PI * 2); ctx.fill();
    });
    [1.02, 0.965, 0.91].forEach(function (fx, i) {
      var hx = W * fx, hy = H * (1.015 - i * 0.012), hr = Math.min(W, H) * (0.045 + i * 0.008);
      ctx.beginPath(); ctx.arc(hx, hy - hr * 1.25, hr, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(hx, hy + hr * 0.55, hr * 1.55, hr * 1.05, 0, Math.PI, Math.PI * 2); ctx.fill();
    });
    if (match && match.drill && !match.finished) {
      var drillText = 'EJERCICIO · ' + match.drill.title;
      ctx.font = '900 ' + Math.max(11, Math.min(17, W * 0.018)) + 'px system-ui';
      var drillW = Math.min(W * 0.72, ctx.measureText(drillText).width + 34);
      var drillX = Math.max(12, W * 0.018), drillY = H * (W < H ? 0.155 : 0.17);
      ctx.fillStyle = 'rgba(6,10,38,.78)';
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(drillX, drillY, drillW, 34, 11);
      else ctx.rect(drillX, drillY, drillW, 34);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,210,74,.9)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#ffd24a';
      ctx.beginPath(); ctx.arc(drillX + 16, drillY + 17, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left';
      ctx.fillText(drillText, drillX + 28, drillY + 22, drillW - 36);
    }
    ctx.restore();
    /* v5.3 acabado de cámara: destello anamórfico y bokeh de focos
       en las esquinas. Muy barato, fuera en modo tranquilo y sin
       tapar atleta, jabalina ni panel. */
    if (!calmVisuals()) {
      ctx.save();
      var flareY = H * (pal.night ? 0.16 : 0.13);
      var flare = ctx.createLinearGradient(0, flareY, W, flareY);
      flare.addColorStop(0, 'rgba(120,190,255,0)');
      flare.addColorStop(0.72, pal.night ? 'rgba(150,190,255,.20)' : 'rgba(255,226,150,.24)');
      flare.addColorStop(1, 'rgba(120,190,255,0)');
      ctx.fillStyle = flare;
      ctx.fillRect(0, flareY - 2, W, 4);
      for (var bk = 0; bk < 10; bk++) {
        var bx = W * (bk < 5 ? 0.025 + bk * 0.035 : 0.975 - (bk - 5) * 0.035);
        var by = H * (0.08 + (bk % 3) * 0.055) + Math.sin(time * 0.7 + bk * 1.9) * 4;
        var br = Math.min(W, H) * (0.018 + (bk % 3) * 0.008);
        var bg = ctx.createRadialGradient(bx, by, 1, bx, by, br);
        bg.addColorStop(0, pal.night ? 'rgba(190,215,255,.30)' : 'rgba(255,244,190,.34)');
        bg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = bg;
        ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
    /* v3.6 profundidad de cámara: hierba desenfocada en primer plano,
       barata y sin tapar al atleta (solo esquinas inferiores). */
    ctx.save();
    ctx.strokeStyle = pal.night ? 'rgba(20,70,45,.55)' : 'rgba(18,92,45,.5)';
    ctx.lineCap = 'round';
    for (var fg = 0; fg < 34; fg++) {
      var side = fg < 17 ? 0 : 1;
      var fx = side ? W - (fg - 17) * W * 0.012 : fg * W * 0.012;
      var fh = H * (0.05 + (fg % 5) * 0.012);
      var swayFg = calmVisuals() ? 0 : Math.sin(time * 1.7 + fg) * 4 +
        (match ? match.wind * 1.6 : 0);
      ctx.lineWidth = 3 + (fg % 3);
      ctx.beginPath(); ctx.moveTo(fx, H + 4);
      ctx.quadraticCurveTo(fx + swayFg * 0.4, H - fh * 0.55, fx + swayFg, H - fh);
      ctx.stroke();
    }
    ctx.restore();
    /* Cine de vuelo (v6.0): bandas de retransmisión que entran al
       salir la jabalina y estelas de velocidad en los bordes en el
       crucero. Fuera en modo tranquilo; nunca tapan el centro. */
    if (flight && !calmVisuals()) {
      var fp = flight.p == null ? 1 : flight.p;
      var barIn = Math.min(1, fp / 0.12) * (flight.landed ? 0.55 : 1);
      var barH = H * 0.035 * barIn;
      ctx.fillStyle = 'rgba(3,6,24,.62)';
      ctx.fillRect(0, 0, W, barH); ctx.fillRect(0, H - barH, W, barH);
      if (!flight.landed && fp > 0.1 && fp < 0.88) {
        ctx.save();
        ctx.lineCap = 'round';
        for (var sl = 0; sl < 14; sl++) {
          var sly = H * (0.08 + (sl % 7) * 0.13);
          var slx = W - ((sl * 173 + time * 620) % (W * 0.55));
          var sllen = W * (0.05 + (sl % 3) * 0.025);
          var edge = sly < H * 0.3 || sly > H * 0.72;
          if (!edge) continue;
          ctx.strokeStyle = 'rgba(255,255,255,' + (0.10 + (sl % 3) * 0.05) + ')';
          ctx.lineWidth = 2 + (sl % 2);
          ctx.beginPath(); ctx.moveTo(slx, sly); ctx.lineTo(slx + sllen, sly); ctx.stroke();
        }
        ctx.restore();
      }
    }
    drawJudgeInset(ctx, W, H, flight, time);
  }
  function drawMatchScene(flight, t, who) {
    try {
      drawMatchScene3D(flight, t, who);
    } catch (err) {
      /* Reserva 2D: el partido nunca se queda sin escena ni pillado. */
      drawMatchScene2D(flight, t, who);
    }
  }

  function drawMatchScene2D(flight, t, who) {
    var c = $('match-canvas'), ctx = c.getContext('2d');
    var camX = -6, scale = 9;
    if (flight && flight.x > 18) { camX = flight.x - 18; }
    if (flight && flight.landed) { scale = 12.5; camX = flight.x - 34; }
    var groundY = drawStadium(ctx, c.width, c.height, camX, scale, t || 0,
      match ? match.excitement : 0.25, match ? match.venue : JF.currentVenue(state));
    /* marca objetivo en modo diana */
    if (match && match.target) {
      var tx = (match.target - camX) * scale + 90;
      if (tx > -30 && tx < c.width + 30) {
        ctx.strokeStyle = '#ffd24a'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(tx, groundY - 46); ctx.lineTo(tx, groundY + 8); ctx.stroke();
        ctx.fillStyle = '#ffd24a';
        ctx.beginPath();
        ctx.moveTo(tx, groundY - 46); ctx.lineTo(tx + 30, groundY - 36); ctx.lineTo(tx, groundY - 26);
        ctx.closePath(); ctx.fill();
        ctx.font = '900 16px system-ui'; ctx.textAlign = 'center';
        ctx.fillText(String(match.target).replace('.', ',') + ' m', tx, groundY - 56);
      }
    }
    /* carrera de aproximación mientras cargas potencia */
    var runProgress = 0;
    if (match && match.charging) runProgress = Math.min(1, match.power * 1.15);
    var athleteX = (0 - camX) * scale + 40 - (1 - runProgress) * (match && match.charging ? 150 : 0);
    var pose = flight ? 'watch' : (match && match.charging ? 'run' : 'throw');
    if (match && match.excitement > 0.85 && flight && flight.landed) pose = 'celebrate';
    if (athleteX > -80) drawAthlete(ctx, athleteX, groundY, pose, t || 0);
    if (flight && match && match.ghostPoints && who !== 'rival') {
      ctx.save(); ctx.strokeStyle = 'rgba(61,220,151,.55)'; ctx.lineWidth = 2;
      ctx.setLineDash([7, 7]); ctx.beginPath();
      match.ghostPoints.forEach(function (gp, gi) {
        if (gi % 2) return;
        var gx = (gp.x - camX) * scale + 90;
        var gy = groundY - gp.y * scale * 0.62;
        if (gi === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
      });
      ctx.stroke(); ctx.restore();
    }
    if (flight) {
      var jx = (flight.x - camX) * scale + 90;
      var jy = groundY - flight.y * scale * 0.62;
      /* estela */
      if (flight.trail) {
        flight.trail.forEach(function (tp, i) {
          ctx.fillStyle = 'rgba(255,210,74,' + (0.05 + i / flight.trail.length * 0.3) + ')';
          ctx.beginPath();
          ctx.arc((tp.x - camX) * scale + 90, groundY - tp.y * scale * 0.62,
            2 + i / flight.trail.length * 5, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      drawJavelin(ctx, jx, jy, flight.angle, Math.max(118, c.width * 0.17), JF.equippedRarity(state));
      /* distancia en vivo */
      ctx.fillStyle = 'rgba(11,16,38,.75)';
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(c.width / 2 - 86, 14, 172, 44, 14);
      else ctx.rect(c.width / 2 - 86, 14, 172, 44);
      ctx.fill();
      ctx.fillStyle = '#ffd24a'; ctx.font = '900 27px system-ui'; ctx.textAlign = 'center';
      ctx.fillText(flight.x.toFixed(1).replace('.', ',') + ' m', c.width / 2, 46);
      if (match) {
        var chase2 = JF.liveChaseLabel(flight.x,
          match.modeId === 'diana' ? match.target
            : who === 'rival' ? bestOf(match.you) : bestOf(match.rivalThrows),
          match.modeId);
        if (chase2) {
          ctx.font = '900 17px system-ui';
          var chase2W = ctx.measureText(chase2).width + 24;
          ctx.fillStyle = 'rgba(8,14,48,.82)';
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(c.width / 2 - chase2W / 2, 62, chase2W, 28, 14);
          else ctx.rect(c.width / 2 - chase2W / 2, 62, chase2W, 28);
          ctx.fill(); ctx.fillStyle = '#fff';
          ctx.fillText(chase2, c.width / 2, 82);
        }
      }
      if (flight.landed) {
        ctx.fillStyle = 'rgba(90,60,30,.85)';
        ctx.beginPath(); ctx.ellipse(jx + 30, groundY + 4, 30, 8, 0, 0, Math.PI * 2); ctx.fill();
        /* tierra que salta */
        for (var d = 0; d < 12; d++) {
          ctx.fillStyle = 'rgba(120,84,40,' + (0.9 - d * 0.06) + ')';
          ctx.beginPath();
          ctx.arc(jx + 26 + Math.sin(d * 2.4) * 26, groundY - Math.abs(Math.cos(d * 1.7)) * 22,
            3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (who !== 'rival') {
      drawJavelin(ctx, athleteX + 42, groundY - 104, 0.62, 96, JF.equippedRarity(state));
    }
    /* bandera de viento ondeando */
    if (match) {
      var w = match.wind, dir = w >= 0 ? 1 : -1, len = 14 + Math.abs(w) * 9;
      var fx = 34, fy = 58;
      ctx.strokeStyle = '#f2f5ff'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(fx, fy - 26); ctx.lineTo(fx, fy + 16); ctx.stroke();
      ctx.fillStyle = Math.abs(w) < 0.4 ? '#a7b4d8' : (w > 0 ? '#3ddc97' : '#ff5d73');
      var wave = Math.sin((t || 0) * 9) * 4 * Math.min(1, Math.abs(w) / 3);
      ctx.beginPath();
      ctx.moveTo(fx, fy - 26);
      ctx.quadraticCurveTo(fx + dir * len * 0.6, fy - 24 + wave, fx + dir * len, fy - 16 + wave);
      ctx.quadraticCurveTo(fx + dir * len * 0.6, fy - 10 + wave, fx, fy - 8);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.95)';
      ctx.font = 'bold 15px system-ui'; ctx.textAlign = 'left';
      ctx.fillText(windText(match.wind), 16, 30);
    }
  }
  function animateFlight(result, done, slowFactor, who, onProgress) {
    var pts = (result && result.points && result.points.length)
      ? result.points : [{ x: 0, y: 1.9 }, { x: result ? result.rawDistance || 0 : 0, y: 0 }];
    var settled = false;
    var flightAnimToken = match ? match.token : 0;
    function staleFlight() { return !match || match.token !== flightAnimToken; }
    function settle() {
      if (settled) return;
      settled = true;
      clearTimeout(fallbackId);
      done();
    }
    /* Vuelo largo (v7.0): presentación por distancia, ~3,5 s en un
       tiro de 45 m y ~4,5 s en uno de 85 m; la repetición estira más. */
    var presentation = JF.flightPresentation(result, {
      rival: who === 'rival', calm: calmVisuals(), slowFactor: slowFactor || 0 });
    var duration = presentation.durationMs;
    /* Red de seguridad: si requestAnimationFrame se pausa (pantalla
       apagada, cambio de app, notificación), el vuelo termina igual por
       temporizador. Antes esto dejaba el juego pillado en la suelta. */
    var fallbackId = setTimeout(function () {
      if (staleFlight()) { settled = true; return; }
      var lastPt = pts[pts.length - 1];
      try {
        drawMatchScene({ x: lastPt.x, y: lastPt.y, angle: -0.6, landed: true, trail: [], p: 1, foul: result && result.foul }, 0, who);
        if (onProgress) onProgress(1);
      } catch (err) { /* el partido sigue aunque falle el dibujo */ }
      settle();
    }, duration + 1400);
    if (reducedMotion.matches) {
      var lastPt2 = pts[pts.length - 1];
      drawMatchScene({ x: lastPt2.x, y: lastPt2.y, angle: -0.6, landed: true, trail: [], p: 1, foul: result && result.foul }, 0, who);
      if (onProgress) onProgress(1);
      setTimeout(settle, 250);
      return;
    }
    if (match && !slowFactor) {
      sfx.windFlight(match.wind);
      var chaseGoal = match.modeId === 'diana' ? match.target
        : who === 'rival' ? bestOf(match.you) : bestOf(match.rivalThrows);
      var projected = result && isFinite(result.rawDistance) ? result.rawDistance
        : result && isFinite(result.distance) ? result.distance : 0;
      if (chaseGoal > 0 && projected > chaseGoal && !(result && result.foul)) {
        matchTimeout(function () { sfx.crowdSwell(); buzz(12); }, duration * 0.58);
      }
    }
    var start = performance.now();
    var crossedMarks = {};
    /* Cámara lenta de clavada (v6.0, como la repetición de la tele
       en los juegos de deporte): si el tiro va para batir la marca
       o es decisivo, el último tramo se estira un poco. El reloj
       total no cambia: se gana tiempo al final y se pierde al
       principio, así el watchdog y la duración quedan igual. */
    var projectedDist = result && isFinite(result.rawDistance) ? result.rawDistance : 0;
    var slowLanding = !slowFactor && !calmVisuals() && !(result && result.foul) &&
      projectedDist > 0 && match &&
      (isDecisiveThrow() || projectedDist > (state.record || 0) ||
       projectedDist > bestOf(who === 'rival' ? match.you : match.rivalThrows));
    function warpP(raw) {
      /* Reloj del vuelo (v7.0): salida explosiva, suspensión en el
         ápice y clavada en cámara lenta si el tiro es grande. */
      return JF.flightTimeWarp(raw, slowLanding || presentation.big);
    }
    var lastShownMeter = -1;
    function frame(now) {
      if (settled) return;
      if (staleFlight()) { settled = true; clearTimeout(fallbackId); return; }
      /* Causa raíz del atasco: el timestamp de requestAnimationFrame puede
         ser anterior al performance.now() capturado al soltar; p salía
         negativo, el índice también, pts[idx] era undefined y la excepción
         mataba la animación sin llamar nunca al callback: botón
         deshabilitado y partido pillado en la suelta. Se acota p y el
         índice, y cualquier error de dibujo termina el vuelo igual. */
      var pRaw = Math.max(0, Math.min(1, (now - start) / duration));
      var p = warpP(pRaw);
      /* Interpolación entre puntos (v6.0): la jabalina y la cámara
         ya no avanzan a saltitos de punto en punto. */
      var fIdx = p * (pts.length - 1);
      var idx = Math.max(0, Math.min(pts.length - 1, Math.floor(fIdx)));
      var frac = Math.max(0, Math.min(1, fIdx - idx));
      var pa = pts[idx];
      var next = pts[Math.min(pts.length - 1, idx + 1)] || pa;
      var pt = { x: pa.x + (next.x - pa.x) * frac,
        y: pa.y + (next.y - pa.y) * frac,
        pitch: pa.pitch != null && next.pitch != null
          ? pa.pitch + (next.pitch - pa.pitch) * frac : pa.pitch };
      var angle = Math.atan2((next.y - pa.y), Math.max(0.01, next.x - pa.x));
      try {
        drawMatchScene({
          x: pt.x, y: pt.y, angle: angle, pitch: pt.pitch, landed: p >= 1, p: p,
          trail: pts.slice(Math.max(0, idx - 30), idx), foul: result && result.foul
        }, now / 1000, who);
        if (onProgress) onProgress(p);
        /* Hitos de sector (v5.5): tic y vibración breve al cruzar
           40/60/80 en vuelo, sin tapar el mensaje del partido. */
        if (!slowFactor && !(result && result.foul)) {
          JF.flightMilestones(pt.x).forEach(function (m) {
            if (!crossedMarks[m]) {
              crossedMarks[m] = true;
              sfx.tick(); buzz(m >= 80 ? [18, 40, 18] : 10);
              $('match-message').textContent = '¡' + m + ' metros y sigue volando!';
            }
          });
          /* Contador en vivo: la distancia subiendo crea la tensión. */
          var shownMeter = Math.floor(pt.x);
          if (shownMeter !== lastShownMeter && pt.x > 8 && p < 0.97) {
            lastShownMeter = shownMeter;
            if (!Object.keys(crossedMarks).length ||
                shownMeter % 10 !== 0) {
              $('match-message').textContent = shownMeter + ' m · ' +
                (pt.y > 9 ? '¡qué altura lleva!' : p > 0.62 ? 'Cayendo… ¿dónde clava?' : 'Volando…');
            }
          }
        }
      } catch (err) { settle(); return; }
      if (pRaw < 1) requestAnimationFrame(frame);
      else setTimeout(settle, 350);
    }
    requestAnimationFrame(frame);
  }

  function showHelp() {
    showModal('<h2>Cómo se juega</h2>' +
      '<ol class="howto" style="text-align:left">' +
      '<li><b>Partido 3D a pantalla completa:</b> al pulsar ¡JUGAR! el partido ocupa toda la pantalla (botón ⛶ para volver a ella si sales).</li>' +
       '<li><b>Lanzar por secciones separadas:</b> una cada vez en el panel de abajo: 1) carrera de frente tocando en el pulso (rejilla de ritmo: cada apoyo se juzga y encadenar secciones sube tu flujo); 2) pasos cruzados alternando lados en el pulso; 3) bloqueo en la ventana verde (el centro clava, el borde tardío arriesga la falta); 4) altura con la ruleta de colores: la aguja oscila de arriba a abajo y sueltas en el verde, que se mueve según el viento (en contra abajo, a favor arriba); 5) suelta deslizando hacia arriba acelerando al final, recta: la estela de tu dedo y la guía te dicen si vas recto o listo para soltar. El vuelo dura unos segundos con contador en vivo: disfruta la cámara.</li>' +
      '<li><b>Viento y altura:</b> con viento en contra lánzala más bajita y plana (unos 35°) y deja que el viento la suba; lanzarla alta en contra solo la frena. Con viento a favor busca más altura (unos 42°), porque el aire no la sostiene. Tras cada tiro, tu entrenador te dice qué fase salió bien y cuánto sumó o restó el viento.</li>' +
      '<li><b>Mapa de caída:</b> en Perfil ves en qué bandas caen tus tiros recientes y cuál es la siguiente banda a conquistar. En vuelo, un tic te avisa al cruzar 40, 60 y 80 metros.</li>' +
      '<li><b>Parte de competición:</b> en Inicio, antes de jugar, ves el cielo del estadio, el viento posible, la superficie, las ventanas si sale en contra o a favor y el peligro del rival según su estilo y vuestro cara a cara.</li>' +
      '<li><b>Cartas por estadio:</b> como las arenas de Clash Royale, cada carta se desbloquea en un estadio y los sobres solo dan cartas de tu estadio o anteriores. La barrita de cada carta enseña las copias que te faltan para mejorarla.</li>' +
      '<li><b>Equipo:</b> una carta por parte (punta, asta, encordado, cola, botas, guante, zapatillas, camiseta, faja y codera). Las botas bloquean al final de la carrera; las zapatillas mandan en la aproximación. Las copias repetidas suben el nivel hasta 10 o se venden por fragmentos para fabricar la carta que te falta.</li>' +
      '<li><b>Partido:</b> gana el mejor de 3 tiros. La marca roja del campo es la que tienes que batir y la verde, tu mejor tiro. Al acabar verás el resultado con la tabla de tiros y tus recompensas: desde ahí puedes <b>jugar otra partida</b>, ver la repetición o <b>volver a Inicio</b>. Abandonar solo sirve para salir a mitad de partido. Modos Diana, Viento extremo y Final a un tiro pagan más; cada día hay reto diario, misiones, sobre gratis y premio por racha de entrada.</li>' +
      '<li><b>Sobres y logros:</b> el cofre se abre y las cartas salen de una en una, de menor a mayor rareza, con más animación cuanto mejor es la carta; toca para revelar la siguiente o salta al resumen. Todo se gana jugando, sin dinero real. La piedad garantiza épica tras 18 sobres sin ella, y los logros de Perfil pagan monedas una vez.</li>' +
      '<li><b>Conjuntos y evento:</b> 160 cartas en 6 conjuntos; equipar 2+ piezas del mismo da sinergia (hasta +10 %). Completa conjuntos en el álbum o gana 3 partidos del evento semanal para conseguir las Leyendas Doradas, que no salen en sobres.</li>' +
      '<li><b>Estadios y pase:</b> hay 7 estadios que se desbloquean por liga o récord, cada uno con su viento y premio. El pase de temporada cambia cada mes: 30 niveles por jugar, premium solo con monedas del juego.</li>' +
      '</ol>' +
      '<button class="btn btn-big" type="button" id="help-ok">¡Entendido!</button>');
    $('help-ok').addEventListener('click', closeModal);
  }

  /* ---------- Navegación e inicio ---------- */
  function showView(view) {
    currentView = view;
    ['home', 'cards', 'packs', 'pass', 'league', 'profile'].forEach(function (v) {
      $('view-' + v).classList.toggle('hidden', v !== view);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.nav-btn'), function (btn) {
      btn.classList.toggle('active', btn.dataset.view === view);
      if (btn.dataset.view === view) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    try { localStorage.setItem('javelinforge_nav_v2', view); } catch (e) { /* ok */ }
    if (dirtyViews[view]) { renderWallet(); renderView(view); }
    window.scrollTo({ top: 0 });
  }
  Array.prototype.forEach.call(document.querySelectorAll('.nav-btn'), function (btn) {
    btn.addEventListener('click', function () { sfx.click(); showView(btn.dataset.view); });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-goto]'), function (btn) {
    btn.addEventListener('click', function () { showView(btn.dataset.goto); });
  });
  $('play-btn').addEventListener('click', function () { dailyMode = false; eventMode = false; pendingDrill = null; startMatch(); });
  $('event-btn').addEventListener('click', function () {
    dailyMode = false; eventMode = true; startMatch(null, true);
  });
  /* Filtros de la colección */
  Array.prototype.forEach.call(document.querySelectorAll('[data-cards-tab]'), function (btn) {
    btn.addEventListener('click', function () {
      cardsTab = btn.dataset.cardsTab;
      slotFilter = 'todas';
      try { localStorage.setItem('javelinforge_cards_tab', cardsTab); } catch (e) { /* ok */ }
      sfx.click(); buzz(12); renderCards();
    });
  });
  bindSpin('javelin-canvas', 'javelin-spin',
    function () { return javelinAngle; },
    function (a) { javelinAngle = a; },
    drawEquippedJavelin);
  bindSpin('wardrobe-canvas', 'athlete-spin',
    function () { return athleteAngle; },
    function (a) { athleteAngle = a; },
    renderWardrobe);
  (function initCardTools() {
    var sel = $('set-filter');
    JF.SETS.forEach(function (x) {
      var opt = document.createElement('option');
      opt.value = x.id; opt.textContent = x.name;
      sel.appendChild(opt);
    });
    $('card-search').addEventListener('input', function (e) {
      cardSearch = e.target.value; renderCards();
    });
    $('rarity-filter').addEventListener('change', function (e) {
      rarityFilter = e.target.value; sfx.click(); renderCards();
    });
    sel.addEventListener('change', function (e) {
      setFilter = e.target.value; sfx.click(); renderCards();
    });
    $('only-new-btn').addEventListener('click', function () {
      onlyNew = !onlyNew;
      this.setAttribute('aria-pressed', String(onlyNew));
      this.classList.toggle('active', onlyNew); sfx.click(); renderCards();
    });
    $('only-fav-btn').addEventListener('click', function () {
      onlyFav = !onlyFav;
      this.setAttribute('aria-pressed', String(onlyFav));
      this.classList.toggle('active', onlyFav); sfx.click(); renderCards();
    });
  })();
  $('pass-claim-all').addEventListener('click', function () {
    var texts = JF.claimAllPassRewards(state);
    if (!texts.length) return;
    sfx.win(); buzz([30, 50, 30]); save(); renderAll();
    toast(texts.length + ' recompensas cobradas');
  });
  $('pass-premium-btn').addEventListener('click', function () {
    var r = JF.buyPremiumPass(state);
    if (!r.ok) { toast('Te faltan monedas para el premium'); return; }
    sfx.win(); buzz([30, 50, 90]); save(); renderAll();
    toast('Premium activado: cobra también las recompensas premium ya ganadas');
  });
  $('daily-btn').addEventListener('click', function () {
    var daily = JF.dailyChallenge(JF.dayKey(), state.division);
    selectedMode = daily.modeId; dailyMode = true;
    startMatch(daily);
  });
  /* Salida del partido (v2.8): Abandonar solo a mitad de partido y con
     confirmación; al acabar mandan Jugar otra partida / Volver a Inicio. */
  $('quit-match').addEventListener('click', askQuitMatch);
  $('quit-stay').addEventListener('click', cancelQuitMatch);
  $('quit-yes').addEventListener('click', function () {
    if (!match || match.flow !== 'confirm-quit') return;
    setMatchFlow('confirm-quit');
    sfx.click();
    exitMatchToHome();
  });
  $('result-again').addEventListener('click', playAgainFromResult);
  $('result-home').addEventListener('click', function () {
    if (!match || (match.flow !== 'result' && match.flow !== 'replay')) return;
    setMatchFlow('home');
    sfx.click();
    exitMatchToHome();
  });
  $('result-replay').addEventListener('click', replayFromResult);
  var throwBtn = $('throw-btn');
  var matchEl = $('match');
  matchEl.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  /* Gesto en todo el partido (v5.6): escena, panel de sección, medidor
     y botón grande son la misma superficie. Antes solo escuchaban el
     canvas y el botón: empezar el arrastre de altura sobre el panel o
     soltar fuera de ellos se perdía y la fase 4 no avanzaba. Abandonar,
     pantalla completa y las hojas de resultado quedan fuera. */
  function isMatchControl(e) {
    return !!(e.target && e.target.closest &&
      e.target.closest('#quit-match, #fs-btn, .match-sheet'));
  }
  matchEl.addEventListener('pointerdown', function (e) {
    if (isMatchControl(e)) return;
    try { matchEl.setPointerCapture(e.pointerId); } catch (err) { /* ok */ }
    if (match) {
      match.heldPointers = match.heldPointers || {};
      if (match.heldPointers[e.pointerId] == null) match.heldPointers[e.pointerId] = false;
    }
    pressDown(e);
  });
  matchEl.addEventListener('pointermove', function (e) {
    if (!isMatchControl(e)) pressMove(e);
  });
  matchEl.addEventListener('pointerup', function (e) {
    if (!isMatchControl(e)) pressUp(e);
    releaseHeldPointer(e);
  });
  function pressCancel(e) {
    if (match && e && e.pointerId != null && isStalePointer(e)) {
      releaseHeldPointer(e); return;
    }
    if (!match || match.finished || match.animating) { releaseHeldPointer(e); return; }
    if (e && e.pointerId != null && match.activePointerId != null &&
        match.activePointerId !== e.pointerId) return;
    /* Cancelación del toque (llamada, gesto del sistema, dedo que sale,
       captura perdida): si estabas en la altura, se fija la que se ve y
       se avanza a la suelta, como si hubieras soltado. En la carrera el
       reloj sigue y en la suelta el botón queda vivo para reintentar. */
    if (match.phase === 'angle' && match.drag) { finalizeAngle(e); return; }
    match.drag = null; match.swipe = null;
    match.activePointerId = null; match.spaceDownPhase = null;
    releaseHeldPointer(e);
    if (match.phase === 'power' || match.phase === 'angle' || match.phase === 'stability') {
      $('throw-btn').disabled = false;
      startNeedle();
    }
  }
  matchEl.addEventListener('pointercancel', pressCancel);
  matchEl.addEventListener('lostpointercapture', pressCancel);
  /* Respaldo fuera del partido (v5.6): si la captura falla y sueltas
     fuera de la escena, el soltar llega por window y fija igual. */
  function outsideMatch(e) {
    /* e.target puede ser window (soltar fuera): contains(window) lanza. */
    return !(e.target instanceof Node && matchEl.contains(e.target));
  }
  window.addEventListener('pointermove', function (e) {
    if (match && (match.drag || match.swipe) && outsideMatch(e)) pressMove(e);
  });
  window.addEventListener('pointerup', function (e) {
    if (match && match.activePointerId != null && outsideMatch(e)) pressUp(e);
  });
  window.addEventListener('pointercancel', function (e) {
    if (match && match.activePointerId != null && outsideMatch(e)) pressCancel(e);
  });
  $('fs-btn').addEventListener('click', function () {
    if (document.fullscreenElement) exitMatchFullscreen();
    else enterMatchFullscreen();
    setTimeout(resizeMatchCanvas, 120);
  });
  document.addEventListener('fullscreenchange', function () {
    setTimeout(resizeMatchCanvas, 60);
    if (match && !match.finished) drawMatchScene(null, performance.now() / 1000);
  });
  window.addEventListener('resize', function () {
    resizeMatchCanvas();
    if (match && !match.finished && !match.animating) drawMatchScene(null, performance.now() / 1000);
  });
  window.addEventListener('blur', pressCancel);
  document.addEventListener('visibilitychange', function () {
    if (!match || match.finished) return;
    if (document.hidden) {
      /* Al ocultar, el reloj de la carrera se pausa: al volver sigue
         donde estaba, sin regalar ni robar toques. */
      if (match.phase === 'power' && match.runStart) match._hiddenAt = performance.now();
      pressCancel();
    } else {
      if (match.phase === 'power' && match.runStart && match._hiddenAt) {
        shiftRunClock(performance.now() - match._hiddenAt);
        match._hiddenAt = 0;
      }
      /* Al volver, rearma aguja y botón si estamos en fase de habilidad;
         si estábamos en vuelo, el fallback/watchdog lo completa. */
      if (match.phase === 'power' || match.phase === 'angle' || match.phase === 'stability') {
        match.animating = false;
        $('throw-btn').disabled = false;
        startNeedle();
        drawMatchScene(null, performance.now() / 1000);
      }
    }
  });
  document.addEventListener('keydown', function (e) {
    if ($('match').classList.contains('hidden')) return;
    if (e.key === 'Escape' && match) {
      /* Escape nunca atrapa: en el resultado no cierra nada (salida con
         los botones), en la repetición vuelve al resultado, en la
         confirmación cancela y jugando pregunta si abandonas. */
      if (match.flow === 'result') { var again = $('result-again'); if (again) again.focus(); }
      else if (match.flow === 'replay') { setMatchFlow('escape'); showResultSheet(); }
      else if (match.flow === 'confirm-quit') cancelQuitMatch();
      else askQuitMatch();
      return;
    }
    if (match && (e.code === 'Space' || e.code.indexOf('Arrow') === 0)) {
      match.heldKeys = match.heldKeys || {};
      if (!e.repeat && match.heldKeys[e.code] == null) match.heldKeys[e.code] = false;
      if (match.heldKeys[e.code]) { e.preventDefault(); return; } /* tecla de la fase anterior */
    }
    if (e.code === 'Space' && !e.repeat) { e.preventDefault(); pressDown(e); }
    if (match && match.flow === 'playing' && match.phase === 'power' && match.tech &&
        match.tech.stage === 'cruce' && (e.code === 'ArrowLeft' || e.code === 'ArrowRight') && !e.repeat) {
      e.preventDefault(); pressDown(e);
    }
    if (match && match.flow === 'playing' && match.phase === 'angle' && e.code.indexOf('Arrow') === 0) {
      /* Ruleta (v6.0): con teclado se para con Espacio (pulsar y
         soltar en el verde); las flechas ya no apuntan a mano. */
      e.preventDefault();
    }
  });
  document.addEventListener('keyup', function (e) {
    if ($('match').classList.contains('hidden')) return;
    if (e.code === 'Space') { e.preventDefault(); pressUp(e); }
    if (match && match.heldKeys) {
      delete match.heldKeys[e.code];
      if (!anyStaleHeld()) hideInputHint();
    }
  });
  $('sound-btn').addEventListener('click', function () {
    state.sound = !state.sound; save(); renderWallet();
    if (state.sound) { sfx.click(); startMusic(); } else stopMusic();
  });
  $('auto-equip-btn').addEventListener('click', function () {
    var before = JF.teamStats(state).total;
    var changed = JF.autoEquip(state);
    var after = JF.teamStats(state).total;
    sfx.click(); buzz(20); save(); renderAll();
    toast(changed.length
      ? 'Equipo optimizado: ' + changed.length + ' cambio' + (changed.length > 1 ? 's' : '') +
        ' · Potencia ' + before + ' → ' + after
      : 'Ya llevas tu mejor equipo (potencia ' + after + ')');
  });
  $('help-btn').addEventListener('click', function () { sfx.click(); showHelp(); });
  $('help-btn-2').addEventListener('click', function () { sfx.click(); showHelp(); });
  $('haptics-btn').addEventListener('click', function () {
    state.haptics = state.haptics === false;
    save(); renderProfile();
    if (state.haptics) buzz(30);
    toast(state.haptics ? 'Vibración activada' : 'Vibración desactivada');
  });
  $('calm-btn').addEventListener('click', function () {
    state.calmMode = !state.calmMode;
    save(); renderProfile(); drawHero();
    toast(state.calmMode ? 'Modo tranquilo activado: sin destellos ni sacudidas'
      : 'Modo tranquilo desactivado');
  });
  $('large-text-btn').addEventListener('click', function () {
    state.largeText = !state.largeText;
    save(); renderProfile();
    toast(state.largeText ? 'Texto grande activado' : 'Texto grande desactivado');
  });
  $('color-safe-btn').addEventListener('click', function () {
    state.colorSafe = !state.colorSafe;
    save(); renderProfile(); drawHero();
    toast(state.colorSafe ? 'Colores seguros activados: azul y naranja'
      : 'Colores seguros desactivados');
  });
  ['wind-lab-wind', 'wind-lab-angle'].forEach(function (id) {
    $(id).addEventListener('input', renderWindLab);
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-wind-preset]'), function (btn) {
    btn.addEventListener('click', function () {
      $('wind-lab-wind').value = btn.dataset.windPreset;
      $('wind-lab-angle').value = JF.windRead(Number(btn.dataset.windPreset)).ideal;
      sfx.click(); renderWindLab();
    });
  });
  $('wind-lab-ideal').addEventListener('click', function () {
    $('wind-lab-angle').value = JF.windRead(Number($('wind-lab-wind').value)).ideal;
    sfx.click(); buzz(18); renderWindLab();
  });
  $('free-pack-btn').addEventListener('click', function () {
    if (state.lastPackDay === JF.dayKey()) return;
    state.lastPackDay = JF.dayKey();
    revealPack(JF.PACKS[0]);
    renderHome(); renderPacks();
  });

  /* Copia de seguridad en un archivo: la forma de llevar tu progreso
     a otro móvil (o guardarlo fuera del navegador) hasta que exista
     guardado en la nube. Restaurar nunca pisa sin confirmar, y antes
     de importar el progreso actual queda en la copia interna. */
  function summaryLine(sum) {
    return fmt(sum.trophies) + ' trofeos · ' + JF.DIVISIONS[sum.division].name +
      ' · ' + fmt(sum.matches) + ' partidos · ' + sum.cards + ' cartas · récord ' +
      fmtM(sum.record);
  }
  $('export-btn').addEventListener('click', function () {
    var now = Date.now();
    if (!state.saveInfo) state.saveInfo = { lastExportAt: 0, reminderSnoozeUntil: 0 };
    state.saveInfo.lastExportAt = now;
    state.saveInfo.reminderSnoozeUntil = now + 30 * 24 * 60 * 60 * 1000;
    var text = JF.exportBackup(state, now);
    var name = 'javelin-forge-copia-' + JF.dayKey(new Date(now)) + '.json';
    save(); renderSaveStatus();
    function download() {
      var blob = new Blob([text], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = name;
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
      toast('Copia guardada en un archivo. Guárdala donde no la pierdas.');
    }
    /* En el móvil, compartir el archivo (Drive, WhatsApp contigo
       mismo, correo…) suele ser más fácil que buscarlo en Descargas. */
    try {
      var file = new File([text], name, { type: 'application/json' });
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: 'Copia de Javelin Forge' })
          .then(function () { toast('Copia compartida. Guárdala donde no la pierdas.'); })
          .catch(function () { download(); });
        return;
      }
    } catch (e) { /* a descargar */ }
    download();
  });
  $('import-file').addEventListener('change', function (e) {
    var file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    file.text().then(function (text) {
      var res = JF.importBackup(text);
      if (!res.ok) { toast(res.error); return; }
      var current = JF.backupSummary(state);
      showModal('<h2>Restaurar copia</h2>' +
        '<p>Esto sustituye el progreso de este dispositivo por el del archivo. ' +
        'Antes de hacerlo, tu progreso actual queda guardado en la copia interna.</p>' +
        '<div class="detail-stats">' +
        '<div><b>Ahora en este dispositivo</b><br>' + esc(summaryLine(current)) + '</div>' +
        '<div><b>En el archivo</b>' + (res.savedAt ? ' (' + esc(fmtSaveDate(res.savedAt)) + ')' : '') +
        '<br>' + esc(summaryLine(res.summary)) + '</div></div>' +
        (res.summary.score < current.score
          ? '<p class="save-error"><b>Ojo:</b> la copia parece tener menos progreso que lo que tienes ahora.</p>' : '') +
        '<div class="btn-row" style="justify-content:center">' +
        '<button class="btn" type="button" id="import-yes">Sí, restaurar la copia</button>' +
        '<button class="btn btn-ghost" type="button" id="modal-close">Cancelar</button></div>');
      $('modal-close').addEventListener('click', closeModal);
      $('import-yes').addEventListener('click', function () {
        stashCurrentSave();
        state = res.state; save();
        rival = JF.makeRival(state.division);
        closeModal(); renderAll(); toast('Copia restaurada ✔ Tu progreso está aquí.');
      });
    }).catch(function () { toast('No se pudo leer ese archivo.'); });
  });
  $('reset-btn').addEventListener('click', function () {
    showModal('<h2>Reiniciar progreso</h2><p>Perderás cartas, monedas, trofeos y récord, ' +
      'y se borrarán también las copias internas. Si quieres conservarlo, guarda antes ' +
      'una copia en un archivo desde Perfil. ¿Seguro?</p>' +
      '<div class="btn-row" style="justify-content:center">' +
      '<button class="btn btn-danger" type="button" id="reset-yes">Sí, reiniciar</button>' +
      '<button class="btn btn-ghost" type="button" id="modal-close">Cancelar</button></div>');
    $('modal-close').addEventListener('click', closeModal);
    $('reset-yes').addEventListener('click', function () {
      clearInternalBackups();
      state = JF.defaultState(); save();
      rival = JF.makeRival(state.division);
      closeModal(); renderAll(); toast('Progreso reiniciado');
    });
  });

  /* Instalación como app */
  var installPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); installPrompt = e;
  });
  function refreshInstall() {
    var standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    var btn = $('install-btn'), hint = $('install-hint');
    if (standalone) {
      btn.textContent = 'App instalada'; btn.disabled = true;
      hint.textContent = 'Ya juegas como app, a pantalla completa.';
    } else if (location.protocol === 'file:') {
      btn.disabled = true;
      hint.textContent = 'Desde el ZIP no se puede instalar: abre el enlace web del juego.';
    } else {
      hint.textContent = 'Si el botón no abre el instalador, usa el menú del navegador → «Instalar app» (no «Añadir a pantalla de inicio») y borra el acceso viejo.';
    }
  }
  $('install-btn').addEventListener('click', function () {
    if (installPrompt) {
      installPrompt.prompt();
      installPrompt.userChoice.then(function () { installPrompt = null; refreshInstall(); });
    } else {
      toast('Menú del navegador → «Instalar app»');
    }
  });

  /* Service worker network-first */
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    navigator.serviceWorker.register('./sw.js').then(function (reg) {
      reg.update();
      document.addEventListener('visibilitychange', function () {
        if (!document.hidden) reg.update();
      });
    }).catch(function () { /* sin SW el juego funciona igual */ });
    var hadController = !!navigator.serviceWorker.controller, reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (!hadController || reloaded) return;
      /* Nunca recargar en mitad de un partido o un sobre (v6.6). */
      var busy = document.body.classList.contains('match-open') ||
        !$('modal').classList.contains('hidden');
      if (busy) { toast('Actualización lista: se aplicará al salir a Inicio.'); return; }
      reloaded = true; location.reload();
    });
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) save(); });
  window.addEventListener('pagehide', save);
  window.addEventListener('beforeunload', save);
  /* Guardado automático frecuente (v7.6): aunque cierres de golpe,
     como mucho se pierde el último medio minuto. */
  /* Solo si cambió algo: una pestaña quieta no pisa el progreso que
     otra pestaña acaba de guardar. */
  setInterval(function () {
    if (!document.hidden && stateHash() !== lastSavedHash) save();
  }, 30000);
  /* Pide al navegador que no borre los datos del juego por falta de
     espacio (almacenamiento persistente). Si dice que no, el juego
     funciona igual; la copia en un archivo sigue siendo el seguro. */
  if (navigator.storage && navigator.storage.persist) {
    navigator.storage.persist().then(function (granted) {
      saveInfo.persistent = !!granted;
    }).catch(function () { /* ok */ });
  }

  /* Cambio de periodo con la app abierta (v6.3): si cruza medianoche,
     el lunes o el mes mientras juegas o dejas la app abierta, la
     racha, el pase (con su cobro automático) y las misiones se ponen
     al día sin reiniciar. En pleno partido solo se prepara el pase;
     el resto espera a salir para no tocar el suelo bajo los pies. */
  var lastPeriodDay = JF.dayKey();
  function checkPeriodRollover() {
    var today = JF.dayKey();
    if (today === lastPeriodDay) return;
    var inMatch = match && !$('match').classList.contains('hidden') && !match.finished;
    var roll = JF.ensurePass(state);
    JF.settlePassWeek(state);
    /* En partido no se consume el día: al salir se procesa entero
       (racha, misiones y resumen no se pierden). */
    if (inMatch) { save(); return; }
    lastPeriodDay = today;
    var settled = JF.settleDailyMissions(state, today);
    if (settled.count) JF.recordPassActivity(state, 'missions', settled.count);
    var streak = JF.claimDailyStreak(state, today);
    if (streak.claimed) JF.recordPassActivity(state, 'daily', 1);
    JF.ensureEventState(state);
    save(); renderAll();
    if (settled.count) {
      toast('Misiones de ayer cobradas: +' + fmt(settled.coins) + ' monedas.');
    }
    if (roll.rolled && roll.summary && roll.summary.rewards.length) {
      toast('Nueva temporada: cobradas ' + roll.summary.rewards.length +
        ' recompensas del pase anterior. Míralo en Pase.');
    } else if (streak.claimed) {
      toast('Nuevo día: racha de ' + streak.count + ' días (+' + streak.reward +
        ' monedas), reto y cofre gratis renovados.');
    } else {
      toast('Nuevo día: reto, misiones y cofre gratis renovados.');
    }
  }
  setInterval(checkPeriodRollover, 30000);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) checkPeriodRollover();
  });

  /* Arranque */
  var savedView = 'home';
  try { savedView = localStorage.getItem('javelinforge_nav_v2') || 'home'; } catch (e) { /* ok */ }
  if (['home', 'cards', 'packs', 'pass', 'league', 'profile'].indexOf(savedView) < 0) savedView = 'home';
  hydrateIcons(document);
  applyTextSize(); applyColorSafe();
  var passRoll = JF.ensurePass(state);
  var settledMissions = JF.settleDailyMissions(state, JF.dayKey());
  var streakClaim = JF.claimDailyStreak(state, JF.dayKey());
  if (streakClaim.claimed) JF.recordPassActivity(state, 'daily', 1);
  var startupAch = JF.checkAchievements(state);
  /* Guardar una vez al arrancar migra el formato antiguo y repara la
     principal si se recuperó de una copia interna. */
  save();
  if (saveInfo.recovered) {
    setTimeout(function () {
      toast('Tu guardado principal estaba dañado y hemos recuperado tu progreso ' +
        'de la copia interna. No has perdido tu partida.');
    }, 800);
  } else if (JF.shouldRemindBackup(state, Date.now())) {
    if (!state.saveInfo) state.saveInfo = { lastExportAt: 0, reminderSnoozeUntil: 0 };
    state.saveInfo.reminderSnoozeUntil = Date.now() + 14 * 24 * 60 * 60 * 1000;
    save();
    setTimeout(function () {
      toast('Tu progreso se guarda en este dispositivo. De vez en cuando, ' +
        'guarda una copia en un archivo desde Perfil por si cambias de móvil.');
    }, 1500);
  }
  currentView = savedView;
  renderAll();
  showView(savedView);
  refreshInstall();
  if (streakClaim.claimed) {
    setTimeout(function () {
      if (startupAch.length) {
        var achTotal = startupAch.reduce(function (a, x) { return a + x.reward; }, 0);
        toast('Racha de ' + streakClaim.count + ' día' + (streakClaim.count === 1 ? '' : 's') +
          ' (+' + streakClaim.reward + ' monedas) y ' + startupAch.length +
          ' logros (+' + achTotal + ' monedas) en Perfil');
        sfx.rare();
      } else {
        toast('Racha diaria: ' + streakClaim.count +
          (streakClaim.count === 1 ? ' día' : ' días') + ' · +' + streakClaim.reward + ' monedas por entrar');
      }
    }, 700);
  } else if (startupAch.length) {
    setTimeout(function () { announceAchievements(startupAch); }, 700);
  }
  if (passRoll.rolled && passRoll.summary && passRoll.summary.rewards.length) {
    setTimeout(function () {
      showModal('<h2>Fin de la temporada</h2>' +
        '<p>La temporada anterior terminó en el nivel <b>' + passRoll.summary.level +
        '</b>. Lo que tenías ganado sin cobrar se ha cobrado solo:</p>' +
        '<div class="detail-stats">' + passRoll.summary.rewards.map(function (t) {
          return '<div>' + esc(t) + '</div>';
        }).join('') + '</div>' +
        '<p class="muted">Ya ha empezado la temporada de este mes.</p>' +
        '<button class="btn btn-big" type="button" id="pass-summary-ok">Vale</button>');
      $('pass-summary-ok').addEventListener('click', closeModal);
    }, 900);
  }
  if (!state.tutorialDone) {
    showModal('<h2>Bienvenido a Javelin Forge</h2>' +
      '<p>Equipa <b>cartas</b> en las 10 partes de tu equipo (punta, asta, encordado, cola, botas, guante, zapatillas, camiseta, faja y codera), ' +
      'gana partidos contra rivales de tu liga y sube hasta la <b>Liga del Olimpo</b>.</p>' +
      '<p class="muted">Lanzar es técnica real: carrera de frente, pasos cruzados, bloqueo, ruleta de altura según el viento y suelta. Las cartas hacen el resto.</p>' +
      '<button class="btn btn-big" type="button" id="tutorial-ok">¡A lanzar!</button>');
    $('tutorial-ok').addEventListener('click', function () {
      state.tutorialDone = true; save(); closeModal(); sfx.win();
    });
  }
})();
