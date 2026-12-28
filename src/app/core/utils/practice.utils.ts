import { PracticeSession, SessionAnswer } from '../models/practice.model';
import { CategoryId, Level, Question, QuestionKind } from '../models/question.model';

export interface QuestionFilters {
  query: string;
  category: CategoryId | 'all';
  level: Level | 'all';
  kind: QuestionKind | 'all';
}

export function filterQuestions(questions: Question[], filters: QuestionFilters): Question[] {
  const query = filters.query.trim().toLowerCase();

  return questions.filter((question) => {
    const matchesQuery =
      query.length === 0 ||
      question.prompt.toLowerCase().includes(query) ||
      question.sampleAnswer.toLowerCase().includes(query);
    const matchesCategory = filters.category === 'all' || question.category === filters.category;
    const matchesLevel = filters.level === 'all' || question.level === filters.level;
    const matchesKind = filters.kind === 'all' || question.kind === filters.kind;
    return matchesQuery && matchesCategory && matchesLevel && matchesKind;
  });
}

export function shuffle<T>(items: T[], random: () => number = Math.random): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    const current = copy[index];
    const swap = copy[swapIndex];
    if (current === undefined || swap === undefined) {
      continue;
    }
    copy[index] = swap;
    copy[swapIndex] = current;
  }
  return copy;
}

export function pickSessionQuestions(
  questions: Question[],
  options: {
    categories: CategoryId[];
    levels: Level[];
    kinds: QuestionKind[];
    count: number;
    random?: () => number;
  },
): Question[] {
  const pool = questions.filter((question) => {
    const categoryOk = options.categories.length === 0 || options.categories.includes(question.category);
    const levelOk = options.levels.length === 0 || options.levels.includes(question.level);
    const kindOk = options.kinds.length === 0 || options.kinds.includes(question.kind);
    return categoryOk && levelOk && kindOk;
  });

  return shuffle(pool, options.random).slice(0, Math.max(0, options.count));
}

export function sessionProgress(session: PracticeSession): number {
  if (session.questionIds.length === 0) {
    return 0;
  }
  const answered = session.answers.filter((answer) => answer.text.trim().length > 0).length;
  return Math.round((answered / session.questionIds.length) * 100);
}

export function averageScore(answers: SessionAnswer[]): number | null {
  const scores = answers
    .map((answer) => answer.selfScore)
    .filter((score): score is number => score !== null);
  if (scores.length === 0) {
    return null;
  }
  const total = scores.reduce((sum, score) => sum + score, 0);
  return Math.round((total / scores.length) * 10) / 10;
}

export function formatDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export function createId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function startOfWeek(date: Date): Date {
  const copy = new Date(date);
  const day = copy.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  copy.setHours(0, 0, 0, 0);
  copy.setDate(copy.getDate() + diff);
  return copy;
}

export function weeklyActivity(
  sessions: PracticeSession[],
  now: Date = new Date(),
): { label: string; value: number }[] {
  const labels = ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'];
  const start = startOfWeek(now);
  return labels.map((label, index) => {
    const day = new Date(start);
    day.setDate(start.getDate() + index);
    const next = new Date(day);
    next.setDate(day.getDate() + 1);
    const value = sessions.filter((session) => {
      if (!session.finishedAt) {
        return false;
      }
      const finished = new Date(session.finishedAt);
      return finished >= day && finished < next;
    }).length;
    return { label, value };
  });
}
