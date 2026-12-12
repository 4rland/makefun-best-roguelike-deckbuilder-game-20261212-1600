// Postmark Odyssey — tiny WebAudio synth: paper shuffles, stamp thumps, a
// post-horn for victories. No audio files, nothing loads over the network.
let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export const isMuted = () => muted;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, dur, type = "sine", gain = 0.12, slideTo = null, delay = 0) {
  if (muted) return;
  const ac = ensure();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  amp.gain.setValueAtTime(gain, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

function noiseBurst(dur, gain = 0.08, delay = 0) {
  if (muted) return;
  const ac = ensure();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const buffer = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const src = ac.createBufferSource();
  src.buffer = buffer;
  const filter = ac.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 2400;
  const amp = ac.createGain();
  amp.gain.value = gain;
  src.connect(filter).connect(amp).connect(ac.destination);
  src.start(t0);
}

export const sfx = {
  card: () => { noiseBurst(0.09, 0.06); tone(620, 0.08, "triangle", 0.05, 880); },
  stamp: () => { tone(140, 0.16, "sine", 0.22, 60); noiseBurst(0.05, 0.1); },
  block: () => tone(320, 0.12, "square", 0.05, 240),
  hurt: () => tone(220, 0.18, "sawtooth", 0.07, 110),
  draw: () => noiseBurst(0.06, 0.045),
  coin: () => { tone(1180, 0.09, "square", 0.05); tone(1560, 0.14, "square", 0.05, null, 0.07); },
  turn: () => tone(440, 0.1, "triangle", 0.07, 560),
  win: () => [392, 494, 587, 784].forEach((f, i) => tone(f, 0.28, "triangle", 0.11, null, i * 0.13)),
  lose: () => [392, 330, 262, 196].forEach((f, i) => tone(f, 0.34, "triangle", 0.1, null, i * 0.17)),
  click: () => tone(760, 0.05, "triangle", 0.05),
};
