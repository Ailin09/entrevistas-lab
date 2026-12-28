import { Component, OnDestroy, effect, input, output, signal } from '@angular/core';

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start(): void;
  stop(): void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
}

@Component({
  selector: 'app-answer-box',
  templateUrl: './answer-box.html',
  styleUrl: './answer-box.scss',
})
export class AnswerBox implements OnDestroy {
  readonly value = input('');
  readonly disabled = input(false);
  readonly placeholder = input('Escribí o hablá tu respuesta.');
  readonly valueChange = output<string>();

  protected readonly listening = signal(false);
  protected readonly micNote = signal('Podés escribir o hablar.');

  private recognition: SpeechRecognitionLike | null = null;
  private wantListen = false;

  constructor() {
    effect(() => {
      if (this.disabled() && this.wantListen) {
        this.stopMic();
      }
    });
  }

  ngOnDestroy(): void {
    this.stopMic();
  }

  protected onInput(value: string): void {
    this.valueChange.emit(value);
  }

  protected toggleMic(): void {
    if (this.disabled()) {
      return;
    }
    if (this.listening()) {
      this.stopMic();
      return;
    }
    this.startMic();
  }

  private startMic(): void {
    const SpeechRecognitionCtor = getSpeechRecognition();
    if (!SpeechRecognitionCtor) {
      this.micNote.set('Este navegador no permite dictado. Podés seguir escribiendo.');
      return;
    }

    this.wantListen = true;
    const recognition = new SpeechRecognitionCtor();
    recognition.lang = 'es-AR';
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const chunks: string[] = [];
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index];
        if (result?.isFinal) {
          const transcript = result[0]?.transcript?.trim();
          if (transcript) {
            chunks.push(transcript);
          }
        }
      }
      if (chunks.length === 0) {
        return;
      }
      const current = this.value().trim();
      const spoken = chunks.join(' ');
      this.valueChange.emit(current ? `${current} ${spoken}` : spoken);
    };
    recognition.onerror = () => {
      this.wantListen = false;
      this.listening.set(false);
      this.micNote.set('No pude usar el micrófono. Revisá el permiso del navegador.');
    };
    recognition.onend = () => {
      if (this.wantListen && !this.disabled()) {
        try {
          recognition.start();
          return;
        } catch {
          this.wantListen = false;
        }
      }
      this.listening.set(false);
      if (this.micNote() === 'Escuchando… hablá con naturalidad.') {
        this.micNote.set('Podés escribir o hablar.');
      }
    };

    this.recognition = recognition;
    this.listening.set(true);
    this.micNote.set('Escuchando… hablá con naturalidad.');
    recognition.start();
  }

  private stopMic(): void {
    this.wantListen = false;
    this.recognition?.stop();
    this.recognition = null;
    this.listening.set(false);
    if (this.micNote() === 'Escuchando… hablá con naturalidad.') {
      this.micNote.set('Podés escribir o hablar.');
    }
  }
}

function getSpeechRecognition(): (new () => SpeechRecognitionLike) | null {
  const candidate = window as Window & {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  return candidate.SpeechRecognition ?? candidate.webkitSpeechRecognition ?? null;
}
