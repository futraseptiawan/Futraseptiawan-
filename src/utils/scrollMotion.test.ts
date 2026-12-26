import test from 'node:test';
import assert from 'node:assert/strict';
import { clampStaggerDelay, computeScrollProgress } from './scrollMotion';

test('computeScrollProgress clamps between 0 and 1', () => {
  assert.equal(computeScrollProgress(0, 2000, 1000), 0);
  assert.equal(computeScrollProgress(-100, 2000, 1000), 0);
  assert.equal(computeScrollProgress(500, 2000, 1000), 0.5);
  assert.equal(computeScrollProgress(1000, 2000, 1000), 1);
  assert.equal(computeScrollProgress(1500, 2000, 1000), 1);
});

test('computeScrollProgress handles non-scrollable or invalid heights', () => {
  assert.equal(computeScrollProgress(0, 800, 1000), 0);
  assert.equal(computeScrollProgress(100, 1000, 1000), 0);
  assert.equal(computeScrollProgress(Number.NaN, 2000, 1000), 0);
});

test('clampStaggerDelay produces bounded editorial stagger steps', () => {
  assert.equal(clampStaggerDelay(0), 0);
  assert.equal(clampStaggerDelay(-2), 0);
  assert.equal(clampStaggerDelay(1), 70);
  assert.equal(clampStaggerDelay(3), 210);
  assert.equal(clampStaggerDelay(10), 280);
  assert.equal(clampStaggerDelay(2, 60, 100), 100);
});
