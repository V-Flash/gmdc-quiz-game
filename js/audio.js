/* =====================================================================
 * WEB AUDIO API SOUND SYNTHESIZER (Zero External MP3 Files)
 * Synthesizes tactile keypad ticks, timer pulses, lock-in drama,
 * Double Tap second-chance cue, correct chimes, and victory fanfare.
 * ===================================================================== */

window.GMDCSound = (() => {
  const getMuteKey = () => (window.GMDC_CONFIG && window.GMDC_CONFIG.storageKeys && window.GMDC_CONFIG.storageKeys.muted) || 'gmdc_kbc_muted_v1';
  let ctx = null;
  let muted = localStorage.getItem(getMuteKey()) === '1';

  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function tone({ freq = 440, type = 'sine', duration = 0.1, gain = 0.08, endFreq = null, delay = 0, attack = 0.006 }) {
    if (muted) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gain, now + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isMuted: () => muted,
    toggleMute() {
      muted = !muted;
      localStorage.setItem(getMuteKey(), muted ? '1' : '0');
      if (!muted) this.uiClick();
      return muted;
    },
    unlock() { ensureContext(); },
    keyTick(isUtil = false) {
      if (isUtil) tone({ freq: 290, endFreq: 170, type: 'triangle', duration: 0.045, gain: 0.065 });
      else tone({ freq: 820, endFreq: 540, type: 'sine', duration: 0.026, gain: 0.05 });
    },
    uiClick() { tone({ freq: 520, endFreq: 690, type: 'sine', duration: 0.045, gain: 0.045 }); },
    timerTick(secLeft) {
      const urgent = secLeft <= 3;
      tone({ freq: urgent ? 1040 : 780, endFreq: urgent ? 720 : 600, type: 'triangle', duration: urgent ? 0.075 : 0.05, gain: urgent ? 0.07 : 0.042 });
    },
    lockIn() {
      tone({ freq: 196, endFreq: 185, type: 'sawtooth', duration: 0.44, gain: 0.045 });
      tone({ freq: 293.66, endFreq: 277.18, type: 'triangle', duration: 0.48, gain: 0.055 });
      tone({ freq: 392, type: 'sine', duration: 0.14, gain: 0.055, delay: 0.04 });
    },
    secondChance() {
      tone({ freq: 330, endFreq: 262, type: 'triangle', duration: 0.18, gain: 0.065 });
      tone({ freq: 440, endFreq: 523.25, type: 'sine', duration: 0.22, gain: 0.06, delay: 0.16 });
    },
    correct() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        tone({ freq: f, type: 'triangle', duration: 0.34, gain: 0.085, delay: idx * 0.08 });
        tone({ freq: f * 2, type: 'sine', duration: 0.26, gain: 0.028, delay: idx * 0.08 });
      });
    },
    wrong() {
      tone({ freq: 220, endFreq: 164.81, type: 'sawtooth', duration: 0.28, gain: 0.05 });
      tone({ freq: 185, endFreq: 123.47, type: 'triangle', duration: 0.38, gain: 0.075, delay: 0.14 });
    },
    lifeline() {
      [440, 554.37, 659.25, 880, 1108.73].forEach((f, idx) => {
        tone({ freq: f, type: 'sine', duration: 0.2, gain: 0.055, delay: idx * 0.045 });
      });
    },
    victory() {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, idx) => {
        tone({ freq: f, type: 'triangle', duration: 0.65, gain: 0.075, delay: idx * 0.07 });
      });
    }
  };
})();
