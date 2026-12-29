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
    expect(store.completedSessions()[0]?.answers[0]?.evaluation?.score).toBe(1);
  });

  it('lets the interviewer evaluate a saved practice answer', () => {
    const store = TestBed.inject(PracticeStore);
    store.evaluateQuestion(
      'js-01',
      'var tiene alcance de función. let y const tienen alcance de bloque. const no permite reasignar el binding. let y const tienen zona muerta temporal.',
    );

    const saved = store.getSavedAnswer('js-01');
    expect(saved?.revealed).toBe(true);
    expect(saved?.evaluation?.score).toBeGreaterThanOrEqual(3);
    expect(saved?.autoScore).toBe(saved?.evaluation?.score);
    expect(store.meritPoints()).toBeGreaterThan(0);
    expect(store.meritGain()?.points).toBe(store.meritPoints());
  });

  it('keeps the best merit when a later answer scores lower', () => {
    const store = TestBed.inject(PracticeStore);
    store.evaluateQuestion(
      'js-01',
      'var tiene alcance de función. let y const tienen alcance de bloque. const no permite reasignar el binding. let y const tienen zona muerta temporal.',
    );
    const best = store.meritPoints();

    store.evaluateQuestion('js-01', 'no sé');

    expect(store.getSavedAnswer('js-01')?.bestAutoScore).toBeGreaterThanOrEqual(3);
    expect(store.meritPoints()).toBe(best);
  });

  it('adds a session bonus and clears merit when progress is reset', () => {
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

    store.finishSession(session!.id);
    expect(store.meritPoints()).toBe(42);
    expect(store.sessionMerit(store.completedSessions()[0]!)).toBe(42);

    store.resetAll();
    expect(store.meritPoints()).toBe(0);
    expect(store.meritGain()).toBeNull();
  });
});
