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
- `src/js/scenes.js`: define y muestra escenarios y personajes.
- `src/js/interactions.js`: procesa avance, elección y acciones.
- `src/js/state.js`: escena y diálogo actuales, personajes activos, decisiones y variables.
- `src/data/dialogues.js`: nodos narrativos independientes de la interfaz.
- `src/styles/`: estilos generales, diálogos, personajes y animaciones separados.
- `public/assets/`: backgrounds, characters, portraits, ui, animations y audio; `public/fonts/`: fuentes.

## Sistema narrativo
- Nodos con `id`, `character`, `portrait`, `scene`, `text`, y opcionalmente `expression`, `emphasis`, `characters`, `next`, `options`, `state` y `actions`. `emphasis` marca un fragmento literal en cursiva; `characters` modifica la presencia, el nombre o el sprite de personajes de la escena.
- Opciones: `text`, `next` y `state` opcional. Las decisiones se registran y los cambios de estado actualizan variables.
- Acciones disponibles: `transition`, que cambia de escenario mediante un fundido y continúa en el diálogo indicado por `next`, y `finish`, seguida de un cierre con reinicio. Extender el manejador para acciones adicionales; destinos y escenas deben existir.
- Texto progresivo, completado por clic; inmediato con movimiento reducido. El fundido entre escenas permanece activo; el audio aún no está implementado.

## Estado inicial
- Plaza con mapa proporcionado para el proyecto; sprites de cuerpo entero proporcionados para Asier y Candela y retratos originales.
- Conversación en la plaza con Billy, transición al bosque con Dimitri disfrazado de Ghostface y tres respuestas a la invitación de Asier, cada una con su propio cierre y reinicio. Los nombres e imágenes de los personajes secundarios están en `src/data/characters.js`.
- Tipografía principal Stardew Valley ES proporcionada para el proyecto y Public Pixel (GGBotNet, CC0) como reserva; sin audio. Fuentes y licencias documentadas en README.
