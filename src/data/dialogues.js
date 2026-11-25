export const initialDialogue = 'inicio';

export const dialogues = {
  inicio: {
    id: 'inicio', character: 'Alex', portrait: 'alex', scene: 'plaza',
    text: 'Pensaba que hoy ya no saldrías de casa.',
    next: 'atardecer',
  },
  atardecer: {
    id: 'atardecer', character: 'Robin', portrait: 'robin', scene: 'plaza',
    text: '¿Y perderme el atardecer? Ni hablar.',
    next: 'excusa',
  },
  excusa: {
    id: 'excusa', character: 'Alex', portrait: 'alex', scene: 'plaza',
    text: 'Siempre tienes una excusa para salir a dar una vuelta.',
    next: 'interesante',
  },
  interesante: {
    id: 'interesante', character: 'Robin', portrait: 'robin', scene: 'plaza',
    text: 'Quizá simplemente me gusta encontrarme con gente interesante.',
    options: [
      { text: '¿Gente interesante? Eso suena a que me estabas esperando.', next: 'reaccion-a', state: { decision: 'a' } },
      { text: 'La verdad es que el pueblo está precioso a estas horas.', next: 'reaccion-b', state: { decision: 'b' } },
      { text: '¿Siempre eres así de misteriosa?', next: 'reaccion-c', state: { decision: 'c' } },
    ],
  },
  'reaccion-a': {
    id: 'reaccion-a', character: 'Robin', portrait: 'robin', scene: 'plaza',
    text: '¡No te emociones! Simplemente estaba dando un paseo.',
    next: 'respuesta-a',
  },
  'respuesta-a': {
    id: 'respuesta-a', character: 'Alex', portrait: 'alex', scene: 'plaza',
    text: 'Claro, claro. Qué casualidad.',
    next: 'invitacion',
  },
  'reaccion-b': {
    id: 'reaccion-b', character: 'Robin', portrait: 'robin', scene: 'plaza',
    text: 'Lo está. Especialmente cuando empieza a encenderse todo.',
    next: 'respuesta-b',
  },
  'respuesta-b': {
    id: 'respuesta-b', character: 'Alex', portrait: 'alex', scene: 'plaza',
    text: 'Deberíamos aprovechar más estos momentos.',
    next: 'invitacion',
  },
  'reaccion-c': {
    id: 'reaccion-c', character: 'Robin', portrait: 'robin', scene: 'plaza',
    text: 'Solo cuando alguien hace demasiadas preguntas.',
    next: 'respuesta-c',
  },
  'respuesta-c': {
    id: 'respuesta-c', character: 'Alex', portrait: 'alex', scene: 'plaza',
    text: 'Entonces voy a tener que seguir preguntando.',
    next: 'invitacion',
  },
  invitacion: {
    id: 'invitacion', character: 'Robin', portrait: 'robin', scene: 'plaza',
    text: 'Bueno, ¿te apetece dar una vuelta antes de que anochezca?',
    next: 'despedida',
  },
  despedida: {
    id: 'despedida', character: 'Alex', portrait: 'alex', scene: 'plaza',
    text: 'Por supuesto. Vamos.',
    actions: [{ type: 'finish', label: 'Continuar' }],
  },
};
