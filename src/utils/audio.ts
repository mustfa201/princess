/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// A simple synthesizer using the Web Audio API to create a gentle, magical music box sound
export class MusicBox {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private activeOscillators: { osc: OscillatorNode; gain: GainNode }[] = [];
  private melodyTimeout: NodeJS.Timeout | null = null;

  constructor() {
    // Initialized on first interaction to comply with browser autoplay policies
  }

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  // Play a beautiful, gentle chime plucking sound at a given frequency
  public playNote(freq: number, duration: number = 1.2) {
    try {
      this.init();
      if (!this.ctx) return;

      // Resume context if suspended
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }

      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();

      // Triangle or Sine wave provides that warm, sweet music box quality
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      // Create a gentle bell-like decay envelope
      gainNode.gain.setValueAtTime(0, this.ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.18, this.ctx.currentTime + 0.05);
      gainNode.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

      osc.connect(gainNode);
      gainNode.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);

      // Store references to clean up
      const item = { osc, gain: gainNode };
      this.activeOscillators.push(item);
      setTimeout(() => {
        this.activeOscillators = this.activeOscillators.filter(x => x !== item);
      }, duration * 1000);
    } catch (e) {
      console.warn('Audio not initialized or supported:', e);
    }
  }

  // Plays a beautiful romantic chime cascade
  public playChimes() {
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      setTimeout(() => this.playNote(freq, 1.5), idx * 120);
    });
  }

  // Plays a classic tender melody (Canon in D excerpt, transposed or twinkles)
  public playLoveMelody(onNotePlayed?: (noteName: string) => void) {
    if (this.isPlaying) return;
    this.init();
    this.isPlaying = true;

    // Melody: Canon in D block notes (chords and melody)
    // Frequencies: F#4 Autoplucked
    // [note, delay, name]
    const melody: [number, number, string][] = [
      [587.33, 0, 'D5'],   // D5
      [739.99, 400, 'F#5'], // F#5
      [880.00, 800, 'A5'],  // A5
      [1174.66, 1200, 'D6'], // D6

      [554.37, 1600, 'C#5'], // C#5
      [659.25, 2000, 'E5'],  // E5
      [880.00, 2400, 'A5'],  // A5
      [1108.73, 2800, 'C#6'], // C#6

      [493.88, 3200, 'B4'],  // B4
      [587.33, 3600, 'D5'],  // D5
      [739.99, 4000, 'F#5'], // F#5
      [987.77, 4400, 'B5'],  // B5

      [440.00, 4800, 'A4'],  // A4
      [554.37, 5200, 'C#5'], // C#5
      [659.25, 5600, 'E5'],  // E5
      [880.00, 6000, 'A5'],  // A5

      [392.00, 6400, 'G4'],  // G4
      [493.88, 6800, 'B4'],  // B4
      [587.33, 7200, 'D5'],  // D5
      [783.99, 7600, 'G5'],  // G5

      [349.23, 8000, 'F#4'], // F#4
      [440.00, 8400, 'A4'],  // A4
      [587.33, 8800, 'D5'],  // D5
      [739.99, 9200, 'F#5'], // F#5

      [392.00, 9600, 'G4'],  // G4
      [493.88, 10000, 'B4'], // B4
      [587.33, 10400, 'D5'], // D5
      [783.99, 10800, 'G5'], // G5

      [440.00, 11200, 'A4'], // A4
      [554.37, 11600, 'C#5'], // C#5
      [659.25, 12000, 'E5'],  // E5
      [880.00, 12400, 'A5'],  // A5
    ];

    const playStep = (index: number) => {
      if (!this.isPlaying) return;
      if (index >= melody.length) {
        // Loop the melody!
        this.melodyTimeout = setTimeout(() => {
          playStep(0);
        }, 1500);
        return;
      }

      const [freq, delay, name] = melody[index];
      this.playNote(freq, 1.4);
      if (onNotePlayed) onNotePlayed(name);

      // Schedule next note relative to current note duration
      const nextDelay = index < melody.length - 1 ? (melody[index + 1][1] - delay) : 1000;
      this.melodyTimeout = setTimeout(() => {
        playStep(index + 1);
      }, nextDelay);
    };

    playStep(0);
  }

  public stopMelody() {
    this.isPlaying = false;
    if (this.melodyTimeout) {
      clearTimeout(this.melodyTimeout);
      this.melodyTimeout = null;
    }
  }

  public toggleMelody(onNotePlayed?: (noteName: string) => void): boolean {
    if (this.isPlaying) {
      this.stopMelody();
      return false;
    } else {
      this.playLoveMelody(onNotePlayed);
      return true;
    }
  }
}

export const loveMusicBox = new MusicBox();
