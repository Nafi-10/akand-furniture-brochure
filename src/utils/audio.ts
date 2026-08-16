// Web Audio API synthesized realistic paper page-turn sound
class PageTurnAudio {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public playPageTurn(direction: 'next' | 'prev' = 'next') {
    if (this.isMuted) return;

    try {
      this.initCtx();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const duration = 0.28;

      // 1. White noise generator for paper friction texture
      const bufferSize = this.ctx.sampleRate * duration;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = buffer;

      // 2. Bandpass and Lowpass filter for natural fibrous paper sweep
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(direction === 'next' ? 1200 : 1000, now);
      filter.frequency.exponentialRampToValueAtTime(direction === 'next' ? 600 : 800, now + duration);
      filter.Q.setValueAtTime(2.5, now);

      const lowpass = this.ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.setValueAtTime(2200, now);
      lowpass.frequency.linearRampToValueAtTime(1400, now + duration);

      // 3. Gentle gain envelope (swish and crisp release)
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.09, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      // 4. Subtle low-frequency thud for page weight
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(110, now + 0.08);
      osc.frequency.exponentialRampToValueAtTime(45, now + duration);

      const oscGain = this.ctx.createGain();
      oscGain.gain.setValueAtTime(0.001, now);
      oscGain.gain.linearRampToValueAtTime(0.04, now + 0.09);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      // Connect graph
      whiteNoise.connect(filter);
      filter.connect(lowpass);
      lowpass.connect(gain);
      gain.connect(this.ctx.destination);

      osc.connect(oscGain);
      oscGain.connect(this.ctx.destination);

      whiteNoise.start(now);
      whiteNoise.stop(now + duration);
      osc.start(now + 0.08);
      osc.stop(now + duration);
    } catch {
      // Audio playback silently guarded for auto-play policy
    }
  }
}

export const soundManager = new PageTurnAudio();
