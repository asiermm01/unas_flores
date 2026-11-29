import { state } from './state.js';

const scenes = {
  plaza: {
    label: 'Plaza de un pueblo rural al atardecer',
    location: 'PLAZA DEL PUEBLO',
    background: '/assets/backgrounds/mapa.webp',
    characters: [
      { id: 'asier', name: 'Asier', position: 'left', sprite: '/assets/characters/asier.png' },
      { id: 'candela', name: 'Candela', position: 'right', sprite: '/assets/characters/candela.png' },
    ],
  },
  bosque: {
    label: 'Bosque al atardecer',
    location: 'BOSQUE',
    background: '/assets/backgrounds/mapa bonito.webp',
    characters: [
      { id: 'asier', name: 'Asier', position: 'left', sprite: '/assets/characters/asier.png' },
      { id: 'candela', name: 'Candela', position: 'right', sprite: '/assets/characters/candela.png' },
    ],
  },
};

const sceneElement = document.querySelector('#scene');
const backgroundElement = document.querySelector('.scene-background');
const charactersElement = document.querySelector('#characters');
const ending = document.querySelector('#ending');
const stage = document.querySelector('.scene-stage');
const locationLabel = document.querySelector('.location-label');
const dialogueElement = document.querySelector('#dialogue');
const transitionOverlay = document.querySelector('#scene-transition');

export function showScene(sceneId) {
  const scene = scenes[sceneId];
  if (!scene) throw new Error(`Escena desconocida: ${sceneId}`);
  if (state.currentScene === sceneId) return;

  state.currentScene = sceneId;
  state.activeCharacters = scene.characters.map((character) => character.id);
  sceneElement.dataset.scene = sceneId;
  sceneElement.setAttribute('aria-label', scene.label);
  stage.setAttribute('aria-label', scene.label);
  locationLabel.textContent = scene.location;
  backgroundElement.style.backgroundImage = `url("${scene.background}")`;
  charactersElement.replaceChildren(...scene.characters.map((character) => {
    const figure = document.createElement('div');
    figure.className = `character character-${character.id} character-${character.position}`;
    figure.setAttribute('aria-label', character.name);
    const sprite = document.createElement('img');
    sprite.src = character.sprite;
    sprite.alt = '';
    figure.append(sprite);
    return figure;
  }));
}

export async function transitionScene(sceneId) {
  const scene = scenes[sceneId];
  if (!scene) throw new Error(`Escena desconocida: ${sceneId}`);

  const image = new Image();
  image.src = scene.background;
  await image.decode();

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
