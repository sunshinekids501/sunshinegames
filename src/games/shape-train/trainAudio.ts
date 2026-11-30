import { getAudioContext } from '../../utils/audio';

export class TrainAudioEngine {
  private isMusicPlaying = false;
  private musicTimeout: ReturnType<typeof setTimeout> | null = null;
  private musicStep = 0;

  // Gentle, cheerful nursery railroad melody notes (G major pentatonic)
  private readonly trainNotes = [
    392.00, 392.00, 392.00, 440.00, 493.88, 392.00, 440.00, 293.66,
    392.00, 392.00, 392.00, 440.00, 493.88, 587.33, 523.25, 493.88,
    440.00, 392.00, 329.63, 293.66, 392.00, 440.00, 493.88, 392.00
  ];

  /**
   * Authentic warm cartoon train whistle chord (D5 + F#5 + A5)
   */
  public playTrainWhistle(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const hornFrequencies = [587.33, 739.99, 880.00]; // D5 major triad

      hornFrequencies.forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        // Gentle realistic horn pitch bend up at start
        osc.frequency.exponentialRampToValueAtTime(freq * 1.02, now + 0.1);
        osc.frequency.exponentialRampToValueAtTime(freq, now + 0.35);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.12, now + 0.08);
        gain.gain.setValueAtTime(0.12, now + 0.35);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.65);
      });
    } catch {
      // Audio playback must never fail gameplay
    }
  }

  /**
   * Soft steam locomotive chuff sound
   */
  public playChuff(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const bufferSize = ctx.sampleRate * 0.1;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);

      // Filtered noise pulse
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(450, now);
      filter.Q.setValueAtTime(2.0, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noise.start(now);
      noise.stop(now + 0.1);
    } catch {
      // Ignore
    }
  }

  /**
   * Cheerful bell chime when correct shape is loaded
   */
  public playCorrectChime(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const delay = idx * 0.06;

        osc.frequency.setValueAtTime(freq, now + delay);
        gain.gain.setValueAtTime(0.18, now + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.3);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + delay);
        osc.stop(now + delay + 0.3);
      });
    } catch {
      // Ignore
    }
  }

  /**
   * Soft, gentle wobble tone for incorrect answers (no harsh buzzer!)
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
      osc.frequency.setValueAtTime(392.00, now); // G4
      osc.frequency.linearRampToValueAtTime(440.00, now + 0.1); // A4
      osc.frequency.linearRampToValueAtTime(392.00, now + 0.22); // G4

      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.25);
    } catch {
      // Ignore
    }
  }

  /**
   * Triumphant fanfare when the train departs fully loaded
   */
  public playDepartureFanfare(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    this.playTrainWhistle(soundEnabled);

    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime + 0.25;
      const arpeggio = [523.25, 659.25, 783.99, 1046.50, 1318.51];
      arpeggio.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const delay = idx * 0.08;

        osc.frequency.setValueAtTime(freq, now + delay);
        gain.gain.setValueAtTime(0.2, now + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.4);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + delay);
        osc.stop(now + delay + 0.4);
      });
    } catch {
      // Ignore
    }
  }

  /**
   * Gentle background music loop (marimba/music box)
   */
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
      this.musicTimeout = setTimeout(() => this.scheduleNextNote(), 500);
      return;
    }

    try {
      const now = ctx.currentTime;
      const freq = this.trainNotes[this.musicStep % this.trainNotes.length];
      this.musicStep++;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';

      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.022, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.38);
    } catch {
      // Ignore
    }

    this.musicTimeout = setTimeout(() => {
      this.scheduleNextNote();
    }, 440);
  }
}

export const trainAudio = new TrainAudioEngine();
