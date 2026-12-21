import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { HAT_PROFILES } from '../data/hats';
import type { HatId } from '../types/portfolio';

interface SceneContentProps {
  hat: HatId;
  scrollProgress: number;
  isMobile: boolean;
}

/** Creates a crisp circular glow texture so Three.js points render round instead of square. */
function useCircleSpriteTexture(): THREE.CanvasTexture {
  const texture = useMemo(() => {
    const size = 64;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.38, 'rgba(255,255,255,0.85)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

/** Creates a sharp 0/1 binary glyph texture for floating binary particles around the globe. */
function useBinaryTexture(char: '0' | '1', color: string): THREE.CanvasTexture {
  const texture = useMemo(() => {
    const size = 64;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, size, size);
    ctx.font = 'bold 44px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
    ctx.fillStyle = color;
    ctx.fillText(char, size / 2, size / 2 + 2);
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, [char, color]);

  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

function BinaryOrbit({ accent, isMobile }: { accent: string; isMobile: boolean }) {
  const refZero = useRef<THREE.Points>(null);
  const refOne = useRef<THREE.Points>(null);
  const zeroTex = useBinaryTexture('0', accent);
  const oneTex = useBinaryTexture('1', '#E8F0FF');

  const { zeros, ones } = useMemo(() => {
    const countEach = isMobile ? 22 : 42;
    const makeCloud = () => {
      const arr = new Float32Array(countEach * 3);
      for (let i = 0; i < countEach; i += 1) {
        const r = 1.65 + Math.random() * 1.45;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        arr[i * 3 + 1] = r * Math.cos(phi);
        arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      }
      return arr;
    };
    return { zeros: makeCloud(), ones: makeCloud() };
  }, [isMobile]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (refZero.current) refZero.current.rotation.y += dt * 0.22;
    if (refOne.current) refOne.current.rotation.y -= dt * 0.17;
  });

  return (
    <>
      <points ref={refZero}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[zeros, 3]} />
        </bufferGeometry>
        <pointsMaterial
          map={zeroTex}
          size={0.22}
          transparent
          opacity={0.8}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
      <points ref={refOne}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[ones, 3]} />
        </bufferGeometry>
        <pointsMaterial
          map={oneTex}
          size={0.21}
          transparent
          opacity={0.68}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
    </>
  );
}

function CyberGlobe({ hat, scrollProgress, isMobile }: SceneContentProps) {
  const globeGroupRef = useRef<THREE.Group>(null);
  const outerWrapRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const accent = HAT_PROFILES[hat].accent;
  const dotTexture = useCircleSpriteTexture();

  const { nodePositions, linePositions } = useMemo(() => {
    const count = isMobile ? 34 : 58;
    const radius = 2.18;
    const pts: THREE.Vector3[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i += 1) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      pts.push(
        new THREE.Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius)
      );
    }

    const posArr = new Float32Array(count * 3);
    pts.forEach((p, i) => {
      posArr[i * 3] = p.x;
      posArr[i * 3 + 1] = p.y;
      posArr[i * 3 + 2] = p.z;
    });

    const segments: number[] = [];
    const maxDist = isMobile ? 1.18 : 1.08;
    for (let i = 0; i < pts.length; i += 1) {
      for (let j = i + 1; j < pts.length; j += 1) {
        if (pts[i].distanceTo(pts[j]) < maxDist) {
          segments.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }

    return {
      nodePositions: posArr,
      linePositions: new Float32Array(segments),
    };
  }, [isMobile]);

  const starPositions = useMemo(() => {
    const count = isMobile ? 60 : 120;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const spread = 11;
      arr[i * 3] = (Math.random() - 0.5) * spread;
      arr[i * 3 + 1] = (Math.random() - 0.5) * spread * 0.7;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1.5;
    }
    return arr;
  }, [isMobile]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const { x, y } = state.pointer;

    if (outerWrapRef.current) {
      const targetRotX = y * 0.16 + scrollProgress * 0.28;
      const targetRotZ = -x * 0.08;
      outerWrapRef.current.rotation.x = THREE.MathUtils.lerp(
        outerWrapRef.current.rotation.x,
        targetRotX,
        0.06
      );
      outerWrapRef.current.rotation.z = THREE.MathUtils.lerp(
        outerWrapRef.current.rotation.z,
        targetRotZ,
        0.06
      );
      outerWrapRef.current.position.y = THREE.MathUtils.lerp(
        outerWrapRef.current.position.y,
        -scrollProgress * 0.65,
        0.08
      );
    }

    if (globeGroupRef.current) {
      globeGroupRef.current.rotation.y += dt * 0.13;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.2;
      ringARef.current.rotation.x = Math.PI * 0.36 + y * 0.12;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= dt * 0.15;
      ringBRef.current.rotation.y = Math.PI * 0.24 + x * 0.14;
    }
  });

  return (
    <>
      <ambientLight intensity={0.55} />
      <pointLight position={[5, 4, 6]} intensity={1.7} color={accent} />

      {/* Subtle ambient dust particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[starPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          map={dotTexture}
          size={0.07}
          color="#b5b5b5"
          transparent
          opacity={0.4}
          depthWrite={false}
          sizeAttenuation
        />
      </points>

      <Float speed={1.35} rotationIntensity={0.08} floatIntensity={0.25}>
        <group
          ref={outerWrapRef}
          position={[isMobile ? 0 : 1.72, isMobile ? -0.35 : 0.05, 0]}
          scale={isMobile ? 0.72 : 1}
        >
          {/* Rotating wireframe globe + network + nodes (stays cleanly behind portrait cutout) */}
          <group ref={globeGroupRef}>
            <mesh>
              <icosahedronGeometry args={[2.02, 2]} />
              <meshBasicMaterial color={accent} wireframe transparent opacity={0.14} />
            </mesh>

            <lineSegments>
              <bufferGeometry>
                <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
              </bufferGeometry>
              <lineBasicMaterial color={accent} transparent opacity={0.34} />
            </lineSegments>

            <points>
              <bufferGeometry>
                <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
              </bufferGeometry>
              <pointsMaterial
                map={dotTexture}
                size={0.15}
                color="#f5f5f5"
                transparent
                opacity={0.92}
                depthWrite={false}
                sizeAttenuation
              />
            </points>
          </group>

          {/* Orbiting 0s and 1s binary cloud */}
          <BinaryOrbit accent={accent} isMobile={isMobile} />

          {/* Orbiting security rings */}
          <mesh ref={ringARef}>
            <torusGeometry args={[2.58, 0.015, 12, 96]} />
            <meshBasicMaterial color={accent} transparent opacity={0.65} />
          </mesh>
          <mesh ref={ringBRef}>
            <torusGeometry args={[2.9, 0.009, 10, 96]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.22} />
          </mesh>
        </group>
      </Float>
    </>
  );
}

interface HeroSceneProps {
  hat: HatId;
  active: boolean;
  scrollProgress: number;
  isMobile: boolean;
}

export default function HeroScene({ hat, active, scrollProgress, isMobile }: HeroSceneProps) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'demand'}
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6.2], fov: 44 }}
      gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
      aria-hidden="true"
    >
      <CyberGlobe hat={hat} scrollProgress={scrollProgress} isMobile={isMobile} />
    </Canvas>
  );
}
