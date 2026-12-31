import assert from "node:assert/strict";
import test from "node:test";
import { createClapState, detectClap } from "../src/jarvis/clap.ts";

function quietFrame() {
  return Float32Array.from({ length: 256 }, (_, index) => Math.sin(index / 8) * 0.02);
}

function clapFrame() {
  const samples = quietFrame();
  samples[40] = 0.92;
  samples[41] = -0.8;
  samples[42] = 0.55;
  return samples;
}

test("a sharp clap wakes the detector and quiet audio does not", () => {
  const state = createClapState();
  assert.equal(detectClap(quietFrame(), state, 1000), false);
  assert.equal(detectClap(clapFrame(), state, 1200), true);
});

test("a second clap inside the refractory window is ignored", () => {
  const state = createClapState();
  assert.equal(detectClap(clapFrame(), state, 2000), true);
  assert.equal(detectClap(clapFrame(), state, 2300), false);
  assert.equal(detectClap(clapFrame(), state, 3000), true);
});
