import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { categoryLabel } from '../../core/models/question.model';
import { PracticeSession } from '../../core/models/practice.model';
import { PracticeStore } from '../../core/services/practice.store';

@Component({
  selector: 'app-history',
  imports: [RouterLink, DatePipe],
  templateUrl: './history.html',
  styleUrl: './history.scss',
})
export class HistoryPage {
  private readonly store = inject(PracticeStore);
  private readonly router = inject(Router);

  protected readonly sessions = computed(() => this.store.sessions());

  protected progress(sessionId: string): number {
    const session = this.store.sessionById(sessionId);
    return session ? this.store.progressOf(session) : 0;
  }

  protected resume(sessionId: string): void {
    this.store.resumeSession(sessionId);
    void this.router.navigateByUrl('/entrevista');
  }

  protected topics(session: PracticeSession): string {
    if (session.categories.length === 0) {
      return 'Todos los temas';
    }
    return session.categories.map((category) => categoryLabel(category)).join(', ');
  }

  protected merit(session: PracticeSession): number {
    return this.store.sessionMerit(session);
  }

  protected score(session: PracticeSession): string {
    const auto = this.store.autoScoreOf(session);
    const self = this.store.scoreOf(session);
    const interviewer = auto === null ? 'entrevistadora sin evaluar' : `entrevistadora ${auto}`;
    const mine = self === null ? 'autoevaluación pendiente' : `autoevaluación ${self}`;
    return `${interviewer} · ${mine}`;
  }
}
