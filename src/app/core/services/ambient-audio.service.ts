import { Injectable, effect, inject } from '@angular/core';
import { MusicId } from '../models/practice.model';
import { PrefsService } from './prefs.service';

@Injectable({ providedIn: 'root' })
export class AmbientAudioService {
  private readonly prefs = inject(PrefsService);
  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private nodes: AudioNode[] = [];
  private started = false;

  constructor() {
    effect(() => {
      const { music, volume } = this.prefs.prefs();
      if (this.master) {
        this.master.gain.value = music === 'off' ? 0 : volume;
      }
      if (this.started) {
        this.play(music);
      }
    });

    if (typeof window !== 'undefined') {
      window.addEventListener(
        'pointerdown',
        () => {
          if (this.prefs.prefs().music !== 'off') {
            void this.unlock();
          }
        },
        { once: true },
      );
    }
  }

  async unlock(): Promise<void> {
    this.ensureContext();
    if (this.context?.state === 'suspended') {
      await this.context.resume();
    }
    this.started = true;
    this.play(this.prefs.prefs().music);
  }

  private play(music: MusicId): void {
    this.stopNodes();
    if (!this.context || !this.master || music === 'off') {
      return;
    }

    const noise = this.context.createBufferSource();
    noise.buffer = this.noiseBuffer();
    noise.loop = true;

    const filter = this.context.createBiquadFilter();
    const gain = this.context.createGain();

    if (music === 'lluvia') {
      filter.type = 'bandpass';
      filter.frequency.value = 1800;
      gain.gain.value = 0.35;
    } else if (music === 'mar') {
      filter.type = 'lowpass';
      filter.frequency.value = 520;
      gain.gain.value = 0.55;
      const lfo = this.context.createOscillator();
      const lfoGain = this.context.createGain();
      lfo.frequency.value = 0.08;
      lfoGain.gain.value = 0.22;
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);
      lfo.start();
      this.nodes.push(lfo, lfoGain);
    } else {
      filter.type = 'lowpass';
      filter.frequency.value = 900;
      gain.gain.value = 0.28;
      const tone = this.context.createOscillator();
      const toneGain = this.context.createGain();
      tone.type = 'sine';
      tone.frequency.value = 196;
      toneGain.gain.value = 0.03;
      tone.connect(toneGain);
      toneGain.connect(this.master);
      tone.start();
      this.nodes.push(tone, toneGain);
    }

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    noise.start();
    this.nodes.push(noise, filter, gain);
  }

  private ensureContext(): void {
    if (this.context) {
      return;
    }
    this.context = new AudioContext();
    this.master = this.context.createGain();
    this.master.gain.value = this.prefs.prefs().volume;
    this.master.connect(this.context.destination);
  }

  private noiseBuffer(): AudioBuffer {
    const context = this.context!;
    const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let index = 0; index < data.length; index += 1) {
      data[index] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  private stopNodes(): void {
    for (const node of this.nodes) {
      try {
        if ('stop' in node && typeof node.stop === 'function') {
          node.stop();
        }
        node.disconnect();
      } catch {
        // The node may already be stopped.
      }
    }
    this.nodes = [];
  }
}
