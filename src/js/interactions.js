import { dialogues, initialDialogue } from '../data/dialogues.js';
import { completeText, showDialogue } from './dialogue.js';
import { finishScene, resetScene } from './scenes.js';
import { applyStateChanges, resetState, state } from './state.js';

function advanceDialogue(dialogue) {
  if (completeText()) return;
  if (dialogue.next) {
    showDialogue(dialogue.next);
  } else if (dialogue.actions?.[0]?.type === 'finish') {
    finishScene();
  }
}

export function setupInteractions() {
  document.querySelector('#dialogue').addEventListener('click', (event) => {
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
      if (action.type !== 'finish') throw new Error(`Acción desconocida: ${action.type}`);
      finishScene();
    }
  });

  document.querySelector('#restart').addEventListener('click', () => {
    resetState();
    resetScene();
    showDialogue(initialDialogue);
  });
}
