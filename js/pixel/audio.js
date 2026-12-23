// =========================================================
// NOCLAUDE.NET — Authentic 8-Bit Chiptune SFX Engine
// NES/GameBoy pulse + triangle + stepped-noise synthesis
// =========================================================

class ChiptuneAudio {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  _ctx() {
    if (!this.enabled || typeof window === "undefined") return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) this.blip();
    return this.enabled;
  }

  _sq(freq, endFreq, dur, gain = 0.055, delay = 0, type = "square") {
    const ctx = this._ctx();
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(30, freq), t);
    if (endFreq && endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), t + dur);
    }
    g.gain.setValueAtTime(gain, t);
    g.gain.setValueAtTime(gain, t + Math.max(0.01, dur - 0.015));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.01);
  }

  _noise(dur, gain = 0.06, delay = 0) {
    const ctx = this._ctx();
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    // Stepped LFSR-style gritty 8-bit noise
    let hold = 0;
    for (let i = 0; i < len; i++) {
      if (i % 6 === 0) hold = Math.random() * 2 - 1;
      ch[i] = hold * (1 - i / len);
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(g);
    g.connect(ctx.destination);
    src.start(t);
  }

  jump() {
    this._sq(190, 560, 0.11, 0.05);
  }

  doubleJump() {
    this._sq(320, 780, 0.1, 0.05);
  }

  wallJump() {
    this._sq(280, 660, 0.09, 0.05);
  }

  dash() {
    this._noise(0.09, 0.06);
    this._sq(520, 220, 0.09, 0.045, 0, "sawtooth");
  }

  spring() {
    this._sq(220, 880, 0.16, 0.055);
  }

  throwPacket() {
    this._sq(680, 290, 0.07, 0.045);
  }

  coin() {
    this._sq(987.77, 987.77, 0.055, 0.05, 0);
    this._sq(1318.51, 1318.51, 0.14, 0.05, 0.055);
  }

  stomp() {
    this._sq(420, 140, 0.07, 0.06, 0);
    this._sq(520, 740, 0.06, 0.05, 0.05);
  }

  crumble() {
    this._noise(0.14, 0.045);
  }

  checkpoint() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this._sq(n, n, 0.08, 0.05, i * 0.06));
  }

  hurt() {
    this._noise(0.14, 0.08);
    this._sq(220, 70, 0.18, 0.07, 0, "sawtooth");
  }

  bossHit() {
    this._noise(0.12, 0.08);
    this._sq(340, 110, 0.13, 0.07, 0);
  }

  bossDie() {
    this._noise(0.42, 0.11);
    [440, 392, 330, 262, 196, 130].forEach((n, i) => this._sq(n, n * 0.8, 0.09, 0.06, i * 0.06));
  }

  blip() {
    this._sq(520 + Math.random() * 80, 520, 0.028, 0.03, 0, "square");
  }

  victory() {
    const mel = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.09, 0.18, 0.27, 0.42, 0.52];
    const durs = [0.08, 0.08, 0.08, 0.14, 0.08, 0.28];
    mel.forEach((n, i) => this._sq(n, n, durs[i], 0.055, times[i]));
  }

  banStamp() {
    this._noise(0.18, 0.1);
    this._sq(130, 48, 0.28, 0.085, 0, "square");
    this._sq(98, 42, 0.3, 0.07, 0.04, "triangle");
  }
}

export const chipSfx = new ChiptuneAudio();
