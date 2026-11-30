// Web Audio Synthesizer for Bubble Pop
// Completely offline, responsive, zero external asset dependencies

export class BubbleAudioEngine {
  private ctx: AudioContext | null = null;
  private isMusicPlaying = false;
  private musicTimeout: ReturnType<typeof setTimeout> | null = null;
  private musicStep = 0;
  private masterGain: GainNode | null = null;

  // Gentle, soothing pentatonic music box melody (C major pentatonic: C4, D4, E4, G4, A4, C5)
  private readonly melodyNotes = [
    261.63, 329.63, 392.00, 523.25, 440.00, 392.00, 329.63, 392.00,
    261.63, 293.66, 329.63, 392.00, 523.25, 440.00, 523.25, 659.25,
    523.25, 392.00, 440.00, 392.00, 329.63, 293.66, 261.63, 293.66
  ];

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
          this.masterGain = this.ctx.createGain();
          this.masterGain.gain.setValueAtTime(1.0, this.ctx.currentTime);
          this.masterGain.connect(this.ctx.destination);
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  /**
   * Crisp, organic physical bubble popping sound with pitch variation
   */
  public playPop(type: 'small' | 'medium' | 'large' | 'giant' | 'golden' | 'rainbow', soundEnabled: boolean): void {
    if (!soundEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;

      if (type === 'golden') {
        this.playGoldenPop(ctx, now);
        return;
      }
      if (type === 'rainbow') {
        this.playRainbowPop(ctx, now);
        return;
      }

      // Base frequency configuration per size
      let startFreq = 620 + Math.random() * 80;
      let endFreq = 160 + Math.random() * 30;
      let duration = 0.08;

      if (type === 'small') {
        startFreq = 780 + Math.random() * 100;
        endFreq = 220 + Math.random() * 40;
        duration = 0.06;
      } else if (type === 'large') {
        startFreq = 420 + Math.random() * 50;
        endFreq = 110 + Math.random() * 20;
        duration = 0.11;
      } else if (type === 'giant') {
        startFreq = 320 + Math.random() * 40;
        endFreq = 75 + Math.random() * 15;
        duration = 0.15;
      }

      // Primary pop oscillator (sine/triangle frequency sweep down)
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';

      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      // Soft high-pass snap for bubble membrane burst
      const snapOsc = ctx.createOscillator();
      const snapGain = ctx.createGain();
      snapOsc.type = 'triangle';
      snapOsc.frequency.setValueAtTime(startFreq * 1.5, now);
      snapOsc.frequency.exponentialRampToValueAtTime(startFreq * 0.4, now + 0.03);

      snapGain.gain.setValueAtTime(0.15, now);
      snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

      osc.connect(gain);
      gain.connect(ctx.destination);
      snapOsc.connect(snapGain);
      snapGain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + duration);
      snapOsc.start(now);
      snapOsc.stop(now + 0.03);
    } catch {
      // Audio playback must never break gameplay
    }
  }

  private playGoldenPop(ctx: AudioContext, now: number): void {
    // Satisfying bloop pop
    const popOsc = ctx.createOscillator();
    const popGain = ctx.createGain();
    popOsc.type = 'sine';
    popOsc.frequency.setValueAtTime(540, now);
    popOsc.frequency.exponentialRampToValueAtTime(140, now + 0.1);
    popGain.gain.setValueAtTime(0.3, now);
    popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    popOsc.connect(popGain);
    popGain.connect(ctx.destination);
    popOsc.start(now);
    popOsc.stop(now + 0.1);

    // Sparkling golden chime triad (D5, A5, D6)
    const chimes = [587.33, 880.00, 1174.66];
    chimes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const delay = idx * 0.04;

      osc.frequency.setValueAtTime(freq, now + delay);
      gain.gain.setValueAtTime(0.18, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + 0.35);
    });
  }

  private playRainbowPop(ctx: AudioContext, now: number): void {
    // Pop foundation
    const popOsc = ctx.createOscillator();
    const popGain = ctx.createGain();
    popOsc.type = 'sine';
    popOsc.frequency.setValueAtTime(600, now);
    popOsc.frequency.exponentialRampToValueAtTime(150, now + 0.1);
    popGain.gain.setValueAtTime(0.3, now);
    popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    popOsc.connect(popGain);
    popGain.connect(ctx.destination);
    popOsc.start(now);
    popOsc.stop(now + 0.1);

    // Magical rainbow harp arpeggio (C5, E5, G5, C6, E6)
    const rainbowNotes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
    rainbowNotes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const delay = idx * 0.045;

      osc.frequency.setValueAtTime(freq, now + delay);
      gain.gain.setValueAtTime(0.2, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.4);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + 0.4);
    });
  }

  /**
   * Cute surprise squeak/hop sound when a surprise emoji pops out
   */
  public playSurpriseSound(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';

      // Cheerful upward cartoon chirp
      osc.frequency.setValueAtTime(450, now);
      osc.frequency.exponentialRampToValueAtTime(950, now + 0.1);
      osc.frequency.exponentialRampToValueAtTime(800, now + 0.18);

      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.22);
    } catch {
      // Ignore
    }
  }

  /**
   * Triumphant stage transition fanfare
   */
  public playStageComplete(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const delay = idx * 0.09;

        osc.frequency.setValueAtTime(freq, now + delay);
        gain.gain.setValueAtTime(0.22, now + delay);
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
   * Grand victory celebration fanfare
   */
  public playVictoryFanfare(soundEnabled: boolean): void {
    if (!soundEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const chords = [
        [523.25, 659.25, 783.99],          // C major
        [587.33, 739.99, 880.00],          // D major
        [659.25, 830.61, 987.77],          // E major
        [783.99, 987.77, 1174.66, 1567.98] // G major & high sparkle
      ];

      chords.forEach((chord, chordIdx) => {
        const chordTime = now + chordIdx * 0.22;
        chord.forEach((freq) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';

          osc.frequency.setValueAtTime(freq, chordTime);
          gain.gain.setValueAtTime(0.14, chordTime);
          gain.gain.exponentialRampToValueAtTime(0.001, chordTime + 0.5);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(chordTime);
          osc.stop(chordTime + 0.5);
        });
      });
    } catch {
      // Ignore
    }
  }

  /**
   * Gentle background music loop (soft music box)
   */
  public startBackgroundMusic(soundEnabled: boolean, musicEnabled: boolean): void {
    if (!soundEnabled || !musicEnabled) {
      this.stopBackgroundMusic();
      return;
    }
    if (this.isMusicPlaying) return;
    this.isMusicPlaying = true;
    this.scheduleNextMusicNote();
  }

  public stopBackgroundMusic(): void {
    this.isMusicPlaying = false;
    if (this.musicTimeout) {
      clearTimeout(this.musicTimeout);
      this.musicTimeout = null;
    }
  }

  private scheduleNextMusicNote(): void {
    if (!this.isMusicPlaying) return;
    const ctx = this.getContext();
    if (!ctx) {
      this.musicTimeout = setTimeout(() => this.scheduleNextMusicNote(), 500);
      return;
    }

    try {
      const now = ctx.currentTime;
      const freq = this.melodyNotes[this.musicStep % this.melodyNotes.length];
      this.musicStep++;

      // Soft sine tone with gentle marimba decay (gain only 0.025 so it stays quiet and soothing)
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';

      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.025, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.4);
    } catch {
      // Ignore
    }

    // Step rhythm: 460ms between notes
    this.musicTimeout = setTimeout(() => {
      this.scheduleNextMusicNote();
    }, 460);
  }
}

export const bubbleAudio = new BubbleAudioEngine();
