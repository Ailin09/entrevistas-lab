import { getQuestionById } from '../data/questions';
import { evaluateAnswer } from './evaluate-answer';

describe('evaluateAnswer', () => {
  const question = getQuestionById('js-01');

  it('scores an empty answer low', () => {
    expect(question).toBeTruthy();
    const result = evaluateAnswer(question!, '');
    expect(result.score).toBe(1);
    expect(result.missing.length).toBeGreaterThan(0);
  });

  it('rewards an answer that mentions the expected concepts', () => {
    expect(question).toBeTruthy();
    const result = evaluateAnswer(
      question!,
      'var tiene alcance de función. let y const tienen alcance de bloque. const no permite reasignar el binding, aunque el objeto interno puede mutar. let y const tienen zona muerta temporal y no se pueden leer antes de declararse.',
    );
    expect(result.score).toBeGreaterThanOrEqual(3);
    expect(result.covered.length).toBeGreaterThan(0);
  });
});
