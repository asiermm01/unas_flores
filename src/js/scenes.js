import { state } from './state.js';

const scenes = {
  plaza: {
    label: 'Plaza de un pueblo rural al atardecer',
    background: '/assets/backgrounds/plaza-pixel.png',
    characters: [
      { id: 'alex', name: 'Alex', position: 'left', sprite: '/assets/characters/asier.png' },
      { id: 'robin', name: 'Robin', position: 'right', sprite: '/assets/characters/candela.png' },
    ],
  },
};

const sceneElement = document.querySelector('#scene');
const backgroundElement = document.querySelector('.scene-background');
const charactersElement = document.querySelector('#characters');
const ending = document.querySelector('#ending');

export function showScene(sceneId) {
  const scene = scenes[sceneId];
  if (!scene) throw new Error(`Escena desconocida: ${sceneId}`);
  if (state.currentScene === sceneId) return;

  state.currentScene = sceneId;
  state.activeCharacters = scene.characters.map((character) => character.id);
  sceneElement.dataset.scene = sceneId;
  sceneElement.setAttribute('aria-label', scene.label);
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

export function highlightCharacter(portrait) {
  for (const character of charactersElement.children) {
    character.classList.toggle('is-speaking', character.classList.contains(`character-${portrait}`));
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
