import { getAudioContext } from '../../utils/audio';
import { PieceType } from './bridgeEngine';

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
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.014);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export const bridgeAudio = {
  /** Gentle pop when picking up a bridge piece */
  playPickup(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    try {
      playTone(330, 0.09, 'sine', 0.09, 0, 440);
    } catch {
      // Ignore audio failures
    }
  },

  /** Warm wooden thump or stone clink when a piece snaps cleanly into the bridge */
  playSnap(type: PieceType, soundEnabled: boolean): void {
    if (!soundEnabled) return;
    try {
      if (type === 'stone') {
        playTone(520, 0.12, 'triangle', 0.12, 0, 390);
        playTone(780, 0.08, 'sine', 0.06, 0.01);
      } else if (type === 'arch') {
        playTone(392, 0.14, 'triangle', 0.12, 0, 523.25);
        playTone(659.25, 0.16, 'sine', 0.09, 0.06);
      } else {
        playTone(220, 0.12, 'triangle', 0.14, 0, 140);
        playTone(440, 0.08, 'sine', 0.06, 0.015);
      }
    } catch {
      // Ignore audio failures
    }
  },

  /** Soft gentle return sound when a piece springs back (never a harsh buzzer!) */
  playReturn(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    try {
      playTone(360, 0.12, 'sine', 0.08, 0, 270);
    } catch {
      // Ignore audio failures
    }
  },

  /** Cheerful bell chime when the player taps Hint */
  playHint(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    try {
      playTone(587.33, 0.16, 'sine', 0.1, 0);
      playTone(880, 0.24, 'sine', 0.1, 0.09);
    } catch {
      // Ignore audio failures
    }
  },

  /** Little playful hop tick while the animal crosses the completed bridge */
  playHop(stepIndex: number, soundEnabled: boolean): void {
    if (!soundEnabled) return;
    try {
      const base = 392 + Math.min(stepIndex, 6) * 32;
      playTone(base, 0.08, 'sine', 0.085, 0, base * 1.32);
    } catch {
      // Ignore audio failures
    }
  },

  /** Joyful garden xylophone fanfare when the animal reaches the destination */
  playCelebration(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    try {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        playTone(freq, idx === 3 ? 0.36 : 0.16, 'triangle', 0.14, idx * 0.085);
      });
    } catch {
      // Ignore audio failures
    }
  }
};
