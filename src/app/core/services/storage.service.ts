import { Injectable } from '@angular/core';
import { AppState, PracticeSession, SavedAnswer, SessionAnswer } from '../models/practice.model';

export const STORAGE_KEY = 'entrevistas-lab:v1';

export const EMPTY_STATE: AppState = {
  profile: { name: '' },
  answers: {},
  sessions: [],
  activeSessionId: null,
};

@Injectable({ providedIn: 'root' })
export class StorageService {
  read(): AppState {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return structuredClone(EMPTY_STATE);
      }

      const parsed = JSON.parse(raw) as Partial<AppState>;
      return {
        profile: { name: parsed.profile?.name ?? '' },
        answers: normalizeAnswers(parsed.answers),
        sessions: Array.isArray(parsed.sessions) ? parsed.sessions.map(normalizeSession) : [],
        activeSessionId: parsed.activeSessionId ?? null,
      };
    } catch {
      return structuredClone(EMPTY_STATE);
    }
  }

  write(state: AppState): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  clear(): void {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function normalizeAnswers(answers: Record<string, SavedAnswer> | undefined): Record<string, SavedAnswer> {
  if (!answers) {
    return {};
  }
  return Object.fromEntries(
    Object.entries(answers).map(([id, answer]) => [
      id,
      {
        questionId: answer.questionId ?? id,
        text: answer.text ?? '',
        updatedAt: answer.updatedAt ?? new Date().toISOString(),
        selfScore: answer.selfScore ?? null,
        autoScore: answer.autoScore ?? null,
        bestAutoScore: answer.bestAutoScore ?? answer.autoScore ?? null,
        evaluation: answer.evaluation ?? null,
        revealed: Boolean(answer.revealed),
      },
    ]),
  );
}

function normalizeSession(session: PracticeSession): PracticeSession {
  return {
    ...session,
    answers: (session.answers ?? []).map(
      (answer: SessionAnswer): SessionAnswer => ({
        questionId: answer.questionId,
        text: answer.text ?? '',
        secondsUsed: answer.secondsUsed ?? 0,
        selfScore: answer.selfScore ?? null,
        autoScore: answer.autoScore ?? null,
        evaluation: answer.evaluation ?? null,
      }),
    ),
  };
}
