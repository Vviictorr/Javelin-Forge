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

## v3.0 · Secciones separadas, muñeco grande, gráficos y viento corregido

Víctor: lanzar estaba muy lioso, que fuera por secciones separadas; que
se viera más al muñeco; con viento en contra mejor lanzar bajita; y lo
realista era sobre todo los gráficos, mucho mejores.

### Viento corregido (tenía razón Víctor)

Confirmado con fuentes de aerodinámica de la jabalina: un viento en
contra moderado da sustentación empujando bajo la jabalina y el ángulo
de ataque óptimo en contra es algo más hacia abajo; el viento a favor
perjudica empujando sobre la superficie superior. La v2.9 lo tenía al
revés en el consejo y la zona verde. Ahora física, consejo, zona verde
y entrenador dicen lo mismo: **en contra, bajita y plana (ideal 34-38°
según fuerza) y que el viento la suba; a favor, más altura (42-44°);
en calma, unos 39,5°**. Números en Node (stats medias): viento -4,
bajita 34° = 54,59 m gana a alta 44° = 53,25 m; viento +4, alta 44° =
61,84 m gana a baja 34° = 59,34 m. Techo con equipo máximo y viento
+6: 96,31 m, bajo el récord real de 98,48 m. Equipo inicial en calma:
44,20 m. Curva larga y guardado intactos.

### Secciones separadas

Cada fase es su propia sección en un panel inferior: progreso de las 5
secciones, título grande, una instrucción de una línea, su medidor, un
único botón evidente y la calidad de la sección anterior
(«¡Perfecta! 94%», «Bien», «Regular», «Floja») al cambiar. Fuera el
cartel flotante de tutorial y los mensajes duplicados que tapaban la
escena. En vuelo el panel se queda solo con el título. Abandonar pasa
arriba a la derecha, sin pisar nada.

### Muñeco mucho más visible

La cámara sigue lateralmente al atleta de cerca en carrera, cruce,
bloqueo, altura y suelta: el personaje ocupa buena parte de la
pantalla, con torso y pantalón con volumen, manga, dorsal, cara,
zapatillas y guante del equipamiento, y polvo bajo los pies. En vuelo
la cámara sigue a la jabalina, ahora con segmentos visibles
(cola, encordado, asta y punta dorada).

### Gráficos

Mismo motor canvas 3D sin dependencias (WebGL a mano era mucho riesgo
para el watchdog y la reserva; se exprimió el motor actual):
cielo con nubes a la deriva, halo de sol, pájaros y silueta lejana con
niebla; césped con franjas de siega en dos direcciones y briznas;
pasillo con textura y arco de salida; gradas con techo, pancarta
«JAVELIN FORGE» y público con cuerpo y brazos al animar; vallas
publicitarias y árboles; viñeta cinematográfica. VS con el atleta
grande y marcador centrado en ordenador.

### Pruebas v3.0

`node --check` limpio; servidor local 200; lógica pura en Node 15/15
(viento corregido, fases, guardado viejo compatible, 112 cartas,
techo); partidos completos en Chromium móvil (390x844) y ordenador
(1280x800) sin errores de consola, saliendo por Volver a Inicio y con
resultado visible; capturas reales revisadas de cada sección, vuelo,
resultado, VS e inicio en `~/workspace/javelin-forge-capturas-v3-0/`.
Marca «Javelin Forge v3.0 · 12 dic 2026» y caché `javelin-forge-v3-0`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.

## v3.1 · Continuación nocturna: volumen, luz y acabado

Víctor ordenó no parar de mejorar hasta que por la mañana diga que
vaya terminando. Iteraciones 5-7 sobre la v3.0, sin tocar equilibrio,
curva larga, viento corregido ni guardado:

- **Atleta con volumen**: extremidades cónicas con luz muscular y
  articulaciones redondas, cuello/trapecio, sombra del pecho y franja
  de camiseta, cara con ceja/ojo/nariz/oreja/mandíbula, zapatillas con
  forma, suela, cordones y clavos, calcetines y sombra direccional
  suave con contacto bajo cada pie.
- **Estadio vivo**: filas de asientos, estructura del techo, banderas
  ondeando, público más denso con pelo/gorras, brazos y linternas de
  noche, ola mexicana con la emoción, haces de focos nocturnos,
  manchas de desgaste en la hierba y desgaste/marcas en el pasillo.
- **Vuelo**: cinta de estela con grosor, brillo metálico en la punta,
  flexión de la jabalina tras la suelta, cámara con balanceo de
  retransmisión, empuje focal en vuelo y sacudida breve al clavar.
- **Inicio y cartas**: atleta protagonista grande en el héroe, público
  con cuerpo en el estadio 2D, brillo que recorre ¡JUGAR!, cartas con
  luz cenital y resplandor cuando están listas para mejorar.
- **Tacto por sección**: vibración/sonido según la calidad de cada
  sección del lanzamiento.
- **Rendimiento**: detalle adaptativo (hierba, público y grano del
  pasillo) según el tamaño del lienzo para sostener 60 FPS razonables.

Marca «Javelin Forge v3.1 · 12 dic 2026» y caché `javelin-forge-v3-1`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.

## v3.2 · Continuación nocturna: encuadre, VS cara a cara y volumen

Sobre la v3.1, atacando sus flojeras honestas, sin tocar equilibrio,
curva larga, viento corregido ni guardado:

- **Encuadre móvil**: en vertical la cámara se abre y desplaza al
  atleta a la derecha; el brazo de lanzar y la cola de la jabalina ya
  no se salen por el borde izquierdo en cruzando, bloqueo y altura.
- **Apaisado**: cámara más alta y panel más bajo (las piernas quedan
  por encima) y resultado en dos columnas que cabe sin desplazar.
- **VS cara a cara**: tú y el rival grandes, cada uno con su jabalina
  y mirándose; el rival ya no es solo una placa de nombre.
- **Cartas con volumen**: degradado de rareza, resplandor, rayos,
  sombra en el suelo y brillo superior en el arte de cada pieza.
- **Público con cuerpo**: torso con sombra lateral, bufandas y más
  brazos en alto; deja de ser puntitos.
- **Músculo con luz**: sombra inferior y vientre muscular en brazos
  y piernas, menos tubo cilíndrico.
- **Luz de retransmisión**: calor del sol, suelo con profundidad,
  sombra larga de las vallas; sobres, pase e inicio con más presencia.

Marca «Javelin Forge v3.2 · 12 dic 2026» y caché `javelin-forge-v3-2`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.

## v3.3 · Continuación nocturna: el rival lanza de verdad

Sobre la v3.2, sin tocar equilibrio, curva larga, viento corregido ni
guardado:

- **Rival en pantalla**: su turno ya no es una jabalina que aparece de
  la nada. Tiene su propia sección («Turno del rival», sin medidor ni
  botón) y hace su carrera completa delante de ti: frente, pasos
  cruzados y bloqueo con pisada seca, y luego el vuelo con su
  personaje en la línea. La grada murmura creciendo durante su
  carrera. Todo con temporizadores del partido y watchdog: si
  abandonas no resucita y nunca se queda pillado.
- **Sector de tele**: cuñas alternas con brillo de siega y la zona de
  80+ teñida de dorado; línea de falta blanca con borde rojo y marcas
  amarillas a los lados, como las de verdad.
- **Luz y ambiente**: luz de borde del sol sobre brazos y piernas,
  flashes de cámaras en la grada cuando la emoción es alta y ondas
  doradas en la hierba donde clava la jabalina.
- **Acabado**: marcador con cristal esmerilado, cada sección con su
  color en el panel (frente verde, cruzando azul, bloqueo amarillo,
  altura morado, suelta rosa, rival rojo), zona verde del medidor
  latiendo, brillo recorriendo el resultado y foco visible para
  teclado. Todo respeta `prefers-reduced-motion`.

Marca «Javelin Forge v3.3 · 12 dic 2026» y caché `javelin-forge-v3-3`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.

## v3.4 · Continuación nocturna: ambiente, medición y nota técnica

Sobre la v3.3, sin tocar equilibrio, curva larga, viento corregido ni
guardado:

- **Ambiente por estadio**: mar con olas, espuma y velero en la costa;
  pebetero con llama viva en el olímpico; casas bajas en el barrio;
  edificios del campus en la universitaria; torre de retransmisión en
  el nacional. Charcos de luz de focos de noche y rayos de sol de día.
- **Viento que se ve**: las briznas de hierba se mecen con el viento y
  hojas cruzan el campo en su dirección, además de las cintas.
- **Medición oficial al clavar**: cinta métrica desde la marca con
  divisiones y placa con la distancia junto a la bandera.
- **Nota técnica S/A/B/C/D** por tiro y resumen en el resultado: media
  técnica, fase fuerte y fase a entrenar (`techniqueGrade` y
  `techniqueSummary` en `core.js`, comprobables en Node).
- **VS con aviso táctico**: estilo del rival y qué significa, además de
  su frase. Ambiente sonoro propio al entrar a cada estadio (mar,
  grillos de noche, grada grande, barrio).
- **Cartas foil**: brillo que recorre las épicas, legendarias, míticas
  y Leyendas Doradas, con resplandor según rareza.
- **Rendimiento adaptativo**: resolución interna del partido según
  pantalla/núcleos y bajada automática si los fotogramas se resienten.

Marca «Javelin Forge v3.4 · 12 dic 2026» y caché `javelin-forge-v3-4`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.

## v3.5 · Continuación nocturna: avisos en cola, forma y grado de tele

Sobre la v3.4, sin tocar equilibrio, curva larga, viento corregido ni
guardado:

- **Avisos en cola**: ningún toast (racha diaria incluida) tapa el VS
  ni el partido; si hay partido abierto se guarda y sale al volver a
  Inicio, uno tras otro sin pisarse.
- **Guía de forma en Inicio**: últimos 5 partidos (V/E/D), mejor marca
  reciente y consejo, desde el historial ya guardado (`formGuide` en
  `core.js`, sin campos ni premios nuevos).
- **Grado de retransmisión**: contraste cálido/frío y motas de polvo
  en la luz sobre la escena 3D, barato y con `prefers-reduced-motion`
  respetado; cartas con respuesta al tacto y resultado con cristal.

Marca «Javelin Forge v3.5 · 12 dic 2026» y caché `javelin-forge-v3-5`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.


## v3.6 · Continuación nocturna: plan táctico, ruta y modo tranquilo

Sobre la v3.5, sin tocar equilibrio, curva larga, viento corregido ni
guardado (campos nuevos opcionales con defecto):

- **Plan táctico en Inicio** (`matchPlan` en `core.js`): favorito,
  igualado o difícil según potencia de equipo, objetivo orientativo
  desde la habilidad del rival y consejos según su estilo, el viento
  del estadio, el modo y las cartas listas para mejorar. Solo lectura:
  no cambia probabilidades ni premios.
- **Hoja de ruta** (`progressRoadmap`): liga, estadios, colección,
  pase y conjunto más cercano con porcentaje y detalle, en Próximos
  objetivos, con barras accesibles.
- **Técnica en el historial**: cada partido guarda nota y media
  técnica opcionales; Perfil enseña técnica media y mejor técnica, y
  el historial muestra la nota S/A/B/C/D. Copias e historiales viejos
  siguen valiendo.
- **Modo tranquilo** en Perfil (opcional, guardado): sin destellos de
  grada, sacudida de cámara, motas, confeti ni conteos animados, y
  héroe fijo; se suma a `prefers-reduced-motion` del sistema.
- **Profundidad gráfica**: hierba desenfocada en primer plano en las
  esquinas del partido (se mece con el viento, quieta en modo
  tranquilo) y resplandor dorado bajo la trayectoria del héroe.
- Foco visible reforzado para teclado.

Marca «Javelin Forge v3.6 · 12 dic 2026» y caché `javelin-forge-v3-6`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.

## v3.7 · Continuación nocturna: foco por fases, manga de viento y accesibilidad

Sobre la v3.6, sin tocar equilibrio, curva larga ni viento corregido
(en contra bajita y plana; a favor, más altura). Campos nuevos
opcionales con defecto: historiales y copias viejos siguen valiendo.

- **Foco de entrenamiento**: cada partido guarda la calidad media de
  frente, cruce y bloqueo (`techPhases` opcional en el historial).
  `trainingFocus` en `core.js` agrega los últimos 10 partidos y dice
  qué fase entrenar con un consejo concreto; se ve en Inicio
  (objetivos) y en Perfil con barras por fase.
- **Cara a cara**: `headToHead` resume tu historial contra el próximo
  rival (V-E-D y quién debe la revancha) en la tarjeta del rival.
- **Manga de viento** junto a la línea de falta: apunta a favor del
  viento, se levanta con su fuerza y rotula EN CONTRA/A FAVOR con los
  m/s, para leer el viento antes de elegir altura. Carteles de
  distancia de pie (40/60/80, dorado el de 80) en el sector.
- **Accesibilidad**: trampa de foco con Tab en modal, abandono y
  resultado; `aria-selected` en modos/estadios/filtros,
  `aria-current` en la navegación y medidor de sección como
  `progressbar` con valor sincronizado. Arreglo encontrado en
  revisión: recursión en el helper del medidor, corregida.

Marca «Javelin Forge v3.7 · 12 dic 2026» y caché `javelin-forge-v3-7`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.

## v3.8 · Continuación nocturna: regularidad, ápice y accesibilidad

Sobre la v3.7, sin tocar equilibrio, curva larga ni viento corregido
(en contra bajita y plana; a favor, más altura). Sin campos nuevos:
todo se deriva del historial ya guardado.

- **Regularidad** (`consistencyReport` en `core.js`): nota 0-100 de
  tus últimos 10 partidos según horquilla de marcas y tiros nulos,
  con consejo; se ve en Perfil con media y horquilla.
- **Récords por estadio** (`venueBests`): tu mejor marca y victorias
  en cada zona, en Perfil.
- **Ápice marcado** en vuelo con su altura, como el gráfico de la
  tele, y **estelas de viento** junto a la jabalina (verdes a favor,
  rosas en contra).
- **Lector de pantalla**: cada sección del lanzamiento y el
  resultado se anuncian (`aria-live`); **latido** grave en el tiro
  decisivo.
- **Arreglo de caza de fallos**: un historial corrupto (no-array en
  una copia) rompía las lecturas de Perfil; ahora todas aguantan.

Marca «Javelin Forge v3.8 · 12 dic 2026» y caché `javelin-forge-v3-8`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.

## v3.9 · Continuación nocturna: viento que se ve y se oye, siguiente hito

Sobre la v3.8, sin tocar equilibrio, curva larga ni viento corregido
(en contra bajita y plana; a favor, más altura). Sin campos nuevos:
todo se deriva del récord y del historial ya guardados.

- **Lectura del viento** (`windRead` en `core.js`): una sola fuente
  para manga, estelas, consejo y rótulos, con tipo, fuerza, ángulo
  ideal, dirección e intensidad.
- **Estelas reforzadas en vuelo**: nueve líneas de aire con punta de
  flecha, largo y opacidad según la fuerza (verdes a favor, rosas en
  contra) y rótulo «EN CONTRA/A FAVOR x m/s · ideal y°» bajo la
  distancia en vivo, para verificar el viento de un vistazo.
- **Viento audible**: en vuelo, en contra silba agudo y presente; a
  favor empuja grave. Respeta el ajuste de sonido.
- **Sombra de vuelo según altura** (más alta, más pequeña, clara y
  desplazada) y **ápice con línea de caída** a tierra.
- **Siguiente hito** (`milestoneChase`): tu club de metros (40, 45,
  50…) según tu récord, con lo que te falta y porcentaje del tramo,
  en Inicio (objetivos) y Perfil. Solo información.
- **Contraste reforzado** con `prefers-contrast` y `forced-colors`.
- Caza de fallos con fuzz de estados/copias corruptos: sin fallos.

Marca «Javelin Forge v3.9 · 12 dic 2026» y caché `javelin-forge-v3-9`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.

## v4.0 · Continuación nocturna: plan de hoy y ventana de altura

Sobre la v3.9, sin tocar equilibrio, curva larga ni viento corregido
(en contra bajita y plana; a favor, más altura). Sin campos nuevos:
todo se deriva de lo ya guardado.

- **Plan de hoy** (`sessionPlan` en `core.js`): tres focos de sesión
  en Inicio derivados de técnica por fases, regularidad, cartas
  listas, pase por cobrar y siguiente hito. Solo orienta: no paga
  premios ni acorta la curva.
- **Ventana de altura** (`releaseWindow`): la sección 4 ya no pide
  un grado exacto, enseña la ventana jugable según el viento —en
  contra ventana baja y que el viento la suba; a favor ventana alta
  para generar sustentación— en instrucción, medidor y zona verde.
- **Salpicadura de hierba** al clavar la jabalina, respetando modo
  tranquilo y `prefers-reduced-motion`.

Marca «Javelin Forge v4.0 · 12 dic 2026» y caché `javelin-forge-v4-0`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.


## v4.1 · Continuación nocturna: estrategia de serie y fantasma

Sobre la v4.0, sin tocar equilibrio, curva larga ni viento corregido
(en contra bajita y plana; a favor, más altura). Sin campos nuevos:
la estrategia se deriva del marcador del partido y el fantasma vive
solo en memoria durante el partido.

- **Estrategia de serie** (`seriesStrategy` en `core.js`): lectura del
  entrenador bajo el marcador según tiros que quedan y marcador —
  asegura la marca, construye con ventaja, defiende, a por él o
  todo o nada en el último tiro; en Diana pide precisión sobre el
  objetivo. Color según riesgo y anuncio para lector de pantalla
  solo cuando cambia. Solo información: no cambia la física.
- **Fantasma de tu mejor tiro**: la trayectoria de tu mejor
  lanzamiento del partido se dibuja como arco discontinuo verde en
  los vuelos siguientes (3D y reserva 2D) para comparar de un
  vistazo si vas por encima o por debajo.
- **Rendimiento**: la trayectoria prevista al apuntar se cachea por
  ángulo/potencia/viento/equipo en vez de resimularse cada fotograma.
- **Caza de fallos**: `matchPlan`, `progressRoadmap` y
  `personalStats` aguantan estados e historiales corruptos sin romper
  Inicio ni Perfil.

Marca «Javelin Forge v4.1 · 12 dic 2026» y caché `javelin-forge-v4-1`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.


## v4.2 · Continuación nocturna: luz real, estéreo y texto grande

Sobre la v4.1, sin tocar equilibrio, curva larga ni viento corregido
(en contra bajita y plana; a favor, más altura). Campo nuevo opcional
`largeText` con defecto: guardados y copias viejos siguen valiendo.

- **Luz según la hora real** (`daylightPhase` en `core.js`, cacheada
  por minuto en `game.js`): amanecer y atardecer tiñen el estadio de
  cálido con el sol bajo, de noche bajan las luces, salen luna y
  estrellas y se encienden los focos. Se ve en el héroe de Inicio, en
  la escena 3D del partido y en la reserva 2D; el estadio nocturno
  conserva su noche propia.
- **Sonido estéreo**: el vuelo de la jabalina y el viento cruzan de
  izquierda a derecha con `StereoPanner` cuando el navegador lo
  permite; si no, mono como antes. Respeta el ajuste de sonido.
- **Texto grande** en Perfil: ajuste opcional guardado que sube el
  tamaño base y los objetivos táctiles sin tapar el partido.
- **Caza de fallos**: fuzz acotado de la lógica pura con datos
  corruptos. Arreglado un cuelgue real si la rareza del pool de
  sobres llegaba infinita, y blindadas lecturas de equipo, colección,
  fechas, rival, viento, pase y entrenador ante objetos rotos.

Marca «Javelin Forge v4.2 · 12 dic 2026» y caché `javelin-forge-v4-2`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.


## v4.3 · Continuación nocturna: momento, mejoras y parte previo

Sobre la v4.2, sin tocar equilibrio, curva larga ni viento corregido
(en contra bajita y plana; a favor, más altura). Sin campos nuevos:
todo se deriva del historial y del equipo ya guardados.

- **Momento competitivo** (`momentumReport`): puntos y racha de los
  últimos 10 partidos en Inicio, con consejo según la racha.
- **Plan de mejoras** (`upgradePlan`): en Cartas, las tres mejoras
  prioritarias (listas, equipadas, ganancia y copias) con barrita;
  tocar una abre su ficha. No cambia costes ni economía.
- **Parte previo al tiro** (`preThrowBrief`): VS y sección de altura
  unen viento, ventana y riesgo de serie en una frase clara.
- **Inicio de tele**: ápice marcado y bandera/onda de caída en el
  héroe animado, respetando modo tranquilo.

Marca «Javelin Forge v4.3 · 12 dic 2026» y caché `javelin-forge-v4-3`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.


## v4.4 · Continuación nocturna: revisión, colección y juez

Sobre la v4.3, sin tocar equilibrio, curva larga ni viento corregido
(en contra bajita y plana; a favor, más altura). Sin campos nuevos:
todo se deriva de la técnica del tiro y de la colección ya guardada.

- **Revisión de tiro** (`throwReview`): tras cada lanzamiento, una
  sola corrección prioritaria — falta de línea/cola primero, luego la
  fase más floja y después la lectura del viento — junto al comentario
  del entrenador. En contra recuerda bajarla y dejar que el viento la
  suba; a favor, buscar altura.
- **Plan de colección** (`collectionPlan`): en Cartas, conjunto más
  cercano, cartas que faltan ya desbloqueadas, siguiente fabricación y
  coste total en fragmentos. Lo de estadios futuros se nombra como
  objetivo, nunca como fabricable ahora: el gating por estadio manda.
- **Juez de sector**: al clavar aparece junto a la marca con bandera
  blanca si el tiro vale y roja si es falta, como en competición.

Marca «Javelin Forge v4.4 · 12 dic 2026» y caché `javelin-forge-v4-4`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.


## v4.5 · Continuación nocturna: resumen del partido

Sobre la v4.4, sin tocar equilibrio, curva larga ni viento corregido
(en contra bajita y plana; a favor, más altura). Sin campos nuevos:
todo se deriva de los tiros del partido ya jugado.

- **Resumen del partido** (`matchRecap` en `core.js`): titular de
  tele (remontada, foto finish, victoria por un suspiro…), tiro
  decisivo, margen, horquilla, nulos y consejo siguiente. En el
  resultado se ve como tarjeta con línea de tiros numerada: verde si
  ibas por delante, rosa si por detrás y anillo dorado en el decisivo.
  Respeta el desenlace real de Diana y aguanta datos corruptos.
- **Desenlace que se siente**: empate y derrota tienen su vibración
  y sonido propios, además de la celebración de victoria existente;
  todo respeta ajustes de sonido/vibración.
- **Rendimiento**: el héroe animado de Inicio se pausa con la
  pestaña oculta y se reanuda al volver, sin gastar batería detrás.

Marca «Javelin Forge v4.5 · 12 dic 2026» y caché `javelin-forge-v4-5`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.


## v4.6 · Continuación nocturna: equipaciones guardadas

Sobre la v4.5, sin tocar equilibrio, curva larga ni viento corregido
(en contra bajita y plana; a favor, más altura). Campo nuevo opcional
`loadouts` (tres huecos o nulos): guardados y copias viejos siguen
valiendo y las copias nuevas lo conservan.

- **Equipaciones guardadas** (`loadoutSummary`, `saveLoadout`,
  `applyLoadout` en `core.js`): Competición, Control y Viento en
  Cartas, con piezas, potencia, sinergia y estado «puesta». Guardar
  captura el equipo actual; aplicar cambia solo cartas que ya tienes
  y deja intacto cualquier hueco cuya carta falte. No dan potencia
  extra ni acortan la curva: es comodidad de competición.
- **Consejo de equipo según viento** (`windEquipmentTip`): el VS une
  parte previo y equipo — en contra mandan Viento/Aero y suelta
  bajita; a favor, Potencia y altura; en calma, Precisión/Control.
- Saneado y fuzz: huecos corruptos, cartas ajenas a su parte o no
  poseídas se descartan sin tumbar Cartas ni la copia.

Marca «Javelin Forge v4.6 · 12 dic 2026» y caché `javelin-forge-v4-6`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.


## v4.7 · Continuación nocturna: laboratorio de viento

Sobre la v4.6, sin tocar equilibrio, curva larga ni viento corregido
(en contra bajita y plana; a favor, más altura). Campo opcional nuevo
en el historial, `wind`: los partidos viejos quedan en `null` y no se
inventan al analizarlos.

- **Laboratorio de viento** (`windLab` en `core.js`): previsión
  determinista con tu equipo y técnica buena. En Perfil mueves viento
  (−6 a +6 m/s) y altura (28–50°), ves tu trayectoria dorada contra
  la ideal verde, ventana buena, ápice, tiempo de vuelo, cuánto suma
  o resta el viento frente a calma y una mini gráfica por ángulo.
  Atajos En contra/Calma/A favor e «Ir al ideal». No paga premios.
- **Rendimiento según viento** (`windPerformance`): media, mejor marca
  y victorias en contra/calma/a favor desde partidos nuevos, con la
  tarea técnica de tu viento más flojo. El historial rotula el viento.
- **Caza de fallos**: `simulateThrow`, `recordMatch`, `autoEquip` y
  `checkAchievements` ya no rompen con entradas nulas o corruptas.
- Accesibilidad: controles con etiquetas y salida `aria-live`, canvas
  descrito, texto grande y contraste reforzado tenidos en cuenta.

Marca «Javelin Forge v4.7 · 12 dic 2026» y caché `javelin-forge-v4-7`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.


## v4.8 · Continuación nocturna: trayectorias, forma y serie de viento

Sobre la v4.7, sin tocar equilibrio, curva larga ni viento corregido
(en contra bajita y plana; a favor, más altura). Campo opcional nuevo
en el historial, `winds`: los partidos viejos quedan en `null` y no se
inventan al analizarlos.

- **Serie de viento por tiro** (`cleanWindSeries` y
  `windSeriesSummary` en `core.js`): el viento cambia en cada ronda,
  así que el historial guarda la serie completa y el viento
  representativo es su media, no el último valor. El resultado y el
  historial enseñan la serie; el rendimiento según viento usa la
  media. Arreglo de coherencia encontrado en revisión nocturna.
- **Gráfico de trayectorias** (`trajectoryChartData`): el resultado
  dibuja todas las curvas del partido —tus tiros y los del rival— con
  sector, zona dorada de 80+, banderas, faltas en discontinuo y mejor
  tiro destacado. El rival guarda su trayectoria real y en Diana su
  ajuste se hace antes de animar, para que la jabalina clave donde
  luego dice el marcador.
- **Tendencia de forma** (`formTrend`): Perfil dibuja tus últimos 12
  partidos en orden cronológico, con media, mejor marca, técnica y
  si tu marca sube, se mantiene o baja.
- **Lectura en directo** (`liveChaseLabel`): durante el vuelo, una
  píldora dice cuánto falta para la marca a batir (o para el objetivo
  en Diana) y la grada se levanta si vas a superarla. Aterrizaje con
  más cuerpo en tiros grandes. Todo respeta sonido, vibración, modo
  tranquilo y `prefers-reduced-motion`.

Marca «Javelin Forge v4.8 · 12 dic 2026» y caché `javelin-forge-v4-8`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.


## v4.9 · Continuación nocturna: clima del estadio y colores seguros

Sobre la v4.8, sin tocar equilibrio, curva larga ni viento corregido
(en contra bajita y plana; a favor, más altura). Campo opcional nuevo
`colorSafe`: guardados y copias viejos siguen valiendo.

- **Clima del estadio** (`venueWeather` en `core.js`): cada zona y
  cada día tienen su cielo determinista —despejado, nublado/brisa o
  lluvia ligera— anunciado en el VS con su consejo de viento. En la
  escena 3D se ve: lluvia inclinada por el viento, sombras de nube
  cruzando el campo, charcos con reflejo y salpicaduras. Es ambiente:
  la física la sigue mandando el viento sorteado, sin premios nuevos.
- **Colores seguros** (`colorSafePalette`): ajuste en Perfil que cambia
  verde/rojo por azul/naranja en viento, estrategia, trayectorias y
  resumen, pensado para daltonismo. Guardado como campo opcional.
- **Celebración según desenlace** (`celebrationPlan`): una sola fuente
  para confeti, vibración y sonido de victoria, empate y derrota,
  respetando modo tranquilo y ajustes.

Marca «Javelin Forge v4.9 · 12 dic 2026» y caché `javelin-forge-v4-9`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.


## v5.0 · Continuación nocturna: perfil de lanzador y maestría

Sobre la v4.9, sin tocar equilibrio, curva larga ni viento corregido
(en contra bajita y plana; a favor, más altura). Sin campos nuevos en
el guardado: todo se deriva del historial ya guardado, y las copias
antiguas siguen importando.

- **Perfil de lanzador** (`throwerProfile` en `core.js`): arquetipo
  de competición (reloj de competición, domador del viento en contra,
  cazador de altura, muro de bloqueo, motor de pasillo…) desde tus
  fases fuertes, el viento que mejor lees y tu regularidad, con el
  siguiente salto a entrenar. Se ve en Perfil.
- **Maestría por estadio** (`venueMastery`): nivel de dominio de
  cada zona jugada (conocido, cómodo, dominado, leyenda local) con
  porcentaje y objetivo siguiente en partidos y victorias.
- **Ritmo semanal** (`weeklyRhythm`): barras de partidos de los
  últimos 7 días y lectura de constancia, sin inventar datos.
- **Club de metros**: al clavar un tiro de 40 m o más, cartel de
  tele «CLUB DE LOS 45/50/55…» sobre la marca, con pulso suave que
  respeta el modo tranquilo.

Marca «Javelin Forge v5.0 · 12 dic 2026» y caché `javelin-forge-v5-0`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.


## v5.1 · Continuación nocturna: serie completa de final

Sobre la v5.0, sin tocar equilibrio, curva larga ni viento corregido
(en contra bajita y plana; a favor, más altura). Sin campos nuevos en
el guardado: el modo nuevo usa el historial y las copias de siempre,
y las copias antiguas siguen importando.

- **Serie completa** (nuevo modo en `MODES`): final de verdad con
  **6 lanzamientos, 3 + 3 con corte de mejora**, premio ×1,7 por el
  partido más largo (trofeos iguales: la curva no se acorta).
  Tras el tercer tiro de cada uno, el corte (`serieCut` en
  `core.js`) lee quién manda y por cuánto, la grada se levanta y el
  marcador rotula Primera ronda / Mejora. El rival Finalista guarda
  su mejor tiro para el sexto, no para el tercero.
- **Semana de final**: nuevo evento semanal rotativo con series
  completas y premio +50 %, como el resto de eventos.
- **Estelas de velocidad** tras el atleta en carrera (frente y
  cruzando, también el rival), fuera en modo tranquilo.
- Tras capturas: botón «¡JUGAR LA SERIE!» legible en móvil y tabla
  del resultado compacta con 6 tiros.

Marca «Javelin Forge v5.1 · 12 dic 2026» y caché `javelin-forge-v5-1`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.


## v5.2 · Continuación nocturna: sesión del entrenador

Sobre la v5.1, sin tocar equilibrio, curva larga ni viento corregido
(en contra bajita y plana; a favor, más altura). Sin campos nuevos en
el guardado: los ejercicios se derivan del historial ya guardado y
las copias antiguas siguen importando.

- **Sesión del entrenador** (`trainingDrills` y `drillCheck` en
  `core.js`): Inicio ofrece tres ejercicios jugables —pule tu fase
  floja, domina el viento que peor lees y serie sin nulos— según tu
  foco técnico, tu rendimiento por viento y tu regularidad. Cada uno
  abre el modo que mejor lo entrena (liga, viento extremo o serie
  completa), el VS y el rótulo de retransmisión recuerdan el objetivo
  y el resultado lo comprueba con barra de progreso y sonido propio.
  No pagan premios extra ni acortan la curva: son partidos normales
  con una tarea técnica encima.
- **Historial completo de la serie**: la final de 6 tiros ya guarda
  los 6 lanzamientos y los 6 vientos. Antes el historial recortaba
  ambas series a 3, así que la regularidad y el viento medio de una
  serie completa contaban solo media final. Arreglo encontrado en la
  caza de fallos nocturna.
- **Trofeos con una sola cuenta** (`trophyResult`): ganar, empatar y
  perder pasan por la misma función saneada; perder resta de verdad
  y el total nunca baja de cero.
- **Profundidad de cámara**: siluetas de público en las esquinas
  inferiores de la escena 3D, sin tapar al muñeco ni el panel.

Marca «Javelin Forge v5.2 · 12 dic 2026» y caché `javelin-forge-v5-2`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.


## v5.3 · Continuación nocturna: parte de competición

Sobre la v5.2, sin tocar equilibrio, curva larga ni viento corregido
(en contra bajita y plana; a favor, más altura). Sin campos nuevos en
el guardado: todo se deriva del estadio, el modo, el día y el
historial ya guardado, y las copias antiguas siguen importando.

- **Parte de competición** (`competitionBrief` en `core.js`): Inicio
  une cielo del estadio y día, rango de viento posible según estadio
  y modo, superficie y ventanas de altura si sale en contra o a
  favor. No predice el viento sorteado ni cambia física ni premios:
  prepara la lectura antes de pulsar ¡JUGAR!.
- **Peligro del rival** (`rivalDangerReport`): nota 0–100 según su
  nivel frente a tu récord, su estilo y vuestro cara a cara, con el
  consejo de dónde puede hacerte daño (finalista, arriesgado,
  constante, veterano o campeón).
- **Acabado de cámara**: destello anamórfico y bokeh de focos en las
  esquinas de la escena 3D, fuera en modo tranquilo y sin tapar al
  muñeco, la jabalina ni el panel de sección.
- Ayuda reabrible, README y copia de seguridad v5.3 actualizados.

Marca «Javelin Forge v5.3 · 12 dic 2026» y caché `javelin-forge-v5-3`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.


## v5.4 · Continuación nocturna: repetición de tele y diario

Sobre la v5.3, sin tocar equilibrio, curva larga ni viento corregido
(en contra bajita y plana; a favor, más altura). Sin campos nuevos en
el guardado: todo se deriva del partido y del historial ya guardado,
y las copias antiguas siguen importando.

- **Repetición de tele por capítulos** (`replayPlan` y
  `replayChapterAt` en `core.js`): la repetición a cámara lenta elige
  tu mejor tiro válido, dice si fue el decisivo y parte el vuelo en
  salida, subida, ápice, caída y clavada, con rótulo según el viento
  (en contra: «sale bajita y plana, que el viento la suba»). La
  velocidad de la repetición depende de la marca. El progreso del
  vuelo llega por un callback nuevo de `animateFlight`, también en
  la reserva por temporizador y con movimiento reducido.
- **Diario de competición** (`competitionDiary`): Perfil agrupa el
  historial por días —partidos, V/E/D, mejor marca, media, técnica y
  viento medio— con titular de crónica por día. Lo que no consta en
  historiales viejos no se inventa.
- **Riesgo de nulos** (`foulRiskReport`): porcentaje de tiros nulos
  en tus últimos partidos, con consejo de serie (asegura primero si
  el riesgo es alto).
- **Clavada con tiza**: polvo de tiza y destellos dorados en el
  impacto, fuera en modo tranquilo.
- **Caza de fallos con fuzz completo**: todas las funciones puras
  exportadas probadas con entradas corruptas (nulos, infinitos,
  textos, arrays, objetos rotos). Aparecieron guardas que faltaban
  en racha diaria, evento semanal, venta de copias y pase de
  temporada con estado no-objeto; ahora ninguna función pura rompe.

Marca «Javelin Forge v5.4 · 12 dic 2026» y caché `javelin-forge-v5-4`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.


## v5.5 · Continuación nocturna: mapa de caída e hitos de vuelo

Sobre la v5.4, sin tocar equilibrio, curva larga ni viento corregido
(en contra bajita y plana; a favor, más altura). Sin campos nuevos en
el guardado: todo se deriva del historial ya guardado, y las copias
antiguas siguen importando.

- **Mapa de caída** (`throwMapReport` en `core.js`): Perfil enseña en
  qué bandas caen tus tiros recientes (menos de 40, 40–49, 50–59,
  60–69, 70–79 y 80 o más), tu zona de caída y la siguiente banda a
  conquistar con los metros que faltan sobre tu mejor tiro reciente.
- **Hitos de vuelo** (`flightMilestones`): al cruzar 40, 60 y 80 m en
  vuelo suena un tic y vibra breve (doble en 80), sin tapar el
  mensaje del partido; no en repetición ni en tiros nulos.

Marca «Javelin Forge v5.5 · 12 dic 2026» y caché `javelin-forge-v5-5`.
Rama local `mejora-v3.0`, sin subir ni fusionar: decide Víctor.


## v5.6 · Fase 4 sin fallos y sobres carta a carta

Sobre la v5.5 fusionada en `main`, sin tocar equilibrio, curva larga,
economía, probabilidades ni viento corregido (en contra bajita y
plana; a favor, más altura). Sin campos nuevos en el guardado y las
copias antiguas siguen importando.

- **Arreglo de la fase 4 (altura)**: Víctor reportó que a veces
  soltaba y no funcionaba. Causas: un arrastre corto (menos de 24 px)
  se descartaba como «toque suelto», empezar a arrastrar dentro de la
  guarda de 400 ms tras el bloqueo se ignoraba por completo, el gesto
  solo escuchaba en el canvas y el botón (empezar sobre el panel de
  sección o soltar fuera se perdía) y cancelar el puntero borraba el
  arrastre. Ahora el gesto vale en todo el partido (escena, panel,
  medidor y botón), un solo puntero manda, cualquier soltar fija la
  altura que se ve —arrastre largo, corto o toque—, soltar fuera
  llega por captura de puntero y respaldo en `window`, y la
  cancelación del sistema o perder la captura fijan igual que soltar.
  El rebote del dedo/tecla del bloqueo sigue sin saltarse la fase:
  solo fija quien empezó el gesto en la fase 4 (también con Espacio).
- **Sobres como Clash Royale** (espíritu, sin copiar assets): cofre
  que se abre con luz, cartas saliendo de una en una de menor a mayor
  rareza para que la mejor sea la última, contador «Carta X de N ·
  quedan Y», pips de progreso, tocar para revelar/acelerar y botón
  para saltar al resumen. Animación por rareza: común pop rápido,
  rara brillo, épica rayos morados y temblor, legendaria pausa
  dramática con explosión dorada y confeti, mítica/Leyenda Dorada
  rayos rápidos, arcoíris y la mayor explosión; sonido y vibración
  crecen con la rareza y el modo tranquilo lo deja casi instantáneo.
  Resumen final con todo lo conseguido (mejor primero), logros y
  piedad. Las cartas se aplican y guardan antes de animar: saltar o
  cerrar nunca pierde cartas.

Marca «Javelin Forge v5.6 · 12 dic 2026» y caché `javelin-forge-v5-6`.
Rama local `mejora-v5.6`, sin subir ni fusionar: decide Víctor.


## v5.7 · Toque fresco por sección, persona equipable y juez con banderines

Sobre la v5.6 fusionada en `main`. Guardado compatible (campos nuevos
opcionales con defecto: las tres partes nuevas se equipan solas con su
común inicial y el aspecto nace por defecto), curva larga y viento
corregido intactos (en contra bajita y plana; a favor, más altura).

- **Arreglo de entrada entre fases**: a Víctor le chirriaba que, con el
  dedo ya pulsando desde los cruces, la siguiente fase se pulsaba
  directamente. Ahora cada sección exige un toque/gesto nuevo empezado
  dentro de ella: al cambiar de sección, los punteros y teclas que ya
  estaban apoyados quedan «viejos» y su mover/soltar no cuenta hasta
  que se levanten y toquen de nuevo, con aviso en pantalla «Suelta y
  toca de nuevo». Otro dedo fresco sí puede tocar aunque el viejo siga
  apoyado. Además, cruce y bloqueo tienen una guarda breve de entrada
  (180/350 ms) para que el toque pensado para la sección anterior no
  caiga en la nueva; la aguja arranca tras la guarda, así la ventana
  verde del bloqueo no se acorta. Vale para frente, cruzando, bloqueo,
  altura y suelta, y para teclado (tecla mantenida no dispara la
  siguiente fase; las flechas de altura tampoco repiten si venían de
  antes).
- **Persona visible y personalizable**: además de la jabalina por
  partes, la persona se ve con todo lo equipado en Inicio, VS, partido
  y en el nuevo **vestuario** de Cartas, donde se ve grande con su
  equipamiento y el cambio se aplica al momento. Tres partes nuevas
  equipables —**camiseta, faja y codera**— con 15 cartas cada una y su
  Leyenda Dorada (160 cartas en total), integradas en sobres, colección,
  rarezas, desbloqueo por estadio y sinergias (sigue topada en +10 %).
  Sus estadísticas son modestas y la base de velocidad se reajustó
  (10,5 → 9,9) para que marcas y techo queden como en la v5.6: equipo
  inicial en calma ~45,4 m y techo con equipo máximo ~96,5 m en calma
  y ~98,2 m con viento a favor fuerte, bajo el récord real de 98,48 m.
  Cada camiseta/faja/codera tiene su color y tiñe al personaje.
  Personalización guardada en el perfil: físico (ligero, atlético,
  fuerte), tono de piel, estilo y color de pelo y color de equipación
  (o automático según la camiseta equipada), visible en todas las
  escenas, sin tocar ni una estadística.
- **Juez con banderines**: durante el partido hay un juez al final del
  pasillo junto a la línea de falta, con un banderín en cada mano, y el
  mismo juez en una esquina de la pantalla como en la tele para que el
  veredicto se lea en móvil aunque la cámara siga a la jabalina. Al
  caer cada lanzamiento —tuyo o del rival, y también en la repetición—
  levanta el **blanco si es válido** y el **rojo si es nulo**, con
  gesto animado, silbato/vibración acordes y anuncio para lector de
  pantalla.

Marca «Javelin Forge v5.7 · 12 dic 2026» y caché `javelin-forge-v5-7`.
Rama local `mejora-v5.7`, sin subir ni fusionar: decide Víctor.


## v5.8 · Pulido profundo tras jugar partidos completos

Sobre la v5.7 fusionada en `main`. Víctor decidió seguir puliendo
antes que Play Store. Sin tocar equilibrio, curva larga, economía ni
viento corregido (en contra bajita y plana; a favor, más altura).
Sin campos nuevos en el guardado y las copias antiguas siguen
importando. Cazado jugando partidos completos y revisando las seis
pantallas en móvil, apaisado y ordenador:

- **Codera y guante sin efecto bola**: la codera era un círculo blanco
  grande sobre el codo y el guante otro; ahora la codera es una banda
  sobre el codo y el guante es menor y con contorno, en 2D y en 3D.
- **Vestuario sin solapes**: el rótulo de físico y equipación se
  pisaba con el atleta; ahora va en pastilla, el atleta va algo menor
  y a la derecha y la jabalina no cruza el texto.
- **Juez discreto hasta el veredicto**: el recuadro del juez en la
  esquina robaba escena durante la carrera; sin veredicto es menor y
  semitransparente, y crece con el banderín blanco o rojo.
- **Estrategia de serie sin truncar**: la píldora ya no corta su texto
  con puntos suspensivos en móvil; pasa a dos líneas si hace falta. La
  lista de tiros del marcador también respira en series de 6.
- **Avisos cerrables al tocar**: el aviso de racha tapaba la tarjeta
  del rival; ahora tocarlo lo cierra y dura algo menos.
- **Viento de la repetición**: el marcador enseña el viento del tiro
  repetido, no el del último, y lo restaura al volver al resultado.
  Y si el rival hace falta en el último tiro ya no dice «Tu turno».
- **Rendimiento y lectura**: la parrilla de 160 cartas usa
  `content-visibility` para hacer scroll ligero, los botones del
  resultado quedan pegados con fondo para no tapar la leyenda de
  trayectorias y el confeti baja su opacidad sobre el banner.
- Ayuda con las 10 partes y «1 día» en singular en Perfil.
- **Cofre gratis en su apartado** (pedido por Víctor): sale de Inicio
  y vive en Cofres, arriba del todo, con su botón grande; la pestaña
  pasa a llamarse Cofres.
- **Mejora en verde, como Clash Royale** (pedido por Víctor): las
  cartas que se pueden mejorar ya no llevan aura amarilla/dorada al
  abrir cofres ni en la colección, porque parecían legendarias. Ahora
  la barrita llena va en verde, la insignia es «⬆ ¡MEJORAR!» verde y
  el anillo de la carta es verde; el dorado queda solo para
  legendaria, mítica y Leyenda Dorada.

Marca «Javelin Forge v5.8 · 12 dic 2026» y caché `javelin-forge-v5-8`.
Rama local `mejora-v5.8`, sin subir ni fusionar: decide Víctor.

## v5.9 · Carrera frontal y pasos cruzados que ya no van raros

Sobre la v5.8 local. Víctor: «intenta mejorar la parte de los cruces
y la carrera frontal que va un poco rara». Lo raro, cazado en el
código: las piernas eran un seno (pies que patinaban sobre el suelo
y rodillas que saltaban), el cruce se reiniciaba de golpe cada
vuelta con la pierna izquierda casi quieta, el torso giraba de una
fase a otra sin transición, la mano de lanzar se balanceaba con la
jabalina de frente y la posición del atleta (y la cámara con él)
pegaba un tirón con cada toque y otro al cambiar de sección.

- **Modelo de zancada puro** (`gaitPose` en `core.js`, comprobable en
  Node): cada pie tiene apoyo (quieto en el suelo mientras el cuerpo
  pasa) y balanceo con rodilla alta que se extiende antes de apoyar;
  el cruce alterna apoyo izquierdo y cruce derecho por delante sin
  reinicios, con hombros girados contra la cadera, brazo de lanzar
  atrás extendido, libre apuntando al sector y cabeza mirando al
  frente. De frente, la mano de lanzar va quieta junto a la oreja
  con la punta estable y solo bombea el brazo libre.
- **Transiciones mezcladas**: frente → cruzado → bloqueo se mezclan
  en ~0,5 s, sin cortes de postura; el rival usa la misma zancada y
  el atleta 2D de Inicio/VS también.
- **Posición y cámara suavizadas**: el atleta avanza con el reloj de
  la sección y con tus toques, persiguiendo su objetivo sin
  retroceder ni saltar por toque; la cámara lo sigue con inercia y
  ya no pega tirón al cambiar de sección ni al salir la jabalina.
- **Tacto que se siente**: la cadencia sale de tu ritmo de toques
  (tocar rápido acelera la zancada, dejar de tocar la frena), cada
  toque da un impulso breve y repetir lado en el cruce se ve como
  un tropiezo corto. El polvo nace en el pie que planta.
- Sin tocar equilibrio, curva larga, viento corregido (en contra
  bajita y plana; a favor, más altura), guardado ni funciones: el
  cofre gratis sigue en Cofres y la mejora en verde de la v5.8.

Marca «Javelin Forge v5.9 · 12 dic 2026» y caché `javelin-forge-v5-9`.
Rama local `mejora-v5.8`, sin subir ni fusionar: decide Víctor.


## v6.0 · Ruleta de altura y cámara que va con la jabalina

Sobre la v5.9 fusionada en `main`. Víctor: «para la altura de la
Jabalina me pongas la típica ruleta que va de arriba a abajo
cambiando entre colores desde el rojo y el verde (contando también
el naranja, amarillo, etc), depende de el viento quiero que me
cambies donde esta el verde, también quiero que me intentes meter
como una cámara to guapa que vaya con la jabalina», con tiempo y
perfeccionismo, cogiendo ideas de videojuegos famosos sin copiar
assets. Guardado compatible, curva larga y viento corregido
intactos, sin quitar funciones.

- **Ruleta de altura** (`heightRoulette`, `rouletteAngleAt`,
  `rouletteZoneAt` y `rouletteQuality` en `core.js`): en la fase 4
  la aguja oscila de arriba a abajo (20–52°) sobre bandas rojo,
  naranja, amarillo y verde a la derecha de la escena, con grados
  en vivo y consejo de viento. El verde se mueve con el viento:
  en contra está abajo (33–37° con −5 m/s: suelta bajita y que el
  viento la suba), en calma en el centro (37–42°) y a favor arriba
  (42–46° con +5 m/s: busca altura). Se fija al soltar un toque o
  arrastre nuevo, o al soltar Espacio; el dedo que venía de fases
  anteriores no la dispara. Tic y vibración al entrar en el verde,
  sonido y vibración según la banda donde la paras, y «¡PERFECTA!»
  si la paras en el centro del verde. La velocidad sube un poco
  con la liga y el modo viento, y baja en Diana y en modo
  tranquilo: justa y legible en móvil.
- **Cámara que va con la jabalina** (`flightCameraPlan` en
  `core.js`): persecución de tres cuartos en la salida, lateral
  abierto en el crucero para leer sector y marcas, y zoom de
  clavada al aterrizar, todo suave por construcción y con la
  posición de la jabalina interpolada entre puntos (ya no avanza a
  saltitos). Bandas de retransmisión y estelas de velocidad en los
  bordes durante el vuelo, y cámara lenta en el último tramo si
  el tiro va para récord o es decisivo. Modo tranquilo: cámara
  más abierta, sin bandas ni estelas ni cámara lenta.
- Ideas adaptadas de videojuegos famosos sin copiar assets: el
  medidor oscilante de los juegos de golf/dardos para la altura,
  la persecución y el zoom de clavada de las retransmisiones de
  los juegos de deporte, y el «perfecto» celebrado al parar en el
  centro, como los tiros perfectos de los juegos de baloncesto.

Marca «Javelin Forge v6.0 · 12 dic 2026» y caché
`javelin-forge-v6-0`. Rama local `mejora-v6.0`, sin subir ni
fusionar: decide Víctor.

## v6.1 · Pasada larga estilo videojuego famoso (12 dic 2026)

Víctor: «quiero que le metas caña al juego en general, fijate en otros
famosos y haz que sea increíble». Rama local `mejora-v6.0`, sin push
ni fusionar. Guardado compatible, curva larga y viento corregido
intactos, ruleta y cámara de la v6.0 intactas, sin quitar funciones.

Ideas adaptadas sin copiar assets: media de equipo 40–99 y eslabón
flojo (FIFA/FC Ultimate Team), barra de momento del partido
(retransmisión deportiva / Darts Club), camino de ligas con paradas
(Clash Royale), tarjeta de jugador en Perfil (Ultimate Team), pase en
carril horizontal con auto-scroll al nivel actual (FC Mobile), arte de
carta por conjunto y rareza con gemas (Clash Royale), cofres en
pedestal con balanceo (Clash Royale), rival con identidad propia
(Darts Club) y música de menú + ambiente de estadio generado
(identidad sonora de los juegos móviles top).

- **Media de equipo** (`deckRating`): 40–99 en escala logarítmica,
  nivel Barro→Leyenda, señala la parte más floja con consejo. Chip en
  Inicio y tarjeta de jugador en Perfil con atleta, récord, equipo y
  sinergia.
- **Momento del partido** (`matchMomentum`): barra TÚ/RIVAL bajo el
  marcador con quién manda, por cuánto y qué se juega en el siguiente
  tiro; borde dorado en tiro decisivo.
- **Camino de ligas** (`leagueJourney`): las 8 ligas como paradas con
  estado, trofeos que faltan, rango de rival y premio.
- **Atleta con cara** (ojo, ceja, nariz, boca) y dorsal; **rival con
  identidad propia** (`rivalLook`): piel, pelo, físico y equipación
  estables por nombre, en Inicio y en el VS, sin tinte rojo.
- **Cartas**: motivo de conjunto (viento, forja, campeones, olimpo,
  leyendas, origen) y gemas de rareza en el arte; brillo en épica+.
- **Pase en carril horizontal** con snap y desplazamiento automático
  al siguiente nivel; cobrar todo sigue en un toque.
- **Cofres en pedestal** con sombra y balanceo idle.
- **Música de menú** generada (marimba pentatónica + bajo) y murmullo
  de estadio en el partido; arranca con el primer toque y respeta
  sonido, pestaña oculta y modo tranquilo.
- **Jabalina más grande en vuelo** (reserva 2D) y público con más
  cuerpo y bufandas.
- ¡JUGAR! pegajoso sobre la barra inferior al hacer scroll en Inicio.

Marca «Javelin Forge v6.1 · 12 dic 2026», caché
`javelin-forge-v6-1`, copia de seguridad v6.1 con copias antiguas
importables.

## v6.2 · Caza de fallos de las auditorías (12 dic 2026)

Tres auditorías de solo lectura (jugabilidad, fallos, rendimiento/
accesibilidad) y arreglo de lo grave confirmado, sin tocar curva,
viento ni guardado compatible:

- Un vuelo abandonado ya no se inyecta en el partido siguiente
  (token en vuelo, rival y animación).
- Confirmar abandono pausa de verdad: aguja, secciones y ruleta no
  avanzan mientras dudas, y sus relojes se desplazan al volver.
- El foco entra en el partido y el fondo queda `inert`: Enter no
  reinicia desde ¡JUGAR! ni Tab se escapa a controles tapados.
- Tocar durante el VS no arranca la carrera a ciegas.
- La ruleta ya no se puede fijar en su 20° de nacimiento antes de
  que la aguja arranque.
- Deslizar hacia abajo en la suelta puntúa peor que tocar.
- Cerrar un sobre con Escape mata sus temporizadores (sin sonido,
  vibración ni confeti con el modal cerrado).
- Dos pestañas ya no se sobrescriben el progreso: la que recibe un
  guardado más nuevo lo adopta (en partido, al salir), y si guardar
  falla se avisa para hacer copia.
- Saneado: `missions` reconstruido campo a campo (una copia corrupta
  ya no rompe el arranque), división coherente con trofeos siempre
  sin bajar a nadie, techos numéricos contra infinitos.
- Accesibilidad: zoom desbloqueado, texto tinta sobre botones verdes
  (contraste), objetivos táctiles mínimos de 44 px en cabecera y
  Abandonar.

Marca «Javelin Forge v6.2 · 12 dic 2026», caché
`javelin-forge-v6-2`, copia v6.2 con copias antiguas importables.
Pendiente conocido de las auditorías: `renderAll` repinta las 6
vistas (rendimiento en gama baja), cadencia objetivo en frente/cruce
y periodo de cobro del pase/reto si cruza medianoche.

## v6.3 · Lobby, volumen, cartas y pendientes de auditoría (12 dic 2026)

Víctor: «Sigue metiéndole caña». Rama local `mejora-v6.0`, sin push
ni fusionar. Guardado compatible, curva larga y viento corregido
intactos, sin quitar funciones.

Ideas adaptadas sin copiar assets: lobby con escenario y rival
enfrente (Clash Royale), cadencia objetivo con campana (juegos de
ritmo), escenario de conjunto en el arte de carta (Clash Royale /
Ultimate Team) y música con dos frases que se responden.

- **Lobby**: escenario más alto con atleta protagonista grande, foco
  de luz, rival espejado enfrente con su identidad y celebración al
  caer la jabalina; plan táctico, parte de competición y hoja de
  ruta en desplegables (nada se esconde, deja de ocupar media
  pantalla); modos, ejercicios y estadios en carriles horizontales;
  ¡JUGAR! único botón grande con premio y trofeos en el propio
  botón, sin flotar sobre el contenido; reto/evento degradados a
  botón fantasma.
- **Atleta con volumen**: miembros cónicos con contorno, vientre
  muscular y luz, torso poligonal con sombra, pantalón con
  perneras, cuello y cabeza con luz. Vale para Inicio, VS, avatar,
  vestuario y perfil. El rival del partido 3D ya usa su identidad
  (`rivalLook`): piel, físico, camiseta, faja, codera, guante y
  zapatillas coherentes con el lobby y el VS.
- **Cartas distinguibles**: color propio en las 10 partes (antes
  solo 3), escenario de conjunto a sangre completa en el arte
  (viento, forja con brasas, campeones, olimpo con columnas,
  leyendas, origen), variante por carta (bandas/accesorio), marco
  que escala con la rareza, arte más grande, sin estrellas
  duplicadas y bloqueadas que se desean (menos gris).
- **Cadencia objetivo** (`cadenceQuality`): frente ~230 ms y cruce
  ~280 ms entre toques; machacar a 80 ms puntúa peor que correr con
  ritmo, y el medidor lo dice («demasiado rápido / cadencia buena /
  demasiado lento»).
- **Periodo anclado**: reto a su día y evento a su semana aunque el
  partido cruce medianoche o el lunes; misiones semanales del pase
  completadas sin cobrar se cobran solas al cambiar de semana
  (`settlePassWeek`); con la app abierta, el cambio de día pone al
  día racha, pase, reto, misiones y cofre sin reiniciar.
- **Rendimiento**: `renderAll` repinta solo la vista visible y marca
  las demás; al abrirlas se pintan frescas. Cartera e insignia del
  pase siempre al día.
- **Música**: dos frases que se responden, silencios y colchón de
  acorde; respeta sonido, pestaña oculta y modo tranquilo.

Marca «Javelin Forge v6.3 · 12 dic 2026», caché
`javelin-forge-v6-3`, copia v6.3 con copias antiguas importables.

## v6.4 · Cartas limpio con subpestañas y 360° (12 dic 2026)

Víctor: en Cartas había «demasiada información muy junta y no se
entendía nada»; pidió hacerlo como Clash Royale manteniendo vista
de la jabalina y del personaje, en dos subpestañas, con vista de
360° para girar ambas según se les equipa cosas.

- **Dos subpestañas**: Jabalina (punta, asta, encordado, cola) y
  Personaje (camiseta, faja, codera, guante, botas, zapatillas).
  Cada una con su escenario protagonista, sus partes equipadas en
  pastillas tocables (filtran la rejilla) y solo sus cartas.
- **360° arrastrable** en ambas: la jabalina gira escorzándose con
  cada parte en su color; el personaje gira, se espeja y de
  espaldas enseña el dorsal. Deslizador accesible con grados.
- **Cartas limpias**: arte, nombre, parte/nivel, potencia y
  barrita de copias con mejora en verde. Rareza, conjunto, stats y
  comparación viven en la ficha al tocar, como en Clash Royale.
- Buscar/filtrar, colección/álbum y planes/equipaciones en
  acordeones cerrados: todo sigue, nada amontona.
- Arreglo cazado en capturas: la semilla del rival usaba
  desplazamiento con signo y a veces su identidad salía sin colores,
  dejando el lobby en blanco; ahora siempre tiene identidad.

Marca «Javelin Forge v6.4 · 12 dic 2026», caché
`javelin-forge-v6-4`, copia v6.4 con copias antiguas importables.
- Auditoría posterior aplicada: `renderPass` liquida la semana en
  vez de resetearla; liquidar semana antes de cobrar el pase viejo
  al cambiar de mes (y arrastrar la semana si es la misma); comprar
  premium/cobrar pase comprueban el mes antes; la racha no se pierde
  si medianoche cae en pleno partido; misiones diarias completadas
  sin cobrar se cobran solas al día siguiente; cadencia multiplicada
  por ritmo (intervalos erráticos ya no puntúan alto); murmullo de
  partido respeta el modo tranquilo y la música no arranca sin gesto.


## v6.5 · Proporciones, 360° con perspectiva y lobby que manda (12 dic 2026)

Víctor: «Sigue metiéndole caña» y regla nueva: no parar a preguntar
si seguir o subir; seguir iterando hasta no saber dónde meter más
caña con sentido. Rama local `mejora-v6.0`, sin push ni fusionar.
Guardado compatible, curva larga y viento corregido intactos.

- **Proporciones**: cadera más baja y torso más largo en la zancada
  (`gaitPose`), cabeza menor, hombros/pecho con volumen y miembros
  más gruesos en `drawAthlete`: lanzador, no muñeco de piernas largas.
- **Jabalina 360° con proyección 3D real**: cada punto del eje se
  proyecta con perspectiva; la punta crece al apuntar a cámara (con
  disco y brillo) y la cola mengua, y al revés. Plataforma giratoria
  con marcas que rotan, rótulo de vista y brillo de rareza viajero.
- **Personaje 360°**: perfil en pose de cruce sin aplastarse
  (`spinPose` en core, ancho mínimo 0,54), sombra lateral radial sin
  borde duro, dorsal de espaldas. Ambos giros con **inercia** al
  soltar, imán suave a 0/90/180/270, teclado ←/→ y deslizador.
- **Inicio**: información del rival dentro del desplegable, héroe
  compacto, ¡JUGAR! visible sin scroll en móvil y toast arriba sin
  tapar contenido.
- **Cartas**: objeto protagonista sobre pedestal con rayos de
  rareza, pareja de calzado, guante agarrando el asta y ficha como
  escaparate con marco de rareza y acciones fijas.
- **Partido/sonido**: `crowdReaction` pura — la grada estalla si
  bates tu récord o el decisivo aunque sean 52 m, silencio en nulo;
  música con percusión suave y respuesta cada dos vueltas.
- Accesibilidad/rendimiento: foco visible, 360° con teclado,
  rejilla con `content-visibility`.

Marca «Javelin Forge v6.5 · 12 dic 2026», caché `javelin-forge-v6-5`,
copia v6.5 con copias antiguas importables.


## v6.6 · Caza de fallos de la auditoría (12 dic 2026)

Auditoría de solo lectura aplicada sin tocar curva, guardado ni
viento: foco seguro en modales (nunca el «Sí» destructivo), cerrar
un sobre por Escape/fondo repinta Cofres, el héroe de Inicio se
para en partido y en modo tranquilo, la actualización del service
worker ya no recarga en mitad de un partido o un sobre, título
equipado visible en la tarjeta de jugador, wake lock durante el
partido, modo tranquilo apaga animaciones CSS y ruleta en azul/
naranja con colores seguros. Marca «Javelin Forge v6.6 · 12 dic
2026», caché `javelin-forge-v6-6`, copia v6.6 importable con las
antiguas.


## v7.0 · Cuerpo sólido, mecánicas con ritmo y vuelo largo (12 dic 2026)

Víctor: los objetos no pueden ser hojas de papel, la persona debe
parecer real con cuerpo por los 360°, las mecánicas de lanzamiento
eran «bastante meh» y el vuelo debe durar más para impresionar.

- **Cuerpo sólido 360°** (`drawBody360` + `JF.bodyVolume`): torso y
  cadera como anillos elípticos con anchura y profundidad reales,
  muslos/gemelos/brazos/cuello como cilindros cónicos con luz,
  cabeza esférica con cara, orejas, nariz y pelo (corto, cresta en
  plano sagital, coleta, rapado) que giran con el cuerpo, dorsal
  delante y detrás, faja con hebilla, codera, guante, pantalón con
  perneras y zapatillas con suela. Todo ordenado por profundidad:
  de perfil hay pecho, vientre, glúteo y muslo. También en VS y
  tarjeta de jugador en tres cuartos.
- **Jabalina cilíndrica 360°**: tubos cónicos con luz cilíndrica,
  sección circular en el extremo cercano, encordado como anillos,
  punta cónica con facetas y aletas en dos planos. Al apuntar a
  cámara se ve la sección, no un globo.
- **Mecánicas**: ritmo toque a toque (`JF.tapBeat`) con
  perfecto/bien/pronto/tarde, combo, tono creciente y metrónomo
  visual; mismo lado en el cruce rompe el combo con aviso; bloqueo
  con riesgo legible (`JF.blockFeedback`: seguro/clavado/al límite)
  y tensión en el medidor; suelta por trayectoria
  (`JF.releaseQuality`: velocidad punta, rectitud real del camino y
  latigazo al final) con lectura en vivo del gesto y carga de
  Espacio con punto dulce en teclado. Calidad numérica y equilibrio
  intactos: buen tiro inicial y techo como antes.
- **Vuelo largo** (`JF.flightPresentation` + `JF.flightTimeWarp`):
  unos 3,5 s a 45 m y 4,5 s a 85 m (antes ~1,6 s), salida
  explosiva, suspensión en el ápice, contador en vivo, hitos con
  mensaje, jabalina protagonista con estela larga, cámara de crucero
  más cerca y clavada en cámara lenta en tiros grandes. Watchdog y
  red del rival ajustados al nuevo reloj.

Marca «Javelin Forge v7.0 · 12 dic 2026», caché `javelin-forge-v7-0`,
copia v7.0 con copias antiguas importables. Guardado compatible,
curva larga y viento corregido intactos.


## v7.1 · Skin coherente, jabalina entera y mecánicas con referencias (12 dic 2026)

Víctor: el personaje estaba «un poco como mal hecho, las cosas se
unen y se separan, según vas girando van desapareciendo cosas»;
quiere algo como una skin de Fortnite o un jugador de FIFA. Además
a la jabalina en vuelo a veces le desaparecía un cacho, y las
mecánicas seguían «meh»: coger otros videojuegos de referencia.
Rama local `mejora-v7.1`, sin push ni fusionar. Guardado compatible,
curva larga y viento corregido intactos.

- **Skin coherente 360°**: el torso/cadera solo pinta caras que
  miran a cámara (antes las traseras asomaban y desaparecían),
  costuras selladas, articulaciones soldadas (cadera, hombros,
  trapecios, mandíbula), zapatillas sólidas de una pieza en vez de
  caras laterales que se cruzaban, y cara/dorsal/hebilla con
  visibilidad continua (`faceAlpha`/`backAlpha` en `bodyVolume`):
  nada aparece o desaparece de golpe en un ángulo umbral. Sombra
  de contacto para que pise el suelo. Jabalina 360° con orden por
  profundidad continuo y secciones con alfa continuo.
- **Jabalina entera en vuelo**: causa encontrada — faltaba el tramo
  del asta entre el encordado y la punta, y `line3` borraba el
  segmento entero si un extremo cruzaba el plano cercano de la
  cámara. Ahora tramos solapados cola→punta
  (`JF.flightJavelinSegments`, cobertura comprobada en Node),
  recorte contra el plano cercano (`JF.nearClipSegment`), colores
  equipados, flexión continua y luz sobre el asta.
- **Mecánicas con referencias**: rejilla de pulso como Rhythm
  Heaven/Guitar Hero (`JF.beatGrid`: el toque se juzga contra el
  pulso de la sección), cadena de flujo entre secciones como el
  timed finishing de FIFA / medidores de NBA 2K (`JF.flowChain`,
  celebración sin tocar potencia ni curva), guía de suelta en vivo
  con estela del dedo como Wii Sports/Golf Clash
  (`JF.releaseGuide`) y hitstop breve en los momentos perfectos.

Marca «Javelin Forge v7.1 · 12 dic 2026», caché
`javelin-forge-v7-1`, copia v7.1 con copias antiguas importables.

## v7.2 · Personaje como jugador de FIFA (12 dic 2026)

Víctor, viendo las imágenes de la v7.1: «no veo el personaje muy
como los del FIFA, venga va esfuérzate un poco mas». Rama local
`mejora-v7.1`, sin push ni fusionar. Guardado compatible, curva
larga y viento corregido intactos.

- **Visor vertical de carta**: el lienzo del personaje en Cartas
  pasa de panorámico (900×420, personaje pequeño) a vertical
  720×820 con estudio oscuro, foco, pedestal dorado y el personaje
  ocupando casi todo el alto, como la presentación de una skin.
  VS (340×380 por lado) y tarjeta de jugador de Perfil también
  crecen; el rival usa el mismo render con su identidad.
- **Anatomía de atleta adulto**: cabeza pequeña en proporción,
  hombros anchos, pecho con pectorales, cintura atlética, muslos
  y gemelos con vientre muscular, brazos con deltoides/bíceps/
  antebrazo, puños con dedos, cuello grueso y trapecios.
- **Cara y pelo**: ojos con blanco/iris/brillo, cejas, nariz,
  boca, mejillas, orejas y mandíbula; pelo corto con tupé barrido
  y mechones, cresta y coleta con volumen.
- **Kit de verdad**: camiseta con cuello en V, escudo, franja,
  dorsal centrado con contorno y paneles laterales; pantalón con
  dobladillo, calcetines altos con franja, faja fina con hebilla,
  codera, guante y zapatillas de clavos con suela y cordones.
  Pose de presentación con la jabalina en diagonal agarrada por
  el encordado y luz de estudio con contorno luminoso.
- El atleta 2D de Inicio/partido también engorda (miembros y
  torso) y la cabeza se reduce.

Marca «Javelin Forge v7.2 · 12 dic 2026», caché
`javelin-forge-v7-2`, copia v7.2 con copias antiguas importables.

## v7.3 · El cuerpo es uno: malla única con la ropa pintada (12 dic 2026)

Víctor, viendo la v7.2: «Algo mejor pero esq en la foto le sigue
desapareciendo la ropa y sigue yendo por secciones, quiero que el
cuerpo sea uno, esfuérzate». Rama local `mejora-v7.1`, sin push ni
fusionar. Guardado compatible, curva larga y viento corregido
intactos, sin quitar funciones.

- **Una sola malla** (`JF.bodyMesh` en core.js): vértices compartidos
  entre anillos vecinos y caras pequeñas con normal propia. Tronco y
  cabeza son un único tubo continuo (cadera → cintura → pecho →
  cuello → cabeza); brazos y piernas son tubos que nacen dentro del
  tronco y comparten la misma lista de vértices y caras; la jabalina
  agarrada entra en la misma pasada de pintado.
- **La ropa es la superficie**: camiseta, franja, escudo, dorsal
  (mapa de bits 5x7 pintado en pecho y espalda), faja con hebilla,
  pantalón con dobladillo, calcetines, zapatillas con suela y
  cordones, manga con puño, codera, guante, pelo y rasgos de la cara
  son zonas de color de la malla, no piezas encima de la piel. La
  faja, el dobladillo y el puño son pequeños bultos del propio
  perfil. Pectorales, glúteos, nariz, orejas, tupé y cresta son
  volumen esculpido en los vértices, sin costuras.
- **Nada desaparece al girar**: el render descarta las caras que
  miran hacia dentro, ordena el resto por profundidad y rellena con
  luz según la normal, sin contornos por pieza. Verificado girando
  cada 5° contando píxeles por zona con colores planos: camiseta,
  pantalón, piel, pelo, calcetín y dorsal nunca llegan a cero y el
  salto máximo entre ángulos vecinos es pequeño (la zona se escorza
  y se oculta tras el cuerpo, como una skin de verdad).
- Se mantienen proporciones de atleta, kit, dorsal, pose, visor
  vertical grande, rival con la misma malla e identidad, mecánicas
  y jabalina entera en vuelo.

Marca «Javelin Forge v7.3 · 12 dic 2026», caché
`javelin-forge-v7-3`, copia v7.3 con copias antiguas importables.

## v7.4 · Cuerpo bueno en competición, equipación visible, Inicio simple

Víctor: «en competición también ponme el cuerpo bueno, también
quiero que se vean los objetos que le voy poniendo al personaje, que
por ejemplo la faja no se ve y sigue habiendo muchas cosas raras
sobretodo en la de inicio q el usuario no va a saber que es, quiero
que lo hagas más simple y atractivo para el ojo humano, te vuelvo a
decir que copies de otros videojuegos famosos».

- **Competición con la malla única**: `drawAthlete3D` ya no dibuja
  piezas; calcula las articulaciones de la zancada y deforma la
  misma malla de la v7.3 con pesos de piel suaves por vértice
  (cadera, pecho, cabeza, rodillas, pies, codos y manos), detalle
  ligero (3.568 caras frente a 14.064) y caché de mallas. Tú y el
  rival, en carrera, cruces, bloqueo, altura, suelta y vuelo.
- **Equipación que se ve**: la faja no se veía porque la inicial era
  azul marino sobre pantalón azul marino; ahora es roja con ribetes
  dorados, hebilla grande y más alta. Codera inicial naranja y más
  ancha con ribetes, guante amarillo que empieza antes, botas rojas
  y zapatillas con menos franja blanca para que mande su color. La
  camiseta equipada manda en el torso y el color del vestuario pasa
  a acento (franja y pantalón), no la tapa. Verificado equipando
  piezas distintas: se ven en Cartas (Jabalina y Personaje), Inicio,
  VS y competición, incluidas las partes de la jabalina.
- **Inicio tipo lobby de Clash Royale/Fortnite**: tú protagonista y
  tu rival enfrente con el cuerpo bueno (prerenderizados por
  equipación, cada fotograma solo se pegan), Récord/Media/Victorias
  en pastillas, rival con avatar de malla buena, modo en chips,
  ¡JUGAR! enorme visible sin bajar en móvil, accesos rápidos Cofre
  gratis / Mejorar equipo / Pase y todo lo demás (entrenador,
  estadio, objetivos, racha, reto, evento, misiones, equipo)
  ordenado en dos acordeones con nombre claro. Nada quitado.
- **Menos cosas raras**: el VS pasa de muro de texto a dos datos y el
  consejo de viento; en Cofres van primero los cofres y la letra
  pequeña de garantizadas después; la tarjeta de jugador de Perfil
  enseña el cuerpo grande sobre fondo de estudio.

Marca «Javelin Forge v7.4 · 12 dic 2026», caché
`javelin-forge-v7-4`, copia v7.4 con copias antiguas importables.
Guardado, curva larga y viento corregido intactos.

## v7.5 · El cuerpo de competición, rehecho (estaba raro)

Víctor, sobre la captura de competición de la v7.4: «O es la foto
que me has mandado o está muy raro el cuerpo». Era el cuerpo.
Mirando las capturas: se veía de espaldas/tres cuartos trasero con
el dorsal, la cabeza como bola sin cara, el brazo de lanzar
invisible en carrera y un pincho fino en cruces, la jabalina
atravesando el cuello, torso corto y ancho, cadera-pantalón como
una masa, la faja en diagonal arcoíris y piernas deformes (un
muslo enorme con gemelo finísimo, la otra pierna dentro del
pantalón).

Causas raíz, medidas en el código:

- `gaitPose` sin IK: la rodilla se calculaba a ojo y muslo/gemelo
  cambiaban de 0,35 a 0,75 m según el fotograma; amplitudes
  imposibles (pies a ±0,64 m en cruces, mano a 0,84 m del pecho).
- La deformación v7.4 por traslaciones hacia las articulaciones
  estiraba/encogía miembros en vez de girarlos como sólidos, y los
  pesos suaves creaban membrana entre tronco y brazo.
- Orientación y cámara: el lado de lanzar quedaba lejos de cámara,
  tapado por el tronco, y la cámara estaba 4,4 m detrás mirando
  hacia delante: se veía la espalda.

Arreglo de raíz:

- **Zancada IK** (`gaitPose` en `core.js`): dos huesos con polo,
  muslo/gemelo 0,47/0,47 m y brazo 0,31/0,29 m fijos, pies primero
  y mezcla de pies antes de IK, amplitudes dentro del alcance,
  mano junto a la oreja de frente y atrás extendida al cruzar,
  libre apuntando al sector. Verificado en Node: longitudes
  constantes en todo el ciclo.
- **Malla posada, no deformada**: `bodyMesh` acepta articulaciones
  completas (codo/mano, rodilla/tobillo) y los tubos siguen la
  zancada IK con su radio; tronco con inclinación y giro de
  superficie; detalle `comp` ligero (1.476 caras) con caché de
  poses cuantizadas a 4 cm. Sin membranas ni miembros de goma.
- **Cámara lateral de retransmisión** y lado de lanzar hacia
  cámara: cara de perfil, codera naranja y guante amarillo
  visibles, jabalina agarrada sin atravesar la cabeza, faja
  horizontal, piernas con volumen. Tú y el rival, en las cinco
  fases, en móvil, apaisado y ordenador.
- Muslo algo menos falda (radios del tubo de pierna) y posturas de
  espera/bloqueo/vuelo dentro del alcance real.

Marca «Javelin Forge v7.5 · 12 dic 2026», caché
`javelin-forge-v7-5`, copia v7.5 con copias antiguas importables.
Guardado, curva larga y viento corregido intactos. Límite honesto:
sigue siendo pseudo-3D estilizado de baja poligonización con cara
sencilla y manos puño sin dedos; no es un modelo de FIFA/Fortnite,
pero ya se lee como un lanzador en todos los fotogramas.


## v7.6 · Guardar el progreso de la gente (12 dic 2026)

Víctor: «Nos olvidamos de lo más importante, habrá que guardar el
progreso de la gente de alguna manera no?». Tenía razón: el progreso
vivía solo en `localStorage` del dispositivo con una copia JSON
manual escondida al final de Perfil. Rama local `mejora-v7.6`, sin
push ni fusionar. Guardado compatible, curva larga y viento
corregido intactos, sin dinero real.

### Cómo se guarda ahora (sin cuentas ni claves)

- **La clave principal no cambia** (`javelinforge2`): actualizar el
  juego nunca borra el progreso. Cada guardado va en un sobre con
  fecha y huella (checksum) del contenido (`makeSaveEnvelope` /
  `parseSavedGame` en `core.js`); los guardados antiguos sin sobre
  siguen valiendo, se migran solos al primer guardado y antes su
  texto tal cual queda en la copia interna diaria.
- **Escritura verificada**: primero clave temporal, se lee y se
  comprueba, luego la principal y se vuelve a comprobar. Si algo
  falla a mitad, la principal anterior sigue intacta. Si el
  navegador va justo de espacio se suelta lo prescindible (temporal
  y navegación) y se reintenta; nunca se borran las copias internas
  para hacer sitio. Si aun así guardar falla, aviso claro en
  pantalla y estado en rojo en Perfil, no silencio.
- **Tres copias internas rotativas** (`javelinforge2_backup_recent`,
  `_hourly`, `_daily`): la reciente se refresca si tiene más de un
  minuto, la horaria si pasa de una hora y la diaria si pasa de un
  día, para que un mal guardado de hoy no pise la copia de ayer. Al
  arrancar, si la principal está corrupta (JSON roto o huella que no
  cuadra) se recupera la copia interna válida más nueva
  (`chooseSavedGame`) y se avisa: «hemos recuperado tu progreso de
  la copia interna». Antes de importar una copia, el progreso
  actual queda en la copia interna reciente; reiniciar a propósito
  sí borra las copias internas, para que no resuciten lo borrado.
- **Guardado automático frecuente**: al jugar (como antes), cada
  30 segundos con la app visible y al ocultar/cerrar
  (`visibilitychange`, `pagehide`, `beforeunload`). Se pide además
  almacenamiento persistente al navegador
  (`navigator.storage.persist()`) para que no borre los datos por
  falta de espacio; si dice que no, todo funciona igual.
- **Arreglo cazado al probar**: `sanitizeState` usaba
  `DIVISIONS[i].trophies` (el premio por victoria, 10–34) como
  umbral de liga, así que al recargar con 34+ trofeos subía a
  Olimpo y a 3.700 trofeos. Ahora usa los umbrales de verdad
  (`DIVISION_TROPHIES` vía `divisionForTrophies`): 500 trofeos =
  Liga de Plata, como manda la curva. Ojo: a quien ya le hubiera
  pasado en la v7.5 no se le puede deshacer desde el código.

### Copia en un archivo, fácil de verdad

- Tarjeta nueva arriba en Perfil: **«Tu progreso y copia de
  seguridad»**, con explicación en lenguaje llano de dónde se guarda
  hoy, que aún no hay cuenta ni nube, cuándo se guardó por última
  vez, cuándo fue la última copia en archivo y los pasos para
  cambiar de móvil (guardar archivo → en el nuevo, restaurar).
- Botones grandes: «Guardar copia en un archivo» (en el móvil usa
  compartir si se puede —Drive, correo, WhatsApp contigo mismo— y
  si no descarga `javelin-forge-copia-AAAA-MM-DD.json`) y «Restaurar
  copia desde un archivo». Restaurar enseña un resumen de lo que
  tienes ahora y de lo que hay en el archivo (trofeos, liga,
  partidos, cartas, récord), avisa si la copia tiene menos progreso
  y pide confirmación: nunca pisa sin confirmar.
- Recordatorio amable: solo con progreso que duela perder y como
  mucho una vez cada dos semanas si nunca exportó, o si la última
  copia en archivo tiene más de un mes (`shouldRemindBackup`).
- La copia exportada lleva fecha y huella; las copias antiguas
  (v7.5 y anteriores, con o sin sobre) siguen importando.

### Guardado en la nube: preparado, desactivado y seguro

Diseño elegido, como las demás apps de Víctor: **cuenta con Google
(Firebase Auth) + Firestore**, un documento por jugador en la
colección `javelin_forge_users` (documento = uid, campo `data` con
el mismo estado de siempre y `updatedAt`). En el código ya están
`cloudSaveStatus(config)` y `mergeCloudStates(local, nube)` en
`core.js` (gana el guardado con más progreso y, a igualdad, el más
nuevo; nunca se baja a nadie) y el hueco `JF_CLOUD_CONFIG = null`
en `game.js`. **Sin configuración no se carga ningún SDK, no se
pide cuenta y el juego funciona igual en local**; no se ha inventado
ninguna clave ni se han usado las de sus otras apps.

Pasos exactos para Víctor cuando quiera activarlo (unos 10 minutos):

1. Entra en https://console.firebase.google.com con tu cuenta de
   Google y pulsa «Crear un proyecto». Nombre sugerido:
   `javelin-forge`. Google Analytics se puede desactivar.
2. En el menú, **Authentication** → «Comenzar» → pestaña «Sign-in
   method» → **Google** → activar, elige tu correo de asistencia y
   guarda.
3. En **Authentication → Settings → Authorized domains**, añade
   `vviictorr.github.io` (y deja `localhost` para pruebas).
4. En el menú, **Firestore Database** → «Crear base de datos» →
   modo de producción → ubicación europea (p. ej. `eur3` o
   `europe-west`). En la pestaña **Reglas**, pega esto y publica:

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /javelin_forge_users/{uid} {
         allow read, write: if request.auth != null && request.auth.uid == uid;
       }
     }
   }
   ```

   Así cada jugador solo puede leer y escribir su propio progreso.
5. En ⚙ **Configuración del proyecto** → «Tus apps» → icono web
   `</>` → registra la app (apodo `Javelin Forge`, sin Hosting) y
   copia el objeto `firebaseConfig` que te enseña. Pégaselo a
   Faustino tal cual. No es una contraseña: es el identificador del
   proyecto; la seguridad la dan las reglas y los dominios
   autorizados. Aun así, no uses el de otra app tuya: proyecto
   nuevo para el juego.
6. Dile a Faustino «ya tengo la configuración» y pégasela.

Qué haría Faustino después, sin que Víctor toque código: poner la
configuración en `JF_CLOUD_CONFIG`, cargar el SDK de Firebase solo
si hay configuración y hay conexión (el juego sigue funcionando sin
conexión y desde el ZIP), botón «Guardar en la nube con Google» en
Perfil, al entrar descargar el documento y fusionarlo con
`mergeCloudStates` dejando el perdedor en la copia interna, subir
el progreso al guardar (con espera para no machacar la red), cola
sin conexión, cerrar sesión y borrar cuenta/datos, aviso de
privacidad en lenguaje llano, y prueba en dos dispositivos antes de
fusionar. Hasta entonces, la copia en un archivo es el seguro para
cambiar de móvil.

Marca «Javelin Forge v7.6 · 12 dic 2026», caché
`javelin-forge-v7-6`, copia v7.6 con copias antiguas importables.
