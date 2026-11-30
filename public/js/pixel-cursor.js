/*!
 * PixelCursor v1.1
 * Cursor pixel-art de estilo granja acogedora, nítido en pantallas normales y retina.
 * Sin dependencias ni imágenes externas: los sprites se dibujan en el navegador.
 *
 * Uso rápido:
 *   <script src="pixel-cursor.js" defer></script>
 *
 * Opciones por atributos (todas opcionales):
 *   data-palette="nogal|cobre|bosque|invierno|ciruela"  paleta (nogal)
 *   data-scale="2"                                 tamaño del píxel  (2 → cursor de 32 px)
 *   data-particles="false"                         sin destellos al hacer clic
 *   data-manual                                    no arranca solo; llama a PixelCursor.init()
 *
 * API:
 *   const c = PixelCursor.init({ palette, scale, shadow, particles, pressed, autoDetect });
 *   c.setPalette('bosque');  c.destroy();
 *   PixelCursor.toPNG('pointer', { palette: 'nogal', scale: 4 })  → dataURL PNG
 *
 * En tu CSS puedes usar:  cursor: var(--pc-pointer);  (también --pc-default y --pc-text)
 * o las clases .pc-pointer, .pc-text y .pc-default.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.PixelCursor = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ------------------------------------------------------------------ *
   *  Sprites. Cada carácter es un píxel:
   *  o contorno · h brillo · l claro · m medio · d oscuro · . vacío
   *  hotspot = punto activo en celdas del sprite (admite decimales).
   * ------------------------------------------------------------------ */
  var SPRITES = {
    default: {
      hotspot: [0.5, 0.5],
      rows: [
        'oo',
        'ohoo',
        'odhhoo',
        'odmlhhoo',
        'odmmmlhhoo',
        'odmmmmmlhho',
        'odmmmmmmloo',
        'odmddmloo',
        'oddoomlho',
        'ooo..odlho',
        '......ooo'
      ]
    },
    pointer: {
      hotspot: [5, 0.5],
      rows: [
        '....oo',
        '...ohlo',
        '...ohmo',
        '...ohmooo',
        '...ohmohmooo',
        '...ohmohmohmo',
        '.ooohmdhmdhmo',
        'ohldmmmmmmmdo',
        'ohllmmmmmmmdo',
        '.oddmmmmmmddo',
        '..oommmmmmddo',
        '...oooooooooo',
        '...ohhllllmdo',
        '...oooooooooo'
      ]
    },
    text: {
      hotspot: [3.5, 7],
      rows: [
        'ooooooo',
        'ohllmdo',
        'ooolooo',
        '..olo',
        '..olo',
        '..olo',
        '..omo',
        '..omo',
        '..omo',
        '..omo',
        '..omo',
        'ooomooo',
        'ohlmmdo',
        'ooooooo'
      ]
    }
  };

  var PALETTES = {
    nogal:    { o: '#3a1a0e', h: '#d9a04e', l: '#b06a2e', m: '#8c4b1f', d: '#653015', s: '#00000052', fx: ['#ffe7a3', '#e8b25a', '#c98a3c'] },
    'nogal-vivo': { o: '#190603', h: '#51200f', l: '#42180c', m: '#331209', d: '#240b05', s: '#00000052', fx: ['#c4593c', '#b9593f', '#893129'] },
    cobre:    { o: '#2a1608', h: '#ffe08f', l: '#f7a843', m: '#d9692a', d: '#9a3d16', s: '#00000052', fx: ['#fff3c4', '#ffd36b', '#f7a843'] },
    bosque:   { o: '#18230e', h: '#eefaa8', l: '#a9d35b', m: '#6aa339', d: '#3b6a22', s: '#00000052', fx: ['#f6ffd0', '#c9eb7a', '#8fc64a'] },
    invierno: { o: '#18213a', h: '#ffffff', l: '#d2e9fa', m: '#8db8e0', d: '#4b74a6', s: '#00000052', fx: ['#ffffff', '#d2e9fa', '#9ccaf0'] },
    ciruela:  { o: '#22102a', h: '#ffd6f2', l: '#e78fd3', m: '#b24fa7', d: '#6c2870', s: '#00000052', fx: ['#fff0fa', '#ffbde9', '#e78fd3'] }
  };

  var DEFAULTS = {
    palette: 'nogal',
    scale: 2,          // tamaño de cada píxel en px CSS. 2 = cursor de 32 px (recomendado)
    shadow: true,      // sombra pixelada abajo-derecha
    particles: true,   // destellos al hacer clic (se desactivan solos con "reducir movimiento")
    pressed: true,     // el cursor se oscurece mientras mantienes el clic
    autoDetect: true   // respeta los cursor:pointer / cursor:text que ya tenga tu web
  };

  var STYLE_ID = 'pixel-cursor-style';
  var ROOT_CLASS = 'pc-on';
  var DOWN_CLASS = 'pc-down';
  var hasDOM = typeof document !== 'undefined';
  var active = null;

  /* ---------------------------- utilidades --------------------------- */

  function resolvePalette(p) {
    if (p && typeof p === 'object') return Object.assign({}, PALETTES.nogal, p);
    return PALETTES[p] || PALETTES.nogal;
  }

  function pressedPalette(p) {
    return Object.assign({}, p, { h: p.l, l: p.m, m: p.d });
  }

  function spriteSize(sprite, shadow) {
    var w = 0;
    for (var i = 0; i < sprite.rows.length; i++) w = Math.max(w, sprite.rows[i].length);
    var extra = shadow ? 1 : 0;
    return { w: w + extra, h: sprite.rows.length + extra };
  }

  // Dibuja un sprite en un canvas con píxeles cuadrados exactos (sin suavizado).
  function draw(sprite, pal, px, shadow) {
    var size = spriteSize(sprite, shadow);
    var cv = document.createElement('canvas');
    cv.width = size.w * px;
    cv.height = size.h * px;
    var ctx = cv.getContext('2d');
    var rows = sprite.rows;
    var filled = function (x, y) {
      return y >= 0 && y < rows.length && x >= 0 && x < rows[y].length && rows[y][x] !== '.';
    };
    if (shadow) {
      ctx.fillStyle = pal.s;
      for (var y = 0; y < rows.length; y++)
        for (var x = 0; x < rows[y].length; x++)
          if (filled(x, y) && !filled(x + 1, y + 1)) ctx.fillRect((x + 1) * px, (y + 1) * px, px, px);
    }
    for (var y2 = 0; y2 < rows.length; y2++) {
      for (var x2 = 0; x2 < rows[y2].length; x2++) {
        var ch = rows[y2][x2];
        if (ch === '.') continue;
        ctx.fillStyle = pal[ch];
        ctx.fillRect(x2 * px, y2 * px, px, px);
      }
    }
    return cv.toDataURL('image/png');
  }

  // Qué sintaxis de cursor entiende este navegador para servir varias resoluciones.
  var cursorFormat = (function () {
    var cached;
    return function () {
      if (cached) return cached;
      cached = 'url';
      if (hasDOM && window.CSS && CSS.supports) {
        var u = 'url("data:image/png;base64,AA==")';
        if (CSS.supports('cursor', 'image-set(' + u + ' 1x, ' + u + ' 2x) 1 1, auto')) cached = 'image-set';
        else if (CSS.supports('cursor', '-webkit-image-set(' + u + ' 1x, ' + u + ' 2x) 1 1, auto')) cached = '-webkit-image-set';
      }
      return cached;
    };
  })();

  function cursorValue(name, pal, opts, fallback) {
    var sprite = SPRITES[name];
    var s = opts.scale;
    var size = spriteSize(sprite, opts.shadow);
    var hx = Math.min(size.w * s - 1, Math.round(sprite.hotspot[0] * s));
    var hy = Math.min(size.h * s - 1, Math.round(sprite.hotspot[1] * s));
    var fmt = cursorFormat();
    if (fmt === 'url') {
      return 'url("' + draw(sprite, pal, s, opts.shadow) + '") ' + hx + ' ' + hy + ', ' + fallback;
    }
    // 1x, 2x y 3x: el pixel-art se escala con vecino más próximo → nítido en retina.
    var set = [1, 2, 3].map(function (r) {
      return 'url("' + draw(sprite, pal, s * r, opts.shadow) + '") ' + r + 'x';
    }).join(', ');
    return fmt + '(' + set + ') ' + hx + ' ' + hy + ', ' + fallback;
  }

  function buildCSS(opts) {
    var pal = resolvePalette(opts.palette);
    var down = pressedPalette(pal);
    var fb = { default: 'default', pointer: 'pointer', text: 'text' };
    var vars = function (p) {
      return Object.keys(SPRITES).map(function (n) {
        return '--pc-' + n + ':' + cursorValue(n, p, opts, fb[n]) + ';';
      }).join('');
    };

    var pointerSel = [
      'a[href]', 'area[href]', 'button', 'summary', 'label[for]', 'select',
      '[role="button"]', '[role="link"]', '[role="tab"]', '[role="menuitem"]',
      '[role="option"]', '[role="checkbox"]', '[role="switch"]', '[role="radio"]',
      'input[type="button"]', 'input[type="submit"]', 'input[type="reset"]',
      'input[type="checkbox"]', 'input[type="radio"]', 'input[type="file"]',
      'input[type="color"]', 'input[type="range"]', 'input[type="image"]'
    ].join(',');
    var textSel = [
      'input:not([type])', 'input[type="text"]', 'input[type="email"]', 'input[type="search"]',
      'input[type="url"]', 'input[type="tel"]', 'input[type="password"]', 'input[type="number"]',
      'textarea', '[contenteditable=""]', '[contenteditable="true"]'
    ].join(',');

    var R = 'html.' + ROOT_CLASS;
    return [
      ':root{' + vars(pal) + '}',
      opts.pressed ? R + '.' + DOWN_CLASS + '{' + vars(down) + '}' : '',
      // Base: todo hereda el cursor por defecto.
      R + ',' + R + ' body{cursor:var(--pc-default)}',
      // Especificidad cero (:where) para no pisar reglas propias de tu web.
      ':where(' + R + ') :where(' + pointerSel + '){cursor:var(--pc-pointer)}',
      ':where(' + R + ') :where(' + textSel + '){cursor:var(--pc-text)}',
      ':where(' + R + ') :where(:disabled,[aria-disabled="true"]){cursor:var(--pc-default)}',
      // Clases de utilidad y marcas de la autodetección.
      R + ' .pc-pointer,' + R + ' [data-pc="pointer"]{cursor:var(--pc-pointer)!important}',
      R + ' .pc-text,' + R + ' [data-pc="text"]{cursor:var(--pc-text)!important}',
      R + ' .pc-default,' + R + ' [data-pc="default"]{cursor:var(--pc-default)!important}',
      // Capa de destellos.
      '.pc-fx{position:fixed;inset:0;pointer-events:none;z-index:2147483647;overflow:hidden}',
      '.pc-fx i{position:absolute;display:block;image-rendering:pixelated}'
    ].join('\n');
  }

  /* ---------------------------- destellos ---------------------------- */

  function spawnSparkles(layer, x, y, pal, s) {
    var size = s * 2;
    var dirs = [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]];
    dirs.forEach(function (d, i) {
      var dot = document.createElement('i');
      var c = pal.fx[i % pal.fx.length];
      var diag = d[0] && d[1];
      dot.style.cssText = 'left:' + (x - size / 2) + 'px;top:' + (y - size / 2) + 'px;width:' + size + 'px;height:' + size + 'px;background:' + c + ';box-shadow:0 0 0 ' + (s / 2) + 'px ' + pal.o + '40';
      layer.appendChild(dot);
      var dist = (diag ? 9 : 12) * s;
      var anim = dot.animate([
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: 'translate(' + d[0] * dist * 0.6 + 'px,' + d[1] * dist * 0.6 + 'px) scale(1)', opacity: 1, offset: 0.5 },
        { transform: 'translate(' + d[0] * dist + 'px,' + d[1] * dist + 'px) scale(.5)', opacity: 0 }
      ], { duration: 420, easing: 'steps(6, end)' });
      anim.onfinish = function () { dot.remove(); };
    });
  }

  /* ------------------------------ núcleo ----------------------------- */

  function init(options) {
    if (!hasDOM) return null;
    if (active) active.destroy();

    var opts = Object.assign({}, DEFAULTS, options || {});
    opts.scale = Math.max(1, Math.round(Number(opts.scale) || DEFAULTS.scale));

    var html = document.documentElement;
    var style = document.getElementById(STYLE_ID) || document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = buildCSS(opts);
    (document.head || html).appendChild(style);
    html.classList.add(ROOT_CLASS);

    var layer = null;
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
    var MAP = { pointer: 'pointer', text: 'text', default: 'default' };

    function onOver(e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      var el = e.target;
      if (!(el instanceof Element) || el === html || el === document.body) return;
      if (el.hasAttribute('data-pc')) el.removeAttribute('data-pc');
      var kind = MAP[getComputedStyle(el).cursor];
      if (kind) el.setAttribute('data-pc', kind);
    }

    function onDown(e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      if (e.button !== 0) return;
      if (opts.pressed) html.classList.add(DOWN_CLASS);
      if (opts.particles && !(reduceMotion && reduceMotion.matches) && Element.prototype.animate) {
        if (!layer || !layer.isConnected) {
          layer = document.createElement('div');
          layer.className = 'pc-fx';
          layer.setAttribute('aria-hidden', 'true');
          document.body.appendChild(layer);
        }
        spawnSparkles(layer, e.clientX, e.clientY, resolvePalette(opts.palette), opts.scale);
      }
    }

    function onUp() { html.classList.remove(DOWN_CLASS); }

    if (opts.autoDetect) document.addEventListener('pointerover', onOver, true);
    document.addEventListener('pointerdown', onDown, true);
    document.addEventListener('pointerup', onUp, true);
    document.addEventListener('pointercancel', onUp, true);
    window.addEventListener('blur', onUp);

    active = {
      options: opts,
      setPalette: function (p) { opts.palette = p; style.textContent = buildCSS(opts); },
      setScale: function (s) { opts.scale = Math.max(1, Math.round(s)); style.textContent = buildCSS(opts); },
      destroy: function () {
        document.removeEventListener('pointerover', onOver, true);
        document.removeEventListener('pointerdown', onDown, true);
        document.removeEventListener('pointerup', onUp, true);
        document.removeEventListener('pointercancel', onUp, true);
        window.removeEventListener('blur', onUp);
        html.classList.remove(ROOT_CLASS, DOWN_CLASS);
        document.querySelectorAll('[data-pc]').forEach(function (n) { n.removeAttribute('data-pc'); });
        if (layer) layer.remove();
        style.remove();
        active = null;
      }
    };
    return active;
  }

  function toPNG(name, o) {
    o = Object.assign({ palette: 'nogal', scale: 4, shadow: true, pressed: false }, o || {});
    var pal = resolvePalette(o.palette);
    return draw(SPRITES[name], o.pressed ? pressedPalette(pal) : pal, o.scale, o.shadow);
  }

  // Arranque automático leyendo los data-* de la etiqueta <script>.
  if (hasDOM && document.currentScript && !document.currentScript.hasAttribute('data-manual')) {
    var ds = document.currentScript.dataset;
    var auto = {};
    if (ds.palette) auto.palette = ds.palette;
    if (ds.scale) auto.scale = ds.scale;
    if (ds.particles) auto.particles = ds.particles !== 'false';
    if (ds.pressed) auto.pressed = ds.pressed !== 'false';
    if (ds.autodetect) auto.autoDetect = ds.autodetect !== 'false';
    var start = function () { init(auto); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
  }

  return { init: init, toPNG: toPNG, SPRITES: SPRITES, PALETTES: PALETTES, version: '1.1.0' };
});
