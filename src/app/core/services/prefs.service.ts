import { Injectable, signal } from '@angular/core';
import { MusicId, ThemeId, UiPrefs } from '../models/practice.model';

const PREFS_KEY = 'entrevistas-lab:prefs';

const DEFAULT_PREFS: UiPrefs = {
  theme: 'claro',
  music: 'off',
  volume: 0.22,
};

@Injectable({ providedIn: 'root' })
export class PrefsService {
  readonly prefs = signal<UiPrefs>(this.read());

  constructor() {
    this.applyTheme(this.prefs().theme);
  }

  setTheme(theme: ThemeId): void {
    this.update({ theme });
    this.applyTheme(theme);
  }

  setMusic(music: MusicId): void {
    this.update({ music });
  }

  setVolume(volume: number): void {
    this.update({ volume: Math.min(1, Math.max(0, volume)) });
  }

  private update(partial: Partial<UiPrefs>): void {
    const next = { ...this.prefs(), ...partial };
    this.prefs.set(next);
    localStorage.setItem(PREFS_KEY, JSON.stringify(next));
  }

  private read(): UiPrefs {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (!raw) {
        return { ...DEFAULT_PREFS };
      }
      const parsed = JSON.parse(raw) as Partial<UiPrefs>;
      return {
        theme: isTheme(parsed.theme) ? parsed.theme : DEFAULT_PREFS.theme,
        music: isMusic(parsed.music) ? parsed.music : DEFAULT_PREFS.music,
        volume: typeof parsed.volume === 'number' ? parsed.volume : DEFAULT_PREFS.volume,
      };
    } catch {
      return { ...DEFAULT_PREFS };
    }
  }

  private applyTheme(theme: ThemeId): void {
    document.documentElement.setAttribute('data-theme', theme);
  }
}

function isTheme(value: unknown): value is ThemeId {
  return value === 'claro' || value === 'oscuro' || value === 'selva' || value === 'mar';
}

function isMusic(value: unknown): value is MusicId {
  return value === 'off' || value === 'lluvia' || value === 'mar' || value === 'bosque';
}
