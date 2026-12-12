import { useEffect, useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import {
  ACESFilmicToneMapping,
  CanvasTexture,
  EquirectangularReflectionMapping,
  PMREMGenerator,
  SRGBColorSpace,
} from 'three';

/** Paints a small studio sky: soft boxes and a warm kicker, no network needed. */
function paintStudio(): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const c = canvas.getContext('2d');
  if (!c) return canvas;
  const sky = c.createLinearGradient(0, 0, 0, 256);
  sky.addColorStop(0, '#24465f');
  sky.addColorStop(0.5, '#0c1f31');
  sky.addColorStop(1, '#04101a');
  c.fillStyle = sky;
  c.fillRect(0, 0, 512, 256);
  const box = (x: number, y: number, w: number, h: number, color: string) => {
    const g = c.createRadialGradient(x, y, 0, x, y, Math.max(w, h));
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g;
    c.fillRect(x - w * 1.2, y - h * 1.6, w * 2.4, h * 3.2);
  };
  box(125, 80, 75, 30, 'rgba(255,240,215,1)');
  box(385, 95, 95, 25, 'rgba(160,215,240,0.9)');
  box(256, 30, 150, 15, 'rgba(255,255,255,0.85)');
  box(460, 170, 45, 20, 'rgba(242,181,68,0.9)');
  box(45, 165, 40, 18, 'rgba(120,190,220,0.6)');
  return canvas;
}

/**
 * Gives a scene filmic tone mapping and a generated reflection environment, so glossy and metal
 * materials have something to reflect. Label sprites should set toneMapped={false}.
 */
export function Studio({ exposure = 1.1 }: { exposure?: number }) {
  const gl = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);
  const env = useMemo(() => {
    const texture = new CanvasTexture(paintStudio());
    texture.mapping = EquirectangularReflectionMapping;
    texture.colorSpace = SRGBColorSpace;
    const pmrem = new PMREMGenerator(gl);
    const target = pmrem.fromEquirectangular(texture);
    texture.dispose();
    pmrem.dispose();
    return target;
  }, [gl]);

  useEffect(() => {
    const previous = { mapping: gl.toneMapping, exposure: gl.toneMappingExposure };
    gl.toneMapping = ACESFilmicToneMapping;
    gl.toneMappingExposure = exposure;
    scene.environment = env.texture;
    return () => {
      gl.toneMapping = previous.mapping;
      gl.toneMappingExposure = previous.exposure;
      scene.environment = null;
      env.dispose();
    };
  }, [gl, scene, env, exposure]);

  return null;
}
