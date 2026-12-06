import polygonClipping, { type Polygon, type Ring } from 'polygon-clipping';

/** The shared-stem MN as centre lines in a 64-unit box (y down), matching public/favicon.svg. */
export const MARK_STROKES: readonly (readonly (readonly [number, number])[])[] = [
  [
    [10, 46],
    [10, 18],
    [24, 35],
    [38, 18],
    [38, 46],
  ],
  [
    [38, 18],
    [54, 46],
    [54, 18],
  ],
];

/** Half the stroke width, in the same 64-unit box. */
export const MARK_HALF_WIDTH = 2.7;
const CAP_SIDES = 20;

type Point = [number, number];

function segmentQuad(a: readonly [number, number], b: readonly [number, number], half: number): Ring {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const length = Math.hypot(dx, dy) || 1;
  const nx = (-dy / length) * half;
  const ny = (dx / length) * half;
  const ring: Point[] = [
    [a[0] + nx, a[1] + ny],
    [b[0] + nx, b[1] + ny],
    [b[0] - nx, b[1] - ny],
    [a[0] - nx, a[1] - ny],
  ];
  return ring;
}

function disc(centre: readonly [number, number], radius: number): Ring {
  const ring: Point[] = [];
  for (let i = 0; i < CAP_SIDES; i += 1) {
    const angle = (i / CAP_SIDES) * Math.PI * 2;
    ring.push([centre[0] + Math.cos(angle) * radius, centre[1] + Math.sin(angle) * radius]);
  }
  return ring;
}

/**
 * The mark as one outline: every stroke is a quad per segment plus a round joint, all merged, so the
 * stem is shared and the corners are round. Coordinates are centred on the box and scaled so the
 * box is 1 unit wide, with y pointing up.
 */
export function markOutline(half: number = MARK_HALF_WIDTH): Polygon[] {
  const pieces: Polygon[] = [];
  for (const stroke of MARK_STROKES) {
    stroke.forEach((point, index) => {
      pieces.push([disc(point, half)]);
      const next = stroke[index + 1];
      if (next) pieces.push([segmentQuad(point, next, half)]);
    });
  }
  const [first, ...rest] = pieces;
  if (!first) return [];
  const merged = polygonClipping.union(first, ...rest);
  const toUnit = ([x, y]: Point): Point => [(x - 32) / 64, (32 - y) / 64];
  return merged.map((polygon) => polygon.map((ring) => ring.map(toUnit)));
}
