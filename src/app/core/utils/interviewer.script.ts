export type InterviewerMood = 'speaking' | 'listening' | 'waiting' | 'closing';

export interface InterviewerCue {
  mood: InterviewerMood;
  status: string;
  message: string;
}

export const INTERVIEWER_NAME = 'Entrevistadora';
export const INTERVIEWER_ROLE = 'Cabina de entrevista';

export function openingCue(candidateName: string, mode: 'entrevista' | 'practica'): InterviewerCue {
  const name = candidateName.trim() || 'hola';
  if (mode === 'practica') {
    return {
      mood: 'speaking',
      status: 'Lista para practicar',
      message: `${capitalize(name)}, vamos a practicar juntos. Respondé con calma; después miramos qué conviene incluir.`,
    };
  }

  return {
    mood: 'speaking',
    status: 'En llamada',
    message: `${capitalize(name)}, soy tu entrevistadora. Voy a hacerte unas preguntas, de a una. Tomate un momento y respondé como en la entrevista real.`,
  };
}

export function questionCue(index: number, total: number, mode: 'entrevista' | 'practica'): InterviewerCue {
  const position = `Pregunta ${index + 1} de ${total}.`;
  if (mode === 'practica') {
    return {
      mood: 'speaking',
      status: 'Te leo la pregunta',
      message: `${position} Cuando termines, podemos revisar los conceptos juntos.`,
    };
  }

  return {
    mood: 'speaking',
    status: 'Te leo la pregunta',
    message: `${position} Escuchá con atención y respondé con tus palabras.`,
  };
}

export function listeningCue(hasAnswer: boolean): InterviewerCue {
  if (hasAnswer) {
    return {
      mood: 'listening',
      status: 'Te estoy escuchando',
      message: 'Seguí, te sigo. No hace falta que quede perfecto de una.',
    };
  }

  return {
    mood: 'waiting',
    status: 'Esperando tu respuesta',
    message: 'Cuando quieras, empezá. Estoy del otro lado.',
  };
}

export function nudgeCue(): InterviewerCue {
  return {
    mood: 'waiting',
    status: 'Sigo acá',
    message: 'No hay apuro de más. Si querés, empezá por la idea principal y después la desarrollás.',
  };
}

export function timeCue(): InterviewerCue {
  return {
    mood: 'waiting',
    status: 'Queda poco tiempo',
    message: 'Nos queda poco tiempo en esta pregunta. Cerrá con la idea más importante.',
  };
}

export function nextCue(isLast: boolean): InterviewerCue {
  if (isLast) {
    return {
      mood: 'closing',
      status: 'Cerramos',
      message: 'Gracias. Con esto terminamos; ahora revisamos juntos cómo te fue.',
    };
  }

  return {
    mood: 'speaking',
    status: 'Pasamos a la siguiente',
    message: 'Gracias. Pasemos a la siguiente pregunta.',
  };
}

export function practiceRevealCue(): InterviewerCue {
  return {
    mood: 'speaking',
    status: 'Revisemos juntos',
    message: 'Mirá estos conceptos y comparalos con lo que escribiste. Ahí suele estar la diferencia.',
  };
}

function capitalize(value: string): string {
  if (!value) {
    return value;
  }
  return value.charAt(0).toUpperCase() + value.slice(1);
}
