import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { categoryLabel, levelLabel } from '../../core/models/question.model';
import { PracticeStore } from '../../core/services/practice.store';

@Component({
  selector: 'app-review',
  imports: [RouterLink],
  templateUrl: './review.html',
  styleUrl: './review.scss',
})
export class ReviewPage {
  private readonly store = inject(PracticeStore);
  private readonly route = inject(ActivatedRoute);

  protected readonly session = computed(() =>
    this.store.sessionById(this.route.snapshot.paramMap.get('id') ?? ''),
  );
  protected readonly categoryLabel = categoryLabel;
  protected readonly levelLabel = levelLabel;

  protected score(): number | null {
    const session = this.session();
    return session ? this.store.scoreOf(session) : null;
  }

  protected autoScore(): number | null {
    const session = this.session();
    return session ? this.store.autoScoreOf(session) : null;
  }

  protected sessionMerit(): number {
    const session = this.session();
    return session ? this.store.sessionMerit(session) : 0;
  }

  protected question(id: string) {
    return this.store.getQuestion(id);
  }

  protected rate(questionId: string, score: number): void {
    const session = this.session();
    if (!session) {
      return;
    }
    this.store.updateSessionAnswer(session.id, questionId, { selfScore: score });
    const text = session.answers.find((answer) => answer.questionId === questionId)?.text ?? '';
    this.store.saveAnswer(questionId, text, { selfScore: score, revealed: true });
  }
}
