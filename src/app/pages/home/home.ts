import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATEGORIES, categoryLabel, levelLabel } from '../../core/models/question.model';
import { PracticeStore } from '../../core/services/practice.store';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomePage {
  private readonly store = inject(PracticeStore);

  protected readonly categories = CATEGORIES;
  protected readonly practiced = this.store.practicedCount;
  protected readonly completed = computed(() => this.store.completedSessions().length);
  protected readonly inProgress = computed(() => this.store.inProgressSessions().length);
  protected readonly average = this.store.averageSelfScore;
  protected readonly weekly = this.store.weekly;
  protected readonly featured = this.store.questions.slice(0, 4);
  protected readonly maxWeekly = computed(() => Math.max(1, ...this.weekly().map((day) => day.value)));
  protected readonly weekTotal = computed(() => this.weekly().reduce((sum, day) => sum + day.value, 0));

  protected categoryLabel = categoryLabel;
  protected levelLabel = levelLabel;

  protected countFor(categoryId: string): number {
    return this.store.questions.filter((question) => question.category === categoryId).length;
  }
}
