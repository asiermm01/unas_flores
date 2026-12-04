import { state } from './state.js';
import { characterNames, secondaryCharacterImages } from '../data/characters.js';

const scenes = {
  plaza: {
    label: 'Plaza de un pueblo rural al atardecer',
    location: 'PLAZA DEL PUEBLO',
    background: '/assets/backgrounds/mapa.webp',
    hud: { src: '/assets/ui/stardew-hud-4-30pm.png', alt: 'Viernes 19, 4:30 de la tarde' },
    characters: [
      { id: 'asier', name: 'Asier', position: 'left', sprite: '/assets/characters/asier-sombreado-con-sombra-suelo.png' },
      { id: 'candela', name: 'Candela', position: 'right', sprite: '/assets/characters/candela-sombreado-con-sombra-suelo.png' },
      { id: 'secundario-plaza', name: characterNames.plaza, position: 'third', sprite: secondaryCharacterImages.plazaSprite, hidden: true },
    ],
  },
  bosque: {
    label: 'Bosque al atardecer',
    location: 'BOSQUE',
    background: '/assets/backgrounds/mapa bonito.webp',
    hud: { src: '/assets/ui/stardew-hud-8-00pm.png', alt: 'Viernes 19, 8:00 de la tarde' },
    characters: [
      { id: 'asier', name: 'Asier', position: 'left', sprite: '/assets/characters/asier-sombreado-con-sombra-suelo.png' },
      { id: 'candela', name: 'Candela', position: 'right', sprite: '/assets/characters/candela-sombreado-con-sombra-suelo.png' },
      { id: 'secundario-bosque', name: characterNames.disguise, position: 'third', sprite: secondaryCharacterImages.disguiseSprite, hidden: true },
    ],
  },
};

const sceneElement = document.querySelector('#scene');
const backgroundElement = document.querySelector('.scene-background');
const charactersElement = document.querySelector('#characters');
const ending = document.querySelector('#ending');
const stage = document.querySelector('.scene-stage');
const locationLabel = document.querySelector('.location-label');
const hud = document.querySelector('#scene-hud');
const dialogueElement = document.querySelector('#dialogue');
const transitionOverlay = document.querySelector('#scene-transition');

export function showScene(sceneId) {
  const scene = scenes[sceneId];
  if (!scene) throw new Error(`Escena desconocida: ${sceneId}`);
  if (state.currentScene === sceneId) return;

  state.currentScene = sceneId;
  state.activeCharacters = scene.characters.filter((character) => !character.hidden).map((character) => character.id);
  sceneElement.dataset.scene = sceneId;
  sceneElement.setAttribute('aria-label', scene.label);
  stage.setAttribute('aria-label', scene.label);
  locationLabel.textContent = scene.location;
  hud.src = scene.hud.src;
  hud.alt = scene.hud.alt;
  backgroundElement.style.backgroundImage = `url("${scene.background}")`;
  charactersElement.replaceChildren(...scene.characters.map((character) => {
    const figure = document.createElement('div');
    figure.className = `character character-${character.id} character-${character.position}`;
    figure.setAttribute('aria-label', character.name);
    figure.hidden = Boolean(character.hidden);
    const sprite = document.createElement('img');
    sprite.src = character.sprite;
    sprite.alt = '';
    figure.append(sprite);
    return figure;
  }));
}

export function updateCharacters(changes = []) {
  for (const change of changes) {
    const character = charactersElement.querySelector(`.character-${change.id}`);
    if (!character) throw new Error(`Personaje desconocido en escena: ${change.id}`);
    if (change.name !== undefined) character.setAttribute('aria-label', change.name);
    
    // Aplicar fade cuando cambia el sprite
    if (change.sprite !== undefined) {
      const img = character.querySelector('img');
      img.classList.remove('sprite-fade');
      void img.offsetWidth; // Fuerza el reflow
      img.classList.add('sprite-fade');
      
      // Cambiar el sprite en la mitad del fade
      setTimeout(() => {
        img.src = change.sprite;
      }, 150);
    }
    
    if (change.visible !== undefined) {
      character.hidden = !change.visible;
      state.activeCharacters = state.activeCharacters.filter((id) => id !== change.id);
      if (change.visible) state.activeCharacters.push(change.id);
    }
  }
}

export async function transitionScene(sceneId) {
  const scene = scenes[sceneId];
  if (!scene) throw new Error(`Escena desconocida: ${sceneId}`);

  const image = new Image();
  image.src = scene.background;
  const hudImage = new Image();
  hudImage.src = scene.hud.src;
  await Promise.all([image.decode(), hudImage.decode()]);

  const duration = 800;
  let animation;
  try {
    animation = transitionOverlay.animate([{ opacity: 0 }, { opacity: 1 }], { duration, fill: 'forwards' });
    await animation.finished;
    transitionOverlay.style.opacity = '1';
    animation.cancel();
    dialogueElement.hidden = true;
    showScene(sceneId);
    await new Promise((resolve) => setTimeout(resolve, 200));
    animation = transitionOverlay.animate([{ opacity: 1 }, { opacity: 0 }], { duration, fill: 'forwards' });
    await animation.finished;
    transitionOverlay.style.opacity = '0';
    animation.cancel();
  } finally {
    if (animation) animation.cancel();
    transitionOverlay.style.opacity = '0';
    dialogueElement.hidden = false;
  }
}

export function finishScene() {
  ending.hidden = false;
  sceneElement.classList.add('is-ending');
  document.querySelector('#restart').focus();
}

export function resetScene() {
  sceneElement.classList.remove('is-ending');
  ending.hidden = true;
}
