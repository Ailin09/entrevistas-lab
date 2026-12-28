import {
  listeningCue,
  nextCue,
  openingCue,
  questionCue,
  timeCue,
} from './interviewer.script';

describe('interviewer script', () => {
  it('opens the interview as a live conversation', () => {
    const cue = openingCue('Lucía', 'entrevista');
    expect(cue.message).toContain('Lucía');
    expect(cue.message).toContain('entrevistadora');
    expect(cue.status).toBe('En llamada');
  });

  it('keeps interview mode free of answer hints', () => {
    const cue = questionCue(1, 4, 'entrevista');
    expect(cue.message).toContain('Pregunta 2 de 4');
    expect(cue.message.toLowerCase()).not.toContain('concepto');
  });

  it('reacts while the candidate writes and when time is short', () => {
    expect(listeningCue(true).mood).toBe('listening');
    expect(listeningCue(false).mood).toBe('waiting');
    expect(timeCue().status).toContain('poco tiempo');
    expect(nextCue(true).mood).toBe('closing');
  });
});
