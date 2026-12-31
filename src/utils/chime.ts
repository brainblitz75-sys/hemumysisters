/**
 * Ultra-lightweight Web Audio bell/harp chime for tactile tap & flip feedback.
 * Runs only on user interaction — zero background CPU, zero external audio files.
 */

let sharedCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!sharedCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    sharedCtx = new AudioCtx();
  }
  return sharedCtx;
}

const NOTES = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
let noteCursor = 0;

export function playSoftChime(isMuted: boolean, double = false) {
  if (isMuted) return;
  try {
    const ctx = getCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;
    const baseFreq = NOTES[noteCursor % NOTES.length];
    noteCursor += 1;

    const triggerTone = (freq: number, startOffset: number, vol: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.0001, now + startOffset);
      gain.gain.linearRampToValueAtTime(vol, now + startOffset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + 0.6);
    };

    triggerTone(baseFreq, 0, 0.045);
    if (double) {
      triggerTone(baseFreq * 1.25, 0.08, 0.038);
      triggerTone(baseFreq * 1.5, 0.16, 0.032);
    }
  } catch {
    // Ignore on restricted browsers
  }
}
