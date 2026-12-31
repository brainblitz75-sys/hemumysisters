/**
 * Lightweight Web Audio synthesizer for the two bonus ambient New Year tracks
 * so Hemu can switch moods seamlessly alongside the uploaded MP3 mashup.
 */

export type SynthMode = 'midnight' | 'golden';

const MIDNIGHT_CHORDS = [
  [261.63, 329.63, 392.0, 493.88], // Cmaj7
  [220.0, 261.63, 329.63, 392.0], // Am7
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [196.0, 246.94, 293.66, 392.0], // Gadd9
];

const GOLDEN_CHORDS = [
  [293.66, 369.99, 440.0, 554.37], // Dmaj7
  [246.94, 293.66, 369.99, 440.0], // Bm7
  [196.0, 246.94, 293.66, 369.99], // Gmaj7
  [220.0, 277.18, 329.63, 415.3], // Amaj7
];

class AmbientSynthEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private intervalId: number | null = null;
  private step = 0;
  private mode: SynthMode = 'midnight';
  private volume = 0.5;
  private muted = false;
  private running = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : this.volume * 0.28;
      this.master.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  public setVolume(vol: number, muted: boolean) {
    this.volume = vol;
    this.muted = muted;
    if (this.master && this.ctx) {
      const target = muted ? 0 : vol * 0.28;
      this.master.gain.setTargetAtTime(target, this.ctx.currentTime, 0.08);
    }
  }

  public async start(mode: SynthMode) {
    this.mode = mode;
    const ctx = this.ensureContext();
    if (!ctx || !this.master) return;
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        // Ignore resume errors on restricted browsers
      }
    }
    this.stopTimer();
    this.running = true;
    this.step = 0;
    this.playChord();
    const periodMs = mode === 'midnight' ? 3200 : 2800;
    this.intervalId = window.setInterval(() => {
      if (this.running) this.playChord();
    }, periodMs);
  }

  public stop() {
    this.running = false;
    this.stopTimer();
  }

  private stopTimer() {
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  private playChord() {
    if (!this.ctx || !this.master) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const chords = this.mode === 'midnight' ? MIDNIGHT_CHORDS : GOLDEN_CHORDS;
    const chord = chords[this.step % chords.length];
    this.step += 1;

    chord.forEach((freq, idx) => {
      if (!this.master) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = this.mode === 'midnight' ? (idx === 0 ? 'triangle' : 'sine') : 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(this.mode === 'midnight' ? 1400 : 1900, now);

      const startAt = now + idx * 0.14;
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.linearRampToValueAtTime(this.mode === 'midnight' ? 0.16 : 0.12, startAt + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 3.4);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);

      osc.start(startAt);
      osc.stop(startAt + 3.5);
    });

    // Delicate sparkle bell note on top
    const topNote = chord[chord.length - 1] * 2;
    const bell = ctx.createOscillator();
    const bellGain = ctx.createGain();
    bell.type = 'sine';
    bell.frequency.setValueAtTime(topNote, now + 0.9);
    bellGain.gain.setValueAtTime(0.0001, now + 0.9);
    bellGain.gain.linearRampToValueAtTime(0.06, now + 0.98);
    bellGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.7);
    bell.connect(bellGain);
    bellGain.connect(this.master);
    bell.start(now + 0.9);
    bell.stop(now + 2.8);
  }
}

export const ambientSynth = new AmbientSynthEngine();
