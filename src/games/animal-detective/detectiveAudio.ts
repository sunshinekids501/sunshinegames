import { getAudioContext } from '../../utils/audio';

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType,
  gainPeak: number,
  delay = 0,
  endFrequency?: number
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);
  if (endFrequency !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(endFrequency, now + duration);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export const detectiveAudio = {
  /** Soft wooden plop when revealing a harmless garden object */
  playGardenObject(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    try {
      playTone(392, 0.12, 'sine', 0.12, 0, 523.25);
    } catch {
      // Ignore audio failures
    }
  },

  /** Plays 1, 2, or 3 gentle ascending chimes matching the paw-print clue count */
  playClueReveal(count: number, soundEnabled: boolean): void {
    if (!soundEnabled) return;
    try {
      const notes = [440, 554.37, 659.25];
      const steps = Math.max(1, Math.min(3, count));
      for (let i = 0; i < steps; i++) {
        playTone(notes[i], 0.16, 'triangle', 0.11, i * 0.1);
      }
    } catch {
      // Ignore audio failures
    }
  },

  /** Cheerful sparkle chime when an animal is found */
  playAnimalFound(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    try {
      playTone(523.25, 0.16, 'triangle', 0.14, 0);
      playTone(659.25, 0.16, 'triangle', 0.14, 0.08);
      playTone(783.99, 0.18, 'triangle', 0.15, 0.16);
      playTone(1046.5, 0.3, 'sine', 0.14, 0.24);
    } catch {
      // Ignore audio failures
    }
  },

  /** Soft shimmering two-note bell for the Hint button */
  playHintChime(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    try {
      playTone(587.33, 0.18, 'sine', 0.1, 0);
      playTone(880, 0.26, 'sine', 0.1, 0.1);
    } catch {
      // Ignore audio failures
    }
  },

  /** Very soft wooden tap when peeking around an already-revealed clue */
  playPeekNeighbors(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    try {
      playTone(520, 0.07, 'sine', 0.06, 0, 620);
    } catch {
      // Ignore audio failures
    }
  },

  /** Soft joyful celebration fanfare when all 3 hidden animals are found */
  playCelebration(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    try {
      const melody = [
        { freq: 523.25, delay: 0.0, dur: 0.16 },
        { freq: 659.25, delay: 0.11, dur: 0.16 },
        { freq: 783.99, delay: 0.22, dur: 0.18 },
        { freq: 659.25, delay: 0.35, dur: 0.14 },
        { freq: 1046.5, delay: 0.46, dur: 0.42 }
      ];
      for (const note of melody) {
        playTone(note.freq, note.dur, 'triangle', 0.14, note.delay);
      }
      playTone(523.25, 0.42, 'sine', 0.08, 0.46);
    } catch {
      // Ignore audio failures
    }
  },

  /** Gentle bounce when starting a fresh board */
  playNewBoard(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    try {
      playTone(349.23, 0.1, 'sine', 0.09, 0, 440);
      playTone(523.25, 0.14, 'sine', 0.09, 0.07);
    } catch {
      // Ignore audio failures
    }
  }
};
