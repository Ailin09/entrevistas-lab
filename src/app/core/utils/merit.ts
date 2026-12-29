export interface MeritRank {
  name: string;
  min: number;
}

export const MERIT_RANKS: MeritRank[] = [
  { name: 'Inicio', min: 0 },
  { name: 'En ritmo', min: 80 },
  { name: 'Buena base', min: 200 },
  { name: 'Lista para entrevista', min: 400 },
  { name: 'Referente', min: 700 },
];

const SCORE_POINTS = [0, 12, 24, 40, 58, 80];

export const SESSION_BONUS = 30;

export function pointsForScore(score: number | null): number {
  if (score === null || Number.isNaN(score)) {
    return 0;
  }
  const index = Math.min(5, Math.max(0, Math.round(score)));
  return SCORE_POINTS[index] ?? 0;
}

export function rankFor(points: number): MeritRank {
  return [...MERIT_RANKS].reverse().find((rank) => points >= rank.min) ?? MERIT_RANKS[0]!;
}

export function nextRank(points: number): MeritRank | null {
  return MERIT_RANKS.find((rank) => rank.min > points) ?? null;
}

export function rankProgress(points: number): number {
  const current = rankFor(points);
  const next = nextRank(points);
  if (!next) {
    return 100;
  }
  const span = next.min - current.min;
  return Math.round(((points - current.min) / span) * 100);
}
