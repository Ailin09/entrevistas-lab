import { QUESTIONS } from '../data/questions';
import {
  filterQuestions,
  formatDuration,
  pickSessionQuestions,
  shuffle,
} from './practice.utils';

describe('practice utils', () => {
  it('filters by category, level and query', () => {
    const result = filterQuestions(QUESTIONS, {
      query: 'signal',
      category: 'angular',
      level: 'junior',
      kind: 'all',
    });

    expect(result.length).toBeGreaterThan(0);
    expect(result.every((question) => question.category === 'angular')).toBe(true);
    expect(result.every((question) => question.level === 'junior')).toBe(true);
  });

  it('picks a random unique subset', () => {
    const picked = pickSessionQuestions(QUESTIONS, {
      categories: ['javascript'],
      levels: [],
      kinds: [],
      count: 3,
      random: () => 0.2,
    });

    expect(picked).toHaveLength(3);
    expect(new Set(picked.map((question) => question.id)).size).toBe(3);
    expect(picked.every((question) => question.category === 'javascript')).toBe(true);
  });

  it('formats durations and shuffles without mutating the source', () => {
    const source = [1, 2, 3, 4];
    const shuffled = shuffle(source, () => 0);
    expect(source).toEqual([1, 2, 3, 4]);
    expect(shuffled).toHaveLength(4);
    expect(formatDuration(75)).toBe('1:15');
  });
});
