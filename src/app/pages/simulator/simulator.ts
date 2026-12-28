import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import {
  CATEGORIES,
  KINDS,
  LEVELS,
  CategoryId,
  Level,
  QuestionKind,
} from '../../core/models/question.model';
import { SessionMode } from '../../core/models/practice.model';
import { PracticeStore } from '../../core/services/practice.store';

@Component({
  selector: 'app-simulator',
  templateUrl: './simulator.html',
  styleUrl: './simulator.scss',
})
export class SimulatorPage {
  private readonly store = inject(PracticeStore);
  private readonly router = inject(Router);

  protected readonly categories = CATEGORIES;
  protected readonly levels = LEVELS;
  protected readonly kinds = KINDS;
  protected readonly selectedCategories = signal<CategoryId[]>([]);
  protected readonly selectedLevels = signal<Level[]>([]);
  protected readonly selectedKinds = signal<QuestionKind[]>([]);
  protected readonly count = signal(5);
  protected readonly mode = signal<SessionMode>('entrevista');
  protected readonly timerEnabled = signal(true);
  protected readonly secondsPerQuestion = signal(120);
  protected readonly error = signal('');
  protected readonly moreOpen = signal(false);

  protected toggleCategory(id: CategoryId): void {
    this.selectedCategories.update((current) => this.toggle(current, id));
  }

  protected toggleLevel(id: Level): void {
    this.selectedLevels.update((current) => this.toggle(current, id));
  }

  protected toggleKind(id: QuestionKind): void {
    this.selectedKinds.update((current) => this.toggle(current, id));
  }

  protected toggleMore(): void {
    this.moreOpen.update((open) => !open);
  }

  protected start(): void {
    const session = this.store.startSession({
      mode: this.mode(),
      categories: this.selectedCategories(),
      levels: this.selectedLevels(),
      kinds: this.selectedKinds(),
      count: this.count(),
      timerEnabled: this.timerEnabled(),
      secondsPerQuestion: this.secondsPerQuestion(),
    });

    if (!session) {
      this.error.set('No hay preguntas para esa combinación. Probá con menos filtros.');
      return;
    }

    void this.router.navigateByUrl('/entrevista');
  }

  private toggle<T>(current: T[], id: T): T[] {
    return current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
  }
}
