/* Javelin Forge v7.5 · lógica pura del juego (sin DOM).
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
    { id: 'zapatillas', name: 'Zapatillas', icon: 'zapatillas', desc: 'Carrera de aproximación: velocidad y ritmo antes del bloqueo.' },
    /* v5.7: la persona también se equipa. Tres partes del cuerpo con
       estadísticas modestas (la jabalina sigue mandando) para que la
       curva larga y el techo no se rompan al añadirlas. */
    { id: 'camiseta',   name: 'Camiseta',   icon: 'camiseta', desc: 'La camiseta de competición: ligera, aero y con tus colores.' },
    { id: 'faja',       name: 'Faja',       icon: 'faja', desc: 'Faja lumbar: tronco firme para transferir sin perder la línea.' },
    { id: 'codera',     name: 'Codera',     icon: 'codera', desc: 'Codera del brazo de lanzar: codo protegido y latigazo limpio.' }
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
    ],
    /* Camisetas (v5.7): cada una con su color propio en el personaje.
       Estadísticas modestas: aero y precisión, sin inflar la potencia. */
    camiseta: [
      ['Camiseta del barrio', 0, 1, 1, 1, 0, 1], ['Camiseta de entrenamiento', 0, 1, 2, 1, 0, 1],
      ['Camiseta transpirable', 1, 2, 2, 3, 1, 1], ['Camiseta de club', 1, 2, 3, 3, 1, 2],
      ['Camiseta aerodinámica', 2, 3, 4, 6, 2, 2], ['Camiseta de final', 2, 4, 4, 6, 2, 3],
      ['Camiseta del campeón', 3, 5, 6, 9, 3, 4], ['Camiseta de la selección', 3, 6, 6, 9, 4, 4],
      ['Camiseta del Olimpo', 4, 8, 8, 13, 5, 5],
      ['Camiseta de algodón', 0, 1, 1, 2, 1, 1], ['Camiseta sin mangas', 1, 3, 2, 3, 1, 1],
      ['Camiseta compresiva', 1, 2, 3, 4, 1, 2], ['Camiseta de carbono', 2, 4, 4, 7, 3, 2],
      ['Camiseta del récord', 3, 6, 7, 10, 4, 4], ['Camiseta de Atenea', 4, 7, 9, 13, 6, 5]
    ],
    /* Faja lumbar (v5.7): control y algo de potencia de tronco. */
    faja: [
      ['Faja sencilla', 0, 2, 1, 0, 0, 2], ['Faja de neopreno', 0, 2, 1, 0, 0, 3],
      ['Faja reforzada', 1, 3, 2, 0, 1, 4], ['Faja de competición', 1, 4, 2, 0, 1, 4],
      ['Faja de carbono', 2, 5, 3, 1, 1, 6], ['Faja del levantador', 2, 6, 2, 1, 1, 6],
      ['Faja del campeón', 3, 8, 4, 1, 2, 9], ['Faja de titán', 3, 9, 4, 2, 2, 9],
      ['Faja de Atlas', 4, 12, 6, 2, 3, 13],
      ['Faja elástica', 0, 1, 2, 0, 1, 2], ['Faja ancha', 1, 4, 1, 0, 0, 5],
      ['Faja térmica', 1, 3, 3, 0, 1, 4], ['Faja de grafeno', 2, 6, 3, 1, 2, 7],
      ['Faja del récord', 3, 8, 5, 2, 2, 10], ['Faja de Hércules', 4, 11, 7, 3, 3, 13]
    ],
    /* Codera (v5.7): precisión y control del latigazo final. */
    codera: [
      ['Codera sencilla', 0, 1, 2, 0, 0, 2], ['Codera de tela', 0, 1, 2, 0, 1, 2],
      ['Codera acolchada', 1, 2, 4, 0, 1, 3], ['Codera compresiva', 1, 2, 4, 1, 1, 4],
      ['Codera profesional', 2, 3, 6, 1, 2, 5], ['Codera de precisión', 2, 3, 7, 1, 2, 6],
      ['Codera del francotirador', 3, 5, 10, 2, 3, 8], ['Codera del campeón', 3, 5, 11, 2, 3, 8],
      ['Codera de Apolo', 4, 7, 15, 3, 4, 11],
      ['Codera elástica', 0, 1, 3, 0, 1, 1], ['Codera ventilada', 1, 2, 4, 1, 2, 3],
      ['Codera de silicona', 1, 2, 5, 0, 1, 4], ['Codera de competición', 2, 4, 7, 1, 2, 6],
      ['Codera del récord', 3, 5, 11, 2, 4, 8], ['Codera de Zeus', 4, 6, 16, 4, 5, 11]
    ]
  };
  /* Color propio de cada camiseta/faja/codera por posición en el
     catálogo: equiparlas tiñe al personaje, no solo suma números. */
  /* Color propio por carta en las 10 partes (v6.3): antes solo
     camiseta/faja/codera lo tenían y las demás se distinguían solo
     por la rareza. Determinista por posición, sin tocar números. */
  var BODY_COLORS = {
    punta: ['#c0c8d4', '#8d99ae', '#d5d8dc', '#aeb8c6', '#f2f5ff', '#7f8c9b',
      '#ffd24a', '#c9a24a', '#e8b48c', '#9fb3c8', '#ff8a3d', '#b06bff',
      '#4aa8ff', '#ff4d6d', '#ffd24a'],
    asta: ['#8a5a3b', '#6e452a', '#4d5656', '#232c52', '#117a65', '#1a5276',
      '#b9770e', '#7d3c98', '#101a4a', '#2e4053', '#c0392b', '#3ddc97',
      '#ffb02e', '#ff4d6d', '#ffd24a'],
    encordado: ['#2b2118', '#5a3a1e', '#17204a', '#e63950', '#f2f5ff', '#232c52',
      '#ffd24a', '#101a4a', '#c8102e', '#4aa8ff', '#3ddc97', '#b06bff',
      '#ff8a3d', '#ff4d6d', '#ffd24a'],
    cola: ['#9fb3c8', '#4aa8ff', '#3ddc97', '#ffb02e', '#e63950', '#b06bff',
      '#ffd24a', '#f2f5ff', '#ff8a3d', '#117a65', '#c8102e', '#232c52',
      '#ff4d6d', '#7d3c98', '#ffd24a'],
    botas: ['#e63950', '#4aa8ff', '#ffd24a', '#f2f5ff', '#117a65', '#ffb02e',
      '#ffd24a', '#c8102e', '#4aa8ff', '#2b2118', '#ff8a3d', '#b06bff',
      '#3ddc97', '#ff4d6d', '#ffd24a'],
    guante: ['#ffd24a', '#e63950', '#4aa8ff', '#232c52', '#ffb02e', '#117a65',
      '#ffd24a', '#101a4a', '#c8102e', '#4aa8ff', '#ff8a3d', '#b06bff',
      '#3ddc97', '#ff4d6d', '#ffd24a'],
    zapatillas: ['#f2f5ff', '#3ddc97', '#4aa8ff', '#ffb02e', '#e63950', '#232c52',
      '#ffd24a', '#ff8a3d', '#101a4a', '#b06bff', '#c8102e', '#117a65',
      '#ff4d6d', '#7d3c98', '#ffd24a'],
    camiseta: ['#3ddc97', '#f2f5ff', '#4aa8ff', '#e63950', '#17204a', '#ffb02e',
      '#ffd24a', '#c8102e', '#ff4d6d', '#9fb3c8', '#ff8a3d', '#232c52',
      '#101a4a', '#b06bff', '#ffd24a'],
    faja: ['#e63950', '#ff8a3d', '#ffd24a', '#3ddc97', '#4aa8ff', '#b06bff',
      '#ffd24a', '#ff4d6d', '#c9a24a', '#4aa8ff', '#e63950', '#ff8a3d',
      '#3ddc97', '#b06bff', '#ffd24a'],
    codera: ['#ff8a3d', '#4aa8ff', '#ffd24a', '#e63950', '#3ddc97', '#b06bff',
      '#ffb02e', '#ffd24a', '#ff4d6d', '#3ddc97', '#f2f5ff', '#101a4a',
      '#b06bff', '#ffd24a', '#ffd24a']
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
        color: BODY_COLORS[slot.id] ? BODY_COLORS[slot.id][i] : null,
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
    zapatillas: [22, 10, 5, 5, 12],
    camiseta: [7, 8, 12, 5, 5], faja: [11, 6, 2, 3, 12], codera: [6, 14, 3, 4, 10]
  };
  SLOTS.forEach(function (slot) {
    var st = LEGEND_STATS[slot.id];
    var card = {
      id: 'leyenda-' + slot.id, slot: slot.id,
      name: slot.name + ' Leyenda Dorada', rarity: 4,
      kind: slot.id === 'zapatillas' ? 'Placa de carbono' : null,
      color: BODY_COLORS[slot.id] ? '#ffd24a' : null,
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
  function rarityOf(card) {
    var r = card && isFinite(card.rarity) ? Math.round(card.rarity) : 0;
    return RARITIES[Math.max(0, Math.min(RARITIES.length - 1, r))];
  }
  function upgradeCost(card, level) {
    var lvl = isFinite(level) ? Math.max(1, Math.min(MAX_LEVEL, level)) : 1;
    return Math.round(60 * rarityOf(card).mult * Math.pow(lvl, 1.35));
  }
  function cardStatsAt(card, level) {
    var lvl = isFinite(level) ? Math.max(1, Math.min(MAX_LEVEL, level)) : 1;
    var f = 1 + (lvl - 1) * 0.18;
    var stats = card && card.stats && typeof card.stats === 'object' ? card.stats : {};
    var out = {};
    STATS.forEach(function (k) {
      out[k] = Math.round((isFinite(stats[k]) ? Number(stats[k]) : 0) * f * 10) / 10;
    });
    return out;
  }
  function cardPowerAt(card, level) {
    var s = cardStatsAt(card, level);
    return Math.round(STATS.reduce(function (a, k) { return a + s[k]; }, 0));
  }

  /* Aspecto del personaje (v5.7): físico, tono de piel, pelo y color
     de equipación, elegidos en el vestuario y guardados en el perfil.
     Solo cambia cómo se ve la persona: ni una estadística. */
  var APPEARANCE = {
    builds: [
      { id: 'ligero', name: 'Ligero', width: 0.82, height: 0.97 },
      { id: 'atletico', name: 'Atlético', width: 1, height: 1 },
      { id: 'fuerte', name: 'Fuerte', width: 1.22, height: 1.02 }
    ],
    skins: [
      { id: 'clara', name: 'Clara', skin: '#f0c297', dark: '#d9a878' },
      { id: 'media', name: 'Media', skin: '#c98a5e', dark: '#b57a50' },
      { id: 'morena', name: 'Morena', skin: '#9c6642', dark: '#83552f' },
      { id: 'oscura', name: 'Oscura', skin: '#6e4525', dark: '#59371d' }
    ],
    hairStyles: [
      { id: 'corto', name: 'Corto' }, { id: 'cresta', name: 'Cresta' },
      { id: 'coleta', name: 'Coleta' }, { id: 'rapado', name: 'Rapado' }
    ],
    hairColors: ['#2b2118', '#14100c', '#6b4423', '#c9a24a', '#e8e4da', '#c8102e', '#4aa8ff'],
    kitColors: ['', '#1f6feb', '#e63950', '#3ddc97', '#ffb02e', '#b06bff', '#101a4a', '#f2f5ff']
  };
  function defaultAppearance() {
    return { build: 'atletico', skin: 'media', hairStyle: 'corto',
      hairColor: '#2b2118', kitColor: '' };
  }
  function cleanAppearance(raw) {
    var out = defaultAppearance();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
    var pick = function (list, id, key) {
      return list.some(function (x) { return x.id === id; }) ? id : out[key];
    };
    out.build = pick(APPEARANCE.builds, raw.build, 'build');
    out.skin = pick(APPEARANCE.skins, raw.skin, 'skin');
    out.hairStyle = pick(APPEARANCE.hairStyles, raw.hairStyle, 'hairStyle');
    if (APPEARANCE.hairColors.indexOf(raw.hairColor) >= 0) out.hairColor = raw.hairColor;
    if (APPEARANCE.kitColors.indexOf(raw.kitColor) >= 0) out.kitColor = raw.kitColor;
    return out;
  }
  function appearanceOf(state) {
    var a = cleanAppearance(state && state.appearance);
    var build = APPEARANCE.builds.filter(function (x) { return x.id === a.build; })[0];
    var skin = APPEARANCE.skins.filter(function (x) { return x.id === a.skin; })[0];
    return { build: a.build, width: build.width, height: build.height,
      skinId: a.skin, skin: skin.skin, skinDark: skin.dark,
      hairStyle: a.hairStyle, hairColor: a.hairColor, kitColor: a.kitColor };
  }
  function setAppearance(state, patch) {
    if (!state || typeof state !== 'object') return defaultAppearance();
    var next = cleanAppearance(state.appearance);
    if (patch && typeof patch === 'object') {
      Object.keys(next).forEach(function (k) {
        if (patch[k] != null) next[k] = patch[k];
      });
    }
    state.appearance = cleanAppearance(next);
    return state.appearance;
  }

  /* ---------------- Estado del jugador ---------------- */
  var SAVE_KEY = 'javelinforge2';
  /* v7.6: copias internas rotativas. La clave principal NO cambia
     (javelinforge2) para que actualizar nunca pierda el progreso;
     las copias viven al lado y solo se usan si la principal falla. */
  var SAVE_BACKUP_KEYS = [
    'javelinforge2_backup_recent',
    'javelinforge2_backup_hourly',
    'javelinforge2_backup_daily'
  ];
  var SAVE_TMP_KEY = 'javelinforge2_tmp';
  var SAVE_META_KEY = 'javelinforge2_save_meta';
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
      /* v3.6 (opcional): modo tranquilo, menos destellos y sacudidas */
      calmMode: false,
      /* v4.2 (opcional): texto grande para leer sin forzar la vista */
      largeText: false,
      /* v4.9 (opcional): colores seguros para daltonismo */
      colorSafe: false,
      /* v5.7 (opcional): aspecto del personaje (vestuario) */
      appearance: defaultAppearance(),
      /* v4.6 (opcional): tres equipaciones guardadas */
      loadouts: [null, null, null],
      /* v2.3 (opcionales, con defecto para guardados anteriores) */
      favorites: {}, newCards: {}, setRewards: {},
      eventState: { week: '', wins: 0, claimed: false }, eventWinsTotal: 0,
      /* v2.4 (opcionales): estadio elegido, fragmentos para fabricar cartas,
         vales de sobre, títulos, cosméticos y pase de temporada mensual */
      venueId: 'barrio', venueWins: {}, fragments: 0, packVouchers: {},
      titles: {}, equippedTitle: '', cosmetics: {},
      pass: null, bestPassLevel: 0, passSummary: null,
      /* v2.7 (opcional): tutorial del gesto 3D a pantalla completa */
      tutorial3dDone: false,
      /* v7.6 (opcional): cuándo se exportó la última copia a un archivo
         y hasta cuándo no recordar otra. Viaja en la copia exportada. */
      saveInfo: { lastExportAt: 0, reminderSnoozeUntil: 0 }
    };
  }
  function sanitizeState(raw) {
    var s = defaultState();
    if (!raw || typeof raw !== 'object') return s;
    ['coins', 'trophies', 'division', 'record', 'matches', 'wins', 'throws', 'fouls', 'packsOpened', 'bestStreak', 'streak']
      .forEach(function (k) { if (isFinite(raw[k])) s[k] = Math.min(1e9, Math.max(0, Number(raw[k]))); });
    s.division = Math.min(DIVISIONS.length - 1, Math.floor(s.division));
    /* División coherente con trofeos siempre (v6.2): una copia sin
       division pero con trofeos no deja la liga en Barro con
       «te faltan -3610». Nunca baja a nadie: manda el mayor. */
    /* Ojo (v7.6): DIVISIONS[i].trophies es el premio por victoria, no
       el umbral de liga; usarlo aquí subía a Olimpo a quien tuviera
       34 trofeos al recargar. Los umbrales son DIVISION_TROPHIES. */
    s.division = Math.max(s.division, divisionForTrophies(s.trophies));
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
    if (raw.missions && typeof raw.missions === 'object' && !Array.isArray(raw.missions)) {
      Object.keys(raw.missions).slice(-14).forEach(function (day) {
        var md = raw.missions[day];
        if (!md || typeof md !== 'object' || Array.isArray(md)) return;
        var clean = { progress: {}, claimed: {} };
        if (md.progress && typeof md.progress === 'object') {
          Object.keys(md.progress).forEach(function (k) {
            if (isFinite(md.progress[k])) clean.progress[k] = Math.max(0, Math.min(1e6, Number(md.progress[k])));
          });
        }
        if (md.claimed && typeof md.claimed === 'object') {
          Object.keys(md.claimed).forEach(function (k) { if (md.claimed[k]) clean.claimed[k] = true; });
        }
        s.missions[day] = clean;
      });
    }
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
            throws: Array.isArray(h.throws) ? h.throws.slice(0, 6).map(function (t) {
              return isFinite(t) ? Math.max(0, Number(t)) : 0;
            }) : [],
            techScore: isFinite(h.techScore) ? Math.max(0, Math.min(100, Math.round(h.techScore))) : null,
            techGrade: ['S','A','B','C','D'].indexOf(h.techGrade) >= 0 ? h.techGrade : '',
            techPhases: cleanTechPhases(h.techPhases),
            /* v4.7/v4.8 (opcionales): viento medio y serie por tiro;
               los partidos viejos quedan en null y no se inventan. */
            wind: windSeriesSummary(h.winds) ? windSeriesSummary(h.winds).average
              : isFinite(h.wind) ? Math.max(-8, Math.min(8, Math.round(Number(h.wind)*10)/10)) : null,
            winds: cleanWindSeries(h.winds)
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
    s.calmMode = !!raw.calmMode;
    s.largeText = !!raw.largeText;
    s.colorSafe = !!raw.colorSafe;
    s.appearance = cleanAppearance(raw.appearance);
    if (Array.isArray(raw.loadouts)) {
      s.loadouts = [0,1,2].map(function(i){
        var src = raw.loadouts[i];
        if (!src || typeof src !== 'object' || Array.isArray(src)) return null;
        var out = {}, any = false;
        SLOTS.forEach(function(slot){
          var id = src[slot.id];
          if (id && CARD_BY_ID[id] && CARD_BY_ID[id].slot === slot.id && s.owned[id]) { out[slot.id]=id; any=true; }
        });
        return any ? out : null;
      });
    }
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
    if (raw.saveInfo && typeof raw.saveInfo === 'object') {
      s.saveInfo = {
        lastExportAt: isFinite(raw.saveInfo.lastExportAt) ? Math.max(0, Number(raw.saveInfo.lastExportAt)) : 0,
        reminderSnoozeUntil: isFinite(raw.saveInfo.reminderSnoozeUntil) ? Math.max(0, Number(raw.saveInfo.reminderSnoozeUntil)) : 0
      };
    }
    s.pass = sanitizePass(raw.pass);
    if (raw.passSummary && typeof raw.passSummary === 'object' &&
        typeof raw.passSummary.season === 'string') {
      s.passSummary = raw.passSummary;
    }
    return s;
  }
  /* Lecturas seguras (v4.2): una copia dañada no debe tumbar Inicio,
     Cartas o Perfil aunque algún objeto venga roto. */
  function objectOf(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
  function ownedOf(state) { return objectOf(state && state.owned); }
  function equippedOf(state) { return objectOf(state && state.equipped); }
  /* Sinergia de conjunto: piezas equipadas del conjunto más repetido.
     2 piezas +2 %, 3 +3 %, 4 +5 %, 5 +6 %, 6 +8 %, 7 +10 % a todo. */
  /* v5.7: con 10 partes la sinergia sigue topada en +10 % (7+ piezas):
   completar el conjunto entero no infla el techo. */
  var SYNERGY_PCT = [0, 0, 2, 3, 5, 6, 8, 10, 10, 10, 10];
  function synergyFor(state) {
    var counts = {};
    SLOTS.forEach(function (slot) {
      var card = CARD_BY_ID[equippedOf(state)[slot.id]];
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
      var id = equippedOf(state)[slot.id];
      var card = CARD_BY_ID[id];
      if (!card) return;
      var lvl = (ownedOf(state)[id] || {}).level || 1;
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
      var c = CARD_BY_ID[equippedOf(state)[slot.id]];
      if (c) sum += c.rarity;
    });
    return sum / SLOTS.length;
  }

  /* Equipaciones guardadas (v4.6): tres huecos opcionales para cambiar
     de equipo sin rebuscar carta a carta. No dan potencia extra: solo
     guardan cartas que ya tienes; si una falta, ese hueco no se toca. */
  var LOADOUT_NAMES = ['Competición', 'Control', 'Viento'];
  function cleanLoadout(state, src) {
    if (!src || typeof src !== 'object' || Array.isArray(src)) return null;
    var out = {}, any = false;
    SLOTS.forEach(function(slot){
      var id = src[slot.id];
      if (id && CARD_BY_ID[id] && CARD_BY_ID[id].slot === slot.id && ownedOf(state)[id]) { out[slot.id]=id; any=true; }
    });
    return any ? out : null;
  }
  function loadoutSummary(state) {
    var safe = state && typeof state === 'object' ? state : defaultState();
    var current = equippedOf(safe);
    var saved = Array.isArray(safe.loadouts) ? safe.loadouts : [];
    return LOADOUT_NAMES.map(function(name, i){
      var eq = cleanLoadout(safe, saved[i]);
      if (!eq) return { index:i, name:name, saved:false, active:false, pieces:0, power:0,
        synergyPct:0, headline:'Hueco libre: guarda tu equipo actual.' };
      var probe = { owned: ownedOf(safe), equipped: eq };
      var stats = teamStats(probe);
      var active = SLOTS.every(function(slot){ return !eq[slot.id] || current[slot.id] === eq[slot.id]; });
      return { index:i, name:name, saved:true, active:active,
        pieces:Object.keys(eq).length, power:stats.total,
        synergyPct:stats.synergy ? stats.synergy.pct : 0,
        headline:active ? 'Equipación puesta ahora.' : 'Lista para aplicar de un toque.' };
    });
  }
  function saveLoadout(state, index) {
    if (!state || typeof state !== 'object' || index < 0 || index > 2) return { ok:false };
    if (!Array.isArray(state.loadouts)) state.loadouts = [null,null,null];
    var eq = cleanLoadout(state, equippedOf(state));
    if (!eq) return { ok:false };
    state.loadouts[index] = eq;
    return { ok:true, index:index, name:LOADOUT_NAMES[index], pieces:Object.keys(eq).length };
  }
  function applyLoadout(state, index) {
    if (!state || typeof state !== 'object' || index < 0 || index > 2) return { ok:false, changed:0 };
    var eq = cleanLoadout(state, Array.isArray(state.loadouts) ? state.loadouts[index] : null);
    if (!eq) return { ok:false, changed:0 };
    if (!state.equipped || typeof state.equipped !== 'object') state.equipped = {};
    var changed = 0;
    SLOTS.forEach(function(slot){
      if (eq[slot.id] && state.equipped[slot.id] !== eq[slot.id]) { state.equipped[slot.id]=eq[slot.id]; changed++; }
    });
    return { ok:true, index:index, name:LOADOUT_NAMES[index], changed:changed };
  }
  /* Consejo de equipo según viento (v4.6): qué estadística manda hoy.
     En contra manda viento/aero y lanzar bajita; a favor, potencia y
     altura; en calma, precisión/control para repetir técnica. */
  function windEquipmentTip(state, wind) {
    var read = windRead(wind);
    var stats = teamStats(state && typeof state === 'object' ? state : defaultState());
    if (read.kind === 'contra') return { kind:read.kind, focus:'viento',
      text:'Equipo para viento en contra: manda Viento (' + stats.viento + ') y Aero (' + stats.aero + '); suelta bajita y que el viento la suba.' };
    if (read.kind === 'favor') return { kind:read.kind, focus:'potencia',
      text:'Equipo para viento a favor: manda Potencia (' + stats.potencia + '); busca altura para generar sustentación.' };
    return { kind:read.kind, focus:'precision',
      text:'Equipo en calma: mandan Precisión (' + stats.precision + ') y Control (' + stats.control + ') para repetir tu técnica.' };
  }

  /* ---------------- Física del lanzamiento ---------------- */
  /* Simulación paso a paso con arrastre aerodinámico y viento.
     Entrada: potencia 0..1 (habilidad), ángulo en grados, estabilidad 0..1
     (1 = suelta perfecta), viento en m/s (+ a favor), estadísticas del equipo.
     Salida: distancia, falta y motivo, trayectoria para animar. */
  function simulateThrow(input) {
    input = input && typeof input === 'object' ? input : {};
    var rawStats = input.stats && typeof input.stats === 'object' ? input.stats : {};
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
    var v0 = (9.9 + power * 9 + 3.9 * Math.log(1 + stats.potencia / 10)) * 1.0;
    /* La inestabilidad desvía el ángulo y roba velocidad. */
    var wobble = (1 - stability) * (1 - Math.min(0.8, stats.precision / 190));
    var effAngle = angleDeg + (rng() - 0.5) * 14 * wobble;
    v0 *= 1 - wobble * 0.16;

    var rad = effAngle * Math.PI / 180;
    var x = 0, y = 1.9, vx = v0 * Math.cos(rad), vy = v0 * Math.sin(rad);
    var g = 9.81;
    var dragK = 0.0054 * (1 - Math.min(0.5, stats.aero / 400));
    var windFactor = 1 - Math.min(0.85, stats.viento / 170);
    /* Aerodinámica realista (v2.9): la jabalina no es una piedra. Su
       orientación (pitch) sigue a la trayectoria con retraso, así que
       nace un ángulo de ataque; con la punta bien puesta ese ataque
       genera sustentación perpendicular al viento relativo. Con viento
       en contra el aire relativo ya es mayor y el viento empuja bajo
       la jabalina: rinde lanzarla más bajita/plana y dejar que el
       viento la suba; lanzarla alta solo suma arrastre. Con viento a
       favor el aire relativo baja y empuja sobre la superficie
       superior: hay que buscar más altura para generar sustentación. El
       coeficiente está compensado para que en calma las marcas sean
       las de la v2.8 (equilibrio y curva larga intactos). */
    var attackDeg = isFinite(input.attack) ? Math.max(-8, Math.min(14, input.attack))
      : -2 + stability * 7; /* suelta limpia = punta bien orientada */
    var pitch = rad + attackDeg * Math.PI / 180;
    var liftK = 0.00125 * (0.8 + Math.min(0.35, stats.aero / 700));
    var dt = 1 / 240, t = 0, points = [{ x: x, y: y, t: 0, pitch: pitch }];
    var apex = y, liftTime = 0;
    while (y > 0 && t < 8) {
      var rvx = vx - wind * windFactor, rvy = vy;
      var speed = Math.sqrt(rvx * rvx + rvy * rvy) || 0.001;
      var path = Math.atan2(rvy, rvx);
      pitch += (path - pitch) * Math.min(1, dt * (0.85 + Math.min(0.7, stats.aero / 320)));
      var alpha = pitch - path;
      /* Viento corregido (v3.0, confirmado por Víctor y por la
         aerodinámica real): el viento en contra moderado ya aporta
         aire relativo y sustentación bajo la jabalina, así que rinde
         lanzarla más bajita/plana y dejar que el viento la suba;
         lanzarla alta en contra solo suma arrastre y la frena. Con
         viento a favor el aire relativo cae y empuja sobre la
         superficie superior: hay que buscar más altura y ángulo de
         ataque para generar la sustentación que falta. */
      var pitchDeg = pitch * 180 / Math.PI;
      var liftMult = 1, dragMult = 1;
      if (wind < 0) {
        var hw = -wind;
        liftMult = 1 + hw * 0.16 * Math.exp(-Math.pow((pitchDeg - 31) / 11, 2))
          - hw * 0.035 * Math.max(0, pitchDeg - 39);
        dragMult = 1 + hw * 0.055 * Math.max(0, pitchDeg - 35) / 6;
      } else if (wind > 0) {
        liftMult = 1 + wind * 0.13 * Math.exp(-Math.pow((pitchDeg - 43) / 10, 2))
          - wind * 0.02 * Math.max(0, 36 - pitchDeg) / 6;
        dragMult = 1 - wind * 0.018;
      }
      var lift = liftK * liftMult * speed * speed * Math.sin(2 * alpha);
      if (lift > 0.35) liftTime += dt;
      vx += (-dragK * dragMult * speed * rvx - lift * rvy / speed) * dt;
      vy += (-g - dragK * dragMult * speed * rvy + lift * rvx / speed) * dt;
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
                 foul: t ? (t.foul || null) : 'linea',
                 tech: t && t.tech ? t.tech : null,
                 techGrade: t && t.techGrade ? t.techGrade : null };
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
    var list = Array.isArray(odds) ? odds : [];
    var r = safeRng(rng)(), acc = 0;
    for (var i = 0; i < list.length; i++) {
      acc += isFinite(list[i]) ? Math.max(0, Number(list[i])) : 0;
      if (r < acc) return i;
    }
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
    var r = isFinite(rarity) ? Math.max(0, Math.min(4, Math.round(rarity))) : 0;
    arena = isFinite(arena) ? Math.max(0, Math.min(VENUES.length - 1, Math.round(arena))) : 0;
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
    rng = safeRng(rng);
    pack = pack && typeof pack === 'object' ? pack : PACKS[0];
    var arena = state ? currentArena(state) : VENUES.length - 1;
    var out = [];
    var count = isFinite(pack.cards) ? Math.max(0, Math.min(50, Math.round(pack.cards))) : 0;
    for (var i = 0; i < count; i++) {
      var rarity = rollRarity(pack.odds, rng);
      var pool = packPool(rarity, arena);
      if (!pool.length) pool = packPool(0, VENUES.length - 1);
      if (pool.length) out.push(pool[Math.min(pool.length - 1,
        Math.max(0, Math.floor(rng() * pool.length)))].id);
    }
    return out;
  }
  var PITY_EPIC = 18, PITY_LEGENDARY = 60, PITY_MYTHIC = 120;
  /* Abre un sobre respetando la piedad guardada en el estado: si llevas
     muchos sobres sin épica (o sin legendaria), la última carta sube de
     rareza. Así la primera épica llega pronto y nunca hay sequías eternas,
     pero la mítica sigue siendo un golpe de suerte. */
  function openPackWithPity(state, pack, rng) {
    rng = safeRng(rng);
    if (!state || typeof state !== 'object' || Array.isArray(state)) return openPack(pack, rng, null);
    var ids = openPack(pack, rng, state);
    var best = ids.length ? Math.max.apply(null, ids.map(function (id) { return CARD_BY_ID[id].rarity; })) : -1;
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
    if (!state || typeof state !== 'object' || Array.isArray(state)) return [];
    if (!state.owned || typeof state.owned !== 'object') state.owned = {};
    if (!state.newCards || typeof state.newCards !== 'object') state.newCards = {};
    return (Array.isArray(ids) ? ids : []).filter(function (id) {
      return !!CARD_BY_ID[id];
    }).map(function (id) {
      if (!state.owned[id]) {
        state.owned[id] = { level: 1, copies: 0 };
        state.newCards[id] = true;
        return { id: id, isNew: true };
      }
      state.owned[id].copies = Math.max(0, Math.floor(state.owned[id].copies) || 0) + 1;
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
      if (!ownedOf(state)[id]) return CARD_BY_ID[id];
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
    var o = ownedOf(state)[id], card = CARD_BY_ID[id];
    if (!o || !card || o.level >= MAX_LEVEL) return { ok: false, reason: 'max' };
    var need = copiesForLevel(o.level), cost = upgradeCost(card, o.level);
    if (o.copies < need) return { ok: false, reason: 'copies', need: need, cost: cost };
    if ((isFinite(state && state.coins) ? state.coins : 0) < cost) return { ok: false, reason: 'coins', need: need, cost: cost };
    return { ok: true, need: need, cost: cost };
  }
  /* Barrita de mejora (v2.6): progreso de copias hacia el siguiente nivel. */
  function upgradeProgress(state, id) {
    var o = ownedOf(state)[id], card = CARD_BY_ID[id];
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
      return ownedOf(state)[c.id] && canUpgrade(state, c.id).ok;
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
  function sellValue(card) { return Math.round(12 * rarityOf(card).mult); }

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
  function safeRng(rng) { return typeof rng === 'function' ? rng : Math.random; }
  function divisionOf(division) {
    var d = isFinite(division) ? Math.round(division) : 0;
    return DIVISIONS[Math.max(0, Math.min(DIVISIONS.length - 1, d))];
  }
  function makeRival(division, rng) {
    rng = safeRng(rng);
    division = isFinite(division) ? Math.max(0, Math.min(DIVISIONS.length - 1, Math.round(division))) : 0;
    var d = divisionOf(division);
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
  /* Un lanzamiento del rival según su personalidad. round es la ronda
     y total los tiros del modo: el Finalista guarda su mejor tiro para
     el último, sea el tercero o el sexto de la serie completa. */
  function aiThrow(rival, rng, round, total) {
    rng = safeRng(rng);
    rival = rival && typeof rival === 'object' ? rival : {};
    var style = RIVAL_STYLES.filter(function (x) { return x.id === rival.style; })[0] ||
      RIVAL_STYLES[0];
    if (rng() < style.foul) return { distance: 0, foul: 'linea' };
    var gauss = (rng() + rng() + rng()) / 3; /* 0..1 centrado en .5 */
    var spread = style.spread;
    var dist = (isFinite(rival.skill) ? rival.skill : 40) * (1 - spread / 2 + gauss * spread + style.boost);
    var lastRound = Math.max(0, (isFinite(total) ? Math.round(total) : 3) - 1);
    if (style.id === 'finalista' && round === lastRound) dist *= 1.07;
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
    var d = divisionOf(division);
    if (result === 'win') return d.trophies;
    if (result === 'loss') return -Math.ceil(d.trophies * 0.45);
    return 0;
  }
  /* Resultado de trofeos (v5.2): una sola cuenta saneada para ganar,
     empatar o perder. Perder resta de verdad y nunca baja de cero;
     la interfaz ya no hace la cuenta a mano con signos cruzados. */
  function trophyResult(current, delta) {
    var before = isFinite(current) ? Math.max(0, Math.floor(Number(current))) : 0;
    var wanted = isFinite(delta) ? Math.round(Number(delta)) : 0;
    var after = Math.max(0, before + wanted);
    var applied = after - before;
    return { before: before, after: after, delta: applied,
      gained: Math.max(0, applied), lost: Math.max(0, -applied) };
  }
  function trophiesForDivision(div) {
    var d = isFinite(div) ? Math.round(div) : 0;
    return DIVISION_TROPHIES[Math.max(0, Math.min(DIVISION_TROPHIES.length - 1, d))];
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
      desc: 'Un solo lanzamiento. Sin red. Todo o nada.' },
    { id: 'serie', name: 'Serie completa', icon: 'trofeo', throws: 6, rewardMult: 1.7,
      desc: 'Final de verdad: 6 lanzamientos, 3 + 3 con corte de mejora. Gana el mejor tiro.' }
  ];
  function modeById(id) {
    return MODES.filter(function (m) { return m.id === id; })[0] || MODES[0];
  }
  /* Objetivo de la diana según liga: alcanzable pero exigente. */
  function dianaTarget(division, rng) {
    var d = divisionOf(division);
    var base = (d.aiMin + d.aiMax) / 2;
    return Math.round((base * (0.92 + safeRng(rng)() * 0.14)) * 2) / 2;
  }
  /* Puntuación de un tiro en diana: penaliza pasarse el doble que quedarse corto. */
  function dianaScore(distance, target) {
    if (!distance) return -999;
    var diff = distance - target;
    return -Math.abs(diff) * (diff > 0 ? 2 : 1);
  }
  function windForMode(modeId, rng) {
    rng = safeRng(rng);
    if (modeId === 'viento') {
      var mag = 3.5 + rng() * 2.5;
      return Math.round((rng() < 0.5 ? -mag : mag) * 10) / 10;
    }
    return Math.round((rng() * 7 - 3.5) * 10) / 10;
  }
  /* Corte de mejora de la serie completa (v5.1): tras los tres
     primeros tiros, como en una final real, se lee quién manda y por
     cuánto antes de los tres tiros de mejora. Solo información. */
  function serieCut(youThrows, rivalThrows) {
    function best(arr) {
      if (!Array.isArray(arr)) return 0;
      var valid = arr.slice(0, 3).filter(function (t) {
        return t && !t.foul && isFinite(t.distance) && t.distance > 0;
      }).map(function (t) { return Number(t.distance); });
      return valid.length ? Math.max.apply(null, valid) : 0;
    }
    function validCount(arr) {
      if (!Array.isArray(arr)) return 0;
      return arr.slice(0, 3).filter(function (t) {
        return t && !t.foul && isFinite(t.distance) && t.distance > 0;
      }).length;
    }
    var you = best(youThrows), rival = best(rivalThrows);
    var margin = Math.round((you - rival) * 100) / 100;
    var fmt = function (n) { return String(Math.round(n * 100) / 100).replace('.', ','); };
    var leader = you > rival ? 'you' : rival > you ? 'rival' : 'draw';
    var headline, detail;
    if (leader === 'you') {
      headline = '¡MEJORA! Mandas por ' + fmt(margin) + ' m';
      detail = 'Quedan 3 tiros: defiende tu ' + fmt(you) + ' m y busca el tiro que cierre la final.';
    } else if (leader === 'rival') {
      headline = '¡MEJORA! Te faltan ' + fmt(-margin + 0.01) + ' m';
      detail = 'Quedan 3 tiros: necesitas superar ' + fmt(rival) + ' m. Ataque controlado, sin regalar faltas.';
    } else if (you > 0) {
      headline = '¡MEJORA! Empate a ' + fmt(you) + ' m';
      detail = 'Quedan 3 tiros: el primero que mejore pone la presión en el otro.';
    } else {
      headline = '¡MEJORA! Sin marcas válidas';
      detail = 'Quedan 3 tiros: asegura un válido y la final empieza de cero.';
    }
    return { youBest: you, rivalBest: rival, margin: margin, leader: leader,
      youValid: validCount(youThrows), rivalValid: validCount(rivalThrows),
      throwsLeft: 3, headline: headline, detail: detail };
  }
  /* Reto diario: determinista por fecha, premio extra una vez al día. */
  function dailyChallenge(key, division) {
    key = typeof key === 'string' && key ? key : dayKey();
    division = isFinite(division) ? Math.max(0, Math.round(division)) : 0;
    var seed = 0;
    for (var i = 0; i < key.length; i++) seed = (seed * 33 + key.charCodeAt(i)) >>> 0;
    var modes = ['diana', 'viento', 'final'];
    var modeId = modes[seed % modes.length];
    var d = divisionOf(division);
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
  function validDate(date) {
    return date instanceof Date && isFinite(date.getTime()) ? date : new Date();
  }
  function dayKey(date) {
    var d = validDate(date);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function missionsForDay(key) {
    key = typeof key === 'string' && key ? key : dayKey();
    var seed = 0;
    for (var i = 0; i < key.length; i++) seed = (seed * 31 + key.charCodeAt(i)) >>> 0;
    var pool = MISSION_POOL.slice(), out = [];
    for (var j = 0; j < 3 && pool.length; j++) {
      seed = (seed * 1103515245 + 12345) >>> 0;
      out.push(pool.splice(seed % pool.length, 1)[0]);
    }
    return out;
  }
  /* Misiones de días pasados completadas sin cobrar (v6.4): se
     cobran solas al cambiar de día, como el pase semanal. */
  function settleDailyMissions(state, today) {
    if (!state || !state.missions || typeof state.missions !== 'object') return { coins: 0, count: 0 };
    var todayKey = typeof today === 'string' && today ? today : dayKey();
    var coins = 0, count = 0;
    Object.keys(state.missions).forEach(function (day) {
      if (day >= todayKey) return;
      var ms = state.missions[day] || {};
      missionsForDay(day).forEach(function (m) {
        if (!(ms.claimed || {})[m.id] && ((ms.progress || {})[m.metric] || 0) >= m.goal) {
          if (!ms.claimed) ms.claimed = {};
          ms.claimed[m.id] = true;
          coins += m.reward; count += 1;
        }
      });
      delete state.missions[day];
    });
    if (coins) state.coins += coins;
    return { coins: coins, count: count };
  }


  /* ---------------- Colección, auto-equipo y comparación (v2.2) ---------------- */
  function collectionProgress(state) {
    var bySlot = {}, byRarity = RARITIES.map(function () { return { owned: 0, total: 0 }; });
    SLOTS.forEach(function (slot) { bySlot[slot.id] = { owned: 0, total: 0 }; });
    var owned = 0;
    CARDS.forEach(function (card) {
      bySlot[card.slot].total += 1;
      byRarity[card.rarity].total += 1;
      if (ownedOf(state)[card.id]) {
        owned += 1; bySlot[card.slot].owned += 1; byRarity[card.rarity].owned += 1;
      }
    });
    var bySet = {};
    SETS.forEach(function (x) { bySet[x.id] = { owned: 0, total: 0 }; });
    CARDS.forEach(function (card) {
      bySet[card.set].total += 1;
      if (ownedOf(state)[card.id]) bySet[card.set].owned += 1;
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
        claimed: !!(state && state.setRewards && state.setRewards[x.id]),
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
  /* Evento anclado a su semana (v6.3): si el partido cruza el lunes,
     la victoria cuenta en la semana en la que empezaste el evento y
     su premio se cobra ahí, sin robar ni regalar la semana nueva. */
  function recordEventResultForWeek(state, won, week) {
    if (!state || typeof state !== 'object' || Array.isArray(state)) return null;
    if (!state.eventState || state.eventState.week !== week) {
      state.eventState = { week: week, wins: 0, claimed: false };
    }
    if (won) { state.eventState.wins += 1; state.eventWinsTotal = (state.eventWinsTotal || 0) + 1; }
    return state.eventState;
  }
  function claimEventRewardForWeek(state, week, coinReward) {
    if (!state || typeof state !== 'object' || Array.isArray(state)) return { ok: false, wins: 0 };
    var es = state.eventState;
    if (!es || es.week !== week || es.claimed || es.wins < EVENT_GOAL_WINS) {
      return { ok: false, wins: es && es.week === week ? es.wins : 0 };
    }
    es.claimed = true;
    var coins = isFinite(coinReward) ? Math.max(0, Math.round(coinReward)) : 0;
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
    state = state && typeof state === 'object' ? state : {};
    f = f && typeof f === 'object' ? f : {};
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
      var ao = ownedOf(state)[a.id] ? 0 : 1, bo = ownedOf(state)[b.id] ? 0 : 1;
      if (ao !== bo) return ao - bo;
      var af = state.favorites && state.favorites[a.id] ? 0 : 1;
      var bf = state.favorites && state.favorites[b.id] ? 0 : 1;
      if (af !== bf) return af - bf;
      return cardPowerAt(b, (ownedOf(state)[b.id] || {}).level || 1) -
             cardPowerAt(a, (ownedOf(state)[a.id] || {}).level || 1);
    });
  }
  /* Mejor carta poseída de una parte: potencia al nivel actual; desempata
     por rareza y nivel, para que el auto-equipo sea estable. */
  function bestOwnedForSlot(state, slotId) {
    var best = null, bestPower = -1;
    CARDS.forEach(function (card) {
      if (card.slot !== slotId || !ownedOf(state)[card.id]) return;
      var lvl = ownedOf(state)[card.id].level || 1;
      var power = cardPowerAt(card, lvl);
      if (power > bestPower ||
          (power === bestPower && best && (card.rarity > best.rarity ||
            (card.rarity === best.rarity && lvl > (ownedOf(state)[best.id].level || 1))))) {
        best = card; bestPower = power;
      }
    });
    return best;
  }
  /* Auto-equipo con sinergia: prueba cada candidata poseída en cada parte y
     se queda con la que más sube la potencia total del equipo (sinergia de
     conjunto incluida). Dos pasadas para que los conjuntos se asienten. */
  function autoEquip(state) {
    if (!state || typeof state !== 'object' || Array.isArray(state)) return [];
    if (!state.owned || typeof state.owned !== 'object') state.owned = {};
    if (!state.equipped || typeof state.equipped !== 'object') state.equipped = {};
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
    { id: 'modes4', icon: 'dados', name: 'Domina los modos', desc: 'Gana al menos una vez en 4 modos distintos', goal: 4, reward: 600, metric: 'modesWon' },
    { id: 'cards90', icon: 'cartas', name: 'Casi todo el álbum', desc: 'Ten 105 cartas distintas', goal: 105, reward: 1500, metric: 'cards' },
    { id: 'cards96', icon: 'corona', name: 'Álbum legendario', desc: 'Ten las 160 cartas, Leyendas Doradas incluidas', goal: 160, reward: 4000, metric: 'cards' },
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
    state = state && typeof state === 'object' ? state : {};
    ach = ach && typeof ach === 'object' ? ach : {};
    if (ach.metric === 'cards') return Object.keys(state.owned || {}).length;
    if (ach.metric === 'leyendas') {
      return CARDS.filter(function (c) { return c.edition === 'dorada' && ownedOf(state)[c.id]; }).length;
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
    if (!state || typeof state !== 'object' || Array.isArray(state)) return [];
    if (!state.achievements || typeof state.achievements !== 'object') state.achievements = {};
    if (!isFinite(state.coins)) state.coins = 0;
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
  /* Calidad por fase guardada en el historial (v3.7): porcentajes
     0-100 o null si el partido es anterior a esta versión. */
  function cleanTechPhases(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var out = {}, any = false;
    ['frente', 'cruce', 'bloqueo'].forEach(function (k) {
      if (isFinite(raw[k])) {
        out[k] = Math.max(0, Math.min(100, Math.round(raw[k]))); any = true;
      }
    });
    return any ? out : null;
  }
  /* Registra un partido terminado: historial (últimos 20), mejores tiros y
     estadísticas por modo. No toca matches/wins: eso lo lleva finishMatch. */
  function recordMatch(state, entry) {
    if (!state || typeof state !== 'object' || Array.isArray(state)) return null;
    entry = entry && typeof entry === 'object' ? entry : {};
    if (!Array.isArray(state.history)) state.history = [];
    if (!Array.isArray(state.bestThrows)) state.bestThrows = [];
    if (!state.modeStats || typeof state.modeStats !== 'object') state.modeStats = {};
    var clean = {
      day: entry.day || dayKey(),
      modeId: modeById(entry.modeId).id,
      rival: String(entry.rival || 'Rival').slice(0, 60),
      you: isFinite(entry.you) ? Math.max(0, Number(entry.you)) : 0,
      them: isFinite(entry.them) ? Math.max(0, Number(entry.them)) : 0,
      venueId: venueById(entry.venueId) ? entry.venueId : 'barrio',
      result: entry.result === 'win' || entry.result === 'draw' ? entry.result : 'loss',
      throws: (Array.isArray(entry.throws) ? entry.throws : []).slice(0, 6).map(function (t) {
        return isFinite(t) ? Math.max(0, Number(t)) : 0;
      }),
      techScore: isFinite(entry.techScore) ? Math.max(0, Math.min(100, Math.round(entry.techScore))) : null,
      techGrade: ['S','A','B','C','D'].indexOf(entry.techGrade) >= 0 ? entry.techGrade : '',
      /* v3.7 (opcional): calidad media por fase, para el foco de
         entrenamiento. Historiales viejos quedan en null. */
      techPhases: cleanTechPhases(entry.techPhases),
      /* v4.8: el viento cambia por tiro; se guarda la serie completa
         y el viento representativo es su media, no el último valor. */
      winds: cleanWindSeries(entry.winds),
      wind: windSeriesSummary(entry.winds) ? windSeriesSummary(entry.winds).average
        : isFinite(entry.wind) ? Math.max(-8, Math.min(8, Math.round(Number(entry.wind)*10)/10)) : null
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
    state = state && typeof state === 'object' ? state : {};
    var matches = state.matches || 0;
    var modeRows = MODES.map(function (m) {
      var ms = (state.modeStats || {})[m.id] || { matches: 0, wins: 0, best: 0, sumBest: 0 };
      return { modeId: m.id, name: m.name, icon: m.icon, matches: ms.matches,
        wins: ms.wins, best: ms.best,
        avgBest: ms.matches ? Math.round(ms.sumBest / ms.matches * 100) / 100 : 0,
        winPct: ms.matches ? Math.round(ms.wins / ms.matches * 100) : 0 };
    });
    var techScores = (Array.isArray(state.history) ? state.history : []).map(function (h) { return h && h.techScore; })
      .filter(function (x) { return isFinite(x); });
    return {
      techAverage: techScores.length ? Math.round(techScores.reduce(function(a,b){return a+b;},0)/techScores.length) : null,
      techBest: techScores.length ? Math.max.apply(null, techScores) : null,
      techMatches: techScores.length,
      matches: matches, wins: state.wins || 0,
      winPct: matches ? Math.round((state.wins || 0) / matches * 100) : 0,
      record: state.record || 0,
      foulPct: state.throws ? Math.round((state.fouls || 0) / state.throws * 100) : 0,
      bestThrows: (Array.isArray(state.bestThrows) ? state.bestThrows : []).slice(0, 5),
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
    if (!state || typeof state !== 'object' || Array.isArray(state)) return { claimed: false, count: 0, reward: 0 };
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
    var base = validDate(date);
    var d = new Date(Date.UTC(base.getFullYear(), base.getMonth(), base.getDate()));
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
      desc: 'Clava la marca objetivo. Premio de partido +50 %.' },
    { id: 'serie-final', name: 'Semana de final', icon: 'trofeo', modeId: 'serie',
      desc: 'Series completas de 6 tiros, como una final. Premio de partido +50 %.' }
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
    if (!state || typeof state !== 'object' || Array.isArray(state)) return { week: weekKey(date), wins: 0, claimed: false };
    var wk = weekKey(date);
    if (!state.eventState || state.eventState.week !== wk) {
      state.eventState = { week: wk, wins: 0, claimed: false };
    }
    return state.eventState;
  }
  function recordEventResult(state, won, date) {
    if (!state || typeof state !== 'object' || Array.isArray(state)) return ensureEventState(state, date);
    var es = ensureEventState(state, date);
    if (won) { es.wins += 1; state.eventWinsTotal = (state.eventWinsTotal || 0) + 1; }
    return es;
  }
  /* Premio del evento al llegar a 3 victorias en la semana (una vez):
     monedas y una Leyenda Dorada que no tengas (o monedas extra). */
  function claimEventReward(state, division, date) {
    if (!state || typeof state !== 'object' || Array.isArray(state)) return { ok: false, wins: 0 };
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
    state = state && typeof state === 'object' ? state : {};
    return (isFinite(state.division) ? state.division : 0) >= venue.unlockDivision ||
      (isFinite(state.record) ? state.record : 0) >= venue.unlockRecord;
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
    var v = venueById(state && state.venueId);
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
    if (!state || typeof state !== 'object' || Array.isArray(state)) return { ok: false };
    var card = CARD_BY_ID[id], owned = (state.owned || {})[id];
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
    var d = validDate(date);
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
    if (!state || typeof state !== 'object' || !reward || typeof reward !== 'object') return '';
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
  var ensuringPass = false;
  function claimPassReward(state, level, track, rng) {
    if (!state || typeof state !== 'object' || !state.pass) return { ok: false };
    if (!ensuringPass) ensurePass(state);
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
    if (!state || !state.pass || typeof state.pass !== 'object') return 0;
    var lvl = passLevel(state.pass.xp), n = 0;
    for (var i = 1; i <= lvl; i++) {
      if (!(state.pass.claimedFree || {})[i]) n += 1;
      if (state.pass.premium && !(state.pass.claimedPremium || {})[i]) n += 1;
    }
    return n;
  }
  function claimAllPassRewards(state, rng) {
    var texts = [];
    if (!state || typeof state !== 'object' || !state.pass) return texts;
    if (!ensuringPass) ensurePass(state);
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
    if (!state || typeof state !== 'object' || !state.pass) return { ok: false };
    ensurePass(state);
    if (state.pass.premium) return { ok: false };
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
    week = typeof week === 'string' && week ? week : weekKey();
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
    if (!state || typeof state !== 'object' || Array.isArray(state)) return { rolled: false, summary: null };
    var season = seasonOf(date);
    if (!state.pass) { state.pass = newPass(season.id); return { rolled: false, summary: null }; }
    if (state.pass.season === season.id) return { rolled: false, summary: null };
    /* Liquidar la semana vieja en el pase viejo antes de cobrarlo,
       y si la semana sigue siendo la misma, arrastrar su progreso. */
    var sameWeek = state.pass.week === weekKey(date);
    var carryWeekly = sameWeek ? state.pass.weekly : null;
    var carryClaimed = sameWeek ? state.pass.weeklyClaimed : null;
    settlePassWeek(state, date);
    var oldLevel = passLevel(state.pass.xp);
    ensuringPass = true;
    var texts = claimAllPassRewards(state);
    ensuringPass = false;
    state.bestPassLevel = Math.max(state.bestPassLevel || 0, oldLevel);
    var summary = { season: state.pass.season, level: oldLevel, rewards: texts };
    state.passSummary = summary;
    state.pass = newPass(season.id);
    if (sameWeek) {
      state.pass.week = weekKey(date);
      state.pass.weekly = carryWeekly || {};
      state.pass.weeklyClaimed = carryClaimed || {};
    }
    return { rolled: true, summary: summary };
  }
  function addPassXp(state, amount, date) {
    if (!state || typeof state !== 'object' || Array.isArray(state)) return { levelBefore: 0, levelAfter: 0, xp: 0 };
    ensurePass(state, date);
    var before = passLevel(state.pass.xp);
    state.pass.xp += Math.max(0, Math.floor(amount) || 0);
    var after = passLevel(state.pass.xp);
    state.bestPassLevel = Math.max(state.bestPassLevel || 0, after);
    return { levelBefore: before, levelAfter: after, xp: state.pass.xp };
  }
  /* Registra actividad: XP del pase + progreso de misiones semanales. */
  /* Semana del pase que se cierra (v6.3): las misiones semanales ya
     completadas sin cobrar se cobran solas antes de reiniciar la
     semana, como el pase al cambiar de mes. Nada se pierde en
     silencio por jugar un domingo a las 23:59. */
  function settlePassWeek(state, date) {
    if (!state || !state.pass) return 0;
    var wk = weekKey(date);
    if (!state.pass.week || state.pass.week === wk) return 0;
    var gained = 0;
    passWeeklyMissions(state.pass.week).forEach(function (m) {
      if (!state.pass.weeklyClaimed[m.id] && (state.pass.weekly[m.metric] || 0) >= m.goal) {
        state.pass.weeklyClaimed[m.id] = true;
        gained += PASS_XP.weeklyMission;
      }
    });
    state.pass.week = wk; state.pass.weekly = {}; state.pass.weeklyClaimed = {};
    if (gained) {
      state.pass.xp += gained;
      state.bestPassLevel = Math.max(state.bestPassLevel || 0, passLevel(state.pass.xp));
    }
    return gained;
  }
  function recordPassActivity(state, metric, amount, date) {
    if (!state || typeof state !== 'object' || Array.isArray(state)) return { levelBefore: 0, levelAfter: 0, xp: 0 };
    ensurePass(state, date);
    settlePassWeek(state, date);
    if (!state.pass.week) state.pass.week = weekKey(date);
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
    if (!state || typeof state !== 'object' || Array.isArray(state)) return { ok: false };
    ensurePass(state, date);
    settlePassWeek(state, date);
    var wk = weekKey(date);
    if (!state.pass.week) state.pass.week = wk;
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
  var THROW_DEADLINES = { flight: 9500, rival: 12000 }; /* v7.0: vuelo largo */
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
  /* Cadencia objetivo (v6.3): machacar botones ya no da técnica
     perfecta. Como en los juegos de ritmo, hay una cadencia buena
     (frente ~230 ms entre toques, cruce ~280 ms) y alejarse por
     rápido o por lento baja la nota con una campana suave. */
  var CADENCE_TARGET_MS = { frente: 230, cruce: 280 };
  function cadenceQuality(tapTimesMs, targetMs) {
    var taps = Array.isArray(tapTimesMs)
      ? tapTimesMs.filter(function (t) { return isFinite(t); }).slice().sort(function (a, b) { return a - b; }) : [];
    if (taps.length < 3) return { score: 0, meanMs: 0, label: 'sin ritmo' };
    var sum = 0;
    for (var i = 1; i < taps.length; i++) sum += taps[i] - taps[i - 1];
    var mean = sum / (taps.length - 1);
    var target = isFinite(targetMs) && targetMs > 0 ? targetMs : CADENCE_TARGET_MS.frente;
    if (!(mean > 0)) return { score: 0, meanMs: 0, label: 'sin ritmo' };
    var lr = Math.log(mean / target);
    var score = clamp01(Math.exp(-(lr * lr) / (2 * 0.45 * 0.45)));
    return { score: Math.round(score * 100) / 100, meanMs: Math.round(mean),
      label: mean < target * 0.72 ? 'demasiado rápido' : mean > target * 1.38 ? 'demasiado lento' : 'cadencia buena' };
  }
  /* Carrera de frente: velocidad con ritmo y cadencia objetivo.
     12 toques a ~230 ms llenan la ventana; machacar a 80 ms se
     siente descontrolado y puntúa peor que correr con ritmo. */
  function frontRunQuality(tapTimesMs) {
    var taps = Array.isArray(tapTimesMs) ? tapTimesMs.length : 0;
    var rhythm = rhythmQuality(tapTimesMs);
    var cadence = cadenceQuality(tapTimesMs, CADENCE_TARGET_MS.frente);
    var speed = clamp01(taps / 10);
    var over = Math.max(0, taps - 13) * 0.05;
    return { quality: clamp01(0.14 + speed * 0.36 + cadence.score * (0.2 + 0.3 * rhythm) - over),
      taps: taps, rhythm: Math.round(rhythm * 100) / 100,
      cadence: cadence.score, cadenceMs: cadence.meanMs, cadenceLabel: cadence.label };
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
    var cadence = cadenceQuality(taps, CADENCE_TARGET_MS.cruce);
    var count = clamp01(taps.length / 6);
    return { quality: clamp01(0.1 + alt * 0.42 + cadence.score * (0.14 + 0.24 * rhythm) + count * 0.1),
      taps: taps.length, alternation: Math.round(alt * 100) / 100,
      rhythm: Math.round(rhythm * 100) / 100,
      cadence: cadence.score, cadenceMs: cadence.meanMs, cadenceLabel: cadence.label };
  }
  /* Postura de carrera (v5.9): modelo de zancada de verdad, puro y
     comprobable. Antes las piernas eran un seno: los pies patinaban
     sobre el suelo, el cruce se reiniciaba de golpe cada vuelta y el
     torso giraba de una fase a otra sin transición («va un poco
     rara», Víctor). Ahora cada pie tiene su apoyo (quieto en el suelo
     mientras el cuerpo pasa por encima) y su balanceo (rodilla alta
     hacia delante), el cruce alterna apoyo y cruce sin saltos y
     `blend` (0 = frente, 1 = cruzado) mezcla las dos posturas para
     entrar y salir sin tirones.
     cycle va en pasos (cada entero = un apoyo), speed 0..1 manda en
     zancada y elevación. Devuelve articulaciones relativas a la
     cadera en el suelo (x avance, y altura, z lateral; z<0 lado de
     lanzar) y qué pies están en apoyo. */
  function gaitPose(cycle, blend, speed) {
    var cyc = isFinite(cycle) ? cycle : 0;
    var b = clamp01(isFinite(blend) ? blend : 0);
    b = b * b * (3 - 2 * b); /* suave en los extremos */
    var sp = clamp01(isFinite(speed) ? speed : 0.6);
    function fract(v) { return v - Math.floor(v); }
    function lerp(a, c, t) { return a + (c - a) * t; }
    function mixPt(p, q) {
      return { x: lerp(p.x, q.x, b), y: lerp(p.y, q.y, b), z: lerp(p.z, q.z, b) };
    }
    function ease(t) { return t * t * (3 - 2 * t); }
    /* IK de dos huesos (v7.5): Víctor vio el cuerpo «muy raro» en
       competición y tenía razón. La rodilla/codo se calculaban a ojo
       (mitad de camino + un empujón) y muslo y gemelo cambiaban de
       0,35 a 0,75 m según el fotograma: una pierna se encogía y la
       otra se estiraba como una cola. Ahora cada miembro tiene sus
       dos huesos de longitud fija y la articulación sale de IK con
       polo (rodilla hacia delante, codo hacia abajo/atrás), así el
       cuerpo es el mismo en todos los fotogramas. */
    function ikJoint(root, end, l1, l2, pole) {
      var dx = end.x - root.x, dy = end.y - root.y, dz = end.z - root.z;
      var d = Math.hypot(dx, dy, dz) || 0.001;
      var dc = Math.max(Math.abs(l1 - l2) + 0.02, Math.min(l1 + l2 - 0.015, d));
      var ux = dx / d, uy = dy / d, uz = dz / d;
      var a = (l1 * l1 - l2 * l2 + dc * dc) / (2 * dc);
      var h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
      var px = pole.x - ux * (pole.x * ux + pole.y * uy + pole.z * uz);
      var py = pole.y - uy * (pole.x * ux + pole.y * uy + pole.z * uz);
      var pz = pole.z - uz * (pole.x * ux + pole.y * uy + pole.z * uz);
      var pl = Math.hypot(px, py, pz) || 1;
      return { x: root.x + ux * a + px / pl * h,
        y: root.y + uy * a + py / pl * h,
        z: root.z + uz * a + pz / pl * h };
    }
    var hipY = 0.84 + Math.abs(Math.sin(cyc * Math.PI)) * (0.025 + sp * 0.02) - b * 0.015;
    var sway = Math.sin(cyc * Math.PI) * 0.018;
    var hip = { x: 0, y: hipY, z: sway * (1 - b) };
    /* --- Pie de frente: apoyo 38 %, balanceo 62 % --- */
    function frontFoot(phase, zSide) {
      var u = fract(phase), amp = 0.33 + sp * 0.10, foot, stance;
      if (u < 0.38) { /* apoyo: el pie va hacia atrás a velocidad del cuerpo */
        foot = { x: amp * (1 - 2 * (u / 0.38)), y: 0.045, z: zSide };
        stance = true;
      } else { /* balanceo: el pie busca el suelo delante */
        var q = (u - 0.38) / 0.62;
        foot = { x: amp * (-1 + 2 * ease(q)), z: zSide,
          y: 0.045 + Math.sin(q * Math.PI) * (0.26 + sp * 0.2) };
        stance = false;
      }
      return { foot: foot, stance: stance };
    }
    /* --- Pies cruzados: ciclo de dos pasos sin reinicio ---
       Derecha: cruza por delante en el aire y apoya cruzada;
       izquierda: apoya y luego pasa por su lado. Amplitud dentro
       del alcance real de la pierna (antes ±0,64 m era imposible
       con la cadera a 0,89: la pierna se estiraba). */
    function crossFeet() {
      var u = fract(cyc / 2), right, left, amp = 0.42 + sp * 0.04;
      if (u < 0.5) {
        var p = ease(u * 2);
        right = { foot: { x: lerp(-amp, amp, p), z: lerp(0.14, -0.24, p),
            y: 0.045 + Math.sin(u * 2 * Math.PI) * 0.24 }, stance: false };
        left = { foot: { x: lerp(amp, -amp, u * 2), y: 0.045, z: -0.17 },
          stance: true };
      } else {
        var p2 = (u - 0.5) * 2;
        right = { foot: { x: lerp(amp, -amp, p2), y: 0.045,
            z: lerp(-0.24, 0.14, p2) }, stance: true };
        left = { foot: { x: lerp(-amp, amp, ease(p2)), z: -0.18,
            y: 0.045 + Math.sin(p2 * Math.PI) * 0.22 }, stance: false };
      }
      return { right: right, left: left };
    }
    var fL = frontFoot(cyc / 2, -0.16), fR = frontFoot(cyc / 2 + 0.5, 0.16);
    var cr = crossFeet();
    var footL = mixPt(fL.foot, cr.left.foot);
    var footR = mixPt(fR.foot, cr.right.foot);
    var hipL = { x: hip.x, y: hipY - 0.02, z: hip.z - 0.125 };
    var hipR = { x: hip.x, y: hipY - 0.02, z: hip.z + 0.125 };
    var kneeL = ikJoint(hipL, footL, 0.47, 0.47, { x: 1, y: 0.1, z: -0.08 });
    var kneeR = ikJoint(hipR, footR, 0.47, 0.47, { x: 1, y: 0.1, z: 0.08 });
    /* Tronco: de frente inclinado y estable a de lado, hombros
       girados en contra de la cadera y cabeza mirando al sector. */
    var chestF = { x: 0.15, y: hipY + 0.52, z: -sway };
    var chestC = { x: -0.05, y: hipY + 0.51, z: 0.04 };
    var chest = mixPt(chestF, chestC);
    var head = { x: chest.x + lerp(0.09, 0.15, b), y: chest.y + 0.30,
      z: chest.z * 0.45 };
    /* Brazos. Frente: el de lanzar quieto junto a la oreja (la
       jabalina no se balancea), el libre bombea contra la pierna
       izquierda. Cruzado: el de lanzar atrás y extendido dentro
       del alcance del brazo, el libre delante apuntando al sector.
       El codo sale de IK: nada de brazos-pincho ni codos imposibles. */
    var pump = Math.sin(cyc * Math.PI) * (0.13 + sp * 0.1);
    var handTF = { x: chestF.x + 0.10, y: chestF.y + 0.18, z: -0.30 };
    var handFF = { x: chestF.x + 0.06 - pump, y: chestF.y - 0.16 + Math.abs(pump) * 0.35, z: 0.30 };
    var handTC = { x: chestC.x - 0.56, y: chestC.y + 0.13, z: -0.32 };
    var handFC = { x: chestC.x + 0.47, y: chestC.y - 0.03, z: 0.30 };
    var handT = mixPt(handTF, handTC), handF = mixPt(handFF, handFC);
    var shT = { x: chest.x, y: chest.y + 0.03, z: chest.z - 0.24 };
    var shF = { x: chest.x, y: chest.y + 0.03, z: chest.z + 0.24 };
    /* Polo = dónde quiere estar el codo: abajo junto al cuerpo en
       la carrera de frente (mano junto a la oreja) y ligeramente
       abajo con el brazo extendido atrás al cruzar. */
    var poleT = { x: lerp(-0.4, -0.30, b), y: lerp(-1, -0.12, b), z: lerp(-0.4, -0.08, b) };
    var poleF = { x: lerp(-0.05, -0.10, b), y: lerp(-0.31, -0.26, b), z: 0.08 };
    var elbowT = ikJoint(shT, handT, 0.31, 0.29, poleT);
    var elbowF = ikJoint(shF, handF, 0.31, 0.29, poleF);
    return {
      hip: hip, chest: chest, head: head, blend: b,
      kneeL: kneeL, footL: footL, kneeR: kneeR, footR: footR,
      elbowT: elbowT, handT: handT, elbowF: elbowF, handF: handF,
      contactL: b > 0.5 ? cr.left.stance : fL.stance,
      contactR: b > 0.5 ? cr.right.stance : fR.stance,
      /* giro de hombros: 0 de frente, 1 de lado (para pintar el torso) */
      twist: b
    };
  }
  /* Vista 360° (v6.5): geometría pura del giro para jabalina y
     personaje. widthScale nunca aplasta a una lámina; depth manda
     en brillo/sombra y facing nombra la vista para accesibilidad. */
  function spinPose(angleDeg) {
    var a = isFinite(angleDeg) ? angleDeg : 0;
    var deg = ((Math.round(a) % 360) + 360) % 360;
    var rad = a * Math.PI / 180, cos = Math.cos(rad), sin = Math.sin(rad);
    var side = Math.abs(sin), front = Math.abs(cos);
    return {
      deg: deg, cos: cos, sin: sin,
      widthScale: 0.54 + 0.46 * front,
      lengthScale: 0.34 + 0.66 * front,
      depth: 0.72 + 0.5 * side,
      shadowScale: 0.45 + 0.55 * front,
      flip: cos < 0 ? -1 : 1,
      back: cos < -0.25,
      profile: side > 0.72,
      facing: cos > 0.72 ? 'frente' : cos < -0.72 ? 'espaldas' :
        sin > 0 ? 'perfil derecho' : 'perfil izquierdo'
    };
  }
  /* Cuerpo con volumen 360° (v7.0): Víctor no quiere hojas de papel.
     Geometría pura del cuerpo como sólido: el ancho en pantalla sale
     de mezclar anchura de hombros/cadera y profundidad de pecho/muslo
     según el giro, así de perfil sigue habiendo cuerpo (pecho, vientre,
     glúteo, muslo) y nunca una lámina. La interfaz pinta cilindros y
     anillos con estos radios; aquí se comprueba que ningún ángulo
     aplasta el cuerpo y qué se ve (cara, dorsal, perfil). */
  function bodyVolume(angleDeg, build) {
    var a = isFinite(angleDeg) ? angleDeg : 0;
    var rad = a * Math.PI / 180, cos = Math.cos(rad), sin = Math.sin(rad);
    var bw = isFinite(build) ? Math.max(0.8, Math.min(1.3, build)) : 1;
    /* Semiejes reales (m): hombros anchos de frente, pecho profundo
       de perfil; la cadera y el muslo igual. */
    var shoulder = { wide: 0.235 * bw, deep: 0.125 * bw };
    var chest = { wide: 0.205 * bw, deep: 0.135 * bw };
    var waist = { wide: 0.155 * bw, deep: 0.115 * bw };
    var hip = { wide: 0.185 * bw, deep: 0.14 * bw };
    var thigh = { wide: 0.095 * bw, deep: 0.105 * bw };
    function extent(part) {
      return Math.round(Math.sqrt(
        Math.pow(part.wide * cos, 2) + Math.pow(part.deep * sin, 2)) * 1000) / 1000;
    }
    var deg = ((Math.round(a) % 360) + 360) % 360;
    return {
      deg: deg, cos: cos, sin: sin, build: bw,
      shoulder: shoulder, chest: chest, waist: waist, hip: hip, thigh: thigh,
      extents: { shoulder: extent(shoulder), chest: extent(chest),
        waist: extent(waist), hip: extent(hip), thigh: extent(thigh) },
      /* Lo más estrecho que se ve el torso: de perfil manda la
         profundidad del pecho, nunca cerca de cero. */
      minTorsoExtent: Math.round(Math.min(chest.wide, chest.deep) * 1000) / 1000,
      faceVisible: cos > 0.18, backVisible: cos < -0.18,
      /* v7.1: visibilidad continua (skin de videojuego): cara, dorsal
         y hebilla se desvanecen al girar, nunca aparecen/desaparecen
         de golpe en un ángulo umbral. */
      faceAlpha: Math.round(clamp01((cos + 0.35) / 0.85) * 1000) / 1000,
      backAlpha: Math.round(clamp01((-cos + 0.35) / 0.85) * 1000) / 1000,
      profile: Math.abs(sin) > 0.72,
      facing: cos > 0.72 ? 'frente' : cos < -0.72 ? 'espaldas' :
        sin > 0 ? 'perfil derecho' : 'perfil izquierdo'
    };
  }

  /* Cuerpo UNO (v7.3): Víctor, viendo la v7.2: «le sigue
     desapareciendo la ropa y sigue yendo por secciones, quiero que
     el cuerpo sea uno». Antes el personaje eran piezas separadas
     (esferas en articulaciones, cilindros con contorno, ropa como
     cilindros encima de la piel) ordenadas por profundidad media:
     al girar, unas tapaban a otras y la ropa «desaparecía».
     Ahora es UNA sola malla pseudo-3D: vértices compartidos entre
     anillos vecinos, caras pequeñas con normal propia y la ropa
     PINTADA sobre la superficie del propio cuerpo (camiseta,
     pantalón, calcetines, zapatillas, faja, codera, guante, pelo,
     dorsal y cara son zonas de color de la malla, no piezas).
     Tronco y cabeza son un único tubo continuo (cadera → cintura →
     pecho → cuello → cabeza); brazos y piernas son tubos que nacen
     dentro del tronco y comparten la misma lista de vértices y
     caras, y la jabalina entra en la misma pasada de pintado.
     Como ninguna zona es una pieza, ninguna puede desaparecer al
     girar: solo se escorza y se oculta tras el cuerpo, como en una
     skin de Fortnite o un jugador de FIFA. Lógica pura: la interfaz
     solo proyecta, ordena caras por profundidad y rellena. */
  function bodyMesh(build, hairStyle, number, detail, poseIn) {
    var LOW = detail === 'low' || detail === 'comp'; /* malla ligera para competir */
    var COMP = detail === 'comp'; /* aún más ligera: se teje por pose en el partido */
    /* v7.4: la MISMA malla una, posable. La pose mueve los puntos de
       control de brazos/piernas y la inclinación/giro del tronco
       ANTES de tejer: sigue siendo una sola superficie con la ropa
       pintada, en cualquier postura y ángulo. Así el cuerpo de
       Cartas/Perfil/VS es también el del lanzamiento y el lobby,
       sin volver al muñeco por piezas. pose: {lean, twist,
       legL/legR:{swing,lift,bend,cross}, armT/armF:{handY,handZ,
       elbowY,elbowZ}, javDir:[x,y,z]}; todo opcional. */
    var pose = poseIn && typeof poseIn === 'object' ? poseIn : {};
    function pnum(v, dflt) { return isFinite(v) ? Number(v) : dflt; }
    var lean = pnum(pose.lean, 0);   /* tronco: + adelante, - atrás */
    var twist = pnum(pose.twist, 0); /* hombros contra cadera (rad) */
    var bw = isFinite(build) ? Math.max(0.8, Math.min(1.3, build)) : 1;
    var hair = ['corto', 'cresta', 'coleta', 'rapado'].indexOf(hairStyle) >= 0
      ? hairStyle : 'corto';
    var digit = String(number == null ? '1' : number).replace(/[^0-9]/g, '') || '1';
    var vertices = [], faces = [];
    function V(x, y, z) { vertices.push([x, y, z]); return vertices.length - 1; }
    function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
    function cross(a, b) {
      return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2],
        a[0] * b[1] - a[1] * b[0]];
    }
    function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function norm(a) {
      var l = Math.hypot(a[0], a[1], a[2]) || 1;
      return [a[0] / l, a[1] / l, a[2] / l];
    }
    /* Cara con orientación garantizada hacia fuera: hint es un punto
       del esqueleto interior; si la normal apunta hacia él, se gira. */
    function quad(a, b, c, d, zone, hint) {
      var pa = vertices[a], pb = vertices[b], pc = vertices[c], pd = vertices[d];
      var center = [(pa[0] + pb[0] + pc[0] + pd[0]) / 4,
        (pa[1] + pb[1] + pc[1] + pd[1]) / 4,
        (pa[2] + pb[2] + pc[2] + pd[2]) / 4];
      var n = norm(cross(sub(pb, pa), sub(pd, pa)));
      var idx = [a, b, c, d];
      if (dot(n, sub(center, hint)) < 0) { idx = [a, d, c, b]; n = [-n[0], -n[1], -n[2]]; }
      faces.push({ v: idx, zone: zone, n: n, c: center });
    }
    function smooth(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
    function gauss(x) { return Math.exp(-x * x); }
    function angDiff(a, b) {
      var d = a - b;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      return d;
    }

    /* ---------- Tronco + cabeza: un solo tubo continuo ---------- */
    /* Perfil [y, semiancho, semiprofundidad, centroZ]: cadera,
       cintura, pecho, hombros, cuello y cabeza sin cortes. La faja
       y el cuello de la camiseta son pequeños bultos del propio
       perfil, pintados después: ropa con grosor pero sin pieza. */
    var profile = [
      [0.795, 0.105, 0.088, 0.000], [0.850, 0.168, 0.128, 0.000],
      [0.920, 0.192, 0.142, 0.000], [0.980, 0.186, 0.138, 0.004],
      [1.015, 0.180, 0.135, 0.008], [1.045, 0.186, 0.142, 0.010],
      [1.070, 0.194, 0.148, 0.011], [1.105, 0.192, 0.146, 0.012],
      [1.130, 0.172, 0.130, 0.013], [1.180, 0.174, 0.130, 0.015],
      [1.255, 0.192, 0.137, 0.016], [1.320, 0.212, 0.144, 0.015],
      [1.400, 0.234, 0.148, 0.012], [1.460, 0.244, 0.144, 0.008],
      [1.520, 0.232, 0.130, 0.004], [1.570, 0.192, 0.112, 0.002],
      [1.605, 0.128, 0.096, 0.002], [1.630, 0.070, 0.064, 0.004],
      [1.665, 0.060, 0.056, 0.006], [1.695, 0.072, 0.068, 0.010],
      [1.720, 0.086, 0.080, 0.013], [1.755, 0.094, 0.088, 0.015],
      [1.795, 0.097, 0.092, 0.014], [1.835, 0.092, 0.090, 0.010],
      [1.875, 0.078, 0.079, 0.005], [1.905, 0.056, 0.058, 0.002],
      [1.925, 0.030, 0.032, 0.000], [1.938, 0.006, 0.007, 0.000]
    ];
    function profileAt(y) {
      if (y <= profile[0][0]) return profile[0].slice(1);
      for (var i = 1; i < profile.length; i++) {
        if (y <= profile[i][0]) {
          var a = profile[i - 1], b = profile[i];
          var t = smooth((y - a[0]) / (b[0] - a[0]));
          return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t,
            a[3] + (b[3] - a[3]) * t];
        }
      }
      return profile[profile.length - 1].slice(1);
    }
    function hairlineAt(phi) {
      var s = Math.sin(phi); /* 1 = frente, -1 = nuca */
      if (hair === 'rapado') return 1.825 + 0.030 * s;
      if (hair === 'cresta') return 1.835 + 0.020 * s;
      return 1.805 + 0.045 * s;
    }
    /* Dorsal pintado en la malla: mapa de bits 5x7 sobre el pecho
       y la espalda. Al girar se escorza con la superficie. */
    var DIGITS = {
      '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
      '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
      '2': ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
      '3': ['11111', '00010', '00100', '00010', '00001', '10001', '01110'],
      '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
      '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
      '6': ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
      '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
      '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
      '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100']
    };
    function digitZone(x, y, front) {
      var rows = DIGITS[digit[0]] || DIGITS['1'];
      var y0 = front ? 1.330 : 1.345, y1 = front ? 1.495 : 1.515;
      if (y < y0 || y > y1 || Math.abs(x) > 0.066 * bw) return null;
      var col = Math.floor((x + 0.066 * bw) / (0.132 * bw) * 5);
      var row = Math.floor((y1 - y) / (y1 - y0) * 7);
      if (!front) col = 4 - col; /* dorsal legible desde detrás */
      if (col < 0 || col > 4 || row < 0 || row > 6) return null;
      return rows[row].charAt(col) === '1' ? 'number' : null;
    }
    function centralZone(x, y, z, phi) {
      var front = Math.sin(phi) > 0.25, back = Math.sin(phi) < -0.25;
      var side = Math.abs(Math.cos(phi));
      if (y < 1.040) { /* pantalón pintado sobre la cadera */
        if (side > 0.965 && y > 0.84) return 'shortsStripe';
        return 'shorts';
      }
      if (y < 1.62) { /* camiseta + faja, todo superficie */
        if (y >= 1.038 && y <= 1.158) {
          if (front && Math.abs(x) < 0.056 && y > 1.072 && y < 1.124) return 'buckle';
          if (y < 1.058 || y > 1.138) return 'fajaTrim';
          return 'faja';
        }
        if (front || back) {
          var dz = digitZone(x, y, front);
          if (dz) return dz;
        }
        if (y > 1.258 && y < 1.288) return 'stripe';
        if (y >= 1.288 && y < 1.302) return 'jerseyDark';
        if (front && y > 1.415 && y < 1.470 && x > -0.162 && x < -0.108) return 'crest';
        if (y > 1.585 && front && Math.abs(x) < 0.055) return 'stripe';
        if (side > 0.94 && y < 1.34) return 'jerseyDark';
        return 'jersey';
      }
      if (y < 1.685) return 'skinDark'; /* cuello */
      /* Cabeza: pelo, cara y rasgos pintados en la misma malla. */
      if (hair === 'cresta' && y > 1.815 && Math.abs(x) < 0.030 &&
          z > -0.115 && z < 0.105) return 'hair';
      if (y > hairlineAt(phi)) return 'hair';
      if (front) {
        var ax = Math.abs(x);
        if (y > 1.793 && y < 1.803 && ax > 0.016 && ax < 0.068) return 'hair';
        if (y > 1.753 && y < 1.777 && Math.abs(ax - 0.040) < 0.014) {
          return (Math.abs(ax - 0.040) < 0.0075 && y > 1.756 && y < 1.774)
            ? 'eye' : 'eyeWhite';
        }
        if (y > 1.686 && y < 1.700 && ax < 0.029) return 'lip';
        if (y > 1.700 && y < 1.716 && ax > 0.038 && ax < 0.072) return 'cheek';
      }
      return 'skin';
    }
    var SEG = COMP ? 18 : LOW ? 30 : 64, rings = [];
    for (var yy = 0.795; yy <= 1.939; yy += (yy > 1.60 ? 0.0085 : 0.016) * (COMP ? 3.4 : LOW ? 2.1 : 1)) {
      rings.push(Math.min(yy, 1.938));
    }
    if (rings[rings.length - 1] < 1.938) rings.push(1.938);
    var ringIdx = rings.map(function (y) {
      var pr = profileAt(y), rx = pr[0] * bw, rz = pr[1] * bw, cz = pr[2];
      /* Sección redondeada-rectangular en el torso, ovalada en la
         cabeza: hombros y pecho con forma, no un cilindro. */
      var p = y < 1.60 ? 0.97 : 0.97 + 0.03 * smooth((y - 1.60) / 0.12);
      var idx = [];
      for (var j = 0; j < SEG; j++) {
        var phi = j / SEG * Math.PI * 2;
        var c = Math.cos(phi), s = Math.sin(phi);
        var x = rx * Math.sign(c) * Math.pow(Math.abs(c), p);
        var z = cz + rz * Math.sign(s) * Math.pow(Math.abs(s), p);
        /* Volumen esculpido en los propios vértices: pectorales,
           glúteos, nariz, orejas y pelo con grosor. Nada se añade
           encima: la superficie misma se abulta, sin costuras. */
        var bump = 0;
        bump += 0.016 * gauss(angDiff(phi, Math.PI / 2 - 0.52) / 0.42) *
          gauss((y - 1.405) / 0.075);
        bump += 0.016 * gauss(angDiff(phi, Math.PI / 2 + 0.52) / 0.42) *
          gauss((y - 1.405) / 0.075);
        bump += 0.020 * gauss(angDiff(phi, -Math.PI / 2 - 0.50) / 0.45) *
          gauss((y - 0.945) / 0.080);
        bump += 0.020 * gauss(angDiff(phi, -Math.PI / 2 + 0.50) / 0.45) *
          gauss((y - 0.945) / 0.080);
        bump += 0.024 * gauss(angDiff(phi, Math.PI / 2) / 0.16) *
          gauss((y - 1.722) / 0.030); /* nariz */
        bump += 0.011 * gauss(angDiff(phi, 0) / 0.20) * gauss((y - 1.752) / 0.035);
        bump += 0.011 * gauss(angDiff(phi, Math.PI) / 0.20) *
          gauss((y - 1.752) / 0.035); /* orejas */
        var hl = hairlineAt(phi);
        if (y > hl) {
          var thick = hair === 'rapado' ? 0.0035 : hair === 'cresta' ? 0.005 : 0.011;
          bump += thick * smooth((y - hl) / 0.055);
        }
        if (hair === 'corto') { /* tupé: la superficie sube delante */
          bump += 0.013 * gauss(angDiff(phi, Math.PI / 2) / 0.55) *
            gauss((y - 1.862) / 0.045);
        }
        x += Math.cos(phi) * bump;
        z += Math.sin(phi) * bump;
        /* Pose del tronco (v7.4): inclinación y giro de hombros se
           aplican a los vértices del tubo continuo, creciendo desde
           la cadera; la cabeza gira menos que los hombros (mira al
           sector). Sin cortes: el tubo se dobla, no se parte. */
        if (lean || twist) {
          var bendT = smooth((y - 0.98) / 0.62);
          z += lean * bendT * 0.55;
          var tw = twist * bendT * (y > 1.62 ? 0.45 : 1);
          if (tw) {
            var czw = cz + lean * bendT * 0.55;
            var dxw = x, dzw = z - czw;
            var cosW = Math.cos(tw), sinW = Math.sin(tw);
            x = dxw * cosW - dzw * sinW;
            z = czw + dxw * sinW + dzw * cosW;
          }
        }
        var vy = y;
        if (hair === 'cresta' && y > 1.80) { /* cresta esculpida */
          vy += 0.085 * gauss(x / 0.030) * smooth((y - 1.80) / 0.07) *
            (z > -0.12 && z < 0.11 ? 1 : 0.25);
        }
        idx.push(V(x, vy, z));
      }
      return idx;
    });
    for (var ri = 0; ri < rings.length - 1; ri++) {
      for (var sj = 0; sj < SEG; sj++) {
        var sj1 = (sj + 1) % SEG;
        var phiM = (sj + 0.5) / SEG * Math.PI * 2;
        var yM = (rings[ri] + rings[ri + 1]) / 2;
        var cIdx = [ringIdx[ri][sj], ringIdx[ri][sj1],
          ringIdx[ri + 1][sj1], ringIdx[ri + 1][sj]];
        var cx = 0, cz2 = 0;
        cIdx.forEach(function (vi) { cx += vertices[vi][0] / 4; cz2 += vertices[vi][2] / 4; });
        quad(cIdx[0], cIdx[1], cIdx[2], cIdx[3],
          centralZone(cx, yM, cz2, phiM), [0, yM, profileAt(yM)[2]]);
      }
    }
    /* Tapa inferior de la cadera (entre las piernas). */
    var capC = V(0, 0.782, 0);
    for (var cj = 0; cj < SEG; cj++) {
      quad(capC, ringIdx[0][cj], ringIdx[0][(cj + 1) % SEG],
        ringIdx[0][(cj + 1) % SEG], 'shorts', [0, 0.90, 0]);
    }

    /* ---------- Tubos de miembros, misma malla ---------- */
    /* Camino suave (Catmull-Rom) con radio por punto de control:
       el músculo es el radio del tubo, la ropa es su color. */
    function samplePath(controls, perSeg) {
      if (LOW) perSeg = Math.max(3, Math.round(perSeg / (COMP ? 3.2 : 2)));
      var pts = [];
      function cr(p0, p1, p2, p3, t) {
        var t2 = t * t, t3 = t2 * t;
        return [0, 1, 2].map(function (k) {
          return 0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t +
            (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 +
            (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3);
        });
      }
      for (var i = 0; i < controls.length - 1; i++) {
        var c0 = controls[Math.max(0, i - 1)], c1 = controls[i];
        var c2 = controls[i + 1], c3 = controls[Math.min(controls.length - 1, i + 2)];
        for (var k = 0; k < perSeg; k++) {
          var t = k / perSeg, ts = smooth(t);
          pts.push({ p: cr(c0.p, c1.p, c2.p, c3.p, t),
            r: (c1.r + (c2.r - c1.r) * ts) * bw,
            flat: (c1.flat || 1) + ((c2.flat || 1) - (c1.flat || 1)) * ts });
        }
      }
      var last = controls[controls.length - 1];
      pts.push({ p: last.p.slice(), r: last.r * bw, flat: last.flat || 1 });
      var s = 0;
      pts.forEach(function (pt, i2) {
        if (i2) s += Math.hypot(pt.p[0] - pts[i2 - 1].p[0],
          pt.p[1] - pts[i2 - 1].p[1], pt.p[2] - pts[i2 - 1].p[2]);
        pt.s = s;
      });
      return pts;
    }
    function tube(samples, seg, zoneFn) {
      if (LOW) seg = Math.max(9, Math.round(seg / (COMP ? 3 : 2)));
      var idx = [], normal = [1, 0, 0];
      samples.forEach(function (sm, i) {
        var a = samples[Math.max(0, i - 1)].p;
        var b = samples[Math.min(samples.length - 1, i + 1)].p;
        var tan = norm(sub(b, a));
        /* Transporte paralelo: la sección no gira de golpe en el
           codo/rodilla/tobillo, así la ropa pintada no se retuerce. */
        normal = norm(sub(normal, tan.map(function (v) { return v * dot(normal, tan); })));
        if (!isFinite(normal[0]) || Math.hypot(normal[0], normal[1], normal[2]) < 0.1) {
          normal = Math.abs(tan[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
          normal = norm(sub(normal, tan.map(function (v) { return v * dot(normal, tan); })));
        }
        var bin = norm(cross(tan, normal));
        var ring = [];
        for (var j = 0; j < seg; j++) {
          var th = j / seg * Math.PI * 2;
          var off = [0, 1, 2].map(function (k2) {
            return (normal[k2] * Math.cos(th) + bin[k2] * Math.sin(th)) * sm.r;
          });
          off[1] *= sm.flat; /* pie/mano aplanados en vertical */
          ring.push(V(sm.p[0] + off[0], sm.p[1] + off[1], sm.p[2] + off[2]));
        }
        idx.push(ring);
      });
      for (var i2 = 0; i2 < samples.length - 1; i2++) {
        for (var j2 = 0; j2 < seg; j2++) {
          var j3 = (j2 + 1) % seg;
          var quadIdx = [idx[i2][j2], idx[i2][j3], idx[i2 + 1][j3], idx[i2 + 1][j2]];
          var cen = [0, 0, 0];
          quadIdx.forEach(function (vi) {
            cen[0] += vertices[vi][0] / 4; cen[1] += vertices[vi][1] / 4;
            cen[2] += vertices[vi][2] / 4;
          });
          var axis = [(samples[i2].p[0] + samples[i2 + 1].p[0]) / 2,
            (samples[i2].p[1] + samples[i2 + 1].p[1]) / 2,
            (samples[i2].p[2] + samples[i2 + 1].p[2]) / 2];
          var thM = (j2 + 0.5) / seg * Math.PI * 2;
          quad(quadIdx[0], quadIdx[1], quadIdx[2], quadIdx[3],
            zoneFn(samples[i2], samples[i2 + 1], thM, cen, sub(cen, axis)), axis);
        }
      }
      return idx;
    }
    function C(x, y, z, r, flat) { return { p: [x, y, z], r: r, flat: flat || 1 }; }

    /* Brazos: manga, puño, codera y guante pintados por distancia
       recorrida sobre el propio brazo. Nacen dentro del tronco. */
    function arm(side, raised) {
      var sh = [side * 0.255 * bw, 1.515, side < 0 ? 0.012 : -0.012];
      var el = raised ? [0.405 * bw, 1.320, -0.020] : [-0.375 * bw, 1.260, 0.070];
      var wr = raised ? [0.352 * bw, 1.575, 0.082] : [-0.318 * bw, 1.065, 0.148];
      var hd = raised ? [0.346 * bw, 1.655, 0.102] : [-0.302 * bw, 0.995, 0.168];
      /* Pose (v7.4): el hombro sigue al tronco (lean/twist) y codo/
         mano van a donde diga la postura (atrás en el cruce, arriba
         en la suelta, latigazo en el vuelo). La muñeca se interpola
         entre codo y mano para que el tubo no se quiebre. */
      var ap = (raised ? pose.armT : pose.armF) || {};
      sh[2] += lean * 0.30 - side * twist * 0.20;
      if (Array.isArray(ap.elbow) && ap.elbow.every(isFinite)) {
        /* Articulación completa (v7.5, competición): el tubo sigue
           hombro-codo-mano de la zancada IK tal cual. */
        el = ap.elbow.slice();
        if (Array.isArray(ap.hand) && ap.hand.every(isFinite)) hd = ap.hand.slice();
      } else {
        if (isFinite(ap.elbowY)) el[1] = Number(ap.elbowY);
        if (isFinite(ap.elbowZ)) el[2] = Number(ap.elbowZ);
        if (isFinite(ap.handY)) hd[1] = Number(ap.handY);
        if (isFinite(ap.handZ)) hd[2] = Number(ap.handZ);
        el[2] += lean * 0.22; hd[2] += lean * 0.34;
      }
      wr = [el[0] + (hd[0] - el[0]) * 0.78, el[1] + (hd[1] - el[1]) * 0.78,
        el[2] + (hd[2] - el[2]) * 0.78];
      var samples = samplePath([
        C(side * 0.150 * bw, 1.500, 0, 0.088),
        C(sh[0], sh[1], sh[2], 0.100),
        C((sh[0] + el[0]) / 2, (sh[1] + el[1]) / 2, (sh[2] + el[2]) / 2, 0.080),
        C(el[0], el[1], el[2], 0.060),
        C((el[0] + wr[0]) / 2, (el[1] + wr[1]) / 2, (el[2] + wr[2]) / 2, 0.069),
        C(wr[0], wr[1], wr[2], 0.045),
        C(hd[0], hd[1], hd[2], 0.053, 0.82),
        C(hd[0] + (hd[0] - wr[0]) * 0.55, hd[1] + (hd[1] - wr[1]) * 0.55,
          hd[2] + (hd[2] - wr[2]) * 0.55, 0.020, 0.8)
      ], 8);
      /* Zonas por fracción del brazo (v7.4): con la pose el brazo se
         extiende y la distancia absoluta movía la codera/guante
         hasta hacerlos desaparecer; la fracción los mantiene en el
         codo y la mano en cualquier postura. */
      var armTotal = samples[samples.length - 1].s || 1;
      tube(samples, 26, function (a, b) {
        var s = (a.s + b.s) / 2, f = s / armTotal;
        if (f < 0.355) return 'jersey';           /* manga */
        if (f < 0.41) return 'stripe';            /* puño de la manga */
        if (raised && f > 0.575 && f < 0.735) {
          return (f < 0.605 || f > 0.705) ? 'coderaTrim' : 'codera';
        }
        if (raised && f > 0.825) return 'glove';  /* guante */
        return 'skin';
      });
      return hd;
    }
    arm(-1, false);
    var handR = arm(1, true);

    /* Piernas: pernera, dobladillo, calcetín y zapatilla pintados
       sobre la pierna; el pie es el final del mismo tubo. */
    function leg(side, shoeZone) {
      var hip = [side * 0.125 * bw, 0.945, side < 0 ? 0.015 : -0.015];
      var knee = [side * 0.188 * bw, 0.552, side < 0 ? 0.072 : -0.028];
      var ank = [side * 0.182 * bw, 0.128, side < 0 ? 0.105 : -0.078];
      /* Pose (v7.4): swing desplaza el pie adelante/atrás, lift lo
         levanta en el balanceo, bend adelanta la rodilla y cross lo
         cruza hacia el otro lado (pasos cruzados de verdad). Todo
         sobre los puntos de control: la pierna sigue siendo el
         mismo tubo con pernera, calcetín y zapatilla pintados. */
      var lp = (side < 0 ? pose.legL : pose.legR) || {};
      var lift = Math.max(0, pnum(lp.lift, 0));
      if (Array.isArray(lp.knee) && lp.knee.every(isFinite) &&
          Array.isArray(lp.ankle) && lp.ankle.every(isFinite)) {
        /* Articulación completa (v7.5, competición): rodilla y
           tobillo de la zancada IK; el tubo los sigue con su radio. */
        knee = lp.knee.slice(); ank = lp.ankle.slice();
        lift = Math.max(0, ank[1] - 0.128);
      } else {
        var swing = pnum(lp.swing, 0), bend = pnum(lp.bend, 0),
          cross = pnum(lp.cross, 0);
        knee[2] += swing * 0.48 + bend * 0.55;
        knee[1] += lift * 0.45 + bend * 0.10;
        knee[0] += cross * 0.55;
        ank[2] += swing - bend * 0.22;
        ank[1] += lift;
        ank[0] += cross;
      }
      var footY = lift;
      function mixC(a, b, t, r, flat) {
        return C(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t,
          a[2] + (b[2] - a[2]) * t, r, flat);
      }
      var samples = samplePath([
        C(side * 0.095 * bw, 1.020, 0, 0.118),
        C(hip[0], hip[1], hip[2], 0.124),
        mixC(hip, knee, 0.45, 0.114),
        mixC(hip, knee, 0.74, 0.100),
        C(knee[0], knee[1], knee[2], 0.073),
        mixC(knee, ank, 0.34, 0.086),
        mixC(knee, ank, 0.68, 0.058),
        C(ank[0], ank[1], ank[2], 0.046),
        C(ank[0], 0.052 + footY, ank[2] - 0.048, 0.050, 0.70),
        C(ank[0], 0.044 + footY, ank[2] + 0.055, 0.049, 0.66),
        C(ank[0], 0.040 + footY, ank[2] + 0.135, 0.041, 0.64),
        C(ank[0], 0.036 + footY, ank[2] + 0.185, 0.016, 0.7)
      ], 9);
      var legTotal = samples[samples.length - 1].s || 1;
      tube(samples, 26, function (a, b, th, cen, off) {
        var s = (a.s + b.s) / 2, f = s / legTotal;
        if (f > 0.82) { /* zapatilla: suela abajo, cordones arriba */
          if (off[1] < -0.020) return 'sole';
          if (Math.abs(off[0]) > 0.040 && f > 0.89 && f < 0.95) return 'stripe';
          if (off[1] > 0.018 && f > 0.90 && f < 0.99 &&
              Math.floor((f - 0.90) / 0.028) % 2 === 0) return 'stripe';
          return shoeZone;
        }
        if (f < 0.31) return f > 0.265 ? 'shortsHem' : 'shorts';
        if (f > 0.70) return f < 0.745 ? 'jersey' : 'sock'; /* calcetín */
        return 'skin';
      });
    }
    leg(-1, 'shoeL');
    leg(1, 'shoeR');

    /* Coleta: tubo que nace dentro de la cabeza, misma malla. */
    if (hair === 'coleta') {
      tube(samplePath([
        C(0, 1.845, -0.055, 0.040), C(0.004, 1.800, -0.125, 0.043),
        C(0.016, 1.660, -0.168, 0.036), C(0.024, 1.520, -0.178, 0.027),
        C(0.026, 1.455, -0.172, 0.012)
      ], 6), 20, function () { return 'hair'; });
    }

    /* Jabalina agarrada: tubo en la misma malla y la misma pasada,
       así la mano la tapa y la destapa como un objeto de verdad. */
    if (pose.noJavelin) {
      var zoneCounts0 = {};
      faces.forEach(function (f) { zoneCounts0[f.zone] = (zoneCounts0[f.zone] || 0) + 1; });
      var minY0 = 99, maxY0 = -99, maxX0 = 0;
      vertices.forEach(function (v) {
        minY0 = Math.min(minY0, v[1]); maxY0 = Math.max(maxY0, v[1]);
        maxX0 = Math.max(maxX0, Math.abs(v[0]));
      });
      return { vertices: vertices, faces: faces, zoneCounts: zoneCounts0,
        height: Math.round((maxY0 - minY0) * 1000) / 1000,
        width: Math.round(maxX0 * 2 * 1000) / 1000, handR: handR };
    }
    var dir = (Array.isArray(pose.javDir) && pose.javDir.length === 3 &&
      pose.javDir.every(isFinite))
      ? norm(pose.javDir.slice()) : norm([0.34, 0.88, 0.38]);
    function along(t) {
      return [handR[0] + dir[0] * t, handR[1] + dir[1] * t, handR[2] + dir[2] * t];
    }
    var javSamples = [];
    [[-0.84, 0.011], [-0.78, 0.015], [-0.55, 0.019], [-0.14, 0.021],
     [-0.12, 0.028], [0.16, 0.028], [0.20, 0.020], [0.74, 0.015],
     [0.86, 0.011], [1.04, 0.0015]].forEach(function (pt) {
      var p = along(pt[0]);
      javSamples.push({ p: p, r: pt[1], flat: 1, s: pt[0] + 0.84 });
    });
    tube(javSamples, 20, function (a, b) {
      var t = (a.s + b.s) / 2 - 0.84;
      if (t < -0.55) return 'javCola';
      if (t < -0.13) return 'javAsta';
      if (t < 0.18) return Math.floor((t + 0.13) / 0.045) % 2 ? 'javGrip' : 'javGripDark';
      if (t < 0.80) return 'javAsta';
      return 'javPunta';
    });

    /* Resumen por zona: la verificación comprueba que ninguna zona
       de ropa falta y que el recuento no depende del ángulo. */
    var zoneCounts = {};
    faces.forEach(function (f) { zoneCounts[f.zone] = (zoneCounts[f.zone] || 0) + 1; });
    var minY = 99, maxY = -99, maxX = 0;
    vertices.forEach(function (v) {
      minY = Math.min(minY, v[1]); maxY = Math.max(maxY, v[1]);
      maxX = Math.max(maxX, Math.abs(v[0]));
    });
    return { vertices: vertices, faces: faces, zoneCounts: zoneCounts,
      height: Math.round((maxY - minY) * 1000) / 1000,
      width: Math.round(maxX * 2 * 1000) / 1000, handR: handR };
  }

  /* Jabalina en vuelo sin huecos (v7.1): la lista de tramos cubre el
     eje entero de cola a punta con solapes, así ningún cacho puede
     desaparecer en pleno vuelo (antes faltaba el tramo entre el
     encordado y la punta). t: posición sobre el eje en metros desde
     el centro; cada tramo solapa con el siguiente. */
  function flightJavelinSegments() {
    return [
      { id: 'cola', from: -1.72, to: -1.05, width: 0.105 },
      { id: 'astaTrasera', from: -1.12, to: -0.1, width: 0.098 },
      { id: 'encordado', from: -0.2, to: 0.24, width: 0.155 },
      { id: 'astaDelantera', from: 0.16, to: 1.42, width: 0.094 },
      { id: 'punta', from: 1.34, to: 1.84, width: 0.13 }
    ];
  }
  /* Recorte de un segmento contra el plano cercano (v7.1): si un
     extremo cruza detrás de la cámara se recorta en el plano, no se
     borra el segmento entero. a/b en espacio de cámara {x,y,z}. */
  function nearClipSegment(a, b, near) {
    var n = isFinite(near) && near > 0 ? near : 0.8;
    if (!a || !b || !isFinite(a.z) || !isFinite(b.z)) return null;
    var aIn = a.z >= n, bIn = b.z >= n;
    if (!aIn && !bIn) return null;
    if (aIn && bIn) return { a: a, b: b, clipped: false };
    var t = (n - a.z) / (b.z - a.z);
    var mid = { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: n };
    return aIn ? { a: a, b: mid, clipped: true } : { a: mid, b: b, clipped: true };
  }
  /* Rejilla de ritmo (v7.1, como Rhythm Heaven/Guitar Hero): el toque
     se juzga contra el pulso más cercano de la rejilla anclada al
     inicio de la sección, no solo contra el toque anterior; así un
     apoyo bueno tras uno malo vuelve a entrar en ritmo. Devuelve el
     desfase en ms y la lectura. Solo feedback: la calidad numérica
     de la sección no cambia. */
  function beatGrid(elapsedMs, targetMs) {
    var target = isFinite(targetMs) && targetMs > 0 ? targetMs : CADENCE_TARGET_MS.frente;
    if (!isFinite(elapsedMs) || elapsedMs < 0) {
      return { offsetMs: 0, beat: 0, rating: 'salida', label: '¡Vamos!', score: 0.6 };
    }
    var beat = Math.round(elapsedMs / target);
    var offset = elapsedMs - beat * target;
    var a = Math.abs(offset);
    var rating = a <= target * 0.2 ? 'perfecto' : a <= target * 0.36 ? 'bien'
      : offset < 0 ? 'pronto' : 'tarde';
    return {
      offsetMs: Math.round(offset), beat: beat, rating: rating,
      label: rating === 'perfecto' ? '¡En el pulso!' : rating === 'bien' ? 'Bien'
        : rating === 'pronto' ? 'Un pelín pronto' : 'Un pelín tarde',
      score: rating === 'perfecto' ? 1 : rating === 'bien' ? 0.8 : 0.45
    };
  }
  /* Cadena de flujo (v7.1, como el «timed finishing» de FIFA y los
     medidores de NBA 2K): encadenar secciones buenas sube el flujo
     y el juego lo celebra (hitstop, grada, tono); fallar lo enfría.
     Es presentación y lectura: no toca potencia ni curva. */
  function flowChain(events) {
    var list = Array.isArray(events) ? events : [];
    var flow = 0, best = 0, perfects = 0;
    list.forEach(function (q) {
      var v = isFinite(q) ? clamp01(q) : 0;
      if (v >= 0.88) { flow += 2; perfects++; }
      else if (v >= 0.68) flow += 1;
      else if (v < 0.45) flow = Math.max(0, flow - 2);
      best = Math.max(best, flow);
    });
    var tier = flow >= 7 ? 'en llamas' : flow >= 5 ? 'caliente'
      : flow >= 3 ? 'en ritmo' : flow >= 1 ? 'arrancando' : 'frío';
    return { flow: flow, best: best, perfects: perfects, tier: tier,
      label: flow >= 7 ? '¡EN LLAMAS!' : flow >= 5 ? '¡Caliente!'
        : flow >= 3 ? 'En ritmo' : flow >= 1 ? 'Arrancando' : 'A calentar' };
  }
  /* Nota de fase (v7.4, como el feedback por tiro de NBA 2K/FIFA):
     cada sección deja su nota visible en la cadena de fases, para
     saber de un vistazo dónde se ganó o se perdió el lanzamiento.
     Solo lectura: la calidad numérica no cambia. */
  function phaseGrade(quality) {
    var q = isFinite(quality) ? clamp01(quality) : 0;
    var pct = Math.round(q * 100);
    if (q >= 0.88) return { letter: 'S', label: '¡Perfecta!', pct: pct, cls: 'q-great' };
    if (q >= 0.72) return { letter: 'A', label: 'Muy bien', pct: pct, cls: 'q-good' };
    if (q >= 0.55) return { letter: 'B', label: 'Bien', pct: pct, cls: 'q-good' };
    if (q >= 0.40) return { letter: 'C', label: 'Regular', pct: pct, cls: 'q-mid' };
    return { letter: 'D', label: 'Floja', pct: pct, cls: 'q-bad' };
  }
  /* Fase del pulso (v7.4, anillo de ritmo tipo Rhythm Heaven/osu!):
     0 justo en el pulso, crece hasta el siguiente. La interfaz
     cierra un anillo sobre el objetivo con esta fase, así el
     «cuándo tocar» se ve venir en vez de adivinarse. */
  function beatPhase(elapsedMs, targetMs) {
    var target = isFinite(targetMs) && targetMs > 0 ? targetMs : CADENCE_TARGET_MS.frente;
    var t = isFinite(elapsedMs) ? Math.max(0, Number(elapsedMs)) : 0;
    var phase = (t / target) % 1;
    return { phase: Math.round(phase * 1000) / 1000,
      msToBeat: Math.round((1 - phase) * target),
      beat: Math.floor(t / target) };
  }
  /* Zonas de riesgo del bloqueo (v7.4): la barra SEGURO → CLAVA →
     LÍMITE → FALTA con los mismos umbrales que blockFeedback, para
     que el riesgo/recompensa se lea antes de tocar, no después. */
  function blockRiskZones() {
    return [
      { id: 'pronto', label: 'PRONTO', from: 0, to: 0.62, cls: 'risk-early' },
      { id: 'seguro', label: 'SEGURO', from: 0.62, to: 0.68, cls: 'risk-safe' },
      { id: 'clavado', label: '¡CLAVA!', from: 0.68, to: 0.76, cls: 'risk-perfect' },
      { id: 'limite', label: 'LÍMITE', from: 0.76, to: 0.82, cls: 'risk-limit' },
      { id: 'tarde', label: 'FALTA', from: 0.82, to: 1, cls: 'risk-foul' }
    ];
  }
  function blockRiskAt(timing) {
    var t = clamp01(timing);
    var zones = blockRiskZones();
    for (var i = 0; i < zones.length; i++) {
      if (t >= zones[i].from && (t < zones[i].to || i === zones.length - 1)) return zones[i];
    }
    return zones[zones.length - 1];
  }
  /* Guía de suelta en vivo (v7.1, como la flecha de Wii Sports/Golf
     Clash): mientras deslizas, el juego lee dirección, recorrido y
     velocidad y te dice si vas recto, corto o listo para soltar. */
  function releaseGuide(points) {
    var pts = (Array.isArray(points) ? points : []).filter(function (p) {
      return p && isFinite(p.x) && isFinite(p.y) && isFinite(p.t);
    });
    if (pts.length < 2) return { state: 'espera', label: 'Desliza hacia arriba…', progress: 0, straight: 1 };
    var first = pts[0], last = pts[pts.length - 1];
    var dx = last.x - first.x, dy = first.y - last.y;
    var progress = clamp01(dy / 170);
    var straight = dy > 8 ? clamp01(1 - Math.abs(dx) / Math.max(30, dy * 0.75)) : 1;
    var dt = Math.max(1, last.t - first.t);
    var speed = Math.hypot(dx, dy) / dt;
    var state = dy < 18 ? 'espera' : straight < 0.55 ? 'torcido'
      : progress >= 0.82 && speed > 0.55 ? 'listo'
      : progress >= 0.45 ? 'acelera' : 'sigue';
    return { state: state, progress: Math.round(progress * 100) / 100,
      straight: Math.round(straight * 100) / 100,
      label: state === 'listo' ? '¡Latigazo! Suelta ya'
        : state === 'torcido' ? '¡Recto, que se desvía!'
        : state === 'acelera' ? 'Sigue acelerando…'
        : state === 'sigue' ? 'Arriba, arriba…' : 'Desliza hacia arriba…' };
  }
  /* Ritmo toque a toque (v7.0): cada apoyo se juzga contra la
     cadencia objetivo en el momento, como un juego de ritmo.
     Perfecto suma combo; pronto/tarde lo rompe. Solo feedback y
     lectura: la calidad de la sección sigue saliendo de
     frontRunQuality/crossoverQuality, equilibrio intacto. */
  function tapBeat(intervalMs, targetMs) {
    var target = isFinite(targetMs) && targetMs > 0 ? targetMs : CADENCE_TARGET_MS.frente;
    if (!isFinite(intervalMs) || intervalMs <= 0) {
      return { rating: 'salida', label: '¡Vamos!', score: 0.6, combo: false };
    }
    var ratio = intervalMs / target;
    if (ratio >= 0.86 && ratio <= 1.16) {
      return { rating: 'perfecto', label: '¡Perfecto!', score: 1, combo: true };
    }
    if (ratio >= 0.72 && ratio <= 1.34) {
      return { rating: 'bien', label: 'Bien', score: 0.78, combo: true };
    }
    if (ratio < 0.72) {
      return { rating: 'pronto', label: '¡Demasiado rápido!', score: 0.42, combo: false };
    }
    return { rating: 'tarde', label: '¡Te frenas!', score: 0.42, combo: false };
  }
  /* Bloqueo con riesgo/recompensa legible (v7.0): el centro clava,
     el borde tardío es «al límite» (más transferencia, roza la
     falta) y pronto es seguro pero frena. La calidad numérica sigue
     siendo blockQuality; esto es la lectura para el jugador. */
  function blockFeedback(timing) {
    var b = blockQuality(timing);
    var t = b.timing;
    if (t >= 0.68 && t <= 0.76) return { id: 'clavado', label: '¡CLAVADO!', risk: 'justo', quality: b.quality };
    if (t > 0.76 && t <= 0.82) return { id: 'limite', label: '¡AL LÍMITE!', risk: 'alto', quality: b.quality };
    if (t >= 0.62 && t < 0.68) return { id: 'seguro', label: 'Seguro', risk: 'bajo', quality: b.quality };
    if (t < 0.62) return { id: 'pronto', label: 'Pronto: frenaste', risk: 'bajo', quality: b.quality };
    return { id: 'tarde', label: 'Tarde: casi falta', risk: 'muy alto', quality: b.quality };
  }
  /* Suelta por trayectoria (v7.0): ya no vale solo «deslizar rápido».
     Se lee el camino del dedo: velocidad punta, rectitud real
     (desviación lateral del camino), latigazo (aceleración al final
     del gesto, como el brazo de verdad) y dirección. Calibrada en el
     mismo rango que swipeStability: gesto bueno ~0,9, perfecto ~0,98,
     torcido o flojo baja sin regalar ni hundir. points: [{x,y,t}]. */
  function releaseQuality(points) {
    var pts = (Array.isArray(points) ? points : []).filter(function (p) {
      return p && isFinite(p.x) && isFinite(p.y) && isFinite(p.t);
    });
    if (pts.length < 2) return { stability: 0.62, label: 'Toque flojo', speed: 0, straight: 0, whip: 0 };
    var first = pts[0], last = pts[pts.length - 1];
    var dx = last.x - first.x, dy = first.y - last.y; /* dy>0: hacia arriba */
    var dist = Math.sqrt(dx * dx + dy * dy);
    var dt = Math.max(30, last.t - first.t);
    if (dy <= 0 && dist >= 24) {
      return { stability: 0.45, label: 'Hacia abajo no suelta', speed: 0, straight: 0, whip: 0 };
    }
    if (dist < 24) return { stability: 0.62, label: 'Toque flojo', speed: 0, straight: 0, whip: 0 };
    /* Velocidad punta y latigazo: último tercio contra primer tercio. */
    var peak = 0, early = [], late = [];
    for (var i = 1; i < pts.length; i++) {
      var segDt = Math.max(1, pts[i].t - pts[i - 1].t);
      var segD = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      var v = segD / segDt;
      if (v > peak) peak = v;
      var frac = (pts[i].t - first.t) / dt;
      if (frac < 0.4) early.push(v); else if (frac > 0.6) late.push(v);
    }
    function avg(list) {
      return list.length ? list.reduce(function (a, v) { return a + v; }, 0) / list.length : 0;
    }
    var whipRaw = avg(early) > 0.05 ? avg(late) / avg(early) : 1;
    var whip = clamp01((whipRaw - 0.7) / 1.1); /* acelerar al final = latigazo */
    /* Rectitud: desviación máxima del camino respecto a la recta. */
    var ux = dx / dist, uy = (last.y - first.y) / dist, maxDev = 0;
    pts.forEach(function (p) {
      var dev = Math.abs((p.x - first.x) * uy - (p.y - first.y) * ux);
      if (dev > maxDev) maxDev = dev;
    });
    var straight = clamp01(1 - maxDev / Math.max(18, dist * 0.3));
    var direction = clamp01(dy / dist); /* 1 = recto hacia arriba */
    var speed = clamp01((peak - 0.35) / 1.9);
    var stability = clamp01(0.3 + speed * 0.28 + straight * 0.22 +
      direction * 0.1 + whip * 0.06);
    return {
      stability: Math.round(stability * 1000) / 1000,
      label: stability >= 0.92 ? '¡Latigazo perfecto!'
        : stability >= 0.8 ? 'Suelta limpia'
        : stability >= 0.66 ? 'Suelta correcta'
        : straight < 0.55 ? 'Torcido: la punta se desvía'
        : 'Flojo: desliza más rápido y recto',
      speed: Math.round(speed * 100) / 100,
      straight: Math.round(straight * 100) / 100,
      whip: Math.round(whip * 100) / 100,
      peakVelocity: Math.round(peak * 100) / 100
    };
  }
  /* Vuelo largo e impresionante (v7.0): la presentación dura mucho
     más que antes (~1,6 s): un tiro de 45 m se ve ~3,5 s y uno de
     85 m ~4,5 s, con la cámara yendo con la jabalina. El rival va
     un pelín más rápido para no alargar el partido y el modo
     tranquilo recorta. Siempre por debajo del watchdog (9,5 s). */
  function flightPresentation(result, opts) {
    opts = opts || {};
    var dist = result && isFinite(result.rawDistance) ? Math.max(0, result.rawDistance)
      : result && isFinite(result.distance) ? Math.max(0, result.distance) : 40;
    /* v7.4: un pelín más de vuelo todavía (Víctor: «que dure más y
       sea impresionante»): 45 m ≈ 3,9 s, 85 m ≈ 5,1 s. */
    var ms = 2500 + dist * 30;
    if (opts.rival) ms *= 0.88;
    if (opts.calm) ms *= 0.78;
    ms = Math.max(2000, Math.min(5400, ms));
    if (opts.slowFactor) ms = Math.min(11000, ms * Math.max(1, opts.slowFactor));
    return { durationMs: Math.round(ms), distance: Math.round(dist * 100) / 100,
      big: dist >= 65, epic: dist >= 80 };
  }
  /* Reloj del vuelo (v7.0): salida explosiva, crucero que se
     suspende en el ápice y caída que acelera con frenada de
     clavada en tiros grandes. Monótono 0..1, sin saltos. */
  function flightTimeWarp(raw, big) {
    var p = clamp01(raw);
    /* Suave en los extremos, rápido al principio y al caer. */
    var eased = p * p * (3 - 2 * p);
    var hang = Math.sin(p * Math.PI) * 0.045; /* suspensión en el ápice */
    var warped = p * 0.72 + eased * 0.28 - hang * (p < 0.5 ? 1 : -0.6);
    if (big && p > 0.8) {
      /* Cámara lenta de clavada: el último tramo se estira. */
      var base = 0.8 * 0.72 + (0.8 * 0.8 * (3 - 1.6)) * 0.28 + Math.sin(0.8 * Math.PI) * 0.045 * 0.6;
      warped = base + (p - 0.8) / 0.2 * (1 - base) * 0.82;
      if (p >= 1) warped = 1;
    }
    return Math.round(Math.max(0, Math.min(1, warped)) * 10000) / 10000;
  }
  /* Reacción de la grada (v6.5): la emoción no depende solo de los
     metros absolutos; un 52 que bate tu récord en el decisivo se
     celebra como un 75. Pura y comprobable. */
  function crowdReaction(input) {
    input = input || {};
    var d = isFinite(input.distance) ? Math.max(0, input.distance) : 0;
    var record = isFinite(input.record) ? Math.max(0, input.record) : 0;
    var target = isFinite(input.target) ? Math.max(0, input.target) : 0;
    if (input.foul) return { level: 0.08, label: 'silencio', big: false };
    var level = clamp01(d / 82);
    if (record && d > record) level = Math.max(level, 0.92);
    else if (record && d > record * 0.96) level = Math.max(level, 0.72);
    if (target && d > target) level = Math.max(level, input.decisive ? 0.95 : 0.8);
    if (input.decisive) level = Math.max(level, 0.65);
    return {
      level: Math.round(level * 100) / 100,
      label: level >= 0.9 ? 'estalla' : level >= 0.65 ? 'ruge' :
        level >= 0.4 ? 'aplaude' : 'murmulla',
      big: level >= 0.72
    };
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
  /* Ángulo que conviene según el viento (corregido en v3.0): en
     contra, más bajita/plana y que el viento la suba; a favor, más
     altura para generar sustentación; en calma, ~38°. */
  function windIdealAngle(wind) {
    var w = isFinite(wind) ? Math.max(-6, Math.min(6, wind)) : 0;
    return Math.round(Math.max(33, Math.min(44, 39.5 + w * 0.85)) * 10) / 10;
  }
  function windAdvice(wind) {
    var w = isFinite(wind) ? wind : 0;
    if (w <= -0.8) return { ideal: windIdealAngle(w),
      short: 'En contra: bajita (' + Math.round(windIdealAngle(w)) + '°), el viento la sube.',
      text: 'Viento en contra: lánzala bajita (' + Math.round(windIdealAngle(w)) +
        '°), plana y con la punta puesta: el viento te la sube.' };
    if (w >= 0.8) return { ideal: windIdealAngle(w),
      short: 'A favor: busca altura (' + Math.round(windIdealAngle(w)) + '°).',
      text: 'Viento a favor: busca altura (' +
        Math.round(windIdealAngle(w)) + '°), que el aire no te la sostiene.' };
    return { ideal: windIdealAngle(w),
      short: 'Calma: unos ' + Math.round(windIdealAngle(w)) + '°.',
      text: 'Calma: tu ángulo de siempre, unos ' + Math.round(windIdealAngle(w)) + '°.' };
  }
  /* Nota técnica tipo videojuego (v3.4): S/A/B/C/D según la técnica
     del lanzamiento, para leer de un vistazo cómo lanzaste. */
  function techniqueGrade(score) {
    var n = isFinite(score) ? Math.max(0, Math.min(100, score)) : 0;
    if (n >= 92) return { grade: 'S', label: 'Técnica de final olímpica', score: Math.round(n) };
    if (n >= 82) return { grade: 'A', label: 'Técnica de élite', score: Math.round(n) };
    if (n >= 70) return { grade: 'B', label: 'Técnica sólida', score: Math.round(n) };
    if (n >= 55) return { grade: 'C', label: 'Técnica mejorable', score: Math.round(n) };
    return { grade: 'D', label: 'A pulir con el entrenador', score: Math.round(n) };
  }
  /* Resumen técnico del partido: media, mejor tiro técnico y fase más
     floja, para que el resultado enseñe qué entrenar. */
  function techniqueSummary(throwsList) {
    var list = (Array.isArray(throwsList) ? throwsList : []).filter(function (t) {
      return t && t.tech && isFinite(t.tech.score);
    });
    if (!list.length) return null;
    var avg = list.reduce(function (a, t) { return a + t.tech.score; }, 0) / list.length;
    var best = list.reduce(function (a, t) { return t.tech.score > a.tech.score ? t : a; }, list[0]);
    var phases = [
      { id: 'frente', name: 'carrera de frente', key: 'front' },
      { id: 'cruce', name: 'pasos cruzados', key: 'cross' },
      { id: 'bloqueo', name: 'bloqueo', key: 'block' }
    ].map(function (ph) {
      var vals = list.map(function (t) {
        return t.tech[ph.key] && isFinite(t.tech[ph.key].quality) ? t.tech[ph.key].quality : null;
      }).filter(function (v) { return v != null; });
      return { id: ph.id, name: ph.name,
        quality: vals.length ? vals.reduce(function (a, v) { return a + v; }, 0) / vals.length : 1 };
    });
    var weakest = phases.reduce(function (a, ph) { return ph.quality < a.quality ? ph : a; }, phases[0]);
    var strongest = phases.reduce(function (a, ph) { return ph.quality > a.quality ? ph : a; }, phases[0]);
    return { average: Math.round(avg), grade: techniqueGrade(avg),
      phases: phases.map(function (ph) {
        return { id: ph.id, name: ph.name, pct: Math.round(ph.quality * 100) };
      }),
      bestScore: best.tech.score, bestGrade: techniqueGrade(best.tech.score),
      weakest: weakest, strongest: strongest, throws: list.length };
  }
  /* Guía de forma (v3.5): lee el historial ya guardado y resume los
     últimos partidos para Inicio. Sin premios ni campos nuevos: solo
     información para decidir el siguiente paso. */
  function formGuide(history) {
    var list = (Array.isArray(history) ? history : []).filter(function (h) { return h && h.result; }).slice(0, 5);
    if (!list.length) return null;
    var wins = list.filter(function (h) { return h.result === 'win'; }).length;
    var draws = list.filter(function (h) { return h.result === 'draw'; }).length;
    var best = Math.max.apply(null, list.map(function (h) { return h.you || 0; }));
    var avg = list.reduce(function (a, h) { return a + (h.you || 0); }, 0) / list.length;
    var label = wins >= 4 ? 'En racha: a por el siguiente estadio'
      : wins >= 2 ? 'Buena forma: sigue sumando trofeos'
      : wins === 1 ? 'Forma irregular: revisa cartas listas y viento'
      : 'Toca remontar: mejora equipo y busca nota técnica B o mejor';
    return { played: list.length, wins: wins, draws: draws,
      losses: list.length - wins - draws, best: best,
      average: Math.round(avg * 100) / 100, label: label,
      marks: list.map(function (h) { return h.result === 'win' ? 'V' : h.result === 'draw' ? 'E' : 'D'; }).join(' ') };
  }

  /* Foco de entrenamiento (v3.7): agrega la calidad por fase de los
     últimos partidos guardados y dice qué entrenar, con un consejo
     concreto por fase. Solo información, sin premios. */
  function trainingFocus(history) {
    var list = (Array.isArray(history) ? history : []).filter(function (h) {
      return h && h.techPhases;
    }).slice(0, 10);
    if (!list.length) return null;
    var defs = [
      { id: 'frente', name: 'carrera de frente',
        drill: 'Toca con ritmo constante, como un metrónomo: ni acelerones ni pausas.' },
      { id: 'cruce', name: 'pasos cruzados',
        drill: 'Alterna izquierda-derecha sin mirar el botón y deja la jabalina atrás.' },
      { id: 'bloqueo', name: 'bloqueo',
        drill: 'Espera a la ventana verde: clavar pronto frena y tarde roza la falta.' }
    ];
    var phases = defs.map(function (d) {
      var vals = list.map(function (h) { return h.techPhases[d.id]; })
        .filter(function (v) { return isFinite(v); });
      return { id: d.id, name: d.name, drill: d.drill,
        pct: vals.length ? Math.round(vals.reduce(function (a, v) { return a + v; }, 0) / vals.length) : null,
        samples: vals.length };
    }).filter(function (ph) { return ph.pct != null; });
    if (!phases.length) return null;
    var weakest = phases.reduce(function (a, ph) { return ph.pct < a.pct ? ph : a; }, phases[0]);
    var strongest = phases.reduce(function (a, ph) { return ph.pct > a.pct ? ph : a; }, phases[0]);
    return { matches: list.length, phases: phases,
      weakest: weakest, strongest: strongest,
      label: weakest.pct >= 85 ? 'Técnica completa: a por la nota S'
        : 'Entrena tu ' + weakest.name + ' (' + weakest.pct + ' %)' };
  }
  /* Cara a cara (v3.7): tu historial contra un rival concreto, para
     que la revancha se sienta personal. Solo información. */
  function headToHead(history, rivalName) {
    var name = String(rivalName || '');
    var list = (Array.isArray(history) ? history : []).filter(function (h) { return h && h.rival === name; });
    if (!list.length || !name) return null;
    var wins = list.filter(function (h) { return h.result === 'win'; }).length;
    var draws = list.filter(function (h) { return h.result === 'draw'; }).length;
    return { played: list.length, wins: wins, draws: draws,
      losses: list.length - wins - draws,
      bestYou: Math.max.apply(null, list.map(function (h) { return h.you || 0; })),
      bestThem: Math.max.apply(null, list.map(function (h) { return h.them || 0; })),
      lastResult: list[0].result,
      label: wins > list.length - wins - draws ? 'Le tienes tomada la medida'
        : wins < list.length - wins - draws ? 'Te debe una revancha'
        : 'Rivalidad igualada' };
  }
  /* Regularidad (v3.8): lo que separa a un lanzador de competición no
     es un tiro suelto, es repetir marca. Lee los últimos partidos del
     historial guardado: media de tu mejor tiro, horquilla entre tu
     mejor y tu peor partido, tiros nulos y una nota de regularidad.
     Solo información, sin premios ni campos nuevos. */
  function consistencyReport(history) {
    var list = (Array.isArray(history) ? history : []).filter(function (h) {
      return h && isFinite(h.you);
    }).slice(0, 10);
    if (list.length < 2) return null;
    var marks = list.map(function (h) { return Math.max(0, Number(h.you)); });
    var avg = marks.reduce(function (a, m) { return a + m; }, 0) / marks.length;
    var best = Math.max.apply(null, marks), worst = Math.min.apply(null, marks);
    var spread = Math.round((best - worst) * 100) / 100;
    var allThrows = [];
    list.forEach(function (h) {
      (h.throws || []).forEach(function (t) { if (isFinite(t)) allThrows.push(Number(t)); });
    });
    var nulls = allThrows.filter(function (t) { return t <= 0; }).length;
    var nullPct = allThrows.length ? Math.round(nulls / allThrows.length * 100) : 0;
    /* Nota 0-100: horquilla estrecha y pocos nulos puntúan; la escala
       es relativa a tu media para que valga en cualquier liga. */
    var relSpread = avg > 0 ? spread / avg : 1;
    var score = Math.max(0, Math.min(100, Math.round(
      100 - relSpread * 130 - nullPct * 0.7)));
    return { matches: list.length,
      average: Math.round(avg * 100) / 100, best: best, worst: worst,
      spread: spread, nulls: nulls, throws: allThrows.length,
      nullPct: nullPct, score: score,
      label: score >= 80 ? 'Regularidad de competición: repites marca como un reloj'
        : score >= 60 ? 'Bastante regular: tu horquilla ya es estrecha'
        : score >= 40 ? 'Irregular: alternas tiros grandes con partidos flojos'
        : 'Muy irregular: asegura el primer tiro y luego arriesga',
      advice: nullPct >= 25 ? 'Demasiados nulos: bloqueo seguro en la ventana verde y suelta recta.'
        : relSpread >= 0.25 ? 'Tu horquilla es ancha: repite la misma rutina de secciones en cada tiro.'
        : 'Mantén la rutina: la regularidad es lo que gana ligas.' };
  }
  /* Récords por estadio (v3.8): tu mejor marca en cada zona según el
     historial guardado, para ver dónde rindes y dónde te cuesta. */
  function venueBests(history) {
    var byVenue = {};
    (Array.isArray(history) ? history : []).forEach(function (h) {
      if (!h || !isFinite(h.you)) return;
      var v = venueById(h.venueId); if (!v) return;
      var row = byVenue[v.id] || (byVenue[v.id] =
        { venueId: v.id, name: v.name, best: 0, matches: 0, wins: 0 });
      row.best = Math.max(row.best, Number(h.you));
      row.matches += 1;
      if (h.result === 'win') row.wins += 1;
    });
    return VENUES.map(function (v) { return byVenue[v.id]; })
      .filter(Boolean)
      .sort(function (a, b) { return b.best - a.best; });
  }
  /* Lectura del viento (v3.9): una sola fuente para manga, estelas,
     consejo y lector de pantalla. En contra bajita y plana, que el
     viento la sube; a favor más altura, que el aire no la sostiene. */
  function windRead(wind) {
    var w = isFinite(wind) ? Math.max(-8, Math.min(8, Number(wind))) : 0;
    var abs = Math.abs(w);
    var kind = w <= -0.8 ? 'contra' : w >= 0.8 ? 'favor' : 'calma';
    var strength = abs < 0.8 ? 'calma' : abs < 2.5 ? 'flojo' : abs < 4.5 ? 'claro' : 'fuerte';
    var advice = windAdvice(w);
    return { wind: Math.round(w * 10) / 10, kind: kind, strength: strength,
      ideal: advice.ideal, short: advice.short, text: advice.text,
      label: kind === 'calma' ? 'CALMA' : (kind === 'contra' ? 'EN CONTRA ' : 'A FAVOR ') +
        String(Math.round(abs * 10) / 10).replace('.', ',') + ' m/s',
      streakColor: kind === 'favor' ? 'rgba(74,222,128,' : kind === 'contra' ? 'rgba(244,114,182,' : 'rgba(255,255,255,',
      direction: kind === 'contra' ? -1 : 1,
      intensity: Math.max(0, Math.min(1, abs / 6)) };
  }
  /* Siguiente hito de marca (v3.9): el club de metros que persigues
     según tu récord guardado. Solo información, sin premios nuevos:
     los logros de siempre ya pagan al cruzarlo. */
  function milestoneChase(record) {
    var rec = isFinite(record) ? Math.max(0, Number(record)) : 0;
    var clubs = [40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95];
    var next = null;
    for (var i = 0; i < clubs.length; i++) if (rec < clubs[i]) { next = clubs[i]; break; }
    if (next == null) return { record: rec, next: null, gap: 0, pct: 100,
      label: 'Club de los 95: territorio de récord mundial',
      detail: 'Tu récord es ' + String(Math.round(rec * 100) / 100).replace('.', ',') + ' m' };
    var prev = next - 5;
    return { record: rec, next: next,
      gap: Math.round((next - rec) * 100) / 100,
      pct: Math.max(0, Math.min(100, Math.round((rec - prev) / 5 * 100))),
      label: 'Club de los ' + next,
      detail: rec > 0 ? 'Te faltan ' + String(Math.round((next - rec) * 100) / 100).replace('.', ',') +
          ' m sobre tu récord de ' + String(Math.round(rec * 100) / 100).replace('.', ',') + ' m'
        : 'Tu primer objetivo: pasar de ' + next + ' m' };
  }
  /* Ventana de altura (v4.0): el ideal no es un grado exacto, es una
     ventana jugable según el viento. En contra la ventana baja (que
     el viento la suba); a favor sube (hay que generar sustentación). */
  function releaseWindow(wind) {
    var read = windRead(wind);
    var half = read.kind === 'calma' ? 3 : 2.5 + read.intensity * 1.5;
    var low = Math.max(24, Math.round((read.ideal - half) * 10) / 10);
    var high = Math.min(50, Math.round((read.ideal + half) * 10) / 10);
    return { wind: read.wind, kind: read.kind, ideal: read.ideal,
      low: low, high: high,
      label: 'Ventana ' + String(low).replace('.', ',') + '–' +
        String(high).replace('.', ',') + '°',
      text: read.kind === 'contra'
        ? 'En contra: suelta bajita en la ventana y deja que el viento la suba.'
        : read.kind === 'favor'
          ? 'A favor: busca la ventana alta para generar sustentación.'
          : 'En calma: ventana central, manda tu técnica.' };
  }
  /* Ruleta de altura (v6.0): el medidor clásico que oscila de
     arriba a abajo con bandas rojo -> naranja -> amarillo -> verde.
     La banda verde NO está siempre en el centro: se desplaza con el
     viento (en contra baja, porque hay que soltar bajita y que el
     viento la suba; a favor sube, porque hay que generar
     sustentación; en calma, central). Puro y comprobable en Node. */
  var ROULETTE_MIN = 20, ROULETTE_MAX = 52;
  function heightRoulette(wind, opts) {
    opts = opts && typeof opts === 'object' ? opts : {};
    var read = windRead(wind);
    var win = releaseWindow(read.wind);
    var division = isFinite(opts.division) ? Math.max(0, Math.min(7, Math.round(opts.division))) : 0;
    /* Velocidad justa: ligas altas un poco más rápidas, modos de
       precisión un poco más lentos, modo tranquilo claramente lento.
       Barrido completo (abajo->arriba) entre ~1,0 y ~1,9 s. */
    var sweepMs = 1920 - division * 62;
    if (opts.modeId === 'viento') sweepMs *= 0.88;
    else if (opts.modeId === 'final') sweepMs *= 0.93;
    else if (opts.modeId === 'serie') sweepMs *= 0.97;
    else if (opts.modeId === 'diana') sweepMs *= 1.08;
    if (opts.calm) sweepMs *= 1.4;
    sweepMs = Math.round(Math.max(1150, Math.min(2450, sweepMs)));
    /* Bandas simétricas alrededor del ideal de viento: el verde es
       el corazón de la ventana buena (pararlo ahí es habilidad, no
       un regalo), amarillo/naranja/rojo al alejarse. */
    var greenHalf = Math.max(2.1, 2.6 - read.intensity * 0.45);
    win = { low: Math.round((read.ideal - greenHalf) * 10) / 10,
      high: Math.round((read.ideal + greenHalf) * 10) / 10 };
    var yellowHalf = greenHalf + 3.1;
    var orangeHalf = yellowHalf + 3.4;
    function band(id, label, color, from, to) {
      return { id: id, label: label, color: color,
        from: Math.round(Math.max(ROULETTE_MIN, from) * 10) / 10,
        to: Math.round(Math.min(ROULETTE_MAX, to) * 10) / 10 };
    }
    var ideal = read.ideal;
    var zones = [
      band('rojo', 'ROJO', '#e63950', ROULETTE_MIN, ideal - orangeHalf),
      band('naranja', 'NARANJA', '#ff8a3d', ideal - orangeHalf, ideal - yellowHalf),
      band('amarillo', 'AMARILLO', '#ffd23f', ideal - yellowHalf, win.low),
      band('verde', 'VERDE', '#35d461', win.low, win.high),
      band('amarillo', 'AMARILLO', '#ffd23f', win.high, ideal + yellowHalf),
      band('naranja', 'NARANJA', '#ff8a3d', ideal + yellowHalf, ideal + orangeHalf),
      band('rojo', 'ROJO', '#e63950', ideal + orangeHalf, ROULETTE_MAX)
    ].filter(function (z) { return z.to > z.from; });
    return { min: ROULETTE_MIN, max: ROULETTE_MAX, wind: read.wind,
      kind: read.kind, ideal: ideal, greenLow: win.low, greenHigh: win.high,
      greenCenterPct: Math.round((ideal - ROULETTE_MIN) / (ROULETTE_MAX - ROULETTE_MIN) * 1000) / 10,
      sweepMs: sweepMs, zones: zones,
      advice: read.kind === 'contra'
        ? 'Verde abajo: suelta bajita y que el viento la suba.'
        : read.kind === 'favor'
          ? 'Verde arriba: busca altura para generar sustentación.'
          : 'Verde en el centro: ventana de calma.' };
  }
  /* Ángulo de la aguja según el tiempo: triángulo abajo->arriba->
     abajo a velocidad constante, legible y justo de parar. */
  function rouletteAngleAt(elapsedMs, roulette) {
    var r = roulette && isFinite(roulette.sweepMs) ? roulette : heightRoulette(0);
    var t = isFinite(elapsedMs) ? Math.max(0, Number(elapsedMs)) : 0;
    var phase = (t / r.sweepMs) % 2;
    var frac = phase < 1 ? phase : 2 - phase;
    return Math.round((r.min + frac * (r.max - r.min)) * 10) / 10;
  }
  function rouletteZoneAt(angle, roulette) {
    var r = roulette && Array.isArray(roulette.zones) ? roulette : heightRoulette(0);
    var a = isFinite(angle) ? Math.max(r.min, Math.min(r.max, Number(angle))) : r.ideal;
    for (var i = 0; i < r.zones.length; i++) {
      if (a >= r.zones[i].from && a <= r.zones[i].to) return r.zones[i];
    }
    return r.zones[r.zones.length - 1];
  }
  /* Calidad de parar la ruleta en un ángulo: verde manda, y dentro
     del verde el centro vale un poco más que el borde. */
  function rouletteQuality(angle, wind, opts) {
    var r = heightRoulette(wind, opts);
    var a = isFinite(angle) ? Number(angle) : r.ideal;
    var zone = rouletteZoneAt(a, r);
    var dist = Math.abs(a - r.ideal);
    var half = Math.max(1, (r.greenHigh - r.greenLow) / 2);
    var q = zone.id === 'verde' ? 1 - Math.min(1, dist / half) * 0.14
      : zone.id === 'amarillo' ? 0.74 - Math.min(1, (dist - half) / 3.1) * 0.1
      : zone.id === 'naranja' ? 0.5 - Math.min(1, Math.max(0, dist - half - 3.1) / 3.4) * 0.1
      : 0.24;
    return { angle: Math.round(a * 10) / 10, zone: zone.id, label: zone.label,
      color: zone.color, quality: Math.round(Math.max(0.1, Math.min(1, q)) * 1000) / 1000,
      ideal: r.ideal, greenLow: r.greenLow, greenHigh: r.greenHigh };
  }
  /* Cámara de vuelo (v6.0): plan puro de persecución cinematográfica.
     Sale de tres cuartos tras el atleta, se abre a lateral en el
     ápice para leer sector y marcas, y entra en zoom de aterrizaje
     al final. Sin saltos: todo es función suave del progreso. */
  function flightCameraPlan(input) {
    input = input && typeof input === 'object' ? input : {};
    var p = isFinite(input.p) ? Math.max(0, Math.min(1, Number(input.p))) : 0;
    var x = isFinite(input.x) ? Number(input.x) : 0;
    var y = isFinite(input.y) ? Math.max(0, Number(input.y)) : 0;
    var landed = !!input.landed || p >= 1;
    var calm = !!input.calm;
    function smooth(a, b, t) {
      t = Math.max(0, Math.min(1, t)); t = t * t * (3 - 2 * t);
      return a + (b - a) * t;
    }
    /* Fases: salida (0-.22) tres cuartos cercano, crucero (.22-.72)
       lateral abierto, aterrizaje (.72-1) acercamiento al punto. */
    var open = smooth(0, 1, p / 0.3);            /* apertura lateral */
    var land = smooth(0, 1, (p - 0.68) / 0.32);  /* zoom de clavada */
    var back = smooth(13.5, 8.5, open) - land * 1.5;
    var side = smooth(6.0, 13.8, open) - land * 3.6; /* v7.0: crucero más cerca */
    var height = Math.max(2.6, y * smooth(0.34, 0.62, open) + smooth(2.0, 3.1, open) - land * 0.7);
    if (landed) { back = 9.5; side = 11.5; height = 4.4; }
    if (input.portrait) { back *= 0.8; side *= 0.78; height *= 0.92; }
    if (calm) { back += 2.5; side += 2.5; height += 0.5; }
    var ahead = smooth(2.6, 0.8, land);
    return {
      cam: { x: Math.round((x - back) * 100) / 100,
        y: Math.round(height * 100) / 100,
        z: Math.round(side * 100) / 100 },
      target: { x: Math.round((x + ahead) * 100) / 100,
        y: Math.round(Math.max(0.35, y * smooth(0.72, 0.5, land)) * 100) / 100, z: 0 },
      focalBoost: Math.round((1 + Math.sin(Math.min(1, p) * Math.PI) * 0.05 + land * 0.16) * 1000) / 1000,
      phase: landed ? 'clavada' : p < 0.22 ? 'salida' : p < 0.72 ? 'crucero' : 'aterrizaje',
      open: Math.round(open * 1000) / 1000, land: Math.round(land * 1000) / 1000
    };
  }
  /* Laboratorio de viento (v4.7): previsión determinista con tu equipo
     y una técnica buena y repetible. No paga premios ni cambia el
     partido: sirve para ver, antes de jugar, por qué en contra rinde
     bajarla y dejar que el viento la suba, y a favor buscar altura. */
  function windLab(state, wind, angle) {
    var safe = state && typeof state === 'object' ? state : defaultState();
    var read = windRead(wind);
    var chosen = isFinite(angle) ? Math.max(24, Math.min(52, Number(angle))) : read.ideal;
    var stats = teamStats(safe);
    function forecast(a) {
      return simulateThrow({ power: 0.92, angle: a, stability: 0.96,
        wind: read.wind, stats: stats, rng: function () { return 0.5; } });
    }
    var rows = [];
    for (var a = 28; a <= 50; a += 2) {
      var r = forecast(a);
      rows.push({ angle: a, distance: r.rawDistance, apex: r.apex,
        flightTime: r.flightTime, foul: r.foul });
    }
    var best = rows.reduce(function (x, r) { return r.distance > x.distance ? r : x; }, rows[0]);
    var current = forecast(chosen);
    var ideal = forecast(read.ideal);
    var win = releaseWindow(read.wind);
    var inWindow = chosen >= win.low && chosen <= win.high;
    var advice = read.kind === 'contra'
      ? 'En contra: bajita y plana; deja que el viento la suba. Subirla solo suma arrastre.'
      : read.kind === 'favor'
        ? 'A favor: busca altura para generar la sustentación que el aire no te da.'
        : 'En calma: ventana central y técnica repetible.';
    return { wind: read.wind, kind: read.kind, label: read.label,
      angle: Math.round(chosen * 10) / 10, ideal: read.ideal,
      windowLow: win.low, windowHigh: win.high, inWindow: inWindow,
      distance: current.rawDistance, apex: current.apex,
      flightTime: current.flightTime, windDelta: current.windDelta,
      idealDistance: ideal.rawDistance,
      deltaToIdeal: Math.round((current.rawDistance - ideal.rawDistance) * 100) / 100,
      bestAngle: best.angle, bestDistance: best.distance,
      rows: rows, points: current.points, idealPoints: ideal.points,
      advice: advice,
      verdict: inWindow ? 'Dentro de la ventana buena.'
        : chosen < win.low ? 'Demasiado baja para este viento.' : 'Demasiado alta para este viento.' };
  }
  /* Rendimiento según viento (v4.7), desde el historial nuevo. Los
     partidos viejos sin viento guardado se ignoran, no se inventan. */
  function windPerformance(history) {
    var groups = {
      contra: { id:'contra', name:'Viento en contra', matches:0, wins:0, best:0, sum:0 },
      calma: { id:'calma', name:'Calma', matches:0, wins:0, best:0, sum:0 },
      favor: { id:'favor', name:'Viento a favor', matches:0, wins:0, best:0, sum:0 }
    };
    (Array.isArray(history) ? history : []).forEach(function (h) {
      if (!h || !isFinite(h.wind) || !isFinite(h.you)) return;
      var g = groups[windRead(h.wind).kind];
      g.matches++; g.sum += Math.max(0, Number(h.you));
      g.best = Math.max(g.best, Math.max(0, Number(h.you)));
      if (h.result === 'win') g.wins++;
    });
    var rows = Object.keys(groups).map(function (k) {
      var g = groups[k];
      return { id:g.id, name:g.name, matches:g.matches, wins:g.wins,
        winPct:g.matches ? Math.round(g.wins/g.matches*100) : 0,
        best:Math.round(g.best*100)/100,
        average:g.matches ? Math.round(g.sum/g.matches*100)/100 : 0 };
    }).filter(function (r) { return r.matches > 0; });
    if (!rows.length) return null;
    var played = rows.filter(function (r) { return r.matches >= 2; });
    var strongest = (played.length ? played : rows).reduce(function (a,r){return r.average>a.average?r:a;});
    var weakest = (played.length ? played : rows).reduce(function (a,r){return r.average<a.average?r:a;});
    return { rows:rows, strongest:strongest, weakest:weakest,
      advice: weakest.id === 'contra'
        ? 'Tu tarea con viento en contra: suelta bajita y deja que el viento la suba.'
        : weakest.id === 'favor'
          ? 'Tu tarea con viento a favor: busca más altura para generar sustentación.'
          : 'En calma manda repetir técnica: misma ventana, mismo gesto.' };
  }
  /* Sesión del entrenador (v5.2): tres ejercicios jugables derivados
     de lo que ya dice tu historial —fase floja, viento que peor lees
     y regularidad—. No pagan premios extra ni acortan la curva: se
     juegan como partidos normales en el modo que mejor los entrena y
     al terminar se comprueba si cumpliste el objetivo. */
  function trainingDrills(input) {
    var history = Array.isArray(input) ? input
      : input && Array.isArray(input.history) ? input.history : [];
    var focus = trainingFocus(history);
    var weakPhase = focus && focus.weakest ? focus.weakest
      : { id: 'bloqueo', name: 'bloqueo', pct: 66,
          drill: 'Espera a la ventana verde: clavar pronto frena y tarde roza la falta.' };
    var phaseTarget = Math.max(72, Math.min(90, Math.round((weakPhase.pct || 66) + 12)));
    var windPerf = windPerformance(history);
    var weakWind = windPerf && windPerf.weakest ? windPerf.weakest.id : 'contra';
    var windCue = weakWind === 'favor'
      ? 'Busca altura para generar la sustentación que el aire no te da.'
      : weakWind === 'calma'
        ? 'Repite la misma ventana central en cada tiro.'
        : 'Bajita y plana: deja que el viento en contra la suba.';
    var consistency = consistencyReport(history);
    var regularityTarget = consistency
      ? Math.max(65, Math.min(90, consistency.score + 10)) : 75;
    return [
      { id: 'fase-' + weakPhase.id, kind: 'fase', phaseId: weakPhase.id,
        title: 'Pule tu ' + weakPhase.name,
        objective: 'Media de ' + weakPhase.name + ' al ' + phaseTarget + ' % o más',
        cue: weakPhase.drill, modeId: 'liga', target: phaseTarget, unit: '%' },
      { id: 'viento-' + weakWind, kind: 'viento', windKind: weakWind,
        title: weakWind === 'favor' ? 'Domina el viento a favor'
          : weakWind === 'calma' ? 'Repite en calma' : 'Domina el viento en contra',
        objective: 'Altura dentro de la ventana buena en al menos la mitad de los tiros',
        cue: windCue, modeId: 'viento', target: 50, unit: '%' },
      { id: 'regularidad', kind: 'regularidad',
        title: 'Serie sin nulos',
        objective: 'Regularidad ' + regularityTarget + '/100 o más y ningún tiro nulo',
        cue: 'Asegura el primer tiro, repite la rutina y ataca solo en la mejora.',
        modeId: 'serie', target: regularityTarget, unit: '/100' }
    ];
  }
  /* Viento del ejercicio (v5.2): si entrenas viento en contra, el
     partido sortea viento en contra de verdad en cada tiro; a favor,
     a favor; en calma, casi calma. Sin esto el ejercicio podía salir
     con el viento contrario al que dice entrenar. */
  function drillWind(drill, venue, rng) {
    var base = Math.abs(venueWind(venue, 'viento', rng));
    var kind = drill && drill.kind === 'viento' ? drill.windKind : null;
    if (kind === 'contra') return -Math.max(2.5, Math.min(6, base));
    if (kind === 'favor') return Math.max(2.5, Math.min(6, base));
    if (kind === 'calma') {
      var r = safeRng(rng)();
      return Math.round((r - 0.5) * 10) / 10;
    }
    return venueWind(venue, 'liga', rng);
  }
  /* Comprobación del ejercicio al terminar el partido (v5.2). Lee los
     tiros reales —calidad por fase, ángulo elegido frente a la ventana
     del viento de cada tiro y horquilla sin nulos— y aguanta datos
     corruptos sin inventar un aprobado. */
  function drillCheck(drill, throwsList) {
    if (!drill || typeof drill !== 'object') return null;
    var list = (Array.isArray(throwsList) ? throwsList : [])
      .filter(function (t) { return t && typeof t === 'object'; }).slice(0, 6);
    if (!list.length) return null;
    var target = isFinite(drill.target) ? Number(drill.target) : 75;
    function finish(pass, score, detail) {
      return { id: String(drill.id || ''), kind: String(drill.kind || ''),
        title: String(drill.title || 'Ejercicio'), pass: !!pass,
        score: Math.round(score), target: target,
        progress: Math.max(0, Math.min(100, Math.round(score / Math.max(1, target) * 100))),
        headline: pass ? 'Ejercicio cumplido' : 'Ejercicio a medias',
        detail: detail };
    }
    if (drill.kind === 'fase') {
      var key = drill.phaseId === 'frente' ? 'front'
        : drill.phaseId === 'cruce' ? 'cross' : 'block';
      var vals = list.map(function (t) {
        return t.tech && t.tech[key] && isFinite(t.tech[key].quality)
          ? Math.max(0, Math.min(1, Number(t.tech[key].quality))) * 100 : null;
      }).filter(function (v) { return v != null; });
      if (!vals.length) return null;
      var avg = vals.reduce(function (a, v) { return a + v; }, 0) / vals.length;
      return finish(avg >= target, avg,
        'Media de la fase: ' + Math.round(avg) + ' % · objetivo ' + target + ' %. ' +
        (avg >= target ? 'Esa fase ya sostiene tu tiro.' : 'Repite el ejercicio pensando solo en esa sección.'));
    }
    if (drill.kind === 'viento') {
      var judged = list.map(function (t) {
        var angle = isFinite(t.chosenAngle) ? Number(t.chosenAngle)
          : isFinite(t.angle) ? Number(t.angle) : null;
        if (angle == null || !isFinite(t.wind)) return null;
        var win = releaseWindow(t.wind);
        return angle >= win.low && angle <= win.high;
      }).filter(function (v) { return v != null; });
      if (!judged.length) return null;
      var hits = judged.filter(Boolean).length;
      var pct = hits / judged.length * 100;
      var meanWind = list.reduce(function (a, t) {
        return a + (isFinite(t.wind) ? Number(t.wind) : 0);
      }, 0) / list.length;
      return finish(pct >= target, pct,
        'Ventana buena en ' + hits + ' de ' + judged.length + ' tiros. ' +
        (meanWind <= -0.8 ? 'En contra manda bajita y plana: que el viento la suba.'
          : meanWind >= 0.8 ? 'A favor manda buscar altura para generar sustentación.'
          : 'En calma manda repetir la ventana central.'));
    }
    if (drill.kind === 'regularidad') {
      var distances = list.map(function (t) {
        return !t.foul && isFinite(t.distance) ? Math.max(0, Number(t.distance)) : 0;
      });
      var valid = distances.filter(function (d) { return d > 0; });
      var fouls = distances.length - valid.length;
      if (!valid.length) return finish(false, 0, 'Sin marcas válidas: asegura primero un tiro limpio.');
      var mean = valid.reduce(function (a, d) { return a + d; }, 0) / valid.length;
      var spread = Math.max.apply(null, valid) - Math.min.apply(null, valid);
      var score = Math.max(0, Math.min(100,
        100 - (mean > 0 ? spread / mean : 1) * 130 - fouls / distances.length * 70));
      return finish(fouls === 0 && score >= target, score,
        'Regularidad ' + Math.round(score) + '/100 · horquilla ' +
        String(Math.round(spread * 100) / 100).replace('.', ',') + ' m · nulos ' + fouls + '.');
    }
    return null;
  }
  /* Serie de viento por tiro (v4.8): el viento se sortea en cada
     ronda, así que guardar solo el último valor contaba mal el
     partido. Se conserva la serie completa (máx. 6, también en la final) y la media manda en las
     estadísticas. Historiales viejos: null, sin inventar datos. */
  function cleanWindSeries(raw) {
    if (!Array.isArray(raw)) return null;
    var values = raw.slice(0, 20).filter(function (w) { return isFinite(w); }).slice(0, 6)
      .map(function (w) {
        return Math.max(-8, Math.min(8, Math.round(Number(w) * 10) / 10));
      });
    return values.length ? values : null;
  }
  function windSeriesSummary(raw) {
    var values = cleanWindSeries(raw);
    if (!values) return null;
    var sum = values.reduce(function (a, w) { return a + w; }, 0);
    var average = Math.round(sum / values.length * 10) / 10;
    var min = Math.min.apply(null, values), max = Math.max.apply(null, values);
    var read = windRead(average);
    function signed(w) {
      return (w > 0 ? '+' : '') + String(w).replace('.', ',') + ' m/s';
    }
    return { values: values, count: values.length, average: average,
      min: min, max: max, range: Math.round((max - min) * 10) / 10,
      kind: read.kind, label: read.label,
      detail: values.length === 1
        ? 'Viento del tiro: ' + signed(values[0]) + '.'
        : 'Viento medio ' + signed(average) + ' · serie ' +
          values.map(signed).join(' / ') + '.',
      advice: read.kind === 'contra'
        ? 'Serie en contra: bajita y plana, que el viento la suba.'
        : read.kind === 'favor'
          ? 'Serie a favor: busca altura para generar sustentación.'
          : 'Serie en calma: manda repetir la misma técnica.' };
  }
  /* Tendencia de forma (v4.8): tus últimos partidos en orden
     cronológico para ver si la marca sube, se mantiene o cae. Solo
     lectura del historial; no paga premios ni toca la curva. */
  function formTrend(history, limit) {
    var max = isFinite(limit) ? Math.max(2, Math.min(20, Math.round(limit))) : 12;
    var rows = (Array.isArray(history) ? history : [])
      .filter(function (h) { return h && isFinite(h.you); })
      .slice(0, max).reverse();
    if (!rows.length) return null;
    var points = rows.map(function (h, i) {
      var winds = windSeriesSummary(h.winds);
      return { index: i + 1,
        you: Math.max(0, Math.round(Number(h.you) * 100) / 100),
        them: isFinite(h.them) ? Math.max(0, Math.round(Number(h.them) * 100) / 100) : 0,
        result: h.result === 'win' || h.result === 'draw' ? h.result : 'loss',
        techScore: isFinite(h.techScore)
          ? Math.max(0, Math.min(100, Math.round(h.techScore))) : null,
        wind: winds ? winds.average
          : isFinite(h.wind) ? Math.max(-8, Math.min(8, Number(h.wind))) : null,
        day: typeof h.day === 'string' ? h.day : '',
        modeId: modeById(h.modeId).id,
        venueId: venueById(h.venueId) ? h.venueId : 'barrio' };
    });
    function avg(list, key) {
      var vals = list.map(function (p) { return p[key]; })
        .filter(function (v) { return isFinite(v); });
      return vals.length
        ? Math.round(vals.reduce(function (a, v) { return a + v; }, 0) / vals.length * 100) / 100
        : null;
    }
    var half = Math.max(1, Math.floor(points.length / 2));
    var firstAvg = avg(points.slice(0, half), 'you');
    var lastAvg = avg(points.slice(points.length - half), 'you');
    var delta = points.length >= 4 && firstAvg != null && lastAvg != null
      ? Math.round((lastAvg - firstAvg) * 100) / 100 : null;
    var direction = delta == null ? 'sin-datos'
      : delta >= 1 ? 'sube' : delta <= -1 ? 'baja' : 'estable';
    var best = points.reduce(function (a, p) { return p.you > a.you ? p : a; }, points[0]);
    var worst = points.reduce(function (a, p) { return p.you < a.you ? p : a; }, points[0]);
    return { points: points, matches: points.length,
      average: avg(points, 'you'), best: best.you, worst: worst.you,
      wins: points.filter(function (p) { return p.result === 'win'; }).length,
      techAverage: avg(points, 'techScore'),
      firstAverage: firstAvg, lastAverage: lastAvg, delta: delta,
      direction: direction,
      label: direction === 'sube' ? 'Tu marca va hacia arriba'
        : direction === 'baja' ? 'Tu marca ha bajado un poco'
        : direction === 'estable' ? 'Marca estable'
        : 'Aún faltan partidos para ver tendencia',
      advice: direction === 'sube'
        ? 'Repite el gesto que te está funcionando: misma ventana, mismo bloqueo.'
        : direction === 'baja'
          ? 'Asegura el primer tiro y revisa tu fase floja antes de arriesgar.'
          : direction === 'estable'
            ? 'La base está: el siguiente salto suele venir de una fase técnica.'
            : 'Juega unos partidos más y aquí verás si tu marca sube.' };
  }
  /* Datos del gráfico de trayectorias del resultado (v4.8): todas las
     curvas del partido normalizadas y acotadas, para comparar tus
     tiros con los del rival de un vistazo. Sin puntos no hay gráfico. */
  function trajectoryChartData(youThrows, rivalThrows) {
    function cleanPoints(raw) {
      if (!Array.isArray(raw)) return [];
      var pts = raw.filter(function (p) {
        return p && isFinite(p.x) && isFinite(p.y);
      }).map(function (p) {
        return { x: Math.max(0, Math.min(120, Number(p.x))),
          y: Math.max(0, Math.min(40, Number(p.y))) };
      });
      if (pts.length <= 90) return pts;
      var step = Math.ceil(pts.length / 90), out = [];
      for (var i = 0; i < pts.length; i += step) out.push(pts[i]);
      if (out[out.length - 1] !== pts[pts.length - 1]) out.push(pts[pts.length - 1]);
      return out;
    }
    function series(list, side, label) {
      var rows = (Array.isArray(list) ? list : []).map(function (t, i) {
        var pts = cleanPoints(t && t.points);
        var distance = t && !t.foul && isFinite(t.distance)
          ? Math.max(0, Number(t.distance)) : 0;
        var raw = t && isFinite(t.rawDistance) ? Math.max(0, Number(t.rawDistance)) : distance;
        return { side: side, round: i + 1, label: label + ' ' + (i + 1),
          distance: Math.round(distance * 100) / 100,
          rawDistance: Math.round(raw * 100) / 100,
          foul: t && t.foul ? String(t.foul) : null,
          apex: pts.length ? Math.round(Math.max.apply(null, pts.map(function (p) {
            return p.y;
          })) * 10) / 10 : 0,
          points: pts, best: false };
      }).filter(function (r) { return r.points.length > 1; });
      var valid = rows.filter(function (r) { return !r.foul; });
      if (valid.length) {
        var best = valid.reduce(function (a, r) {
          return r.distance > a.distance ? r : a;
        }, valid[0]);
        best.best = true;
      }
      return rows;
    }
    var you = series(youThrows, 'you', 'Tú');
    var rival = series(rivalThrows, 'rival', 'Rival');
    var all = you.concat(rival);
    if (!all.length) return null;
    var maxX = Math.max(50, Math.ceil(Math.max.apply(null, all.map(function (r) {
      return Math.max(r.rawDistance, r.points[r.points.length - 1].x);
    })) / 10) * 10);
    var maxY = Math.max(18, Math.ceil(Math.max.apply(null, all.map(function (r) {
      return r.apex;
    })) + 4));
    return { you: you, rival: rival, series: all,
      maxX: Math.min(110, maxX), maxY: Math.min(36, maxY),
      bestYou: you.filter(function (r) { return r.best; })[0] || null,
      bestRival: rival.filter(function (r) { return r.best; })[0] || null };
  }
  /* Lectura en directo durante el vuelo (v4.8): cuánto falta para la
     marca a batir o cuánto llevas ganado, sin hacer cuentas. */
  function liveChaseLabel(current, target, modeId) {
    var x = isFinite(current) ? Math.max(0, Number(current)) : 0;
    if (!isFinite(target) || target <= 0) return '';
    var t = Number(target);
    if (modeId === 'diana') {
      var diff = Math.round((x - t) * 100) / 100;
      if (Math.abs(diff) < 0.05) return '¡En el objetivo!';
      return diff < 0
        ? 'A ' + fmtDist(-diff) + ' del objetivo'
        : 'Pasado por ' + fmtDist(diff) + ' (penaliza doble)';
    }
    if (x > t) return '¡Por delante por ' + fmtDist(x - t) + '!';
    if (x === t) return 'Empatado con la marca a batir';
    return 'A ' + fmtDist(t - x) + ' de la marca a batir';
  }
  /* Clima del estadio (v4.9): cada zona y cada día tienen su cielo,
     determinista para que el VS, la escena y el parte digan lo mismo.
     Es ambiente y lectura visual: no cambia la física (manda el viento
     ya sorteado), ni premios, ni la curva larga. En contra sigue
     tocando bajita y plana; a favor, más altura. */
  function venueWeather(venueId, day, wind) {
    var venue = venueById(venueId) || VENUES[0];
    var key = venue.id + '|' + (typeof day === 'string' && day ? day : dayKey());
    var hash = 2166136261;
    for (var i = 0; i < key.length; i++) {
      hash ^= key.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    hash ^= hash >>> 16; hash = Math.imul(hash, 2246822519);
    hash ^= hash >>> 13; hash = Math.imul(hash, 3266489917);
    hash ^= hash >>> 16;
    var roll = ((hash >>> 0) % 1000) / 1000;
    var rainBias = venue.id === 'costa' ? 0.30 : venue.id === 'barrio' ? 0.16
      : venue.id === 'nocturno' ? 0.10 : venue.id === 'olimpico' ? 0.14 : 0.20;
    var cloudBias = rainBias + (venue.id === 'costa' ? 0.30 : 0.34);
    var type, label, detail;
    if (roll < rainBias) {
      type = 'lluvia'; label = 'Lluvia ligera';
      detail = 'Pasillo mojado y charcos con reflejos. El viento manda igual.';
    } else if (roll < cloudBias) {
      type = 'nublado'; label = venue.id === 'costa' ? 'Brisa marina y nubes' : 'Nublado';
      detail = 'Sombras de nube cruzando el campo y luz suave de competición.';
    } else {
      type = 'despejado'; label = venue.id === 'nocturno' ? 'Noche despejada' : 'Despejado';
      detail = venue.id === 'costa' ? 'Cielo limpio y aire de mar en la grada.'
        : 'Cielo limpio para leer la manga de viento de un vistazo.';
    }
    var w = isFinite(wind) ? Math.max(-8, Math.min(8, Number(wind))) : 0;
    var read = windRead(w);
    return { venueId: venue.id, day: key.split('|')[1], type: type, label: label,
      detail: detail,
      rain: type === 'lluvia' ? Math.round((0.45 + roll * 0.5) * 100) / 100 : 0,
      cloud: type === 'lluvia' ? 0.9 : type === 'nublado' ? 0.65 : 0.15,
      wet: type === 'lluvia',
      tip: read.kind === 'contra'
        ? 'Con este cielo y viento en contra: bajita y plana, que el viento la suba.'
        : read.kind === 'favor'
          ? 'Con este cielo y viento a favor: busca altura para generar sustentación.'
          : 'Con este cielo y calma: repite la misma ventana y el mismo gesto.' };
  }
  /* Parte de competición (v5.3): antes de pulsar JUGAR, Inicio une
     cielo del día, rango de viento posible en ese estadio/modo,
     superficie y ventanas de altura. No predice el viento sorteado
     ni cambia física/premios: prepara la lectura como en una final. */
  function competitionBrief(state, venue, modeId, day) {
    state = state && typeof state === 'object' && !Array.isArray(state) ? state : {};
    venue = venue && VENUE_BY_ID[venue.id] ? VENUE_BY_ID[venue.id] : currentVenue(state);
    var mode = modeById(modeId);
    var weather = venueWeather(venue.id, day, 0);
    var baseMax = mode.id === 'viento' ? 6 : 3.5;
    var baseMin = mode.id === 'viento' ? 3.5 : 0;
    var windMax = Math.round(Math.min(6, baseMax * venue.windScale) * 10) / 10;
    var windMin = Math.round(Math.min(6, baseMin * venue.windScale) * 10) / 10;
    var contra = releaseWindow(-Math.max(1, windMax));
    var favor = releaseWindow(Math.max(1, windMax));
    var fmt = function (n) { return String(Math.round(n * 10) / 10).replace('.', ','); };
    var windLabel = mode.id === 'viento'
      ? 'Ráfagas de ' + fmt(windMin) + ' a ' + fmt(windMax) + ' m/s'
      : 'Viento posible hasta ' + fmt(windMax) + ' m/s';
    var risk = windMax >= 4.5 ? 'Viento protagonista'
      : windMax >= 3 ? 'Viento a leer tiro a tiro'
      : 'Aire bastante noble';
    var surface = venue.surface === 'tierra'
      ? 'Tierra: el bloqueo frena y perdona más la línea.'
      : weather.wet
        ? 'Sintética mojada: clava el bloqueo sin resbalar.'
        : 'Sintética rápida: entra decidido al bloqueo.';
    return { venueId: venue.id, venueName: venue.name, modeId: mode.id,
      weather: weather, windMin: windMin, windMax: windMax,
      windLabel: windLabel, risk: risk, surface: surface,
      contraWindow: contra, favorWindow: favor,
      headline: weather.label + ' · ' + risk,
      cue: 'Si sale en contra, ventana ' + fmt(contra.low) + '–' + fmt(contra.high) +
        '°: bajita y plana, que el viento la suba. Si sale a favor, ventana ' +
        fmt(favor.low) + '–' + fmt(favor.high) + '°: busca altura.' };
  }
  /* Informe de peligro del rival (v5.3): cruza su nivel, estilo y tu
     cara a cara para decir dónde puede hacerte daño. Solo lectura. */
  function rivalDangerReport(state, rival) {
    state = state && typeof state === 'object' && !Array.isArray(state) ? state : {};
    rival = rival && typeof rival === 'object' ? rival : {};
    var skill = isFinite(rival.skill) ? Math.max(0, Number(rival.skill)) : 0;
    var record = isFinite(state.record) ? Math.max(0, Number(state.record)) : 0;
    var h2h = headToHead(state.history, rival.name);
    var ratio = record > 0 ? skill / record : 0.95; /* sin récord aún: duelo neutro, no peligro inventado */
    var score = 50 + (ratio - 0.95) * 90;
    if (h2h && h2h.played) score += (h2h.losses - h2h.wins) / h2h.played * 18;
    var styleId = String(rival.styleId || rival.style || '');
    var styleRisk = { arriesgado: 7, finalista: 9, campeon: 12, veterano: 5,
      constante: 4 }[styleId] || 0;
    score += styleRisk;
    score = Math.max(5, Math.min(98, Math.round(score)));
    var label = score >= 78 ? 'Peligro máximo'
      : score >= 62 ? 'Rival muy serio'
      : score >= 45 ? 'Duelo abierto'
      : 'Ventaja para ti';
    var cue = styleId === 'finalista'
      ? 'Guarda su mejor tiro para el final: llega con marca hecha a la mejora.'
      : styleId === 'arriesgado'
        ? 'Puede clavar uno enorme o fallar: asegura tu primer tiro y deja que arriesgue.'
        : styleId === 'constante'
          ? 'Repite marca como un reloj: necesitas un tiro limpio, no tres medias.'
          : styleId === 'veterano'
            ? 'Lee el viento y rara vez regala un nulo: no le des ventaja en la ventana.'
            : styleId === 'campeon'
              ? 'Nivel de campeón: ataca cuando el viento te dé tu ventana.'
              : h2h && h2h.losses > h2h.wins
                ? 'Te ha ganado más veces: cambia el plan y asegura antes de atacar.'
                : 'Juega tu serie: primer tiro seguro y luego a por marca.';
    return { score: score, label: label, cue: cue, skill: skill,
      record: record, headToHead: h2h,
      detail: h2h ? 'Cara a cara: ' + h2h.wins + 'V · ' + h2h.draws + 'E · ' +
        h2h.losses + 'D. ' + h2h.label + '.'
        : 'Primer cruce guardado contra este rival.' };
  }
  /* Celebración según desenlace (v4.9): una sola fuente para confeti,
     vibración, sonido y pose, para que victoria, empate y derrota se
     sientan distintos sin tocar recompensas. */
  function celebrationPlan(outcome, margin, isRecord, grade) {
    var m = isFinite(margin) ? Math.abs(Number(margin)) : 0;
    if (outcome === 'win') {
      var big = !!isRecord || m >= 5 || grade === 'S';
      return { pose: 'celebrate', confetti: big ? 220 : 130,
        buzz: big ? [30, 50, 30, 50, 90] : [25, 45, 60], sound: 'reward',
        label: isRecord ? '¡Récord y victoria!' : big ? '¡Victoria grande!' : '¡Victoria!' };
    }
    if (outcome === 'draw') {
      return { pose: 'watch', confetti: 0, buzz: [25, 60, 25], sound: 'reward',
        label: 'Empate: ni para ti ni para el rival.' };
    }
    return { pose: 'watch', confetti: 0, buzz: [70, 60, 35], sound: 'foul',
      label: m < 0.5 ? 'Derrota por un suspiro: la revancha está cerca.'
        : 'Derrota: revisa tu fase floja y a por la revancha.' };
  }
  /* Colores seguros (v4.9): azul/naranja en vez de verde/rojo para
     viento, estrategia y trayectorias, pensados para daltonismo. */
  function colorSafePalette(enabled) {
    return enabled
      ? { you: '#2f7bff', rival: '#ff8a1a', good: '#2f7bff', bad: '#ff8a1a',
          windFavor: 'rgba(80,160,255,.85)', windContra: 'rgba(255,150,40,.9)',
          ghost: 'rgba(80,160,255,.75)' }
      : { you: '#3ddc97', rival: '#ff5d73', good: '#3ddc97', bad: '#ff5d73',
          windFavor: 'rgba(61,220,151,.75)', windContra: 'rgba(255,93,115,.75)',
          ghost: 'rgba(61,220,151,.75)' };
  }

  /* Perfil de lanzador (v5.0): tu ADN de competición derivado del
     historial ya guardado —fases fuertes, viento que mejor lees y
     regularidad—. Solo lectura: no paga premios ni toca la curva. */
  function throwerProfile(state) {
    state = state && typeof state === 'object' && !Array.isArray(state) ? state : {};
    var hist = (Array.isArray(state.history) ? state.history : [])
      .filter(function (h) { return h && isFinite(h.you); });
    if (hist.length < 3) return null;
    var focus = trainingFocus(hist);
    var cons = consistencyReport(hist);
    var wind = windPerformance(hist);
    var wins = hist.filter(function (h) { return h.result === 'win'; }).length;
    var winPct = Math.round(wins / hist.length * 100);
    var strongPhase = null, weakPhase = null;
    if (focus && focus.phases && focus.phases.length) {
      var sorted = focus.phases.slice().sort(function (a, b) { return b.pct - a.pct; });
      strongPhase = sorted[0]; weakPhase = sorted[sorted.length - 1];
    }
    var bestWind = null;
    if (wind && wind.rows) {
      wind.rows.filter(function (r) { return r.matches >= 2; })
        .forEach(function (r) {
          if (!bestWind || r.average > bestWind.average) bestWind = r;
        });
    }
    var archetype, detail;
    if (cons && cons.score >= 82 && winPct >= 55) {
      archetype = 'Reloj de competición';
      detail = 'Repites marca como un metrónomo: tu peligro es la regularidad.';
    } else if (bestWind && bestWind.id === 'contra') {
      archetype = 'Domador del viento en contra';
      detail = 'Lees el aire de cara mejor que nadie: bajita, plana y que el viento la suba.';
    } else if (bestWind && bestWind.id === 'favor') {
      archetype = 'Cazador de altura';
      detail = 'Con aire a favor buscas altura y generas sustentación como un veterano.';
    } else if (strongPhase && strongPhase.id === 'bloqueo' && strongPhase.pct >= 85) {
      archetype = 'Muro de bloqueo';
      detail = 'Tu pierna contraria es un muro: transfieres la carrera entera al tiro.';
    } else if (strongPhase && strongPhase.id === 'frente' && strongPhase.pct >= 85) {
      archetype = 'Motor de pasillo';
      detail = 'Llegas al cruce con una velocidad que pocos aguantan.';
    } else if (winPct >= 60) {
      archetype = 'Competidor nato';
      detail = 'Ganas más de lo que tus marcas prometen: sabes jugar la serie.';
    } else {
      archetype = 'Lanzador en construcción';
      detail = 'Tu perfil se está formando: cada partido afina una fase distinta.';
    }
    return { archetype: archetype, detail: detail, matches: hist.length,
      winPct: winPct, consistency: cons ? cons.score : null,
      strongPhase: strongPhase ? { id: strongPhase.id, name: strongPhase.name, pct: strongPhase.pct } : null,
      weakPhase: weakPhase ? { id: weakPhase.id, name: weakPhase.name, pct: weakPhase.pct } : null,
      bestWind: bestWind ? { id: bestWind.id, name: bestWind.name,
        average: Math.round(bestWind.average * 100) / 100 } : null,
      advice: weakPhase && weakPhase.pct < 85
        ? 'Tu siguiente salto está en ' + weakPhase.name + ' (' + weakPhase.pct + ' %).'
        : 'Mantén el gesto: ventana de altura y bloqueo en verde, tiro a tiro.' };
  }
  /* Maestría por estadio (v5.0): nivel de dominio de cada zona según
     partidos, victorias y mejor marca, con el siguiente objetivo.
     Solo información de progreso; no desbloquea nada ni paga premios. */
  function venueMastery(state) {
    state = state && typeof state === 'object' && !Array.isArray(state) ? state : {};
    var rows = venueBests(state.history);
    var byId = {};
    rows.forEach(function (r) { byId[r.venueId] = r; });
    var tiers = [
      { id: 'sin-estrenar', label: 'Sin estrenar', minMatches: 0, minWins: 0 },
      { id: 'conocido', label: 'Conocido', minMatches: 1, minWins: 0 },
      { id: 'comodo', label: 'Cómodo', minMatches: 4, minWins: 2 },
      { id: 'dominado', label: 'Dominado', minMatches: 10, minWins: 6 },
      { id: 'leyenda', label: 'Leyenda local', minMatches: 20, minWins: 14 }
    ];
    return VENUES.map(function (v) {
      var r = byId[v.id] || { best: 0, matches: 0, wins: 0 };
      var tier = tiers[0], next = null;
      tiers.forEach(function (t, i) {
        if (r.matches >= t.minMatches && r.wins >= t.minWins) {
          tier = t; next = tiers[i + 1] || null;
        }
      });
      var pct = next
        ? Math.round(Math.min(100, Math.max(0,
            (Math.min(r.matches / next.minMatches, 1) +
             Math.min(r.wins / Math.max(1, next.minWins), 1)) / 2 * 100)))
        : 100;
      return { venueId: v.id, name: v.name, best: r.best || 0,
        matches: r.matches || 0, wins: r.wins || 0,
        tier: tier.id, tierLabel: tier.label, pct: pct,
        nextLabel: next ? next.label : null,
        goal: next
          ? 'Para ser ' + next.label + ': ' +
            Math.max(0, next.minMatches - r.matches) + ' partidos y ' +
            Math.max(0, next.minWins - r.wins) + ' victorias más aquí.'
          : 'Este estadio ya es tu casa.' };
    });
  }
  /* Ritmo semanal (v5.0): partidos de los últimos 7 días desde el
     historial guardado, para ver constancia sin inventar datos. */
  function weeklyRhythm(history, today) {
    var list = (Array.isArray(history) ? history : [])
      .filter(function (h) { return h && typeof h.day === 'string'; });
    var end = typeof today === 'string' && today ? today : dayKey();
    var days = [];
    var parts = end.split('-').map(Number);
    if (parts.length !== 3 || parts.some(function (n) { return !isFinite(n); })) return null;
    for (var back = 6; back >= 0; back--) {
      var d = new Date(parts[0], parts[1] - 1, parts[2] - back);
      if (!isFinite(d.getTime())) return null;
      var key = dayKey(d);
      var todays = list.filter(function (h) { return h.day === key; });
      days.push({ day: key, matches: todays.length,
        wins: todays.filter(function (h) { return h.result === 'win'; }).length,
        best: todays.reduce(function (m, h) {
          return isFinite(h.you) ? Math.max(m, Number(h.you)) : m;
        }, 0) });
    }
    var total = days.reduce(function (s, d) { return s + d.matches; }, 0);
    var active = days.filter(function (d) { return d.matches > 0; }).length;
    return { days: days, total: total, activeDays: active,
      label: total === 0 ? 'Semana en blanco: un partido y arranca el ritmo.'
        : active >= 5 ? 'Constancia de profesional: ' + active + ' días activo esta semana.'
        : active >= 3 ? 'Buen ritmo: ' + active + ' días activo esta semana.'
        : 'Ritmo corto: ' + active + (active === 1 ? ' día' : ' días') +
          ' activo esta semana; la constancia sube marcas.' };
  }

  /* Plan de hoy (v4.0): tres focos de sesión derivados de lo ya
     guardado (técnica, regularidad, hito, mejoras y pase). Solo
     orienta la sesión: no paga premios ni acorta la curva larga. */
  function sessionPlan(state) {
    state = sanitizeState(state && typeof state === 'object' ? state : defaultState());
    var items = [];
    var focus = trainingFocus(state.history);
    if (focus && focus.weakest && focus.weakest.pct < 90) {
      items.push({ id: 'tecnica', icon: 'diana',
        title: 'Entrena ' + focus.weakest.name.toLowerCase(),
        detail: focus.weakest.drill + ' · vas al ' + focus.weakest.pct + ' %' });
    }
    var cons = consistencyReport(state.history);
    if (cons && cons.score < 75) {
      items.push({ id: 'regularidad', icon: 'llama',
        title: 'Asegura el primer tiro',
        detail: cons.advice + ' · regularidad ' + cons.score + '/100' });
    }
    var ready = readyToUpgrade(state).length;
    if (ready) {
      items.push({ id: 'mejoras', icon: 'cartas',
        title: ready + (ready === 1 ? ' carta lista' : ' cartas listas') + ' para mejorar',
        detail: 'Mejóralas antes de jugar: potencia sin gastar monedas en sobres.' });
    }
    var claimable = state.pass ? passClaimable(state) : 0;
    if (claimable) {
      items.push({ id: 'pase', icon: 'pase',
        title: claimable + (claimable === 1 ? ' recompensa' : ' recompensas') + ' del pase por cobrar',
        detail: 'Entra en Pase y cóbralas antes de que acabe la temporada.' });
    }
    var chase = milestoneChase(state.record);
    items.push({ id: 'hito', icon: 'trofeo', title: chase.label,
      detail: chase.detail });
    if (!focus) {
      items.unshift({ id: 'estreno', icon: 'diana',
        title: 'Juega tu primer partido completo',
        detail: 'Al terminar verás tu nota técnica y qué fase entrenar.' });
    }
    return items.slice(0, 3);
  }

  /* Estrategia de serie (v4.1): cómo afrontar el tiro que viene según
     el marcador, los tiros que quedan y el modo. Es la lectura de un
     entrenador en la pista: primero asegura, luego construye y al
     final, si toca, todo o nada. Solo información: no cambia la
     física, los premios ni la curva larga. */
  function seriesStrategy(input) {
    input = input && typeof input === 'object' ? input : {};
    var total = Math.max(1, Math.round(isFinite(input.total) ? input.total : 3));
    var round = Math.max(0, Math.min(total - 1, Math.round(isFinite(input.round) ? input.round : 0)));
    var left = total - round;
    var you = isFinite(input.youBest) ? Math.max(0, Number(input.youBest)) : 0;
    var rival = isFinite(input.rivalBest) ? Math.max(0, Number(input.rivalBest)) : 0;
    var youFouls = Math.max(0, Math.round(isFinite(input.youFouls) ? input.youFouls : 0));
    var modeId = input.modeId || 'liga';
    var target = isFinite(input.target) ? Number(input.target) : null;
    var fmt = function (n) { return String(Math.round(n * 100) / 100).replace('.', ','); };
    var base = { round: round, total: total, left: left, youBest: you,
      rivalBest: rival, margin: Math.round((you - rival) * 100) / 100,
      need: rival > 0 ? Math.round((rival + 0.01) * 100) / 100 : 0 };
    if (modeId === 'diana' && target) {
      return Object.assign(base, { risk: 'precision', label: 'PRECISIÓN',
        headline: 'Clava la diana de ' + fmt(target) + ' m',
        detail: you > 0 ? 'Tu mejor va a ' + fmt(Math.abs(you - target)) +
            ' m del objetivo: ajusta poco, no reinventes el tiro.'
          : 'Primer tiro de medición: técnica limpia y altura en ventana.' });
    }
    if (total === 1) {
      return Object.assign(base, { risk: 'maximo', label: 'UN TIRO',
        headline: 'Todo en un lanzamiento',
        detail: 'Bloqueo en verde y suelta recta: sin red, pero sin regalar la falta.' });
    }
    if (you <= 0 && left === 1) {
      return Object.assign(base, { risk: 'asegura', label: 'VÁLIDO O NADA',
        headline: rival > 0 ? 'Necesitas un válido de más de ' + fmt(rival) + ' m'
          : 'Necesitas un tiro válido',
        detail: 'Prioriza no pisar: bloqueo seguro y latigazo recto antes que potencia bruta.' });
    }
    if (you <= 0) {
      return Object.assign(base, { risk: 'asegura', label: 'ASEGURA',
        headline: youFouls ? 'Sin marca: asegura el válido' : 'Pon una marca primero',
        detail: 'Tiro limpio al 90 %; con marca en la tabla ya podrás arriesgar.' });
    }
    if (left === 1 && you < rival) {
      return Object.assign(base, { risk: 'maximo', label: 'TODO O NADA',
        headline: 'Te faltan ' + fmt(rival - you + 0.01) + ' m para ganar',
        detail: 'Carrera al límite y bloqueo valiente, pero la punta tiene que salir recta.' });
    }
    if (left === 1 && you > rival) {
      return Object.assign(base, { risk: 'control', label: 'DEFENDE',
        headline: 'Vas ganando por ' + fmt(you - rival) + ' m',
        detail: 'Mejora sin regalar falta: si no superas tu marca, la ventaja sigue siendo tuya.' });
    }
    if (you > rival && you - rival >= 3) {
      return Object.assign(base, { risk: 'control', label: 'CONSTRUYE',
        headline: 'Ventaja de ' + fmt(you - rival) + ' m: sube el listón',
        detail: 'Busca tu mejor técnica; el rival tendrá que arriesgar para alcanzarte.' });
    }
    if (you < rival) {
      return Object.assign(base, { risk: 'ataque', label: 'A POR ÉL',
        headline: 'Necesitas ' + fmt(rival - you + 0.01) + ' m más',
        detail: left > 2 ? 'Ataque controlado: recorta ahora y deja el todo o nada para el final.'
          : 'Sube la intensidad: cada sección cuenta para recortar.' });
    }
    return Object.assign(base, { risk: 'ataque', label: 'ROMPE EL EMPATE',
      headline: 'Igualados a ' + fmt(you) + ' m',
      detail: 'Un tiro limpio y valiente pone la presión en su tejado.' });
  }

  /* Luz según la hora real (v4.2): el estadio amanece, atardece y
     enciende focos de noche como una pista de verdad. Función pura:
     acepta Date, hora decimal o basura (entonces, mediodía). No toca
     física, premios ni curva; solo decide el ambiente visual. */
  function daylightPhase(input) {
    var hour = 12;
    if (input instanceof Date && isFinite(input.getTime())) {
      hour = input.getHours() + input.getMinutes() / 60;
    } else if (isFinite(input)) hour = Number(input);
    hour = ((hour % 24) + 24) % 24;
    /* Altura del sol: 0 bajo el horizonte, 1 a mediodía. */
    var sun = Math.sin((hour - 6) / 12 * Math.PI);
    var altitude = Math.max(0, Math.min(1, sun));
    var darkness = Math.max(0, Math.min(1, (0.18 - sun) / 0.55));
    var warmth = Math.max(0, Math.min(1, Math.max(
      1 - Math.abs(hour - 7.2) / 2.2, 1 - Math.abs(hour - 18.8) / 2.2)));
    var id, label;
    if (hour >= 6 && hour < 8.5) { id = 'amanecer'; label = 'Amanecer'; }
    else if (hour >= 8.5 && hour < 17.5) { id = 'dia'; label = 'Día'; }
    else if (hour >= 17.5 && hour < 20.5) { id = 'atardecer'; label = 'Atardecer'; }
    else if (hour >= 20.5 && hour < 23) { id = 'anochecer'; label = 'Anochecer'; }
    else { id = 'noche'; label = 'Noche'; }
    return { id: id, label: label, hour: Math.round(hour * 100) / 100,
      sunAltitude: Math.round(altitude * 1000) / 1000,
      darkness: Math.round(darkness * 1000) / 1000,
      warmth: Math.round(warmth * 1000) / 1000,
      floodlights: darkness > 0.35,
      sunX: Math.round(Math.max(0.08, Math.min(0.92, (hour - 6) / 12)) * 1000) / 1000 };
  }

  /* Plan táctico (v3.6): lectura previa del partido sin tocar
     probabilidades ni premios. Compara equipo, estilo rival, estadio
     y modo para que Inicio/VS enseñen cómo afrontarlo. */
  function matchPlan(state, rival, venue, modeId) {
    state = sanitizeState(state && typeof state === 'object' ? state : defaultState()); rival = rival || {};
    venue = venue || currentVenue(state);
    var team = teamStats(state).total;
    var rivalPower = isFinite(rival.equipPower) ? rival.equipPower : team;
    var diff = team - rivalPower;
    var outlook = diff >= 18 ? 'Favorito' : diff <= -18 ? 'Difícil' : 'Igualado';
    var skill = isFinite(rival.skill) ? rival.skill : 45;
    var target = Math.round((skill * 1.03) * 10) / 10;
    var tips = [];
    var styleTips = {
      constante: 'Rival constante: necesitas un tiro limpio, no vale esperar su fallo.',
      arriesgado: 'Rival arriesgado: asegura tu primer tiro y deja que la línea le presione.',
      finalista: 'Finalista: guarda tu mejor técnica para el tercer lanzamiento.',
      veterano: 'Veterano: lee el viento en cada tiro; en contra bajita, a favor altura.',
      campeon: 'Campeón: busca nota técnica A o S y no regales faltas.'
    };
    tips.push(styleTips[rival.style] || 'Lanza limpio y sube la presión tiro a tiro.');
    if (venue && venue.windScale >= 1.15) tips.push('Estadio ventoso: ajusta la altura en cada lanzamiento.');
    else if (venue && venue.windScale <= 0.9) tips.push('Aire controlado: manda tu técnica, no la suerte.');
    if (modeId === 'diana') tips.push('Diana: precisión antes que potencia; pasarte penaliza doble.');
    else if (modeId === 'final') tips.push('Final a un tiro: bloqueo seguro y suelta recta.');
    else if (modeId === 'serie') tips.push('Serie completa: asegura marca en los 3 primeros y ataca en la mejora.');
    else if (modeId === 'viento') tips.push('Viento extremo: en contra plana y bajita; a favor busca altura.');
    var ready = readyToUpgrade(state).length;
    if (ready) tips.push('Tienes ' + ready + (ready === 1 ? ' carta lista' : ' cartas listas') + ' para mejorar antes de jugar.');
    return { outlook: outlook, teamPower: team, rivalPower: rivalPower,
      powerDiff: diff, target: target, tips: tips.slice(0, 3) };
  }
  /* Hoja de ruta (v3.6): próximos hitos con porcentaje, derivados del
     estado guardado. Solo información: no concede premios ni acorta
     la curva larga. */
  function progressRoadmap(state) {
    state = sanitizeState(state && typeof state === 'object' ? state : defaultState());
    var lp = leagueProgress(state.trophies || 0);
    var cp = collectionProgress(state);
    var venuesOpen = unlockedVenues(state).length;
    var nextVenue = VENUES.filter(function (v) { return !venueUnlocked(state, v); })[0];
    var pass = state.pass ? passProgress(state.pass.xp || 0) : { level: 0, into: 0, need: 1 };
    var album = setAlbum(state).filter(function (r) { return !r.complete; })
      .sort(function (a,b) { return (b.owned/b.total)-(a.owned/a.total); })[0];
    var items = [
      { id:'liga', name: lp.nextName, pct: lp.pct,
        detail: 'Te faltan ' + lp.remaining + ' trofeos' },
      { id:'estadios', name: nextVenue ? nextVenue.name : 'Todos los estadios',
        pct: Math.round(venuesOpen / VENUES.length * 100),
        detail: venuesOpen + '/' + VENUES.length + ' desbloqueados' +
          (nextVenue ? ' · ' + DIVISIONS[nextVenue.unlockDivision].name + ' o ' + nextVenue.unlockRecord + ' m' : '') },
      { id:'coleccion', name:'Colección', pct: cp.pct,
        detail: cp.owned + '/' + cp.total + ' cartas' },
      { id:'pase', name:'Pase de temporada',
        pct: Math.round(Math.min(PASS_LEVELS, pass.level) / PASS_LEVELS * 100),
        detail: 'Nivel ' + Math.min(PASS_LEVELS, pass.level) + '/' + PASS_LEVELS }
    ];
    if (album) items.push({ id:'conjunto', name:'Conjunto ' + album.set.name,
      pct: Math.round(album.owned / album.total * 100),
      detail: album.owned + '/' + album.total + ' cartas · Leyenda Dorada al completar' });
    return items;
  }

  /* Momento competitivo (v4.3): racha actual y puntos de los últimos
     diez partidos. Solo lectura del historial: no paga ni castiga. */
  function momentumReport(history) {
    var list=(Array.isArray(history)?history:[]).filter(function(h){return h&&['win','draw','loss'].indexOf(h.result)>=0;}).slice(0,10);
    if(!list.length) return null;
    var points=list.reduce(function(a,h){return a+(h.result==='win'?3:h.result==='draw'?1:0);},0);
    var streak=0, kind=list[0].result;
    while(streak<list.length&&list[streak].result===kind) streak++;
    var pct=Math.round(points/(list.length*3)*100);
    var label=pct>=75?'Momento de campeón':pct>=55?'En racha':pct>=35?'Momento irregular':'Toca remontar';
    var advice=kind==='win'&&streak>=3?'Defiende la racha asegurando el primer tiro.':kind==='loss'&&streak>=2?'Rompe la mala racha con un tiro limpio antes de arriesgar.':'Un tiro sólido al principio te pone el partido de cara.';
    return {matches:list.length,points:points,maxPoints:list.length*3,pct:pct,streak:streak,streakKind:kind,label:label,advice:advice,
      marks:list.map(function(h){return h.result==='win'?'V':h.result==='draw'?'E':'D';}).join(' ')};
  }
  /* Plan de mejoras (v4.3): ordena las cartas por valor real para el
     equipo: listas primero, equipadas antes que banquillo, ganancia de
     potencia y cercanía en copias. No cambia costes ni economía. */
  function upgradePlan(state,limit){
    state=sanitizeState(state&&typeof state==='object'?state:defaultState());
    var equipped={}; Object.keys(state.equipped||{}).forEach(function(k){equipped[state.equipped[k]]=true;});
    var rows=CARDS.filter(function(c){return ownedOf(state)[c.id];}).map(function(c){
      var up=upgradeProgress(state,c.id); if(!up||up.maxed) return null;
      var gain=Math.max(0,up.powerNext-up.powerNow);
      var score=(up.ready?10000:up.copiesReady?6000:0)+(equipped[c.id]?2500:0)+up.pct*12+gain*18-Math.min(900,up.cost)/10;
      return {id:c.id,name:c.name,slot:c.slot,rarity:c.rarity,level:up.level,pct:up.pct,copies:up.copies,need:up.need,
        missingCopies:up.missingCopies,cost:up.cost,ready:up.ready,copiesReady:up.copiesReady,equipped:!!equipped[c.id],
        powerNow:up.powerNow,powerNext:up.powerNext,gain:gain,score:Math.round(score),
        action:up.ready?'Mejorar ahora':up.copiesReady?'Te faltan monedas':'Te faltan '+up.missingCopies+(up.missingCopies===1?' copia':' copias')};
    }).filter(Boolean).sort(function(a,b){return b.score-a.score||b.gain-a.gain||a.cost-b.cost;});
    var n=isFinite(limit)?Math.max(0,Math.min(12,Math.round(limit))):3;
    return rows.slice(0,n);
  }
  /* Parte previo al tiro (v4.3): una frase corta que une viento,
     ventana de altura y riesgo de serie. En contra: bajita/plana. */
  function preThrowBrief(wind,strategy){
    var read=windRead(wind), win=releaseWindow(wind);
    var risk=strategy&&strategy.risk?strategy.risk:'control';
    var riskText=risk==='maximo'?'Todo o nada: suelta recta y valiente.':risk==='asegura'?'Asegura marca: bloqueo limpio, sin forzar la línea.':risk==='precision'?'Precisión: manda la ventana, no la potencia bruta.':'Construye el tiro fase a fase.';
    return {wind:read.wind,kind:read.kind,ideal:read.ideal,windowLow:win.low,windowHigh:win.high,risk:risk,
      headline:read.kind==='contra'?'Viento en contra: bajita y plana, que el viento la suba.':read.kind==='favor'?'Viento a favor: busca altura para que no se caiga.':'Calma: ventana central y técnica limpia.',
      detail:'Ventana '+String(win.low).replace('.',',')+'–'+String(win.high).replace('.',',')+'°. '+riskText};
  }


  /* Revisión de tiro (v4.4): una sola corrección prioritaria tras cada
     lanzamiento. Lee técnica, ángulo, viento y falta sin cambiar la
     física: primero seguridad de línea/cola, luego la fase más floja y
     por último la lectura del viento (en contra bajita; a favor altura). */
  function throwReview(tech, result, wind, angle) {
    tech = tech && typeof tech === 'object' ? tech : {};
    result = result && typeof result === 'object' ? result : {};
    var read = windRead(wind);
    var usedAngle = isFinite(angle) ? Number(angle)
      : isFinite(result.angle) ? Number(result.angle) : read.ideal;
    var phases = [
      { id:'frente', name:'carrera de frente', quality: tech.front && isFinite(tech.front.quality) ? tech.front.quality : null,
        fix:'Mantén el ritmo de frente constante: ni acelerón final ni pausa antes del cruce.' },
      { id:'cruce', name:'pasos cruzados', quality: tech.cross && isFinite(tech.cross.quality) ? tech.cross.quality : null,
        fix:'Alterna izquierda-derecha y deja la jabalina atrás sin girar el pecho demasiado pronto.' },
      { id:'bloqueo', name:'bloqueo', quality: tech.block && isFinite(tech.block.quality) ? tech.block.quality : null,
        fix:'Clava la pierna contraria dentro de la ventana verde y deja que el tronco pase por encima.' }
    ].filter(function(ph){ return ph.quality != null; });
    var weakest = phases.length ? phases.reduce(function(a,ph){ return ph.quality < a.quality ? ph : a; }, phases[0]) : null;
    var strongest = phases.length ? phases.reduce(function(a,ph){ return ph.quality > a.quality ? ph : a; }, phases[0]) : null;
    var angleDelta = Math.round((usedAngle - read.ideal) * 10) / 10;
    var windVerdict = Math.abs(angleDelta) <= 2.5 ? 'ventana bien leída'
      : angleDelta > 0 ? 'demasiado alta para este viento' : 'demasiado baja para este viento';
    var headline, correction, focus;
    if (result.foul === 'linea') {
      focus = 'bloqueo'; headline = 'Falta de línea: primero asegura el tiro.';
      correction = 'Bloquea un punto antes y no persigas la línea: marca válida primero, valentía después.';
    } else if (result.foul === 'cola') {
      focus = 'suelta'; headline = 'Cayó de cola: la punta no mandó en el vuelo.';
      correction = 'Suelta más recta y con la punta puesta; no fuerces altura si la jabalina sale torcida.';
    } else if (weakest && weakest.quality < 0.72) {
      focus = weakest.id;
      headline = 'Tu corrección: ' + weakest.name + ' (' + Math.round(weakest.quality * 100) + ' %).';
      correction = weakest.fix;
    } else if (Math.abs(angleDelta) > 3.5) {
      focus = 'viento';
      headline = read.kind === 'contra' && angleDelta > 0
        ? 'Con viento en contra te fuiste alto: bajita y plana, que el viento la suba.'
        : read.kind === 'favor' && angleDelta < 0
          ? 'Con viento a favor te faltó altura para generar sustentación.'
          : 'La altura no casó con el viento de este tiro.';
      correction = 'Busca unos ' + String(read.ideal).replace('.', ',') + '° en el siguiente; saliste a ' +
        String(Math.round(usedAngle * 10) / 10).replace('.', ',') + '°.';
    } else {
      focus = 'repetir';
      headline = 'Tiro completo: repite esa sensación.';
      correction = strongest
        ? 'Tu ' + strongest.name + ' sostuvo el lanzamiento; mantén la misma ventana de altura.'
        : 'Mantén la misma ventana de altura y la suelta recta.';
    }
    return { focus:focus, headline:headline, correction:correction,
      weakest:weakest ? { id:weakest.id, name:weakest.name, pct:Math.round(weakest.quality * 100) } : null,
      strongest:strongest ? { id:strongest.id, name:strongest.name, pct:Math.round(strongest.quality * 100) } : null,
      windKind:read.kind, idealAngle:read.ideal, usedAngle:Math.round(usedAngle * 10) / 10,
      angleDelta:angleDelta, windVerdict:windVerdict,
      windDelta:isFinite(result.windDelta) ? result.windDelta : 0 };
  }
  /* Plan de colección (v4.4): conjunto más cercano, cartas que faltan
     ya desbloqueadas por estadio y coste real de fabricarlas. Respeta
     el gating: lo futuro se nombra como objetivo de estadio, nunca como
     fabricable ahora. Solo orienta; no cambia sobres ni economía. */
  function collectionPlan(state) {
    state = sanitizeState(state && typeof state === 'object' ? state : defaultState());
    var arena = currentArena(state);
    var rows = setAlbum(state).map(function(row) {
      var missing = CARDS.filter(function(c) {
        return c.set === row.set.id && !ownedOf(state)[c.id];
      });
      var available = missing.filter(function(c) { return cardUnlocked(state, c); });
      var locked = missing.filter(function(c) { return !cardUnlocked(state, c); });
      var craftable = available.filter(function(c) { return craftCost(c) != null; });
      var cheapest = craftable.slice().sort(function(a,b) {
        return craftCost(a) - craftCost(b) || b.rarity - a.rarity;
      })[0] || null;
      return { set:row.set, owned:row.owned, total:row.total, complete:row.complete,
        claimed:row.claimed, missing:missing, available:available, locked:locked,
        cheapest:cheapest,
        craftTotal:craftable.reduce(function(a,c){ return a + craftCost(c); }, 0) };
    });
    var target = rows.filter(function(r){ return !r.complete; }).sort(function(a,b) {
      return (b.owned / b.total) - (a.owned / a.total) ||
        a.available.length - b.available.length || a.craftTotal - b.craftTotal;
    })[0] || null;
    var fragments = Math.max(0, Math.floor(state.fragments || 0));
    var next = target && target.cheapest ? {
      id:target.cheapest.id, name:target.cheapest.name, slot:target.cheapest.slot,
      rarity:target.cheapest.rarity, cost:craftCost(target.cheapest),
      missingFragments:Math.max(0, craftCost(target.cheapest) - fragments),
      canCraftNow:canCraft(state, target.cheapest.id).ok
    } : null;
    var lockedNext = target && target.locked.length ? target.locked.slice().sort(function(a,b) {
      return (a.unlockVenue || 0) - (b.unlockVenue || 0) || a.rarity - b.rarity;
    })[0] : null;
    return {
      arena:arena, arenaName:VENUES[arena] ? VENUES[arena].name : '',
      fragments:fragments,
      completeSets:rows.filter(function(r){ return r.complete; }).length,
      totalSets:rows.length,
      target:target ? { setId:target.set.id, setName:target.set.name,
        owned:target.owned, total:target.total,
        pct:Math.round(target.owned / target.total * 100),
        missing:target.missing.length, available:target.available.length,
        locked:target.locked.length, craftTotal:target.craftTotal,
        missingFragmentsTotal:Math.max(0, target.craftTotal - fragments) } : null,
      nextCraft:next,
      nextLocked:lockedNext ? { id:lockedNext.id, name:lockedNext.name,
        unlockVenue:lockedNext.unlockVenue || 0,
        venueName:VENUES[lockedNext.unlockVenue || 0] ? VENUES[lockedNext.unlockVenue || 0].name : '' } : null,
      headline:!target ? 'Colección de conjuntos completa.'
        : next && next.canCraftNow ? 'Puedes fabricar ya ' + next.name + '.'
        : next ? 'Siguiente fabricación: ' + next.name + ' (' + next.cost + ' fragmentos).'
        : target.locked.length ? 'Lo que falta de ' + target.set.name + ' se desbloquea en estadios futuros.'
        : 'A por las cartas que faltan de ' + target.set.name + '.'
    };
  }


  /* Resumen del partido (v4.5): lectura de tele del resultado sin
     tocar premios ni curva. Detecta el tiro decisivo, si hubo
     remontada, la horquilla de tus marcas válidas y el siguiente
     foco. Aguanta datos corruptos y modos de un solo tiro. */
  function matchRecap(youThrows, rivalThrows, modeId, outcomeOverride) {
    function clean(list) {
      return (Array.isArray(list) ? list : []).slice(0, 6).map(function(t) {
        if (!t || typeof t !== 'object') return { distance:0, foul:true };
        var d = isFinite(t.distance) ? Math.max(0, Number(t.distance)) : 0;
        return { distance:Math.round(d * 100) / 100, foul:!!t.foul || d <= 0 };
      });
    }
    var you = clean(youThrows), rival = clean(rivalThrows);
    var rounds = Math.max(you.length, rival.length);
    if (!rounds) return null;
    function best(list, upto) {
      var b = 0;
      for (var i = 0; i < Math.min(upto, list.length); i++)
        if (!list[i].foul && list[i].distance > b) b = list[i].distance;
      return b;
    }
    var youBest = best(you, rounds), rivalBest = best(rival, rounds);
    var outcome = ['win','loss','draw'].indexOf(outcomeOverride) >= 0 ? outcomeOverride
      : youBest > rivalBest ? 'win' : youBest < rivalBest ? 'loss' : 'draw';
    var decisiveRound = 0, decisiveWho = null;
    for (var r = 1; r <= rounds; r++) {
      var yb = best(you, r), rb = best(rival, r);
      if (yb === youBest && youBest > 0 && decisiveWho !== 'you') { decisiveRound = r; decisiveWho = 'you'; }
      if (rb === rivalBest && rivalBest > 0 && outcome === 'loss') { decisiveRound = r; decisiveWho = 'rival'; }
    }
    if (outcome === 'win') {
      for (var j = 1; j <= rounds; j++) if (best(you, j) === youBest) { decisiveRound = j; decisiveWho = 'you'; break; }
    }
    var wasBehind = false, ledEarly = false;
    for (var k = 1; k < rounds; k++) {
      if (best(you, k) < best(rival, k)) wasBehind = true;
      if (best(you, k) > best(rival, k)) ledEarly = true;
    }
    var valid = you.filter(function(t){ return !t.foul; }).map(function(t){ return t.distance; });
    var fouls = you.filter(function(t){ return t.foul; }).length;
    var spread = valid.length > 1 ? Math.round((Math.max.apply(null, valid) - Math.min.apply(null, valid)) * 100) / 100 : 0;
    var margin = Math.round(Math.abs(youBest - rivalBest) * 100) / 100;
    var comeback = outcome === 'win' && wasBehind && decisiveRound === rounds;
    var headline = modeId === 'diana'
      ? (outcome === 'win' ? 'Precisión de cirujano.' : 'La diana no perdona pasarse.')
      : comeback ? 'Remontada en el último tiro.'
      : outcome === 'win' && margin <= 0.5 ? 'Victoria por un suspiro.'
      : outcome === 'win' && ledEarly ? 'Mandaste desde el principio.'
      : outcome === 'win' ? 'Partido cerrado con oficio.'
      : outcome === 'draw' ? 'Empate de foto finish.'
      : margin <= 0.5 ? 'Se escapó por centímetros.'
      : fouls ? 'Los nulos te dejaron sin red.' : 'El rival puso el listón alto.';
    var advice = fouls >= 2 && outcome !== 'win' ? 'Primero asegura marca: bloqueo limpio antes de arriesgar la línea.'
      : valid.length > 1 && spread > 6 ? 'Busca repetir marca: tu horquilla fue de ' + String(spread).replace('.', ',') + ' m.'
      : outcome === 'loss' ? 'En la revancha, asegura el primer tiro y ataca en el último.'
      : 'Repite la sensación del tiro decisivo en el siguiente partido.';
    return { outcome:outcome, youBest:youBest, rivalBest:rivalBest, margin:margin,
      decisiveRound:decisiveRound, decisiveWho:decisiveWho, comeback:comeback,
      wasBehind:wasBehind, fouls:fouls, validThrows:valid.length, spread:spread,
      headline:headline, advice:advice,
      timeline:Array.from({ length:rounds }, function(_, i) {
        return { round:i + 1,
          you:you[i] || { distance:0, foul:true },
          rival:rival[i] || { distance:0, foul:true },
          youBestSoFar:best(you, i + 1), rivalBestSoFar:best(rival, i + 1),
          decisive:i + 1 === decisiveRound };
      }) };
  }

  /* Comentario de entrenador por fases tras el tiro. */
  function coachFeedback(tech, result, wind) {
    var lines = [];
    if (!tech || !tech.front || !tech.cross || !tech.block) return lines;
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
          (wind < -1.2 ? ': más bajita y plana, que el viento te la sube.' : wind > 1.2 ? ': con más altura habrías generado sustentación.' : '.'));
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
        color: card.edition === 'dorada' ? '#ffd24a'
          : card.color || RARITIES[card.rarity].color,
        level: ((state.owned || {})[card.id] || {}).level || 1
      } : { name: '', rarity: 0, setId: 'origen', color: '#9aa7c7', level: 1 };
    });
    var syn = state ? synergyFor(state) : { setId: null, count: 0, pct: 0 };
    look.setId = syn.setId; look.setCount = syn.count;
    look.appearance = appearanceOf(state);
    /* La camiseta equipada manda en el color del torso; si el jugador
       eligió color de equipación en el vestuario, ese manda sobre todo. */
    look.jersey = (look.camiseta && look.camiseta.name
      ? look.camiseta.color
      : syn.setId && SET_BY_ID[syn.setId] ? SET_BY_ID[syn.setId].color : '#1f6feb');
    /* El color elegido en el vestuario tiñe franja y detalles, pero
       ya no tapa la camiseta equipada: lo que te pones, se ve. */
    look.kitAccent = look.appearance.kitColor || '#ffffff';
    return look;
  }

  /* Identidad visual del rival (v6.1): cada rival tiene piel, pelo,
     físico y equipación propios y estables (semilla = su nombre), no
     es tu clon teñido. Solo presentación. */
  function rivalLook(rival) {
    var name = rival && rival.name ? String(rival.name) : 'Rival';
    var h = 0;
    for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
    var skins = [['#c98a5e', '#b57a50'], ['#8a5a3b', '#74482c'], ['#e8b48c', '#d29a6e'], ['#6e452a', '#59371f']];
    var kits = ['#c0392b', '#7d3c98', '#117a65', '#b9770e', '#1a5276', '#922b21', '#4d5656'];
    var hairs = ['corto', 'cresta', 'coleta', 'rapado'];
    var hairCols = ['#2b2118', '#5d4037', '#212121', '#8d6e00', '#616a6b'];
    var skin = skins[h % skins.length];
    var kit = kits[(h >>> 3) % kits.length];
    function slot(color) { return { name: '', rarity: rival && rival.equipRarity || 0, setId: 'origen', color: color, level: 1 }; }
    return {
      botas: slot(kit), zapatillas: slot('#f4f6f7'), guante: slot('#2e4053'),
      camiseta: slot(kit), faja: slot('#2e4053'), codera: slot(kit),
      punta: slot('#d5d8dc'), asta: slot(kit), encordado: slot('#2e4053'), cola: slot(kit),
      jersey: kit, kitAccent: '#ffffff', setId: null, setCount: 0,
      appearance: {
        skin: skin[0], skinDark: skin[1], hairStyle: hairs[(h >>> 5) % hairs.length],
        hairColor: hairCols[(h >>> 7) % hairCols.length], kitColor: kit,
        height: 0.96 + ((h >>> 9) % 5) * 0.025, width: 0.92 + ((h >>> 11) % 5) * 0.07
      }
    };
  }

  /* Repetición de tele por capítulos (v5.4): elige tu mejor tiro
     válido, dice si fue el decisivo y parte el vuelo en capítulos
     con rótulo, como la repetición de una retransmisión. Solo
     lectura: no cambia física, premios ni curva. */
  function replayPlan(youThrows, rivalThrows, info) {
    var clean = function (arr) {
      return (Array.isArray(arr) ? arr : []).slice(0, 6).map(function (t) {
        if (isFinite(t)) return { distance: Math.max(0, Number(t)), foul: !(Number(t) > 0) };
        t = t && typeof t === 'object' ? t : {};
        var d = isFinite(t.distance) ? Math.max(0, Number(t.distance)) : 0;
        return { distance: d, foul: !!t.foul || !(d > 0) };
      });
    };
    var you = clean(youThrows), rival = clean(rivalThrows);
    var bestIdx = -1, bestDist = 0;
    you.forEach(function (t, i) {
      if (!t.foul && t.distance > bestDist) { bestDist = t.distance; bestIdx = i; }
    });
    if (bestIdx < 0) return null;
    var rivalBest = rival.reduce(function (m, t) {
      return !t.foul && t.distance > m ? t.distance : m;
    }, 0);
    info = info && typeof info === 'object' ? info : {};
    var wind = isFinite(info.wind) ? Number(info.wind) : null;
    var read = wind == null ? null : windRead(wind);
    var decisive = bestDist > rivalBest;
    var fmt = function (n) { return String(Math.round(n * 100) / 100).replace('.', ','); };
    var chapters = [
      { id: 'salida', from: 0, to: 0.18, label: 'Salida limpia',
        caption: read && read.kind === 'contra'
          ? 'Sale bajita y plana: que el viento la suba.'
          : read && read.kind === 'favor'
            ? 'Busca altura desde la salida para generar sustentación.'
            : 'Sale recta, con la punta mandando.' },
      { id: 'subida', from: 0.18, to: 0.45, label: 'Subida',
        caption: read && read.kind === 'contra'
          ? 'El viento en contra la sostiene bajo la superficie.'
          : 'La jabalina viaja estable, sin cabecear.' },
      { id: 'apice', from: 0.45, to: 0.62, label: 'Ápice',
        caption: isFinite(info.apex) && info.apex > 0
          ? 'Ápice de ' + fmt(info.apex) + ' m: ahí se decide el vuelo.'
          : 'En lo más alto se decide si el vuelo aguanta.' },
      { id: 'caida', from: 0.62, to: 0.88, label: 'Caída',
        caption: decisive ? 'Va por delante de la marca a batir.'
          : 'Cae buscando cada centímetro del sector.' },
      { id: 'clavada', from: 0.88, to: 1, label: 'Clavada',
        caption: 'Clava de punta: ' + fmt(bestDist) + ' m' +
          (decisive ? ', el tiro que ganó el partido.' : '.') }
    ];
    return { round: bestIdx + 1, distance: bestDist, rivalBest: rivalBest,
      decisive: decisive, margin: Math.round((bestDist - rivalBest) * 100) / 100,
      slowFactor: bestDist >= 70 ? 2.4 : bestDist >= 50 ? 2.1 : 1.8,
      title: decisive ? 'Repetición del tiro decisivo' : 'Repetición de tu mejor tiro',
      subtitle: 'Tiro ' + (bestIdx + 1) + ' · ' + fmt(bestDist) + ' m' +
        (read ? ' · ' + read.label : ''),
      chapters: chapters };
  }
  function replayChapterAt(plan, p) {
    if (!plan || !Array.isArray(plan.chapters) || !plan.chapters.length) return null;
    var x = isFinite(p) ? Math.max(0, Math.min(1, Number(p))) : 0;
    for (var i = 0; i < plan.chapters.length; i++) {
      var c = plan.chapters[i];
      if (x >= c.from && (x < c.to || i === plan.chapters.length - 1)) return c;
    }
    return plan.chapters[plan.chapters.length - 1];
  }
  /* Diario de competición (v5.4): agrupa el historial por día para
     leer tu semana como una crónica —partidos, victorias, mejor
     marca, técnica y viento medio—. Historiales viejos valen: lo
     que no consta no se inventa. */
  function competitionDiary(history, maxDays) {
    var rows = (Array.isArray(history) ? history : []).filter(function (h) {
      return h && typeof h === 'object' && /^\d{4}-\d{2}-\d{2}$/.test(String(h.day || ''));
    });
    if (!rows.length) return null;
    var byDay = {};
    rows.forEach(function (h) {
      var d = byDay[h.day] || (byDay[h.day] = { day: h.day, matches: 0, wins: 0,
        draws: 0, losses: 0, best: 0, sumBest: 0, techSum: 0, techCount: 0,
        windSum: 0, windCount: 0 });
      d.matches += 1;
      if (h.result === 'win') d.wins += 1;
      else if (h.result === 'draw') d.draws += 1;
      else d.losses += 1;
      var you = isFinite(h.you) ? Math.max(0, Number(h.you)) : 0;
      d.best = Math.max(d.best, you); d.sumBest += you;
      if (isFinite(h.techScore)) { d.techSum += Number(h.techScore); d.techCount += 1; }
      var w = windSeriesSummary(h.winds);
      var windVal = w ? w.average : isFinite(h.wind) ? Number(h.wind) : null;
      if (windVal != null && isFinite(windVal)) { d.windSum += windVal; d.windCount += 1; }
    });
    var limit = isFinite(maxDays) ? Math.max(1, Math.min(14, Math.round(maxDays))) : 7;
    var days = Object.keys(byDay).sort().reverse().slice(0, limit).map(function (k) {
      var d = byDay[k];
      d.average = d.matches ? Math.round(d.sumBest / d.matches * 100) / 100 : 0;
      d.techAverage = d.techCount ? Math.round(d.techSum / d.techCount) : null;
      d.windAverage = d.windCount ? Math.round(d.windSum / d.windCount * 10) / 10 : null;
      d.headline = d.wins === d.matches && d.matches >= 3 ? 'Día perfecto: todo victorias.'
        : d.wins > d.losses ? 'Día ganado: más victorias que derrotas.'
        : d.losses > d.wins ? 'Día duro: tocó remar contra el marcador.'
        : 'Día de foto finish: ni para ti ni para ellos.';
      delete d.sumBest; delete d.techSum; delete d.techCount;
      delete d.windSum; delete d.windCount;
      return d;
    });
    var total = days.reduce(function (a, d) {
      a.matches += d.matches; a.wins += d.wins; a.best = Math.max(a.best, d.best);
      return a;
    }, { matches: 0, wins: 0, best: 0 });
    return { days: days, totalMatches: total.matches, totalWins: total.wins,
      best: total.best,
      label: days.length === 1 ? 'Tu diario empieza hoy: un día de competición guardado.'
        : 'Últimos ' + days.length + ' días de competición: ' + total.matches +
          ' partidos y ' + total.wins + ' victorias.' };
  }
  /* Riesgo de nulos (v5.4): cuántos tiros del historial reciente
     quedaron en cero y qué hacer con eso. Solo lectura. */
  function foulRiskReport(history) {
    var rows = (Array.isArray(history) ? history : []).slice(0, 10)
      .filter(function (h) { return h && Array.isArray(h.throws) && h.throws.length; });
    if (!rows.length) return null;
    var throwsCount = 0, nulls = 0;
    rows.forEach(function (h) {
      h.throws.slice(0, 6).forEach(function (t) {
        throwsCount += 1;
        if (!isFinite(t) || Number(t) <= 0) nulls += 1;
      });
    });
    if (!throwsCount) return null;
    var pct = Math.round(nulls / throwsCount * 100);
    return { matches: rows.length, throws: throwsCount, nulls: nulls, pct: pct,
      label: pct === 0 ? 'Sin nulos: serie limpia como un reloj.'
        : pct <= 12 ? 'Nulos bajo control.'
        : pct <= 25 ? 'Ojo con la línea: demasiados nulos.'
        : 'Riesgo alto de nulo: asegura antes de atacar.',
      advice: pct <= 12 ? 'Puedes atacar el último tiro con red de seguridad.'
        : 'Primer tiro seguro, bloqueo en verde y luego a por marca: ' +
          nulls + ' de tus últimos ' + throwsCount + ' tiros fueron nulos.' };
  }

  /* Mapa de caída (v5.5): dónde caen tus tiros recientes por bandas
     de distancia. Solo lectura del historial; no inventa datos. */
  function throwMapReport(history) {
    var bands = [
      { id: 'corta', label: 'Menos de 40 m', min: 0, max: 40, count: 0 },
      { id: 'club40', label: '40–49 m', min: 40, max: 50, count: 0 },
      { id: 'club50', label: '50–59 m', min: 50, max: 60, count: 0 },
      { id: 'club60', label: '60–69 m', min: 60, max: 70, count: 0 },
      { id: 'club70', label: '70–79 m', min: 70, max: 80, count: 0 },
      { id: 'club80', label: '80 m o más', min: 80, max: Infinity, count: 0 }
    ];
    var rows = (Array.isArray(history) ? history : []).slice(0, 20)
      .filter(function (h) { return h && Array.isArray(h.throws) && h.throws.length; });
    var valid = 0, nulls = 0, best = 0;
    rows.forEach(function (h) {
      h.throws.slice(0, 6).forEach(function (t) {
        var d = Number(t);
        if (!isFinite(d) || d <= 0) { nulls += 1; return; }
        valid += 1; best = Math.max(best, d);
        for (var i = 0; i < bands.length; i++) {
          if (d >= bands[i].min && d < bands[i].max) { bands[i].count += 1; break; }
        }
      });
    });
    if (!valid) return null;
    bands.forEach(function (b) { b.pct = Math.round(b.count / valid * 100); });
    var top = bands.slice().sort(function (a, b) { return b.count - a.count; })[0];
    var next = bands.filter(function (b) { return b.min > best; })[0] || null;
    return { matches: rows.length, valid: valid, nulls: nulls, best: Math.round(best * 100) / 100,
      bands: bands, topBand: top,
      label: 'Tu zona de caída: ' + top.label + ' (' + top.pct + '% de tus tiros válidos).',
      advice: next ? 'Siguiente banda: ' + next.label + ' — te faltan ' +
          String(Math.round((next.min - best) * 100) / 100).replace('.', ',') +
          ' m sobre tu mejor tiro reciente.'
        : 'Ya caes en la banda dorada: a defenderla con regularidad.' };
  }
  /* Hitos de vuelo (v5.5): marcas de sector que la jabalina ya cruzó. */
  function flightMilestones(distance) {
    var d = Number(distance);
    if (!isFinite(d) || d <= 0) return [];
    return [40, 60, 80].filter(function (m) { return d >= m; });
  }


  /* Valoración de equipo (v6.1), como la media de equipo de los
     juegos de fútbol: un número 40-99 que resume tus 10 cartas,
     su nivel y la sinergia, con el eslabón más flojo señalado.
     Escala logarítmica entre el equipo inicial (83) y el máximo
     teórico (1695): subir al principio se nota, maxear cuesta. */
  function deckRating(state) {
    var stats = teamStats(state);
    var total = Math.max(1, stats.total || 0);
    var t = Math.log(total / 83) / Math.log(1695 / 83);
    var rating = Math.round(40 + 59 * Math.max(0, Math.min(1, t)));
    var tier = rating >= 95 ? 'Leyenda' : rating >= 90 ? 'Mítico'
      : rating >= 84 ? 'Élite' : rating >= 76 ? 'Oro' : rating >= 66 ? 'Plata'
      : rating >= 55 ? 'Bronce' : 'Barro';
    var weakest = null;
    SLOTS.forEach(function (slot) {
      var id = equippedOf(state)[slot.id];
      var card = CARD_BY_ID[id];
      if (!card) return;
      var lvl = (ownedOf(state)[id] || {}).level || 1;
      var power = cardPowerAt(card, lvl);
      if (!weakest || power < weakest.power) {
        weakest = { slotId: slot.id, slotName: slot.name, cardId: id,
          cardName: card.name, level: lvl, power: power };
      }
    });
    return { rating: rating, tier: tier, total: total, weakest: weakest,
      synergyPct: stats.synergy ? stats.synergy.pct : 0,
      label: rating + ' · ' + tier,
      advice: weakest ? 'Tu eslabón flojo: ' + weakest.slotName.toLowerCase() +
        ' (' + weakest.cardName + ' nv. ' + weakest.level + '). Ahí sube antes la media.'
        : 'Equipa tus 10 partes para ver tu media.' };
  }
  /* Momento del partido (v6.1), como la barra de impulso de las
     retransmisiones: quién manda, por cuánto y qué se juega en el
     siguiente tiro. Solo lectura del marcador. */
  function matchMomentum(youThrows, rivalThrows, totalThrows) {
    function clean(arr) {
      return (Array.isArray(arr) ? arr : []).slice(0, 6).map(function (t) {
        if (!t || typeof t !== 'object') return { distance: 0, foul: true };
        var d = Number(t.distance);
        return { distance: isFinite(d) && d > 0 ? d : 0, foul: !!t.foul || !(d > 0) };
      });
    }
    var you = clean(youThrows), rival = clean(rivalThrows);
    var total = isFinite(totalThrows) ? Math.max(1, Math.min(6, Math.round(totalThrows))) : 3;
    function best(arr) { return arr.reduce(function (m, t) { return t.foul ? m : Math.max(m, t.distance); }, 0); }
    var yb = best(you), rb = best(rival);
    var margin = Math.round((yb - rb) * 100) / 100;
    var played = Math.max(you.length, rival.length);
    var left = Math.max(0, total - played);
    /* Impulso -100 (rival) .. +100 (tú): margen, tiros válidos y
       quién ganó el último intercambio. */
    var score = Math.max(-60, Math.min(60, margin * 9));
    score += (you.filter(function (t) { return !t.foul; }).length -
      rival.filter(function (t) { return !t.foul; }).length) * 7;
    var lastYou = you[you.length - 1], lastRival = rival[rival.length - 1];
    if (lastYou && !lastYou.foul && lastYou.distance >= rb && rb > 0) score += 14;
    if (lastRival && !lastRival.foul && lastRival.distance >= yb && yb > 0) score -= 14;
    if (lastYou && lastYou.foul) score -= 10;
    if (lastRival && lastRival.foul) score += 10;
    score = Math.max(-100, Math.min(100, Math.round(score)));
    var leader = margin > 0 ? 'you' : margin < 0 ? 'rival' : 'tie';
    var pressure = left === 0 ? 'cerrado' : left === 1 ? 'decisivo' : played === 0 ? 'inicio' : 'abierto';
    var label = played === 0 ? 'Todo por decidir'
      : leader === 'tie' ? 'Empate en la cabeza'
      : leader === 'you' ? 'Mandas por ' + String(Math.abs(margin)).replace('.', ',') + ' m'
      : 'Te saca ' + String(Math.abs(margin)).replace('.', ',') + ' m';
    var stakes = pressure === 'decisivo' ? 'Último tiro: aquí se decide el partido.'
      : pressure === 'cerrado' ? 'Serie cerrada.'
      : leader === 'rival' ? 'Necesitas un tiro que le pase la marca.'
      : leader === 'you' ? 'Defiende la marca y obliga al rival a arriesgar.'
      : 'El próximo tiro bueno pone la marca a batir.';
    return { score: score, pctYou: Math.round((score + 100) / 2), margin: margin,
      leader: leader, pressure: pressure, left: left, label: label, stakes: stakes };
  }
  /* Camino de ligas (v6.1), como las arenas de Clash Royale: cada
     liga es una parada con su estado y lo que falta para llegar. */
  function leagueJourney(state) {
    var trophies = state && isFinite(state.trophies) ? Math.max(0, Math.round(state.trophies)) : 0;
    var current = divisionForTrophies(trophies);
    var stops = DIVISIONS.map(function (d, i) {
      var at = trophiesForDivision(i);
      return { index: i, name: d.name, icon: d.icon, color: d.color, at: at,
        status: i < current ? 'done' : i === current ? 'current' : 'locked',
        missing: Math.max(0, at - trophies),
        aiMin: d.aiMin, aiMax: d.aiMax, reward: d.reward };
    });
    var next = stops[current + 1] || null;
    return { current: current, trophies: trophies, stops: stops, next: next,
      label: next ? 'Te faltan ' + next.missing + ' trofeos para ' + next.name + '.'
        : 'Estás en la cima: a por el prestigio.' };
  }

  /* ---------------- Guardado y copia de seguridad (v7.6) ----------------
     El progreso vive hoy SOLO en este dispositivo. Para que no se
     pierda por un guardado corrupto:
     - la clave principal sigue siendo javelinforge2 (no cambia);
     - cada guardado lleva fecha y huella (checksum) de su contenido;
     - hay tres copias internas rotativas (reciente / de hace una hora /
       de hace un día) y al arrancar, si la principal no se puede leer
       o su huella no cuadra, se recupera la copia interna más nueva;
     - los guardados antiguos (sin sobre ni huella) siguen valiendo y
       se migran solos al primer guardado, conservando antes el texto
       antiguo en una copia interna;
     - la copia a un archivo (exportar/importar) es la forma de llevar
       el progreso a otro móvil hasta que exista guardado en la nube. */
  function saveChecksum(text) {
    var h1 = 0x811c9dc5, h2 = 0x01000193, str = String(text == null ? '' : text);
    for (var i = 0; i < str.length; i++) {
      h1 ^= str.charCodeAt(i); h1 = Math.imul(h1, 0x01000193) >>> 0;
      h2 = (Math.imul(h2 ^ str.charCodeAt(i), 31) + i) >>> 0;
    }
    return ('0000000' + h1.toString(16)).slice(-8) + ('0000000' + h2.toString(16)).slice(-8);
  }
  function makeSaveEnvelope(state, now) {
    var data = sanitizeState(state);
    var body = JSON.stringify(data);
    return JSON.stringify({
      app: 'javelin-forge', kind: 'autosave', version: '7.6',
      savedAt: isFinite(now) ? Number(now) : Date.now(),
      checksum: saveChecksum(body), data: data
    });
  }
  /* Lee un texto guardado en cualquiera de los formatos que han
     existido: sobre v7.6 con huella, copia exportada {data:...} o el
     estado pelado de antes de la v7.6. Devuelve ok:false si está
     corrupto (JSON roto, huella que no cuadra o no parece del juego),
     para que el arranque pueda tirar de una copia interna. */
  function parseSavedGame(text) {
    if (text == null || text === '') return { ok: false, error: 'vacío' };
    var parsed;
    try { parsed = JSON.parse(text); } catch (e) { return { ok: false, error: 'JSON ilegible' }; }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, error: 'no es un guardado' };
    }
    var data = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
    if (!data || typeof data !== 'object' || (!data.owned && !data.equipped && !isFinite(data.coins))) {
      return { ok: false, error: 'no parece de Javelin Forge' };
    }
    if (parsed.checksum) {
      if (saveChecksum(JSON.stringify(data)) !== String(parsed.checksum)) {
        return { ok: false, error: 'huella no cuadra (guardado corrupto)' };
      }
    }
    var savedAt = isFinite(parsed.savedAt) ? Number(parsed.savedAt)
      : (parsed.exportedAt && isFinite(Date.parse(parsed.exportedAt)) ? Date.parse(parsed.exportedAt) : 0);
    return { ok: true, state: sanitizeState(data), savedAt: savedAt,
      legacy: !parsed.checksum, version: parsed.version || '' };
  }
  /* Puntuación de progreso para comparar guardados sin adivinar:
     manda lo que cuesta conseguir (trofeos, partidos, cartas). */
  function progressScore(state) {
    var s = sanitizeState(state);
    var cards = 0, levels = 0;
    Object.keys(s.owned).forEach(function (id) {
      cards++; levels += (s.owned[id].level || 1) - 1;
    });
    return Math.round(s.trophies * 10 + s.matches * 25 + s.wins * 10 +
      cards * 40 + levels * 15 + s.record * 20 + s.packsOpened * 5 +
      Math.min(5000, s.coins) / 10);
  }
  function backupSummary(state) {
    var s = sanitizeState(state);
    return { trophies: Math.round(s.trophies), division: s.division,
      matches: Math.round(s.matches), wins: Math.round(s.wins),
      record: s.record, cards: Object.keys(s.owned).length,
      coins: Math.round(s.coins), score: progressScore(s) };
  }
  /* Elige qué cargar al arrancar entre la principal y las copias
     internas (textos, en ese orden). La principal manda si se lee
     bien; si está corrupta, la copia interna válida más nueva; si
     todo falla, partida nueva. Nunca devuelve un guardado corrupto
     disfrazado de partida nueva habiendo una copia buena. */
  function chooseSavedGame(texts) {
    var list = Array.isArray(texts) ? texts : [];
    var primary = parseSavedGame(list[0]);
    if (primary.ok) {
      return { ok: true, state: primary.state, savedAt: primary.savedAt,
        source: 'principal', recovered: false, legacy: primary.legacy };
    }
    var best = null;
    for (var i = 1; i < list.length; i++) {
      var cand = parseSavedGame(list[i]);
      if (!cand.ok) continue;
      if (!best || cand.savedAt > best.savedAt ||
          (cand.savedAt === best.savedAt && progressScore(cand.state) > progressScore(best.state))) {
        best = cand; best.index = i;
      }
    }
    if (best) {
      return { ok: true, state: best.state, savedAt: best.savedAt,
        source: 'copia-interna-' + best.index, recovered: true, legacy: best.legacy };
    }
    return { ok: false, state: defaultState(), savedAt: 0,
      source: 'nuevo', recovered: false, legacy: false };
  }
  /* Qué copias internas toca refrescar en este guardado: la reciente
     si tiene más de un minuto, la horaria si pasa de una hora y la
     diaria si pasa de un día (o si están vacías/corruptas). Así un
     mal guardado de hoy no pisa a la vez la copia de ayer. */
  function backupSlotsToRefresh(savedAts, now) {
    var limits = [60 * 1000, 60 * 60 * 1000, 24 * 60 * 60 * 1000];
    var at = isFinite(now) ? Number(now) : Date.now();
    return limits.map(function (limit, i) {
      var prev = savedAts && isFinite(savedAts[i]) ? Number(savedAts[i]) : 0;
      return !prev || at - prev >= limit;
    });
  }
  /* Recordatorio amable de exportar copia: solo con progreso que
     duela perder, como mucho una vez cada dos semanas y nunca si ya
     exportó hace poco. Sin cuenta ni nube, el archivo es el seguro. */
  function shouldRemindBackup(state, now) {
    var s = sanitizeState(state);
    var at = isFinite(now) ? Number(now) : Date.now();
    var info = s.saveInfo || {};
    if (info.reminderSnoozeUntil && at < info.reminderSnoozeUntil) return false;
    var meaningful = s.matches >= 5 || s.trophies > 0 || s.packsOpened >= 3 || s.record > 0;
    if (!meaningful) return false;
    if (!info.lastExportAt) return true;
    return at - info.lastExportAt >= 30 * 24 * 60 * 60 * 1000;
  }
  function exportBackup(state, now) {
    var data = sanitizeState(state);
    return JSON.stringify({ app: 'javelin-forge', kind: 'backup', version: '7.6',
      exportedAt: new Date(isFinite(now) ? Number(now) : Date.now()).toISOString(),
      checksum: saveChecksum(JSON.stringify(data)), data: data }, null, 2);
  }
  function importBackup(text) {
    var res = parseSavedGame(text);
    if (!res.ok) {
      return { ok: false, error: res.error === 'JSON ilegible'
        ? 'El archivo no es un JSON válido.'
        : 'Esa copia no parece de Javelin Forge o está dañada.' };
    }
    return { ok: true, state: res.state, savedAt: res.savedAt,
      summary: backupSummary(res.state) };
  }
  /* ---- Guardado en la nube: preparado, desactivado sin config ----
     Diseño (como las otras apps de Víctor): cuenta con Google
     (Firebase Auth) + un documento por jugador en Firestore
     (colección javelin_forge_users, documento = uid, campo data con
     el mismo estado de siempre y updatedAt). Sin configuración NO se
     carga ningún SDK, no se pide cuenta y el juego funciona igual en
     local: cloudSaveStatus devuelve enabled:false y nadie pierde
     nada. Cuando Víctor cree el proyecto y pegue su configuración en
     JF_CLOUD_CONFIG (game.js), solo falta enchufar Auth+Firestore
     usando mergeCloudStates para no pisar progreso: gana el guardado
     con más progreso y, a igualdad, el más nuevo; el perdedor se
     conserva como copia interna antes de sustituir. */
  var CLOUD_COLLECTION = 'javelin_forge_users';
  function cloudSaveStatus(config) {
    var c = config && typeof config === 'object' ? config : null;
    var fields = ['apiKey', 'authDomain', 'projectId', 'appId'];
    var missing = fields.filter(function (k) { return !c || !c[k] || typeof c[k] !== 'string'; });
    return { enabled: missing.length === 0, missing: missing,
      collection: CLOUD_COLLECTION,
      label: missing.length === 0
        ? 'Guardado en la nube listo para activar.'
        : 'Guardado en la nube aún no activado: tu progreso se guarda en este dispositivo.' };
  }
  function mergeCloudStates(local, cloud, localAt, cloudAt) {
    var l = parseSavedGame(typeof local === 'string' ? local : JSON.stringify(local || {}));
    var c = parseSavedGame(typeof cloud === 'string' ? cloud : JSON.stringify(cloud || {}));
    if (!l.ok && !c.ok) return { ok: false, state: defaultState(), source: 'nuevo' };
    if (!c.ok) return { ok: true, state: l.state, source: 'local' };
    if (!l.ok) return { ok: true, state: c.state, source: 'nube' };
    var ls = progressScore(l.state), cs = progressScore(c.state);
    if (cs > ls) return { ok: true, state: c.state, source: 'nube' };
    if (ls > cs) return { ok: true, state: l.state, source: 'local' };
    var la = isFinite(localAt) ? Number(localAt) : l.savedAt;
    var ca = isFinite(cloudAt) ? Number(cloudAt) : c.savedAt;
    return ca > la ? { ok: true, state: c.state, source: 'nube' }
      : { ok: true, state: l.state, source: 'local' };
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
    dianaTarget: dianaTarget, dianaScore: dianaScore, windForMode: windForMode, serieCut: serieCut,
    dailyChallenge: dailyChallenge,
    canUpgrade: canUpgrade, upgradeCard: upgradeCard, sellValue: sellValue,
    COPIES_FOR_LEVEL: COPIES_FOR_LEVEL, upgradeProgress: upgradeProgress,
    readyToUpgrade: readyToUpgrade, UNLOCK_BY_INDEX: UNLOCK_BY_INDEX,
    currentArena: currentArena, cardUnlocked: cardUnlocked,
    cardsUnlockedAt: cardsUnlockedAt, packPool: packPool, trophyDelta: trophyDelta, trophyResult: trophyResult,
    grantCard: grantCard, nextLegendCard: nextLegendCard, toggleFavorite: toggleFavorite,
    setAlbum: setAlbum, setsCompleted: setsCompleted, claimSetReward: claimSetReward,
    filterCards: filterCards,
    DIVISIONS: DIVISIONS, makeRival: makeRival, aiThrow: aiThrow,
    trophiesForDivision: trophiesForDivision, divisionForTrophies: divisionForTrophies,
    MISSION_POOL: MISSION_POOL, dayKey: dayKey, missionsForDay: missionsForDay, settleDailyMissions: settleDailyMissions,
    collectionProgress: collectionProgress, bestOwnedForSlot: bestOwnedForSlot,
    autoEquip: autoEquip, compareCard: compareCard,
    ACHIEVEMENTS: ACHIEVEMENTS, achievementValue: achievementValue,
    checkAchievements: checkAchievements,
    HISTORY_MAX: HISTORY_MAX, recordMatch: recordMatch, personalStats: personalStats,
    dayDiff: dayDiff, claimDailyStreak: claimDailyStreak,
    weekKey: weekKey, WEEKLY_EVENTS: WEEKLY_EVENTS, EVENT_GOAL_WINS: EVENT_GOAL_WINS,
    weeklyEvent: weeklyEvent, ensureEventState: ensureEventState,
    recordEventResult: recordEventResult, claimEventReward: claimEventReward,
    recordEventResultForWeek: recordEventResultForWeek, claimEventRewardForWeek: claimEventRewardForWeek,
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
    recordPassActivity: recordPassActivity, claimPassWeekly: claimPassWeekly, settlePassWeek: settlePassWeek,
    THROW_PHASES: THROW_PHASES, THROW_DEADLINES: THROW_DEADLINES,
    nextThrowPhase: nextThrowPhase, throwWatchdog: throwWatchdog,
    runPower: runPower, aimFromDrag: aimFromDrag,
    TECH_PHASES: TECH_PHASES, rhythmQuality: rhythmQuality,
    frontRunQuality: frontRunQuality, crossoverQuality: crossoverQuality,
    cadenceQuality: cadenceQuality, CADENCE_TARGET_MS: CADENCE_TARGET_MS,
    gaitPose: gaitPose, spinPose: spinPose, bodyVolume: bodyVolume, bodyMesh: bodyMesh,
    tapBeat: tapBeat, blockFeedback: blockFeedback, releaseQuality: releaseQuality,
    flightJavelinSegments: flightJavelinSegments, nearClipSegment: nearClipSegment,
    beatGrid: beatGrid, flowChain: flowChain, releaseGuide: releaseGuide,
    phaseGrade: phaseGrade, beatPhase: beatPhase,
    blockRiskZones: blockRiskZones, blockRiskAt: blockRiskAt,
    flightPresentation: flightPresentation, flightTimeWarp: flightTimeWarp,
    crowdReaction: crowdReaction,
    blockQuality: blockQuality, techniqueThrow: techniqueThrow,
    windIdealAngle: windIdealAngle, windAdvice: windAdvice,
    coachFeedback: coachFeedback, athleteLook: athleteLook,
    APPEARANCE: APPEARANCE, cleanAppearance: cleanAppearance,
    appearanceOf: appearanceOf, setAppearance: setAppearance,
    techniqueGrade: techniqueGrade, techniqueSummary: techniqueSummary, formGuide: formGuide,
    matchPlan: matchPlan, progressRoadmap: progressRoadmap,
    trainingFocus: trainingFocus, headToHead: headToHead, cleanTechPhases: cleanTechPhases,
    consistencyReport: consistencyReport, venueBests: venueBests,
    windRead: windRead, milestoneChase: milestoneChase,
    releaseWindow: releaseWindow, heightRoulette: heightRoulette,
    rouletteAngleAt: rouletteAngleAt, rouletteZoneAt: rouletteZoneAt,
    rouletteQuality: rouletteQuality, flightCameraPlan: flightCameraPlan,
    windLab: windLab, windPerformance: windPerformance,
    trainingDrills: trainingDrills, drillCheck: drillCheck, drillWind: drillWind,
    cleanWindSeries: cleanWindSeries, windSeriesSummary: windSeriesSummary,
    formTrend: formTrend, trajectoryChartData: trajectoryChartData,
    liveChaseLabel: liveChaseLabel, venueWeather: venueWeather,
    celebrationPlan: celebrationPlan, colorSafePalette: colorSafePalette,
    competitionBrief: competitionBrief, rivalDangerReport: rivalDangerReport,
    replayPlan: replayPlan, replayChapterAt: replayChapterAt,
    competitionDiary: competitionDiary, foulRiskReport: foulRiskReport,
    throwMapReport: throwMapReport, flightMilestones: flightMilestones,
    deckRating: deckRating, matchMomentum: matchMomentum, leagueJourney: leagueJourney, rivalLook: rivalLook,
    sessionPlan: sessionPlan, throwerProfile: throwerProfile,
    venueMastery: venueMastery, weeklyRhythm: weeklyRhythm,
    seriesStrategy: seriesStrategy, daylightPhase: daylightPhase,
    momentumReport: momentumReport, upgradePlan: upgradePlan, preThrowBrief: preThrowBrief,
    throwReview: throwReview, collectionPlan: collectionPlan, matchRecap: matchRecap,
    LOADOUT_NAMES: LOADOUT_NAMES, loadoutSummary: loadoutSummary,
    saveLoadout: saveLoadout, applyLoadout: applyLoadout, windEquipmentTip: windEquipmentTip,
    swipeStability: swipeStability, gestureThrow: gestureThrow,
    SAVE_BACKUP_KEYS: SAVE_BACKUP_KEYS, SAVE_TMP_KEY: SAVE_TMP_KEY, SAVE_META_KEY: SAVE_META_KEY,
    saveChecksum: saveChecksum, makeSaveEnvelope: makeSaveEnvelope,
    parseSavedGame: parseSavedGame, progressScore: progressScore,
    backupSummary: backupSummary, chooseSavedGame: chooseSavedGame,
    backupSlotsToRefresh: backupSlotsToRefresh, shouldRemindBackup: shouldRemindBackup,
    CLOUD_COLLECTION: CLOUD_COLLECTION, cloudSaveStatus: cloudSaveStatus,
    mergeCloudStates: mergeCloudStates,
    exportBackup: exportBackup, importBackup: importBackup
  };
  global.JF = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
