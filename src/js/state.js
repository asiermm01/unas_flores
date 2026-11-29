const createInitialState = () => ({
  currentScene: null,
  currentDialogue: null,
  isTransitioning: false,
  activeCharacters: [],
  decisions: [],
  variables: {},
});

export const state = createInitialState();

export function resetState() {
  Object.assign(state, createInitialState());
}

export function applyStateChanges(changes) {
  if (!changes) return;
  Object.assign(state.variables, changes);
}
