import { TestBed } from '@angular/core/testing';
import { PracticeStore } from './practice.store';
import { STORAGE_KEY } from './storage.service';

describe('PracticeStore', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  it('saves answers and profile in localStorage', () => {
    const store = TestBed.inject(PracticeStore);
    store.setName('Ailín');
    store.saveAnswer('js-01', 'const por defecto');

    expect(store.profile().name).toBe('Ailín');
    expect(store.getSavedAnswer('js-01')?.text).toBe('const por defecto');
    expect(localStorage.getItem(STORAGE_KEY)).toContain('Ailín');
  });

  it('starts an interview session with random questions', () => {
    const store = TestBed.inject(PracticeStore);
    const session = store.startSession({
      mode: 'entrevista',
      categories: ['humanas'],
      levels: ['junior'],
      kinds: [],
      count: 2,
      timerEnabled: true,
      secondsPerQuestion: 90,
    });

    expect(session).toBeTruthy();
    expect(session?.questionIds).toHaveLength(2);
    expect(store.activeSession()?.mode).toBe('entrevista');
  });

  it('finishes a session and keeps it in history', () => {
    const store = TestBed.inject(PracticeStore);
    const session = store.startSession({
      mode: 'practica',
      categories: ['css'],
      levels: [],
      kinds: [],
      count: 1,
      timerEnabled: false,
      secondsPerQuestion: 60,
    });

    expect(session).toBeTruthy();
    store.finishSession(session!.id);
    expect(store.completedSessions()).toHaveLength(1);
    expect(store.activeSession()).toBeNull();
  });
});
