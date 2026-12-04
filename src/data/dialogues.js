import { characterNames, secondaryCharacterImages } from './characters.js';

export const initialDialogue = 'inicio';

export const dialogues = {
  inicio: {
    id: 'inicio', character: 'Asier', portrait: 'asier', expression: 'feliz', scene: 'plaza',
    text: '¡Candela! Sabía que te encontraría por aquí.',
    next: 'saludo',
  },
  saludo: {
    id: 'saludo', character: 'Candela', portrait: 'candela', expression: 'feliz', scene: 'plaza',
    text: '¿Ah, sí? Qué casualidad que tú también estés aquí.',
    next: 'broma',
  },
  broma: {
    id: 'broma', character: 'Asier', portrait: 'asier', expression: 'feliz', scene: 'plaza',
    text: 'He venido a comprobar que no causas problemas.',
    next: 'cotilleo',
  },
  cotilleo: {
    id: 'cotilleo', character: 'Candela', portrait: 'candela', expression: 'feliz', scene: 'plaza',
    text: 'Pues llegas tarde. Hoy tenemos muchísimo de qué hablar.',
    next: 'cotilleo-asier',
  },
  'cotilleo-asier': {
    id: 'cotilleo-asier', character: 'Asier', portrait: 'asier', scene: 'plaza',
    text: 'Eso suena a cotilleos. Espero que hayas traído una lista.',
    next: 'tercero-aparece',
  },
  'tercero-aparece': {
    id: 'tercero-aparece', character: characterNames.plaza, portrait: 'secundarioPlaza', scene: 'plaza',
    characters: [{ id: 'secundario-plaza', visible: true }],
    text: 'Vosotros os tomáis algunas situaciones como un juego.',
    emphasis: 'como un juego',
    next: 'reaccion-asier',
  },
  'reaccion-asier': {
    id: 'reaccion-asier', character: 'Asier', portrait: 'asier', expression: 'feliz', scene: 'plaza',
    text: '¡Ja! Y tú siempre apareces en el mejor momento.',
    next: 'reaccion-candela',
  },
  'reaccion-candela': {
    id: 'reaccion-candela', character: 'Candela', portrait: 'candela', expression: 'feliz', scene: 'plaza',
    text: 'Como sigas escuchando, te apuntamos a la lista.',
    actions: [{ type: 'transition', label: 'Continuar', next: 'bosque-inicio' }],
  },
  'bosque-inicio': {
    id: 'bosque-inicio', character: 'Candela', portrait: 'candela', expression: 'feliz', scene: 'bosque',
    text: 'Dicen que un espantapájaros ha ganado un concurso de baile.',
    next: 'bosque-cotilleo',
  },
  'bosque-cotilleo': {
    id: 'bosque-cotilleo', character: 'Asier', portrait: 'asier', expression: 'feliz', scene: 'bosque',
    text: 'Normal. Con esos brazos, seguro que llenó la pista.',
    next: 'disfraz-aparece',
  },
  'disfraz-aparece': {
    id: 'disfraz-aparece', character: characterNames.disguise, portrait: 'disfraz', scene: 'bosque',
    characters: [{ id: 'secundario-bosque', visible: true }],
    text: '¡Buuu! ¿Os he asustado?',
    next: 'desenmascara',
  },
  desenmascara: {
    id: 'desenmascara', character: 'Asier', portrait: 'asier', expression: 'feliz', scene: 'bosque',
    text: `¡Que eres tú, ${characterNames.bosque}!`,
    next: 'revelacion',
  },
  revelacion: {
    id: 'revelacion', character: characterNames.bosque, portrait: 'secundarioBosque', scene: 'bosque',
    characters: [{ id: 'secundario-bosque', name: characterNames.bosque, sprite: secondaryCharacterImages.bosqueSprite }],
    text: '¡Ja, ja! Pensaba que tardarías más en reconocerme.',
    next: 'risa-asier',
  },
  'risa-asier': {
    id: 'risa-asier', character: 'Asier', portrait: 'asier', expression: 'feliz', scene: 'bosque',
    text: '¡Ja, ja! Ese disfraz no engaña a nadie.',
    next: 'candela-enfadada',
  },
  'candela-enfadada': {
    id: 'candela-enfadada', character: 'Candela', portrait: 'candela', expression: 'incomodo', scene: 'bosque',
    text: 'Muy gracioso. Casi me da algo.',
    next: 'candela-sonrie',
  },
  'candela-sonrie': {
    id: 'candela-sonrie', character: 'Candela', portrait: 'candela', expression: 'feliz', scene: 'bosque',
    text: 'Está bien... un poco de gracia sí que tenía.',
    next: 'tercero-despedida',
  },
  'tercero-despedida': {
    id: 'tercero-despedida', character: characterNames.bosque, portrait: 'secundarioBosque', scene: 'bosque',
    text: 'Me voy antes de que me acuséis de hacer trampas. ¡Hasta luego!',
    next: 'pregunta',
  },
  pregunta: {
    id: 'pregunta', character: 'Asier', portrait: 'asier', expression: 'incomodo', scene: 'bosque',
    characters: [{ id: 'secundario-bosque', visible: false }],
    text: 'Candela... quería preguntarte una cosa.',
    next: 'sinceridad',
  },
  sinceridad: {
    id: 'sinceridad', character: 'Asier', portrait: 'asier', expression: 'sonrojado', scene: 'bosque',
    text: 'Me gusta mucho estar contigo. Y creo que me gustas tú también.',
    next: 'ramo',
  },
  ramo: {
    id: 'ramo', character: 'Asier', portrait: 'asier', expression: 'sonrojadoRamo', scene: 'bosque',
    characters: [{ id: 'asier', sprite: '/assets/characters/asier-ramo.png' }],
    text: 'Te he traído estas flores. ¿Te gustaría tener una cita mañana?',
    next: 'eleccion',
  },
  eleccion: {
    id: 'eleccion', character: 'Candela', portrait: 'candela', expression: 'sonrojado', scene: 'bosque',
    text: 'Asier... yo...',
    options: [
      { text: '¡Sí, me encantaría!', next: 'respuesta-a', state: { decision: 'a' } },
      { text: 'Lo siento, pero no…', next: 'respuesta-b', state: { decision: 'b' } },
      { text: 'Me gustaría que lo habláramos mañana con calma', next: 'respuesta-c', state: { decision: 'c' } },
    ],
  },
  'respuesta-a': {
    id: 'respuesta-a', character: 'Asier', portrait: 'asier', expression: 'sonrojadoRamo', scene: 'bosque',
    text: '¿De verdad? ¡Me hace muchísima ilusión!',
    next: 'final-a',
  },
  'final-a': {
    id: 'final-a', character: 'Asier', portrait: 'asier', expression: 'feliz', scene: 'bosque',
    text: '¿Nos vemos mañana en la plaza, a las seis?',
    actions: [{ type: 'finish', label: 'Continuar' }],
  },
  'respuesta-b': {
    id: 'respuesta-b', character: 'Asier', portrait: 'asier', expression: 'incomodo', scene: 'bosque',
    text: 'Lo entiendo. Gracias por ser sincera conmigo, Candela.',
    next: 'final-b',
  },
  'final-b': {
    id: 'final-b', character: 'Asier', portrait: 'asier', scene: 'bosque',
    text: 'Me alegro de habértelo dicho. Te tengo mucho cariño.',
    actions: [{ type: 'finish', label: 'Continuar' }],
  },
  'respuesta-c': {
    id: 'respuesta-c', character: 'Asier', portrait: 'asier', expression: 'sonrojado', scene: 'bosque',
    text: 'Claro, no hay ninguna prisa. Podemos hablarlo mañana.',
    next: 'final-c',
  },
  'final-c': {
    id: 'final-c', character: 'Asier', portrait: 'asier', expression: 'incomodo', scene: 'bosque',
    text: 'Estaré un poco nervioso, pero me parece bien.',
    actions: [{ type: 'finish', label: 'Continuar' }],
  },
};
