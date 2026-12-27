import fs from 'node:fs';
import path from 'node:path';

/**
 * Generates a warm, dreamy, seamless stereo ambient music-box + felt piano pad loop
 * at public/audio/midnight-wish.wav (32 seconds, 44.1kHz, 16-bit PCM stereo).
 * Chord progression: Fmaj7 -> Em7 -> Dm7 -> Cmaj7 (2 cycles, 4s per bar = 32s).
 */

const SAMPLE_RATE = 44100;
const DURATION_SEC = 32;
const NUM_SAMPLES = SAMPLE_RATE * DURATION_SEC;

const left = new Float32Array(NUM_SAMPLES);
const right = new Float32Array(NUM_SAMPLES);

const midiToFreq = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

// Gentle chord voicings across 8 bars (4s each)
const chords = [
  // Cycle 1
  { root: 41, notes: [53, 57, 60, 64, 69], melody: [[0.5, 76], [1.65, 72], [2.75, 74]] }, // Fmaj7
  { root: 40, notes: [52, 55, 59, 62, 67], melody: [[0.45, 74], [1.55, 71], [2.7, 67]] }, // Em7
  { root: 38, notes: [50, 53, 57, 60, 64], melody: [[0.55, 72], [1.7, 69], [2.65, 71]] }, // Dm7
  { root: 36, notes: [48, 52, 55, 59, 64], melody: [[0.4, 72], [1.6, 76], [2.8, 79]] },  // Cmaj7
  // Cycle 2 (slightly warmer upper voicing & sparkle)
  { root: 41, notes: [53, 57, 60, 64, 72], melody: [[0.5, 81], [1.45, 79], [2.45, 76], [3.2, 74]] }, // Fmaj7
  { root: 40, notes: [52, 55, 59, 62, 71], melody: [[0.55, 79], [1.7, 74], [2.8, 71]] },             // Em7
  { root: 38, notes: [50, 53, 57, 60, 69], melody: [[0.45, 76], [1.4, 74], [2.35, 72], [3.15, 69]] }, // Dm7
  { root: 36, notes: [48, 52, 55, 59, 67], melody: [[0.5, 72], [1.65, 74], [2.75, 72]] },          // Cmaj7
];

function wrapIndex(i) {
  const m = i % NUM_SAMPLES;
  return m < 0 ? m + NUM_SAMPLES : m;
}

// Add soft warm felt pad chord
function addPadNote(startSec, durationSec, freq, amp, pan) {
  const totalSamples = Math.floor(durationSec * SAMPLE_RATE);
  const startIdx = Math.floor(startSec * SAMPLE_RATE);
  const panL = Math.cos(((pan + 1) * Math.PI) / 4);
  const panR = Math.sin(((pan + 1) * Math.PI) / 4);
  const detune = 0.0022;
  const phaseOffset = Math.sin(freq) * 3.14;

  for (let i = 0; i < totalSamples; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 1.15);
    const release = Math.min(1, (durationSec - t) / 1.55);
    const env = Math.pow(Math.max(0, Math.min(attack, release)), 1.35);

    // Subtle slow shimmer vibrato
    const drift = 1 + Math.sin(2 * Math.PI * 0.22 * t + phaseOffset) * 0.0012;
    const w1 = 2 * Math.PI * freq * drift * t;
    const w2 = 2 * Math.PI * freq * (1 + detune) * t;
    const w3 = 2 * Math.PI * freq * (1 - detune) * t;

    // Very soft low-pass harmonic blend (fundamental + warm gentle 2nd & tiny 3rd)
    const s =
      0.56 * Math.sin(w1) +
      0.22 * Math.sin(w2) +
      0.22 * Math.sin(w3) +
      0.11 * Math.sin(2 * w1 + 0.3) +
      0.025 * Math.sin(3 * w1);

    const val = s * env * amp;
    const idx = wrapIndex(startIdx + i);
    left[idx] += val * panL;
    right[idx] += val * panR;
  }
}

// Add delicate celesta / music-box plucked chime
function addMusicBoxNote(startSec, freq, amp, pan) {
  const durationSec = 3.8;
  const totalSamples = Math.floor(durationSec * SAMPLE_RATE);
  const startIdx = Math.floor(startSec * SAMPLE_RATE);
  const panL = Math.cos(((pan + 1) * Math.PI) / 4);
  const panR = Math.sin(((pan + 1) * Math.PI) / 4);

  for (let i = 0; i < totalSamples; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.012);
    const decay1 = Math.exp(-t * 1.45);
    const decay2 = Math.exp(-t * 3.1);
    const decay3 = Math.exp(-t * 5.8);

    const w = 2 * Math.PI * freq * t;
    // Soft bell-like music box timbre (fundamental + gentle octave + subtle shimmer)
    const s =
      0.72 * Math.sin(w) * decay1 +
      0.20 * Math.sin(2 * w + 0.15) * decay2 +
      0.07 * Math.sin(3.0 * w) * decay3 +
      0.03 * Math.sin(4.02 * w) * Math.exp(-t * 8.0);

    const tailFade = Math.min(1, (durationSec - t) / 0.4);
    const val = s * attack * tailFade * amp;
    const idx = wrapIndex(startIdx + i);
    left[idx] += val * panL;
    right[idx] += val * panR;
  }
}

// Add warm felt piano arpeggio note
function addFeltArp(startSec, freq, amp, pan) {
  const durationSec = 2.9;
  const totalSamples = Math.floor(durationSec * SAMPLE_RATE);
  const startIdx = Math.floor(startSec * SAMPLE_RATE);
  const panL = Math.cos(((pan + 1) * Math.PI) / 4);
  const panR = Math.sin(((pan + 1) * Math.PI) / 4);

  for (let i = 0; i < totalSamples; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.035);
    const decay = Math.exp(-t * 1.15);
    const w = 2 * Math.PI * freq * t;
    const s =
      0.78 * Math.sin(w) +
      0.16 * Math.sin(2 * w) * Math.exp(-t * 2.4) +
      0.035 * Math.sin(3 * w) * Math.exp(-t * 4.5);

    const val = s * attack * decay * Math.min(1, (durationSec - t) / 0.3) * amp;
    const idx = wrapIndex(startIdx + i);
    left[idx] += val * panL;
    right[idx] += val * panR;
  }
}

// Populate all 8 bars
const barLen = 4.0;
chords.forEach((chord, barIdx) => {
  const t0 = barIdx * barLen;

  // Deep gentle bass drone
  addPadNote(t0, barLen + 1.4, midiToFreq(chord.root), 0.125, -0.08);
  addPadNote(t0, barLen + 1.4, midiToFreq(chord.root + 12), 0.065, 0.1);

  // Lush warm pad voicing
  chord.notes.forEach((note, nIdx) => {
    const pan = -0.5 + (nIdx / (chord.notes.length - 1)) * 1.0;
    addPadNote(t0 + nIdx * 0.04, barLen + 1.25, midiToFreq(note), 0.042, pan * 0.7);
  });

  // Soft arpeggiated felt piano texture
  const arpOffsets = [0.0, 0.52, 1.04, 1.56, 2.08, 2.6, 3.12];
  arpOffsets.forEach((offset, step) => {
    const note = chord.notes[step % chord.notes.length];
    const pan = Math.sin(step * 1.2 + barIdx) * 0.45;
    addFeltArp(t0 + offset, midiToFreq(note + (step >= 5 ? 12 : 0)), 0.062, pan);
  });

  // Sparkling music-box melody notes
  chord.melody.forEach(([offset, midi], mIdx) => {
    const pan = mIdx % 2 === 0 ? -0.34 : 0.36;
    addMusicBoxNote(t0 + offset, midiToFreq(midi), 0.082, pan);
  });
});

// Subtle dreamy stereo circular feedback delay (wraps seamlessly across loop boundary!)
const delayL = Math.floor(0.375 * SAMPLE_RATE); // dotted eighth feel
const delayR = Math.floor(0.5 * SAMPLE_RATE);
const wetL = new Float32Array(NUM_SAMPLES);
const wetR = new Float32Array(NUM_SAMPLES);

for (let pass = 0; pass < 3; pass++) {
  const feedback = pass === 0 ? 0.36 : pass === 1 ? 0.22 : 0.12;
  const tapL = delayL * (pass + 1);
  const tapR = delayR * (pass + 1);
  for (let i = 0; i < NUM_SAMPLES; i++) {
    const srcL = wrapIndex(i - tapL);
    const srcR = wrapIndex(i - tapR);
    // Ping-pong warmth
    wetL[i] += right[srcR] * feedback;
    wetR[i] += left[srcL] * feedback;
  }
}

for (let i = 0; i < NUM_SAMPLES; i++) {
  left[i] = left[i] + wetL[i] * 0.55;
  right[i] = right[i] + wetR[i] * 0.55;
}

// Gentle one-pole low-pass filter for silky warmth (circular warmup for seamless loop)
function warmLowPass(buffer, alpha) {
  let prev = 0;
  for (let i = NUM_SAMPLES - 2000; i < NUM_SAMPLES; i++) {
    prev = prev + alpha * (buffer[i] - prev);
  }
  for (let i = 0; i < NUM_SAMPLES; i++) {
    prev = prev + alpha * (buffer[i] - prev);
    buffer[i] = prev;
  }
}

warmLowPass(left, 0.26);
warmLowPass(right, 0.26);

// Soft peak normalization to comfortable romantic background level (~0.72 peak)
let peak = 0;
for (let i = 0; i < NUM_SAMPLES; i++) {
  peak = Math.max(peak, Math.abs(left[i]), Math.abs(right[i]));
}
const gain = peak > 0 ? 0.72 / peak : 1;

// Encode 16-bit PCM Stereo WAV
const outDir = path.resolve(process.cwd(), 'public', 'audio');
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, 'midnight-wish.wav');

const dataSize = NUM_SAMPLES * 2 * 2; // 2 channels * 2 bytes
const buffer = Buffer.alloc(44 + dataSize);

buffer.write('RIFF', 0);
buffer.writeUInt32LE(36 + dataSize, 4);
buffer.write('WAVE', 8);
buffer.write('fmt ', 12);
buffer.writeUInt32LE(16, 16); // PCM chunk size
buffer.writeUInt16LE(1, 20);  // PCM format
buffer.writeUInt16LE(2, 22);  // stereo
buffer.writeUInt32LE(SAMPLE_RATE, 24);
buffer.writeUInt32LE(SAMPLE_RATE * 4, 28); // byte rate
buffer.writeUInt16LE(4, 32);  // block align
buffer.writeUInt16LE(16, 34); // bits per sample
buffer.write('data', 36);
buffer.writeUInt32LE(dataSize, 40);

let offset = 44;
for (let i = 0; i < NUM_SAMPLES; i++) {
  const sL = Math.max(-1, Math.min(1, left[i] * gain));
  const sR = Math.max(-1, Math.min(1, right[i] * gain));
  buffer.writeInt16LE(Math.round(sL * 32767), offset);
  buffer.writeInt16LE(Math.round(sR * 32767), offset + 2);
  offset += 4;
}

fs.writeFileSync(outPath, buffer);
console.log(`Generated ${outPath} (${(buffer.length / (1024 * 1024)).toFixed(2)} MB, ${DURATION_SEC}s seamless stereo loop)`);
