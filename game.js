/* Javelin Forge v2.9 · interfaz y partido. La lógica pura vive en core.js. */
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
    zapatillas: '<path d="M3 17c4-.5 7-2 9.5-5l2 2.5c2 .8 4.2 1.3 6.5 1.5v3H3z"/><path d="M6 19v2M11 19v2M16 19v2"/>'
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

  /* ---------- Estado ---------- */
  var state;
  try { state = JF.sanitizeState(JSON.parse(localStorage.getItem(JF.SAVE_KEY) || 'null')); }
  catch (e) { state = JF.defaultState(); }
  function save() {
    try { localStorage.setItem(JF.SAVE_KEY, JSON.stringify(state)); } catch (e) { /* sin espacio */ }
  }
  var rival = JF.makeRival(state.division);
  var selectedMode = 'liga';
  var dailyMode = false;
  var slotFilter = 'todas';
  var cardSearch = '', rarityFilter = 'todas', setFilter = 'todos';
  var onlyNew = false, onlyFav = false;
  var eventMode = false;
  var toastTimer = null;
  function toast(msg) {
    var t = $('toast'); t.textContent = msg; t.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.add('hidden'); }, 3200);
  }

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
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
  function beep(freq, dur, type, vol, slideTo) {
    if (!state.sound) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      var o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = type || 'sine'; o.frequency.value = freq;
      if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, audioCtx.currentTime + dur);
      g.gain.setValueAtTime(vol || 0.12, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(); o.stop(audioCtx.currentTime + dur);
    } catch (e) { /* sin audio */ }
  }
  function noise(dur, vol, filterFreq, slideTo) {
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
      src.connect(filter); filter.connect(g); g.connect(audioCtx.destination);
      src.start();
    } catch (e) { /* sin audio */ }
  }
  var sfx = {
    click: function () { beep(660, 0.07, 'triangle', 0.06); },
    charge: function () { beep(220, 0.35, 'sawtooth', 0.04, 520); noise(0.3, 0.03, 300, 700); },
    steps: function () { noise(0.09, 0.05, 220); },
    throwIt: function () { beep(900, 0.5, 'sine', 0.08, 240); noise(0.55, 0.09, 1400, 300); },
    land: function () { beep(120, 0.22, 'sine', 0.18, 55); noise(0.18, 0.12, 180); },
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
    tick: function () { beep(1560, 0.045, 'triangle', 0.035); }
  };

  /* ---------- Confeti de celebración ---------- */
  function confetti(n) {
    var c = $('confetti-canvas');
    if (!c || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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
    if (reducedMotion.matches || end <= 0) {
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
      ctx.fillStyle = 'rgba(255,236,170,.95)';
      ctx.beginPath(); ctx.arc(W * 0.88, H * 0.13, 24, 0, Math.PI * 2); ctx.fill();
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
    for (var i = 0; i < art.crowd; i++) {
      ctx.fillStyle = crowdColors[i % crowdColors.length];
      var px = ((i * 2654435761) >>> 0) % W;
      var py = standTop + 6 + (((i * 2654435761) >>> 8) % Math.max(8, (H * 0.56 - standTop) - 14)) -
        Math.abs(Math.sin((time || 0) * 6 + i)) * bounce;
      ctx.globalAlpha = 0.85; ctx.fillRect(px, py, 4, 5);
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
  function drawAthlete(ctx, x, groundY, pose, t) {
    if (pose === 'run') pose = 'frente';
    var look = JF.athleteLook(state);
    var h = 104, hipY = groundY - h * 0.52, shoulderY = groundY - h * 0.82;
    var cycle = Math.sin(t * 13), cycle2 = Math.cos(t * 13);
    var lean = pose === 'frente' ? 10 : pose === 'cruce' ? 2 : pose === 'bloqueo' ? -6 : 8;
    var hipX = x, shX = x + lean;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    function limb(points, color, w) {
      ctx.strokeStyle = color; ctx.lineWidth = w; ctx.beginPath();
      points.forEach(function (pt, i) { if (i === 0) ctx.moveTo(pt[0], pt[1]); else ctx.lineTo(pt[0], pt[1]); });
      ctx.stroke();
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
    if (pose === 'frente') {
      kneeL = [hipX + cycle * 24, hipY + 26 - Math.max(0, cycle) * 12];
      footL = [hipX + cycle * 36, groundY - Math.max(0, -cycle) * 20];
      kneeR = [hipX - cycle * 24, hipY + 26 - Math.max(0, -cycle) * 12];
      footR = [hipX - cycle * 36, groundY - Math.max(0, cycle) * 20];
    } else if (pose === 'cruce') {
      /* Pierna derecha cruza por delante, izquierda queda atrás: el
         paso cruzado de verdad, cuerpo de lado. */
      var ph = (t * 2.2) % 1;
      kneeL = [hipX - 14 + ph * 10, hipY + 28];
      footL = [hipX - 30 + ph * 16, groundY - 4];
      kneeR = [hipX + 6 + ph * 22, hipY + 24 - Math.sin(ph * Math.PI) * 14];
      footR = [hipX + 26 + ph * 20, groundY - Math.sin(ph * Math.PI) * 16];
    } else if (pose === 'bloqueo' || pose === 'throw') {
      kneeL = [hipX + 22, hipY + 24]; footL = [hipX + 38, groundY];       /* bloqueo recto */
      kneeR = [hipX - 20, hipY + 30]; footR = [hipX - 34, groundY - 6];   /* arrastre */
    } else {
      kneeL = [hipX + 12, hipY + 27]; footL = [hipX + 16, groundY];
      kneeR = [hipX - 12, hipY + 27]; footR = [hipX - 16, groundY];
    }
    var skin = '#c98a5e', skinDark = '#b57a50';
    limb([[hipX, hipY], kneeR, footR], skinDark, 10);
    limb([[hipX, hipY], kneeL, footL], skin, 10);
    shoe(footR[0], footR[1], look.botas.color, false);
    shoe(footL[0], footL[1], look.zapatillas.color, false);
    /* pantalón corto y camiseta del conjunto */
    limb([[hipX - 3, hipY - 8], [hipX + 3, hipY - 8]], '#17204a', 20);
    limb([[hipX, hipY - 4], [shX, shoulderY]], look.jersey, 17);
    limb([[hipX, hipY - 4], [shX, shoulderY]], 'rgba(255,255,255,.25)', 5);
    /* brazos: el de lanzar atrás con la jabalina en cruce/bloqueo */
    var elbowT, handT, elbowF, handF;
    if (pose === 'celebrate') {
      elbowT = [shX + 16, shoulderY - 16]; handT = [shX + 24, shoulderY - 36];
      elbowF = [shX - 16, shoulderY - 16]; handF = [shX - 24, shoulderY - 34];
    } else if (pose === 'cruce' || pose === 'bloqueo') {
      elbowT = [shX - 24, shoulderY - 4]; handT = [shX - 46, shoulderY - 12];
      elbowF = [shX + 20, shoulderY + 12]; handF = [shX + 34, shoulderY + 2];
    } else if (pose === 'throw') {
      elbowT = [shX + 18, shoulderY - 18]; handT = [shX + 36, shoulderY - 30];
      elbowF = [shX - 14, shoulderY + 16]; handF = [shX - 26, shoulderY + 30];
    } else { /* frente: braceo, jabalina junto a la oreja */
      elbowT = [shX + 8 - cycle2 * 8, shoulderY + 16]; handT = [shX + 16 - cycle2 * 10, shoulderY - 8];
      elbowF = [shX - 6 + cycle2 * 10, shoulderY + 18]; handF = [shX + 4 + cycle2 * 14, shoulderY + 2];
    }
    limb([[shX, shoulderY], elbowF, handF], skinDark, 8.5);
    limb([[shX, shoulderY], elbowT, handT], skin, 8.5);
    /* guante en la mano de lanzar */
    ctx.fillStyle = look.guante.color;
    ctx.beginPath(); ctx.arc(handT[0], handT[1], 6.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = skin;
    ctx.beginPath(); ctx.arc(handF[0], handF[1], 5, 0, Math.PI * 2); ctx.fill();
    /* cabeza con pelo y oreja: persona, no muñeco */
    var headX = shX + (pose === 'cruce' ? 8 : 5), headY = shoulderY - 17;
    ctx.fillStyle = skin;
    ctx.beginPath(); ctx.arc(headX, headY, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2b2118';
    ctx.beginPath(); ctx.arc(headX - 1, headY - 3, 12, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
    ctx.fillStyle = skinDark;
    ctx.beginPath(); ctx.arc(headX - 4, headY + 2, 3.4, 0, Math.PI * 2); ctx.fill();
    return { hand: handT, head: [headX, headY] };
  }
  var heroAnim = null;
  function drawHero() {
    var c = $('hero-canvas'), ctx = c.getContext('2d');
    if (reducedMotion.matches) {
      /* Sin animación: un fotograma fijo del estadio. */
      var gy = drawStadium(ctx, c.width, c.height, -6, 8, 0, 0.25, JF.currentVenue(state));
      drawAthlete(ctx, 120, gy, 'bloqueo', 0);
      drawJavelin(ctx, 430, gy - 190, 0.35, 104, JF.equippedRarity(state));
      return;
    }
    function frame(now) {
      if ($('view-home').classList.contains('hidden')) { heroAnim = null; return; }
      var t = (now % 4200) / 4200; /* ciclo de vuelo de 4,2 s */
      var groundY = drawStadium(ctx, c.width, c.height, -6, 8, now / 1000, t > 0.82 ? 1 : 0.25, JF.currentVenue(state));
      drawAthlete(ctx, 120, groundY, t < 0.05 ? 'frente' : t < 0.09 ? 'cruce' : t < 0.12 ? 'bloqueo' : 'throw', now / 1000);
      /* trayectoria punteada */
      ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 3; ctx.setLineDash([8, 9]);
      ctx.beginPath();
      for (var i = 0; i <= 40; i++) {
        var u = i / 40, px = 170 + u * 560, py = (groundY - 108) - Math.sin(u * Math.PI) * 120 + u * 96;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke(); ctx.setLineDash([]);
      if (t >= 0.1) {
        var u2 = Math.min(1, (t - 0.1) / 0.72);
        var jx = 170 + u2 * 560;
        var jy = (groundY - 108) - Math.sin(u2 * Math.PI) * 120 + u2 * 96;
        var ang = Math.atan2(-Math.cos(u2 * Math.PI) * 120 * Math.PI + 96, 560);
        /* estela */
        for (var k = 1; k <= 7; k++) {
          var uu = Math.max(0, u2 - k * 0.022);
          ctx.fillStyle = 'rgba(255,210,74,' + (0.34 - k * 0.045) + ')';
          ctx.beginPath();
          ctx.arc(170 + uu * 560, (groundY - 108) - Math.sin(uu * Math.PI) * 120 + uu * 96, 7 - k * 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
        drawJavelin(ctx, jx, jy, -ang, 104, JF.equippedRarity(state));
        if (u2 >= 1) {
          ctx.fillStyle = '#ffd24a'; ctx.font = '900 30px system-ui'; ctx.textAlign = 'center';
          ctx.fillText(state.record ? fmtM(state.record) : '¡Tu turno!', jx, groundY - 34);
        }
      } else {
        drawJavelin(ctx, 96, groundY - 104, 0.12, 110, JF.equippedRarity(state));
      }
      heroAnim = requestAnimationFrame(frame);
    }
    if (!heroAnim) heroAnim = requestAnimationFrame(frame);
  }
  function drawEquippedJavelin() {
    var c = $('javelin-canvas'), ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    var slotX = { cola: 0.1, zapatillas: 0.22, botas: 0.34, guante: 0.46, encordado: 0.58, asta: 0.72, punta: 0.9 };
    drawJavelin(ctx, c.width / 2, c.height / 2 - 8, 0.06, c.width * 0.78, JF.equippedRarity(state));
    ctx.font = 'bold 15px system-ui'; ctx.textAlign = 'center';
    JF.SLOTS.forEach(function (slot) {
      var card = JF.CARD_BY_ID[state.equipped[slot.id]];
      var x = c.width * (slotX[slot.id] || 0.5);
      ctx.fillStyle = JF.RARITIES[card.rarity].color;
      ctx.beginPath(); ctx.arc(x, c.height / 2 - 8 - Math.tan(0.06) * (x - c.width / 2), 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f2f5ff';
      ctx.fillText(slot.name, x, c.height - (slot.id === 'guante' || slot.id === 'asta' || slot.id === 'zapatillas' ? 30 : 12));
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
  function cardArt(card) {
    var c = card.edition === 'dorada' ? '#ffd24a' : JF.RARITIES[card.rarity].color;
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
      guante: '<path d="M38 74 L38 40 a7 7 0 0 1 14 0 L52 30 a7 7 0 0 1 14 0 L66 44 a14 14 0 0 1 12 12 L74 74 Z" fill="' + c + '" opacity=".92"/>'
    };
    return '<svg class="card-art" viewBox="0 0 104 88" aria-hidden="true">' +
      '<path d="M0 78 L104 78" stroke="rgba(255,255,255,.35)" stroke-width="2"/>' +
      '<path d="M8 84 L96 84" stroke="rgba(255,255,255,.16)" stroke-width="2"/>' +
      (card.edition === 'dorada'
        ? '<circle cx="52" cy="44" r="40" fill="none" stroke="#ffd24a" stroke-width="2.4" stroke-dasharray="5 5" opacity=".9"/>' +
          '<path d="M38 16 L46 8 L52 17 L58 8 L66 16 L63 23 L41 23 Z" fill="#c9a24a"/>'
        : '') +
      (art[card.slot] || art.asta) + '</svg>';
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
    return '<' + tag + (opts.static ? '' : ' type="button"') + ' class="game-card rarity-' + card.rarity +
      (owned ? '' : ' locked') + (arenaLocked ? ' arena-locked' : '') +
      (prog && prog.ready ? ' ready-upgrade' : '') + (equipped ? ' equipped' : '') +
      (card.edition === 'dorada' ? ' edition-dorada' : '') +
      '" data-card="' + card.id + '" aria-label="' + esc(card.name) + ', ' +
      (card.edition === 'dorada' ? 'Leyenda Dorada' : rarity.name) + ', conjunto ' + esc(set.name) + '"' +
      ' style="--rc:' + (card.edition === 'dorada' ? '#ffd24a' : rarity.color) +
      ';--glow:' + (card.edition === 'dorada' ? 'rgba(255,210,74,.75)' : rarity.glow) + '">' +
      '<span class="power">' + JF.cardPowerAt(card, level) + '</span>' +
      '<span class="slot">' + esc(slot.name) + '</span>' +
      cardArt(card) +
      '<span class="card-stars" aria-hidden="true">' + '★'.repeat(card.rarity + 1) + '</span><br>' +
      '<span class="name">' + esc(card.name) + '</span><br>' +
      '<span class="rarity">' + (card.edition === 'dorada' ? 'Leyenda Dorada' : rarity.name) + '</span>' +
      '<span class="card-set" style="--sc:' + set.color + '">' + icon(set.icon, 'ic-sm') + esc(set.name) +
      (card.kind ? ' · ' + esc(card.kind) : '') + '</span>' +
      '<span class="card-topstats">' + topStats.map(function (k) {
        return '<span>' + JF.STAT_NAMES[k].slice(0, 4) + ' ' + String(cs[k]).replace('.', ',') + '</span>';
      }).join('') + '</span>' +
      '<div class="meta">' + (owned
        ? 'Nivel ' + level + '/' + JF.MAX_LEVEL
        : arenaLocked
          ? icon('candado', 'ic-sm') + 'Se desbloquea en ' + esc(unlockVenue.short)
          : 'Sin desbloquear · sale en sobres') + '</div>' +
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
      (up.ok ? '<span class="upgrade-dot">¡Mejorar!</span>' : '') +
      (isNewCard && owned ? '<span class="badge badge-new">¡NUEVA!</span>' : '') +
      (isFav ? '<span class="badge badge-fav" aria-hidden="true">' + icon('estrella', 'ic-sm') + '</span>' : '') +
      '</' + tag + '>';
  }
  function renderHome() {
    var stats = JF.teamStats(state);
    var venue = JF.currentVenue(state);
    $('hero-venue').textContent = venue.name;
    $('record').textContent = fmtM(state.record);
    $('team-power').textContent = stats.total;
    $('wins').textContent = state.wins;
    $('rival-name').textContent = rival.name;
    $('rival-division').textContent = JF.DIVISIONS[state.division].name;
    $('rival-phrase').textContent = rival.phrase || '';
    var mode = JF.modeById(selectedMode);
    var reward = Math.round(JF.DIVISIONS[state.division].reward * mode.rewardMult * venue.rewardMult);
    $('rival-info').textContent = (rival.styleName ? rival.styleName + '. ' + rival.styleDesc + ' ' : '') +
      'En ' + venue.short + '. Suele lanzar entre ' + Math.round(rival.skill * 0.85) + ' y ' +
      Math.round(rival.skill * 1.05) + ' m. Premio: ' + reward + ' monedas y ' +
      JF.DIVISIONS[state.division].trophies + ' trofeos.';
    var er = JF.RARITIES[rival.equipRarity || 0];
    $('rival-equip').innerHTML = 'Su jabalina: <b style="color:' + er.color + '">' + er.name +
      '</b> · Potencia de equipo ' + (rival.equipPower || '—') +
      ' · La tuya: <b>' + stats.total + '</b>';
    $('rival-avatar').style.borderColor = er.color;
    $('rival-avatar').textContent = rival.name.split(' ').map(function (w) {
      return w.charAt(0);
    }).slice(0, 2).join('').toUpperCase();
    $('mode-chips').innerHTML = JF.MODES.map(function (m) {
      return '<button type="button" role="tab" class="mode-chip' +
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
    $('play-btn').textContent = selectedMode === 'liga' ? '¡JUGAR!' : '¡JUGAR · ' + mode.name.toUpperCase() + '!';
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
    renderVenues();
    renderGoals();
    renderMissions();
    var today = JF.dayKey();
    var freeReady = state.lastPackDay !== today;
    $('free-pack-btn').disabled = !freeReady;
    $('free-pack-text').textContent = freeReady
      ? 'Tu sobre Bronce gratis de hoy está listo.'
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

  function renderVenues() {
    var current = JF.currentVenue(state);
    var recommended = JF.recommendedVenue(state);
    var unlocked = JF.unlockedVenues(state).length;
    $('venue-count').textContent = unlocked + ' de ' + JF.VENUES.length + ' desbloqueados';
    $('venue-list').innerHTML = JF.VENUES.map(function (v) {
      var open = JF.venueUnlocked(state, v);
      var sel = v.id === current.id;
      return '<button type="button" role="tab" class="venue-chip venue-' + v.id +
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
    $('goals').innerHTML = goals.map(function (g) {
      return '<div class="goal"><span class="goal-icon">' + icon(g.icon) + '</span>' +
        '<div><b>' + esc(g.text) + '</b><small class="muted">' + esc(g.sub) + '</small></div></div>';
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
    if (state.pass.week !== wk) { state.pass.week = wk; state.pass.weekly = {}; state.pass.weeklyClaimed = {}; }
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
        ' %</b> a todas las estadísticas. Con 6 piezas: +8 %.'
      : 'Sin sinergia: equipa 2 o más piezas del mismo conjunto para ganar hasta +10 % a todo.';
    var filters = [{ id: 'todas', name: 'Todas' }].concat(JF.SLOTS);
    $('slot-filters').innerHTML = filters.map(function (f) {
      return '<button type="button" role="tab" class="filter-btn' + (slotFilter === f.id ? ' active' : '') +
        '" data-slot="' + f.id + '">' + esc(f.name) + '</button>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('#slot-filters .filter-btn'), function (btn) {
      btn.addEventListener('click', function () { slotFilter = btn.dataset.slot; sfx.click(); renderCards(); });
    });
    var cards = JF.filterCards(state, {
      search: cardSearch, slot: slotFilter, rarity: rarityFilter, set: setFilter,
      onlyNew: onlyNew, onlyFavorites: onlyFav
    });
    $('card-count').textContent = cards.length + ' carta' + (cards.length === 1 ? '' : 's');
    $('card-grid').innerHTML = cards.length
      ? cards.map(function (c) { return cardHTML(c); }).join('')
      : '<p class="muted empty-grid">Ninguna carta con esos filtros. Prueba a quitar alguno.</p>';
    bindCardClicks($('card-grid'));
    renderCollection();
    drawEquippedJavelin();
  }
  function renderCollection() {
    var cp = JF.collectionProgress(state);
    $('collection-title').textContent = 'Tu colección · ' + cp.total + ' cartas';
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
    var html = '<div style="max-width:230px;margin:0 auto">' + cardArt(card) + '</div>' +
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
  function revealPack(pack) {
    var ids = JF.openPackWithPity(state, pack);
    var results = JF.applyCards(state, ids);
    state.packsOpened += 1;
    bumpMission('packs', 1);
    JF.recordPassActivity(state, 'packs', 1);
    var freshAch = JF.checkAchievements(state);
    save();
    renderWallet();
    sfx.pack();
    var flipped = 0;
    var html = '<div class="pack-stage" aria-hidden="true">' + icon('sobre') + '</div>' +
      '<h2>' + esc(pack.name) + '</h2>' +
      '<p class="muted" id="reveal-hint">Toca cada carta para revelarla…</p>' +
      '<div class="reveal-grid">' +
      results.map(function (r, i) {
        var card = JF.CARD_BY_ID[r.id];
        return '<button type="button" class="reveal-card" data-reveal="' + i +
          '" aria-label="Revelar carta ' + (i + 1) + '">' +
          '<span class="reveal-inner" style="display:block">' +
          '<span class="reveal-face reveal-back">' + icon('marca') + '<small>JAVELIN<br>FORGE</small></span>' +
          '<span class="reveal-face reveal-front" style="display:block">' +
          cardHTML(card, { isNew: r.isNew, static: true }) + '</span>' +
          '</span></button>';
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
      '<button class="btn btn-ghost" type="button" id="reveal-all">Revelar todas</button>' +
      '<button class="btn btn-big" type="button" id="modal-close" disabled>¡A equipar!</button></div>';
    showModal(html);
    function flip(el) {
      if (el.classList.contains('flipped')) return;
      el.classList.add('flipped');
      flipped += 1;
      var card = JF.CARD_BY_ID[results[Number(el.dataset.reveal)].id];
      sfx.flip();
      if (card.rarity >= 2) {
        sfx.rare(); buzz(card.rarity >= 3 ? [30, 50, 30, 50, 90] : [25, 40, 60]);
        var inner = el.querySelector('.game-card');
        if (inner) inner.classList.add('foil');
        if (card.rarity >= 3) confetti(card.rarity >= 4 ? 200 : 120);
      }
      if (flipped >= results.length) {
        $('reveal-hint').textContent = '¡Sobre abierto!';
        $('modal-close').disabled = false;
        $('reveal-all').disabled = true;
      }
    }
    Array.prototype.forEach.call(document.querySelectorAll('[data-reveal]'), function (el) {
      el.addEventListener('click', function (e) {
        /* Si ya está revelada, tocarla abre su ficha. */
        if (el.classList.contains('flipped')) {
          openCardDetail(results[Number(el.dataset.reveal)].id);
        } else flip(el);
        e.stopPropagation();
      });
    });
    $('reveal-all').addEventListener('click', function () {
      Array.prototype.forEach.call(document.querySelectorAll('[data-reveal]'), function (el, i) {
        setTimeout(function () { flip(el); }, i * 160);
      });
    });
    $('modal-close').addEventListener('click', function () { closeModal(); renderAll(); });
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
    $('division-list').innerHTML = JF.DIVISIONS.map(function (d, i) {
      var cls = i === state.division ? ' current' : (i > state.division ? ' locked' : '');
      return '<div class="division-row' + cls + '"><div><b><span style="color:' + d.color + '">' + icon(d.icon, 'ic-sm') + '</span>' + esc(d.name) + '</b>' +
        '<div class="muted small">Rivales de ' + d.aiMin + '–' + d.aiMax + ' m · Premio ' +
        d.reward + ' monedas · ' + d.trophies + ' trofeos</div></div>' +
        '<b>' + (i === state.division ? 'Estás aquí' : i < state.division ? '✔ Superada' :
          JF.trophiesForDivision(i) + ' trofeos') + '</b></div>';
    }).join('');
  }
  function renderProfile() {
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
      ['Racha diaria', (state.dailyStreak ? state.dailyStreak.count : 0) + ' días']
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
    $('personal-stats').innerHTML = best + modeRows;
    var hist = state.history || [];
    $('history').innerHTML = hist.length
      ? '<h4>Últimos partidos</h4>' + hist.slice(0, 10).map(function (h) {
          var mode = JF.modeById(h.modeId);
          var icon = h.result === 'win' ? 'Victoria' : h.result === 'draw' ? 'Empate' : 'Derrota';
          return '<div class="history-row"><span>' + icon + ' contra ' + esc(h.rival) +
            ' <small class="muted">' + esc(h.day) + '</small></span>' +
            '<b>' + fmtM(h.you) + ' – ' + fmtM(h.them) + '</b></div>';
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
  function renderAll() {
    renderWallet(); renderHome(); renderCards(); renderPacks(); renderPass();
    renderLeague(); renderProfile();
  }

  /* ---------- Modal ---------- */
  var lastFocused = null;
  function showModal(html) {
    lastFocused = document.activeElement;
    $('modal-box').innerHTML = html;
    $('modal').classList.remove('hidden');
    var first = $('modal-box').querySelector('button:not([disabled]), [href], input');
    if (first) first.focus();
  }
  function closeModal() {
    $('modal').classList.add('hidden');
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }
  $('modal').addEventListener('click', function (e) { if (e.target === $('modal')) closeModal(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !$('modal').classList.contains('hidden')) closeModal();
  });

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
    if (match) { match.finished = true; match.flow = 'home'; }
    clearMatchTimers();
    cancelAnimationFrame(rafId);
    hideMatchSheets();
    $('match').classList.add('hidden');
    $('match').classList.remove('finished');
    document.body.classList.remove('match-open');
    exitMatchFullscreen();
    restoreOverlays();
    tutorialHint(null);
    rival = JF.makeRival(state.division);
    renderAll();
    showView('home');
    var play = $('play-btn');
    if (play) play.focus();
  }
  function playAgainFromResult() {
    if (!match || (match.flow !== 'result' && match.flow !== 'replay')) return;
    var wasEvent = !!match.event;
    setMatchFlow('again');
    dailyMode = false;
    hideMatchSheets();
    sfx.click();
    startMatch(null, wasEvent);
  }
  function replayFromResult() {
    if (!match || match.flow !== 'result' || !match.bestResult || match.bestResult.foul) return;
    var token = match.token;
    setMatchFlow('replay');
    $('match-result').classList.add('hidden');
    $('match-message').textContent = 'Repetición a cámara lenta: ' + fmtM(match.bestResult.distance);
    sfx.click();
    animateFlight(match.bestResult, function () {
      /* Al acabar la repetición se vuelve al resultado (antes te echaba
         a Inicio sin preguntar). Si ya saliste o empezaste otro partido,
         este callback viejo no resucita nada. */
      if (!match || match.token !== token || match.flow !== 'replay') return;
      setMatchFlow('replay-done');
      $('match-message').textContent = JF.throwGrade(match.bestResult.distance) +
        ' ' + fmtM(match.bestResult.distance);
      showResultSheet();
    }, 2.1);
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
    if (match.phase === 'power' && match.runStart && match._confirmAt) {
      shiftRunClock(performance.now() - match._confirmAt);
    }
    match._confirmAt = 0;
    sfx.click();
  }
  function startMatch(daily, isEvent) {
    var ev = isEvent ? JF.weeklyEvent(new Date(), state.division) : null;
    var mode = JF.modeById(ev ? ev.modeId : selectedMode);
    var venue = JF.currentVenue(state);
    match = {
      rival: rival, round: 0, you: [], rivalThrows: [], venue: venue,
      phase: 'power', power: 0, angle: 38, stability: 1, aimOffset: 0,
      runTaps: [], runStart: 0, runDeadline: 0, drag: null, swipe: null,
      tech: null, attack: 5, coachLines: [],
      wind: JF.venueWind(venue, mode.id), charging: false, chargeDir: 1, needle: 0, needleDir: 1,
      animating: false, finished: false, flow: 'playing',
      modeId: mode.id, mode: mode, throwsTotal: mode.throws,
      target: mode.id === 'diana'
        ? (daily && daily.target ? daily.target : JF.dianaTarget(state.division)) : null,
      daily: daily || null, event: ev, bestResult: null, excitement: 0.25,
      prestigeBefore: JF.prestigeForTrophies(state.trophies),
      arenaBefore: JF.currentArena(state), crowd: 0.25,
      token: ++matchSeq, phaseSince: Date.now(), flightDone: null, rivalDone: null
    };
    clearMatchTimers();
    hideMatchSheets();
    $('match').classList.remove('finished');
    $('quit-match').classList.remove('hidden');
    $('match').classList.remove('hidden');
    document.body.classList.add('match-open');
    moveOverlaysIntoMatch();
    enterMatchFullscreen();
    resizeMatchCanvas();
    $('score-rival-name').textContent = rival.name.split(' ')[0];
    updateScore();
    setPhase('power');
    drawMatchScene(null, 0);
    showVsSplash();
    startWatchdog();
    sfx.click();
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
      vsInfo.textContent = 'Tu equipo ' + JF.teamStats(state).total + ' · Su jabalina ' +
        JF.RARITIES[match.rival.equipRarity || 0].name + ' · ' + (match.rival.phrase || '');
    }
    var vsCanvas = $('vs-athlete');
    if (vsCanvas) {
      var vctx = vsCanvas.getContext('2d');
      vctx.clearRect(0, 0, vsCanvas.width, vsCanvas.height);
      var vHand = drawAthlete(vctx, 118, 204, 'cruce', 0.35);
      drawJavelin(vctx, vHand.hand[0] - 18, vHand.hand[1] - 8, 0.14, 150, JF.equippedRarity(state));
      var lookVs = JF.athleteLook(state);
      vctx.fillStyle = 'rgba(255,255,255,.92)';
      vctx.font = '700 13px system-ui'; vctx.textAlign = 'center';
      vctx.fillText(lookVs.zapatillas.name, 110, 218);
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
        (match.target ? ' · ' + String(match.target).replace('.', ',') + ' m' : '')
      : 'Resultado final';
    $('wind-label').textContent = windText(match.wind);
    var mid = document.querySelector('.match-mid');
    if (mid) mid.classList.toggle('decisive', isDecisiveThrow());
    if (isDecisiveThrow() && match.phase === 'power') {
      $('match-round').textContent = '¡TIRO DECISIVO! ' + $('match-round').textContent;
    }
  }
  var RUN_WINDOW_MS = 3600;
  function tutorialHint(text) {
    var el = $('match-tutorial');
    if (!el) return;
    if (!text || state.tutorial3dDone) { el.classList.add('hidden'); return; }
    el.textContent = text;
    el.classList.remove('hidden');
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
  function setTechStage(stage) {
    if (!match || !match.tech) return;
    var now = performance.now();
    match.tech.stage = stage;
    match.tech.stageStart = now;
    match.tech.deadline = now + (TECH_DUR[stage] || 1500);
    match.runDeadline = match.tech.deadline;
    var zone = $('meter-zone'), btn = $('throw-btn');
    if (stage === 'frente') {
      $('meter-title').textContent = '1 · Carrera de frente — toca con ritmo';
      zone.style.left = '62%'; zone.style.width = '28%';
      btn.textContent = '¡Corre de frente! Toca, toca';
      tutorialHint('1 · Carrera de frente: toca rápido y con ritmo, jabalina junto a la oreja.');
    } else if (stage === 'cruce') {
      $('meter-title').textContent = '2 · Pasos cruzados — alterna izquierda y derecha';
      zone.style.left = '55%'; zone.style.width = '45%';
      btn.textContent = '¡Cruza! Izquierda, derecha…';
      $('match-message').textContent = '¡Ahora cruzando! Cuerpo de lado, jabalina atrás, sin perder velocidad.';
      tutorialHint('2 · Cruzando: toca alternando lados de la pantalla (o ← →). Repetir lado te frena.');
      sfx.whistle(false); buzz(20);
    } else if (stage === 'bloqueo') {
      $('meter-title').textContent = '3 · Bloqueo — toca en la ventana verde';
      zone.style.left = '62%'; zone.style.width = '20%';
      btn.textContent = '¡Bloquea en verde!';
      $('match-message').textContent = 'Penúltimo paso… clava la pierna contraria en la ventana verde.';
      tutorialHint('3 · Bloqueo: toca cuando la aguja esté en verde. Tarde = casi pisas la línea.');
    }
    scheduleRunEnd();
    drawMatchScene(null, now / 1000);
  }
  function advanceTechStage() {
    if (!match || match.phase !== 'power' || !match.tech) return;
    if (match.tech.stage === 'frente') setTechStage('cruce');
    else if (match.tech.stage === 'cruce') setTechStage('bloqueo');
    else if (match.tech.stage === 'bloqueo') finishRun(1);
  }
  function setPhase(phase) {
    match.phase = phase;
    match.phaseSince = Date.now();
    match.animating = false;
    match.needle = 0;
    match.needleDir = 1;
    match.drag = null; match.swipe = null;
    var btn = $('throw-btn'), zone = $('meter-zone');
    if (phase === 'power') {
      match.runTaps = []; match.runStart = 0; match.runDeadline = 0; match.power = 0;
      match.angle = JF.windIdealAngle(match.wind); match.aimOffset = 0;
      match.tech = { stage: 'frente', stageStart: 0, deadline: 0,
        frontTaps: [], crossTaps: [], crossSides: [], blockTiming: null, result: null };
      match.coachLines = [];
      $('meter-fill').style.width = '0%';
      $('meter-needle').style.left = '0%';
      $('meter-title').textContent = '1 · Carrera de frente — toca con ritmo';
      $('meter-value').textContent = '0 toques';
      zone.style.left = '62%'; zone.style.width = '28%';
      btn.textContent = '¡Corre de frente! Toca, toca';
      updateTechSteps('frente');
      if (isDecisiveThrow()) { rivalReact('decisive'); sfx.whistle(false); buzz([40, 60, 40]); }
      $('match-message').textContent = (match.lastCoach ? 'Entrenador: ' + match.lastCoach + ' ' : '') +
        (isDecisiveThrow() ? '¡Último lanzamiento! ' : '') +
        (match.target
        ? 'Objetivo: ' + String(match.target).replace('.', ',') + ' m. '
        : '') + JF.windAdvice(match.wind).text;
      tutorialHint('1 · Carrera de frente: toca rápido y con ritmo. Luego cruzarás y bloquearás, como en la pista.');
    } else if (phase === 'angle') {
      var ideal = JF.windIdealAngle(match.wind);
      $('meter-title').textContent = '4 · Altura según viento — arrastra en la escena';
      $('meter-value').textContent = Math.round(match.angle) + '° · ideal ' + Math.round(ideal) + '°';
      zone.style.left = ((ideal - 2.5 - 20) / 32 * 100) + '%'; zone.style.width = (5 / 32 * 100) + '%';
      var pct = (match.angle - 20) / 32 * 100;
      $('meter-fill').style.width = pct + '%';
      $('meter-needle').style.left = pct + '%';
      btn.textContent = 'Arrastra y suelta';
      updateTechSteps('apunta');
      $('match-message').textContent = JF.windAdvice(match.wind).text;
      tutorialHint('4 · ' + JF.windAdvice(match.wind).text + ' Arrastra y suelta para fijar.');
    } else if (phase === 'stability') {
      $('meter-title').textContent = '5 · Suelta — desliza hacia arriba, latigazo final';
      updateTechSteps('suelta');
      $('meter-value').textContent = '';
      zone.style.left = '44%'; zone.style.width = '12%';
      $('meter-fill').style.width = '0%';
      $('meter-needle').style.left = '50%';
      btn.textContent = '¡Desliza hacia arriba!';
      tutorialHint('5 · Desliza hacia arriba, rápido y recto: latigazo final con la punta bien puesta.');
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
    match.power = tech.power;
    match.attack = tech.attack;
    $('meter-value').textContent = 'Técnica ' + tech.score + '/100 · ' +
      Math.round(tech.power * 100) + '%';
    $('match-message').textContent = 'Técnica ' + tech.score + '/100. ' +
      JF.windAdvice(match.wind).text;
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
      if (performance.now() < match.runDeadline - 30) { scheduleRunEnd(); return; }
      advanceTechStage();
    }, wait);
  }
  function startNeedle() {
    cancelAnimationFrame(rafId);
    function step(now) {
      if (!match || match.finished) return;
      if (match.phase === 'power' && match.runStart && match.tech) {
        var left = match.tech.deadline - now;
        var base = match.runStart;
        if (match.tech.stage === 'bloqueo') {
          var bt = Math.max(0, Math.min(1, (now - match.tech.stageStart) / TECH_DUR.bloqueo));
          $('meter-fill').style.width = (bt * 100) + '%';
          $('meter-needle').style.left = (bt * 100) + '%';
          $('meter-value').textContent = bt >= 0.62 && bt <= 0.82 ? '¡AHORA!' : 'Espera la verde…';
        } else if (match.tech.stage === 'cruce') {
          var cross = JF.crossoverQuality(
            match.tech.crossTaps.map(function (t) { return t - base; }), match.tech.crossSides);
          $('meter-fill').style.width = (cross.quality * 100) + '%';
          $('meter-needle').style.left = (cross.quality * 100) + '%';
          $('meter-value').textContent = cross.taps + ' cruces · alternancia ' +
            Math.round(cross.alternation * 100) + '%';
        } else {
          var front = JF.frontRunQuality(match.tech.frontTaps.map(function (t) { return t - base; }));
          $('meter-fill').style.width = (front.quality * 100) + '%';
          $('meter-needle').style.left = (front.quality * 100) + '%';
          $('meter-value').textContent = front.taps + ' toques · ritmo ' +
            Math.round(front.rhythm * 100) + '%';
        }
        drawMatchScene(null, now / 1000);
        if (left <= 0) { advanceTechStage(); if (!match || match.phase !== 'power') return; }
      } else if (match.phase === 'angle') {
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
    if (e && e.preventDefault) e.preventDefault();
    var now = performance.now();
    var x = e && e.clientX != null ? e.clientX : 0;
    var y = e && e.clientY != null ? e.clientY : 0;
    if (match.phase === 'power' && match.tech) {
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
        buzz(bt2 >= 0.62 && bt2 <= 0.82 ? [25, 30, 25] : 40);
        finishRun(bt2);
        return;
      }
      match.runTaps.push(now);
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
        match.tech.crossTaps.push(now);
        match.tech.crossSides.push(side);
        if (match.tech.crossTaps.length >= 8) { setTechStage('bloqueo'); return; }
      }
      sfx.steps(); buzz(8);
      drawMatchScene(null, now / 1000);
    } else if (match.phase === 'angle') {
      if (Date.now() < (match.phaseInputAt || 0)) return;
      match.drag = { x: x, y: y, angle: match.angle, offset: match.aimOffset };
    } else if (match.phase === 'stability') {
      match.swipe = { x: x, y: y, t: now, points: [{ x: x, y: y, t: now }] };
    }
  }
  function pressMove(e) {
    if (!match || match.animating || match.finished || (match.flow && match.flow !== 'playing')) return;
    var x = e && e.clientX != null ? e.clientX : 0;
    var y = e && e.clientY != null ? e.clientY : 0;
    if (match.phase === 'angle' && match.drag) {
      if (e && e.preventDefault) e.preventDefault();
      var aim = JF.aimFromDrag(match.drag.angle, match.drag.offset, x - match.drag.x, y - match.drag.y);
      match.angle = aim.angle; match.aimOffset = aim.offset;
      var pct = (match.angle - 20) / 32 * 100;
      $('meter-fill').style.width = pct + '%';
      $('meter-needle').style.left = pct + '%';
      $('meter-value').textContent = Math.round(match.angle) + '° · ideal ' + Math.round(JF.windIdealAngle(match.wind)) + '°' +
        (Math.abs(match.aimOffset) > 1 ? ' · desvío ' + Math.abs(match.aimOffset).toFixed(0) + '°' : '');
      drawMatchScene(null, performance.now() / 1000);
    } else if (match.phase === 'stability' && match.swipe) {
      if (e && e.preventDefault) e.preventDefault();
      match.swipe.points.push({ x: x, y: y, t: performance.now() });
    }
  }
  function pressUp(e) {
    if (!match || match.animating || match.finished || (match.flow && match.flow !== 'playing')) return;
    if (e && e.preventDefault) e.preventDefault();
    var now = performance.now();
    var x = e && e.clientX != null ? e.clientX : 0;
    var y = e && e.clientY != null ? e.clientY : 0;
    if (match.phase === 'power') {
      /* Cada toque cuenta al bajar; soltar no hace nada en la carrera. */
      return;
    } else if (match.phase === 'angle') {
      /* Solo fija quien empezó el arrastre en esta fase (o el teclado):
         levantar el dedo del último toque de la carrera no salta el
         apuntado. */
      if (!match.drag && !(e && e.code === 'Space')) return;
      if (match.drag && !(e && e.code === 'Space') &&
          Math.hypot(x - match.drag.x, y - match.drag.y) < 24) {
        /* Un toque suelto apuntando no fija: hay que arrastrar. */
        match.drag = null;
        return;
      }
      if (match.drag) {
        var aim = JF.aimFromDrag(match.drag.angle, match.drag.offset, x - match.drag.x, y - match.drag.y);
        match.angle = aim.angle; match.aimOffset = aim.offset;
        match.drag = null;
      }
      buzz(15);
      setPhase('stability');
    } else if (match.phase === 'stability') {
      var sw = match.swipe;
      match.swipe = null;
      if (!sw && !(e && e.code === 'Space')) return;
      if (sw && !(e && e.code === 'Space') && (e.clientY != null)) {
        var dy = sw.y - y, dx = x - sw.x;
        var dt = Math.max(30, now - sw.t);
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 24) {
          /* Toque sin deslizar: suelta floja pero válida, nunca atasco. */
          match.stability = 0.62;
        } else {
          var velocity = dist / dt;
          var straight = Math.max(0, Math.min(1, dy / dist));
          match.stability = JF.swipeStability(velocity, straight, match.aimOffset);
        }
      } else {
        match.stability = 0.82; /* teclado */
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
    match.coachLines = JF.coachFeedback(match.tech ? match.tech.result : null, result, match.wind);
    match.lastCoach = match.coachLines.join(' ');
    sfx.throwIt(); buzz(18);
    var flightSettled = false;
    match.flightDone = function () {
      if (flightSettled || !match || match.finished) return;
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
      var bestBefore = bestOf(match.you);
      var rivalBest = bestOf(match.rivalThrows);
      match.you.push(result);
      if (!result.foul && (!match.bestResult || result.distance > match.bestResult.distance)) {
        match.bestResult = result;
      }
      match.excitement = result.foul ? 0.1 : Math.min(1, result.distance / 80);
      match.crowd = match.excitement;
      rivalReact(result.foul ? 'youFoul'
        : result.distance >= Math.max(55, rivalBest) ? 'youBig'
        : rivalBest > 0 && rivalBest - result.distance <= 2 ? 'youClose' : 'youSmall');
      if (!result.foul && result.distance >= 65) confetti(70);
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
        (match.coachLines && match.coachLines.length
          ? ' Entrenador: ' + match.coachLines.join(' ') : '');
      if (result.foul) {
        state.fouls += 1; sfx.gasp(); sfx.foul(); buzz([80, 40, 80]);
      } else {
        sfx.land();
        if (result.distance > state.record) state.record = result.distance;
        if (result.distance >= 65) sfx.gasp();
        sfx.cheer(result.distance >= 65 || isRecord);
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
    match.phase = 'rival';
    match.phaseSince = Date.now();
    $('match-message').textContent = match.rival.name + ' lanza…';
    drawMatchScene(null, performance.now() / 1000, 'rival');
    var rivalSettled = false;
    match.rivalDone = function () {
      if (rivalSettled || !match || match.finished) return;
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
    /* El rival también lanza en pantalla: arco aproximado hasta su marca. */
    var preview = JF.aiThrow(match.rival, null, match.round);
    match._rivalPreview = preview;
    if (!preview.foul && preview.distance > 5) {
      var pts = [], peak = preview.distance * 0.32;
      for (var i = 0; i <= 40; i++) {
        var px = preview.distance * i / 40;
        pts.push({ x: px, y: Math.max(0, 1.9 + peak * 4 * (i / 40) * (1 - i / 40)), t: i / 40 * 2 });
      }
      sfx.throwIt();
      animateFlight({ points: pts, rawDistance: preview.distance, flightTime: 2 },
        function () { matchTimeout(match.rivalDone, 250); });
      /* Red de seguridad extra: si la animación no volviera, el watchdog
         (complete-rival) y este temporizador fuerzan el turno. */
      matchTimeout(match.rivalDone, 4200);
    } else {
      matchTimeout(match.rivalDone, 900);
    }
    function onRivalDone() {
      var t = match._rivalPreview || JF.aiThrow(match.rival, null, match.round);
      match._rivalPreview = null;
      if (match.modeId === 'diana' && !t.foul) {
        /* En diana el rival ajusta hacia el objetivo según su nivel. */
        t.distance = Math.round((t.distance * 0.45 + match.target * 0.55 +
          (Math.random() - 0.5) * 6) * 100) / 100;
      }
      match.rivalThrows.push(t);
      if (t.foul) { sfx.gasp(); sfx.foul(); rivalReact('rivalFoul'); $('match-message').textContent = '✖ ' + match.rival.name + ' hace falta. Tu turno.'; }
      else {
        sfx.land();
        match.excitement = Math.min(1, t.distance / 85); match.crowd = match.excitement;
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
      matchTimeout(function () {
        if (match.round >= match.throwsTotal) finishMatch();
        else { match.wind = newWind(); updateScore(); setPhase('power'); drawMatchScene(null, 0); }
      }, 1100);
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
      if (match.daily && state.dailyDoneDay !== JF.dayKey()) {
        state.dailyDoneDay = JF.dayKey();
        coins += match.daily.bonus;
        body += '<br><br><b>¡Reto del día completado!</b> +' + match.daily.bonus + ' monedas extra.';
      }
    }
    if (match.event) {
      JF.recordEventResult(state, youScore > themScore);
      if (youScore > themScore) JF.recordPassActivity(state, 'eventWins', 1);
      var esNow = JF.ensureEventState(state);
      body += '<br><br><b>' + esc(match.event.name) + ':</b> ' +
        Math.min(esNow.wins, match.event.goalWins) + '/' + match.event.goalWins +
        ' victorias esta semana' + (youScore > themScore ? ' (premio +50 % incluido).' : '.');
      var evReward = JF.claimEventReward(state, state.division);
      if (evReward.ok) {
        body += '<br><b>¡Premio del evento!</b> +' + fmt(evReward.coins) + ' monedas' +
          (evReward.legendId ? ' y <b>' + esc(JF.CARD_BY_ID[evReward.legendId].name) + '</b>' : '') + '.';
        setTimeout(function () { confetti(220); sfx.rare(); }, 350);
      }
    }
    state.coins += coins;
    JF.recordMatch(state, {
      day: JF.dayKey(), modeId: match.modeId, rival: match.rival.name,
      venueId: match.venue ? match.venue.id : 'barrio',
      you: you, them: them,
      result: youScore > themScore ? 'win' : youScore === themScore ? 'draw' : 'loss',
      throws: match.you.map(function (t) { return t.foul ? 0 : t.distance; })
    });
    var oldDivision = state.division;
    var trophyLoss = youScore < themScore ? -JF.trophyDelta(state.division, 'loss') : 0;
    state.trophies = Math.max(0, state.trophies + trophies - trophyLoss);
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
      if (t.foul) return '<td class="foul-cell">✖ Falta</td>';
      return '<td' + (isBest ? ' class="best-cell"' : '') + '>' +
        (isBest ? '★ ' : '') + fmtM(t.distance) + '</td>';
    }
    var throwsTable = '<table class="result-throws"><thead><tr><th></th><th>Tú</th><th>' +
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
      throwsTable +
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
    var actions = JF.matchResultActions(!!(match.bestResult && !match.bestResult.foul));
    $('result-replay').classList.toggle('hidden', actions.indexOf('replay') < 0);
    updateScore();
    showResultSheet();
    sfx.whistle(true);
    if (summary.outcome === 'win') { confetti(promoted ? 220 : 130); sfx.reward(); }
    else if (summary.outcome === 'draw') sfx.reward();
    countUp($('result-coins'), totalCoins, '+');
    renderAll();
  }

  /* ---------- Escena 3D del partido (v2.7) ----------
     Proyección 3D en canvas, sin dependencias: cámara con lookAt sobre el
     pasillo, el campo con líneas de distancia, gradas a los lados, atleta
     articulado, jabalina con sombra y estela, y cámara que sigue el vuelo
     con zoom al aterrizaje. Si algo falla, se cae a la escena 2D anterior
     (reserva) y el watchdog sigue cubriendo el flujo. */
  function resizeMatchCanvas() {
    var c = $('match-canvas');
    if (!c || !c.clientWidth) return;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var w = Math.round(c.clientWidth * dpr), h = Math.round(c.clientHeight * dpr);
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  }
  function venuePalette(venue) {
    var id = venue ? venue.id : 'barrio';
    if (id === 'nocturno') return { sky: ['#0a1030', '#1d2a5e'], grass: ['#1d6b3a', '#175c31'], track: '#8a3b34', stand: '#232c52', crowd: ['#ffd24a', '#f2f5ff', '#4aa8ff', '#ff8a3d'], night: true };
    if (id === 'costa') return { sky: ['#57b6ff', '#cdeffd'], grass: ['#37a852', '#2c9446'], track: '#c65b4a', stand: '#e8e4da', crowd: ['#ff5d73', '#ffd24a', '#ffffff', '#3ddc97'], sea: true };
    if (id === 'barrio') return { sky: ['#7ec8ff', '#dff4ff'], grass: ['#5da84e', '#4f9642'], track: '#b98a5a', stand: '#cbb59a', crowd: ['#e8e4da', '#b8544a', '#54688c', '#ffd24a'] };
    if (id === 'olimpico') return { sky: ['#3a7bd5', '#bfe3ff'], grass: ['#2f9e4f', '#278a43'], track: '#b03a30', stand: '#dfe6f2', crowd: ['#ff5d73', '#ffd24a', '#4aa8ff', '#ffffff', '#3ddc97'] };
    return { sky: ['#5aa9e6', '#d6efff'], grass: ['#35a04c', '#2b8a40'], track: '#b8544a', stand: '#d8dee9', crowd: ['#e8e4da', '#4aa8ff', '#ffd24a', '#ff8a3d'] };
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
    var cam, target;
    if (flight) {
      var p = flight.p == null ? (flight.landed ? 1 : 0.4) : flight.p;
      var side = Math.min(1, p * 1.6);
      cam = {
        x: flight.x - 14 + side * 9,
        y: Math.max(3.4, flight.y * 0.66 + 2.6),
        z: side * 15
      };
      target = { x: flight.x + 1, y: Math.max(0.6, flight.y * 0.8), z: 0 };
      if (flight.landed) { cam = { x: flight.x - 13, y: 4.6, z: 11 }; target = { x: flight.x + 2, y: 0.4, z: 0 }; }
    } else {
      var runP = match && match.phase === 'power' && match.runStart
        ? Math.min(1, match.runTaps.length / 16) : 0;
      cam = { x: -13.5 + runP * 4, y: 3.1, z: 3.2 };
      target = { x: 20, y: 1.5, z: 0 };
      if (match && match.phase === 'stability') { cam = { x: -10, y: 3.4, z: 5.5 }; target = { x: 22, y: 2.4, z: 0 }; }
    }
    var fwd = norm3(sub3(target, cam));
    var right = norm3(cross3(fwd, { x: 0, y: 1, z: 0 }));
    var up = cross3(right, fwd);
    var focal = Math.max(W, H) * (W < H ? 0.92 : 0.78);
    var cx = W / 2, cy = H * 0.52;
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
      var pa = proj(a), pb = proj(b);
      if (!pa || !pb) return;
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(1, (widthM || 0.08) * (pa.s + pb.s) / 2);
      ctx.lineCap = 'round';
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
      ctx.fillStyle = 'rgba(255,236,160,.95)';
      ctx.beginPath(); ctx.arc(W * 0.86, H * 0.11, Math.min(W, H) * 0.045, 0, Math.PI * 2); ctx.fill();
    }
    if (pal.sea) {
      var seaL = proj({ x: 130, y: 0, z: -70 }), seaR = proj({ x: 130, y: 0, z: 70 });
      if (seaL && seaR) {
        ctx.fillStyle = '#2e8fd6';
        ctx.fillRect(0, Math.min(seaL.y, seaR.y) - H * 0.05, W, H * 0.07);
      }
    }
    /* Campo: franjas de césped con perspectiva */
    for (var gx = -24; gx < 116; gx += 10) {
      poly([{ x: gx, y: 0, z: -42 }, { x: gx + 10, y: 0, z: -42 },
            { x: gx + 10, y: 0, z: 42 }, { x: gx, y: 0, z: 42 }],
           pal.grass[Math.abs(Math.round(gx / 10)) % 2]);
    }
    /* Sector de caída y líneas de distancia */
    var sector = Math.tan(14.5 * Math.PI / 180);
    line3({ x: 0, y: 0.02, z: 0 }, { x: 105, y: 0.02, z: -105 * sector }, 'rgba(255,255,255,.9)', 0.14);
    line3({ x: 0, y: 0.02, z: 0 }, { x: 105, y: 0.02, z: 105 * sector }, 'rgba(255,255,255,.9)', 0.14);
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
    for (var rx = -30; rx < 0; rx += 5) {
      line3({ x: rx, y: 0.04, z: -2 }, { x: rx, y: 0.04, z: 2 }, 'rgba(255,255,255,.35)', 0.05);
    }
    line3({ x: 0, y: 0.05, z: -2.4 }, { x: 0, y: 0.05, z: 2.4 }, '#ffffff', 0.22);
    /* Gradas laterales con público */
    [-1, 1].forEach(function (sideSign) {
      for (var row = 0; row < 5; row++) {
        var z0 = sideSign * (17 + row * 2.6), y0 = 1 + row * 1.15;
        poly([{ x: -26, y: y0, z: z0 }, { x: 112, y: y0, z: z0 },
              { x: 112, y: y0 + 1.15, z: z0 + sideSign * 2.6 },
              { x: -26, y: y0 + 1.15, z: z0 + sideSign * 2.6 }],
             row % 2 ? pal.stand : shade(pal.stand, -14));
      }
      var excitement = match ? (match.crowd || 0.25) : 0.25;
      for (var ci = 0; ci < 150; ci++) {
        var seed = ci * 7919 + (sideSign > 0 ? 104729 : 1299709);
        var px = -22 + (seed % 128);
        var row2 = (seed >> 4) % 5;
        var pz = sideSign * (18.2 + row2 * 2.6);
        var jump = excitement > 0.55 ? Math.abs(Math.sin(time * 7 + ci)) * 0.35 * excitement : 0;
        var pp = proj({ x: px, y: 1.7 + row2 * 1.15 + jump, z: pz });
        if (!pp || pp.x < -6 || pp.x > W + 6 || pp.y < 0 || pp.y > H) continue;
        ctx.fillStyle = pal.crowd[ci % pal.crowd.length];
        ctx.beginPath();
        ctx.arc(pp.x, pp.y, Math.max(1.2, pp.s * 0.16), 0, Math.PI * 2);
        ctx.fill();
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
      var preview = JF.simulateThrow({
        power: match.power, angle: match.angle, stability: 0.92,
        wind: match.wind, stats: statsAim, rng: function () { return 0.5; }
      });
      ctx.fillStyle = 'rgba(255,210,74,.95)';
      preview.points.forEach(function (pt, i) {
        if (i % 3) return;
        var pp2 = proj({ x: pt.x, y: pt.y, z: match.aimOffset * pt.x / 60 });
        if (!pp2) return;
        ctx.beginPath();
        ctx.arc(pp2.x, pp2.y, Math.max(2, pp2.s * 0.09), 0, Math.PI * 2);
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
    var athleteX = flight ? 0 : (runPhase ? -14 + techProg * 12.6 : -1.4);
    if (match && match.phase === 'angle') athleteX = -1.2;
    if (match && match.phase === 'stability') athleteX = -0.8;
    drawAthlete3D(athleteX, isRival);
    function drawAthlete3D(ax, rival) {
      /* Persona real con equipamiento visible (v2.9): proporciones y
         articulaciones creíbles, camiseta del conjunto, zapatillas,
         botas, guante y jabalina por partes según cartas equipadas.
         Postura según la fase técnica: frente, cruzando, bloqueo,
         apuntar/suelta o vuelo. El rival lleva su propio equipo. */
      var look = JF.athleteLook(state);
      var jersey = rival ? '#e63950' : look.jersey;
      var skin = rival ? '#8a5a3b' : '#c98a5e';
      var skinDark = rival ? '#74492e' : '#b57a50';
      var shorts = rival ? '#232c52' : '#17204a';
      var stage = flight ? 'vuelo'
        : match && match.phase === 'power' && match.tech ? match.tech.stage
        : match && match.phase === 'angle' ? 'apunta'
        : match && match.phase === 'stability' ? 'bloqueo' : 'frente';
      var running = (stage === 'frente' || stage === 'cruce') && match && match.runStart && !flight;
      var cycle = running ? time * 12.5 : 0;
      var bob = running ? Math.abs(Math.sin(cycle)) * 0.09 : 0;
      var sideOn = stage === 'cruce' || stage === 'bloqueo' || stage === 'apunta';
      var hip = { x: ax, y: 1.0 + bob, z: 0 };
      var chest = { x: ax + (stage === 'frente' ? 0.2 : sideOn ? -0.06 : 0.1),
        y: 1.5 + bob, z: sideOn ? 0.1 : 0 };
      var head = { x: chest.x + 0.1, y: 1.8 + bob, z: chest.z };
      var swing = Math.sin(cycle);
      var kneeL, footL, kneeR, footR;
      if (stage === 'frente' && running) {
        kneeL = { x: ax + swing * 0.5, y: 0.58 + Math.max(0, swing) * 0.22, z: -0.15 };
        footL = { x: ax + swing * 0.78, y: 0.06 + Math.max(0, -swing) * 0.34, z: -0.17 };
        kneeR = { x: ax - swing * 0.5, y: 0.58 + Math.max(0, -swing) * 0.22, z: 0.15 };
        footR = { x: ax - swing * 0.78, y: 0.06 + Math.max(0, swing) * 0.34, z: 0.17 };
      } else if (stage === 'cruce' && running) {
        /* Paso cruzado: la pierna derecha cruza por delante del cuerpo
           (z cambia de signo), la izquierda empuja atrás. */
        var ph = (time * 2.4) % 1, lift = Math.sin(ph * Math.PI);
        kneeR = { x: ax + 0.1 + ph * 0.55, y: 0.6 + lift * 0.25, z: 0.18 - ph * 0.42 };
        footR = { x: ax + 0.35 + ph * 0.6, y: 0.06 + lift * 0.3, z: 0.2 - ph * 0.46 };
        kneeL = { x: ax - 0.35 + ph * 0.3, y: 0.55, z: -0.16 };
        footL = { x: ax - 0.62 + ph * 0.35, y: 0.05, z: -0.18 };
      } else if (stage === 'bloqueo' || stage === 'apunta' || stage === 'vuelo') {
        kneeL = { x: ax + 0.45, y: 0.54, z: -0.16 }; footL = { x: ax + 0.78, y: 0.04, z: -0.18 };
        kneeR = { x: ax - 0.38, y: 0.5, z: 0.18 }; footR = { x: ax - 0.8, y: 0.1, z: 0.2 };
      } else {
        kneeL = { x: ax + 0.25, y: 0.55, z: -0.15 }; footL = { x: ax + 0.3, y: 0.04, z: -0.17 };
        kneeR = { x: ax - 0.25, y: 0.55, z: 0.15 }; footR = { x: ax - 0.3, y: 0.04, z: 0.17 };
      }
      var sh = proj({ x: ax, y: 0.04, z: 0 });
      if (sh) {
        ctx.fillStyle = 'rgba(0,0,0,.28)';
        ctx.beginPath(); ctx.ellipse(sh.x, sh.y, sh.s * 0.6, sh.s * 0.15, 0, 0, Math.PI * 2); ctx.fill();
      }
      function shoe3(foot, color) {
        line3({ x: foot.x - 0.1, y: Math.max(0.05, foot.y), z: foot.z },
              { x: foot.x + 0.24, y: Math.max(0.04, foot.y - 0.01), z: foot.z }, color, 0.11);
        line3({ x: foot.x - 0.1, y: Math.max(0.03, foot.y - 0.03), z: foot.z },
              { x: foot.x + 0.24, y: Math.max(0.02, foot.y - 0.04), z: foot.z }, '#ffffff', 0.045);
      }
      line3(hip, kneeR, skinDark, 0.19); line3(kneeR, footR, skinDark, 0.15);
      line3(hip, kneeL, skin, 0.19); line3(kneeL, footL, skin, 0.15);
      shoe3(footR, rival ? '#f2f2f2' : look.botas.color);
      shoe3(footL, rival ? '#ffd24a' : look.zapatillas.color);
      /* pantalón corto + camiseta con banda del conjunto */
      line3({ x: hip.x, y: hip.y + 0.08, z: -0.17 }, { x: hip.x, y: hip.y + 0.08, z: 0.17 }, shorts, 0.24);
      line3(hip, chest, jersey, 0.33);
      line3({ x: hip.x + 0.03, y: hip.y + 0.24, z: hip.z },
            { x: chest.x + 0.03, y: chest.y - 0.12, z: chest.z }, 'rgba(255,255,255,.55)', 0.1);
      var elbowT, handT, elbowF, handF;
      if (stage === 'cruce' || stage === 'bloqueo' || stage === 'apunta') {
        /* Brazo de lanzar atrás y extendido, libre apuntando al sector. */
        elbowT = { x: chest.x - 0.42, y: chest.y + 0.08, z: -0.3 };
        handT = { x: chest.x - 0.82, y: chest.y + 0.16, z: -0.36 };
        elbowF = { x: chest.x + 0.34, y: chest.y - 0.18, z: 0.3 };
        handF = { x: chest.x + 0.62, y: chest.y + 0.02, z: 0.34 };
      } else if (stage === 'vuelo') {
        elbowT = { x: chest.x + 0.3, y: chest.y + 0.3, z: -0.28 };
        handT = { x: chest.x + 0.62, y: chest.y + 0.52, z: -0.3 };
        elbowF = { x: chest.x - 0.25, y: chest.y - 0.3, z: 0.3 };
        handF = { x: chest.x - 0.42, y: chest.y - 0.55, z: 0.34 };
      } else { /* frente: braceo, jabalina junto a la oreja */
        var pump = running ? Math.cos(cycle) * 0.22 : 0;
        elbowT = { x: chest.x + 0.05 - pump, y: chest.y - 0.3, z: -0.32 };
        handT = { x: chest.x + 0.18 - pump * 1.4, y: chest.y + 0.12, z: -0.34 };
        elbowF = { x: chest.x - 0.05 + pump, y: chest.y - 0.32, z: 0.32 };
        handF = { x: chest.x + 0.16 + pump * 1.5, y: chest.y - 0.08, z: 0.34 };
      }
      line3(chest, elbowF, skinDark, 0.15); line3(elbowF, handF, skinDark, 0.13);
      line3(chest, elbowT, skin, 0.15); line3(elbowT, handT, skin, 0.13);
      var gloveP = proj(handT);
      if (gloveP) {
        ctx.fillStyle = rival ? '#232c52' : look.guante.color;
        ctx.beginPath(); ctx.arc(gloveP.x, gloveP.y, Math.max(3, gloveP.s * 0.11), 0, Math.PI * 2); ctx.fill();
      }
      var hp2 = proj(head);
      if (hp2) {
        ctx.fillStyle = skin;
        ctx.beginPath(); ctx.arc(hp2.x, hp2.y, Math.max(3.5, hp2.s * 0.17), 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = rival ? '#14100c' : '#2b2118';
        ctx.beginPath(); ctx.arc(hp2.x - hp2.s * 0.02, hp2.y - hp2.s * 0.055,
          Math.max(3.5, hp2.s * 0.17), Math.PI * 0.92, Math.PI * 2.08); ctx.fill();
        /* cinta del conjunto en la frente */
        ctx.strokeStyle = jersey; ctx.lineWidth = Math.max(2, hp2.s * 0.055);
        ctx.beginPath(); ctx.arc(hp2.x, hp2.y - hp2.s * 0.02, Math.max(3.5, hp2.s * 0.165),
          Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
      }
      if (!flight) {
        var ang = (match ? match.angle : 38) * Math.PI / 180;
        if (stage === 'frente') ang = 0.1;
        if (stage === 'cruce') ang = 0.16;
        var dir = { x: Math.cos(ang), y: Math.sin(ang) };
        function jpt(along) {
          return { x: handT.x + dir.x * along, y: handT.y + dir.y * along, z: handT.z };
        }
        var jc = rival ? { cola: '#9aa7c7', asta: '#c8d2e8', encordado: '#5a3a1e', punta: '#ffffff' }
          : { cola: look.cola.color, asta: look.asta.color,
              encordado: look.encordado.color, punta: look.punta.color };
        line3(jpt(-1.3), jpt(-0.82), jc.cola, 0.055);
        line3(jpt(-0.82), jpt(-0.14), jc.asta, 0.05);
        line3(jpt(-0.14), jpt(0.18), '#5a3a1e', 0.085);
        line3(jpt(-0.14), jpt(0.18), jc.encordado, 0.05);
        line3(jpt(0.18), jpt(1.32), jc.asta, 0.05);
        line3(jpt(1.32), jpt(1.58), jc.punta, 0.07);
      }
    }
    /* Jabalina en vuelo: sombra, estela y cuerpo orientado */
    if (flight) {
      var jz = (match ? (match.aimOffset || 0) : 0) * flight.x / 60;
      var shadow = proj({ x: flight.x, y: 0.04, z: jz });
      if (shadow) {
        ctx.fillStyle = 'rgba(0,0,0,.32)';
        ctx.beginPath();
        ctx.ellipse(shadow.x, shadow.y, Math.max(4, shadow.s * 0.8), Math.max(2, shadow.s * 0.16), 0, 0, Math.PI * 2);
        ctx.fill();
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
      var tailJ = { x: flight.x - Math.cos(ja) * 1.3, y: Math.max(0.05, flight.y - Math.sin(ja) * 1.3), z: jz };
      var tipJ = { x: flight.x + Math.cos(ja) * 1.35, y: Math.max(0.02, flight.y + Math.sin(ja) * 1.35), z: jz };
      line3(tailJ, tipJ, rarityColor(JF.equippedRarity(state)), 0.06);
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
        for (var dd = 0; dd < 14; dd++) {
          var dp = proj({ x: flight.x + Math.sin(dd * 2.4) * 0.8, y: Math.abs(Math.cos(dd * 1.7)) * 0.7, z: jz + Math.cos(dd * 1.9) * 0.5 });
          if (!dp) continue;
          ctx.fillStyle = 'rgba(120,84,40,.9)';
          ctx.beginPath(); ctx.arc(dp.x, dp.y, Math.max(2, dp.s * 0.06), 0, Math.PI * 2); ctx.fill();
        }
      }
    }
    /* Viento visible: partículas que cruzan el campo */
    if (match && Math.abs(match.wind) > 0.4) {
      ctx.strokeStyle = match.wind > 0 ? 'rgba(61,220,151,.75)' : 'rgba(255,93,115,.75)';
      ctx.lineWidth = 3; ctx.lineCap = 'round';
      for (var wi = 0; wi < 16; wi++) {
        var wx = ((wi * 23 + time * match.wind * 7) % 110 + 110) % 110 - 8;
        var wy = 1 + (wi % 5) * 0.9;
        var wz = -12 + (wi * 7) % 24;
        var wa = proj({ x: wx, y: wy, z: wz });
        var wb = proj({ x: wx + Math.sign(match.wind) * 2.2, y: wy, z: wz });
        if (!wa || !wb) continue;
        ctx.beginPath(); ctx.moveTo(wa.x, wa.y); ctx.lineTo(wb.x, wb.y); ctx.stroke();
      }
    }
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
      drawJavelin(ctx, jx, jy, flight.angle, 86, JF.equippedRarity(state));
      /* distancia en vivo */
      ctx.fillStyle = 'rgba(11,16,38,.75)';
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(c.width / 2 - 86, 14, 172, 44, 14);
      else ctx.rect(c.width / 2 - 86, 14, 172, 44);
      ctx.fill();
      ctx.fillStyle = '#ffd24a'; ctx.font = '900 27px system-ui'; ctx.textAlign = 'center';
      ctx.fillText(flight.x.toFixed(1).replace('.', ',') + ' m', c.width / 2, 46);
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
  function animateFlight(result, done, slowFactor) {
    var pts = (result && result.points && result.points.length)
      ? result.points : [{ x: 0, y: 1.9 }, { x: result ? result.rawDistance || 0 : 0, y: 0 }];
    var settled = false;
    function settle() {
      if (settled) return;
      settled = true;
      clearTimeout(fallbackId);
      done();
    }
    var duration = Math.max(900, (result.flightTime || 2) * 620) * (slowFactor || 1);
    /* Red de seguridad: si requestAnimationFrame se pausa (pantalla
       apagada, cambio de app, notificación), el vuelo termina igual por
       temporizador. Antes esto dejaba el juego pillado en la suelta. */
    var fallbackId = setTimeout(function () {
      var lastPt = pts[pts.length - 1];
      try {
        drawMatchScene({ x: lastPt.x, y: lastPt.y, angle: -0.6, landed: true, trail: [], p: 1 }, 0);
      } catch (err) { /* el partido sigue aunque falle el dibujo */ }
      settle();
    }, duration + 1400);
    if (reducedMotion.matches) {
      var lastPt2 = pts[pts.length - 1];
      drawMatchScene({ x: lastPt2.x, y: lastPt2.y, angle: -0.6, landed: true, trail: [], p: 1 }, 0);
      setTimeout(settle, 250);
      return;
    }
    var start = performance.now();
    function frame(now) {
      if (settled) return;
      /* Causa raíz del atasco: el timestamp de requestAnimationFrame puede
         ser anterior al performance.now() capturado al soltar; p salía
         negativo, el índice también, pts[idx] era undefined y la excepción
         mataba la animación sin llamar nunca al callback: botón
         deshabilitado y partido pillado en la suelta. Se acota p y el
         índice, y cualquier error de dibujo termina el vuelo igual. */
      var p = Math.max(0, Math.min(1, (now - start) / duration));
      var idx = Math.max(0, Math.min(pts.length - 1, Math.floor(p * pts.length)));
      var pt = pts[idx];
      var next = pts[Math.min(pts.length - 1, idx + 1)] || pt;
      var angle = Math.atan2((next.y - pt.y), Math.max(0.01, next.x - pt.x));
      try {
        drawMatchScene({
          x: pt.x, y: pt.y, angle: angle, pitch: pt.pitch, landed: p >= 1, p: p,
          trail: pts.slice(Math.max(0, idx - 16), idx)
        }, now / 1000);
      } catch (err) { settle(); return; }
      if (p < 1) requestAnimationFrame(frame);
      else setTimeout(settle, 350);
    }
    requestAnimationFrame(frame);
  }

  function showHelp() {
    showModal('<h2>Cómo se juega</h2>' +
      '<ol class="howto" style="text-align:left">' +
      '<li><b>Partido 3D a pantalla completa:</b> al pulsar ¡JUGAR! el partido ocupa toda la pantalla (botón ⛶ para volver a ella si sales).</li>' +
      '<li><b>Técnica real por fases:</b> 1) carrera de frente tocando con ritmo; 2) pasos cruzados alternando lados de la pantalla, cuerpo de lado y jabalina atrás; 3) bloqueo tocando en la ventana verde; 4) altura según el viento arrastrando en la escena; 5) suelta deslizando hacia arriba.</li>' +
      '<li><b>Viento y altura:</b> con viento en contra busca más altura (unos 43°) con la punta bien puesta y el viento te la sube; plano o con la punta caída, te hunde. Con viento a favor rinde la trayectoria baja (unos 34°). Tras cada tiro, tu entrenador te dice qué fase salió bien y cuánto sumó o restó el viento.</li>' +
      '<li><b>Cartas por estadio:</b> como las arenas de Clash Royale, cada carta se desbloquea en un estadio y los sobres solo dan cartas de tu estadio o anteriores. La barrita de cada carta enseña las copias que te faltan para mejorarla.</li>' +
      '<li><b>Equipo:</b> una carta por parte (punta, asta, encordado, cola, botas, guante y zapatillas). Las botas bloquean al final de la carrera; las zapatillas mandan en la aproximación. Las copias repetidas suben el nivel hasta 10 o se venden por fragmentos para fabricar la carta que te falta.</li>' +
      '<li><b>Partido:</b> gana el mejor de 3 tiros. La marca roja del campo es la que tienes que batir y la verde, tu mejor tiro. Al acabar verás el resultado con la tabla de tiros y tus recompensas: desde ahí puedes <b>jugar otra partida</b>, ver la repetición o <b>volver a Inicio</b>. Abandonar solo sirve para salir a mitad de partido. Modos Diana, Viento extremo y Final a un tiro pagan más; cada día hay reto diario, misiones, sobre gratis y premio por racha de entrada.</li>' +
      '<li><b>Sobres y logros:</b> todo se gana jugando, sin dinero real. La piedad garantiza épica tras 18 sobres sin ella, y los logros de Perfil pagan monedas una vez.</li>' +
      '<li><b>Conjuntos y evento:</b> 112 cartas en 6 conjuntos; equipar 2+ piezas del mismo da sinergia (hasta +10 %). Completa conjuntos en el álbum o gana 3 partidos del evento semanal para conseguir las Leyendas Doradas, que no salen en sobres.</li>' +
      '<li><b>Estadios y pase:</b> hay 7 estadios que se desbloquean por liga o récord, cada uno con su viento y premio. El pase de temporada cambia cada mes: 30 niveles por jugar, premium solo con monedas del juego.</li>' +
      '</ol>' +
      '<button class="btn btn-big" type="button" id="help-ok">¡Entendido!</button>');
    $('help-ok').addEventListener('click', closeModal);
  }

  /* ---------- Navegación e inicio ---------- */
  function showView(view) {
    ['home', 'cards', 'packs', 'pass', 'league', 'profile'].forEach(function (v) {
      $('view-' + v).classList.toggle('hidden', v !== view);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.nav-btn'), function (btn) {
      btn.classList.toggle('active', btn.dataset.view === view);
    });
    try { localStorage.setItem('javelinforge_nav_v2', view); } catch (e) { /* ok */ }
    window.scrollTo({ top: 0 });
  }
  Array.prototype.forEach.call(document.querySelectorAll('.nav-btn'), function (btn) {
    btn.addEventListener('click', function () { sfx.click(); showView(btn.dataset.view); renderAll(); });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-goto]'), function (btn) {
    btn.addEventListener('click', function () { showView(btn.dataset.goto); renderAll(); });
  });
  $('play-btn').addEventListener('click', function () { dailyMode = false; eventMode = false; startMatch(); });
  $('event-btn').addEventListener('click', function () {
    dailyMode = false; eventMode = true; startMatch(null, true);
  });
  /* Filtros de la colección */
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
  throwBtn.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  throwBtn.addEventListener('pointerdown', function (e) {
    try { throwBtn.setPointerCapture(e.pointerId); } catch (err) { /* ok */ }
    pressDown(e);
  });
  throwBtn.addEventListener('pointerup', pressUp);
  function pressCancel() {
    if (!match || match.finished || match.animating) return;
    /* Cancelación del toque (llamada, gesto del sistema, dedo que sale):
       la carrera sigue con su reloj, al apuntar se conserva el ángulo y
       en la suelta el botón queda vivo. Nunca se pierde el turno. */
    match.drag = null; match.swipe = null;
    if (match.phase === 'power' || match.phase === 'angle' || match.phase === 'stability') {
      $('throw-btn').disabled = false;
      startNeedle();
    }
  }
  throwBtn.addEventListener('pointercancel', pressCancel);
  throwBtn.addEventListener('pointermove', pressMove);
  /* La escena 3D también es superficie de gesto: tocar para correr,
     arrastrar para apuntar y deslizar para soltar. */
  var matchCanvas = $('match-canvas');
  matchCanvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  matchCanvas.addEventListener('pointerdown', function (e) {
    try { matchCanvas.setPointerCapture(e.pointerId); } catch (err) { /* ok */ }
    pressDown(e);
  });
  matchCanvas.addEventListener('pointermove', pressMove);
  matchCanvas.addEventListener('pointerup', pressUp);
  matchCanvas.addEventListener('pointercancel', pressCancel);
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
    if (e.code === 'Space' && !e.repeat) { e.preventDefault(); pressDown(e); }
    if (match && match.flow === 'playing' && match.phase === 'power' && match.tech &&
        match.tech.stage === 'cruce' && (e.code === 'ArrowLeft' || e.code === 'ArrowRight') && !e.repeat) {
      e.preventDefault(); pressDown(e);
    }
    if (match && match.flow === 'playing' && match.phase === 'angle' && e.code.indexOf('Arrow') === 0) {
      e.preventDefault();
      if (e.code === 'ArrowUp') match.angle = Math.min(52, match.angle + 1);
      if (e.code === 'ArrowDown') match.angle = Math.max(20, match.angle - 1);
      if (e.code === 'ArrowLeft') match.aimOffset = Math.max(-12, match.aimOffset - 1);
      if (e.code === 'ArrowRight') match.aimOffset = Math.min(12, match.aimOffset + 1);
      $('meter-value').textContent = Math.round(match.angle) + '°';
      drawMatchScene(null, performance.now() / 1000);
    }
  });
  document.addEventListener('keyup', function (e) {
    if ($('match').classList.contains('hidden')) return;
    if (e.code === 'Space') { e.preventDefault(); pressUp(e); }
  });
  $('sound-btn').addEventListener('click', function () {
    state.sound = !state.sound; save(); renderWallet();
    if (state.sound) sfx.click();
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
  $('free-pack-btn').addEventListener('click', function () {
    if (state.lastPackDay === JF.dayKey()) return;
    state.lastPackDay = JF.dayKey();
    revealPack(JF.PACKS[0]);
    renderHome();
  });

  /* Copia de seguridad */
  $('export-btn').addEventListener('click', function () {
    var blob = new Blob([JF.exportBackup(state)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'javelin-forge-copia.json';
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    toast('Copia exportada');
  });
  $('import-file').addEventListener('change', function (e) {
    var file = e.target.files[0];
    if (!file) return;
    file.text().then(function (text) {
      var res = JF.importBackup(text);
      if (!res.ok) { toast(res.error); return; }
      showModal('<h2>Importar copia</h2><p>Esto sustituye tu progreso actual por el de la copia. ¿Seguro?</p>' +
        '<div class="btn-row" style="justify-content:center">' +
        '<button class="btn" type="button" id="import-yes">Sí, importar</button>' +
        '<button class="btn btn-ghost" type="button" id="modal-close">Cancelar</button></div>');
      $('modal-close').addEventListener('click', closeModal);
      $('import-yes').addEventListener('click', function () {
        state = res.state; save();
        rival = JF.makeRival(state.division);
        closeModal(); renderAll(); toast('Copia importada ✔');
      });
    });
    e.target.value = '';
  });
  $('reset-btn').addEventListener('click', function () {
    showModal('<h2>Reiniciar progreso</h2><p>Perderás cartas, monedas, trofeos y récord. ¿Seguro?</p>' +
      '<div class="btn-row" style="justify-content:center">' +
      '<button class="btn btn-danger" type="button" id="reset-yes">Sí, reiniciar</button>' +
      '<button class="btn btn-ghost" type="button" id="modal-close">Cancelar</button></div>');
    $('modal-close').addEventListener('click', closeModal);
    $('reset-yes').addEventListener('click', function () {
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
      if (hadController && !reloaded) { reloaded = true; location.reload(); }
    });
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) save(); });
  window.addEventListener('pagehide', save);

  /* Arranque */
  var savedView = 'home';
  try { savedView = localStorage.getItem('javelinforge_nav_v2') || 'home'; } catch (e) { /* ok */ }
  if (['home', 'cards', 'packs', 'pass', 'league', 'profile'].indexOf(savedView) < 0) savedView = 'home';
  hydrateIcons(document);
  var passRoll = JF.ensurePass(state);
  var streakClaim = JF.claimDailyStreak(state, JF.dayKey());
  if (streakClaim.claimed) JF.recordPassActivity(state, 'daily', 1);
  var startupAch = JF.checkAchievements(state);
  if (streakClaim.claimed || startupAch.length || passRoll.rolled) save();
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
      '<p>Equipa <b>cartas</b> en las 7 partes de tu equipo (punta, asta, encordado, cola, botas, guante y zapatillas), ' +
      'gana partidos contra rivales de tu liga y sube hasta la <b>Liga del Olimpo</b>.</p>' +
      '<p class="muted">Lanzar es técnica real: carrera de frente, pasos cruzados, bloqueo, altura según el viento y suelta. Las cartas hacen el resto.</p>' +
      '<button class="btn btn-big" type="button" id="tutorial-ok">¡A lanzar!</button>');
    $('tutorial-ok').addEventListener('click', function () {
      state.tutorialDone = true; save(); closeModal(); sfx.win();
    });
  }
})();
