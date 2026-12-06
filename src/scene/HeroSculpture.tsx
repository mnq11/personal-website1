import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import type {
  Group} from 'three';
import {
  Color,
  ExtrudeGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  Scene,
  PMREMGenerator,
  Shape,
  Vector2,
  type Texture,
} from 'three';
import { markOutline } from './markShape';

const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0), 1);
  return t * t * (3 - 2 * t);
};

/**
 * A dark studio with a few very bright, hard-edged cards. Metal has no colour of its own, so it only reads as
 * metal when there is something bright and sharp to reflect; this room is what the sculpture mirrors.
 */
function buildStudio(): Scene {
  const studio = new Scene();
  studio.background = new Color('#02060a');
  const card = (w: number, h: number, position: [number, number, number], radiance: [number, number, number]) => {
    const material = new MeshBasicMaterial({ toneMapped: false, side: 2 });
    material.color.setRGB(radiance[0], radiance[1], radiance[2]);
    const mesh = new Mesh(new PlaneGeometry(w, h), material);
    mesh.position.set(...position);
    mesh.lookAt(0, 0, 0);
    studio.add(mesh);
  };
  // A warm window, a cool strip, a saffron kicker from below, and a thin overhead bar.
  card(4, 3, [-5, 4.2, 4.8], [3.8, 3.55, 3.05]);
  card(1.2, 6, [6, 1, 3], [1.1, 2.1, 2.8]);
  card(7, 0.7, [0, 6.5, 1], [2.6, 2.6, 2.7]);
  card(5, 0.9, [1, -5, 3.5], [3.2, 2.0, 0.55]);
  card(2, 4, [-6.5, -1, -2], [0.5, 0.9, 1.1]);
  // Broad soft fills in front, so a face turned square to the viewer still holds a tone instead of going black.
  card(12, 5, [0, 1.5, 9], [0.16, 0.22, 0.27]);
  card(14, 3, [0, -3.5, 8], [0.14, 0.11, 0.07]);
  return studio;
}

interface HeroSculptureProps {
  reducedMotion: boolean;
  compact: boolean;
}

/** The MN mark as a polished silver relief with a saffron rule, turning slowly so the reflections travel. */
export function HeroSculpture({ reducedMotion, compact }: HeroSculptureProps) {
  const group = useRef<Group>(null);
  const gl = useThree((state) => state.gl);
  const viewport = useThree((state) => state.viewport);

  const geometry = useMemo(() => {
    const [polygon] = markOutline();
    if (!polygon) return null;
    const ring = (points: readonly (readonly [number, number])[]) =>
      points.slice(0, -1).map(([x, y]) => new Vector2(x, y));
    const [outer, ...holes] = polygon;
    if (!outer) return null;
    const shape = new Shape(ring(outer));
    shape.holes = holes.map((hole) => new Shape(ring(hole)));
    const built = new ExtrudeGeometry(shape, {
      depth: 0.07,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.014,
      bevelSegments: 4,
      curveSegments: 12,
    });
    built.translate(0, 0, -0.035);
    return built;
  }, []);

  const rule = useMemo(() => {
    const bar = new Shape();
    const w = 0.34;
    const h = 0.014;
    bar.moveTo(-w, -h);
    bar.lineTo(w, -h);
    bar.lineTo(w, h);
    bar.lineTo(-w, h);
    bar.closePath();
    return new ExtrudeGeometry(bar, {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
    });
  }, []);

  const metal = useMemo(
    () => new MeshStandardMaterial({ color: '#e9eaee', metalness: 1, roughness: 0.3, envMapIntensity: 1 }),
    [],
  );
  const saffron = useMemo(() => new MeshBasicMaterial({ color: '#f2b544', toneMapped: false }), []);

  useEffect(() => {
    const pmrem = new PMREMGenerator(gl);
    const studio = buildStudio();
    const target = pmrem.fromScene(studio, 0.02);
    metal.envMap = target.texture as Texture;
    metal.needsUpdate = true;
    return () => {
      target.dispose();
      pmrem.dispose();
      studio.traverse((object) => {
        if (object instanceof Mesh) {
          object.geometry.dispose();
          (object.material as MeshBasicMaterial).dispose();
        }
      });
    };
  }, [gl, metal]);

  useEffect(
    () => () => {
      geometry?.dispose();
      rule.dispose();
      metal.dispose();
      saffron.dispose();
    },
    [geometry, rule, metal, saffron],
  );

  useFrame((state) => {
    const sculpture = group.current;
    if (!sculpture) return;
    const scroll = window.scrollY / Math.max(window.innerHeight, 1);
    const fade = 1 - smoothstep(0.05, 0.6, scroll);
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    sculpture.visible = fade > 0.01;
    sculpture.rotation.y = Math.sin(t * 0.42) * 0.7;
    sculpture.rotation.x = Math.sin(t * 0.27 + 1) * 0.08;
    const size = Math.min(viewport.width * (compact ? 0.34 : 0.17), viewport.height * 0.3);
    sculpture.scale.setScalar(size * fade);
    sculpture.position.set(0, viewport.height * (compact ? 0.3 : 0.285) + scroll * 1.4, 0);
  });

  if (!geometry) return null;
  return (
    <group ref={group}>
      <mesh geometry={geometry} material={metal} />
      <mesh geometry={rule} material={saffron} position={[0, -0.36, -0.015]} />
    </group>
  );
}
