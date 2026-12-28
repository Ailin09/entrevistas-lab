import { computed, inject, Injectable, signal } from '@angular/core';
import { QUESTIONS, getQuestionById } from '../data/questions';
import {
  AppState,
  PracticeSession,
  SavedAnswer,
  SessionAnswer,
  SessionMode,
} from '../models/practice.model';
import { CategoryId, Level, Question, QuestionKind } from '../models/question.model';
import {
  averageScore,
  createId,
  filterQuestions,
  pickSessionQuestions,
  QuestionFilters,
  sessionProgress,
  weeklyActivity,
} from '../utils/practice.utils';
import { StorageService } from './storage.service';

export interface SessionDraft {
  mode: SessionMode;
  categories: CategoryId[];
  levels: Level[];
  kinds: QuestionKind[];
  count: number;
  timerEnabled: boolean;
  secondsPerQuestion: number;
}

@Injectable({ providedIn: 'root' })
export class PracticeStore {
  private readonly storage = inject(StorageService);
  private readonly state = signal<AppState>(this.storage.read());

  readonly profile = computed(() => this.state().profile);
  readonly answers = computed(() => this.state().answers);
  readonly sessions = computed(() => this.state().sessions);
  readonly questions = QUESTIONS;

  readonly activeSession = computed(() => {
    const id = this.state().activeSessionId;
    return this.state().sessions.find((session) => session.id === id) ?? null;
  });

  readonly completedSessions = computed(() =>
    this.state().sessions.filter((session) => session.finishedAt !== null),
  );

  readonly inProgressSessions = computed(() =>
    this.state().sessions.filter((session) => session.finishedAt === null),
  );

  readonly practicedCount = computed(() => Object.keys(this.state().answers).length);

  readonly weekly = computed(() => weeklyActivity(this.completedSessions()));

  readonly averageSelfScore = computed(() => {
    const scores = Object.values(this.state().answers)
      .map((answer) => answer.selfScore)
      .filter((score): score is number => score !== null);
    if (scores.length === 0) {
      return null;
    }
    return Math.round((scores.reduce((sum, score) => sum + score, 0) / scores.length) * 10) / 10;
  });

  setName(name: string): void {
    this.patch({ profile: { name: name.trim() } });
  }

  filter(filters: QuestionFilters): Question[] {
    return filterQuestions(this.questions, filters);
  }

  getQuestion(id: string): Question | undefined {
    return getQuestionById(id);
  }

  getSavedAnswer(questionId: string): SavedAnswer | undefined {
    return this.state().answers[questionId];
  }

  saveAnswer(questionId: string, text: string, extras?: Partial<SavedAnswer>): void {
    const previous = this.state().answers[questionId];
    const next: SavedAnswer = {
      questionId,
      text,
      updatedAt: new Date().toISOString(),
      selfScore: extras?.selfScore ?? previous?.selfScore ?? null,
      revealed: extras?.revealed ?? previous?.revealed ?? false,
    };
    this.patch({
      answers: { ...this.state().answers, [questionId]: next },
    });
  }

  startSession(draft: SessionDraft): PracticeSession | null {
    const picked = pickSessionQuestions(this.questions, draft);
    if (picked.length === 0) {
      return null;
    }

    const session: PracticeSession = {
      id: createId('sesion'),
      mode: draft.mode,
      startedAt: new Date().toISOString(),
      finishedAt: null,
      categories: draft.categories,
      levels: draft.levels,
      kinds: draft.kinds,
      questionIds: picked.map((question) => question.id),
      currentIndex: 0,
      answers: picked.map((question) => ({
        questionId: question.id,
        text: '',
        secondsUsed: 0,
        selfScore: null,
      })),
      timerEnabled: draft.timerEnabled,
      secondsPerQuestion: draft.secondsPerQuestion,
    };

    this.patch({
      sessions: [session, ...this.state().sessions],
      activeSessionId: session.id,
    });
    return session;
  }

  updateSessionAnswer(sessionId: string, questionId: string, patchAnswer: Partial<SessionAnswer>): void {
    const sessions = this.state().sessions.map((session) => {
      if (session.id !== sessionId) {
        return session;
      }
      return {
        ...session,
        answers: session.answers.map((answer) =>
          answer.questionId === questionId ? { ...answer, ...patchAnswer } : answer,
        ),
      };
    });
    this.patch({ sessions });

    const text = patchAnswer.text;
    if (typeof text === 'string') {
      this.saveAnswer(questionId, text);
    }
  }

  setSessionIndex(sessionId: string, index: number): void {
    const sessions = this.state().sessions.map((session) =>
      session.id === sessionId
        ? { ...session, currentIndex: Math.min(Math.max(index, 0), session.questionIds.length - 1) }
        : session,
    );
    this.patch({ sessions, activeSessionId: sessionId });
  }

  resumeSession(sessionId: string): void {
    this.patch({ activeSessionId: sessionId });
  }

  finishSession(sessionId: string): PracticeSession | null {
    let finished: PracticeSession | null = null;
    const sessions = this.state().sessions.map((session) => {
      if (session.id !== sessionId) {
        return session;
      }
      finished = { ...session, finishedAt: new Date().toISOString() };
      return finished;
    });
    this.patch({ sessions, activeSessionId: null });
    return finished;
  }

  sessionById(id: string): PracticeSession | undefined {
    return this.state().sessions.find((session) => session.id === id);
  }

  progressOf(session: PracticeSession): number {
    return sessionProgress(session);
  }

  scoreOf(session: PracticeSession): number | null {
    return averageScore(session.answers);
  }

  resetAll(): void {
    this.storage.clear();
    this.state.set(this.storage.read());
  }

  private patch(partial: Partial<AppState>): void {
    const next = { ...this.state(), ...partial };
    this.state.set(next);
    this.storage.write(next);
  }
}
