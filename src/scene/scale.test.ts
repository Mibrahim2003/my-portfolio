import { describe, expect, it } from 'vitest';
import { computeScale, LOGICAL_H, LOGICAL_W } from './scale';

describe('computeScale', () => {
  it('picks the largest integer factor that fits both dimensions', () => {
    expect(computeScale(1920, 1080)).toBe(4);
    expect(computeScale(1280, 800)).toBe(2);
    expect(computeScale(1440, 500)).toBe(1); // height-limited
    expect(computeScale(600, 900)).toBe(1);
  });

  it('never upscales fractionally', () => {
    const k = computeScale(1000, 700);
    expect(Number.isInteger(k)).toBe(true);
    expect(k * LOGICAL_W).toBeLessThanOrEqual(1000);
    expect(k * LOGICAL_H).toBeLessThanOrEqual(700);
  });

  it('shrinks fractionally below 480px viewport width', () => {
    expect(computeScale(360, 700)).toBeCloseTo(0.75);
    expect(computeScale(240, 700)).toBeCloseTo(0.5);
  });

  it('never returns less than 1 at or above 480px width', () => {
    expect(computeScale(480, 100)).toBe(1);
  });
});
