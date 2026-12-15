// Lantern Lane — gentle generated sounds (WebAudio oscillators, no audio files).
'use strict';
LL.audio = (function () {
  let ctx = null, muted = false;
  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(freq, start, dur, type, vol) {
    if (muted) return;
    const ac = ensure(); if (!ac) return;
    const t = ac.currentTime + start;
    const osc = ac.createOscillator(), gain = ac.createGain();
    osc.type = type || 'sine'; osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol || 0.16, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain); gain.connect(ac.destination);
    osc.start(t); osc.stop(t + dur + 0.05);
  }
  return {
    get muted() { return muted; },
    toggle: function () { muted = !muted; if (!muted) tone(660, 0, 0.15, 'sine', 0.1); return muted; },
    found: function (n) { // rising chime, a little higher each find
      const base = 523 * Math.pow(1.059, Math.min(n, 7));
      tone(base, 0, 0.22, 'sine', 0.17);
      tone(base * 1.5, 0.07, 0.3, 'sine', 0.14);
    },
    wrong: function () { tone(196, 0, 0.2, 'triangle', 0.12); tone(174, 0.09, 0.24, 'triangle', 0.1); },
    hint: function () { tone(880, 0, 0.16, 'sine', 0.1); tone(1175, 0.1, 0.22, 'sine', 0.09); },
    complete: function () {
      [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.11, 0.34, 'sine', 0.15); });
    },
    click: function () { tone(440, 0, 0.07, 'triangle', 0.07); },
  };
})();
