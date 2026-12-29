import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATEGORIES } from '../../core/models/question.model';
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

  protected countFor(categoryId: string): number {
    return this.store.questions.filter((question) => question.category === categoryId).length;
  }
}
