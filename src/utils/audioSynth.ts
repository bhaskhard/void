// Web Audio API pure synthesizer for ambient meditative soundscapes

class CosmicAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private oscillators: OscillatorNode[] = [];
  private gains: GainNode[] = [];
  private isMuted = false;

  private init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public toggleAmbientDrone(freq: number = 432): boolean {
    this.init();
    if (!this.ctx || !this.masterGain) return false;

    if (this.isPlaying) {
      this.stopDrone();
      this.isPlaying = false;
      return false;
    } else {
      this.startDrone(freq);
      this.isPlaying = true;
      return true;
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public startDrone(baseFreq: number = 432) {
    this.stopDrone();
    if (!this.ctx || !this.masterGain) return;

    // Rich harmonic meditative drone (Root + Octave below + Fifth harmonic + subtle octave shimmer)
    const freqs = [baseFreq / 4, baseFreq / 2, baseFreq * 0.75, baseFreq, baseFreq * 1.5];
    const types: OscillatorType[] = ['sine', 'triangle', 'sine', 'sine', 'sine'];
    const vols = [0.25, 0.2, 0.12, 0.08, 0.04];

    freqs.forEach((f, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = types[i] || 'sine';
      osc.frequency.setValueAtTime(f, this.ctx.currentTime);

      // Add gentle periodic vibrato / slow binaural beat
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.setValueAtTime(0.08 + i * 0.02, this.ctx.currentTime);
      lfoGain.gain.setValueAtTime(1.2, this.ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start();

      gain.gain.setValueAtTime(0, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(vols[i], this.ctx.currentTime + 3);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start();

      this.oscillators.push(osc);
      this.gains.push(gain);
    });
  }

  public stopDrone() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    this.gains.forEach((g) => {
      try {
        g.gain.linearRampToValueAtTime(0.0001, now + 1.5);
      } catch {
        // ignore
      }
    });
    setTimeout(() => {
      this.oscillators.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // ignore
        }
      });
      this.oscillators = [];
      this.gains = [];
    }, 1600);
  }

  public playSingingBowl(freq: number = 528) {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Harmonic bell-like decay
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.5);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 3.6);
  }

  public playVoidTranscendenceChime() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;

    const chords = [432, 540, 648, 864, 1080];
    chords.forEach((note, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime + idx * 0.18;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(note, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.25 / (idx + 1), now + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.5);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 4.6);
    });
  }
}

export const cosmicAudio = new CosmicAudioEngine();
