import { Component, computed, inject, input } from '@angular/core';
import { PracticeStore } from '../../core/services/practice.store';

@Component({
  selector: 'app-merit',
  templateUrl: './merit.html',
  styleUrl: './merit.scss',
})
export class MeritPanel {
  private readonly store = inject(PracticeStore);

  readonly compact = input(false);
  readonly tone = input<'light' | 'sidebar'>('light');

  protected readonly points = this.store.meritPoints;
  protected readonly rank = this.store.meritRank;
  protected readonly next = this.store.meritNext;
  protected readonly progress = this.store.meritProgress;
  protected readonly gained = computed(() => this.store.meritGain() !== null);

  protected remaining(): string {
    const next = this.next();
    if (!next) {
      return 'Rango máximo';
    }
    return `${next.min - this.points()} para ${next.name}`;
  }
}
