import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { CircleGeometry, Color, MeshPhysicalMaterial, Object3D, type Group, type InstancedMesh } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { fontsReady, makeLabel, type Label } from '../kit/labels';
import { SceneFrame } from '../kit/SceneFrame';
import { Studio } from '../kit/Studio';
import { css } from '../kit/theme';
import { useDragRotation } from '../kit/useDragRotation';
import { useFitCamera } from '../kit/useFitCamera';
import { useMotionFactor } from '../kit/useMotion';

export interface TowerData {
  id: string;
  label: string;
  /** Number as shown to the reader, already formatted for the locale. */
  value: string;
  /** The raw number: the block is built from exactly this many cubes. */
  count: number;
  accent: string;
}

interface StatTowersProps {
  towers: TowerData[];
  /** Id of a block to light up, e.g. after "how many projects?". */
  highlight?: string | null;
}

const CELL = 0.26;
const GAP = 0.8;

interface Block {
  cols: number;
  layers: number;
  width: number;
  x: number;
  positions: [number, number, number][];
}

/** One cube per unit, stacked in layers on a square footprint that grows with the count. */
function layout(towers: TowerData[]): { blocks: Block[]; total: number } {
  const sized = towers.map((tower) => {
    const cols = Math.min(7, Math.max(2, Math.ceil(Math.sqrt(tower.count / 5))));
    const per = cols * cols;
    const positions: [number, number, number][] = [];
    for (let n = 0; n < tower.count; n += 1) {
      const layer = Math.floor(n / per);
      const r = n % per;
      positions.push([
        ((r % cols) - (cols - 1) / 2) * CELL,
        layer * CELL + CELL / 2,
        (Math.floor(r / cols) - (cols - 1) / 2) * CELL,
      ]);
    }
    return { cols, layers: Math.ceil(tower.count / per), width: cols * CELL, positions };
  });
  const total = sized.reduce((sum, b) => sum + b.width, 0) + GAP * (sized.length - 1);
  let cursor = -total / 2;
  const blocks = sized.map((b) => {
    const x = cursor + b.width / 2;
    cursor += b.width + GAP;
    return { ...b, x };
  });
  return { blocks, total };
}

interface TowerLabels {
  name: Label;
  value: Label;
}

function Towers({ towers, highlight = null }: StatTowersProps) {
  const motion = useMotionFactor();
  const { step } = useDragRotation({ autoSpeed: 0.07 * motion, maxPitch: 0.2 });
  const group = useRef<Group>(null);
  const meshes = useRef<(InstancedMesh | null)[]>([]);
  const blockGroups = useRef<(Group | null)[]>([]);
  const born = useRef(0);
  const dummy = useMemo(() => new Object3D(), []);
  const [labels, setLabels] = useState<TowerLabels[] | null>(null);
  const [pointer, setPointer] = useState<number | null>(null);
  const pointedAt = highlight === null ? -1 : towers.findIndex((tower) => tower.id === highlight);
  const hovered = pointer ?? (pointedAt >= 0 ? pointedAt : null);

  const { blocks, total } = useMemo(() => layout(towers), [towers]);
  useFitCamera(Math.max(8, total * 1.12), 1.9);

  useEffect(() => {
    let live = true;
    void fontsReady(towers.map((tower) => tower.label + tower.value).join(' ')).then(() => {
      if (!live) return;
      setLabels(
        towers.map((tower) => ({
          name: makeLabel(tower.label, { size: 48, weight: 500, color: css.mist }),
          value: makeLabel(tower.value, { size: 84, weight: 650, color: css.snow }),
        })),
      );
    });
    return () => {
      live = false;
    };
  }, [towers]);

  const cube = useMemo(() => new RoundedBoxGeometry(CELL - 0.045, CELL - 0.045, CELL - 0.045, 3, 0.03), []);
  const floor = useMemo(() => new CircleGeometry(1, 96), []);
  const materials = useMemo(
    () =>
      towers.map(
        (tower) =>
          new MeshPhysicalMaterial({
            color: new Color(tower.accent),
            emissive: new Color(tower.accent),
            emissiveIntensity: 0.08,
            metalness: 0.4,
            roughness: 0.22,
            clearcoat: 1,
            clearcoatRoughness: 0.1,
            envMapIntensity: 1.3,
          }),
      ),
    [towers],
  );
  useEffect(
    () => () => {
      cube.dispose();
      floor.dispose();
      materials.forEach((material) => material.dispose());
    },
    [cube, floor, materials],
  );

  const topLabels = useRef<(Group | null)[]>([]);

  useFrame(({ clock }, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const s = step(delta, false);
    // Drag turns the skyline; at rest it settles into a three-quarter view with a slow sway.
    if (!s.dragging && Math.abs(s.velocity) < 0.05) s.yaw *= Math.pow(0.5, delta);
    const sway = Math.sin(clock.elapsedTime * 0.4) * 0.14 * motion;
    if (group.current) group.current.rotation.set(0.42 + s.pitch, -0.35 + s.yaw + sway, 0);

    born.current += delta;
    blocks.forEach((block, i) => {
      const mesh = meshes.current[i];
      if (!mesh) return;
      // Cubes drop in one after another, spinning into place.
      block.positions.forEach((p, n) => {
        const t = motion === 0 ? 1 : Math.min(1, Math.max(0, (born.current - i * 0.14 - n * 0.016) / 0.55));
        const e = 1 - Math.pow(1 - t, 3);
        dummy.position.set(p[0], p[1] + (1 - e) * 0.9, p[2]);
        dummy.scale.setScalar(Math.max(e, 0.001));
        dummy.rotation.y = (1 - e) * 1.2;
        dummy.updateMatrix();
        mesh.setMatrixAt(n, dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
      const material = materials[i];
      if (material)
        material.emissiveIntensity +=
          ((hovered === i ? 0.55 : 0.08) - material.emissiveIntensity) * Math.min(1, delta * 10);
      const lift = blockGroups.current[i];
      if (lift) lift.position.y += ((hovered === i ? 0.12 : 0) - lift.position.y) * Math.min(1, delta * 10);
      const top = topLabels.current[i];
      if (top) top.visible = born.current > i * 0.14 + 0.5 || motion === 0;
    });
  });

  if (!labels) return null;

  const radius = total / 2 + 0.45;

  return (
    <group ref={group} position={[0, -0.7, 0]}>
      {towers.map((tower, i) => {
        const block = blocks[i];
        const label = labels[i];
        const material = materials[i];
        if (!block || !label || !material) return null;
        const topY = block.layers * CELL;
        return (
          <group key={tower.id} position={[block.x, 0, 0]}>
            <group
              ref={(g) => {
                blockGroups.current[i] = g;
              }}
            >
              <instancedMesh
                ref={(mesh) => {
                  meshes.current[i] = mesh;
                }}
                args={[cube, material, tower.count]}
                onPointerOver={(event) => {
                  event.stopPropagation();
                  setPointer(i);
                }}
                onPointerOut={() => setPointer((current) => (current === i ? null : current))}
              />
              <group
                ref={(g) => {
                  topLabels.current[i] = g;
                }}
                position={[0, topY + 0.42, 0]}
              >
                <sprite scale={[0.62 * label.value.aspect, 0.62, 1]}>
                  <spriteMaterial map={label.value.texture} transparent depthWrite={false} toneMapped={false} />
                </sprite>
              </group>
            </group>
            {/* Names alternate between two rows so neighbours never run into each other. */}
            <sprite
              position={[0, i % 2 === 0 ? -0.1 : -0.5, block.width / 2 + 0.45]}
              scale={[0.34 * label.name.aspect, 0.34, 1]}
            >
              <spriteMaterial
                map={label.name.texture}
                transparent
                depthWrite={false}
                depthTest={false}
                toneMapped={false}
                color={hovered === i ? css.saffron : css.mist}
              />
            </sprite>
          </group>
        );
      })}
      <mesh geometry={floor} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} scale={radius} renderOrder={-1}>
        <meshPhysicalMaterial
          color="#0a1a29"
          metalness={0.6}
          roughness={0.35}
          transparent
          opacity={0.6}
          depthWrite={false}
          envMapIntensity={0.8}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <ringGeometry args={[radius - 0.03, radius, 128]} />
        <meshBasicMaterial color={css.teal} transparent opacity={0.4} toneMapped={false} />
      </mesh>
    </group>
  );
}

export default function StatTowers(props: StatTowersProps) {
  return (
    <SceneFrame fov={36} position={[0, 0, 10.8]}>
      <Studio />
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 6, 5]} intensity={2.2} color="#fff0dd" />
      <directionalLight position={[-5, 2, -2]} intensity={1.2} color="#9fd6f0" />
      <Towers {...props} />
    </SceneFrame>
  );
}
