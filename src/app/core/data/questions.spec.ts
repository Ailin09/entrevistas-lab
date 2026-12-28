import { QUESTIONS } from './questions';

describe('question bank', () => {
  it('has unique ids and complete guides', () => {
    const ids = QUESTIONS.map((question) => question.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(QUESTIONS.length).toBeGreaterThanOrEqual(60);

    for (const question of QUESTIONS) {
      expect(question.prompt.length).toBeGreaterThan(10);
      expect(question.concepts.length).toBeGreaterThanOrEqual(3);
      expect(question.sampleAnswer.length).toBeGreaterThan(20);
    }
  });

  it('covers every requested category and level', () => {
    const categories = new Set(QUESTIONS.map((question) => question.category));
    const levels = new Set(QUESTIONS.map((question) => question.level));
    const kinds = new Set(QUESTIONS.map((question) => question.kind));

    expect(categories).toEqual(
      new Set(['javascript', 'typescript', 'angular', 'react', 'css', 'arquitectura', 'humanas']),
    );
    expect(levels).toEqual(new Set(['junior', 'semisenior', 'senior']));
    expect(kinds.has('capciosa')).toBe(true);
    expect(kinds.has('razonamiento')).toBe(true);
    expect(kinds.has('humana')).toBe(true);
  });
});
