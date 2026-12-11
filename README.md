# Javelin Forge

Juego de cartas y lanzamiento de jabalina con aspecto de videojuego de
móvil: arena azul, botón ¡JUGAR! enorme, pantalla VS contra tu rival,
cartas con marco grueso y cofres de sobres. Equipa una carta en cada parte
de tu equipo, gana partidos en 7 estadios, sube de liga y completa el pase
de temporada de cada mes.

## Cómo se juega

1. **Equipa tu equipo**: una carta en cada una de las 7 partes — punta, asta,
   encordado, cola, botas, guante y **zapatillas**. Las botas mandan en el
   bloqueo final; las zapatillas, en la carrera de aproximación, y cada tipo
   tiene su función: clavos de velocidad (potencia), suela de bloqueo
   (control), placa de carbono, zapatillas de pista mojada, mixtas y de
   talón reforzado.
2. **Juega partidos**: 3 lanzamientos contra un rival, gana el mejor tiro.
   Lanzar es habilidad en 3 fases: **potencia** (mantén y suelta en verde;
   pasarte arriesga falta de línea), **ángulo** (ideal 36–40°) y **suelta**
   (toca en el centro). Mira el viento y que la jabalina no caiga de cola.
3. **Elige estadio**: 7 zonas que se desbloquean por liga o por récord —
   pista de tierra del barrio, municipal, universitaria, costa (viento
   fuerte, premio +20 %), nacional, nocturno y olímpico (premio +30 %).
   Cada una se ve distinta y tiene su viento y su premio.
4. **Gana y mejora**: las victorias dan monedas y trofeos. Con las monedas
   abres sobres (Bronce, Plata, Oro y Olímpico) con **112 cartas** de cinco
   rarezas en 6 conjuntos. Equipar piezas del mismo conjunto da sinergia
   (+2 % a +10 %); completar un conjunto en el álbum paga monedas y una
   **Leyenda Dorada** (7 en total, una por parte, no salen en sobres).
   Las copias repetidas suben el nivel hasta 10 o se venden por
   **fragmentos** para fabricar la carta concreta que te falta.
5. **Sube de liga**: de Barro al Olimpo, con rivales con personalidad
   (constante, arriesgado, finalista, veterano, campeón). Tras el Olimpo
   sigue el **prestigio**: cada 500 trofeos extra, un nivel con premio.
   La colección nunca se borra.
6. **Pase de temporada**: cada mes, 30 niveles con recompensas por jugar
   (monedas, fragmentos, vales de sobre, cartas que te falten, Leyenda
   Dorada y títulos). La vía premium cuesta 3.000 monedas **del juego**,
   nunca dinero real, y cobra también lo ya ganado. Al cambiar de mes, lo
   ganado sin cobrar se cobra solo y se te enseña el resumen.
7. **Cada día**: reto diario, 3 misiones, sobre gratis, premio por racha de
   entrada y el evento semanal rotativo (+50 % de premio). En Inicio
   siempre ves tus próximos objetivos: liga, estadio, conjunto y pase.
8. **Piedad en los sobres**: épica garantizada tras 12 sobres sin ella,
   legendaria tras 40 y mítica tras 80. Sin sequías eternas.

Sin dinero real, nunca: todo se gana jugando.

## Ritmo de juego

Pensado para semanas y meses, no para una tarde. Estimación con simulación
de carrera completa (economía, sobres, mejoras y fabricación incluidos):

- **Liga del Olimpo**: unas 4–6 semanas jugando 5 partidos al día; unas
  6–7 semanas a 3 partidos al día.
- **Pase mensual**: se termina en unas 2 semanas a 5 partidos al día, unas
  3 semanas a 3 al día y unos 23 días a 2 al día. Cabe en el mes sin
  obligación de jugar a diario.
- **Colección**: la mayor parte (105 de 112) en unos 2–3 meses; completarla
  entera, con fabricación de lo que falta, en torno a 3–5 meses.
- Después quedan prestigio, récords, conjuntos, eventos y el pase de cada
  mes.

## Datos y app

- El progreso vive en tu dispositivo (`localStorage`, clave `javelinforge2`)
  y los guardados de versiones anteriores siguen valiendo.
- Copia de seguridad exportable/importable en JSON desde Perfil (acepta
  copias antiguas).
- Vibración opcional, respeto a `prefers-reduced-motion` y ayuda reabrible.
- Instalable como app (manifest standalone + service worker network-first).
  Funciona sin conexión tras la primera visita y abriendo `index.html`
  desde el ZIP.
- Sin cuentas, sin servidor, sin dependencias externas.

## Archivos

- `index.html` — estructura de pantallas y partido.
- `styles.css` — diseño.
- `core.js` — lógica pura (cartas, física, sobres, ligas, estadios, pase,
  fragmentos, copia), comprobable en Node.
- `game.js` — interfaz, canvas de los estadios, animación y sonido
  WebAudio generado.
- `manifest.json`, `icon.svg`, `sw.js` — instalación como app.
