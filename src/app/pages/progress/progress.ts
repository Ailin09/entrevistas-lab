import { Component, computed, inject } from '@angular/core';
import { CATEGORIES, categoryLabel } from '../../core/models/question.model';
import { PracticeStore } from '../../core/services/practice.store';
import { MeritPanel } from '../../shared/merit/merit';

@Component({
  selector: 'app-progress',
  templateUrl: './progress.html',
  styleUrl: './progress.scss',
  imports: [MeritPanel],
})
export class ProgressPage {
  private readonly store = inject(PracticeStore);

  protected readonly categories = CATEGORIES;
  protected readonly practiced = this.store.practicedCount;
  protected readonly total = this.store.questions.length;
  protected readonly average = this.store.averageSelfScore;
  protected readonly autoAverage = this.store.averageAutoScore;
  protected readonly completed = computed(() => this.store.completedSessions().length);
  protected readonly coverage = computed(() => Math.round((this.practiced() / this.total) * 100));
  protected readonly categoryLabel = categoryLabel;

  protected practicedIn(categoryId: string): number {
    return this.store.questions.filter(
      (question) => question.category === categoryId && this.store.getSavedAnswer(question.id)?.text.trim(),
    ).length;
  }

  protected totalIn(categoryId: string): number {
    return this.store.questions.filter((question) => question.category === categoryId).length;
  }

  protected reset(): void {
    if (confirm('Esto borra respuestas, sesiones, mérito y tu nombre en este navegador. ¿Seguimos?')) {
      this.store.resetAll();
    }
  }
}
