import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  CATEGORIES,
  KINDS,
  LEVELS,
  categoryLabel,
  kindLabel,
  levelLabel,
  CategoryId,
  Level,
  QuestionKind,
} from '../../core/models/question.model';
import { PracticeStore } from '../../core/services/practice.store';

@Component({
  selector: 'app-bank',
  imports: [RouterLink],
  templateUrl: './bank.html',
  styleUrl: './bank.scss',
})
export class BankPage {
  private readonly store = inject(PracticeStore);
  private readonly route = inject(ActivatedRoute);

  protected readonly categories = CATEGORIES;
  protected readonly levels = LEVELS;
  protected readonly kinds = KINDS;
  protected readonly query = signal('');
  protected readonly category = signal<CategoryId | 'all'>('all');
  protected readonly level = signal<Level | 'all'>('all');
  protected readonly kind = signal<QuestionKind | 'all'>('all');
  protected readonly filtersOpen = signal(false);

  protected readonly results = computed(() =>
    this.store.filter({
      query: this.query(),
      category: this.category(),
      level: this.level(),
      kind: this.kind(),
    }),
  );

  constructor() {
    const initial = this.route.snapshot.queryParamMap.get('categoria');
    if (initial && CATEGORIES.some((item) => item.id === initial)) {
      this.category.set(initial as CategoryId);
      this.filtersOpen.set(true);
    }
  }

  protected categoryLabel = categoryLabel;
  protected levelLabel = levelLabel;
  protected kindLabel = kindLabel;

  protected hasAnswer(id: string): boolean {
    return Boolean(this.store.getSavedAnswer(id)?.text.trim());
  }

  protected toggleFilters(): void {
    this.filtersOpen.update((open) => !open);
  }
}
