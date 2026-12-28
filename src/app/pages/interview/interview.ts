import { Component, OnDestroy, computed, effect, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { categoryLabel, levelLabel } from '../../core/models/question.model';
import { PracticeStore } from '../../core/services/practice.store';
import { formatDuration } from '../../core/utils/practice.utils';

@Component({
  selector: 'app-interview',
  imports: [RouterLink],
  templateUrl: './interview.html',
  styleUrl: './interview.scss',
})
export class InterviewPage implements OnDestroy {
  private readonly store = inject(PracticeStore);
  private readonly router = inject(Router);
  private timerId: number | null = null;
  private startedAt = Date.now();
  private lastTimerKey = '';

  protected readonly session = this.store.activeSession;
  protected readonly remaining = signal(0);
  protected readonly showGuide = signal(false);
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
      this.stopTimer();
      if (!session || !question || !session.timerEnabled) {
        this.remaining.set(session?.secondsPerQuestion ?? 0);
        return;
      }
      this.remaining.set(session.secondsPerQuestion);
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
    });
  }

  ngOnDestroy(): void {
    this.stopTimer();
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
    if (!session) {
      return;
    }
    this.store.setSessionIndex(session.id, session.currentIndex - 1);
  }

  protected next(): void {
    const session = this.session();
    if (!session) {
      return;
    }
    if (this.isLast()) {
      this.finish();
      return;
    }
    this.store.setSessionIndex(session.id, session.currentIndex + 1);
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

  private stopTimer(): void {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}
