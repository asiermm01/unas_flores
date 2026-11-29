import { dialogues, initialDialogue } from '../data/dialogues.js';
import { completeText, showDialogue } from './dialogue.js';
import { finishScene, resetScene, transitionScene } from './scenes.js';
import { applyStateChanges, resetState, state } from './state.js';

const dialogueElement = document.querySelector('#dialogue');
const transitionError = document.querySelector('#transition-error');

async function runAction(action) {
  if (action.type === 'finish') {
    finishScene();
  } else if (action.type === 'transition') {
    const next = dialogues[action.next];
    if (!next) throw new Error(`Diálogo desconocido: ${action.next}`);
    const hadFocus = dialogueElement.contains(document.activeElement);
    state.isTransitioning = true;
    dialogueElement.inert = true;
    transitionError.hidden = true;
    try {
      await transitionScene(next.scene);
      showDialogue(action.next);
    } catch (error) {
      console.error('No se pudo realizar la transición de escena:', error);
      transitionError.hidden = false;
    } finally {
      dialogueElement.inert = false;
      state.isTransitioning = false;
      if (hadFocus) dialogueElement.querySelector('button')?.focus();
    }
  } else {
    throw new Error(`Acción desconocida: ${action.type}`);
  }
}

function advanceDialogue(dialogue) {
  if (completeText()) return;
  if (dialogue.next) {
    showDialogue(dialogue.next);
  } else if (dialogue.actions?.length) {
    runAction(dialogue.actions[0]);
  }
}

export function setupInteractions() {
  dialogueElement.addEventListener('click', (event) => {
    if (state.isTransitioning) return;
    const button = event.target.closest('button');
    const dialogue = dialogues[state.currentDialogue];

    if (!button || button.dataset.kind === 'next') {
      advanceDialogue(dialogue);
    } else if (button.dataset.kind === 'option') {
      const option = dialogue.options[Number(button.dataset.value)];
      state.decisions.push({ dialogue: dialogue.id, option: option.text });
      applyStateChanges(option.state);
      showDialogue(option.next);
    } else if (button.dataset.kind === 'action') {
      const action = dialogue.actions[Number(button.dataset.value)];
      runAction(action);
    }
  });

  document.querySelector('#restart').addEventListener('click', () => {
    transitionError.hidden = true;
    resetState();
    resetScene();
    showDialogue(initialDialogue);
  });
}
