# Stardew Interactive

Una pequeña experiencia narrativa audiovisual interactiva inspirada en la calidez y la estética pixel art de Stardew Valley. Asier y Candela conversan en la plaza y el bosque; una invitación termina en tres posibles respuestas. No es un juego de exploración. El escenario utiliza mapas proporcionados para el proyecto y personajes propios.

## TecnologÃ­as

- HTML5, CSS3 y JavaScript con mÃ³dulos ES.
- Vite para el desarrollo y la compilaciÃ³n.
- Sin backend ni motor de videojuegos. GSAP podrÃ­a evaluarse en el futuro si hiciera falta.

## InstalaciÃ³n y ejecuciÃ³n

Se necesita Node.js 18 o superior y npm.

```sh
npm install
npm run dev
```

Abre la direcciÃ³n local indicada por Vite. Para comprobar la compilaciÃ³n de producciÃ³n, ejecuta `npm run build`; `npm run preview` permite previsualizarla.

## Estructura

```text
public/
  assets/          fondos, personajes, retratos, interfaz, animaciones y audio
  fonts/           tipografÃ­as
  js/              script del cursor pixelado
src/
  data/dialogues.js  datos y ramificaciones narrativas
  js/                entrada, diÃ¡logos, escenas, interacciones y estado
  styles/            estilos generales, diÃ¡logo, personajes y animaciones
index.html
vite.config.js
PROJECT_CONTEXT.md
```

Las carpetas de recursos contienen archivos `.keep` para conservar la estructura; no son recursos grÃ¡ficos.

El cursor pixelado se carga desde `public/js/pixel-cursor.js` y utiliza la paleta `nogal-vivo` (una variante mÃ¡s oscura y saturada de `nogal`), configurada en la etiqueta de script de `index.html`.

## Conversaciones

Un nodo puede indicar en `emphasis` un fragmento literal de `text` para mostrarlo en cursiva y en `characters` una lista de cambios de personajes (`id` y, opcionalmente, `visible`, `name` o `sprite`). Los cambios permanecen hasta el siguiente cambio o escenario. Los nombres de Billy, Dimitri y su disfraz de Ghostface están juntos en `characterNames`, en `src/data/characters.js`; sus sprites y retratos están separados en `secondaryCharacterImages`. Los recursos pendientes de sustituir están marcados con `TODO: imagen propia`.

Los nodos se definen en `src/data/dialogues.js`, identificados por una clave y un `id` iguales. Cada nodo incluye `character`, `portrait`, `scene` y `text`. Usa `next` para avanzar o `options` para ofrecer respuestas con `text` y `next`. Cada opciÃ³n puede incluir `state` para actualizar variables narrativas. TambiÃ©n puede definirse `state` en un nodo, aplicado al entrar en Ã©l. Las elecciones se registran en `state.decisions`; las variables, en `state.variables`.

El texto aparece progresivamente; un clic en la caja lo completa y el siguiente avanza. Las opciones aparecen al terminar el texto. Una acciÃ³n `transition` con `next` conduce a un diÃ¡logo de otra escena mediante un fundido a negro; la interacciÃ³n queda bloqueada hasta que termina. La acciÃ³n `finish` muestra el cierre y permite reiniciar. Para nuevas acciones, aÃ±ade explÃ­citamente su comportamiento en `src/js/interactions.js`. Los identificadores de destino y escena deben existir. Con la preferencia de movimiento reducido, el texto aparece inmediatamente; el fundido entre escenas sigue activo.

## Escenarios y personajes

Coloca recursos propios o con licencia adecuada en la carpeta correspondiente de `public/assets/` y tipografÃ­as en `public/fonts/`. Los archivos de `public` se referencian desde la raÃ­z, por ejemplo `/assets/backgrounds/claro.png`.

Para un escenario nuevo, aÃ±ade su identificador, ruta de fondo y personajes en `src/js/scenes.js` y referencia el identificador desde los diÃ¡logos. Para un personaje, aÃ±ade su definiciÃ³n y la ruta de su sprite (`sprite`) a la escena, registra sus archivos de retrato en `portraitFiles` dentro de `src/js/dialogue.js` y usa ese identificador como `portrait` en los diÃ¡logos. Las posiciones actuales son `left` y `right`. Opcionalmente, un diÃ¡logo puede definir `expression`; la tabla permite que los nombres reales de los archivos no sigan una plantilla fija.

Cada escena define tambiÃ©n su imagen de interfaz (`hud.src`) y su descripciÃ³n accesible (`hud.alt`). La plaza muestra las 4:30 p. m. y el bosque las 8:00 p. m.

Asier y Candela utilizan sprites sombreados con sombra en el suelo y disponen de las expresiones `feliz`, `incomodo` y `sonrojado` además del retrato neutral. Asier también usa el sprite y el retrato disponibles con ramo; falta un retrato específico sonrojado con ramo.

La reproducciÃ³n de audio queda como posible ampliaciÃ³n.

## Recursos y licencias

- Los fondos `public/assets/backgrounds/mapa.webp` y `public/assets/backgrounds/mapa bonito.webp` fueron proporcionados para el proyecto, igual que `public/assets/backgrounds/stardew-fondo-atardecer-otono-3840x2160.avif`, que es el fondo de la pÃ¡gina (con una capa negra al 45 % y un desenfoque de 3 px en `body::before` de `src/styles/main.css`). El fondo anterior `public/assets/backgrounds/plaza-pixel.png` es una composiciÃ³n original que incorpora elementos de [16x16 Puny World Tileset](https://opengameart.org/content/16x16-puny-world-tileset), de Shade, publicado bajo [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
- La fuente principal `public/fonts/stardew-valley-es-tilde-realmente-corregida.otf` fue proporcionada para el proyecto e incluye tildes y eÃ±es; comprueba su licencia antes de distribuirla. Los sÃ­mbolos que no incluye usan la fuente de reserva.
- La fuente de reserva [Public Pixel](https://opengameart.org/content/public-pixel-font), de GGBotNet, se distribuye bajo CC0; su licencia estÃ¡ incluida en `public/fonts/public-pixel-license.txt`.
- Los sprites de cuerpo entero y los retratos con expresiones fueron proporcionados para el proyecto; los retratos neutrales y el fondo SVG anterior son originales del proyecto.
- Las imÃ¡genes de interfaz horaria fueron proporcionadas para el proyecto; comprueba su licencia antes de distribuirlas.
