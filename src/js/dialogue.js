import { dialogues } from '../data/dialogues.js';
import { secondaryCharacterImages } from '../data/characters.js';
import { showScene, updateCharacters } from './scenes.js';
import { applyStateChanges, state } from './state.js';

const speaker = document.querySelector('#speaker');
const portrait = document.querySelector('#portrait');
const text = document.querySelector('#dialogue-text');
const announcement = document.querySelector('#dialogue-announcement');
const controls = document.querySelector('#dialogue-controls');
const dialogueElement = document.querySelector('#dialogue');
const characterDelay = 60;
const portraitFiles = {
  asier: {
    neutral: 'asier-neutral_1024.png',
    feliz: 'asier-feliz.png',
    incomodo: 'asier-incomodo.png',
    sonrojado: 'asier_sonrojado.png',
    sonrojadoRamo: 'asier-ramo-retrato.png', // TODO: imagen propia
  },
  candela: {
    neutral: 'candela-neutral_1024.png',
    feliz: 'candela-feliz.png',
    incomodo: 'candela-incomodo.png',
    sonrojado: 'candela_sonrojado.png',
  },
  secundarioPlaza: { neutral: secondaryCharacterImages.plazaPortrait },
  secundarioBosque: { neutral: secondaryCharacterImages.bosquePortrait },
  disfraz: { neutral: secondaryCharacterImages.disguisePortrait },
};
let typingTimer;
let currentText = '';
let currentEmphasis = '';
let writing = false;

function createButton(label, kind, value) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = kind === 'option' ? 'choice-button' : 'continue-button';
  button.dataset.kind = kind;
  button.dataset.value = value;
  button.textContent = label;
  return button;
}

function renderControls(dialogue) {
  const buttons = [];
  if (dialogue.options?.length && !writing) {
    dialogue.options.forEach((option, index) => {
      buttons.push(createButton(option.text, 'option', String(index)));
    });
  } else if (writing || dialogue.next) {
    buttons.push(createButton(writing ? 'Completar texto' : 'Continuar', 'next', dialogue.next || ''));
  } else {
    dialogue.actions?.forEach((action, index) => {
      buttons.push(createButton(action.label, 'action', String(index)));
    });
  }
  controls.classList.toggle('has-options', Boolean(dialogue.options?.length && !writing));
  controls.replaceChildren(...buttons);
}

function getPortraitPath(dialogue) {
  const expression = dialogue.expression || 'neutral';
  const filename = portraitFiles[dialogue.portrait]?.[expression];
  if (!filename) {
    throw new Error(`Retrato desconocido: ${dialogue.portrait}/${expression}`);
  }
  return `/assets/portraits/${filename}`;
}

function renderText(visible) {
  const characters = Array.from(currentText);
  if (!currentEmphasis) {
    text.textContent = characters.slice(0, visible).join('');
    return;
  }
  const start = Array.from(currentText.slice(0, currentText.indexOf(currentEmphasis))).length;
  const end = start + Array.from(currentEmphasis).length;
  const emphasis = document.createElement('em');
  emphasis.textContent = characters.slice(start, Math.min(visible, end)).join('');
  text.replaceChildren(
    document.createTextNode(characters.slice(0, Math.min(visible, start)).join('')),
    emphasis,
    document.createTextNode(characters.slice(end, visible).join('')),
  );
}

export function completeText() {
  if (!writing) return false;
  clearInterval(typingTimer);
  writing = false;
  renderText(Array.from(currentText).length);
  renderControls(dialogues[state.currentDialogue]);
  return true;
}

export function showDialogue(id) {
  const dialogue = dialogues[id];
  if (!dialogue) throw new Error(`Diálogo desconocido: ${id}`);

  clearInterval(typingTimer);

  // Aplicar fade primero
  text.classList.remove('text-fade');
  portrait.classList.remove('text-fade');
  void text.offsetWidth;
  text.classList.add('text-fade');
  portrait.classList.add('text-fade');

  // Preparar contenido mientras está en fade (en el punto más oscuro, ~150ms)
  setTimeout(() => {
    showScene(dialogue.scene);
    updateCharacters(dialogue.characters);
    state.currentDialogue = id;
    applyStateChanges(dialogue.state);
    speaker.textContent = dialogue.character;
    speaker.classList.toggle('long-name', dialogue.character.length > 12);
    portrait.classList.toggle('portrait-asier', dialogue.portrait === 'asier');
    portrait.classList.toggle('portrait-dimitri', dialogue.portrait === 'secundarioBosque');
    portrait.src = getPortraitPath(dialogue);
    currentText = dialogue.text;
    currentEmphasis = dialogue.emphasis || '';
    if (currentEmphasis && !currentText.includes(currentEmphasis)) {
      throw new Error(`Énfasis desconocido en el diálogo: ${id}`);
    }
    text.textContent = '';
    announcement.textContent = `${dialogue.character}: ${dialogue.text}`;
    writing = true;
    renderControls(dialogue);
  }, 150);

  // Iniciar mecanografía más pronto, casi al mismo tiempo que el fade (para que sea visible durante la reaparición)
  setTimeout(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      completeText();
      return;
    }
    const characters = Array.from(currentText);
    let visible = 0;
    typingTimer = setInterval(() => {
      visible += 1;
      renderText(visible);
      if (visible >= characters.length) completeText();
    }, characterDelay);
  }, 170);
}
