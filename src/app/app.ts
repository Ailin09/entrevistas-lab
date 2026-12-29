import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MusicId, ThemeId } from './core/models/practice.model';
import { AmbientAudioService } from './core/services/ambient-audio.service';
import { PracticeStore } from './core/services/practice.store';
import { PrefsService } from './core/services/prefs.service';
import { MeritPanel } from './shared/merit/merit';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MeritPanel],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly prefs = inject(PrefsService);
  private readonly audio = inject(AmbientAudioService);
  private readonly store = inject(PracticeStore);

  protected readonly menuOpen = signal(false);
  protected readonly nameDraft = signal(this.store.profile().name);
  protected readonly meritGain = this.store.meritGain;
  protected readonly meritPoints = this.store.meritPoints;
  protected readonly theme = computed(() => this.prefs.prefs().theme);
  protected readonly music = computed(() => this.prefs.prefs().music);
  protected readonly themes: { id: ThemeId; label: string }[] = [
    { id: 'claro', label: 'Claro' },
    { id: 'oscuro', label: 'Oscuro' },
    { id: 'selva', label: 'Selva' },
    { id: 'mar', label: 'Mar' },
  ];
  protected readonly tracks: { id: MusicId; label: string }[] = [
    { id: 'off', label: 'Silencio' },
    { id: 'lluvia', label: 'Lluvia' },
    { id: 'mar', label: 'Mar' },
    { id: 'bosque', label: 'Bosque' },
  ];

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected saveName(): void {
    this.store.setName(this.nameDraft());
  }

  protected async setTheme(theme: ThemeId): Promise<void> {
    this.prefs.setTheme(theme);
  }

  protected async setMusic(music: MusicId): Promise<void> {
    this.prefs.setMusic(music);
    if (music !== 'off') {
      await this.audio.unlock();
    }
  }
}
