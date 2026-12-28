import { Component, OnDestroy, effect, input, signal } from '@angular/core';
import { INTERVIEWER_NAME, INTERVIEWER_ROLE, InterviewerMood } from '../../core/utils/interviewer.script';

@Component({
  selector: 'app-interviewer',
  templateUrl: './interviewer.html',
  styleUrl: './interviewer.scss',
})
export class InterviewerPanel implements OnDestroy {
  readonly mood = input<InterviewerMood>('waiting');
  readonly status = input('En llamada');
  readonly message = input('');
  readonly quiet = input(false);

  protected readonly name = INTERVIEWER_NAME;
  protected readonly role = INTERVIEWER_ROLE;
  protected readonly visibleText = signal('');
  protected readonly typing = signal(false);

  private timerId: number | null = null;

  constructor() {
    effect(() => {
      const message = this.message();
      if (this.quiet()) {
        this.stopTyping();
        this.visibleText.set(message);
        this.typing.set(false);
        return;
      }
      this.startTyping(message);
    });
  }

  ngOnDestroy(): void {
    this.stopTyping();
  }

  private startTyping(message: string): void {
    this.stopTyping();
    const reduceMotion =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!message || reduceMotion) {
      this.visibleText.set(message);
      this.typing.set(false);
      return;
    }

    this.visibleText.set('');
    this.typing.set(true);
    let index = 0;
    this.timerId = window.setInterval(() => {
      index += 1;
      this.visibleText.set(message.slice(0, index));
      if (index >= message.length) {
        this.stopTyping();
        this.typing.set(false);
      }
    }, 18);
  }

  private stopTyping(): void {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}
