import '../styles/main.css';
import '../styles/dialogue.css';
import '../styles/characters.css';
import '../styles/animations.css';
import { initialDialogue } from '../data/dialogues.js';
import { showDialogue } from './dialogue.js';
import { setupInteractions } from './interactions.js';

setupInteractions();
showDialogue(initialDialogue);
