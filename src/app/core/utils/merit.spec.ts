import { nextRank, pointsForScore, rankFor, rankProgress } from './merit';

describe('merit', () => {
  it('gives more points to stronger answers', () => {
    expect(pointsForScore(1)).toBe(12);
    expect(pointsForScore(5)).toBe(80);
    expect(pointsForScore(null)).toBe(0);
  });

  it('moves through ranks as points grow', () => {
    expect(rankFor(0).name).toBe('Inicio');
    expect(rankFor(80).name).toBe('En ritmo');
    expect(nextRank(80)?.name).toBe('Buena base');
    expect(rankProgress(0)).toBe(0);
    expect(rankProgress(700)).toBe(100);
  });
});
