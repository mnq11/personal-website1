import { describe, expect, it } from 'vitest';
import { markOutline } from './markShape';

describe('markOutline', () => {
  it('merges the strokes into a single outline', () => {
    const outline = markOutline();
    expect(outline).toHaveLength(1);
  });

  it('stays inside a one-unit box and is centred', () => {
    const outline = markOutline();
    const points = outline.flatMap((polygon) => polygon.flatMap((ring) => ring));
    const xs = points.map(([x]) => x);
    const ys = points.map(([, y]) => y);
    expect(Math.max(...xs)).toBeLessThan(0.5);
    expect(Math.min(...xs)).toBeGreaterThan(-0.5);
    expect(Math.min(...ys)).toBeGreaterThan(-0.5);
    expect(Math.max(...ys)).toBeLessThan(0.5);
    expect(Math.abs(Math.max(...xs) + Math.min(...xs))).toBeLessThan(0.05);
  });
});
