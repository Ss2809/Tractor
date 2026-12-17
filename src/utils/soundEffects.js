// Synthesized sound effects and ambient layers using Web Audio API
// plus direct audio playback for existing static assets like /tractor-horn.mp3.

let sharedAudioCtx = null;
const activeAmbients = new Map();

function getAudioContext() {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

export function playStaticAudio(src, volume = 0.85) {
  const audio = new Audio(src);
  audio.volume = volume;
  audio.currentTime = 0;
  return audio.play().catch((err) => {
    console.error("Audio playback failed:", err);
  });
}

export function playModeSoundEffect(soundConfig) {
  if (!soundConfig) return;

  if (soundConfig.type === "mp3" && soundConfig.src) {
    playStaticAudio(soundConfig.src, 0.9);
    return;
  }

  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  switch (soundConfig.id) {
    case "truck-airhorn": {
      // Deep dual-tone highway truck air horn
      [146.83, 185.0, 220.0].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.linearRampToValueAtTime(freq * 0.985, now + 0.9);

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(950, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(idx === 0 ? 0.16 : 0.11, now + 0.06);
        gain.gain.setValueAtTime(idx === 0 ? 0.15 : 0.1, now + 0.72);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.05);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.08);
      });
      break;
    }

    case "bus-horn": {
      // Express double-tap bus horn
      [0, 0.24].forEach((offset) => {
        [311.13, 392.0].forEach((freq) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, now + offset);
          gain.gain.setValueAtTime(0.001, now + offset);
          gain.gain.exponentialRampToValueAtTime(0.16, now + offset + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.19);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + offset);
          osc.stop(now + offset + 0.21);
        });
      });
      break;
    }

    case "car-turbo": {
      // Crisp sports car double beep + subtle turbo spool
      [440, 554.37].forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, now);
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(1600, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.11, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.2);
      });
      break;
    }

    case "bike-rev": {
      // Motorcycle exhaust throttle rev sweep
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(75, now);
      osc.frequency.exponentialRampToValueAtTime(215, now + 0.28);
      osc.frequency.exponentialRampToValueAtTime(82, now + 0.72);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(620, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.22, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.78);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.8);
      break;
    }

    case "jcb-beep": {
      // Industrial equipment warning beep x2
      [0, 0.26].forEach((offset) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(1180, now + offset);
        gain.gain.setValueAtTime(0.001, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.09, now + offset + 0.015);
        gain.gain.setValueAtTime(0.09, now + offset + 0.14);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.2);
      });
      break;
    }

    case "dj-airhorn": {
      // Classic DJ airhorn pitch bend
      [480, 510].forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.92, now + 0.42);
        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(1200, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.14, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.46);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.48);
      });
      break;
    }

    case "bass-boom": {
      // 808 sub-bass kick drop
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(130, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.35);
      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.58);
      break;
    }

    case "temple-bell": {
      // Warm harmonic temple bell chime
      [528, 1056, 1588].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.14 / (idx + 1), now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0005, now + 2.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 2.45);
      });
      break;
    }

    default:
      break;
  }
}

export function toggleAmbientSound(ambientId) {
  if (!ambientId) return false;

  if (activeAmbients.has(ambientId)) {
    stopAmbientSound(ambientId);
    return false;
  }

  stopAllAmbientSounds();

  const ctx = getAudioContext();
  if (!ctx) return false;

  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.08, ctx.currentTime);
  masterGain.connect(ctx.destination);

  const nodes = [];

  if (ambientId === "soft-rain" || ambientId === "vinyl-crackle") {
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i += 1) {
      if (ambientId === "vinyl-crackle") {
        data[i] = Math.random() > 0.997 ? (Math.random() * 2 - 1) * 0.7 : (Math.random() * 2 - 1) * 0.04;
      } else {
        data[i] = (Math.random() * 2 - 1) * 0.35;
      }
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = ambientId === "vinyl-crackle" ? "highpass" : "lowpass";
    filter.frequency.setValueAtTime(ambientId === "vinyl-crackle" ? 1100 : 850, ctx.currentTime);

    source.connect(filter);
    filter.connect(masterGain);
    source.start();
    nodes.push(source);
  } else {
    // Warm ambient pad / night sky hum
    [110, 164.81].forEach((freq) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      const padGain = ctx.createGain();
      padGain.gain.setValueAtTime(0.18, ctx.currentTime);
      osc.connect(padGain);
      padGain.connect(masterGain);
      osc.start();
      nodes.push(osc);
    });
  }

  activeAmbients.set(ambientId, { nodes, masterGain });
  return true;
}

export function stopAmbientSound(ambientId) {
  const entry = activeAmbients.get(ambientId);
  if (!entry) return;
  entry.nodes.forEach((node) => {
    try {
      node.stop();
      node.disconnect();
    } catch {
      // ignore already stopped nodes
    }
  });
  try {
    entry.masterGain.disconnect();
  } catch {
    // ignore
  }
  activeAmbients.delete(ambientId);
}

export function stopAllAmbientSounds() {
  Array.from(activeAmbients.keys()).forEach(stopAmbientSound);
}
