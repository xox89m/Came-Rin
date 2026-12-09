class SoundController {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private ensureContext(): AudioContext | null {
    if (!this.enabled) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.12,
    delay = 0,
    endFreq?: number
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    this.playTone(580, 0.06, 'triangle', 0.08, 0, 740);
  }

  playLaneMove() {
    this.playTone(420, 0.07, 'sine', 0.07, 0, 560);
  }

  playJump() {
    this.playTone(320, 0.16, 'sine', 0.1, 0, 680);
  }

  playSlide() {
    this.playTone(460, 0.14, 'triangle', 0.08, 0, 220);
  }

  playStar() {
    this.playTone(880, 0.09, 'sine', 0.09, 0, 1180);
    this.playTone(1320, 0.12, 'sine', 0.07, 0.04, 1560);
  }

  playDash() {
    this.playTone(360, 0.18, 'sawtooth', 0.06, 0, 920);
  }

  playCorrect() {
    this.playTone(523.25, 0.11, 'triangle', 0.12, 0);
    this.playTone(659.25, 0.11, 'triangle', 0.12, 0.07);
    this.playTone(783.99, 0.16, 'triangle', 0.13, 0.14);
    this.playTone(1046.5, 0.22, 'sine', 0.11, 0.21);
  }

  playWrong() {
    this.playTone(300, 0.15, 'sawtooth', 0.09, 0, 220);
    this.playTone(210, 0.22, 'sawtooth', 0.09, 0.12, 150);
  }

  playCountdown(final = false) {
    if (final) {
      this.playTone(784, 0.22, 'triangle', 0.13, 0, 1046);
    } else {
      this.playTone(523, 0.12, 'sine', 0.1, 0);
    }
  }

  playSlowMo(on: boolean) {
    if (on) {
      this.playTone(620, 0.2, 'sine', 0.09, 0, 310);
    } else {
      this.playTone(310, 0.16, 'sine', 0.08, 0, 620);
    }
  }

  playPurchase() {
    this.playTone(587.33, 0.09, 'triangle', 0.12, 0);
    this.playTone(783.99, 0.09, 'triangle', 0.12, 0.07);
    this.playTone(987.77, 0.11, 'triangle', 0.12, 0.14);
    this.playTone(1174.66, 0.22, 'sine', 0.13, 0.21);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.2, 'triangle', 0.11, idx * 0.09);
    });
  }
}

export const soundFX = new SoundController();
