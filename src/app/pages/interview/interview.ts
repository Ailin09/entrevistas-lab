import { Component, OnDestroy, computed, effect, inject, signal, untracked } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { categoryLabel, levelLabel } from '../../core/models/question.model';
import { PracticeStore } from '../../core/services/practice.store';
import { InterviewerCue, openingCue, questionCue } from '../../core/utils/interviewer.script';
import { formatDuration } from '../../core/utils/practice.utils';
import { AnswerBox } from '../../shared/answer-box/answer-box';
import { InterviewerPanel } from '../../shared/interviewer/interviewer';

@Component({
  selector: 'app-interview',
  imports: [RouterLink, InterviewerPanel, AnswerBox],
  templateUrl: './interview.html',
  styleUrl: './interview.scss',
})
export class InterviewPage implements OnDestroy {
  private readonly store = inject(PracticeStore);
  private readonly router = inject(Router);
  private timerId: number | null = null;
  private cueId: number | null = null;
  private startedAt = Date.now();
  private lastTimerKey = '';
  private opened = false;

  protected readonly session = this.store.activeSession;
  protected readonly remaining = signal(0);
  protected readonly showGuide = signal(false);
  protected readonly questionReady = signal(false);
  protected readonly transitioning = signal(false);
  protected readonly quiet = signal(false);
  protected readonly cue = signal<InterviewerCue>(openingCue('', 'entrevista'));
  protected readonly formatDuration = formatDuration;
  protected readonly categoryLabel = categoryLabel;
  protected readonly levelLabel = levelLabel;

  protected readonly currentQuestion = computed(() => {
    const session = this.session();
    if (!session) {
      return undefined;
    }
    const id = session.questionIds[session.currentIndex];
    return id ? this.store.getQuestion(id) : undefined;
  });

  protected readonly currentAnswer = computed(() => {
    const session = this.session();
    const question = this.currentQuestion();
    if (!session || !question) {
      return '';
    }
    return session.answers.find((answer) => answer.questionId === question.id)?.text ?? '';
  });

  protected readonly isLast = computed(() => {
    const session = this.session();
    return !!session && session.currentIndex === session.questionIds.length - 1;
  });

  constructor() {
    effect(() => {
      const session = this.session();
      const question = this.currentQuestion();
      const key = session ? `${session.id}:${session.currentIndex}:${session.timerEnabled}` : '';
      if (key === this.lastTimerKey) {
        return;
      }
      this.lastTimerKey = key;
      this.showGuide.set(false);
      this.transitioning.set(false);
      this.stopTimer();

      if (!session || !question) {
        this.questionReady.set(false);
        return;
      }

      this.remaining.set(session.secondsPerQuestion);
      untracked(() =>
        this.beginQuestion(
          session.mode,
          session.currentIndex,
          session.questionIds.length,
          session.timerEnabled,
          session.secondsPerQuestion,
        ),
      );
    });
  }

  ngOnDestroy(): void {
    this.stopTimer();
    this.clearCueTimer();
  }

  protected onDraft(value: string): void {
    const session = this.session();
    const question = this.currentQuestion();
    if (!session || !question) {
      return;
    }
    this.store.updateSessionAnswer(session.id, question.id, {
      text: value,
      secondsUsed: Math.round((Date.now() - this.startedAt) / 1000),
    });
  }

  protected revealPracticeGuide(): void {
    if (this.session()?.mode === 'practica') {
      this.showGuide.set(true);
    }
  }

  protected previous(): void {
    const session = this.session();
    if (!session || this.transitioning()) {
      return;
    }
    this.store.setSessionIndex(session.id, session.currentIndex - 1);
  }

  protected next(): void {
    const session = this.session();
    if (!session || this.transitioning() || !this.questionReady()) {
      return;
    }
    this.transitioning.set(true);
    this.questionReady.set(false);
    this.quiet.set(false);
    this.stopTimer();
    this.cue.set({
      mood: this.isLast() ? 'closing' : 'speaking',
      status: this.isLast() ? 'Cerramos' : 'Siguiente',
      message: this.isLast()
        ? 'Gracias. Ahora revisamos juntos cómo respondiste.'
        : 'Bien. Pasemos a la siguiente, sin apuro.',
    });
    this.clearCueTimer();
    this.cueId = window.setTimeout(() => {
      if (this.isLast()) {
        this.finish();
        return;
      }
      this.store.setSessionIndex(session.id, session.currentIndex + 1);
    }, 700);
  }

  protected finish(): void {
    const session = this.session();
    if (!session) {
      return;
    }
    const finished = this.store.finishSession(session.id);
    if (finished) {
      void this.router.navigate(['/resultado', finished.id]);
    }
  }

  private beginQuestion(
    mode: 'entrevista' | 'practica',
    index: number,
    total: number,
    timerEnabled: boolean,
    secondsPerQuestion: number,
  ): void {
    this.questionReady.set(false);
    this.transitioning.set(false);
    this.quiet.set(false);
    const name = this.store.profile().name;
    const first = !this.opened && index === 0;
    this.opened = true;
    this.cue.set(first ? openingCue(name, mode) : questionCue(index, total, mode));
    this.clearCueTimer();
    this.cueId = window.setTimeout(() => {
      this.questionReady.set(true);
      this.quiet.set(true);
      this.cue.set({
        mood: 'waiting',
        status: 'En silencio',
        message: 'Tomate tu tiempo. Cuando termines, sigo yo.',
      });
      if (timerEnabled) {
        this.startTimer(secondsPerQuestion);
      }
    }, first ? 1800 : 1100);
  }

  private startTimer(secondsPerQuestion: number): void {
    this.stopTimer();
    this.remaining.set(secondsPerQuestion);
    this.startedAt = Date.now();
    this.timerId = window.setInterval(() => {
      this.remaining.update((value) => {
        if (value <= 1) {
          this.stopTimer();
          return 0;
        }
        return value - 1;
      });
    }, 1000);
  }

  private stopTimer(): void {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  private clearCueTimer(): void {
    if (this.cueId !== null) {
      window.clearTimeout(this.cueId);
      this.cueId = null;
    }
  }
}
