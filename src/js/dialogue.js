import { dialogues } from '../data/dialogues.js';
import { highlightCharacter, showScene } from './scenes.js';
import { applyStateChanges, state } from './state.js';

const speaker = document.querySelector('#speaker');
const portrait = document.querySelector('#portrait');
const text = document.querySelector('#dialogue-text');
const announcement = document.querySelector('#dialogue-announcement');
const controls = document.querySelector('#dialogue-controls');
const dialogueElement = document.querySelector('#dialogue');
const characterDelay = 24;
let typingTimer;
let currentText = '';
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

export function completeText() {
  if (!writing) return false;
  clearInterval(typingTimer);
  writing = false;
  text.textContent = currentText;
  renderControls(dialogues[state.currentDialogue]);
  return true;
}

export function showDialogue(id) {
  const dialogue = dialogues[id];
  if (!dialogue) throw new Error(`Diálogo desconocido: ${id}`);

  clearInterval(typingTimer);
  showScene(dialogue.scene);
  state.currentDialogue = id;
  applyStateChanges(dialogue.state);
  speaker.textContent = dialogue.character;
  portrait.src = `/assets/portraits/${dialogue.portrait}-${dialogue.expression || 'neutral'}.svg`;
  highlightCharacter(dialogue.portrait);
  currentText = dialogue.text;
  text.textContent = '';
  announcement.textContent = `${dialogue.character}: ${dialogue.text}`;
  writing = true;
  renderControls(dialogue);

  dialogueElement.classList.remove('dialogue-enter');
  void dialogueElement.offsetWidth;
  dialogueElement.classList.add('dialogue-enter');

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    completeText();
    return;
  }
  const characters = Array.from(currentText);
  let visible = 0;
  typingTimer = setInterval(() => {
    visible += 1;
    text.textContent = characters.slice(0, visible).join('');
    if (visible >= characters.length) completeText();
  }, characterDelay);
}
