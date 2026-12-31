export type ClapState = {
  noiseFloor: number;
  lastClapAt: number;
};

export function createClapState(): ClapState {
  return { noiseFloor: 0.01, lastClapAt: 0 };
}

/** A clap is a short, sharp peak well above the recent noise floor. */
export function detectClap(
  samples: Float32Array,
  state: ClapState,
  now: number,
  refractoryMs = 900,
): boolean {
  let peak = 0;
  let sumSquares = 0;
  for (let i = 0; i < samples.length; i += 1) {
    const value = Math.abs(samples[i] ?? 0);
    if (value > peak) peak = value;
    sumSquares += value * value;
  }
  const rms = Math.sqrt(sumSquares / Math.max(samples.length, 1));
  state.noiseFloor = state.noiseFloor * 0.95 + rms * 0.05;

  const sharp = peak > 0.28 && peak > state.noiseFloor * 6 && peak > rms * 3.2;
  if (!sharp) return false;
  if (now - state.lastClapAt < refractoryMs) return false;
  state.lastClapAt = now;
  return true;
}

export function micLevel(samples: Float32Array): number {
  let peak = 0;
  for (let i = 0; i < samples.length; i += 1) {
    const value = Math.abs(samples[i] ?? 0);
    if (value > peak) peak = value;
  }
  return peak;
}
