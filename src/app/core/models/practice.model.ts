import { CategoryId, Level, QuestionKind } from './question.model';

export type SessionMode = 'practica' | 'entrevista';

export interface AnswerEvaluation {
  score: number;
  summary: string;
  covered: string[];
  missing: string[];
}

export interface SavedAnswer {
  questionId: string;
  text: string;
  updatedAt: string;
  selfScore: number | null;
  autoScore: number | null;
  bestAutoScore: number | null;
  evaluation: AnswerEvaluation | null;
  revealed: boolean;
}

export interface SessionAnswer {
  questionId: string;
  text: string;
  secondsUsed: number;
  selfScore: number | null;
  autoScore: number | null;
  evaluation: AnswerEvaluation | null;
}

export interface PracticeSession {
  id: string;
  mode: SessionMode;
  startedAt: string;
  finishedAt: string | null;
  categories: CategoryId[];
  levels: Level[];
  kinds: QuestionKind[];
  questionIds: string[];
  currentIndex: number;
  answers: SessionAnswer[];
  timerEnabled: boolean;
  secondsPerQuestion: number;
}

export interface Profile {
  name: string;
}

export interface AppState {
  profile: Profile;
  answers: Record<string, SavedAnswer>;
  sessions: PracticeSession[];
  activeSessionId: string | null;
}

export type ThemeId = 'claro' | 'oscuro' | 'selva' | 'mar';
export type MusicId = 'off' | 'lluvia' | 'mar' | 'bosque';

export interface UiPrefs {
  theme: ThemeId;
  music: MusicId;
  volume: number;
}
