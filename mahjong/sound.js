/**
 * Web Audio API 効果音エンジン（外部音声ファイル不要）
 * - 麻雀牌のリアルな「カチッ」打牌音、ツモ音、リーチ棒、鳴き、和了チャイム
 */
(function () {
  "use strict";
  const MJ = (window.MJ = window.MJ || {});

  let ctx = null;
  let enabled = true;

  function ensureCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  function noiseBurst(c, duration, freq, q, gainPeak, delay) {
    const now = c.currentTime + (delay || 0);
    const len = Math.max(1, Math.floor(c.sampleRate * duration));
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.25));
    }
    const src = c.createBufferSource();
    src.buffer = buf;

    const filter = c.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(freq, now);
    filter.Q.setValueAtTime(q, now);

    const g = c.createGain();
    g.gain.setValueAtTime(gainPeak, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + duration);

    src.connect(filter);
    filter.connect(g);
    g.connect(c.destination);
    src.start(now);
    src.stop(now + duration + 0.01);
  }

  MJ.Sound = {
    unlock: function () {
      ensureCtx();
    },
    setEnabled: function (v) {
      enabled = Boolean(v);
    },
    isEnabled: function () {
      return enabled;
    },
    playSelect: function () {
      const c = ensureCtx();
      if (!c) return;
      noiseBurst(c, 0.03, 3200, 3.0, 0.14, 0);
    },
    playDraw: function () {
      const c = ensureCtx();
      if (!c) return;
      noiseBurst(c, 0.045, 2200, 2.0, 0.16, 0);
      noiseBurst(c, 0.035, 3600, 3.2, 0.12, 0.025);
    },
    playDiscard: function () {
      const c = ensureCtx();
      if (!c) return;
      // 卓に牌を切る「パチッ」音
      noiseBurst(c, 0.055, 1900, 1.8, 0.34, 0);
      noiseBurst(c, 0.04, 4200, 3.5, 0.22, 0.005);
      const now = c.currentTime;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(95, now + 0.045);
      g.gain.setValueAtTime(0.14, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(g);
      g.connect(c.destination);
      osc.start(now);
      osc.stop(now + 0.055);
    },
    playRiichi: function () {
      const c = ensureCtx();
      if (!c) return;
      MJ.Sound.playDiscard();
      const now = c.currentTime;
      [587.33, 880, 1174.66].forEach(function (f, i) {
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = "sawtooth";
        const t = now + 0.06 + i * 0.055;
        osc.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(0.06, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
        osc.connect(g);
        g.connect(c.destination);
        osc.start(t);
        osc.stop(t + 0.24);
      });
    },
    playCall: function () {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      [523.25, 783.99].forEach(function (f, i) {
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = "triangle";
        const t = now + i * 0.06;
        osc.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(0.11, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
        osc.connect(g);
        g.connect(c.destination);
        osc.start(t);
        osc.stop(t + 0.18);
      });
    },
    playWin: function () {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function (f, i) {
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = "sine";
        const t = now + i * 0.075;
        osc.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(0.11, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
        osc.connect(g);
        g.connect(c.destination);
        osc.start(t);
        osc.stop(t + 0.45);
      });
    },
    playJankiRoar: function () {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      // 1. 腹に響く重低音インパクト（雷鳴・和太鼓風の恐怖演出）
      const sub = c.createOscillator();
      const subG = c.createGain();
      sub.type = "sawtooth";
      sub.frequency.setValueAtTime(118, now);
      sub.frequency.exponentialRampToValueAtTime(34, now + 0.65);
      const lp = c.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(260, now);
      subG.gain.setValueAtTime(0.28, now);
      subG.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
      sub.connect(lp);
      lp.connect(subG);
      subG.connect(c.destination);
      sub.start(now);
      sub.stop(now + 0.75);
      // 2. 不穏な金属不協和音（背筋がゾクッとするゴング残響）
      [277.18, 293.66, 415.3].forEach(function (f, i) {
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(f, now + i * 0.02);
        osc.frequency.exponentialRampToValueAtTime(f * 0.96, now + 0.85);
        g.gain.setValueAtTime(0.075, now + i * 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
        osc.connect(g);
        g.connect(c.destination);
        osc.start(now + i * 0.02);
        osc.stop(now + 0.92);
      });
      noiseBurst(c, 0.22, 900, 1.1, 0.22, 0);
    },
    playJankiVoice: function () {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      // 渋い和風の拍子木＋柔らかい琴のひと鳴らし（手牌を見ていてもセリフに気づく合図）
      [330, 493.88].forEach(function (freq, idx) {
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = "triangle";
        const t = now + idx * 0.055;
        osc.frequency.setValueAtTime(freq, t);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.985, t + 0.26);
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.085, t + 0.014);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
        osc.connect(g);
        g.connect(c.destination);
        osc.start(t);
        osc.stop(t + 0.3);
      });
      noiseBurst(c, 0.035, 1650, 2.4, 0.07, 0);
    }
  };
})();
