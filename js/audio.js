// ============================================================================
// A ESCALADA — Sintetizador de Áudio Retrô 8-bit (Web Audio API)
// 100% procedural, zero arquivos externos, desbloqueado no primeiro toque.
// ============================================================================

window.Escalada = window.Escalada || {};

window.Escalada.Audio = (function () {
  let ctx = null;
  let muted = false;
  let lastBlipTime = 0;

  function ensureContext() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration, type = "square", volume = 0.06, delay = 0) {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isMuted() {
      return muted;
    },
    setMuted(val) {
      muted = !!val;
    },
    toggleMute() {
      muted = !muted;
      if (!muted) this.tap();
      return muted;
    },
    tap() {
      tone(520, 0.06, "triangle", 0.07);
    },
    blip(pitch = 440) {
      const now = performance.now();
      if (now - lastBlipTime < 45) return;
      lastBlipTime = now;
      tone(pitch + (Math.random() * 40 - 20), 0.035, "square", 0.022);
    },
    goodChoice() {
      tone(523.25, 0.11, "triangle", 0.08, 0);
      tone(659.25, 0.12, "triangle", 0.08, 0.08);
      tone(783.99, 0.18, "triangle", 0.09, 0.16);
    },
    badChoice() {
      tone(240, 0.14, "sawtooth", 0.06, 0);
      tone(185, 0.22, "sawtooth", 0.06, 0.11);
    },
    itemGet() {
      tone(587.33, 0.10, "square", 0.05, 0);
      tone(783.99, 0.10, "square", 0.05, 0.09);
      tone(987.77, 0.12, "square", 0.05, 0.18);
      tone(1174.66, 0.24, "triangle", 0.07, 0.28);
    },
    levelUp() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        tone(n, i === 3 ? 0.32 : 0.10, "square", 0.055, i * 0.09);
      });
    },
    avalanche() {
      const audio = ensureContext();
      if (!audio) return;
      // Low rumble + filtered noise burst
      tone(95, 0.55, "sawtooth", 0.09, 0);
      tone(70, 0.65, "sawtooth", 0.09, 0.15);
      const bufferSize = audio.sampleRate * 0.7;
      const buffer = audio.createBuffer(1, bufferSize, audio.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }
      const noise = audio.createBufferSource();
      noise.buffer = buffer;
      const filter = audio.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 420;
      const gain = audio.createGain();
      gain.gain.setValueAtTime(0.12, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.7);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(audio.destination);
      noise.start();
    },
    victory() {
      const melody = [
        [523.25, 0.14, 0.00],
        [659.25, 0.14, 0.14],
        [783.99, 0.14, 0.28],
        [1046.5, 0.28, 0.42],
        [987.77, 0.14, 0.72],
        [1046.5, 0.45, 0.88]
      ];
      melody.forEach(([f, d, t]) => tone(f, d, "triangle", 0.08, t));
    }
  };
})();
