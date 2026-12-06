import { useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { AdditiveBlending, BufferAttribute, BufferGeometry, ShaderMaterial } from 'three';
import { CAMERA_Z, DUST_FAR_Z, DUST_NEAR_Z, nearness, parallaxShare, pixelToWorld, shaftAmount } from './atmosphere';
import { chapterTint, journeyState } from './journey';
import { createRandom } from './sampling';

/* -------------------------------------------------------------------------------------------------
   Light shafts: soft cones of light that fall from above and to one side, in two layers of different
   width so they drift against each other. Drawn straight onto the screen, so they ignore the camera.
   ------------------------------------------------------------------------------------------------- */

const shaftVertex = /* glsl */ `
  void main() {
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const shaftFragment = /* glsl */ `
  precision highp float;
  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uScroll;
  uniform vec3 uTint;
  uniform float uAmount;
  uniform float uLayers;
  uniform vec2 uPointer;

  float hash(float n) {
    return fract(sin(n) * 43758.5453);
  }

  float noise1(float x) {
    float i = floor(x);
    float f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(hash(i), hash(i + 1.0), f);
  }

  // One family of shafts radiating from a point: brightness varies with the angle, fades with distance.
  float shafts(vec2 p, vec2 origin, float density, float seed, float speed) {
    vec2 d = p - origin;
    float angle = atan(d.y, d.x);
    float dist = length(d);
    float beam = noise1(angle * density + seed + uTime * speed) * 0.65 + noise1(angle * density * 2.3 - seed) * 0.35;
    beam = smoothstep(0.42, 0.95, beam);
    float falloff = exp(-dist * 1.15);
    return beam * falloff;
  }

  void main() {
    float aspect = uResolution.x / uResolution.y;
    vec2 uv = gl_FragCoord.xy / uResolution;
    vec2 p = vec2(uv.x * aspect, uv.y);

    // The source sits above the frame, to the right; scrolling lifts it away and the pointer nudges it.
    vec2 origin = vec2(aspect * (0.92 + uPointer.x * 0.05), 1.35 + uScroll * 0.25);
    float a = shafts(p, origin, 9.0, 3.0, 0.035);
    if (uLayers > 1.5) {
      vec2 origin2 = vec2(aspect * (0.18 - uPointer.x * 0.03), 1.55 + uScroll * 0.18);
      a += 0.7 * shafts(p, origin2, 6.0, 11.0, -0.028);
    }

    // Keep the middle of the frame calm so headings stay readable.
    float calm = smoothstep(0.05, 0.55, abs(uv.x - 0.5) + abs(uv.y - 0.5) * 0.35);
    float alpha = a * (0.11 + 0.17 * calm) * uAmount;
    // A touch of white at the core of a shaft reads as light, not as coloured fog.
    vec3 colour = mix(uTint, vec3(1.0), 0.35);
    alpha += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
    gl_FragColor = vec4(colour, max(alpha, 0.0));
  }
`;

/* -------------------------------------------------------------------------------------------------
   Layered dust: one draw call. Each mote has its own depth, so scrolling slides near motes past quickly
   and far ones slowly (parallax), and near motes are large, dim and soft like out-of-focus bokeh.
   ------------------------------------------------------------------------------------------------- */

const SPAN_Y = 14;
const SPAN_X = 20;

const dustVertex = /* glsl */ `
  uniform float uScrollPx;
  uniform float uPxToWorld;
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aShare;
  attribute float aNear;
  attribute float aSeed;
  varying float vAlpha;
  varying float vSoft;

  void main() {
    vec3 p = position;
    p.y = mod(p.y + uScrollPx * uPxToWorld * aShare * ((${CAMERA_Z.toFixed(1)} - p.z) / ${CAMERA_Z.toFixed(1)}) + ${(SPAN_Y / 2).toFixed(1)}, ${SPAN_Y.toFixed(1)}) - ${(SPAN_Y / 2).toFixed(1)};
    p.x += sin(uTime * 0.12 + aSeed * 30.0) * (0.12 + aNear * 0.3);
    p.y += cos(uTime * 0.1 + aSeed * 21.0) * (0.08 + aNear * 0.2);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float depth = -mv.z;
    // Near motes bloom into wide, faint discs; far ones stay small and sharp.
    float size = mix(2.2, 15.0, aNear * aNear);
    gl_PointSize = size * uPixelRatio * (9.0 / max(depth, 1.0));
    float twinkle = 0.7 + 0.3 * sin(uTime * 0.9 + aSeed * 50.0);
    vAlpha = mix(0.5, 0.16, aNear) * twinkle;
    vSoft = aNear;
  }
`;

const dustFragment = /* glsl */ `
  uniform vec3 uTint;
  uniform float uAmount;
  varying float vAlpha;
  varying float vSoft;

  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    if (d > 1.0) discard;
    // Far motes: bright core, quick falloff. Near motes: an even, soft disc with a faint rim, like a lens highlight.
    float core = smoothstep(1.0, 0.0, d);
    float disc = smoothstep(1.0, 0.82, d) * (0.55 + 0.45 * smoothstep(0.5, 1.0, d));
    float shape = mix(core * core, disc, vSoft);
    gl_FragColor = vec4(mix(uTint, vec3(1.0), 0.4), shape * vAlpha * uAmount);
  }
`;

interface AtmosphereProps {
  reducedMotion: boolean;
  /** Fewer motes and one shaft layer on phones and weak devices. */
  compact: boolean;
}

function setUniform(material: ShaderMaterial, name: string, value: unknown) {
  const uniform = (material.uniforms as Record<string, { value: unknown } | undefined>)[name];
  if (uniform) uniform.value = value;
}

/** The cinematic air of the scene: light shafts from above and layered, depth-sorted dust. */
export function Atmosphere({ reducedMotion, compact }: AtmosphereProps) {
  const size = useThree((state) => state.size);
  const dpr = useThree((state) => state.viewport.dpr);
  const fov = useThree((state) => ('fov' in state.camera ? Number(state.camera.fov) : 35));
  const count = compact ? 260 : 720;

  const shaftGeometry = useMemo(() => {
    const built = new BufferGeometry();
    built.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    return built;
  }, []);

  const shaftMaterial = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: shaftVertex,
        fragmentShader: shaftFragment,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        blending: AdditiveBlending,
        uniforms: {
          uResolution: { value: [1, 1] },
          uTime: { value: 0 },
          uScroll: { value: 0 },
          uTint: { value: [0.36, 0.84, 0.75] },
          uAmount: { value: 0.6 },
          uLayers: { value: compact ? 1 : 2 },
          uPointer: { value: [0, 0] },
        },
      }),
    [compact],
  );

  const dustGeometry = useMemo(() => {
    const random = createRandom(2026);
    const positions = new Float32Array(count * 3);
    const share = new Float32Array(count);
    const near = new Float32Array(count);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const z = DUST_FAR_Z + random() * (DUST_NEAR_Z - DUST_FAR_Z);
      const n = nearness(z);
      positions[i * 3] = (random() * 2 - 1) * (SPAN_X / 2);
      positions[i * 3 + 1] = (random() * 2 - 1) * (SPAN_Y / 2);
      positions[i * 3 + 2] = z;
      share[i] = parallaxShare(n);
      near[i] = n;
      seeds[i] = random();
    }
    const built = new BufferGeometry();
    built.setAttribute('position', new BufferAttribute(positions, 3));
    built.setAttribute('aShare', new BufferAttribute(share, 1));
    built.setAttribute('aNear', new BufferAttribute(near, 1));
    built.setAttribute('aSeed', new BufferAttribute(seeds, 1));
    return built;
  }, [count]);

  const dustMaterial = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: dustVertex,
        fragmentShader: dustFragment,
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        uniforms: {
          uScrollPx: { value: 0 },
          uPxToWorld: { value: 0.008 },
          uTime: { value: 0 },
          uPixelRatio: { value: 1 },
          uTint: { value: [1, 1, 1] },
          uAmount: { value: 0.85 },
        },
      }),
    [],
  );

  const current = useMemo(() => ({ tint: [0.36, 0.84, 0.75] as [number, number, number], px: 0, py: 0 }), []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const scrollY = window.scrollY;
    const progress = scrollY / Math.max(window.innerHeight, 1);
    const time = reducedMotion ? 0 : state.clock.elapsedTime;

    const target = chapterTint(journeyState.place);
    const k = reducedMotion ? 1 : Math.min(1, delta * 2.5);
    for (let i = 0; i < 3; i++)
      current.tint[i] = (current.tint[i] ?? 0) + ((target[i] ?? 0) - (current.tint[i] ?? 0)) * k;
    current.px += (journeyState.pointerX - current.px) * Math.min(1, delta * 3);
    current.py += (journeyState.pointerY - current.py) * Math.min(1, delta * 3);

    setUniform(shaftMaterial, 'uResolution', [size.width * dpr, size.height * dpr]);
    setUniform(shaftMaterial, 'uTime', time);
    setUniform(shaftMaterial, 'uScroll', reducedMotion ? 0 : progress);
    setUniform(shaftMaterial, 'uTint', [...current.tint]);
    setUniform(shaftMaterial, 'uAmount', shaftAmount(progress, journeyState.greet));
    setUniform(shaftMaterial, 'uPointer', reducedMotion ? [0, 0] : [current.px, current.py]);

    setUniform(dustMaterial, 'uScrollPx', reducedMotion ? 0 : scrollY);
    setUniform(dustMaterial, 'uPxToWorld', pixelToWorld(fov, size.height));
    setUniform(dustMaterial, 'uTime', time);
    setUniform(dustMaterial, 'uPixelRatio', state.gl.getPixelRatio());
    setUniform(dustMaterial, 'uTint', [...current.tint]);
    setUniform(dustMaterial, 'uAmount', 0.85 * (1 - journeyState.greet * 0.5));
  });

  return (
    <>
      <mesh geometry={shaftGeometry} material={shaftMaterial} frustumCulled={false} renderOrder={-8} />
      <points geometry={dustGeometry} material={dustMaterial} frustumCulled={false} renderOrder={-3} />
    </>
  );
}
