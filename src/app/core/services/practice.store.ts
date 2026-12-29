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
import { evaluateAnswer } from '../utils/evaluate-answer';
import { SESSION_BONUS, nextRank, pointsForScore, rankFor, rankProgress } from '../utils/merit';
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
  private gainTimer: number | null = null;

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

  readonly averageSelfScore = computed(() => averageOf(Object.values(this.state().answers).map((answer) => answer.selfScore)));

  readonly averageAutoScore = computed(() => averageOf(Object.values(this.state().answers).map((answer) => answer.autoScore)));
  readonly meritGain = signal<{ points: number } | null>(null);
  readonly meritPoints = computed(() => this.pointsFrom(this.state()));
  readonly meritRank = computed(() => rankFor(this.meritPoints()));
  readonly meritNext = computed(() => nextRank(this.meritPoints()));
  readonly meritProgress = computed(() => rankProgress(this.meritPoints()));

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
      autoScore: extras?.autoScore ?? previous?.autoScore ?? null,
      bestAutoScore: bestScore(previous?.bestAutoScore ?? previous?.autoScore ?? null, extras?.autoScore ?? extras?.bestAutoScore ?? null),
      evaluation: extras?.evaluation ?? previous?.evaluation ?? null,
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
        autoScore: null,
        evaluation: null,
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

  evaluateQuestion(questionId: string, text: string): void {
    const question = this.getQuestion(questionId);
    if (!question) {
      return;
    }
    const before = this.meritPoints();
    const evaluation = evaluateAnswer(question, text);
    this.saveAnswer(questionId, text, {
      autoScore: evaluation.score,
      evaluation,
      revealed: true,
    });
    this.announceGain(before);
  }

  clearMeritGain(): void {
    this.meritGain.set(null);
    this.clearGainTimer();
  }

  finishSession(sessionId: string): PracticeSession | null {
    const before = this.meritPoints();
    let finished: PracticeSession | null = null;
    const sessions = this.state().sessions.map((session) => {
      if (session.id !== sessionId) {
        return session;
      }
      const answers = session.answers.map((answer) => {
        const question = this.getQuestion(answer.questionId);
        if (!question) {
          return answer;
        }
        const evaluation = evaluateAnswer(question, answer.text);
        this.saveAnswer(answer.questionId, answer.text, {
          autoScore: evaluation.score,
          evaluation,
          revealed: true,
        });
        return { ...answer, autoScore: evaluation.score, evaluation };
      });
      finished = { ...session, answers, finishedAt: new Date().toISOString() };
      return finished;
    });
    this.patch({ sessions, activeSessionId: null });
    this.announceGain(before);
    return finished;
  }

  sessionMerit(session: PracticeSession): number {
    const answerPoints = session.answers.reduce((sum, answer) => sum + pointsForScore(answer.autoScore), 0);
    return answerPoints + (session.finishedAt ? SESSION_BONUS : 0);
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

  autoScoreOf(session: PracticeSession): number | null {
    const scores = session.answers
      .map((answer) => answer.autoScore)
      .filter((score): score is number => score !== null);
    if (scores.length === 0) {
      return null;
    }
    return Math.round((scores.reduce((sum, score) => sum + score, 0) / scores.length) * 10) / 10;
  }

  resetAll(): void {
    this.storage.clear();
    this.state.set(this.storage.read());
    this.clearMeritGain();
  }

  private pointsFrom(state: AppState): number {
    const answerPoints = Object.values(state.answers).reduce(
      (sum, answer) => sum + pointsForScore(answer.bestAutoScore ?? answer.autoScore),
      0,
    );
    const sessionPoints = state.sessions.filter((session) => session.finishedAt).length * SESSION_BONUS;
    return answerPoints + sessionPoints;
  }

  private announceGain(before: number): void {
    const gained = this.meritPoints() - before;
    if (gained > 0) {
      this.meritGain.set({ points: gained });
      this.clearGainTimer();
      this.gainTimer = window.setTimeout(() => this.clearMeritGain(), 2400);
    }
  }

  private clearGainTimer(): void {
    if (this.gainTimer !== null) {
      window.clearTimeout(this.gainTimer);
      this.gainTimer = null;
    }
  }

  private patch(partial: Partial<AppState>): void {
    const next = { ...this.state(), ...partial };
    this.state.set(next);
    this.storage.write(next);
  }
}

function bestScore(previous: number | null, incoming: number | null): number | null {
  if (previous === null) {
    return incoming;
  }
  if (incoming === null) {
    return previous;
  }
  return Math.max(previous, incoming);
}

function averageOf(values: Array<number | null>): number | null {
  const scores = values.filter((score): score is number => score !== null);
  if (scores.length === 0) {
    return null;
  }
  return Math.round((scores.reduce((sum, score) => sum + score, 0) / scores.length) * 10) / 10;
}
