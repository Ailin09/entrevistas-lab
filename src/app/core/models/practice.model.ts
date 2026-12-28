import { CategoryId, Level, QuestionKind } from './question.model';

export type SessionMode = 'practica' | 'entrevista';

export interface SavedAnswer {
  questionId: string;
  text: string;
  updatedAt: string;
  selfScore: number | null;
  revealed: boolean;
}

export interface SessionAnswer {
  questionId: string;
  text: string;
  secondsUsed: number;
  selfScore: number | null;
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
