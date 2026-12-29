import { Component, OnDestroy, computed, effect, inject, signal, untracked } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { AnswerEvaluation } from '../../core/models/practice.model';
import { categoryLabel, kindLabel, levelLabel } from '../../core/models/question.model';
import { PracticeStore } from '../../core/services/practice.store';
import { InterviewerCue } from '../../core/utils/interviewer.script';
import { pointsForScore } from '../../core/utils/merit';
import { formatDuration } from '../../core/utils/practice.utils';
import { AnswerBox } from '../../shared/answer-box/answer-box';
import { InterviewerPanel } from '../../shared/interviewer/interviewer';

@Component({
  selector: 'app-practice',
  imports: [RouterLink, InterviewerPanel, AnswerBox],
  templateUrl: './practice.html',
  styleUrl: './practice.scss',
})
export class PracticePage implements OnDestroy {
  private readonly store = inject(PracticeStore);
  private readonly route = inject(ActivatedRoute);
  private timerId: number | null = null;

  private readonly questionId = toSignal(this.route.paramMap.pipe(map((params) => params.get('id') ?? '')), {
    initialValue: this.route.snapshot.paramMap.get('id') ?? '',
  });

  protected readonly question = computed(() => this.store.getQuestion(this.questionId()));
  protected readonly draft = signal('');
  protected readonly revealed = signal(false);
  protected readonly timerOn = signal(false);
  protected readonly remaining = signal(0);
  protected readonly selfScore = signal<number | null>(null);
  protected readonly evaluation = signal<AnswerEvaluation | null>(null);
  protected readonly savedNote = signal('');
  protected readonly quiet = signal(true);
  protected readonly cue = signal<InterviewerCue>({
    mood: 'waiting',
    status: 'En silencio',
    message: 'Tomate tu tiempo. Cuando termines, te dejo mi devolución.',
  });

  protected readonly categoryLabel = categoryLabel;
  protected readonly levelLabel = levelLabel;
  protected readonly kindLabel = kindLabel;
  protected readonly formatDuration = formatDuration;
  protected readonly pointsForScore = pointsForScore;

  constructor() {
    effect(() => {
      const questionId = this.questionId();
      untracked(() => {
        const question = this.store.getQuestion(questionId);
        this.stopTimer();
        this.savedNote.set('');
        if (!question) {
          this.draft.set('');
          this.revealed.set(false);
          this.selfScore.set(null);
          this.evaluation.set(null);
          this.remaining.set(0);
          return;
        }
        const saved = this.store.getSavedAnswer(question.id);
        this.draft.set(saved?.text ?? '');
        this.revealed.set(saved?.revealed ?? false);
        this.selfScore.set(saved?.selfScore ?? null);
        this.evaluation.set(saved?.evaluation ?? null);
        this.remaining.set(question.recommendedSeconds);
        this.quiet.set(true);
        this.cue.set(
          saved?.evaluation
            ? {
                mood: 'speaking',
                status: `Evaluación ${saved.evaluation.score}/5`,
                message: saved.evaluation.summary,
              }
            : {
                mood: 'waiting',
                status: 'En silencio',
                message: 'Tomate tu tiempo. Cuando termines, te dejo mi devolución.',
              },
        );
      });
    });
  }

  ngOnDestroy(): void {
    this.stopTimer();
  }

  protected onDraft(value: string): void {
    this.draft.set(value);
    const question = this.question();
    if (question) {
      this.store.saveAnswer(question.id, value, {
        revealed: this.revealed(),
        selfScore: this.selfScore(),
      });
      this.savedNote.set('Borrador guardado');
    }
  }

  protected toggleTimer(): void {
    if (this.timerOn()) {
      this.stopTimer();
      return;
    }
    const question = this.question();
    if (!question) {
      return;
    }
    if (this.remaining() <= 0) {
      this.remaining.set(question.recommendedSeconds);
    }
    this.timerOn.set(true);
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

  protected evaluate(): void {
    const question = this.question();
    if (!question) {
      return;
    }
    this.store.evaluateQuestion(question.id, this.draft());
    const saved = this.store.getSavedAnswer(question.id);
    this.revealed.set(true);
    this.evaluation.set(saved?.evaluation ?? null);
    this.quiet.set(true);
    if (saved?.evaluation) {
      this.cue.set({
        mood: 'speaking',
        status: `Evaluación ${saved.evaluation.score}/5`,
        message: saved.evaluation.summary,
      });
    }
  }

  protected rate(score: number): void {
    const question = this.question();
    if (!question) {
      return;
    }
    this.selfScore.set(score);
    this.store.saveAnswer(question.id, this.draft(), {
      revealed: this.revealed(),
      selfScore: score,
    });
  }

  private stopTimer(): void {
    this.timerOn.set(false);
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}
