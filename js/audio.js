export class SoundManager {
  constructor(muted = false) {
    this.muted = muted;
    this.ctx = null;
  }

  _ensureCtx() {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
  }

  _tone(freq, duration = 0.1, type = 'sine', gainVal = 0.12) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(gainVal, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  playClick() { this._tone(520, 0.06, 'triangle', 0.08); }
  playSwitch() { this._tone(340, 0.08, 'square', 0.09); }
  playEMP() { this._tone(160, 0.35, 'sawtooth', 0.12); }
  playOverload() { this._tone(210, 0.25, 'sawtooth', 0.14); }
  playLevelComplete() {
    this._tone(523.25, 0.12, 'triangle', 0.12);
    setTimeout(() => this._tone(659.25, 0.14, 'triangle', 0.12), 110);
    setTimeout(() => this._tone(783.99, 0.22, 'triangle', 0.14), 220);
  }
  playGameOver() {
    this._tone(280, 0.18, 'sawtooth', 0.12);
    setTimeout(() => this._tone(180, 0.32, 'sawtooth', 0.12), 170);
  }
}
