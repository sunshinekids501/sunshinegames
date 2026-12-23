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
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.014);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export const whatsMissingAudio = {
  /** Gentle wooden countdown tick during the 5-second memorize phase */
  playTick(isLastSecond: boolean, soundEnabled: boolean): void {
    if (!soundEnabled) return;
    try {
      playTone(isLastSecond ? 659.25 : 440, 0.09, 'sine', 0.075);
    } catch {
      // Ignore audio failures
    }
  },

  /** Soft magical poof when objects hide under the mystery blanket */
  playHideWhoosh(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    try {
      playTone(580, 0.22, 'triangle', 0.11, 0, 260);
    } catch {
      // Ignore audio failures
    }
  },

  /** Playful pop when picking an object to hide or choosing an answer */
  playSelect(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    try {
      playTone(460, 0.1, 'sine', 0.1, 0, 620);
    } catch {
      // Ignore audio failures
    }
  },

  /** Cheerful chime when showing the Pass the Device screen */
  playPassBell(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    try {
      playTone(523.25, 0.16, 'triangle', 0.12, 0);
      playTone(783.99, 0.24, 'triangle', 0.12, 0.09);
    } catch {
      // Ignore audio failures
    }
  },

  /** Joyful sparkle fanfare when Player guesses correctly */
  playSuccess(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    try {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        playTone(freq, idx === 3 ? 0.34 : 0.16, 'triangle', 0.14, idx * 0.09);
      });
    } catch {
      // Ignore audio failures
    }
  },

  /** Warm, encouraging slide on an incorrect guess (never a harsh buzzer!) */
  playGentleReveal(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    try {
      playTone(392, 0.18, 'sine', 0.1, 0, 440);
      playTone(523.25, 0.24, 'triangle', 0.1, 0.12);
    } catch {
      // Ignore audio failures
    }
  },

  /** Bouncy chime when starting a fresh round */
  playStartRound(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    try {
      playTone(392, 0.1, 'sine', 0.1, 0, 523.25);
      playTone(659.25, 0.15, 'triangle', 0.1, 0.08);
    } catch {
      // Ignore audio failures
    }
  }
};
