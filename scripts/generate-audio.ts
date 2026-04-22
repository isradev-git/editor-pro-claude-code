/**
 * Generates a dark cinematic ambient drone (WAV) for the EDEP trailer.
 * Run: npx tsx scripts/generate-audio.ts
 * Output: public/assets/edep/trailer-music.wav
 */
import * as fs from "fs";
import * as path from "path";

const SAMPLE_RATE = 44100;
const DURATION_SECONDS = 32;
const NUM_SAMPLES = SAMPLE_RATE * DURATION_SECONDS;
const NUM_CHANNELS = 2;
const TAU = 2 * Math.PI;

function sine(freq: number, t: number): number {
  return Math.sin(TAU * freq * t);
}

function lfo(freq: number, t: number, phase = 0): number {
  return 0.5 + 0.5 * Math.sin(TAU * freq * t + phase);
}

function envelope(t: number): number {
  const fadeIn = Math.min(t / 3, 1);
  const fadeOut = Math.max(0, Math.min((DURATION_SECONDS - t) / 3, 1));
  return fadeIn * fadeOut;
}

function buildLayer(t: number): number {
  const sub = sine(55, t) * 0.38 * lfo(0.22, t) * lfo(0.08, t, 1.2);
  const low = sine(82.5, t) * 0.22 * lfo(0.18, t, 0.8);
  const mid = sine(110, t) * 0.14 * lfo(0.31, t, 2.1);
  const high = sine(165, t) * 0.07 * lfo(0.14, t, 3.5);

  const swellStart = 8;
  const swellEnd = 16;
  const swell =
    t >= swellStart && t <= swellEnd
      ? Math.sin(((t - swellStart) / (swellEnd - swellStart)) * Math.PI) * 0.12
      : 0;
  const swellTone = sine(55, t) * swell + sine(110, t) * swell * 0.5;

  const impact = t >= 23.5 && t < 25 ? Math.exp(-(t - 23.5) * 8) * 0.3 : 0;
  const impactTone =
    sine(55 * 2, t) * impact + sine(55 * 3, t) * impact * 0.4;

  const raw = sub + low + mid + high + swellTone + impactTone;
  return Math.tanh(raw * 1.1) * 0.85;
}

function getStereoSample(t: number): [number, number] {
  const center = buildLayer(t);
  const detune = buildLayer(t + 0.0007);
  const env = envelope(t);
  return [center * env, detune * env];
}

function writeWav(filepath: string, samples: Float32Array[]): void {
  const numSamples = samples[0].length;
  const dataSize = numSamples * NUM_CHANNELS * 2;
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + dataSize, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(NUM_CHANNELS, 22);
  header.writeUInt32LE(SAMPLE_RATE, 24);
  header.writeUInt32LE(SAMPLE_RATE * NUM_CHANNELS * 2, 28);
  header.writeUInt16LE(NUM_CHANNELS * 2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(dataSize, 40);

  const pcm = Buffer.alloc(dataSize);
  for (let i = 0; i < numSamples; i++) {
    for (let ch = 0; ch < NUM_CHANNELS; ch++) {
      const s = Math.max(-1, Math.min(1, samples[ch][i]));
      const val = Math.round(s * 32767);
      pcm.writeInt16LE(val, (i * NUM_CHANNELS + ch) * 2);
    }
  }
  fs.writeFileSync(filepath, Buffer.concat([header, pcm]));
}

console.log(`Generating ${DURATION_SECONDS}s dark ambient drone...`);

const leftChannel = new Float32Array(NUM_SAMPLES);
const rightChannel = new Float32Array(NUM_SAMPLES);

for (let i = 0; i < NUM_SAMPLES; i++) {
  const t = i / SAMPLE_RATE;
  const [l, r] = getStereoSample(t);
  leftChannel[i] = l;
  rightChannel[i] = r;
}

const outDir = path.join(
  path.dirname(new URL(import.meta.url).pathname),
  "../public/assets/edep"
);
fs.mkdirSync(outDir, { recursive: true });

const outPath = path.join(outDir, "trailer-music.wav");
writeWav(outPath, [leftChannel, rightChannel]);

const stats = fs.statSync(outPath);
console.log(`Done → ${outPath} (${(stats.size / 1024 / 1024).toFixed(1)} MB)`);
