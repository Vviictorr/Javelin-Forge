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
