# Stardew Interactive

Una pequeña experiencia narrativa audiovisual interactiva inspirada en la calidez y la estética pixel art de Stardew Valley. Asier y Candela conversan en la plaza al atardecer; tres respuestas conducen a reacciones diferentes. No es un juego de exploración. El escenario utiliza un mapa proporcionado para el proyecto y personajes propios.

## Tecnologías

- HTML5, CSS3 y JavaScript con módulos ES.
- Vite para el desarrollo y la compilación.
- Sin backend ni motor de videojuegos. GSAP podría evaluarse en el futuro si hiciera falta.

## Instalación y ejecución

Se necesita Node.js 18 o superior y npm.

```sh
npm install
npm run dev
```

Abre la dirección local indicada por Vite. Para comprobar la compilación de producción, ejecuta `npm run build`; `npm run preview` permite previsualizarla.

## Estructura

```text
public/
  assets/          fondos, personajes, retratos, interfaz, animaciones y audio
  fonts/           tipografías
  js/              script del cursor pixelado
src/
  data/dialogues.js  datos y ramificaciones narrativas
  js/                entrada, diálogos, escenas, interacciones y estado
  styles/            estilos generales, diálogo, personajes y animaciones
index.html
vite.config.js
PROJECT_CONTEXT.md
```

Las carpetas de recursos contienen archivos `.keep` para conservar la estructura; no son recursos gráficos.

El cursor pixelado se carga desde `public/js/pixel-cursor.js` y utiliza la paleta `nogal-vivo` (una variante más oscura y saturada de `nogal`), configurada en la etiqueta de script de `index.html`.

## Conversaciones

Los nodos se definen en `src/data/dialogues.js`, identificados por una clave y un `id` iguales. Cada nodo incluye `character`, `portrait`, `scene` y `text`. Usa `next` para avanzar o `options` para ofrecer respuestas con `text` y `next`. Cada opción puede incluir `state` para actualizar variables narrativas. También puede definirse `state` en un nodo, aplicado al entrar en él. Las elecciones se registran en `state.decisions`; las variables, en `state.variables`.

El texto aparece progresivamente; un clic en la caja lo completa y el siguiente avanza. Las opciones aparecen al terminar el texto. Una acción `transition` con `next` conduce a un diálogo de otra escena mediante un fundido a negro; la interacción queda bloqueada hasta que termina. La acción `finish` muestra el cierre y permite reiniciar. Para nuevas acciones, añade explícitamente su comportamiento en `src/js/interactions.js`. Los identificadores de destino y escena deben existir. Con la preferencia de movimiento reducido, el texto aparece inmediatamente; el fundido entre escenas sigue activo.

## Escenarios y personajes

Coloca recursos propios o con licencia adecuada en la carpeta correspondiente de `public/assets/` y tipografías en `public/fonts/`. Los archivos de `public` se referencian desde la raíz, por ejemplo `/assets/backgrounds/claro.png`.

Para un escenario nuevo, añade su identificador, ruta de fondo y personajes en `src/js/scenes.js` y referencia el identificador desde los diálogos. Para un personaje, añade su definición y la ruta de su sprite (`sprite`) a la escena, registra sus archivos de retrato en `portraitFiles` dentro de `src/js/dialogue.js` y usa ese identificador como `portrait` en los diálogos. Las posiciones actuales son `left` y `right`. Opcionalmente, un diálogo puede definir `expression`; la tabla permite que los nombres reales de los archivos no sigan una plantilla fija.

Cada escena define también su imagen de interfaz (`hud.src`) y su descripción accesible (`hud.alt`). La plaza muestra las 4:30 p. m. y el bosque las 8:00 p. m.

Asier y Candela utilizan sprites sombreados con sombra en el suelo y disponen de las expresiones `feliz` e `incomodo` además del retrato neutral. Las ramas de la plaza y las respuestas del bosque utilizan las expresiones según el tono de cada intervención.

La reproducción de audio queda como posible ampliación.

## Recursos y licencias

- Los fondos `public/assets/backgrounds/mapa.webp` y `public/assets/backgrounds/mapa bonito.webp` fueron proporcionados para el proyecto. El fondo anterior `public/assets/backgrounds/plaza-pixel.png` es una composición original que incorpora elementos de [16x16 Puny World Tileset](https://opengameart.org/content/16x16-puny-world-tileset), de Shade, publicado bajo [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
- La fuente principal `public/fonts/stardew-valley-es-tilde-realmente-corregida.otf` fue proporcionada para el proyecto e incluye tildes y eñes; comprueba su licencia antes de distribuirla. Los símbolos que no incluye usan la fuente de reserva.
- La fuente de reserva [Public Pixel](https://opengameart.org/content/public-pixel-font), de GGBotNet, se distribuye bajo CC0; su licencia está incluida en `public/fonts/public-pixel-license.txt`.
- Los sprites de cuerpo entero y los retratos con expresiones fueron proporcionados para el proyecto; los retratos neutrales y el fondo SVG anterior son originales del proyecto.
- Las imágenes de interfaz horaria fueron proporcionadas para el proyecto; comprueba su licencia antes de distribuirlas.
