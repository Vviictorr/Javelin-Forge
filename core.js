/* Javelin Forge v2.8 · lógica pura del juego (sin DOM).
   Se carga como script clásico en el navegador (window.JF) y en Node para
   las pruebas (module.exports). Sin dependencias: funciona en GitHub Pages,
   en el ZIP file:// y sin conexión. */
(function (global) {
  'use strict';

  /* ---------------- Rarezas y partes ---------------- */
  var RARITIES = [
    { id: 'comun',      name: 'Común',      mult: 1.0, color: '#9fb3c8', glow: 'rgba(159,179,200,.45)' },
    { id: 'rara',       name: 'Rara',       mult: 1.6, color: '#4aa8ff', glow: 'rgba(74,168,255,.55)' },
    { id: 'epica',      name: 'Épica',      mult: 2.4, color: '#b06bff', glow: 'rgba(176,107,255,.6)' },
    { id: 'legendaria', name: 'Legendaria', mult: 3.6, color: '#ffb02e', glow: 'rgba(255,176,46,.65)' },
    { id: 'mitica',     name: 'Mítica',     mult: 5.2, color: '#ff4d6d', glow: 'rgba(255,77,109,.7)' }
  ];
  var SLOTS = [
    { id: 'punta',      name: 'Punta',      icon: 'punta', desc: 'Penetra el aire y clava el aterrizaje.' },
    { id: 'asta',       name: 'Asta',       icon: 'asta', desc: 'El fuste: rigidez y aerodinámica.' },
    { id: 'encordado',  name: 'Encordado',  icon: 'encordado', desc: 'La empuñadura: agarre y control.' },
    { id: 'cola',       name: 'Cola',       icon: 'cola', desc: 'Estabiliza el vuelo y domina el viento.' },
    { id: 'botas',      name: 'Botas',      icon: 'botas', desc: 'Bota de lanzamiento: apoyo y bloqueo final sin pisar la línea.' },
    { id: 'guante',     name: 'Guante',     icon: 'guante', desc: 'Suelta limpia en el momento exacto.' },
    { id: 'zapatillas', name: 'Zapatillas', icon: 'zapatillas', desc: 'Carrera de aproximación: velocidad y ritmo antes del bloqueo.' }
  ];
  var STATS = ['potencia', 'precision', 'aero', 'viento', 'control'];
  var STAT_NAMES = { potencia: 'Potencia', precision: 'Precisión', aero: 'Aerodinámica', viento: 'Viento', control: 'Control' };

  /* Conjuntos (v2.3): cada carta pertenece a uno. Equipar 2+ piezas del
     mismo conjunto da sinergia real en teamStats; completar el álbum de un
     conjunto paga monedas y una Leyenda Dorada. */
  var SETS = [
    { id: 'origen',    name: 'Origen',           icon: 'origen', color: '#3ddc97', reward: 700,
      desc: 'Donde todo empieza: pista, barro y primeras marcas.' },
    { id: 'viento',    name: 'Viento Norte',     icon: 'viento', color: '#4aa8ff', reward: 900,
      desc: 'Cartas que leen el aire y lo ponen de tu parte.' },
    { id: 'forja',     name: 'La Forja',         icon: 'forja', color: '#ff8a3d', reward: 1200,
      desc: 'Metal, carbono y grafeno templados a fuego lento.' },
    { id: 'campeones', name: 'Campeones',        icon: 'trofeo', color: '#b06bff', reward: 1800,
      desc: 'El equipo de los que ya han ganado algo grande.' },
    { id: 'olimpo',    name: 'Olimpo',           icon: 'rayo', color: '#ff4d6d', reward: 3000,
      desc: 'Míticas y casi míticas: el techo del juego.' },
    { id: 'leyendas',  name: 'Leyendas Doradas', icon: 'corona', color: '#ffd24a', reward: 4000,
      desc: 'Edición especial dorada. No sale en sobres: se gana completando conjuntos y en el evento semanal.' }
  ];
  var SET_BY_ID = {};
  SETS.forEach(function (x) { SET_BY_ID[x.id] = x; });
  /* Conjunto según la posición en el catálogo de cada parte (21 por conjunto). */
  var SET_BY_INDEX = ['origen', 'origen', 'viento', 'viento', 'forja', 'forja',
    'campeones', 'campeones', 'olimpo', 'origen', 'viento', 'forja',
    'campeones', 'olimpo', 'olimpo'];

  /* Catálogo: [nombre, rareza(0-4), potencia, precisión, aero, viento, control]
     Cada parte tiene una identidad: la punta manda en aero, el encordado en
     control, las botas en potencia... así equipar importa. */
  var CATALOG_RAW = {
    punta: [
      ['Punta de entrenamiento', 0, 2, 2, 3, 1, 1], ['Punta de acero', 0, 3, 1, 4, 1, 0],
      ['Punta afilada', 1, 4, 3, 6, 2, 1], ['Punta aerodinámica', 1, 3, 4, 8, 3, 1],
      ['Punta de titanio', 2, 6, 5, 10, 4, 2], ['Punta perforante', 2, 8, 4, 11, 3, 2],
      ['Punta del campeón', 3, 10, 8, 15, 6, 4], ['Punta Zelezný', 3, 12, 7, 16, 7, 4],
      ['Punta del Olimpo', 4, 16, 12, 22, 10, 6],
      ['Punta de pedernal', 0, 1, 3, 4, 2, 1], ['Punta cónica', 1, 5, 2, 7, 2, 1],
      ['Punta de fibra', 1, 3, 5, 7, 4, 2], ['Punta láser', 2, 6, 6, 9, 4, 2],
      ['Punta del récord', 3, 11, 9, 15, 6, 4], ['Punta de Hefesto', 4, 15, 13, 21, 11, 6]
    ],
    asta: [
      ['Asta de madera', 0, 3, 1, 2, 1, 2], ['Asta de aluminio', 0, 4, 2, 3, 1, 2],
      ['Asta flexible', 1, 6, 3, 5, 2, 3], ['Asta de carbono', 1, 7, 4, 7, 3, 3],
      ['Asta rígida pro', 2, 10, 5, 9, 4, 4], ['Asta de grafeno', 2, 11, 6, 11, 5, 4],
      ['Asta de la élite', 3, 15, 8, 14, 7, 6], ['Asta Vetter', 3, 16, 9, 15, 8, 6],
      ['Asta de Zeus', 4, 22, 13, 20, 11, 9],
      ['Asta de bambú', 0, 4, 2, 2, 2, 2], ['Asta acanalada', 1, 6, 4, 6, 3, 3],
      ['Asta de titanio', 1, 8, 3, 6, 3, 4], ['Asta de zafiro', 2, 10, 7, 10, 5, 4],
      ['Asta olímpica', 3, 16, 8, 15, 8, 6], ['Asta de Poseidón', 4, 20, 14, 20, 12, 9]
    ],
    encordado: [
      ['Cordaje básico', 0, 1, 3, 0, 1, 4], ['Cordaje de algodón', 0, 2, 3, 0, 1, 5],
      ['Cordaje encerado', 1, 3, 5, 1, 2, 7], ['Cordaje antideslizante', 1, 3, 6, 1, 3, 8],
      ['Cordaje de competición', 2, 5, 8, 2, 4, 11], ['Cordaje de seda', 2, 4, 10, 2, 4, 12],
      ['Cordaje del maestro', 3, 7, 13, 3, 6, 16], ['Cordaje Pitkämäki', 3, 8, 14, 3, 7, 17],
      ['Cordaje de Atenea', 4, 11, 19, 5, 10, 24],
      ['Cordaje trenzado', 0, 2, 4, 0, 1, 4], ['Cordaje de cuero', 1, 4, 5, 1, 2, 7],
      ['Cordaje magnético', 1, 3, 7, 1, 3, 7], ['Cordaje de araña', 2, 5, 9, 2, 5, 11],
      ['Cordaje del campeón', 3, 8, 13, 3, 7, 16], ['Cordaje de las Moiras', 4, 10, 20, 5, 11, 23]
    ],
    cola: [
      ['Cola sencilla', 0, 1, 2, 3, 3, 1], ['Cola equilibrada', 0, 1, 3, 3, 4, 1],
      ['Cola estabilizadora', 1, 2, 4, 5, 6, 2], ['Cola cortavientos', 1, 2, 4, 6, 8, 2],
      ['Cola de precisión', 2, 3, 6, 8, 10, 3], ['Cola planeadora', 2, 4, 5, 11, 11, 3],
      ['Cola del halcón', 3, 5, 9, 14, 15, 5], ['Cola Chopra', 3, 6, 10, 15, 16, 5],
      ['Cola de Hermes', 4, 9, 14, 21, 23, 8],
      ['Cola de plumas', 0, 1, 3, 4, 3, 1], ['Cola en flecha', 1, 3, 4, 6, 6, 2],
      ['Cola giroscópica', 1, 2, 5, 5, 7, 3], ['Cola de carbono', 2, 4, 6, 10, 10, 3],
      ['Cola del águila', 3, 6, 9, 15, 15, 5], ['Cola de Pegaso', 4, 8, 15, 21, 22, 9]
    ],
    botas: [
      ['Botas de pista', 0, 4, 1, 0, 0, 2], ['Botas con clavos', 0, 5, 1, 0, 0, 3],
      ['Botas de impulso', 1, 7, 2, 1, 1, 4], ['Botas ligeras', 1, 8, 3, 1, 1, 4],
      ['Botas de élite', 2, 11, 4, 2, 2, 6], ['Botas cohete', 2, 13, 3, 2, 2, 5],
      ['Botas del velocista', 3, 17, 6, 3, 3, 8], ['Botas Yego', 3, 18, 7, 3, 4, 9],
      ['Botas de Aquiles', 4, 25, 10, 5, 5, 13],
      ['Botas de entrenamiento', 0, 4, 2, 0, 1, 2], ['Botas de tracción', 1, 7, 3, 1, 1, 5],
      ['Botas de salto', 1, 9, 2, 1, 1, 4], ['Botas de grafeno', 2, 11, 4, 2, 3, 5],
      ['Botas del campeón', 3, 18, 6, 3, 4, 8], ['Botas de Hermes', 4, 24, 11, 5, 6, 12]
    ],
    guante: [
      ['Guante básico', 0, 2, 3, 0, 1, 3], ['Guante de cuero', 0, 2, 4, 0, 1, 4],
      ['Guante adherente', 1, 4, 6, 1, 2, 5], ['Guante de talco', 1, 3, 7, 1, 2, 6],
      ['Guante profesional', 2, 6, 9, 2, 3, 8], ['Guante de precisión', 2, 5, 11, 2, 4, 9],
      ['Guante del francotirador', 3, 8, 15, 3, 5, 12], ['Guante Röhler', 3, 9, 16, 3, 6, 13],
      ['Guante de Apolo', 4, 13, 22, 5, 9, 18],
      ['Guante de tela', 0, 2, 4, 0, 2, 3], ['Guante ventilado', 1, 4, 6, 1, 3, 5],
      ['Guante de silicona', 1, 3, 8, 1, 2, 5], ['Guante de competición', 2, 6, 10, 2, 4, 8],
      ['Guante del campeón', 3, 9, 15, 3, 6, 12], ['Guante de Zeus', 4, 12, 23, 5, 9, 18]
    ],
    /* Zapatillas (v2.4): séptima parte. Cada tipo tiene su función: clavos de
       velocidad (potencia), suela de bloqueo (control), placa de carbono
       (potencia y aero), pista mojada (precisión y control con mal tiempo). */
    zapatillas: [
      ['Clavos de iniciación', 0, 4, 2, 0, 0, 2], ['Zapatillas de pista', 0, 4, 1, 0, 1, 3],
      ['Clavos de velocidad', 1, 8, 3, 1, 1, 3], ['Zapatillas mixtas', 1, 7, 4, 1, 1, 5],
      ['Placa de carbono', 2, 12, 4, 2, 2, 6], ['Suela de bloqueo', 2, 8, 5, 1, 2, 10],
      ['Clavos del velocista', 3, 17, 7, 3, 3, 9], ['Zapatilla de final olímpica', 3, 15, 9, 3, 4, 11],
      ['Alas de Hermes', 4, 24, 11, 5, 6, 13],
      ['Zapatillas de lluvia', 0, 3, 3, 0, 1, 4], ['Clavos cortos', 1, 7, 3, 1, 2, 4],
      ['Talón reforzado', 1, 6, 4, 1, 1, 7], ['Zapatillas de pista mojada', 2, 9, 6, 2, 3, 8],
      ['Placa de carbono élite', 3, 17, 8, 3, 4, 10], ['Zapatillas del Olimpo', 4, 23, 12, 5, 6, 13]
    ]
  };
  /* Tipo de zapatilla por posición en el catálogo (identidad y función). */
  var SHOE_TYPES = ['Clavos de velocidad', 'Mixta', 'Clavos de velocidad', 'Mixta',
    'Placa de carbono', 'Suela de bloqueo', 'Clavos de velocidad', 'Mixta',
    'Placa de carbono', 'Pista mojada', 'Clavos de velocidad', 'Talón reforzado',
    'Pista mojada', 'Placa de carbono', 'Suela de bloqueo'];

  /* Cartas limitadas por estadio (v2.6), como las arenas de Clash Royale:
     cada carta se desbloquea en un estadio y los sobres solo dan cartas
     del estadio alcanzado o anteriores. Por posición en el catálogo de
     cada parte: comunes en el barrio, raras en municipal/universitaria,
     épicas en costa/nacional, legendarias en nacional/nocturno/olímpico
     y míticas solo en el olímpico. Al subir de estadio se desbloquean
     cartas nuevas (21/14/14/7/14/14/21 por estadio). */
  var UNLOCK_BY_INDEX = [0, 0, 1, 2, 3, 4, 5, 6, 6, 0, 1, 2, 4, 5, 6];
  var CARDS = [];
  var CARD_BY_ID = {};
  SLOTS.forEach(function (slot) {
    CATALOG_RAW[slot.id].forEach(function (row, i) {
      var card = {
        id: slot.id + '-' + i, slot: slot.id, name: row[0], rarity: row[1],
        set: SET_BY_INDEX[i] || 'origen', edition: null, inPacks: true,
        unlockVenue: UNLOCK_BY_INDEX[i] || 0,
        kind: slot.id === 'zapatillas' ? SHOE_TYPES[i] : null,
        stats: { potencia: row[2], precision: row[3], aero: row[4], viento: row[5], control: row[6] }
      };
      card.power = STATS.reduce(function (s, k) { return s + card.stats[k]; }, 0);
      CARDS.push(card); CARD_BY_ID[card.id] = card;
    });
  });
  /* Edición especial Leyenda Dorada (v2.3): una por parte, rareza mítica con
     estadísticas algo por debajo de la mejor mítica de sobres (no rompe el
     techo). NO sale en sobres: se gana completando conjuntos del álbum o
     ganando 3 partidos del evento semanal. */
  var LEGEND_STATS = {
    punta: [15, 11, 20, 9, 6], asta: [20, 12, 19, 10, 8],
    encordado: [10, 18, 5, 9, 22], cola: [8, 13, 20, 21, 7],
    botas: [23, 9, 5, 5, 12], guante: [12, 21, 5, 8, 17],
    zapatillas: [22, 10, 5, 5, 12]
  };
  SLOTS.forEach(function (slot) {
    var st = LEGEND_STATS[slot.id];
    var card = {
      id: 'leyenda-' + slot.id, slot: slot.id,
      name: slot.name + ' Leyenda Dorada', rarity: 4,
      kind: slot.id === 'zapatillas' ? 'Placa de carbono' : null,
      set: 'leyendas', edition: 'dorada', inPacks: false, unlockVenue: 6,
      stats: { potencia: st[0], precision: st[1], aero: st[2], viento: st[3], control: st[4] }
    };
    card.power = STATS.reduce(function (s, k) { return s + card.stats[k]; }, 0);
    CARDS.push(card); CARD_BY_ID[card.id] = card;
  });

  var MAX_LEVEL = 10;
  /* Copias para subir de nivel (v2.6, estilo Clash Royale): la barrita de
     mejora enseña copias/needed y los niveles altos piden muchas copias,
     así maxear una carta es objetivo de meses, no de una tarde. */
  var COPIES_FOR_LEVEL = [2, 4, 8, 15, 25, 40, 65, 100, 150];
  function copiesForLevel(level) {
    return COPIES_FOR_LEVEL[Math.max(0, Math.min(COPIES_FOR_LEVEL.length - 1, level - 1))];
  }
  function upgradeCost(card, level) {
    return Math.round(60 * RARITIES[card.rarity].mult * Math.pow(level, 1.35));
  }
  function cardStatsAt(card, level) {
    var f = 1 + (level - 1) * 0.18;
    var out = {};
    STATS.forEach(function (k) { out[k] = Math.round(card.stats[k] * f * 10) / 10; });
    return out;
  }
  function cardPowerAt(card, level) {
    var s = cardStatsAt(card, level);
    return Math.round(STATS.reduce(function (a, k) { return a + s[k]; }, 0));
  }

  /* ---------------- Estado del jugador ---------------- */
  var SAVE_KEY = 'javelinforge2';
  function defaultState() {
    var owned = {}, equipped = {};
    SLOTS.forEach(function (slot) {
      var first = CARDS.filter(function (c) { return c.slot === slot.id && c.rarity === 0; })[0];
      owned[first.id] = { level: 1, copies: 0 };
      equipped[slot.id] = first.id;
    });
    return {
      version: 2, coins: 350, trophies: 0, division: 0,
      owned: owned, equipped: equipped,
      record: 0, matches: 0, wins: 0, throws: 0, fouls: 0,
      packsOpened: 0, bestStreak: 0, streak: 0,
      missions: {}, sound: true, tutorialDone: false,
      lastPackDay: '', freePackReady: true,
      /* v2.1 (opcionales, con defecto para guardados anteriores) */
      pityEpic: 0, pityLegendary: 0, pityMythic: 0, modeWins: {}, dailyDoneDay: '',
      /* v2.2 (opcionales, con defecto para guardados v2/v2.1) */
      achievements: {}, history: [], bestThrows: [], modeStats: {},
      dailyStreak: { count: 0, lastDay: '' }, haptics: true,
      /* v2.3 (opcionales, con defecto para guardados anteriores) */
      favorites: {}, newCards: {}, setRewards: {},
      eventState: { week: '', wins: 0, claimed: false }, eventWinsTotal: 0,
      /* v2.4 (opcionales): estadio elegido, fragmentos para fabricar cartas,
         vales de sobre, títulos, cosméticos y pase de temporada mensual */
      venueId: 'barrio', venueWins: {}, fragments: 0, packVouchers: {},
      titles: {}, equippedTitle: '', cosmetics: {},
      pass: null, bestPassLevel: 0, passSummary: null,
      /* v2.7 (opcional): tutorial del gesto 3D a pantalla completa */
      tutorial3dDone: false
    };
  }
  function sanitizeState(raw) {
    var s = defaultState();
    if (!raw || typeof raw !== 'object') return s;
    ['coins', 'trophies', 'division', 'record', 'matches', 'wins', 'throws', 'fouls', 'packsOpened', 'bestStreak', 'streak']
      .forEach(function (k) { if (isFinite(raw[k])) s[k] = Math.max(0, Number(raw[k])); });
    s.division = Math.min(DIVISIONS.length - 1, Math.floor(s.division));
    if (raw.owned && typeof raw.owned === 'object') {
      Object.keys(raw.owned).forEach(function (id) {
        if (!CARD_BY_ID[id]) return;
        var o = raw.owned[id] || {};
        s.owned[id] = {
          level: Math.max(1, Math.min(MAX_LEVEL, Math.floor(o.level) || 1)),
          copies: Math.max(0, Math.floor(o.copies) || 0)
        };
      });
    }
    if (raw.equipped && typeof raw.equipped === 'object') {
      SLOTS.forEach(function (slot) {
        var id = raw.equipped[slot.id];
        if (id && CARD_BY_ID[id] && CARD_BY_ID[id].slot === slot.id && s.owned[id]) s.equipped[slot.id] = id;
      });
    }
    if (raw.missions && typeof raw.missions === 'object') s.missions = raw.missions;
    s.sound = raw.sound !== false;
    s.tutorialDone = !!raw.tutorialDone;
    s.tutorial3dDone = !!raw.tutorial3dDone;
    s.lastPackDay = typeof raw.lastPackDay === 'string' ? raw.lastPackDay : '';
    s.freePackReady = raw.freePackReady !== false;
    if (isFinite(raw.pityEpic)) s.pityEpic = Math.max(0, Math.floor(raw.pityEpic));
    if (isFinite(raw.pityLegendary)) s.pityLegendary = Math.max(0, Math.floor(raw.pityLegendary));
    if (isFinite(raw.pityMythic)) s.pityMythic = Math.max(0, Math.floor(raw.pityMythic));
    if (raw.modeWins && typeof raw.modeWins === 'object') {
      Object.keys(raw.modeWins).forEach(function (k) {
        if (isFinite(raw.modeWins[k])) s.modeWins[k] = Math.max(0, Math.floor(raw.modeWins[k]));
      });
    }
    s.dailyDoneDay = typeof raw.dailyDoneDay === 'string' ? raw.dailyDoneDay : '';
    /* v2.2: logros, historial, estadísticas por modo, racha diaria, háptica */
    if (raw.achievements && typeof raw.achievements === 'object') {
      Object.keys(raw.achievements).forEach(function (id) {
        if (ACHIEVEMENT_BY_ID[id]) s.achievements[id] = String(raw.achievements[id] || '1');
      });
    }
    if (Array.isArray(raw.history)) {
      s.history = raw.history.filter(function (h) { return h && typeof h === 'object'; })
        .slice(0, HISTORY_MAX).map(function (h) {
          return {
            day: typeof h.day === 'string' ? h.day : '',
            modeId: modeById(h.modeId).id,
            rival: typeof h.rival === 'string' ? h.rival.slice(0, 60) : 'Rival',
            you: isFinite(h.you) ? Math.max(0, Number(h.you)) : 0,
            them: isFinite(h.them) ? Math.max(0, Number(h.them)) : 0,
            venueId: venueById(h.venueId) ? h.venueId : 'barrio',
            result: h.result === 'win' || h.result === 'draw' ? h.result : 'loss',
            throws: Array.isArray(h.throws) ? h.throws.slice(0, 3).map(function (t) {
              return isFinite(t) ? Math.max(0, Number(t)) : 0;
            }) : []
          };
        });
    }
    if (Array.isArray(raw.bestThrows)) {
      s.bestThrows = raw.bestThrows.filter(function (t) { return isFinite(t) && t > 0; })
        .map(Number).sort(function (a, b) { return b - a; }).slice(0, 10);
    }
    if (raw.modeStats && typeof raw.modeStats === 'object') {
      MODES.forEach(function (m) {
        var ms = raw.modeStats[m.id];
        if (!ms || typeof ms !== 'object') return;
        s.modeStats[m.id] = {
          matches: Math.max(0, Math.floor(ms.matches) || 0),
          wins: Math.max(0, Math.floor(ms.wins) || 0),
          best: isFinite(ms.best) ? Math.max(0, Number(ms.best)) : 0,
          sumBest: isFinite(ms.sumBest) ? Math.max(0, Number(ms.sumBest)) : 0
        };
      });
    }
    if (raw.dailyStreak && typeof raw.dailyStreak === 'object') {
      s.dailyStreak = {
        count: Math.max(0, Math.floor(raw.dailyStreak.count) || 0),
        lastDay: typeof raw.dailyStreak.lastDay === 'string' ? raw.dailyStreak.lastDay : ''
      };
    }
    s.haptics = raw.haptics !== false;
    /* v2.3: favoritas, nuevas, premios de conjunto y evento semanal */
    ['favorites', 'newCards'].forEach(function (k) {
      if (raw[k] && typeof raw[k] === 'object') {
        Object.keys(raw[k]).forEach(function (id) {
          if (CARD_BY_ID[id] && raw[k][id]) s[k][id] = true;
        });
      }
    });
    if (raw.setRewards && typeof raw.setRewards === 'object') {
      Object.keys(raw.setRewards).forEach(function (id) {
        if (SET_BY_ID[id] && raw.setRewards[id]) s.setRewards[id] = String(raw.setRewards[id]);
      });
    }
    if (raw.eventState && typeof raw.eventState === 'object') {
      s.eventState = {
        week: typeof raw.eventState.week === 'string' ? raw.eventState.week.slice(0, 12) : '',
        wins: Math.max(0, Math.floor(raw.eventState.wins) || 0),
        claimed: !!raw.eventState.claimed
      };
    }
    if (isFinite(raw.eventWinsTotal)) s.eventWinsTotal = Math.max(0, Math.floor(raw.eventWinsTotal));
    /* v2.4: la curva de trofeos se alargó; nadie baja de liga por el cambio:
       se respeta la división guardada y se suben los trofeos a su suelo. */
    if (isFinite(raw.division)) {
      var savedDiv = Math.max(0, Math.min(DIVISIONS.length - 1, Math.floor(raw.division)));
      if (savedDiv > s.division) s.division = savedDiv;
      s.trophies = Math.max(s.trophies, trophiesForDivision(s.division));
      s.division = Math.max(s.division, divisionForTrophies(s.trophies));
    }
    if (typeof raw.venueId === 'string' && venueById(raw.venueId) &&
        venueUnlocked(s, venueById(raw.venueId))) s.venueId = raw.venueId;
    if (raw.venueWins && typeof raw.venueWins === 'object') {
      Object.keys(raw.venueWins).forEach(function (id) {
        if (venueById(id) && isFinite(raw.venueWins[id])) {
          s.venueWins[id] = Math.max(0, Math.floor(raw.venueWins[id]));
        }
      });
    }
    if (isFinite(raw.fragments)) s.fragments = Math.max(0, Math.floor(raw.fragments));
    if (raw.packVouchers && typeof raw.packVouchers === 'object') {
      PACKS.forEach(function (pk) {
        var n = raw.packVouchers[pk.id];
        if (isFinite(n) && n > 0) s.packVouchers[pk.id] = Math.floor(n);
      });
    }
    if (raw.titles && typeof raw.titles === 'object') {
      Object.keys(raw.titles).forEach(function (id) {
        if (TITLE_BY_ID[id] && raw.titles[id]) s.titles[id] = true;
      });
    }
    if (typeof raw.equippedTitle === 'string' && s.titles[raw.equippedTitle]) {
      s.equippedTitle = raw.equippedTitle;
    }
    if (raw.cosmetics && typeof raw.cosmetics === 'object') {
      ['goldBanner'].forEach(function (k) { if (raw.cosmetics[k]) s.cosmetics[k] = true; });
    }
    if (isFinite(raw.bestPassLevel)) {
      s.bestPassLevel = Math.max(0, Math.min(PASS_LEVELS, Math.floor(raw.bestPassLevel)));
    }
    s.pass = sanitizePass(raw.pass);
    if (raw.passSummary && typeof raw.passSummary === 'object' &&
        typeof raw.passSummary.season === 'string') {
      s.passSummary = raw.passSummary;
    }
    return s;
  }
  /* Sinergia de conjunto: piezas equipadas del conjunto más repetido.
     2 piezas +2 %, 3 +3 %, 4 +5 %, 5 +6 %, 6 +8 %, 7 +10 % a todo. */
  var SYNERGY_PCT = [0, 0, 2, 3, 5, 6, 8, 10];
  function synergyFor(state) {
    var counts = {};
    SLOTS.forEach(function (slot) {
      var card = CARD_BY_ID[state.equipped[slot.id]];
      if (card) counts[card.set] = (counts[card.set] || 0) + 1;
    });
    var best = { setId: null, count: 0, pct: 0 };
    Object.keys(counts).forEach(function (setId) {
      if (counts[setId] > best.count) {
        best = { setId: setId, count: counts[setId],
                 pct: SYNERGY_PCT[Math.min(SYNERGY_PCT.length - 1, counts[setId])] };
      }
    });
    return best;
  }
  function teamStats(state) {
    var total = { potencia: 0, precision: 0, aero: 0, viento: 0, control: 0 };
    SLOTS.forEach(function (slot) {
      var id = state.equipped[slot.id];
      var card = CARD_BY_ID[id];
      if (!card) return;
      var lvl = (state.owned[id] || {}).level || 1;
      var cs = cardStatsAt(card, lvl);
      STATS.forEach(function (k) { total[k] += cs[k]; });
    });
    var syn = synergyFor(state);
    var f = 1 + syn.pct / 100;
    STATS.forEach(function (k) { total[k] = Math.round(total[k] * f); });
    total.total = STATS.reduce(function (a, k) { return a + total[k]; }, 0);
    total.synergy = syn;
    return total;
  }
  /* Media ponderada de rareza equipada: para el aspecto de la jabalina. */
  function equippedRarity(state) {
    var sum = 0;
    SLOTS.forEach(function (slot) {
      var c = CARD_BY_ID[state.equipped[slot.id]];
      if (c) sum += c.rarity;
    });
    return sum / SLOTS.length;
  }

  /* ---------------- Física del lanzamiento ---------------- */
  /* Simulación paso a paso con arrastre aerodinámico y viento.
     Entrada: potencia 0..1 (habilidad), ángulo en grados, estabilidad 0..1
     (1 = suelta perfecta), viento en m/s (+ a favor), estadísticas del equipo.
     Salida: distancia, falta y motivo, trayectoria para animar. */
  function simulateThrow(input) {
    var rawStats = input.stats || {};
    var stats = {};
    STATS.forEach(function (k) {
      stats[k] = isFinite(rawStats[k]) ? Math.max(0, rawStats[k]) : 20;
    });
    var power = clamp01(input.power);
    var angleDeg = isFinite(input.angle) ? Math.max(5, Math.min(60, input.angle)) : 36;
    var stability = clamp01(input.stability == null ? 1 : input.stability);
    var wind = isFinite(input.wind) ? Math.max(-6, Math.min(6, input.wind)) : 0;
    var rng = input.rng || Math.random;

    /* Velocidad de salida: base de atleta + potencia de cartas + habilidad. */
    /* Coeficiente afinado en v2.4 (7 partes y sinergia de 7) para que el techo
       con equipo mítico nivel 10 y tiro perfecto ronde el récord mundial real
       (98,48 m) solo con viento a favor, sin pasarlo de largo en calma. */
    var v0 = (10.5 + power * 9 + 3.9 * Math.log(1 + stats.potencia / 10)) * 0.985;
    /* La inestabilidad desvía el ángulo y roba velocidad. */
    var wobble = (1 - stability) * (1 - Math.min(0.8, stats.precision / 190));
    var effAngle = angleDeg + (rng() - 0.5) * 14 * wobble;
    v0 *= 1 - wobble * 0.16;

    var rad = effAngle * Math.PI / 180;
    var x = 0, y = 1.9, vx = v0 * Math.cos(rad), vy = v0 * Math.sin(rad);
    var g = 9.81;
    var dragK = 0.0042 * (1 - Math.min(0.5, stats.aero / 400));
    var windFactor = 1 - Math.min(0.85, stats.viento / 170);
    /* Aerodinámica realista (v2.9): la jabalina no es una piedra. Su
       orientación (pitch) sigue a la trayectoria con retraso, así que
       nace un ángulo de ataque; con la punta bien puesta ese ataque
       genera sustentación perpendicular al viento relativo. Con viento
       en contra el aire relativo es mayor: si lanzas alto y con la
       punta orientada, el viento la sube y la sostiene (gana metros);
       si lanzas plano o con la punta caída, el mismo viento frena y
       hunde. Con viento a favor el aire relativo baja, hay menos
       sustentación y rinde la trayectoria más baja y rápida. El
       coeficiente está compensado para que en calma las marcas sean
       las de la v2.8 (equilibrio y curva larga intactos). */
    var attackDeg = isFinite(input.attack) ? Math.max(-8, Math.min(14, input.attack))
      : -2 + stability * 7; /* suelta limpia = punta bien orientada */
    var pitch = rad + attackDeg * Math.PI / 180;
    var liftK = 0.00155 * (0.8 + Math.min(0.35, stats.aero / 700)) *
      (1 + Math.max(0, -wind) * 0.18 - Math.max(0, wind) * 0.06);
    var dt = 1 / 240, t = 0, points = [{ x: x, y: y, t: 0, pitch: pitch }];
    var apex = y, liftTime = 0;
    while (y > 0 && t < 8) {
      var rvx = vx - wind * windFactor, rvy = vy;
      var speed = Math.sqrt(rvx * rvx + rvy * rvy) || 0.001;
      var path = Math.atan2(rvy, rvx);
      pitch += (path - pitch) * Math.min(1, dt * (0.85 + Math.min(0.7, stats.aero / 320)));
      var alpha = pitch - path;
      var lift = liftK * speed * speed * Math.sin(2 * alpha);
      if (lift > 0.35) liftTime += dt;
      vx += (-dragK * speed * rvx - lift * rvy / speed) * dt;
      vy += (-g - dragK * speed * rvy + lift * rvx / speed) * dt;
      x += vx * dt; y += vy * dt; t += dt;
      if (y > apex) apex = y;
      if (points.length < 400 && (points.length === 0 || t - points[points.length - 1].t >= 1 / 60)) {
        points.push({ x: x, y: Math.max(0, y), t: t, pitch: pitch });
      }
    }
    var distance = Math.max(0, x);
    /* Ángulo de caída: si la jabalina llega demasiado plana o de cola, falta.
       La punta pesada (aero/control) ayuda a que clave de punta. */
    var landAngle = Math.atan2(-vy, Math.max(1, vx)) * 180 / Math.PI;
    var tailRisk = landAngle < 12 + wobble * 22 - Math.min(6, stats.control / 30);
    var foul = null;
    if (input.foulLine) foul = 'linea';
    else if (tailRisk && distance > 8) foul = 'cola';
    var out = {
      distance: foul ? 0 : Math.round(distance * 100) / 100,
      rawDistance: Math.round(distance * 100) / 100,
      foul: foul, v0: Math.round(v0 * 10) / 10,
      angle: Math.round(effAngle * 10) / 10, apex: Math.round(apex * 10) / 10,
      attack: Math.round(attackDeg * 10) / 10,
      liftTime: Math.round(liftTime * 100) / 100,
      flightTime: Math.round(t * 100) / 100, points: points, landAngle: Math.round(landAngle)
    };
    /* Cuánto sumó o restó el viento frente al mismo tiro en calma:
       se simula el gemelo sin viento para poder contarlo tras el tiro. */
    if (!input._calmTwin && wind !== 0) {
      var twin = simulateThrow({ power: power, angle: effAngle, stability: 1,
        wind: 0, stats: stats, attack: attackDeg, rng: function () { return 0.5; },
        _calmTwin: true });
      out.windDelta = Math.round((out.rawDistance - twin.rawDistance) * 100) / 100;
    } else out.windDelta = 0;
    return out;
  }
  function clamp01(v) { v = Number(v); if (!isFinite(v)) return 0; return Math.max(0, Math.min(1, v)); }

  /* Nota de calidad del tiro para la interfaz. */
  function throwGrade(distance, foul) {
    if (foul) return '¡Falta!';
    if (distance >= 85) return '¡LEGENDARIO!';
    if (distance >= 75) return '¡Espectacular!';
    if (distance >= 65) return '¡Gran lanzamiento!';
    if (distance >= 55) return 'Muy bien';
    if (distance >= 45) return 'Bien';
    if (distance >= 35) return 'Correcto';
    return 'A seguir entrenando';
  }
  function fmtDist(n) {
    return (Math.round((Number(n) || 0) * 100) / 100).toFixed(2).replace('.', ',') + ' m';
  }

  /* ---------------- Fin de partido y salida (v2.8) ----------------
     El resultado vive DENTRO de la pantalla del partido (que es el
     elemento a pantalla completa): un modal fuera quedaba tapado por el
     partido (z-index) y ni se renderizaba en pantalla completa real, así
     que la única salida visible era «Abandonar». Este flujo puro decide
     qué se puede hacer en cada momento y la interfaz lo obedece:
     - jugando: se puede abandonar (con confirmación);
     - resultado: Jugar otra partida / Volver a Inicio / Repetición,
       nunca Abandonar, y ni Escape ni tocar fuera lo cierran;
     - repetición: al acabar se vuelve al resultado, no a Inicio. */
  function matchFlowNext(flow, event) {
    var f = flow || 'playing';
    if (f === 'playing') {
      if (event === 'finish') return 'result';
      if (event === 'quit' || event === 'escape') return 'confirm-quit';
      return 'playing';
    }
    if (f === 'confirm-quit') {
      if (event === 'confirm-quit') return 'home';
      if (event === 'finish') return 'result'; /* acabó mientras dudabas */
      return 'playing'; /* cancelar, escape o cualquier otra cosa: a jugar */
    }
    if (f === 'result') {
      if (event === 'again') return 'playing';
      if (event === 'home') return 'home';
      if (event === 'replay') return 'replay';
      return 'result'; /* quit/escape/close no atrapan ni cierran nada */
    }
    if (f === 'replay') {
      if (event === 'replay-done' || event === 'escape' || event === 'close') return 'result';
      if (event === 'again') return 'playing';
      if (event === 'home') return 'home';
      return 'replay';
    }
    return f; /* 'home' es terminal hasta el siguiente partido */
  }
  function canQuitMatch(flow) { return flow === 'playing'; }
  function matchResultActions(hasBestThrow) {
    var actions = ['again', 'home'];
    if (hasBestThrow) actions.push('replay');
    return actions;
  }
  /* Resumen del partido para la pantalla de resultado: mejor tiro de cada
     uno, ganador (en diana manda la cercanía al objetivo) y la tabla de
     tiros por ronda. Acepta objetos {distance, foul} o números. */
  function matchSummary(youThrows, rivalThrows, modeId, target) {
    function norm(list) {
      return (Array.isArray(list) ? list : []).map(function (t) {
        if (typeof t === 'number') return { distance: Math.max(0, t), foul: t > 0 ? null : 'linea' };
        return { distance: t && !t.foul && isFinite(t.distance) ? Math.max(0, t.distance) : 0,
                 foul: t ? (t.foul || null) : 'linea' };
      });
    }
    var you = norm(youThrows), them = norm(rivalThrows);
    function side(list) {
      var best = 0, bestIndex = -1, score = null;
      list.forEach(function (t, i) {
        if (!t.foul && t.distance > best) { best = t.distance; bestIndex = i; }
        if (modeId === 'diana') {
          var s = dianaScore(t.foul ? 0 : t.distance, target);
          if (score === null || s > score) score = s;
        }
      });
      if (modeId !== 'diana') score = best;
      if (score === null) score = modeId === 'diana' ? -999 : 0;
      return { throws: list, best: best, bestIndex: bestIndex, score: score };
    }
    var y = side(you), r = side(them);
    var outcome = y.score > r.score ? 'win' : y.score === r.score ? 'draw' : 'loss';
    var rounds = [];
    for (var i = 0; i < Math.max(you.length, them.length); i++) {
      rounds.push({ round: i + 1, you: you[i] || null, rival: them[i] || null,
        youBest: i === y.bestIndex, rivalBest: i === r.bestIndex });
    }
    return { you: y, rival: r, outcome: outcome,
      margin: Math.round(Math.abs(y.score - r.score) * 100) / 100, rounds: rounds };
  }
  /* Comentario en vivo de un tiro tuyo, en español natural: qué ha pasado
     y cómo queda el partido. La interfaz solo lo pinta. */
  function throwCommentary(input) {
    var o = input || {};
    if (o.foul === 'linea') return { tone: 'foul', headline: '¡Falta de línea!',
      detail: 'Has pisado el arco. Ese tiro no cuenta.' };
    if (o.foul) return { tone: 'foul', headline: '¡Falta!',
      detail: 'La jabalina ha caído de cola. Ese tiro no cuenta.' };
    var d = Number(o.distance) || 0;
    var headline = throwGrade(d) + ' ' + fmtDist(d);
    var detail = '';
    if (o.isRecord) detail = '¡Nuevo récord personal!';
    else if (o.modeId === 'diana' && isFinite(o.target)) {
      var diff = d - o.target;
      detail = Math.abs(diff) < 0.05 ? '¡Clavado en el objetivo!'
        : diff > 0 ? 'Te has pasado del objetivo por ' + fmtDist(diff) + ' (penaliza doble).'
        : 'A ' + fmtDist(-diff) + ' del objetivo.';
    } else if (isFinite(o.rivalBest) && o.rivalBest > 0) {
      if (d > o.rivalBest) detail = 'Te pones por delante por ' + fmtDist(d - o.rivalBest) + '.';
      else if (d === o.rivalBest) detail = 'Empatado con tu rival a ' + fmtDist(d) + '.';
      else detail = 'A ' + fmtDist(o.rivalBest - d) + ' de la marca de tu rival.';
    } else if (isFinite(o.bestBefore) && o.bestBefore > 0 && d <= o.bestBefore) {
      detail = 'Tu mejor tiro sigue siendo ' + fmtDist(o.bestBefore) + '.';
    }
    return { tone: d >= 65 ? 'big' : 'ok', headline: headline, detail: detail };
  }
  /* Progreso dentro de la liga actual (o hacia el siguiente prestigio en
     el Olimpo) para barras de Inicio y del resultado. */
  function leagueProgress(trophies) {
    var t = Math.max(0, Number(trophies) || 0);
    var div = divisionForTrophies(t);
    if (div < DIVISIONS.length - 1) {
      var base = trophiesForDivision(div), next = trophiesForDivision(div + 1);
      return { division: div, divisionName: DIVISIONS[div].name,
        nextName: DIVISIONS[div + 1].name, into: t - base, need: next - base,
        remaining: Math.max(0, next - t),
        pct: Math.max(0, Math.min(100, Math.round((t - base) / (next - base) * 100))),
        prestige: 0 };
    }
    var prestige = prestigeForTrophies(t);
    var pBase = nextPrestigeAt(t) - PRESTIGE_STEP;
    return { division: div, divisionName: DIVISIONS[div].name,
      nextName: 'Prestigio ' + (prestige + 1), into: t - pBase, need: PRESTIGE_STEP,
      remaining: Math.max(0, nextPrestigeAt(t) - t),
      pct: Math.max(0, Math.min(100, Math.round((t - pBase) / PRESTIGE_STEP * 100))),
      prestige: prestige };
  }
  /* Piedad de los sobres a la vista: cuánto falta para la épica, la
     legendaria y la mítica garantizadas, y si tu estadio ya las desbloquea
     (si no, la garantía espera y no se regalan cartas futuras). */
  function pityProgress(state) {
    var arena = currentArena(state);
    function firstVenue(rarity) {
      var venues = CARDS.filter(function (c) {
        return c.rarity === rarity && c.inPacks !== false;
      }).map(function (c) { return c.unlockVenue || 0; });
      return venues.length ? Math.min.apply(null, venues) : 0;
    }
    return [
      { rarity: 2, name: 'Épica', count: (state && state.pityEpic) || 0, goal: PITY_EPIC },
      { rarity: 3, name: 'Legendaria', count: (state && state.pityLegendary) || 0, goal: PITY_LEGENDARY },
      { rarity: 4, name: 'Mítica', count: (state && state.pityMythic) || 0, goal: PITY_MYTHIC }
    ].map(function (p) {
      var unlockVenue = firstVenue(p.rarity);
      return { rarity: p.rarity, name: p.name, count: Math.min(p.count, p.goal),
        goal: p.goal, remaining: Math.max(0, p.goal - p.count),
        pct: Math.max(0, Math.min(100, Math.round(p.count / p.goal * 100))),
        unlocked: arena >= unlockVenue, unlockVenue: unlockVenue,
        guaranteedNext: p.count >= p.goal - 1 && arena >= unlockVenue };
    });
  }

  /* ---------------- Sobres ---------------- */
  var PACKS = [
    { id: 'bronce', name: 'Sobre Bronce', cost: 150, cards: 3, odds: [0.80, 0.185, 0.014, 0.001, 0], color: '#c98a4b' },
    { id: 'plata',  name: 'Sobre Plata',  cost: 450, cards: 3, odds: [0.55, 0.36, 0.082, 0.007, 0.001], color: '#cfd8e3' },
    { id: 'oro',    name: 'Sobre Oro',    cost: 1200, cards: 4, odds: [0.30, 0.44, 0.215, 0.04, 0.005], color: '#ffd24a' },
    { id: 'olimpico', name: 'Sobre Olímpico', cost: 3000, cards: 5, odds: [0.08, 0.38, 0.39, 0.13, 0.02], color: '#ff4d6d' }
  ];
  function rollRarity(odds, rng) {
    var r = (rng || Math.random)(), acc = 0;
    for (var i = 0; i < odds.length; i++) { acc += odds[i]; if (r < acc) return i; }
    return 0;
  }
  /* Estadio alcanzado (índice 0..6): el mejor estadio desbloqueado por
     liga o récord. Las cartas de estadios futuros no salen en sobres. */
  function currentArena(state) {
    if (!state) return VENUES.length - 1;
    var arena = 0;
    VENUES.forEach(function (v, i) { if (venueUnlocked(state, v)) arena = i; });
    return arena;
  }
  function cardUnlocked(state, card) {
    if (!card) return false;
    if (state && state.owned && state.owned[card.id]) return true; /* ya la tienes: se conserva */
    return (card.unlockVenue || 0) <= currentArena(state);
  }
  function cardsUnlockedAt(venueIndex) {
    return CARDS.filter(function (c) { return c.inPacks !== false && c.unlockVenue === venueIndex; });
  }
  function packPool(rarity, arena) {
    var r = rarity;
    while (r > 0) {
      var pool = CARDS.filter(function (c) {
        return c.rarity === r && c.inPacks !== false && (c.unlockVenue || 0) <= arena;
      });
      if (pool.length) return pool;
      r -= 1; /* rareza aún no desbloqueada en tu estadio: baja a la anterior */
    }
    return CARDS.filter(function (c) {
      return c.rarity === 0 && c.inPacks !== false && (c.unlockVenue || 0) <= arena;
    });
  }
  function openPack(pack, rng, state) {
    rng = rng || Math.random;
    var arena = state ? currentArena(state) : VENUES.length - 1;
    var out = [];
    for (var i = 0; i < pack.cards; i++) {
      var rarity = rollRarity(pack.odds, rng);
      var pool = packPool(rarity, arena);
      out.push(pool[Math.floor(rng() * pool.length)].id);
    }
    return out;
  }
  var PITY_EPIC = 18, PITY_LEGENDARY = 60, PITY_MYTHIC = 120;
  /* Abre un sobre respetando la piedad guardada en el estado: si llevas
     muchos sobres sin épica (o sin legendaria), la última carta sube de
     rareza. Así la primera épica llega pronto y nunca hay sequías eternas,
     pero la mítica sigue siendo un golpe de suerte. */
  function openPackWithPity(state, pack, rng) {
    rng = rng || Math.random;
    var ids = openPack(pack, rng, state);
    var best = Math.max.apply(null, ids.map(function (id) { return CARD_BY_ID[id].rarity; }));
    state.pityEpic = best >= 2 ? 0 : (state.pityEpic || 0) + 1;
    state.pityLegendary = best >= 3 ? 0 : (state.pityLegendary || 0) + 1;
    state.pityMythic = best >= 4 ? 0 : (state.pityMythic || 0) + 1;
    var floor = -1;
    if (state.pityMythic >= PITY_MYTHIC) floor = 4;
    else if (state.pityLegendary >= PITY_LEGENDARY) floor = 3;
    else if (state.pityEpic >= PITY_EPIC) floor = 2;
    if (floor > best) {
      var pool = packPool(floor, currentArena(state));
      /* Si tu estadio aún no desbloquea esa rareza, la piedad espera:
         no se regalan cartas de estadios futuros. */
      if (pool.length && pool[0].rarity === floor) {
        ids[ids.length - 1] = pool[Math.floor(rng() * pool.length)].id;
      } else floor = best;
      if (floor > best) {
        state.pityEpic = 0;
        if (floor >= 3) state.pityLegendary = 0;
        if (floor >= 4) state.pityMythic = 0;
      }
    }
    return ids;
  }
  /* Aplica cartas ganadas: nuevas o copias. Devuelve detalle por carta. */
  function applyCards(state, ids) {
    if (!state.newCards) state.newCards = {};
    return ids.map(function (id) {
      if (!state.owned[id]) {
        state.owned[id] = { level: 1, copies: 0 };
        state.newCards[id] = true;
        return { id: id, isNew: true };
      }
      state.owned[id].copies += 1;
      return { id: id, isNew: false };
    });
  }
  /* Entrega una carta concreta (premios de álbum/evento). */
  function grantCard(state, id) {
    if (!CARD_BY_ID[id]) return null;
    return applyCards(state, [id])[0];
  }
  /* Primera Leyenda Dorada que aún no tienes (orden de partes), o null. */
  function nextLegendCard(state) {
    for (var i = 0; i < SLOTS.length; i++) {
      var id = 'leyenda-' + SLOTS[i].id;
      if (!state.owned[id]) return CARD_BY_ID[id];
    }
    return null;
  }
  function toggleFavorite(state, id) {
    if (!CARD_BY_ID[id]) return false;
    if (!state.favorites) state.favorites = {};
    if (state.favorites[id]) delete state.favorites[id];
    else state.favorites[id] = true;
    return !!state.favorites[id];
  }
  function canUpgrade(state, id) {
    var o = state.owned[id], card = CARD_BY_ID[id];
    if (!o || !card || o.level >= MAX_LEVEL) return { ok: false, reason: 'max' };
    var need = copiesForLevel(o.level), cost = upgradeCost(card, o.level);
    if (o.copies < need) return { ok: false, reason: 'copies', need: need, cost: cost };
    if (state.coins < cost) return { ok: false, reason: 'coins', need: need, cost: cost };
    return { ok: true, need: need, cost: cost };
  }
  /* Barrita de mejora (v2.6): progreso de copias hacia el siguiente nivel. */
  function upgradeProgress(state, id) {
    var o = state.owned[id], card = CARD_BY_ID[id];
    if (!o || !card) return null;
    var maxed = o.level >= MAX_LEVEL;
    var need = maxed ? 0 : copiesForLevel(o.level);
    var cost = maxed ? 0 : upgradeCost(card, o.level);
    var check = canUpgrade(state, id);
    return {
      level: o.level, maxLevel: MAX_LEVEL, copies: o.copies, need: need,
      pct: maxed ? 100 : Math.min(100, Math.round(o.copies / need * 100)),
      cost: cost, maxed: maxed,
      copiesReady: !maxed && o.copies >= need,
      ready: check.ok, reason: check.reason || null,
      missingCopies: maxed ? 0 : Math.max(0, need - o.copies),
      powerNow: cardPowerAt(card, o.level),
      powerNext: maxed ? cardPowerAt(card, o.level) : cardPowerAt(card, o.level + 1)
    };
  }
  function readyToUpgrade(state) {
    return CARDS.filter(function (c) {
      return state.owned[c.id] && canUpgrade(state, c.id).ok;
    }).map(function (c) { return c.id; });
  }
  function upgradeCard(state, id) {
    var check = canUpgrade(state, id);
    if (!check.ok) return check;
    state.owned[id].copies -= check.need;
    state.coins -= check.cost;
    state.owned[id].level += 1;
    return { ok: true, level: state.owned[id].level };
  }
  /* Vender copias sobrantes de una carta al máximo o repetidas. */
  function sellValue(card) { return Math.round(12 * RARITIES[card.rarity].mult); }

  /* ---------------- Ligas y rivales ---------------- */
  var DIVISIONS = [
    { name: 'Liga de Barro',    icon: 'medalla', color: '#a9744f', aiMin: 32, aiMax: 45, reward: 70, trophies: 10 },
    { name: 'Liga de Bronce',   icon: 'medalla', color: '#c98a4b', aiMin: 42, aiMax: 53, reward: 95, trophies: 12 },
    { name: 'Liga de Plata',    icon: 'medalla', color: '#cfd8e3', aiMin: 46, aiMax: 56, reward: 130, trophies: 14 },
    { name: 'Liga de Oro',      icon: 'medalla', color: '#ffd24a', aiMin: 52, aiMax: 63, reward: 180, trophies: 17 },
    { name: 'Liga Élite',       icon: 'diamante', color: '#7dd7f0', aiMin: 55, aiMax: 66, reward: 250, trophies: 20 },
    { name: 'Liga Mundial',     icon: 'globo', color: '#4aa8ff', aiMin: 60, aiMax: 71, reward: 340, trophies: 24 },
    { name: 'Liga Olímpica',    icon: 'medalla', color: '#ff8a3d', aiMin: 64, aiMax: 75, reward: 460, trophies: 28 },
    { name: 'Liga del Olimpo',  icon: 'rayo', color: '#ff4d6d', aiMin: 74, aiMax: 88, reward: 620, trophies: 34 }
  ];
  var RIVAL_NAMES = ['Nico', 'Bruno', 'Kiko', 'Dani', 'Rubén', 'Marco', 'Iker', 'Hugo',
    'Leo', 'Álex', 'Sergio', 'Pablo', 'Iván', 'Raúl', 'Óscar', 'Víctor', 'Andrés', 'Mario',
    'Jan', 'Neeraj', 'Thomas', 'Johannes', 'Anderson', 'Julius', 'Arshad', 'Keshorn'];
  var RIVAL_SURNAMES = ['el Rápido', 'Brazo de Hierro', 'la Flecha', 'el Martillo', 'Viento Norte',
    'el Francotirador', 'Tormenta', 'el Coloso', 'Punta Fina', 'el Trueno'];
  var RIVAL_STYLES = [
    { id: 'constante', name: 'Constante', desc: 'Casi nunca falla: sus tres tiros se parecen mucho.', spread: 0.16, foul: 0.03, boost: 0 },
    { id: 'arriesgado', name: 'Arriesgado', desc: 'O la clava o hace falta. Vive al límite de la línea.', spread: 0.34, foul: 0.16, boost: 0.03 },
    { id: 'finalista', name: 'Finalista', desc: 'Guarda lo mejor para el último lanzamiento.', spread: 0.24, foul: 0.07, boost: 0 },
    { id: 'veterano', name: 'Veterano', desc: 'Lee el viento como nadie y no se pone nervioso.', spread: 0.2, foul: 0.04, boost: 0.01 },
    { id: 'campeon', name: 'Campeón', desc: 'De los de final olímpica: regular, frío y con un tiro más siempre.', spread: 0.17, foul: 0.04, boost: 0.02 }
  ];
  var RIVAL_PHRASES = {
    constante: '«Tres tiros, tres marcas. Sin sorpresas.»',
    arriesgado: '«¿La línea? Yo lanzo desde la línea.»',
    finalista: '«Espera a mi último lanzamiento…»',
    veterano: '«El viento y yo nos conocemos.»',
    campeon: '«He lanzado en finales más grandes que esta.»'
  };
  function makeRival(division, rng) {
    rng = rng || Math.random;
    var d = DIVISIONS[Math.max(0, Math.min(DIVISIONS.length - 1, division))];
    var skill = d.aiMin + rng() * (d.aiMax - d.aiMin);
    /* El estilo Campeón solo aparece en ligas altas (Mundial en adelante). */
    var stylePool = division >= 5 ? RIVAL_STYLES : RIVAL_STYLES.slice(0, 4);
    var style = stylePool[Math.floor(rng() * stylePool.length)];
    /* Equipamiento visible: rareza acorde a su liga (0 en Barro, hasta 4 en Olimpo). */
    var equipRarity = Math.max(0, Math.min(4, Math.round(division * 0.55 + (rng() - 0.5))));
    return {
      name: RIVAL_NAMES[Math.floor(rng() * RIVAL_NAMES.length)] + ' ' +
            RIVAL_SURNAMES[Math.floor(rng() * RIVAL_SURNAMES.length)],
      skill: skill, division: division,
      style: style.id, styleName: style.name, styleDesc: style.desc,
      phrase: RIVAL_PHRASES[style.id],
      equipRarity: equipRarity,
      equipPower: Math.round(45 + division * 55 + rng() * 30)
    };
  }
  /* Un lanzamiento del rival según su personalidad. round: 0,1,2. */
  function aiThrow(rival, rng, round) {
    rng = rng || Math.random;
    var style = RIVAL_STYLES.filter(function (x) { return x.id === rival.style; })[0] ||
      RIVAL_STYLES[0];
    if (rng() < style.foul) return { distance: 0, foul: 'linea' };
    var gauss = (rng() + rng() + rng()) / 3; /* 0..1 centrado en .5 */
    var spread = style.spread;
    var dist = rival.skill * (1 - spread / 2 + gauss * spread + style.boost);
    if (style.id === 'finalista' && round === 2) dist *= 1.07;
    if (style.id === 'finalista' && round === 0) dist *= 0.94;
    return { distance: Math.round(dist * 100) / 100, foul: null };
  }
  /* Trofeos acumulados para cada división (v2.6, largo recorrido de
     verdad): la curva v2.4 se pasaba en una tarde (~77 partidos al
     Olimpo en simulación). Ahora ganar da los trofeos de la liga y perder
     resta el 45 % (ver trophyDelta). Simulación de carrera completa con
     victorias del 72 % en Barro bajando al 56 % en Olímpica: unos 457
     partidos hasta el Olimpo (16/29/50/66/84/94/118 por liga), es decir
     ~13 semanas a 5 partidos/día, ~6-7 a 10/día y ~3 semanas jugando
     20/día. Nadie baja de liga por el cambio: sanitizeState respeta la
     división guardada y sube los trofeos a su suelo. */
  var DIVISION_TROPHIES = [0, 90, 260, 560, 1020, 1680, 2520, 3700];
  function trophyDelta(division, result) {
    var d = DIVISIONS[Math.max(0, Math.min(DIVISIONS.length - 1, division))];
    if (result === 'win') return d.trophies;
    if (result === 'loss') return -Math.ceil(d.trophies * 0.45);
    return 0;
  }
  function trophiesForDivision(div) {
    return DIVISION_TROPHIES[Math.max(0, Math.min(DIVISION_TROPHIES.length - 1, div))];
  }
  /* Prestigio tras el Olimpo: cada 500 trofeos extra, un nivel de prestigio
     con premio en monedas al alcanzarlo. La colección nunca se borra. */
  var PRESTIGE_STEP = 1500;
  function prestigeForTrophies(trophies) {
    var base = DIVISION_TROPHIES[DIVISION_TROPHIES.length - 1];
    return trophies > base ? Math.floor((trophies - base) / PRESTIGE_STEP) : 0;
  }
  function nextPrestigeAt(trophies) {
    var base = DIVISION_TROPHIES[DIVISION_TROPHIES.length - 1];
    return base + (prestigeForTrophies(trophies) + 1) * PRESTIGE_STEP;
  }
  function divisionForTrophies(trophies) {
    var div = 0;
    while (div < DIVISIONS.length - 1 && trophies >= trophiesForDivision(div + 1)) div++;
    return div;
  }

  /* ---------------- Modos de juego ---------------- */
  var MODES = [
    { id: 'liga', name: 'Partido de liga', icon: 'estadio', throws: 3, rewardMult: 1,
      desc: '3 lanzamientos contra tu rival. Gana el mejor tiro.' },
    { id: 'diana', name: 'Diana de distancia', icon: 'diana', throws: 3, rewardMult: 1.4,
      desc: 'Clava la marca objetivo: gana quien más se acerque sin pasarse mucho.' },
    { id: 'viento', name: 'Viento extremo', icon: 'viento', throws: 3, rewardMult: 1.6,
      desc: 'Ráfagas de hasta 6 m/s. Domina el viento o te domina él.' },
    { id: 'final', name: 'Final a un tiro', icon: 'rayo', throws: 1, rewardMult: 1.8,
      desc: 'Un solo lanzamiento. Sin red. Todo o nada.' }
  ];
  function modeById(id) {
    return MODES.filter(function (m) { return m.id === id; })[0] || MODES[0];
  }
  /* Objetivo de la diana según liga: alcanzable pero exigente. */
  function dianaTarget(division, rng) {
    var d = DIVISIONS[Math.max(0, Math.min(DIVISIONS.length - 1, division))];
    var base = (d.aiMin + d.aiMax) / 2;
    return Math.round((base * (0.92 + (rng || Math.random)() * 0.14)) * 2) / 2;
  }
  /* Puntuación de un tiro en diana: penaliza pasarse el doble que quedarse corto. */
  function dianaScore(distance, target) {
    if (!distance) return -999;
    var diff = distance - target;
    return -Math.abs(diff) * (diff > 0 ? 2 : 1);
  }
  function windForMode(modeId, rng) {
    rng = rng || Math.random;
    if (modeId === 'viento') {
      var mag = 3.5 + rng() * 2.5;
      return Math.round((rng() < 0.5 ? -mag : mag) * 10) / 10;
    }
    return Math.round((rng() * 7 - 3.5) * 10) / 10;
  }
  /* Reto diario: determinista por fecha, premio extra una vez al día. */
  function dailyChallenge(key, division) {
    var seed = 0;
    for (var i = 0; i < key.length; i++) seed = (seed * 33 + key.charCodeAt(i)) >>> 0;
    var modes = ['diana', 'viento', 'final'];
    var modeId = modes[seed % modes.length];
    var d = DIVISIONS[Math.max(0, Math.min(DIVISIONS.length - 1, division || 0))];
    return {
      modeId: modeId,
      target: modeId === 'diana' ? Math.round(((d.aiMin + d.aiMax) / 2) * 2) / 2 : null,
      bonus: 180 + (division || 0) * 60
    };
  }

  /* ---------------- Misiones diarias ---------------- */
  var MISSION_POOL = [
    { id: 'ganar2',   text: 'Gana 2 partidos',            goal: 2,  reward: 150, metric: 'wins' },
    { id: 'tiros10',  text: 'Haz 10 lanzamientos',        goal: 10, reward: 100, metric: 'throws' },
    { id: 'metros55', text: 'Lanza más de 55 m',          goal: 1,  reward: 180, metric: 'big55' },
    { id: 'sinfalta', text: 'Termina un partido sin faltas', goal: 1, reward: 160, metric: 'clean' },
    { id: 'sobre1',   text: 'Abre 1 sobre',               goal: 1,  reward: 80,  metric: 'packs' },
    { id: 'metros65', text: 'Lanza más de 65 m',          goal: 1,  reward: 300, metric: 'big65' }
  ];
  function dayKey(date) {
    var d = date || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function missionsForDay(key) {
    var seed = 0;
    for (var i = 0; i < key.length; i++) seed = (seed * 31 + key.charCodeAt(i)) >>> 0;
    var pool = MISSION_POOL.slice(), out = [];
    for (var j = 0; j < 3 && pool.length; j++) {
      seed = (seed * 1103515245 + 12345) >>> 0;
      out.push(pool.splice(seed % pool.length, 1)[0]);
    }
    return out;
  }


  /* ---------------- Colección, auto-equipo y comparación (v2.2) ---------------- */
  function collectionProgress(state) {
    var bySlot = {}, byRarity = RARITIES.map(function () { return { owned: 0, total: 0 }; });
    SLOTS.forEach(function (slot) { bySlot[slot.id] = { owned: 0, total: 0 }; });
    var owned = 0;
    CARDS.forEach(function (card) {
      bySlot[card.slot].total += 1;
      byRarity[card.rarity].total += 1;
      if (state.owned[card.id]) {
        owned += 1; bySlot[card.slot].owned += 1; byRarity[card.rarity].owned += 1;
      }
    });
    var bySet = {};
    SETS.forEach(function (x) { bySet[x.id] = { owned: 0, total: 0 }; });
    CARDS.forEach(function (card) {
      bySet[card.set].total += 1;
      if (state.owned[card.id]) bySet[card.set].owned += 1;
    });
    return { owned: owned, total: CARDS.length,
      pct: CARDS.length ? Math.round(owned / CARDS.length * 100) : 0,
      bySlot: bySlot, byRarity: byRarity, bySet: bySet };
  }
  /* Álbum de conjuntos: progreso, si está completo y si ya cobraste el premio. */
  function setAlbum(state) {
    var cp = collectionProgress(state);
    return SETS.map(function (x) {
      var b = cp.bySet[x.id];
      return { set: x, owned: b.owned, total: b.total,
        complete: b.owned >= b.total,
        claimed: !!(state.setRewards && state.setRewards[x.id]),
        reward: x.reward };
    });
  }
  function setsCompleted(state) {
    return setAlbum(state).filter(function (r) { return r.complete; }).length;
  }
  /* Cobra el premio de un conjunto completo (una sola vez): monedas y una
     Leyenda Dorada que no tengas; si ya las tienes todas, monedas extra. */
  function claimSetReward(state, setId) {
    var row = setAlbum(state).filter(function (r) { return r.set.id === setId; })[0];
    if (!row || !row.complete || row.claimed) return { ok: false };
    if (!state.setRewards) state.setRewards = {};
    state.setRewards[setId] = dayKey();
    var coins = row.reward;
    var legend = nextLegendCard(state);
    var granted = null;
    if (legend) granted = grantCard(state, legend.id);
    else coins += 1500;
    state.coins += coins;
    return { ok: true, coins: coins, legendId: granted ? granted.id : null };
  }
  /* Filtros de la colección (búsqueda, parte, rareza, conjunto, nuevas,
     favoritas). Orden: favoritas y nuevas primero si se pide, luego potencia. */
  function filterCards(state, f) {
    f = f || {};
    var q = String(f.search || '').trim().toLowerCase();
    return CARDS.filter(function (c) {
      if (f.slot && f.slot !== 'todas' && c.slot !== f.slot) return false;
      if (f.rarity != null && f.rarity !== 'todas' && c.rarity !== Number(f.rarity)) return false;
      if (f.set && f.set !== 'todos' && c.set !== f.set) return false;
      if (f.onlyNew && !(state.newCards && state.newCards[c.id])) return false;
      if (f.onlyFavorites && !(state.favorites && state.favorites[c.id])) return false;
      if (q && c.name.toLowerCase().indexOf(q) === -1 &&
          SET_BY_ID[c.set].name.toLowerCase().indexOf(q) === -1) return false;
      return true;
    }).sort(function (a, b) {
      var ao = state.owned[a.id] ? 0 : 1, bo = state.owned[b.id] ? 0 : 1;
      if (ao !== bo) return ao - bo;
      var af = state.favorites && state.favorites[a.id] ? 0 : 1;
      var bf = state.favorites && state.favorites[b.id] ? 0 : 1;
      if (af !== bf) return af - bf;
      return cardPowerAt(b, (state.owned[b.id] || {}).level || 1) -
             cardPowerAt(a, (state.owned[a.id] || {}).level || 1);
    });
  }
  /* Mejor carta poseída de una parte: potencia al nivel actual; desempata
     por rareza y nivel, para que el auto-equipo sea estable. */
  function bestOwnedForSlot(state, slotId) {
    var best = null, bestPower = -1;
    CARDS.forEach(function (card) {
      if (card.slot !== slotId || !state.owned[card.id]) return;
      var lvl = state.owned[card.id].level || 1;
      var power = cardPowerAt(card, lvl);
      if (power > bestPower ||
          (power === bestPower && best && (card.rarity > best.rarity ||
            (card.rarity === best.rarity && lvl > (state.owned[best.id].level || 1))))) {
        best = card; bestPower = power;
      }
    });
    return best;
  }
  /* Auto-equipo con sinergia: prueba cada candidata poseída en cada parte y
     se queda con la que más sube la potencia total del equipo (sinergia de
     conjunto incluida). Dos pasadas para que los conjuntos se asienten. */
  function autoEquip(state) {
    var before = {};
    SLOTS.forEach(function (slot) { before[slot.id] = state.equipped[slot.id]; });
    for (var pass = 0; pass < 2; pass++) {
      SLOTS.forEach(function (slot) {
        var current = state.equipped[slot.id];
        var bestId = current, bestTotal = teamStats(state).total;
        CARDS.forEach(function (card) {
          if (card.slot !== slot.id || !state.owned[card.id] || card.id === current) return;
          state.equipped[slot.id] = card.id;
          var total = teamStats(state).total;
          if (total > bestTotal) { bestTotal = total; bestId = card.id; }
        });
        state.equipped[slot.id] = bestId;
      });
    }
    var changed = [];
    SLOTS.forEach(function (slot) {
      if (before[slot.id] !== state.equipped[slot.id]) {
        changed.push({ slot: slot.id, from: before[slot.id], to: state.equipped[slot.id] });
      }
    });
    return changed;
  }
  /* Comparación de una carta contra la equipada de su parte (deltas). */
  function compareCard(state, id) {
    var card = CARD_BY_ID[id];
    if (!card) return null;
    var eqId = state.equipped[card.slot];
    var eq = CARD_BY_ID[eqId];
    var lvl = (state.owned[id] || {}).level || 1;
    var eqLvl = (state.owned[eqId] || {}).level || 1;
    var mine = cardStatsAt(card, lvl);
    var theirs = eq ? cardStatsAt(eq, eqLvl) : {};
    var delta = {};
    STATS.forEach(function (k) {
      delta[k] = Math.round((mine[k] - (theirs[k] || 0)) * 10) / 10;
    });
    return {
      cardId: id, equippedId: eqId, isEquipped: eqId === id,
      power: cardPowerAt(card, lvl),
      equippedPower: eq ? cardPowerAt(eq, eqLvl) : 0,
      powerDelta: cardPowerAt(card, lvl) - (eq ? cardPowerAt(eq, eqLvl) : 0),
      delta: delta
    };
  }

  /* ---------------- Logros (v2.2) ---------------- */
  /* metric: clave que achievementValue sabe leer del estado. */
  var ACHIEVEMENTS = [
    { id: 'record40', icon: 'diana', name: 'Primeros 40 m', desc: 'Lanza más de 40 m', goal: 40, reward: 100, metric: 'record' },
    { id: 'record50', icon: 'llama', name: 'Club de los 50', desc: 'Lanza más de 50 m', goal: 50, reward: 200, metric: 'record' },
    { id: 'record60', icon: 'cohete', name: 'Club de los 60', desc: 'Lanza más de 60 m', goal: 60, reward: 350, metric: 'record' },
    { id: 'record70', icon: 'estrella', name: 'Club de los 70', desc: 'Lanza más de 70 m', goal: 70, reward: 600, metric: 'record' },
    { id: 'record80', icon: 'estrella', name: 'Club de los 80', desc: 'Lanza más de 80 m', goal: 80, reward: 1000, metric: 'record' },
    { id: 'record90', icon: 'rayo', name: 'Casi el Olimpo', desc: 'Lanza más de 90 m', goal: 90, reward: 1800, metric: 'record' },
    { id: 'win1', icon: 'trofeo', name: 'Primera victoria', desc: 'Gana tu primer partido', goal: 1, reward: 100, metric: 'wins' },
    { id: 'win10', icon: 'medalla', name: 'Diez victorias', desc: 'Gana 10 partidos', goal: 10, reward: 300, metric: 'wins' },
    { id: 'win50', icon: 'corona', name: 'Cincuenta victorias', desc: 'Gana 50 partidos', goal: 50, reward: 900, metric: 'wins' },
    { id: 'streak3', icon: 'llama', name: 'En racha', desc: 'Gana 3 partidos seguidos', goal: 3, reward: 200, metric: 'bestStreak' },
    { id: 'streak5', icon: 'llama', name: 'Imparable', desc: 'Gana 5 partidos seguidos', goal: 5, reward: 450, metric: 'bestStreak' },
    { id: 'packs1', icon: 'sobre', name: 'Primer sobre', desc: 'Abre tu primer sobre', goal: 1, reward: 50, metric: 'packsOpened' },
    { id: 'packs10', icon: 'sobre', name: 'Coleccionista', desc: 'Abre 10 sobres', goal: 10, reward: 250, metric: 'packsOpened' },
    { id: 'packs25', icon: 'sobre', name: 'Archivo completo', desc: 'Abre 25 sobres', goal: 25, reward: 500, metric: 'packsOpened' },
    { id: 'cards12', icon: 'cartas', name: 'Mazo en marcha', desc: 'Ten 12 cartas distintas', goal: 12, reward: 200, metric: 'cards' },
    { id: 'cards27', icon: 'cartas', name: 'Media colección', desc: 'Ten 27 cartas distintas', goal: 27, reward: 500, metric: 'cards' },
    { id: 'cards54', icon: 'diamante', name: 'Colección completa', desc: 'Ten 54 cartas distintas', goal: 54, reward: 2000, metric: 'cards' },
    { id: 'liga1', icon: 'medalla', name: 'Fuera del barro', desc: 'Sube a Liga de Bronce', goal: 1, reward: 250, metric: 'division' },
    { id: 'liga4', icon: 'diamante', name: 'Entre la élite', desc: 'Sube a Liga Élite', goal: 4, reward: 800, metric: 'division' },
    { id: 'liga7', icon: 'rayo', name: 'Liga del Olimpo', desc: 'Sube a la Liga del Olimpo', goal: 7, reward: 2000, metric: 'division' },
    { id: 'throws100', icon: 'estadio', name: 'Cien lanzamientos', desc: 'Haz 100 lanzamientos', goal: 100, reward: 300, metric: 'throws' },
    { id: 'modes4', icon: 'dados', name: 'Domina los modos', desc: 'Gana al menos una vez en cada modo', goal: 4, reward: 600, metric: 'modesWon' },
    { id: 'cards90', icon: 'cartas', name: 'Casi todo el álbum', desc: 'Ten 105 cartas distintas', goal: 105, reward: 1500, metric: 'cards' },
    { id: 'cards96', icon: 'corona', name: 'Álbum legendario', desc: 'Ten las 112 cartas, Leyendas Doradas incluidas', goal: 112, reward: 4000, metric: 'cards' },
    { id: 'leyenda1', icon: 'estrella', name: 'Primera Leyenda Dorada', desc: 'Consigue una carta Leyenda Dorada', goal: 1, reward: 800, metric: 'leyendas' },
    { id: 'set1', icon: 'conjunto', name: 'Primer conjunto', desc: 'Completa un conjunto del álbum', goal: 1, reward: 1000, metric: 'sets' },
    { id: 'event3', icon: 'evento', name: 'Estrella del evento', desc: 'Gana 3 partidos del evento semanal', goal: 3, reward: 600, metric: 'eventWins' },
    { id: 'zonas3', icon: 'estadio', name: 'De gira', desc: 'Desbloquea 3 estadios', goal: 3, reward: 500, metric: 'venues' },
    { id: 'zonas7', icon: 'estadio', name: 'Todos los estadios', desc: 'Desbloquea los 7 estadios', goal: 7, reward: 2000, metric: 'venues' },
    { id: 'pase1', icon: 'pase', name: 'Pase en marcha', desc: 'Llega al nivel 10 de un pase de temporada', goal: 10, reward: 600, metric: 'passLevel' },
    { id: 'pase30', icon: 'pase', name: 'Temporada completa', desc: 'Termina un pase de temporada (nivel 30)', goal: 30, reward: 2500, metric: 'passLevel' },
    { id: 'prestigio1', icon: 'corona', name: 'Prestigio I', desc: 'Alcanza el primer nivel de prestigio tras el Olimpo', goal: 1, reward: 3000, metric: 'prestige' }
  ];
  var ACHIEVEMENT_BY_ID = {};
  ACHIEVEMENTS.forEach(function (a) { ACHIEVEMENT_BY_ID[a.id] = a; });
  function achievementValue(state, ach) {
    if (ach.metric === 'cards') return Object.keys(state.owned || {}).length;
    if (ach.metric === 'leyendas') {
      return CARDS.filter(function (c) { return c.edition === 'dorada' && state.owned[c.id]; }).length;
    }
    if (ach.metric === 'sets') return setsCompleted(state);
    if (ach.metric === 'eventWins') return state.eventWinsTotal || 0;
    if (ach.metric === 'venues') return unlockedVenues(state).length;
    if (ach.metric === 'passLevel') return Math.max(state.bestPassLevel || 0,
      state.pass ? passLevel(state.pass.xp || 0) : 0);
    if (ach.metric === 'prestige') return prestigeForTrophies(state.trophies || 0);
    if (ach.metric === 'modesWon') {
      return MODES.filter(function (m) { return (state.modeWins || {})[m.id] > 0; }).length;
    }
    var v = state[ach.metric];
    return isFinite(v) ? Number(v) : 0;
  }
  /* Desbloquea los logros cumplidos y paga su recompensa una sola vez.
     Devuelve los recién desbloqueados (vacío si no hay ninguno nuevo). */
  function checkAchievements(state) {
    if (!state.achievements) state.achievements = {};
    var fresh = [];
    ACHIEVEMENTS.forEach(function (ach) {
      if (state.achievements[ach.id]) return;
      if (achievementValue(state, ach) >= ach.goal) {
        state.achievements[ach.id] = dayKey();
        state.coins += ach.reward;
        fresh.push(ach);
      }
    });
    return fresh;
  }

  /* ---------------- Historial y estadísticas (v2.2) ---------------- */
  var HISTORY_MAX = 20;
  /* Registra un partido terminado: historial (últimos 20), mejores tiros y
     estadísticas por modo. No toca matches/wins: eso lo lleva finishMatch. */
  function recordMatch(state, entry) {
    if (!state.history) state.history = [];
    if (!state.bestThrows) state.bestThrows = [];
    if (!state.modeStats) state.modeStats = {};
    var clean = {
      day: entry.day || dayKey(),
      modeId: modeById(entry.modeId).id,
      rival: String(entry.rival || 'Rival').slice(0, 60),
      you: isFinite(entry.you) ? Math.max(0, Number(entry.you)) : 0,
      them: isFinite(entry.them) ? Math.max(0, Number(entry.them)) : 0,
      venueId: venueById(entry.venueId) ? entry.venueId : 'barrio',
      result: entry.result === 'win' || entry.result === 'draw' ? entry.result : 'loss',
      throws: (entry.throws || []).slice(0, 3).map(function (t) {
        return isFinite(t) ? Math.max(0, Number(t)) : 0;
      })
    };
    state.history.unshift(clean);
    state.history = state.history.slice(0, HISTORY_MAX);
    clean.throws.forEach(function (t) { if (t > 0) state.bestThrows.push(t); });
    state.bestThrows.sort(function (a, b) { return b - a; });
    state.bestThrows = state.bestThrows.slice(0, 10);
    var ms = state.modeStats[clean.modeId] ||
      (state.modeStats[clean.modeId] = { matches: 0, wins: 0, best: 0, sumBest: 0 });
    ms.matches += 1;
    if (clean.result === 'win') ms.wins += 1;
    ms.best = Math.max(ms.best, clean.you);
    ms.sumBest += clean.you;
    return clean;
  }
  function personalStats(state) {
    var matches = state.matches || 0;
    var modeRows = MODES.map(function (m) {
      var ms = (state.modeStats || {})[m.id] || { matches: 0, wins: 0, best: 0, sumBest: 0 };
      return { modeId: m.id, name: m.name, icon: m.icon, matches: ms.matches,
        wins: ms.wins, best: ms.best,
        avgBest: ms.matches ? Math.round(ms.sumBest / ms.matches * 100) / 100 : 0,
        winPct: ms.matches ? Math.round(ms.wins / ms.matches * 100) : 0 };
    });
    return {
      matches: matches, wins: state.wins || 0,
      winPct: matches ? Math.round((state.wins || 0) / matches * 100) : 0,
      record: state.record || 0,
      foulPct: state.throws ? Math.round((state.fouls || 0) / state.throws * 100) : 0,
      bestThrows: (state.bestThrows || []).slice(0, 5),
      modes: modeRows
    };
  }

  /* ---------------- Racha diaria de entrada (v2.2) ---------------- */
  function dayDiff(aKey, bKey) {
    var a = Date.parse(aKey + 'T00:00:00Z'), b = Date.parse(bKey + 'T00:00:00Z');
    if (!isFinite(a) || !isFinite(b)) return 999;
    return Math.round((b - a) / 86400000);
  }
  /* Premio modesto por entrar cada día: 40 monedas el primer día, +10 por
     día seguido hasta 100. Una sola vez por día; si fallas un día, reinicia. */
  function claimDailyStreak(state, today) {
    today = today || dayKey();
    if (!state.dailyStreak) state.dailyStreak = { count: 0, lastDay: '' };
    if (state.dailyStreak.lastDay === today) {
      return { claimed: false, count: state.dailyStreak.count, reward: 0 };
    }
    var gap = state.dailyStreak.lastDay ? dayDiff(state.dailyStreak.lastDay, today) : 999;
    state.dailyStreak.count = gap === 1 ? state.dailyStreak.count + 1 : 1;
    state.dailyStreak.lastDay = today;
    var reward = 40 + Math.min(6, state.dailyStreak.count - 1) * 10;
    state.coins += reward;
    return { claimed: true, count: state.dailyStreak.count, reward: reward };
  }

  /* ---------------- Evento semanal rotativo (v2.3) ---------------- */
  /* Semana ISO (lunes a domingo) como clave estable: '2026-W50'. */
  function weekKey(date) {
    var d = new Date(Date.UTC((date || new Date()).getFullYear(),
      (date || new Date()).getMonth(), (date || new Date()).getDate()));
    var dayNum = (d.getUTCDay() + 6) % 7;
    d.setUTCDate(d.getUTCDate() - dayNum + 3);
    var firstThursday = new Date(Date.UTC(d.getUTCFullYear(), 0, 4));
    var fDayNum = (firstThursday.getUTCDay() + 6) % 7;
    firstThursday.setUTCDate(firstThursday.getUTCDate() - fDayNum + 3);
    var week = 1 + Math.round((d - firstThursday) / (7 * 86400000));
    return d.getUTCFullYear() + '-W' + String(week).padStart(2, '0');
  }
  var WEEKLY_EVENTS = [
    { id: 'viento-finde', name: 'Fin de semana de viento', icon: 'viento', modeId: 'viento',
      desc: 'Ráfagas de hasta 6 m/s toda la semana. Premio de partido +50 %.' },
    { id: 'torneo-relampago', name: 'Torneo relámpago', icon: 'rayo', modeId: 'final',
      desc: 'Finales a un tiro, sin red. Premio de partido +50 %.' },
    { id: 'diana-oro', name: 'Diana de oro', icon: 'diana', modeId: 'diana',
      desc: 'Clava la marca objetivo. Premio de partido +50 %.' }
  ];
  var EVENT_GOAL_WINS = 3;
  function weeklyEvent(date, division) {
    var wk = weekKey(date);
    var num = Number(wk.split('-W')[1]) || 1;
    var ev = WEEKLY_EVENTS[(num - 1) % WEEKLY_EVENTS.length];
    return { id: ev.id, name: ev.name, icon: ev.icon, modeId: ev.modeId,
      desc: ev.desc, week: wk, goalWins: EVENT_GOAL_WINS,
      rewardMult: 1.5, coinReward: 400 + (division || 0) * 100 };
  }
  /* Deja el progreso del evento en la semana actual (reinicia al cambiar). */
  function ensureEventState(state, date) {
    var wk = weekKey(date);
    if (!state.eventState || state.eventState.week !== wk) {
      state.eventState = { week: wk, wins: 0, claimed: false };
    }
    return state.eventState;
  }
  function recordEventResult(state, won, date) {
    var es = ensureEventState(state, date);
    if (won) { es.wins += 1; state.eventWinsTotal = (state.eventWinsTotal || 0) + 1; }
    return es;
  }
  /* Premio del evento al llegar a 3 victorias en la semana (una vez):
     monedas y una Leyenda Dorada que no tengas (o monedas extra). */
  function claimEventReward(state, division, date) {
    var es = ensureEventState(state, date);
    if (es.claimed || es.wins < EVENT_GOAL_WINS) return { ok: false, wins: es.wins };
    es.claimed = true;
    var ev = weeklyEvent(date, division);
    var coins = ev.coinReward;
    var legend = nextLegendCard(state);
    var granted = null;
    if (legend) granted = grantCard(state, legend.id);
    else coins += 1500;
    state.coins += coins;
    return { ok: true, coins: coins, legendId: granted ? granted.id : null };
  }


  /* ---------------- Estadios / zonas (v2.4) ---------------- */
  /* Cada estadio se desbloquea por liga o por récord (lo que llegue antes),
     tiene aspecto propio en canvas y un matiz jugable claro y justo:
     viento típico, riesgo de falta de línea y premio de monedas. */
  var VENUES = [
    { id: 'barrio', name: 'Pista de tierra del barrio', short: 'Pista del barrio',
      unlockDivision: 0, unlockRecord: 0, windScale: 0.6, foulMult: 0.85, rewardMult: 1,
      surface: 'tierra', desc: 'Donde empezaste. Viento flojo y la tierra frena el bloqueo: menos faltas.' },
    { id: 'municipal', name: 'Estadio municipal', short: 'Municipal',
      unlockDivision: 1, unlockRecord: 52, windScale: 1, foulMult: 1, rewardMult: 1.05,
      surface: 'sintetica', desc: 'Pista sintética y grada pequeña. Condiciones normales, premio +5 %.' },
    { id: 'universitaria', name: 'Pista universitaria', short: 'Universitaria',
      unlockDivision: 2, unlockRecord: 60, windScale: 0.9, foulMult: 1, rewardMult: 1.1,
      surface: 'sintetica', desc: 'Pista rápida entre facultades. Viento algo más flojo, premio +10 %.' },
    { id: 'costa', name: 'Estadio de la costa', short: 'Costa',
      unlockDivision: 3, unlockRecord: 66, windScale: 1.5, foulMult: 1, rewardMult: 1.2,
      surface: 'sintetica', desc: 'Brisa marina fuerte: el viento manda. Premio +20 % si lo domas.' },
    { id: 'nacional', name: 'Estadio nacional', short: 'Nacional',
      unlockDivision: 4, unlockRecord: 72, windScale: 0.8, foulMult: 1, rewardMult: 1.15,
      surface: 'sintetica', desc: 'Grada grande y ambiente de campeonato. Premio +15 %.' },
    { id: 'nocturno', name: 'Estadio nocturno', short: 'Nocturno',
      unlockDivision: 5, unlockRecord: 78, windScale: 0.7, foulMult: 0.95, rewardMult: 1.25,
      surface: 'sintetica', desc: 'Finales bajo los focos, aire quieto. Premio +25 %.' },
    { id: 'olimpico', name: 'Estadio olímpico', short: 'Olímpico',
      unlockDivision: 6, unlockRecord: 84, windScale: 0.85, foulMult: 1, rewardMult: 1.3,
      surface: 'sintetica', desc: 'El escenario grande. Premio +30 % y la mejor grada del juego.' }
  ];
  var VENUE_BY_ID = {};
  VENUES.forEach(function (v) { VENUE_BY_ID[v.id] = v; });
  function venueById(id) { return VENUE_BY_ID[id] || null; }
  function venueUnlocked(state, venue) {
    if (!venue) return false;
    return (state.division || 0) >= venue.unlockDivision ||
      (state.record || 0) >= venue.unlockRecord;
  }
  function unlockedVenues(state) {
    return VENUES.filter(function (v) { return venueUnlocked(state, v); });
  }
  /* Estadio recomendado: el mejor desbloqueado para tu liga. */
  function recommendedVenue(state) {
    var list = unlockedVenues(state);
    return list.length ? list[list.length - 1] : VENUES[0];
  }
  function currentVenue(state) {
    var v = venueById(state.venueId);
    return v && venueUnlocked(state, v) ? v : VENUES[0];
  }
  /* Viento del partido según modo y estadio (tope ±6 m/s). */
  function venueWind(venue, modeId, rng) {
    var w = windForMode(modeId, rng) * (venue ? venue.windScale : 1);
    return Math.round(Math.max(-6, Math.min(6, w)) * 10) / 10;
  }

  /* ---------------- Fragmentos y fabricación (v2.4) ---------------- */
  /* Las copias repetidas que vendes dan monedas y fragmentos. Con fragmentos
     fabricas la carta concreta que te falta (las Leyendas Doradas no): así
     completar la colección es cuestión de meses, no de suerte infinita. */
  var FRAGMENTS_PER_COPY = [1, 2, 4, 7, 12];
  var CRAFT_COST = [15, 40, 90, 160, 260];
  function craftCost(card) {
    return !card || card.edition === 'dorada' ? null : CRAFT_COST[card.rarity];
  }
  function canCraft(state, id) {
    var card = CARD_BY_ID[id];
    if (!card || state.owned[id]) return { ok: false, reason: 'owned' };
    var cost = craftCost(card);
    if (cost == null) return { ok: false, reason: 'legend' };
    if (!cardUnlocked(state, card)) {
      return { ok: false, reason: 'locked', cost: cost, unlockVenue: card.unlockVenue };
    }
    if ((state.fragments || 0) < cost) return { ok: false, reason: 'fragments', cost: cost };
    return { ok: true, cost: cost };
  }
  function craftCard(state, id) {
    var check = canCraft(state, id);
    if (!check.ok) return check;
    state.fragments -= check.cost;
    grantCard(state, id);
    return { ok: true, cost: check.cost };
  }
  /* Vender todas las copias de una carta: monedas + fragmentos. */
  function sellCopies(state, id) {
    var card = CARD_BY_ID[id], owned = state.owned[id];
    if (!card || !owned || !owned.copies) return { ok: false };
    var n = owned.copies;
    var coins = n * sellValue(card);
    var fragments = n * FRAGMENTS_PER_COPY[card.rarity];
    owned.copies = 0;
    state.coins += coins;
    state.fragments = (state.fragments || 0) + fragments;
    return { ok: true, copies: n, coins: coins, fragments: fragments };
  }

  /* ---------------- Títulos (cosméticos del pase) ---------------- */
  var TITLES = [
    { id: 'temporada', name: 'De la temporada' },
    { id: 'campeon-temporada', name: 'Campeón de temporada' },
    { id: 'leyenda-barrio', name: 'Leyenda del barrio' }
  ];
  var TITLE_BY_ID = {};
  TITLES.forEach(function (t) { TITLE_BY_ID[t.id] = t; });

  /* ---------------- Pase de temporada mensual (v2.4) ---------------- */
  /* Pase mensual: 30 niveles, vía gratuita generosa y vía premium solo con
     monedas ganadas jugando (nunca dinero real). Al cambiar de mes, las
     recompensas ganadas sin cobrar se cobran solas y queda un resumen. */
  var PASS_LEVELS = 30;
  var PASS_PREMIUM_COST = 5000;
  var PASS_XP = { match: 50, win: 50, mission: 40, eventWin: 60, pack: 10, daily: 20,
    weeklyMission: 150 };
  function passXpForLevel(level) { return 140 + (level - 1) * 20; } /* nivel 1..30, v2.6: ~25 días a ritmo regular */
  var PASS_XP_TOTAL = 0;
  for (var _pl = 1; _pl <= PASS_LEVELS; _pl++) PASS_XP_TOTAL += passXpForLevel(_pl);
  function passLevel(xp) {
    var lvl = 0, acc = 0;
    while (lvl < PASS_LEVELS && xp >= acc + passXpForLevel(lvl + 1)) {
      acc += passXpForLevel(lvl + 1); lvl += 1;
    }
    return lvl;
  }
  function passProgress(xp) {
    var lvl = passLevel(xp), acc = 0;
    for (var i = 1; i <= lvl; i++) acc += passXpForLevel(i);
    return { level: lvl, into: xp - acc,
      need: lvl >= PASS_LEVELS ? 0 : passXpForLevel(lvl + 1), total: PASS_XP_TOTAL, xp: xp };
  }
  var MONTH_NAMES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio',
    'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  function seasonOf(date) {
    var d = date || new Date();
    var id = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
    var end = new Date(d.getFullYear(), d.getMonth() + 1, 0);
    return { id: id, name: 'Temporada de ' + MONTH_NAMES[d.getMonth()],
      startDay: dayKey(new Date(d.getFullYear(), d.getMonth(), 1)),
      endDay: dayKey(end), daysInMonth: end.getDate() };
  }
  /* Recompensas por nivel: {type: coins|fragments|pack|card|legend|title|cosmetic} */
  function passReward(level, track) {
    if (track === 'premium') {
      if (level === 30) return { type: 'title', id: 'campeon-temporada', label: 'Título «Campeón de temporada»' };
      if (level === 25) return { type: 'pack', id: 'olimpico', label: 'Sobre Olímpico' };
      if (level === 20) return { type: 'cosmetic', id: 'goldBanner', label: 'Estandarte dorado en los estadios' };
      if (level === 15) return { type: 'card', rarity: 3, label: 'Carta legendaria que te falte' };
      if (level % 10 === 0) return { type: 'pack', id: 'oro', label: 'Sobre Oro' };
      if (level % 5 === 0) return { type: 'pack', id: 'plata', label: 'Sobre Plata' };
      if (level % 2 === 0) return { type: 'fragments', amount: 12 + level, label: (12 + level) + ' fragmentos' };
      return { type: 'coins', amount: 150 + level * 25, label: (150 + level * 25) + ' monedas' };
    }
    if (level === 30) return { type: 'legend', label: 'Leyenda Dorada (o 1.500 monedas)' };
    if (level === 25) return { type: 'card', rarity: 3, label: 'Carta legendaria que te falte' };
    if (level === 20) return { type: 'pack', id: 'oro', label: 'Sobre Oro' };
    if (level === 15) return { type: 'card', rarity: 2, label: 'Carta épica que te falte' };
    if (level % 10 === 0) return { type: 'pack', id: 'plata', label: 'Sobre Plata' };
    if (level % 5 === 0) return { type: 'pack', id: 'bronce', label: 'Sobre Bronce' };
    if (level % 2 === 0) return { type: 'fragments', amount: 6 + level, label: (6 + level) + ' fragmentos' };
    return { type: 'coins', amount: 100 + level * 20, label: (100 + level * 20) + ' monedas' };
  }
  function newPass(seasonId) {
    return { season: seasonId, xp: 0, premium: false,
      claimedFree: {}, claimedPremium: {}, week: '', weekly: {}, weeklyClaimed: {} };
  }
  function sanitizePass(raw) {
    if (!raw || typeof raw !== 'object' || typeof raw.season !== 'string') return null;
    var ps = newPass(raw.season.slice(0, 7));
    if (isFinite(raw.xp)) ps.xp = Math.max(0, Math.floor(raw.xp));
    ps.premium = !!raw.premium;
    ['claimedFree', 'claimedPremium', 'weeklyClaimed'].forEach(function (k) {
      if (raw[k] && typeof raw[k] === 'object') {
        Object.keys(raw[k]).forEach(function (key) { if (raw[k][key]) ps[k][key] = true; });
      }
    });
    if (typeof raw.week === 'string') ps.week = raw.week.slice(0, 12);
    if (raw.weekly && typeof raw.weekly === 'object') {
      Object.keys(raw.weekly).forEach(function (k) {
        if (isFinite(raw.weekly[k])) ps.weekly[k] = Math.max(0, Math.floor(raw.weekly[k]));
      });
    }
    return ps;
  }
  /* Aplica una recompensa del pase. Devuelve texto para enseñar. */
  function applyPassReward(state, reward, rng) {
    rng = rng || Math.random;
    if (reward.type === 'coins') { state.coins += reward.amount; return '+' + reward.amount + ' monedas'; }
    if (reward.type === 'fragments') {
      state.fragments = (state.fragments || 0) + reward.amount;
      return '+' + reward.amount + ' fragmentos';
    }
    if (reward.type === 'pack') {
      if (!state.packVouchers) state.packVouchers = {};
      state.packVouchers[reward.id] = (state.packVouchers[reward.id] || 0) + 1;
      var pk = PACKS.filter(function (x) { return x.id === reward.id; })[0];
      return 'Vale de ' + (pk ? pk.name : 'sobre') + ' (en Sobres)';
    }
    if (reward.type === 'card') {
      var missing = CARDS.filter(function (c) {
        return c.rarity === reward.rarity && c.inPacks !== false && !state.owned[c.id] &&
          cardUnlocked(state, c);
      });
      if (missing.length) {
        var card = missing[Math.floor(rng() * missing.length)];
        grantCard(state, card.id);
        return 'Carta nueva: ' + card.name;
      }
      var frag = CRAFT_COST[reward.rarity];
      state.fragments = (state.fragments || 0) + frag;
      return '+' + frag + ' fragmentos (ya tenías todas)';
    }
    if (reward.type === 'legend') {
      var legend = nextLegendCard(state);
      if (legend) { grantCard(state, legend.id); return 'Leyenda Dorada: ' + legend.name; }
      state.coins += 1500; return '+1.500 monedas (Leyendas completas)';
    }
    if (reward.type === 'title') {
      if (!state.titles) state.titles = {};
      state.titles[reward.id] = true;
      if (!state.equippedTitle) state.equippedTitle = reward.id;
      return 'Título «' + TITLE_BY_ID[reward.id].name + '»';
    }
    if (reward.type === 'cosmetic') {
      if (!state.cosmetics) state.cosmetics = {};
      state.cosmetics[reward.id] = true;
      return reward.label;
    }
    return reward.label;
  }
  /* Cobra una recompensa concreta si el nivel está alcanzado y sin cobrar. */
  function claimPassReward(state, level, track, rng) {
    if (!state.pass) return { ok: false };
    if (track === 'premium' && !state.pass.premium) return { ok: false, reason: 'premium' };
    if (level < 1 || level > PASS_LEVELS) return { ok: false };
    if (passLevel(state.pass.xp) < level) return { ok: false, reason: 'level' };
    var claimed = track === 'premium' ? state.pass.claimedPremium : state.pass.claimedFree;
    if (claimed[level]) return { ok: false, reason: 'claimed' };
    claimed[level] = true;
    var text = applyPassReward(state, passReward(level, track), rng);
    return { ok: true, text: text };
  }
  function passClaimable(state) {
    if (!state.pass) return 0;
    var lvl = passLevel(state.pass.xp), n = 0;
    for (var i = 1; i <= lvl; i++) {
      if (!state.pass.claimedFree[i]) n += 1;
      if (state.pass.premium && !state.pass.claimedPremium[i]) n += 1;
    }
    return n;
  }
  function claimAllPassRewards(state, rng) {
    var texts = [];
    if (!state.pass) return texts;
    var lvl = passLevel(state.pass.xp);
    for (var i = 1; i <= lvl; i++) {
      ['free', 'premium'].forEach(function (track) {
        var r = claimPassReward(state, i, track, rng);
        if (r.ok) texts.push('Nivel ' + i + (track === 'premium' ? ' premium' : '') + ': ' + r.text);
      });
    }
    return texts;
  }
  function buyPremiumPass(state) {
    if (!state.pass || state.pass.premium) return { ok: false };
    if (state.coins < PASS_PREMIUM_COST) return { ok: false, reason: 'coins', cost: PASS_PREMIUM_COST };
    state.coins -= PASS_PREMIUM_COST;
    state.pass.premium = true;
    return { ok: true, cost: PASS_PREMIUM_COST };
  }
  /* Misiones semanales del pase: 3 fijas por semana, dan XP al cobrarlas. */
  var PASS_WEEKLY_POOL = [
    { id: 'pw-matches', text: 'Juega 8 partidos', metric: 'matches', goal: 8 },
    { id: 'pw-wins', text: 'Gana 4 partidos', metric: 'wins', goal: 4 },
    { id: 'pw-packs', text: 'Abre 3 sobres', metric: 'packs', goal: 3 },
    { id: 'pw-big', text: 'Lanza más de 55 m dos veces', metric: 'big55', goal: 2 },
    { id: 'pw-event', text: 'Gana 2 partidos del evento', metric: 'eventWins', goal: 2 }
  ];
  function passWeeklyMissions(week) {
    var seed = 0;
    for (var i = 0; i < week.length; i++) seed = (seed * 37 + week.charCodeAt(i)) >>> 0;
    var pool = PASS_WEEKLY_POOL.slice(), out = [];
    for (var j = 0; j < 3 && pool.length; j++) {
      seed = (seed * 1103515245 + 12345) >>> 0;
      out.push(pool.splice(seed % pool.length, 1)[0]);
    }
    return out;
  }
  /* Deja el pase en el mes actual. Si cambió el mes, cobra automáticamente
     lo ganado sin cobrar de la temporada anterior y deja el resumen en
     state.passSummary para enseñarlo (nada se pierde en silencio). */
  function ensurePass(state, date) {
    var season = seasonOf(date);
    if (!state.pass) { state.pass = newPass(season.id); return { rolled: false, summary: null }; }
    if (state.pass.season === season.id) return { rolled: false, summary: null };
    var oldLevel = passLevel(state.pass.xp);
    var texts = claimAllPassRewards(state);
    state.bestPassLevel = Math.max(state.bestPassLevel || 0, oldLevel);
    var summary = { season: state.pass.season, level: oldLevel, rewards: texts };
    state.passSummary = summary;
    state.pass = newPass(season.id);
    return { rolled: true, summary: summary };
  }
  function addPassXp(state, amount, date) {
    ensurePass(state, date);
    var before = passLevel(state.pass.xp);
    state.pass.xp += Math.max(0, Math.floor(amount) || 0);
    var after = passLevel(state.pass.xp);
    state.bestPassLevel = Math.max(state.bestPassLevel || 0, after);
    return { levelBefore: before, levelAfter: after, xp: state.pass.xp };
  }
  /* Registra actividad: XP del pase + progreso de misiones semanales. */
  function recordPassActivity(state, metric, amount, date) {
    ensurePass(state, date);
    var wk = weekKey(date);
    if (state.pass.week !== wk) {
      state.pass.week = wk; state.pass.weekly = {}; state.pass.weeklyClaimed = {};
    }
    state.pass.weekly[metric] = (state.pass.weekly[metric] || 0) + (amount || 1);
    var xp = 0;
    if (metric === 'matches') xp += PASS_XP.match;
    if (metric === 'wins') xp += PASS_XP.win;
    if (metric === 'eventWins') xp += PASS_XP.eventWin;
    if (metric === 'packs') xp += PASS_XP.pack;
    if (metric === 'missions') xp += PASS_XP.mission;
    if (metric === 'daily') xp += PASS_XP.daily;
    return xp ? addPassXp(state, xp, date) : { levelBefore: passLevel(state.pass.xp),
      levelAfter: passLevel(state.pass.xp), xp: state.pass.xp };
  }
  function claimPassWeekly(state, missionId, date) {
    ensurePass(state, date);
    var wk = weekKey(date);
    if (state.pass.week !== wk) {
      state.pass.week = wk; state.pass.weekly = {}; state.pass.weeklyClaimed = {};
    }
    var m = passWeeklyMissions(wk).filter(function (x) { return x.id === missionId; })[0];
    if (!m || state.pass.weeklyClaimed[m.id]) return { ok: false };
    if ((state.pass.weekly[m.metric] || 0) < m.goal) return { ok: false, reason: 'progress' };
    state.pass.weeklyClaimed[m.id] = true;
    var r = addPassXp(state, PASS_XP.weeklyMission, date);
    return { ok: true, xp: PASS_XP.weeklyMission, levelAfter: r.levelAfter };
  }


  /* ---------------- Flujo de lanzamiento y watchdog (v2.5) ----------------
     Máquina de estados pura del tiro. El fallo que reportó Víctor: a veces
     el juego se quedaba pillado en la suelta y había que abandonar. La
     causa: el vuelo dependía solo de requestAnimationFrame (que el móvil
     pausa al apagar pantalla, cambiar de app o con una notificación) y de
     una cadena de setTimeout sin red; si el callback del vuelo no llegaba
     o lanzaba un error, `animating` quedaba activo y el botón deshabilitado
     para siempre. Aquí vive la decisión pura de recuperación: dado el
     estado del flujo y la hora, qué debe hacer el watchdog. La interfaz
     pone los temporizadores; esta función decide y se prueba en Node. */
  var THROW_PHASES = ['power', 'angle', 'stability', 'flight', 'rival', 'done'];
  function nextThrowPhase(phase) {
    var i = THROW_PHASES.indexOf(phase);
    if (i < 0 || i >= THROW_PHASES.length - 1) return 'done';
    return THROW_PHASES[i + 1];
  }
  /* Plazos máximos por estado animado (ms). Pasado el plazo sin avanzar,
     el watchdog recupera: completa el vuelo, fuerza el turno del rival o
     rearma el botón. Los estados de habilidad (power/angle/stability)
     nunca caducan: el jugador puede pensar lo que quiera. */
  var THROW_DEADLINES = { flight: 6000, rival: 6000 };
  function throwWatchdog(flow, nowMs) {
    if (!flow || flow.finished) return 'none';
    var phase = flow.phase;
    if (phase === 'power' || phase === 'angle' || phase === 'stability') {
      /* Botón deshabilitado o animando en fase de habilidad = atasco. */
      return (flow.animating || flow.buttonDisabled) ? 'rearm-button' : 'none';
    }
    if (phase === 'flight' || phase === 'rival') {
      var since = isFinite(flow.phaseSince) ? flow.phaseSince : 0;
      var limit = THROW_DEADLINES[phase] || 6000;
      if (nowMs - since >= limit) return phase === 'flight' ? 'complete-flight' : 'complete-rival';
      return 'none';
    }
    return 'none';
  }


  /* ---------------- Gesto de lanzamiento 3D (v2.7) ----------------
     Jugabilidad distinta a pantalla completa: 1) carrera tocando rápido y
     con ritmo, 2) apuntar arrastrando en la escena 3D, 3) suelta con un
     deslizamiento hacia arriba. Estas funciones puras traducen el gesto a
     los mismos power/angle/stability de simulateThrow, calibradas para que
     un buen gesto dé lo mismo que un buen tiro del sistema anterior
     (potencia ~0,8, suelta ~0,9) y pasarse de ritmo arriesgue la línea. */
  function runPower(tapTimesMs, windowMs) {
    var taps = Array.isArray(tapTimesMs)
      ? tapTimesMs.filter(function (t) { return typeof t === 'number' && isFinite(t); }).slice().sort(function (a, b) { return a - b; })
      : [];
    if (!taps.length) return { power: 0.3, taps: 0, rhythm: 0 };
    var intervals = [];
    for (var i = 1; i < taps.length; i++) intervals.push(taps[i] - taps[i - 1]);
    var rhythm = 0;
    if (intervals.length >= 3) {
      var mean = intervals.reduce(function (a, b) { return a + b; }, 0) / intervals.length;
      var variance = intervals.reduce(function (a, b) { return a + (b - mean) * (b - mean); }, 0) / intervals.length;
      var cv = mean > 0 ? Math.sqrt(variance) / mean : 1;
      rhythm = Math.max(0, Math.min(1, 1 - cv * 1.6));
    }
    /* 15 toques con ritmo en la ventana = potencia ~0,81 (zona verde);
       20+ = >0,95 y riesgo de pisar la línea, como cargar de más antes. */
    var power = clamp01(0.30 + taps.length * 0.03 + rhythm * 0.07);
    return { power: Math.round(power * 1000) / 1000, taps: taps.length,
      rhythm: Math.round(rhythm * 100) / 100 };
  }
  /* Arrastrar en la escena: dy hacia arriba sube el ángulo, dx desvía la
     puntería lateral (grados). Todo acotado a rangos jugables. */
  function aimFromDrag(startAngle, startOffset, dxPx, dyPx) {
    var angle = (isFinite(startAngle) ? startAngle : 38) - (isFinite(dyPx) ? dyPx : 0) * 0.09;
    var offset = (isFinite(startOffset) ? startOffset : 0) + (isFinite(dxPx) ? dxPx : 0) * 0.03;
    return {
      angle: Math.round(Math.max(20, Math.min(52, angle)) * 10) / 10,
      offset: Math.round(Math.max(-12, Math.min(12, offset)) * 10) / 10
    };
  }
  /* Deslizamiento de suelta: velocidad (px/ms) y rectitud 0..1. Un gesto
     rápido y recto da suelta limpia; torcido o lento, inestable. La
     desviación lateral al apuntar también resta. */
  function swipeStability(velocityPxMs, straightness, aimOffsetDeg) {
    var v = isFinite(velocityPxMs) ? Math.max(0, velocityPxMs) : 0;
    var straight = clamp01(straightness == null ? 0.7 : straightness);
    var speed = clamp01((v - 0.3) / 1.7);
    var offsetPenalty = Math.min(0.25, Math.abs(isFinite(aimOffsetDeg) ? aimOffsetDeg : 0) * 0.02);
    return Math.round(clamp01(0.35 + 0.65 * (0.55 * speed + 0.45 * straight) - offsetPenalty) * 1000) / 1000;
  }
  /* Gesto completo -> entrada de simulateThrow (sin estadísticas). */
  function gestureThrow(g) {
    g = g || {};
    var run = runPower(g.tapTimesMs, g.windowMs);
    return {
      power: run.power, taps: run.taps, rhythm: run.rhythm,
      angle: Math.max(20, Math.min(52, isFinite(g.angle) ? g.angle : 38)),
      stability: swipeStability(g.swipeVelocity, g.swipeStraightness, g.aimOffset)
    };
  }


  /* ---------------- Técnica realista por fases (v2.9) ----------------
     Como un lanzamiento de verdad: 1) carrera de frente (ritmo),
     2) pasos cruzados (cuerpo de lado, jabalina atrás: toques
     alternando lados sin perder velocidad), 3) penúltimo paso y
     bloqueo (tocar en la ventana verde), 4) apuntar la altura según
     el viento y 5) suelta deslizando. Cada fase da una calidad 0..1
     con efecto real: la carrera manda en la velocidad, el cruce en
     conservarla y en el ángulo de ataque (punta orientada), y el
     bloqueo en transferir sin pisar la línea. */
  var TECH_PHASES = ['frente', 'cruce', 'bloqueo', 'apunta', 'suelta'];
  function rhythmQuality(tapTimesMs) {
    var taps = Array.isArray(tapTimesMs)
      ? tapTimesMs.filter(function (t) { return isFinite(t); }).slice().sort(function (a, b) { return a - b; }) : [];
    if (taps.length < 3) return 0;
    var intervals = [];
    for (var i = 1; i < taps.length; i++) intervals.push(taps[i] - taps[i - 1]);
    var mean = intervals.reduce(function (a, b) { return a + b; }, 0) / intervals.length;
    if (!(mean > 0)) return 0;
    var variance = intervals.reduce(function (a, b) { return a + (b - mean) * (b - mean); }, 0) / intervals.length;
    return clamp01(1 - Math.sqrt(variance) / mean * 1.7);
  }
  /* Carrera de frente: velocidad con ritmo. ~9 toques buenos en la
     ventana; pasarse de toques descontrola y arriesga la línea. */
  function frontRunQuality(tapTimesMs) {
    var taps = Array.isArray(tapTimesMs) ? tapTimesMs.length : 0;
    var rhythm = rhythmQuality(tapTimesMs);
    var speed = clamp01(taps / 10);
    var over = Math.max(0, taps - 13) * 0.05;
    return { quality: clamp01(0.18 + speed * 0.62 + rhythm * 0.2 - over),
      taps: taps, rhythm: Math.round(rhythm * 100) / 100 };
  }
  /* Pasos cruzados: alternar izquierda/derecha manteniendo el ritmo.
     sides: array de -1/+1 por toque. Repetir lado = tropezón técnico. */
  function crossoverQuality(tapTimesMs, sides) {
    var taps = Array.isArray(tapTimesMs) ? tapTimesMs : [];
    var sd = Array.isArray(sides) ? sides : [];
    var alternations = 0, pairs = 0;
    for (var i = 1; i < Math.min(taps.length, sd.length); i++) {
      pairs++; if (sd[i] !== sd[i - 1]) alternations++;
    }
    var alt = pairs ? alternations / pairs : 0;
    var rhythm = rhythmQuality(taps);
    var count = clamp01(taps.length / 6);
    return { quality: clamp01(0.12 + alt * 0.5 + rhythm * 0.23 + count * 0.15),
      taps: taps.length, alternation: Math.round(alt * 100) / 100,
      rhythm: Math.round(rhythm * 100) / 100 };
  }
  /* Bloqueo: timing 0..1 de la aguja; la ventana buena es 0,62–0,82.
     Antes = frenas la carrera; después = te comes la línea. */
  function blockQuality(timing) {
    var t = clamp01(timing);
    var q = t >= 0.62 && t <= 0.82 ? 1 - Math.abs(t - 0.72) * 0.8
      : Math.max(0, 1 - Math.min(Math.abs(t - 0.62), Math.abs(t - 0.82)) * 2.4);
    return { quality: clamp01(q), timing: Math.round(t * 100) / 100,
      late: t > 0.82, early: t < 0.62 };
  }
  /* Técnica completa -> potencia, ataque, estabilidad extra y riesgo.
     Calibrada para que una técnica buena dé la potencia de antes
     (~0,82–0,9) y una perfecta se acerque a 0,97 sin regalarla. */
  function techniqueThrow(input) {
    input = input || {};
    var front = frontRunQuality(input.frontTaps);
    var cross = crossoverQuality(input.crossTaps, input.crossSides);
    var block = blockQuality(input.blockTiming);
    var power = clamp01(0.34 + front.quality * 0.34 + cross.quality * 0.17 + block.quality * 0.13);
    /* Cruce y bloqueo buenos dejan la punta bien orientada (ataque
       positivo que el viento en contra convierte en sustentación);
       mal cruce = punta caída y el viento hunde. */
    var attack = Math.round((-4 + cross.quality * 7 + block.quality * 3) * 10) / 10;
    var foulRisk = clamp01((block.late ? (block.timing - 0.82) * 1.6 : 0) +
      Math.max(0, front.taps - 13) * 0.03 + (power > 0.94 ? (power - 0.94) * 2 : 0));
    return { power: Math.round(power * 1000) / 1000, attack: attack,
      foulRisk: Math.round(foulRisk * 1000) / 1000,
      front: front, cross: cross, block: block,
      score: Math.round((front.quality * 0.4 + cross.quality * 0.35 + block.quality * 0.25) * 100) };
  }
  /* Ángulo que conviene según el viento: en contra, más altura para
     que el aire la suba; a favor, más bajo y rápido. */
  function windIdealAngle(wind) {
    var w = isFinite(wind) ? Math.max(-6, Math.min(6, wind)) : 0;
    return Math.round(Math.max(33, Math.min(44, 38.5 - w * 1.05)) * 10) / 10;
  }
  function windAdvice(wind) {
    var w = isFinite(wind) ? wind : 0;
    if (w <= -1.2) return { ideal: windIdealAngle(w),
      text: 'Viento en contra: busca altura (' + Math.round(windIdealAngle(w)) +
        '°) con la punta bien puesta y el viento te la sube.' };
    if (w >= 1.2) return { ideal: windIdealAngle(w),
      text: 'Viento a favor: trayectoria más baja y rápida (' +
        Math.round(windIdealAngle(w)) + '°), que el aire no te la sostiene.' };
    return { ideal: windIdealAngle(w),
      text: 'Calma: tu ángulo de siempre, unos ' + Math.round(windIdealAngle(w)) + '°.' };
  }
  /* Comentario de entrenador por fases tras el tiro. */
  function coachFeedback(tech, result, wind) {
    var lines = [];
    if (!tech) return lines;
    lines.push(tech.front.quality >= 0.8 ? 'Carrera de frente rápida y con ritmo.'
      : tech.front.quality >= 0.55 ? 'Carrera correcta; busca más ritmo de frente.'
      : 'Carrera floja: toca con ritmo constante, sin acelerones.');
    lines.push(tech.cross.quality >= 0.8 ? 'Cruce limpio, jabalina atrás y sin perder velocidad.'
      : tech.cross.quality >= 0.55 ? 'Cruce aceptable; alterna lados sin frenarte.'
      : 'Cruce desordenado: alterna izquierda-derecha y deja la jabalina atrás.');
    lines.push(tech.block.quality >= 0.85 ? 'Bloqueo en su sitio, transferencia perfecta.'
      : tech.block.late ? 'Bloqueo tarde: casi te comes la línea.'
      : tech.block.early ? 'Bloqueo pronto: frenaste la carrera.'
      : 'Bloqueo mejorable: clava la pierna contraria en la ventana verde.');
    if (result && isFinite(result.windDelta) && Math.abs(result.windDelta) >= 0.15) {
      lines.push(result.windDelta > 0
        ? 'El viento te ha sumado ' + Math.abs(result.windDelta).toFixed(2).replace('.', ',') + ' m.'
        : 'El viento te ha restado ' + Math.abs(result.windDelta).toFixed(2).replace('.', ',') + ' m' +
          (wind < -1.2 ? ': con más altura te la habría subido.' : '.'));
    }
    if (result && result.apex) {
      lines.push('Altura máxima: ' + String(result.apex).replace('.', ',') + ' m.');
    }
    return lines;
  }
  /* Equipamiento visible del personaje según cartas equipadas: colores
     y rareza por parte para dibujarlo en inicio, VS y partido. */
  function athleteLook(state) {
    var look = {};
    SLOTS.forEach(function (slot) {
      var card = CARD_BY_ID[state && state.equipped ? state.equipped[slot.id] : null];
      look[slot.id] = card ? {
        name: card.name, rarity: card.rarity, setId: card.set,
        color: card.edition === 'dorada' ? '#ffd24a' : RARITIES[card.rarity].color,
        level: (state.owned[card.id] || {}).level || 1
      } : { name: '', rarity: 0, setId: 'origen', color: '#9aa7c7', level: 1 };
    });
    var syn = state ? synergyFor(state) : { setId: null, count: 0, pct: 0 };
    look.setId = syn.setId; look.setCount = syn.count;
    look.jersey = syn.setId && SET_BY_ID[syn.setId] ? SET_BY_ID[syn.setId].color : '#1f6feb';
    return look;
  }

  /* ---------------- Copia de seguridad ---------------- */
  function exportBackup(state) {
    return JSON.stringify({ app: 'javelin-forge', version: '2.9', exportedAt: new Date().toISOString(), data: state }, null, 2);
  }
  function importBackup(text) {
    var parsed;
    try { parsed = JSON.parse(text); } catch (e) { return { ok: false, error: 'El archivo no es un JSON válido.' }; }
    var data = parsed && parsed.data ? parsed.data : parsed;
    if (!data || typeof data !== 'object' || (!data.owned && !data.coins && !data.equipped)) {
      return { ok: false, error: 'Esa copia no parece de Javelin Forge.' };
    }
    return { ok: true, state: sanitizeState(data) };
  }

  var api = {
    RARITIES: RARITIES, SLOTS: SLOTS, STATS: STATS, STAT_NAMES: STAT_NAMES,
    SETS: SETS, SET_BY_ID: SET_BY_ID, SYNERGY_PCT: SYNERGY_PCT, synergyFor: synergyFor,
    CARDS: CARDS, CARD_BY_ID: CARD_BY_ID, MAX_LEVEL: MAX_LEVEL,
    copiesForLevel: copiesForLevel, upgradeCost: upgradeCost,
    cardStatsAt: cardStatsAt, cardPowerAt: cardPowerAt,
    SAVE_KEY: SAVE_KEY, defaultState: defaultState, sanitizeState: sanitizeState,
    teamStats: teamStats, equippedRarity: equippedRarity,
    simulateThrow: simulateThrow, throwGrade: throwGrade, clamp01: clamp01,
    matchFlowNext: matchFlowNext, canQuitMatch: canQuitMatch,
    matchResultActions: matchResultActions, matchSummary: matchSummary,
    throwCommentary: throwCommentary, leagueProgress: leagueProgress,
    pityProgress: pityProgress,
    PACKS: PACKS, rollRarity: rollRarity, openPack: openPack, applyCards: applyCards,
    PITY_EPIC: PITY_EPIC, PITY_LEGENDARY: PITY_LEGENDARY, PITY_MYTHIC: PITY_MYTHIC, openPackWithPity: openPackWithPity,
    RIVAL_STYLES: RIVAL_STYLES, MODES: MODES, modeById: modeById,
    dianaTarget: dianaTarget, dianaScore: dianaScore, windForMode: windForMode,
    dailyChallenge: dailyChallenge,
    canUpgrade: canUpgrade, upgradeCard: upgradeCard, sellValue: sellValue,
    COPIES_FOR_LEVEL: COPIES_FOR_LEVEL, upgradeProgress: upgradeProgress,
    readyToUpgrade: readyToUpgrade, UNLOCK_BY_INDEX: UNLOCK_BY_INDEX,
    currentArena: currentArena, cardUnlocked: cardUnlocked,
    cardsUnlockedAt: cardsUnlockedAt, packPool: packPool, trophyDelta: trophyDelta,
    grantCard: grantCard, nextLegendCard: nextLegendCard, toggleFavorite: toggleFavorite,
    setAlbum: setAlbum, setsCompleted: setsCompleted, claimSetReward: claimSetReward,
    filterCards: filterCards,
    DIVISIONS: DIVISIONS, makeRival: makeRival, aiThrow: aiThrow,
    trophiesForDivision: trophiesForDivision, divisionForTrophies: divisionForTrophies,
    MISSION_POOL: MISSION_POOL, dayKey: dayKey, missionsForDay: missionsForDay,
    collectionProgress: collectionProgress, bestOwnedForSlot: bestOwnedForSlot,
    autoEquip: autoEquip, compareCard: compareCard,
    ACHIEVEMENTS: ACHIEVEMENTS, achievementValue: achievementValue,
    checkAchievements: checkAchievements,
    HISTORY_MAX: HISTORY_MAX, recordMatch: recordMatch, personalStats: personalStats,
    dayDiff: dayDiff, claimDailyStreak: claimDailyStreak,
    weekKey: weekKey, WEEKLY_EVENTS: WEEKLY_EVENTS, EVENT_GOAL_WINS: EVENT_GOAL_WINS,
    weeklyEvent: weeklyEvent, ensureEventState: ensureEventState,
    recordEventResult: recordEventResult, claimEventReward: claimEventReward,
    DIVISION_TROPHIES: DIVISION_TROPHIES, PRESTIGE_STEP: PRESTIGE_STEP,
    prestigeForTrophies: prestigeForTrophies, nextPrestigeAt: nextPrestigeAt,
    VENUES: VENUES, venueById: venueById, venueUnlocked: venueUnlocked,
    unlockedVenues: unlockedVenues, recommendedVenue: recommendedVenue,
    currentVenue: currentVenue, venueWind: venueWind,
    FRAGMENTS_PER_COPY: FRAGMENTS_PER_COPY, CRAFT_COST: CRAFT_COST,
    craftCost: craftCost, canCraft: canCraft, craftCard: craftCard, sellCopies: sellCopies,
    TITLES: TITLES, TITLE_BY_ID: TITLE_BY_ID,
    PASS_LEVELS: PASS_LEVELS, PASS_PREMIUM_COST: PASS_PREMIUM_COST, PASS_XP: PASS_XP,
    PASS_XP_TOTAL: PASS_XP_TOTAL, passXpForLevel: passXpForLevel, passLevel: passLevel,
    passProgress: passProgress, seasonOf: seasonOf, passReward: passReward,
    newPass: newPass, sanitizePass: sanitizePass, applyPassReward: applyPassReward,
    claimPassReward: claimPassReward, passClaimable: passClaimable,
    claimAllPassRewards: claimAllPassRewards, buyPremiumPass: buyPremiumPass,
    PASS_WEEKLY_POOL: PASS_WEEKLY_POOL, passWeeklyMissions: passWeeklyMissions,
    ensurePass: ensurePass, addPassXp: addPassXp,
    recordPassActivity: recordPassActivity, claimPassWeekly: claimPassWeekly,
    THROW_PHASES: THROW_PHASES, THROW_DEADLINES: THROW_DEADLINES,
    nextThrowPhase: nextThrowPhase, throwWatchdog: throwWatchdog,
    runPower: runPower, aimFromDrag: aimFromDrag,
    TECH_PHASES: TECH_PHASES, rhythmQuality: rhythmQuality,
    frontRunQuality: frontRunQuality, crossoverQuality: crossoverQuality,
    blockQuality: blockQuality, techniqueThrow: techniqueThrow,
    windIdealAngle: windIdealAngle, windAdvice: windAdvice,
    coachFeedback: coachFeedback, athleteLook: athleteLook,
    swipeStability: swipeStability, gestureThrow: gestureThrow,
    exportBackup: exportBackup, importBackup: importBackup
  };
  global.JF = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
