export const initialDialogue = 'inicio';

export const dialogues = {
  inicio: {
    id: 'inicio', character: 'Asier', portrait: 'asier', scene: 'plaza',
    text: 'Pensaba que hoy ya no saldrías de casa.',
    next: 'atardecer',
  },
  atardecer: {
    id: 'atardecer', character: 'Candela', portrait: 'candela', scene: 'plaza',
    text: '¿Y perderme el atardecer? Ni hablar.',
    next: 'excusa',
  },
  excusa: {
    id: 'excusa', character: 'Asier', portrait: 'asier', scene: 'plaza',
    text: 'Siempre tienes una excusa para salir a dar una vuelta.',
    next: 'interesante',
  },
  interesante: {
    id: 'interesante', character: 'Candela', portrait: 'candela', scene: 'plaza',
    text: 'Quizá simplemente me gusta encontrarme con gente interesante.',
    options: [
      { text: '¿Gente interesante? Eso suena a que me estabas esperando.', next: 'reaccion-a', state: { decision: 'a' } },
      { text: 'La verdad es que el pueblo está precioso a estas horas.', next: 'reaccion-b', state: { decision: 'b' } },
      { text: '¿Siempre eres así de misteriosa?', next: 'reaccion-c', state: { decision: 'c' } },
    ],
  },
  'reaccion-a': {
    id: 'reaccion-a', character: 'Candela', portrait: 'candela', expression: 'incomodo', scene: 'plaza',
    text: '¡No te emociones! Simplemente estaba dando un paseo.',
    next: 'respuesta-a',
  },
  'respuesta-a': {
    id: 'respuesta-a', character: 'Asier', portrait: 'asier', expression: 'feliz', scene: 'plaza',
    text: 'Claro, claro. Qué casualidad.',
    next: 'invitacion',
  },
  'reaccion-b': {
    id: 'reaccion-b', character: 'Candela', portrait: 'candela', expression: 'feliz', scene: 'plaza',
    text: 'Lo está. Especialmente cuando empieza a encenderse todo.',
    next: 'respuesta-b',
  },
  'respuesta-b': {
    id: 'respuesta-b', character: 'Asier', portrait: 'asier', expression: 'feliz', scene: 'plaza',
    text: 'Deberíamos aprovechar más estos momentos.',
    next: 'invitacion',
  },
  'reaccion-c': {
    id: 'reaccion-c', character: 'Candela', portrait: 'candela', expression: 'incomodo', scene: 'plaza',
    text: 'Solo cuando alguien hace demasiadas preguntas.',
    next: 'respuesta-c',
  },
  'respuesta-c': {
    id: 'respuesta-c', character: 'Asier', portrait: 'asier', expression: 'incomodo', scene: 'plaza',
    text: 'Entonces voy a tener que seguir preguntando.',
    next: 'invitacion',
  },
  invitacion: {
    id: 'invitacion', character: 'Candela', portrait: 'candela', scene: 'plaza',
    text: 'Bueno, ¿te apetece dar una vuelta antes de que anochezca?',
    next: 'despedida',
  },
  despedida: {
    id: 'despedida', character: 'Asier', portrait: 'asier', scene: 'plaza',
    text: 'Por supuesto. Vamos.',
    actions: [{ type: 'transition', label: 'Continuar', next: 'bosque-inicio' }],
  },
  'bosque-inicio': {
    id: 'bosque-inicio', character: 'Candela', portrait: 'candela', scene: 'bosque',
    text: 'Qué tranquilo está el bosque.',
    next: 'bosque-eleccion',
  },
  'bosque-eleccion': {
    id: 'bosque-eleccion', character: 'Asier', portrait: 'asier', scene: 'bosque',
    text: '¿Qué hacemos ahora?',
    options: [
      { text: 'Sigamos paseando.', next: 'bosque-paseo' },
      { text: 'Disfrutemos de las vistas.', next: 'bosque-vistas' },
    ],
  },
  'bosque-paseo': {
    id: 'bosque-paseo', character: 'Candela', portrait: 'candela', expression: 'feliz', scene: 'bosque',
    text: 'Me parece bien. Vamos.',
    next: 'bosque-final',
  },
  'bosque-vistas': {
    id: 'bosque-vistas', character: 'Candela', portrait: 'candela', expression: 'feliz', scene: 'bosque',
    text: 'Sí, es un lugar precioso.',
    next: 'bosque-final',
  },
  'bosque-final': {
    id: 'bosque-final', character: 'Asier', portrait: 'asier', expression: 'feliz', scene: 'bosque',
    text: 'Ha sido una buena idea venir.',
    actions: [{ type: 'finish', label: 'Continuar' }],
  },
};
