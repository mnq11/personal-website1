import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { CylinderGeometry, Group, Quaternion, SphereGeometry, Vector3 } from 'three';

/** The shared-stem MN, as strokes in a 64-unit box (y down), matching public/favicon.svg. */
const STROKES: ReadonlyArray<ReadonlyArray<readonly [number, number]>> = [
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
const RADIUS = 2.1;
const UP = new Vector3(0, 1, 0);

const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0), 1);
  return t * t * (3 - 2 * t);
};

interface HeroMarkProps {
  reducedMotion: boolean;
  compact: boolean;
}

/**
 * A small sculptural MN that hangs above the particle name: brushed-silver strokes with a saffron
 * underline, turning gently. It melts away as the visitor scrolls so it never competes with the chapters.
 */
export function HeroMark({ reducedMotion, compact }: HeroMarkProps) {
  const group = useRef<Group>(null);
  const viewport = useThree((state) => state.viewport);

  const parts = useMemo(() => {
    const unit = 1 / 64;
    const toWorld = ([x, y]: readonly [number, number]) => new Vector3((x - 32) * unit, (32 - y) * unit, 0);
    const bars: Array<{ position: Vector3; quaternion: Quaternion; length: number }> = [];
    const joints: Vector3[] = [];
    for (const stroke of STROKES) {
      stroke.forEach((point, index) => {
        joints.push(toWorld(point));
        const next = stroke[index + 1];
        if (!next) return;
        const a = toWorld(point);
        const b = toWorld(next);
        const direction = b.clone().sub(a);
        bars.push({
          position: a.clone().add(b).multiplyScalar(0.5),
          quaternion: new Quaternion().setFromUnitVectors(UP, direction.clone().normalize()),
          length: direction.length(),
        });
      });
    }
    return { bars, joints, radius: RADIUS * unit };
  }, []);

  const sphere = useMemo(() => new SphereGeometry(parts.radius, 24, 16), [parts.radius]);
  const underline = useMemo(
    () => new CylinderGeometry(parts.radius * 0.7, parts.radius * 0.7, 44 / 64, 16),
    [parts.radius],
  );

  useFrame((state) => {
    const mark = group.current;
    if (!mark) return;
    const scroll = window.scrollY / Math.max(window.innerHeight, 1);
    const fade = 1 - smoothstep(0.05, 0.55, scroll);
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    mark.visible = fade > 0.01;
    mark.rotation.y = Math.sin(t * 0.45) * 0.42;
    mark.rotation.x = Math.sin(t * 0.3) * 0.06;
    const base = compact ? 1.2 : 1.7;
    mark.scale.setScalar(base * fade);
    // Hangs in the upper part of the frame, above the name, and rides up as it fades.
    mark.position.set(0, viewport.height * (compact ? 0.27 : 0.255) + scroll * 1.2, 0);
  });

  return (
    <group ref={group}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[2, 3, 4]} intensity={2.2} color="#e8eff3" />
      <pointLight position={[-2.5, -1.2, 2]} intensity={14} color="#f2b544" distance={9} />
      <pointLight position={[2.5, 1.5, -1.5]} intensity={8} color="#5cd6bf" distance={9} />
      {parts.bars.map((bar, index) => (
        <mesh key={index} position={bar.position} quaternion={bar.quaternion}>
          <cylinderGeometry args={[parts.radius, parts.radius, bar.length, 24]} />
          <meshStandardMaterial
            color="#cfd9e1"
            metalness={0.92}
            roughness={0.28}
            emissive="#1b3340"
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
      {parts.joints.map((joint, index) => (
        <mesh key={`j${index}`} position={joint} geometry={sphere}>
          <meshStandardMaterial
            color="#cfd9e1"
            metalness={0.92}
            roughness={0.28}
            emissive="#1b3340"
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
      <mesh position={[0, -0.34, 0]} rotation={[0, 0, Math.PI / 2]} geometry={underline}>
        <meshBasicMaterial color="#f2b544" toneMapped={false} />
      </mesh>
    </group>
  );
}
