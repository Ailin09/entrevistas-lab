import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { PracticeStore } from './core/services/practice.store';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly store = inject(PracticeStore);

  protected readonly menuOpen = signal(false);
  protected readonly nameDraft = signal(this.store.profile().name);
  protected readonly displayName = computed(() => this.store.profile().name || 'colega');
  protected readonly practicedCount = this.store.practicedCount;
  protected readonly completedCount = computed(() => this.store.completedSessions().length);

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected saveName(): void {
    this.store.setName(this.nameDraft());
  }
}
