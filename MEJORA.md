# Mejoras de Javelin Forge

## Ronda 1 · 11 dic 2026 — entrar directo, seguir donde estabas e instalarse como app

Mismo tratamiento que BingeTracker y Athletics Pro. Rama de prueba `mejora-v1`,
sin tocar `main`.

### Qué había (inventario)

- Un solo archivo `index.html` (18,5 KB), en minúscula: la raíz de GitHub Pages
  ya entraba directo, sin 404. Se confirma y no se renombra nada.
- Sin `manifest.json` y sin service worker: al «instalarla» el navegador solo
  podía crear un acceso directo que se abre dentro de Brave/el navegador, con su barra.
- Sin Firebase ni login. El progreso vive en `localStorage`, clave
  `javelinforge1`: monedas, cartas, jabalina equipada, récord y cofre.
- Tres vistas con barra inferior: Lanzar, Mazo y Cofres. Al recargar siempre
  volvía a Lanzar. Sin copia de seguridad.
- Favicon como emoji en un data URI.

### Qué se cambió

- **Manifest completo** `manifest.json`: nombre, `id`, `start_url: ./index.html`,
  `scope: ./`, `display: standalone`, `display_override: ["standalone","minimal-ui"]`,
  colores del diseño (`#0d1330`), `lang: es`, descripción y categorías.
- **Icono nuevo `icon.svg`** (jabalina dorada sobre diana, fondo oscuro a sangre
  completa para que Android no lo recorte), declarado 192/512 `any` y 512
  `maskable`. Es SVG en texto porque la vía de subida a GitHub disponible no
  admite archivos binarios nuevos; si algún día se suben PNG por git, basta
  cambiar el manifest. Nota honesta: algún navegador antiguo puede no contar
  el SVG para ofrecer la instalación; Chrome actual sí lo acepta.
- **Service worker** `sw.js` network-first con fallback a caché (solo respuestas
  OK, solo archivos propios), `skipWaiting` + `clients.claim`, actualización al
  cargar y al volver a primer plano, recarga única cuando un SW nuevo toma el
  control. Caché `javelin-forge-v1`. En `file://` (ZIP) no se registra y el
  juego funciona igual.
- **Marca de versión visible** «Javelin Forge v1 · 11 dic 2026» en la barra
  inferior, sobre la navegación. Regla de cada ronda: subir la caché de `sw.js`
  y esta marca, o el móvil puede seguir sirviendo la versión vieja.
- **Recarga sin perder el sitio:** la vista (Lanzar/Mazo/Cofres) se guarda en
  `localStorage` (`javelinforge_nav_v1`) al cambiar y al ocultar/cerrar la
  página, y se restaura al recargar. Sin login no hace falta clave por usuario.
  El progreso del juego también se guarda al ocultar/cerrar.
- **Botón «Instalar app»** siempre visible en la barra inferior: captura
  `beforeinstallprompt` desde `app-core.js` (cargado en el `<head>`, antes de
  que el juego termine de cargar) y lanza el instalador nativo. Si ya se
  ejecuta como app dice «✅ App instalada» y se desactiva. Si el navegador no
  lo ofrece, explica menú → «Instalar app» (no «Añadir a pantalla de inicio»)
  y borrar el acceso directo viejo; desde el ZIP explica que hay que abrir el
  enlace web.
- **Copia de seguridad JSON completa** (botón «💾 Copia»): exporta todo el
  progreso (monedas, cartas, equipada, récord, cofre) en formato
  `{app, version, exportedAt, data}` e importa validando y normalizando a los
  campos existentes; también acepta el estado crudo. Importar sustituye el
  progreso actual, y el modal lo avisa antes.
- **Datos intactos:** la clave `javelinforge1` y sus campos no cambian; los
  progresos guardados antes se leen igual. No se ha quitado ninguna función:
  lanzamiento en 3 fases, cartas/mejoras, cofres y probabilidades siguen igual.
- `app-core.js` nuevo, script clásico con la lógica pura (navegación,
  instalación, copia) para poder probarla en Node y que el ZIP siga funcionando.

### Archivos

- `index.html` (manifest/icono enlazados, barra de herramientas, navegación
  persistida, instalar, copia, registro del SW)
- `app-core.js`, `manifest.json`, `icon.svg`, `sw.js`, `MEJORA.md` (nuevos)

### Pruebas

- `node --check` en `app-core.js`, `sw.js` y el script inline extraído.
- Servidor local: `/`, `/index.html`, `/app-core.js`, `/manifest.json`,
  `/icon.svg` y `/sw.js` dan 200.
- Manifest JSON válido; iconos declarados coherentes con `icon.svg`.
- Lógica pura en Node: navegación válida/corrupta, estados de instalación
  (instalada/lista/archivo local/no disponible) y copia completa
  (exportar→importar, estado crudo, datos inválidos rechazados).
- **No probado:** instalación real en Android con Brave/Chrome, recarga real
  en móvil ni el aspecto del icono en el lanzador. Pendiente de prueba manual
  por Víctor una vez fusionada.

### Pasos para Víctor (tras fusionar esta ronda)

1. Borrar el acceso directo o instalación vieja de Javelin Forge; no se
   convierte sola en app.
2. Abrir el enlace web en **Chrome** (si Brave sigue enseñando su barra,
   Chrome es el que mejor instala estas apps en Android).
3. Comprobar abajo que pone «Javelin Forge v1 · 11 dic 2026»; si pone otra
   cosa o no aparece, cerrar del todo y reabrir con conexión.
4. Pulsar **«Instalar app»** abajo, o menú del navegador → **«Instalar app»**
   (no «Añadir a pantalla de inicio»).
5. Abrirla desde su icono nuevo: debe entrar a pantalla completa, sin barra
   del navegador, y el botón debe decir «App instalada». Recargar en Mazo o
   Cofres debe dejarte en esa misma vista.

## Juego v2 · 11 dic 2026 — Javelin Forge de cartas, desde cero

Víctor pidió borrar el intento anterior y hacer un juego de cartas tipo
Darts Club sobre lanzamiento de jabalina, «que sea la ostia». Rama local
`juego-v2` desde `main`, sin push ni fusión; él decide después. Dio su
visto bueno explícito para trabajar en el repo tras el aviso de seguridad.

### Qué se borró y qué hay ahora

- Fuera el juego anterior (`index.html` viejo y `app-core.js`). El progreso
  antiguo (`javelinforge1`) no se migra: es un juego nuevo con clave
  `javelinforge2`, como pidió Víctor al mandar borrarlo todo.
- `core.js`: lógica pura sin DOM (también cargable en Node para pruebas).
- `game.js`: interfaz, canvas, animación y sonido WebAudio generado.
- `styles.css`, `README.md` nuevos. Manifest e icono se conservan con
  descripción y colores actualizados; `sw.js` sube a caché
  `javelin-forge-v2` con la lista de archivos nueva y marca visible
  «Javelin Forge v2 · 11 dic 2026» en Perfil.

### El juego

- **Partido**: 3 lanzamientos contra un rival de IA; gana el mejor tiro.
  Lanzar es habilidad en 3 fases (potencia manteniendo y soltando en la
  zona verde, ángulo con aguja, suelta en el centro), con viento a favor o
  en contra, física paso a paso con arrastre aerodinámico, animación de
  vuelo con cámara que sigue la jabalina, marcas de distancia, falta por
  pisar la línea si cargas de más con poco control y falta si cae de cola.
  Controles táctiles, ratón y barra espaciadora.
- **Cartas**: 54 cartas en 6 partes de la jabalina (punta, asta, encordado,
  cola, botas y guante), 9 por parte, cinco rarezas (común, rara, épica,
  legendaria, mítica) con color y brillo propios. Estadísticas de potencia,
  precisión, aerodinámica, viento y control que afectan de verdad a la
  física. Niveles 1–10 mejorando con copias repetidas y monedas; vender
  copias sobrantes.
- **Sobres**: Bronce/Plata/Oro/Olímpico con probabilidades enseñadas, solo
  con monedas ganadas jugando, más un sobre gratis diario. Sin dinero real.
- **Progresión**: 8 ligas (Barro → Olimpo) con rivales de 30–44 m a
  84–97 m, trofeos, ascenso con bonus, rachas, misiones diarias (3, estables
  por fecha), récord personal y estadísticas.
- **Equilibrio comprobado en Node**: equipo inicial con tiro bueno ≈47 m y
  perfecto ≈53 m (competitivo en Barro); equipo mítico nivel 10 con tiro
  bueno ≈91 m y perfecto con viento a favor ≈99 m (competitivo en Olimpo).
- **Datos**: guardado en `localStorage`, copia JSON exportar/importar con
  validación, reinicio con confirmación, vista recordada al recargar,
  sonido opcional con botón de silencio, tutorial de bienvenida.

### Pruebas

- Lógica pura en Node: **59/59** (catálogo, física y faltas, entradas
  extremas/NaN, probabilidades de sobres con semilla, aplicar/mejorar/vender
  cartas, ligas e IA, misiones, copia y saneado de estado).
- `node --check` en `core.js`, `game.js` y `sw.js`.
- Servidor local 200 en `/`, `index.html`, `core.js`, `game.js`,
  `styles.css`, `manifest.json`, `icon.svg` y `sw.js`; manifest válido;
  sin referencias externas (todo local, funciona en el ZIP y sin conexión).
- **No probado**: aspecto y tacto en móvil real ni capturas renderizadas
  (sin navegador disponible en este entorno en el momento de la entrega);
  pendiente de la prueba de Víctor tras subir/fusionar o por ZIP.


## Juego v2.1 · 11 dic 2026 — segunda pasada de pulido

Víctor se fue a entrenar y dejó tiempo: «puedes tomarte más tiempo si lo
necesitas y crear un juego que sea la ostia». Misma rama local `juego-v2`,
sin push ni fusión. Guardado `javelinforge2` compatible: solo campos
opcionales nuevos con defecto (`pityEpic`, `pityLegendary`, `modeWins`,
`dailyDoneDay`). Caché `javelin-forge-v2-1` y marca visible v2.1.

### Presentación

- Inicio vivo: el estadio del héroe se anima (carrera, vuelo con estela,
  público que salta, focos), título con degradado, rival con avatar,
  frase, personalidad y equipamiento visible comparado con el tuyo.
- Cartas coleccionables: ilustración SVG propia por parte teñida por la
  rareza, estrellas, estadísticas principales legibles, brillo foil al
  pasar/tocar y pulso en las míticas.
- Sobres: apertura carta a carta boca abajo con volteo, «Revelar todas»,
  confeti y sonido especial si sale épica o más; contador de piedad.
- Celebraciones con confeti al ganar, ascender, batir récord y sacar
  legendaria/mítica. Transiciones suaves entre pantallas.

### Lanzamiento

- Carrera de aproximación mientras cargas potencia (con pasos sonoros),
  estela dorada en vuelo, distancia en vivo, bandera de viento ondeando,
  marca objetivo con bandera en modo Diana, zoom y tierra al aterrizar,
  público que reacciona según el tiro y **repetición a cámara lenta** del
  mejor lanzamiento desde el resultado.
- Sonido WebAudio más rico sin archivos: pasos, carga, suelta con viento,
  impacto, público, fanfarria, sobre y volteo. Silencio persistente.

### Juego y equilibrio

- **Modos nuevos**: Diana de distancia (pasarte penaliza doble), Viento
  extremo y Final a un tiro, con premios ×1,4 / ×1,6 / ×1,8, más **reto
  diario** determinista por fecha con premio extra una vez al día.
- **Rivales con personalidad**: constante, arriesgado, finalista (guarda
  lo mejor para el último tiro) y veterano, con frase y equipamiento.
- **Piedad en sobres**: épica garantizada tras 12 sobres sin ella,
  legendaria tras 40. La mítica sigue siendo suerte.
- **Reequilibrio con simulación**: la simulación de partidos por liga
  destapó un muro a mitad de juego (las cartas pesaban poco frente a los
  rangos de la IA). La potencia de cartas ahora entra con curva
  logarítmica y los rangos de Mundial/Olímpica/Olimpo se suavizaron.
  Resultado simulado con habilidad media y equipo esperado por liga:
  Barro 76 % de victorias (engancha al empezar) y 34–47 % en el resto
  (exigente sin frustrar). Tiro bueno inicial ≈44 m, perfecto ≈49 m;
  equipo mítico nivel 10 bueno ≈93 m y perfecto con viento a favor
  ≈99 m.

### Pruebas

- Lógica pura en Node ampliada: **24/24** en la batería de esta pasada
  (guardado v2 anterior compatible, piedad épica/legendaria, modos,
  diana, reto diario, viento extremo, personalidades, simulación de
  300 partidos por liga, primera épica en ≤12 sobres, física con NaN,
  techo mítico), además de las 59 de la v2 que siguen cubriendo la base.
- `node --check` en `core.js`, `game.js` y `sw.js`; servidor local 200 en
  todo; partida completa de Diana jugada en navegador real (Chromium)
  sin errores, con capturas de inicio, vuelo, resultado, sobre y cartas
  verificadas a ojo (se cazaron y corrigieron botones anidados en la
  apertura de sobres y etiquetas solapadas en la jabalina).
- **No probado**: tacto y rendimiento en el móvil real de Víctor.

## Juego v2.2 · 11 dic 2026 — tercera pasada: colección, logros e historial

Víctor entrenando: «puedes tardar lo que haga falta». Misma rama local
`juego-v2`, sin push ni fusión, `main` intacto. Guardado `javelinforge2`
compatible: solo campos opcionales nuevos con defecto (`achievements`,
`history`, `bestThrows`, `modeStats`, `dailyStreak`, `haptics`); la copia
de seguridad acepta copias v2/v2.1 y guarda también lo nuevo. Caché
`javelin-forge-v2-2` y marca visible «Javelin Forge v2.2 · 11 dic 2026».
No se quitó ninguna función.

### Qué se añadió

- **Colección coleccionable** (Cartas): progreso total con % y barras por
  parte (x/9) y chips por rareza. La ficha de cada carta ahora **compara
  contra la equipada** de su parte: delta de potencia y de cada
  estadística en verde/rojo. Botón **«Auto-equipar mejor equipo»**: elige
  la carta poseída de más potencia al nivel actual en cada parte
  (desempate por rareza/nivel) y anuncia cambios y potencia antes→después.
- **22 logros con recompensa en monedas** (Perfil): récords 40/50/60/70/
  80/90 m, 1/10/50 victorias, rachas de 3/5, 1/10/25 sobres, 12/27/54
  cartas, ligas Bronce/Élite/Olimpo, 100 lanzamientos y ganar en los 4
  modos. Se pagan **una sola vez** (persistidos), con progreso visible en
  los bloqueados. Los ya cumplidos con un guardado anterior se cobran al
  entrar (retroactivos, una vez) y se anuncian en el resultado del
  partido, al abrir sobre o al arrancar.
- **Historial y estadísticas personales** (Perfil): mejores 5 tiros,
  últimos 10 partidos (modo, rival, fecha, marcador), % de victorias y de
  faltas, y por modo partidos/victorias/mejor/media del mejor tiro. El
  historial guarda los últimos 20 partidos y empieza a contar desde esta
  versión (los anteriores no existían en el guardado).
- **Racha diaria de entrada**: 40 monedas el primer día, +10 por día
  seguido hasta 100; una vez por día y se reinicia si fallas un día.
  Tarjeta de racha en Inicio. Premio modesto frente a premios de partido
  (120+), no rompe la economía.
- **Pulido móvil**: vibración háptica opcional (suelta, falta, récord,
  victoria, carta rara, mejora; ajuste en Perfil, guardado), respeto a
  `prefers-reduced-motion` (héroe fijo, sin confeti/foil, vuelo directo al
  aterrizaje), foco al abrir modales y cierre con Escape devolviendo el
  foco, ayuda reabrible (botón ❓ arriba y en Perfil) que explica
  potencia/ángulo/suelta, cartas y economía, y partido sin scroll ni zoom
  accidental (`touch-action`, bloqueo de scroll del fondo, captura del
  puntero en el botón de lanzar, sin menú contextual al mantener).
- Detalle cazado en capturas: el toast con textos largos se inflaba en
  círculo (radio 999px) y la cabecera partía el título en móvil; ambos
  corregidos, y los decimales de la ficha ahora usan coma.

### Pruebas

- Lógica pura en Node: **34/34** (migración de guardado v2 y v2.1 con
  campos intactos y defectos nuevos, logros retroactivos que pagan la
  suma exacta y no duplican en la segunda llamada, colección por
  parte/rareza, auto-equipo elige la mejor e idempotente, comparación con
  deltas, historial con tope 20/mejores tiros/stats por modo, racha
  diaria con tope y reinicio, copia ida/vuelta con lo nuevo + importar
  copia v2 antigua y estado crudo, saneado de campos hostiles, física).
- `node --check` en `core.js`, `game.js` y `sw.js`; servidor local 200 en
  `/`, `index.html`, `core.js`, `game.js`, `styles.css`, `manifest.json`,
  `sw.js` e `icon.svg`.
- Chromium headless (viewport móvil 390×844) con guardado v2.1 sembrado:
  racha +40 y 6 logros retroactivos (+900) cobrados una vez, colección
  10/54, auto-equipo 54→124 de potencia, ficha con comparación, Escape
  cierra el modal, Perfil con logros/versión v2.2, ayuda y partido con
  bloqueo de scroll; partido completo de 3 tiros jugado con teclado sin
  errores JS, con historial/mejores tiros/stats guardados. Capturas de
  inicio, cartas, ficha, perfil y partido revisadas a ojo.
- **No probado**: vibración y tacto reales en el móvil de Víctor (la
  vibración solo puede sentirse en el dispositivo), ni instalación PWA.


## Juego v2.3 · 11 dic 2026 — más cartas, conjuntos, Leyendas Doradas y evento semanal

Víctor entrenando otra vez: «te dejo si quieres más tiempo para mejorarla y
meterle más cartas, dale que tenemos que estar en el top 1 de la play
store». Misma rama local `juego-v2`, sin push ni fusión, `main` intacto.
Guardado `javelinforge2` compatible: solo campos opcionales nuevos con
defecto (`favorites`, `newCards`, `setRewards`, `eventState`,
`eventWinsTotal`); las copias v2/v2.1/v2.2 se siguen importando. Caché
`javelin-forge-v2-3` y marca visible «Javelin Forge v2.3 · 11 dic 2026».
No se quitó ninguna función.

### Más cartas: de 54 a 96

- **90 cartas en sobres** (antes 54): 15 por parte (punta, asta, encordado,
  cola, botas, guante), con 36 cartas nuevas con nombre e identidad
  (Punta de Hefesto, Asta de Poseidón, Cordaje de las Moiras, Cola de
  Pegaso, Botas de Hermes, Guante de Zeus…). Rarezas totales: 18 comunes,
  24 raras, 18 épicas, 18 legendarias, 18 míticas. Las nuevas reparten
  estadísticas con compensaciones sin superar a la mejor de su rareza, así
  que no hay inflación de poder.
- **Edición especial Leyenda Dorada** 👑: 6 cartas (una por parte), rareza
  mítica con marco dorado pulsante, corona en la ilustración SVG y
  estadísticas algo por debajo de la mejor mítica de sobres. **No salen en
  sobres** (probado con 1.500 cartas): se ganan completando conjuntos del
  álbum o ganando 3 partidos del evento semanal. Si ya las tienes todas,
  el premio se convierte en monedas extra.

### Conjuntos, sinergias y álbum

- **6 conjuntos** de 18 cartas (Origen 🌱, Viento Norte 🌬️, La Forja 🔨,
  Campeones 🏆, Olimpo ⚡) más las 6 Leyendas Doradas 👑. Cada carta enseña
  su conjunto en la ficha y en la cuadrícula.
- **Sinergia real**: equipar 2/3/4/5/6 piezas del mismo conjunto da
  +2/+3/+5/+6/+8 % a todas las estadísticas del equipo (visible en Inicio
  y en Cartas). El auto-equipo ahora prueba candidatas y se queda con la
  que más sube la potencia total, sinergia incluida.
- **Álbum de conjuntos** en Cartas: progreso por conjunto y botón de cobro
  al completarlo (700–4.000 monedas según conjunto + Leyenda Dorada, una
  sola vez por conjunto).
- **Colección buscable**: búsqueda por nombre o conjunto, filtros por
  parte, rareza y conjunto, «solo nuevas» (las recién conseguidas se marcan
  hasta que abres su ficha) y «solo favoritas» ⭐ (favorita desde la ficha).

### Evento semanal y contenido

- **Evento rotativo semanal** (semana ISO, lunes a domingo): Fin de semana
  de viento (Viento extremo), Torneo relámpago (Final a un tiro) y Diana
  de oro, en rotación. Tarjeta en Inicio con progreso x/3; los partidos
  del evento pagan **+50 %** y al ganar 3 en la semana: monedas según liga
  (600 + 150 por división) y una Leyenda Dorada. El progreso se reinicia
  solo al cambiar de semana.
- **5 logros nuevos** (27 en total): 90 y 96 cartas, primera Leyenda
  Dorada, primer conjunto completo y 3 victorias de evento.
- **Rivales de ligas altas**: estilo nuevo «Campeón» desde Liga Mundial
  (regular, frío, +2 %) y nombres de finalista en el repertorio.

### Equilibrio

- Con las sinergias, el coeficiente de potencia en la física bajó de 4,6 a
  4,4 para que el techo siga siendo creíble: equipo mítico nivel 10 con
  tiro perfecto = **96,95 m en calma** y **97,72 m con +6 m/s de viento**,
  por debajo del récord mundial real (98,48 m). Equipo inicial, tiro
  bueno ≈ 42,9 m.
- Simulación de 300 partidos por liga (habilidad media, carta típica de la
  rareza esperada por liga): Barro 78 %, Bronce 68 %, Plata 56 %, Oro
  62 %, Élite 33 %, Mundial 58 %, Olímpica 43 %, Olimpo 40 %. Sin muro a
  mitad de juego; las dos primeras ligas enganchan y el resto exige.
  Ajustes finos de IA: Bronce 42–53 m, Élite 57–68 m, Mundial 64–76 m.

### Preparado para Play Store (sin publicar todavía)

Lo que ya está: PWA instalable standalone, manifest completo (nombre,
descripción, categorías games/sports, orientación, colores, icono SVG
192/512 any+maskable), funciona sin conexión, sin cuentas ni servidor,
sin dinero real y sin recoger datos personales.

Lo que faltaría para publicar en Google Play, en orden:

1. **Cuenta de desarrollador** de Google Play (25 USD, pago único) a nombre
   de Víctor, con verificación de identidad.
2. **Envoltorio Android**: TWA con Bubblewrap/PWABuilder (recomendado: es
   la misma PWA, sin reescribir) o Capacitor si algún día se quiere código
   nativo. El TWA exige servir la web por HTTPS (GitHub Pages vale) y
   publicar `/.well-known/assetlinks.json` en el dominio — ojo: en
   `vviictorr.github.io` la raíz es compartida entre repos, así que puede
   hacer falta un dominio propio o Capacitor para no depender de eso.
3. **Icono PNG 512×512** (y 192) generado desde `icon.svg`, más gráfico
   destacado 1024×500 y capturas de móvil para la ficha (las de
   `~/workspace/javelin-forge-capturas-v2-3/` sirven de base).
4. **Ficha de la tienda**: título, descripción corta y larga en español,
   categoría Juegos/Deportes, clasificación de contenido (cuestionario
   IARC; sin violencia ni compras: apto para todos) y público objetivo.
5. **Política de privacidad** en una URL pública: el juego no recoge ni
   envía datos (todo vive en el dispositivo), pero Play la exige igualmente
   para publicar; basta una página estática en el propio repo.
6. **Prueba cerrada**: las cuentas personales nuevas deben pasar una prueba
   cerrada con testers antes de producción (requisito actual de Google
   para cuentas personales); conviene contar con ello en el calendario.
7. Firmar el AAB, subirlo a Play Console y pasar revisión. Nada de esto se
   ha hecho: queda documentado para cuando Víctor quiera dar el salto.

### Pruebas

- Lógica pura en Node: **52/52** (catálogo 96 sin ids duplicados y
  conjuntos 18+6, sobres sin Leyendas en 1.500 cartas, piedad con el
  catálogo nuevo, sinergia 2–6 piezas, álbum que paga una sola vez y
  entrega Leyenda, filtros/búsqueda/favoritas, auto-equipo con sinergia e
  idempotente, evento que rota 3 semanas/cobra una vez/reinicia,
  guardado v2.2 y copia v2.2 compatibles, saneado hostil, techo de
  distancia y simulación de 300 partidos por liga).
- `node --check` en `core.js`, `game.js` y `sw.js`; servidor local 200 en
  todo; manifest válido.
- Chromium headless (390×844) con guardado sembrado: evento en Inicio,
  colección 25/96, sinergia Campeones ×3 visible, álbum con Origen 18/18
  cobrable (+700 y Punta Leyenda Dorada), filtro de Leyendas (6), ficha de
  Cola Leyenda Dorada, sobre Oro abierto con cartas nuevas de conjunto y
  partido del evento ganado (Torneo relámpago, 1/3, premio +50 %) sin
  errores JS. Capturas en `~/workspace/javelin-forge-capturas-v2-3/`.
- **No probado**: tacto/vibración en el móvil real de Víctor ni instalación
  PWA; la publicación en Play Store queda solo documentada.

## Juego v2.4 · 11 dic 2026 — zapatillas, estadios, pase mensual y largo recorrido

Cuarta pasada, en la misma rama local `juego-v2`, sin push ni fusión.
Víctor pidió zapatillas como tipo nuevo, más zonas donde jugar, que el
juego parezca menos hecho con IA (un juego normalito y bien hecho), un
pase de batalla mensual y un juego extenso que no se pase en una semana
sin ser imposible ni frustrante. Marca visible y caché `v2.4`.

### Zapatillas: séptima parte equipable

- **112 cartas** (105 en sobres + 7 Leyendas Doradas): 15 zapatillas nuevas
  en sobres (una por posición de catálogo, con su conjunto) y su Leyenda
  Dorada. Las botas quedan como están (ids intactos; solo se renombró la
  carta «Zapatillas de pista» a «Botas de pista» para no confundir), así
  que ningún guardado pierde cartas y la zapatilla inicial se equipa sola
  al cargar un guardado antiguo.
- Tipos con identidad y función, enseñados en la carta y en su ficha:
  **clavos de velocidad** (potencia), **suela de bloqueo** (control),
  **placa de carbono** (potencia y aerodinámica), **pista mojada**
  (precisión y control), mixtas y talón reforzado.
- Sinergia de conjunto ampliada a 7 piezas (+10 %); conjuntos de 21 cartas
  y álbum, comparación, auto-equipo y filtros actualizados. Física
  recalibrada (coeficiente 3,9): equipo inicial con tiro bueno ≈ 43,8 m;
  mítico nivel 10 perfecto = 96,75 m en calma y 97,52 m con +6 de viento,
  bajo el récord real de 98,48 m.

### Estadios: 7 zonas donde jugar

- Pista de tierra del barrio, estadio municipal, pista universitaria,
  estadio de la costa, estadio nacional, estadio nocturno y estadio
  olímpico. Se desbloquean por liga **o** por récord (lo que llegue
  antes: 48/55/60/68/74/80 m), sin bloquear el juego base.
- Cada uno con aspecto propio en canvas (casas y árboles en el barrio, mar
  en la costa, edificios en la universitaria, pancartas en el nacional,
  focos y luna en el nocturno, arcos y pebetero en el olímpico) y matiz
  jugable claro: viento típico (la costa lo multiplica por 1,5; el barrio
  y el nocturno lo calman), riesgo de falta (la tierra frena el bloqueo) y
  premio de monedas (+5 % a +30 %).
- Selector en Inicio con bloqueados, recomendado y victorias por estadio;
  el héroe de Inicio y el partido se dibujan en la zona elegida, y el
  historial guarda en qué estadio fue cada partido.

### Pase de temporada mensual

- **30 niveles**, temporada por mes natural con fechas y días restantes
  claros y reinicio automático al cambiar de mes. XP por jugar: partido
  +50, victoria +50, misión diaria +40, victoria de evento +60, sobre +10,
  entrar cada día +20 y 3 misiones semanales del pase (+150 XP cada una).
- Vía gratuita generosa (monedas, fragmentos, vales de sobre Bronce/Plata/
  Oro, carta épica y legendaria que te falten, Leyenda Dorada en el nivel
  30) y vía **premium solo con monedas del juego** (3.000, sin dinero
  real): más monedas y fragmentos, vales Plata/Oro/Olímpico, carta
  legendaria, estandarte dorado en los estadios y título «Campeón de
  temporada». El premium cobra también lo ya ganado y no bloquea nada
  esencial.
- Cobro manual por recompensa o «Cobrar todo», aviso con contador en la
  pestaña Pase y en los objetivos de Inicio. **Al cambiar de mes, lo
  ganado sin cobrar se cobra automáticamente** y al entrar se enseña el
  resumen de la temporada cerrada: nada se pierde en silencio.
- Títulos equipables en Perfil (se enseñan junto a la liga) y vales de
  sobre canjeables en Sobres.

### Largo recorrido sin muro

- **Ligas más largas**: umbrales de trofeos 0/60/160/300/470/690/960/1.300,
  perder resta 3. Nadie baja de liga por el cambio: el saneado respeta la
  división guardada y sube los trofeos a su suelo. Rivales de ligas altas
  suavizados (Élite 55–66, Mundial 60–71, Olímpica 64–75, Olimpo 74–88)
  tras detectar en simulación un muro en Olímpica.
- **Prestigio tras el Olimpo**: cada 500 trofeos extra, un nivel con
  premio en monedas; la colección, los récords y los títulos se quedan.
- **Fragmentos y fabricación**: vender copias repetidas da monedas y
  fragmentos (1/2/4/7/12 por rareza); fabricar la carta concreta que falta
  cuesta 8/20/45/75/120 fragmentos (las Leyendas no se fabrican). Así
  completar la colección es cuestión de meses, no de suerte infinita.
  Piedad mítica nueva: garantizada tras 80 sobres sin ella, y probabilidades
  de mítica algo mejores en Oro (1 %) y Olímpico (3,5 %).
- **Objetivos siempre a la vista** en Inicio: próxima liga o prestigio,
  próximo estadio, conjunto más cercano y nivel/recompensas del pase.
  5 logros nuevos (32 en total): estadios, pase y prestigio.

### Estimación honesta de ritmo (simulación de carrera completa)

Simulación en Node de la carrera entera — partidos con habilidad media,
economía, sobres con piedad, mejoras, venta de copias, fabricación,
misiones, sobre gratis y pase — en 3 semillas:

- **Liga del Olimpo**: día 24–42 jugando 5 partidos al día; día 45 a 3
  partidos al día. Unas 4–7 semanas, no una.
- **Pase mensual** (7.920 XP): unos 14 días a 5 partidos/día, 19 días a
  3/día y 23 días a 2/día. Se termina dentro del mes sin jugar a diario.
- **Colección**: 105–107 de 112 cartas hacia el día 60–75; completarla
  entera con fabricación, en torno a 3–5 meses según ritmo y suerte.
- Cada sesión avanza algo visible: trofeos, XP del pase, misiones,
  fragmentos o una carta nueva. Después del Olimpo quedan prestigio,
  récords, conjuntos, evento semanal y el pase de cada mes.

### Diseño: menos plantilla, más juego normal

- Fuera emojis como iconos: iconos SVG propios dibujados (navegación,
  monedas, trofeos, conjuntos, modos, logros, partes del equipo), avatar
  del rival con sus iniciales y marca propia en la cabecera y el icono.
- Paleta deportiva contenida y superficies planas: tinta azul-gris, rojo
  pista como acento, verde campo para acciones y dorado solo donde toca
  (pase, Leyendas). Sin degradados genéricos, sin brillo foil ni pulsos.
- Tipografía condensada en títulos y cifras, jerarquía clara, radios
  cortos, botones con borde inferior como en los juegos de móvil de
  siempre, cartas con franja de rareza e ilustración consistente sobre
  línea de pista, y microcopy breve y natural («Jugar partido», «Cobrar
  todo», «Jugando aquí»).

### Pruebas

- Lógica pura en Node: **53/53** (catálogo 112 sin duplicados y conjuntos
  21+7, tipos de zapatilla, sobres sin Leyendas en 1.500 cartas, guardado
  y copia v2.3 compatibles sin bajar de liga, saneado hostil, sinergia de
  7 piezas, auto-equipo idempotente, techo de distancia, zonas por liga y
  récord, fragmentos/fabricación, ligas y prestigio, pase completo:
  niveles, XP, cobro una sola vez, premium con monedas y retroactivo,
  misiones semanales, cambio de mes con fecha simulada cobrando solo y
  dejando resumen, vales y Leyenda del nivel 30, piedad mítica y logros
  nuevos).
- `node --check` en `core.js`, `game.js` y `sw.js`; servidor local 200 en
  los 8 archivos; manifest válido.
- Chromium headless móvil (412×915) con guardado sembrado de jugador
  avanzado: inicio en la costa con selector de estadios y objetivos, pase
  nivel 17/30 con 22 recompensas por cobrar, colección filtrada por
  zapatillas (16), ficha de Alas de Hermes con fabricación, sobres con
  vales, partido completo lanzado en la costa y partido en el nocturno,
  sin errores JS (solo el aviso esperado del manifest por CORS al abrir
  desde `file://`). Capturas en `~/workspace/javelin-forge-capturas-v2-4/`.
- **No probado**: tacto y vibración en el móvil real de Víctor ni
  instalación PWA.


## v2.5 · Lavado de cara de videojuego y arreglo del atasco en la suelta

Petición de Víctor: que parezca más un videojuego y no una app de finanzas,
estilo Clash Royale, y arreglar el fallo por el que a veces se quedaba
pillado en la suelta de la jabalina y había que abandonar.

### El atasco: causa raíz y arreglo

- **Causa raíz reproducida en navegador**: el timestamp que entrega
  `requestAnimationFrame` puede ser anterior al `performance.now()`
  capturado al soltar. El progreso del vuelo salía negativo, el índice de
  puntos también, `pts[idx]` era `undefined` y la excepción mataba la
  animación sin llamar nunca al callback: `animating` quedaba activo, el
  botón deshabilitado y el partido pillado en la suelta. La prueba en
  Chromium lo cazó como `TypeError: Cannot read properties of undefined
  (reading 'y')` en el frame del vuelo.
- **Arreglo**: progreso e índice acotados a 0–1 y al rango de puntos, y
  cualquier error de dibujo termina el vuelo igual (`settle()` una sola
  vez).
- **Red de seguridad completa**, para que ningún estado se quede sin
  salida: el vuelo tiene temporizador de respaldo si
  `requestAnimationFrame` se pausa (pantalla apagada, cambio de app,
  notificación); watchdog cada 500 ms con decisión pura en `core.js`
  (`throwWatchdog`, probada en Node) que completa el vuelo o el turno del
  rival si pasan 6 s, o rearma el botón si quedó deshabilitado en fase de
  habilidad; callbacks del vuelo y del rival protegidos con try/catch que
  siempre programan el siguiente paso; temporizadores del partido con
  token para que abandonar o empezar otro no resucite callbacks viejos;
  `pointercancel`/`lostpointercapture`/blur fijan la potencia y siguen
  con el ángulo en vez de perder el turno; al ocultar la pestaña no queda
  una carga colgando y al volver se rearma aguja y botón. Abandonar sigue
  siempre disponible.
- Guardado `javelinforge2` intacto y copias v2.4 importables.

### Lavado de cara (espíritu Clash Royale, sin copiar nada de Supercell)

- Arena azul con patrón diagonal, paneles con marco grueso y sombra de
  volumen, títulos gruesos con contorno y ligera inclinación.
- Botón **¡JUGAR!** enorme, verde, con pulso; botones en general gordos,
  con degradado, borde inferior y hundimiento al tocar.
- **Sorpresa: pantalla VS** al empezar cada partido (TÚ contra el rival,
  estadio y modo), que se va sola y nunca bloquea el lanzamiento.
- Rival como personaje: avatar grande inclinado, nombre con contorno y
  frase; recursos (monedas/trofeos) como píldoras de juego; barra inferior
  con iconos grandes y pestaña activa levantada.
- Cartas con marco grueso, franja de rareza ancha, potencia en medalla
  dorada y arte sobre cielo/campo; sobres como cofres centrados con icono
  grande y probabilidades en panel; pase dorado con nivel en medalla y
  niveles numerados en círculos; estadios como arenas; marcador y medidor
  de partido de juego, con botón de suelta rojo enorme.
- Sin dependencias externas; sonido y vibración como estaban; marca y
  caché v2.5.

### Pruebas v2.5

- Lógica pura en Node: **22/22** (watchdog: vuelo/rival atascados
  recuperan, fases de habilidad no caducan, botón deshabilitado rearma,
  terminado no hace nada; guardado y copia v2.4 compatibles; catálogo 112
  sin duplicados; sobres sin Leyendas; tiro inicial 44,4 m; Liga de Barro
  ~65 % de victorias con habilidad media en 200 partidos simulados).
- `node --check` en `core.js`, `game.js` y `sw.js`; servidor local 200 en
  los 8 archivos con tamaños completos.
- Chromium real (móvil 412×915 y ordenador 1280×900): partido completo de
  liga sin atascos incluyendo `pointercancel` en potencia, ocultar/mostrar
  la pestaña cargando y doble toque tras soltar; un lanzamiento en Diana,
  Viento extremo y Final a un tiro sin atascos; sobre abierto; **sin
  errores JS** tras el arreglo (antes del arreglo la misma prueba cazó la
  excepción del vuelo). Capturas en `~/workspace/javelin-forge-capturas-v2-5/`.
- **No probado**: tacto y vibración en el móvil real de Víctor ni
  instalación PWA.


## v2.6 · Cartas por estadio, barrita de mejora, largo recorrido e inmersión

Víctor jugó un buen rato la v2.5 y casi se pasó el juego en una tarde.
Pidió partidas más inmersivas y divertidas, más estilo Clash Royale, una
barrita para saber cuándo mejoran las cartas y cartas limitadas por el
estadio, como las arenas de Clash Royale.

### Progresión de largo recorrido (la estimación anterior falló)

La curva v2.4/v2.5 daba el Olimpo en ~77 partidos de simulación. Nueva
curva v2.6: umbrales de trofeos 0/90/260/560/1020/1680/2520/3700,
trofeos por victoria 10–34 según liga y derrota que resta el 45 %
(`trophyDelta`), recompensas de partido 70–620 monedas, sobres a
150/450/1.200/3.000, copias para subir de nivel 2/4/8/15/25/40/65/100/150
(409 copias para maxear una carta), coste de mejora mayor, fabricación
15/40/90/160/260 fragmentos, piedad 18/60/120, pase con más XP por nivel
y premium a 5.000 monedas, prestigio cada 1.500 trofeos. Simulación de
carrera (victorias 72 % en Barro → 56 % en Olímpica): 16/29/50/66/84/94/118
partidos por liga, 457 hasta el Olimpo ≈ 13 semanas a 5 partidos/día,
6–7 a 10/día, ~3 semanas a 20/día. Nadie baja de liga por el cambio:
`sanitizeState` respeta la división guardada y sube los trofeos a su suelo.

### Cartas limitadas por estadio

Cada carta tiene `unlockVenue` (0–6): 21/14/14/7/14/14/21 cartas de sobres
por estadio. Comunes en el barrio, raras en municipal/universitaria,
épicas en costa/nacional, legendarias en nacional/nocturno/olímpico y
míticas solo en el olímpico. `openPack`/`openPackWithPity` solo dan cartas
del estadio alcanzado o anteriores (la piedad espera si la rareza aún no
está desbloqueada; nunca regala cartas futuras). Fabricación y recompensas
de carta del pase también respetan el estadio; Leyendas Doradas siguen
siendo recompensa especial de álbum/evento/pase. La colección enseña las
bloqueadas en silueta con candado y su estadio, Sobres avisa de cuántas
cartas nuevas desbloquea el siguiente estadio, y al subir de estadio en
un partido se celebra con «¡Nuevas cartas en Estadio X!». Las cartas ya
conseguidas de guardados antiguos se conservan aunque sean de estadio
superior.

### Barrita de mejora

`upgradeProgress` en la lógica pura y barrita en cada carta y en su ficha:
copias/needed, porcentaje, coste, «¡LISTA!» pulsante cuando se puede
mejorar, aviso de cartas listas en los objetivos de Inicio, potencia
antes → después y animación/confeti al mejorar.

### Partidas más inmersivas

VS con más ceremonia (equipos, frase del rival, liga), rival presente con
bocadillo de reacción a cada tiro, el rival lanza en pantalla con su arco
antes de revelar su marca, «¡TIRO DECISIVO!» en el último lanzamiento,
público y confeti según la distancia, y pantalla de victoria/derrota con
marcador y recompensas animadas. El watchdog anti-atasco de la v2.5 sigue
cubriendo el turno del rival animado.

### Pruebas v2.6

Lógica pura en Node 26/26 (reparto por estadio, sobres limitados, piedad
que respeta el estadio, fabricación bloqueada, barrita y mejora, guardado
v2.5 compatible conservando cartas superiores y sin bajar de liga, copia
ida y vuelta, simulación de carrera 457 partidos, techo de distancia).
`node --check` en todo, servidor local 200 en los 8 archivos y partido
completo en Chromium móvil (390×844) sin errores JS ni atascos, con el
rival lanzando en pantalla. Capturas en
`~/workspace/javelin-forge-capturas-v2-6/`.


## v2.7 · Partido 3D a pantalla completa y nuevo gesto

Víctor pidió: «Las partidas a pantalla completa y si puede ser en 3D con
distinta jugabilidad mejor». Rama local `mejora-v2.7` sobre la v2.6, sin
push ni fusión. Guardado compatible (campo opcional nuevo
`tutorial3dDone`): nadie pierde progreso y las copias v2.6 importan.

### Pantalla completa

Al pulsar ¡JUGAR! se pide la pantalla completa real del navegador
(`requestFullscreen` con el gesto del usuario); si no se concede (iOS,
iframe, `file://`), el partido ocupa igualmente todo el viewport por CSS,
sin barra inferior ni cabeceras. Marcador, viento, rival, medidor y botón
de gesto van integrados sobre la escena. Botón ⛶ para salir/volver a
pantalla completa, Abandonar siempre visible, y al volver a Inicio se sale
de pantalla completa. Sin scroll ni zoom accidental (`touch-action:none`,
viewport sin escala). Funciona en móvil vertical/apaisado y ordenador; el
lienzo se redimensiona al girar o cambiar de tamaño (DPR máximo 2).

### Escena 3D sin dependencias

Proyección 3D en canvas escrita a mano (cámara con lookAt y recorte contra
el plano cercano), sin WebGL ni librerías: pasillo con perspectiva y línea
de falta, sector de caída con líneas y números cada 10 m, gradas laterales
con público que salta según el tiro, focos, viento visible en partículas,
paleta por estadio (noche con luna y estrellas, costa con mar, barrio de
tierra…), atleta articulado que corre y apunta, trayectoria prevista con
marca estimada al apuntar, y jabalina en vuelo con sombra, estela y cámara
que la sigue desde el lateral con zoom al aterrizaje (tierra que salta).
Si el render 3D fallara, se cae a la escena 2D anterior y el watchdog
anti-atasco de la v2.5 sigue cubriendo vuelo y turno rival.

### Jugabilidad distinta

1. **Carrera**: tocar rápido y con ritmo durante 3,6 s en la escena o el
   botón. `runPower` (lógica pura): 15 toques con ritmo ≈ 0,82 de potencia
   (zona verde), 20+ > 0,92 y riesgo de pisar la línea, como cargar de más
   antes; el ritmo errático penaliza.
2. **Apunta**: arrastrar en la escena 3D mueve la trayectoria prevista
   (arriba/abajo ángulo 20–52°, lados desvío lateral ±12°); soltar tras un
   arrastre real (>24 px) fija. Un toque suelto no fija y los últimos
   toques de la carrera no saltan la fase (gracia de entrada).
3. **Suelta**: deslizar hacia arriba; `swipeStability` premia velocidad y
   rectitud y penaliza el desvío al apuntar. Toque sin deslizar = suelta
   floja válida (0,62), nunca atasco. Teclado: Espacio toca/fija/suelta,
   flechas apuntan.
Tutorial breve sobre la escena en la primera partida (`tutorial3dDone`).
Las estadísticas de cartas, estadios y viento afectan igual que antes:
el gesto solo produce los mismos power/angle/stability de `simulateThrow`.
Equilibrio: buen gesto con equipo inicial ≈ 43,4 m (antes ~44,4 m), curva
v2.6 intacta (~457 partidos al Olimpo).

### Pruebas v2.7

Lógica pura en Node 20/20 (carrera por toques/ritmo, apuntado acotado,
suelta por deslizamiento, gesto completo y equilibrio, guardado/copia
v2.6 compatibles, watchdog, curva y catálogo intactos). `node --check` en
core/game/sw y servidor local 200 en los 8 archivos. Chromium real (CDP,
móvil 390×844 táctil): partido completo de 3 rondas con el gesto nuevo
(carrera a toques, arrastre para apuntar, deslizamiento para soltar),
rival lanzando, resultado y otro partido, apaisado 844×390 y ordenador
1280×800, sin errores JS ni atascos; el partido ocupó todo el viewport
(844/844 y 390/390). La pantalla completa real no se concede en headless:
pendiente de confirmar en el móvil de Víctor, junto al tacto del gesto.
Capturas en `~/workspace/javelin-forge-capturas-v2-7/`.


## v2.8 · Salida del partido arreglada y pulido de videojuego

Víctor reportó: «cuando me meto a partida, cuando acaba tengo que darle a
abandonar para salir de ella», y pidió mejorar más cosas. Rama local
`mejora-v2.8` desde `origin/main` (v2.7 fusionada y en vivo), sin push ni
fusión. Guardado `javelinforge2` compatible sin campos nuevos: nadie
pierde progreso y las copias v2.7 importan (la copia nueva se marca 2.8).
Marca visible y caché `v2.8`. Equilibrio y curva larga v2.6 intactos
(umbrales, trofeos y premios sin tocar; ~457 partidos al Olimpo).

### El error de salida: causa raíz reproducida y arreglo

- **Causa raíz reproducida en Chromium con pantalla completa real
  concedida**: al acabar el partido, el resultado era un modal **fuera**
  de `#match`. Pero `#match` ocupa todo el viewport con z-index 80
  frente a 60 del modal, así que el resultado quedaba tapado detrás del
  partido; y en pantalla completa real es peor: el navegador solo
  renderiza lo que hay dentro del elemento en fullscreen, así que el
  modal ni existía en pantalla. Lo único visible y tocable era
  «Abandonar partido». La reproducción lo midió: modal z 60, partido
  z 80, y en el centro del botón «Otro partido» el elemento superior era
  el canvas 3D. Las pruebas v2.7 no lo cazaron porque comprobaban el
  resultado en el DOM, no qué había encima de sus botones.
- **Arreglo**: el resultado vive ahora **dentro** de `#match`, como
  panel propio con salida clara y siempre a la vista (botones fijos al
  pie del panel, aunque el texto sea largo): **Jugar otra partida**
  (verde, grande), **Volver a Inicio** (sale de pantalla completa) y
  **Repetición a cámara lenta** si hubo tiro válido. Al acabar,
  «Abandonar» desaparece y los controles de juego se ocultan.
- **Flujo puro probado en Node** (`matchFlowNext`, `canQuitMatch`,
  `matchResultActions`, `matchSummary` en `core.js`): jugando se puede
  abandonar con confirmación (también dentro del partido); en el
  resultado, Abandonar/Escape/tocar fuera no cierran ni atrapan nada;
  la repetición vuelve al resultado (antes te echaba a Inicio sin
  preguntar); si el partido acaba mientras dudas en la confirmación de
  abandono, manda el resultado. Vale para victoria, derrota y empate, y
  para liga, Diana, Viento extremo, Final a un tiro, reto diario y
  evento semanal: todos terminan en el mismo panel.
- El confeti y el toast se mudan dentro de `#match` durante el partido
  (en pantalla completa real tampoco se veían) y vuelven al body al
  salir; de paso, modal/toast/confeti suben de z-index por encima del
  partido como defensa extra.
- Dos atascos cazados de paso: con teclado, Espacio no fijaba el ángulo
  (creaba un arrastre fantasma de 0 px y se trataba como toque suelto);
  y la carrera solo terminaba por `requestAnimationFrame`, así que si
  el navegador pausaba la animación la fase se quedaba pillada — ahora
  también termina por temporizador, respetando las pausas por ocultar
  la pestaña o confirmar el abandono. El watchdog v2.5 sigue cubriendo
  vuelo y turno rival.

### Mejoras sorpresa (espíritu Clash Royale, sin copiar assets)

- **Resultado de videojuego**: banner de victoria/derrota/empate con
  marcador, frase final del rival, tabla de tiros por ronda con el
  mejor de cada uno destacado (★) y las faltas marcadas, recompensas
  con conteo animado de monedas y chips de trofeos, y barra de liga
  con los trofeos que te faltan para la siguiente. Silbato final,
  confeti visible en pantalla completa y sonido de cofre.
- **Comentario en vivo** tras cada tiro («¡Gran lanzamiento! 65,20 m.
  Te pones por delante por 4,85 m», «A 2,00 m de la marca de tu
  rival», falta de línea/cola, récord, cercanía en Diana) y mensajes
  del turno rival con la diferencia. El rival reacciona más: cuando
  casi le pillas, cuando va por delante, cuando va por detrás y al
  acabar el partido. Silbato al empezar y en el tiro decisivo, murmullo
  de grada en faltas y tiros grandes.
- **Marcas en el campo 3D**: línea roja «A batir» con la mejor marca
  del rival y línea verde «Tu mejor», con banderas y distancia, para
  saber dónde clavar la jabalina; bandera y anillo dorado donde aterriza.
- **Inicio más vivo**: barra de liga bajo el botón ¡JUGAR! con trofeos
  y distancia a la siguiente liga (o al siguiente prestigio).
- **Sobres más claros**: tarjeta «Cartas garantizadas» con los tres
  contadores de piedad (épica/legendaria/mítica), cuánto falta para
  cada garantía y en qué estadio se desbloquea cada rareza.
- **HUD sin solapes** (cazado en capturas): Abandonar pequeño sin pisar
  el botón de gesto, textos de botón que ya no se cortan, marcador con
  un decimal y nombre corto del rival, cabecera sin marca truncada en
  móvil.

### Pruebas v2.8

- Lógica pura en Node: **69/69** (flujo de salida completo: resultado
  inmune a Abandonar/Escape/cerrar, repetición que vuelve al resultado,
  confirmación que cede si el partido acaba; resumen victoria/derrota/
  empate en los 4 modos con faltas y Diana; comentario en vivo; barra
  de liga y prestigio; piedad con estadio y garantía; guardado y copia
  v2.7 compatibles sin perder progreso, copia 2.8 ida y vuelta;
  umbrales/trofeos v2.6 intactos; buen gesto inicial ~43 m y techo
  mítico por debajo de 98,48 m; catálogo 112, sobres sin Leyendas ni
  cartas futuras, watchdog).
- `node --check` en core/game/sw; servidor local 200 en los 8 archivos;
  manifest válido.
- Chromium real con pantalla completa concedida, móvil 390×844 y
  ordenador 1280×800: partidos completos de liga (con cancelar y
  confirmar abandono, Escape en el resultado, repetición que vuelve al
  resultado, Jugar otra y abandono confirmado), Diana, Viento extremo,
  Final a un tiro, evento semanal, derrota en el Olimpo y partido con
  teclado en ordenador, terminando y saliendo por Volver a Inicio y por
  Jugar otra partida **sin usar Abandonar**; en todos, los botones de
  salida eran el elemento superior tocable, Abandonar no se enseñaba al
  acabar, Volver salía de pantalla completa y no hubo errores JS.
  Capturas revisadas a ojo en `~/workspace/javelin-forge-capturas-v2-8/`
  (resultado con salida clara, inicio, apuntar 3D con marcas, sobres
  con piedad y ordenador); de la revisión salieron el compactado del
  resultado (recompensas a la vista sin scroll) y los arreglos de HUD.
- **No probado**: tacto, vibración y pantalla completa en el móvil real
  de Víctor, ni instalación PWA. Pendiente su prueba: al acabar un
  partido debe ver el resultado con «Jugar otra partida» y «Volver a
  Inicio» sin tocar Abandonar (Perfil debe decir v2.8 tras fusionar y
  reabrir la app).


## v2.9 · Técnica realista: carrera por fases, viento según altura y personaje equipado

Rama local `mejora-v2.9` desde `origin/main` (v2.8 fusionada y en
vivo), sin push ni fusión. Marca visible «Javelin Forge v2.9 · 12 dic
2026» y caché `javelin-forge-v2-9`. Guardado `javelinforge2`
compatible y copias v2.8 importables; curva larga v2.6 intacta.

Víctor, lanzador de verdad, pidió ponerse técnicos: carrera como en
la vida real, viento según la altura de lanzamiento y personaje como
persona real con las mejoras visibles.

### Carrera por fases (como en la pista)

1. **Carrera de frente**: tocar con ritmo, jabalina junto a la oreja.
2. **Pasos cruzados**: tocar alternando izquierda/derecha (o ← →),
   cuerpo de lado y jabalina atrás; repetir lado frena. El atleta 3D
   cruza la pierna por delante del cuerpo.
3. **Bloqueo**: aguja que barre y hay que tocar en la ventana verde
   (62–82 %); pronto frenas, tarde casi pisas la línea (riesgo real
   de falta). Pierna contraria clavada y recta en la animación.
4. **Altura según viento**: arrastrar en la escena, con el ángulo
   ideal moviéndose con el viento y la zona verde siguiéndolo.
5. **Suelta**: deslizar hacia arriba, latigazo final.

Cada fase da calidad 0..1 (`frontRunQuality`, `crossoverQuality`,
`blockQuality`, `techniqueThrow` en `core.js`): la carrera manda en
la velocidad, el cruce en conservarla y en el ángulo de ataque
(punta orientada), el bloqueo en transferir. Técnica buena ≈
potencia 0,9+; mala, ~0,65. Indicador de fases siempre visible y
comentario de entrenador tras cada tiro, por fases, con altura
máxima y balance del viento.

### Física del viento según altura y ángulo

La jabalina ya no es una piedra: su orientación sigue a la
trayectoria con retraso y nace un ángulo de ataque que genera
sustentación perpendicular al viento relativo, además del arrastre.
Con viento en contra el aire relativo es mayor: lanzando alto
(~43°) y con la punta bien puesta, el viento la sube y la sostiene;
plano o con la punta caída, frena y hunde. Con viento a favor hay
menos sustentación y rinde la trayectoria baja (~34°). Consejo
técnico en pantalla según el viento, trayectoria prevista con el
efecto incluido y, tras el tiro, cuánto sumó o restó el viento
frente al mismo tiro en calma (`windDelta`, gemelo en calma).
Compensado para que en calma las marcas sean las de la v2.8: buen
tiro inicial ~43,6 m y techo mítico perfecto en calma ~97,7 m, bajo
el récord real de 98,48 m; con viento en contra y técnica perfecta
puede acercarse o pasarlo, como en la vida real.

### Personaje como persona real, mejoras visibles

Atleta 3D y 2D con proporciones y articulaciones creíbles (cabeza
con pelo y cinta, torso, codos, rodillas), camiseta del conjunto
equipado, zapatillas y botas con el color de su carta, guante en la
mano de lanzar y jabalina por partes (punta, asta, encordado y cola
con su color). Visible en Inicio, pantalla VS (con el nombre de tus
zapatillas), partido y vuelo (orientación real de la jabalina según
su pitch). Equipar o mejorar se nota en el personaje.

### Pruebas v2.9

- Lógica pura en Node: **18/18** (técnica buena > mala, cruce
  alternando > repitiendo, bloqueo verde > tarde/pronto y su riesgo
  de línea, ataque, en contra alto gana a plano y punta puesta gana
  a caída, ideal en contra > a favor, calma inicial 43–45 m, techo
  en calma bajo 98,48 m, entrenador, equipamiento visible, copia
  v2.8 importa y export v2.9, Barro ganable sin regalar).
- `node --check` en core/game/sw; servidor local 200 en los 8
  archivos.
- Chromium real móvil 390×844: partido completo de 3 tiros con las
  5 fases (frente con ritmo, cruce alternando al 100 %, bloqueo en
  verde, altura con consejo de viento, suelta deslizando), resultado
  visible y sin errores JS. Capturas revisadas en
  `~/workspace/javelin-forge-capturas-v2-9/` (inicio, VS con
  personaje equipado, frente/cruzando, bloqueo, altura según viento,
  vuelo y resultado); de la revisión salieron el indicador de fases
  arriba sin solapar el medidor, cámara más cercana para ver al
  atleta y mensaje más corto.
- **No probado**: tacto/vibración/pantalla completa en el móvil real
  de Víctor. Pendiente su juicio de lanzador: si la carrera cruzando
  y el viento según altura se sienten como en la pista (Perfil debe
  decir v2.9 tras fusionar y reabrir).
