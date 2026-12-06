import { describe, expect, it } from 'vitest';
import { CAMERA_Z, DUST_FAR_Z, DUST_NEAR_Z, nearness, parallaxShare, pixelToWorld, shaftAmount } from './atmosphere';

describe('nearness', () => {
  it('is 0 at the far layer and 1 at the near layer', () => {
    expect(nearness(DUST_FAR_Z)).toBe(0);
    expect(nearness(DUST_NEAR_Z)).toBe(1);
  });

  it('clamps beyond the range', () => {
    expect(nearness(-100)).toBe(0);
    expect(nearness(100)).toBe(1);
  });
});

describe('parallaxShare', () => {
  it('lets far dust crawl and near dust overtake the page', () => {
    expect(parallaxShare(0)).toBeLessThan(0.2);
    expect(parallaxShare(1)).toBeGreaterThan(1);
  });

  it('grows with nearness', () => {
    expect(parallaxShare(0.7)).toBeGreaterThan(parallaxShare(0.3));
  });
});

describe('pixelToWorld', () => {
  it('matches the visible height at the camera distance', () => {
    const perPixel = pixelToWorld(35, 800);
    const visible = 2 * CAMERA_Z * Math.tan((35 * Math.PI) / 360);
    expect(perPixel * 800).toBeCloseTo(visible, 6);
  });

  it('never divides by zero', () => {
    expect(Number.isFinite(pixelToWorld(35, 0))).toBe(true);
  });
});

describe('shaftAmount', () => {
  it('is gentle at the top and stronger once scrolled', () => {
    expect(shaftAmount(0, 0)).toBeCloseTo(0.55, 6);
    expect(shaftAmount(1, 0)).toBeCloseTo(1, 6);
  });

  it('dims at the greeting', () => {
    expect(shaftAmount(1, 1)).toBeLessThan(shaftAmount(1, 0));
  });
});
