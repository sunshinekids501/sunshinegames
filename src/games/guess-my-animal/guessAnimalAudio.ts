import { getAudioContext } from '../../utils/audio';

class GuessAnimalAudioEngine {
  private isMusicPlaying = false;
  private musicTimeout: ReturnType<typeof setTimeout> | null = null;
  private musicStep = 0;

  // Soft, playful C-major pentatonic music-box loop
  private readonly melodyNotes = [
    523.25, 659.25, 783.99, 659.25,
    587.33, 659.25, 523.25, 392.00,
    523.25, 659.25, 783.99, 880.00,
    783.99, 659.25, 587.33, 523.25
  ];

  /**
   * Gentle pop sound when selecting an animal or revealing a clue
   */
  public playPop(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.09);

      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    } catch {
      // Ignore audio failures
    }
  }

  /**
   * Cheerful rising chime when passing the device or starting a round
   */
  public playReadyChime(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const notes = [440, 554.37, 659.25];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const t = now + idx * 0.065;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.13, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.25);
      });
    } catch {
      // Ignore
    }
  }

  /**
   * Joyful celebration chime when the guesser picks the right animal
   */
  public playCorrectChime(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const t = now + idx * 0.07;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.18, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.36);
      });
    } catch {
      // Ignore
    }
  }

  /**
   * Warm, gentle encouragement tone for a wrong guess (never a harsh buzzer)
   */
  public playEncouragement(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(392.0, now);
      osc.frequency.linearRampToValueAtTime(440.0, now + 0.11);
      osc.frequency.linearRampToValueAtTime(392.0, now + 0.24);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.27);
    } catch {
      // Ignore
    }
  }

  /**
   * Warm end-of-game celebration fanfare
   */
  public playEndFanfare(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const arpeggio = [523.25, 659.25, 783.99, 1046.5, 1318.51];
      arpeggio.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const t = now + idx * 0.09;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.18, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.46);
      });
    } catch {
      // Ignore
    }
  }

  public startBackgroundMusic(soundEnabled: boolean, musicEnabled: boolean): void {
    if (!soundEnabled || !musicEnabled) {
      this.stopBackgroundMusic();
      return;
    }
    if (this.isMusicPlaying) return;
    this.isMusicPlaying = true;
    this.scheduleNextNote();
  }

  public stopBackgroundMusic(): void {
    this.isMusicPlaying = false;
    if (this.musicTimeout) {
      clearTimeout(this.musicTimeout);
      this.musicTimeout = null;
    }
  }

  private scheduleNextNote(): void {
    if (!this.isMusicPlaying) return;
    const ctx = getAudioContext();
    if (!ctx) {
      this.musicTimeout = setTimeout(() => this.scheduleNextNote(), 550);
      return;
    }

    try {
      const now = ctx.currentTime;
      const freq = this.melodyNotes[this.musicStep % this.melodyNotes.length];
      this.musicStep++;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.018, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.44);
    } catch {
      // Ignore
    }

    this.musicTimeout = setTimeout(() => {
      this.scheduleNextNote();
    }, 520);
  }
}

export const guessAnimalAudio = new GuessAnimalAudioEngine();
