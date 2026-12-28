import { Injectable } from '@angular/core';
import { AppState } from '../models/practice.model';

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
        answers: parsed.answers ?? {},
        sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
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
