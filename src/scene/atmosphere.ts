/**
 * Pure helpers for the cinematic atmosphere (light shafts and layered dust), kept apart from WebGL
 * so the maths can be tested.
 */

/** Dust sits between these depths (world z, camera at z = 10); larger z is closer to the viewer. */
export const DUST_NEAR_Z = 4;
export const DUST_FAR_Z = -6;
/** The camera's distance to the plane z = 0. */
export const CAMERA_Z = 10;

/** 0 for the farthest dust layer, 1 for the nearest. */
export function nearness(z: number): number {
  const t = (z - DUST_FAR_Z) / (DUST_NEAR_Z - DUST_FAR_Z);
  return Math.min(Math.max(t, 0), 1);
}

/**
 * How fast a layer slides past, as a share of the page's own scroll speed. Far dust crawls (about a
 * tenth of the page), near dust overtakes the page, which is what sells depth when scrolling.
 */
export function parallaxShare(near: number): number {
  return 0.1 + near * 0.95;
}

/** World units that one screen pixel covers at the plane z = 0 for a given field of view and viewport height. */
export function pixelToWorld(fovDegrees: number, viewportHeight: number): number {
  const visible = 2 * CAMERA_Z * Math.tan((fovDegrees * Math.PI) / 360);
  return visible / Math.max(viewportHeight, 1);
}

/**
 * Brightness of the light shafts: gentle over the hero, strongest while a chapter is held, and dimmed
 * at the greeting so the contact form stays calm.
 */
export function shaftAmount(scrollProgress: number, greet: number): number {
  const t = Math.min(Math.max(scrollProgress / 0.8, 0), 1);
  const rise = t * t * (3 - 2 * t);
  return (0.55 + 0.45 * rise) * (1 - greet * 0.6);
}
