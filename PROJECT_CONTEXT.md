# Contexto del proyecto

## Objetivo y experiencia
- Experiencia audiovisual narrativa breve, controlada por clics, con conversaciones, respuestas, reacciones y cambios de escena.
- Inspiración visual: calidez rural y pixel art de Stardew Valley; usar únicamente recursos propios o con licencia adecuada.

## Alcance
- Previsto: diálogos ramificados, acciones y variables narrativas; escenarios, personajes, retratos, animaciones y audio.
- Excluido: movimiento libre o por teclado, exploración, colisiones, físicas y mecánicas de motor de videojuegos.
- Sin backend ni base de datos.

## Stack y criterios
- HTML5, CSS3, JavaScript ES6+ y Vite. Sin frameworks, TypeScript ni motores de juegos.
- GSAP solo si una necesidad futura lo justifica.
- Modularidad sencilla, datos separados de presentación, accesibilidad y respeto de movimiento reducido.
- Evitar dependencias y funcionalidades innecesarias.

## Arquitectura
- `index.html`: estructura de la escena y puntos de montaje.
- `src/js/main.js`: inicializa interacciones y primer diálogo.
- `src/js/dialogue.js`: presenta nombre, retrato, texto y controles.
- `src/js/scenes.js`: define y muestra escenarios y personajes; resalta al hablante.
- `src/js/interactions.js`: procesa avance, elección y acciones.
- `src/js/state.js`: escena y diálogo actuales, personajes activos, decisiones y variables.
- `src/data/dialogues.js`: nodos narrativos independientes de la interfaz.
- `src/styles/`: estilos generales, diálogos, personajes y animaciones separados.
- `public/assets/`: backgrounds, characters, portraits, ui, animations y audio; `public/fonts/`: fuentes.

## Sistema narrativo
- Nodos con `id`, `character`, `portrait`, `scene`, `text`, y opcionalmente `expression`, `next`, `options`, `state` y `actions`.
- Opciones: `text`, `next` y `state` opcional. Las decisiones se registran y los cambios de estado actualizan variables.
- Acción disponible: `finish`, seguida de un cierre con reinicio. Extender el manejador para acciones adicionales; destinos y escenas deben existir.
- Texto progresivo, completado por clic; inmediato con movimiento reducido. Transiciones entre escenarios y audio aún no implementados.

## Estado inicial
- Plaza al atardecer con composición propia a partir de Puny World Tileset (Shade, CC0); sprites de cuerpo entero proporcionados para Alex y Robin y retratos originales.
- Introducción, tres ramificaciones, cierre común y reinicio.
- Tipografía Public Pixel (GGBotNet, CC0) local; sin audio. Fuentes y licencias documentadas en README.
