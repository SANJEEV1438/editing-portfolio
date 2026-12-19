import { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import portraitImg from '../../assets/portrait.jpg';

interface ShardSpec {
  id: number;
  pos: [number, number, number];
  size: [number, number, number];
  rotZ: number;
  rotY: number;
  speed: number;
}

const SHARDS: ShardSpec[] = [
  // Left-flank glass shards framing the portrait without crossing facial features
  { id: 1, pos: [-1.72, 0.12, 0.35], size: [0.46, 3.85, 0.05], rotZ: -0.24, rotY: 0.16, speed: 0.8 },
  { id: 2, pos: [-1.24, -0.06, 0.62], size: [0.42, 4.05, 0.05], rotZ: -0.24, rotY: -0.1, speed: 1.05 },
  // Right-flank glass shards for subtle 3D depth & rim reflection
  { id: 3, pos: [1.85, 0.08, 0.55], size: [0.44, 3.9, 0.05], rotZ: -0.24, rotY: -0.12, speed: 0.95 },
  { id: 4, pos: [2.3, -0.08, 0.32], size: [0.48, 3.7, 0.05], rotZ: -0.24, rotY: 0.14, speed: 0.78 },
];

function GlassShard({
  spec,
  reducedMotion,
}: {
  spec: ShardSpec;
  reducedMotion: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [impulse, setImpulse] = useState(0);

  useFrame((state) => {
    if (!meshRef.current || reducedMotion) return;
    const t = state.clock.elapsedTime;
    const targetZ = spec.pos[2] + (hovered ? 0.32 : 0) + impulse * 0.25;
    const targetRotY = spec.rotY + Math.sin(t * spec.speed + spec.id) * 0.05 + (hovered ? 0.16 : 0);

    meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, targetZ, 0.08);
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetRotY, 0.08);
    if (impulse > 0.001) {
      setImpulse((v) => v * 0.92);
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={spec.pos}
      rotation={[0, spec.rotY, spec.rotZ]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        setImpulse(1);
      }}
    >
      <boxGeometry args={spec.size} />
      <meshPhysicalMaterial
        color={hovered ? '#ffe4e8' : '#ffffff'}
        transparent
        opacity={hovered ? 0.16 : 0.09}
        roughness={0.08}
        metalness={0.12}
        clearcoat={1}
        clearcoatRoughness={0.08}
        reflectivity={0.9}
        emissive="#ff2a3b"
        emissiveIntensity={hovered ? 0.18 : 0.03}
      />
    </mesh>
  );
}

function HeroComposition({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const texture = useTexture(portraitImg);
  const { size, pointer, camera } = useThree();
  const isMobile = size.width < 768;

  useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
  }, [texture]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;

    // Subtle camera parallax driven by pointer
    const targetCamX = pointer.x * 0.35;
    const targetCamY = pointer.y * 0.22;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.045);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.045);
    camera.lookAt(0, 0, 0);

    if (groupRef.current) {
      const baseRotY = isMobile ? 0 : -0.14;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        baseRotY + pointer.x * 0.16,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.1 + Math.sin(t * 0.5) * 0.02,
        0.05
      );
    }
  });

  const groupPos: [number, number, number] = isMobile ? [0, 0.85, -1.1] : [1.45, 0, 0];
  const groupScale = isMobile ? 0.68 : 1;

  return (
    <group ref={groupRef} position={groupPos} scale={groupScale}>
      {/* Studio Portrait Plane in 3D space — unobstructed focal point */}
      <mesh position={[0.25, 0.02, -0.15]}>
        <planeGeometry args={[3.35, 4.4]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.48}
          metalness={0.04}
        />
      </mesh>

      {/* Subtle Crimson Rim Halo Ring behind portrait */}
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.28} enabled={!reducedMotion}>
        <mesh position={[0.25, 0.08, -0.58]} rotation={[0.15, -0.25, 0]}>
          <torusGeometry args={[2.15, 0.018, 16, 100]} />
          <meshStandardMaterial
            color="#ff2a3b"
            emissive="#a31515"
            emissiveIntensity={0.95}
            roughness={0.25}
          />
        </mesh>
      </Float>

      {/* 4 Edge-Framing 3D Diagonal Glass Shards (face remains clear) */}
      {SHARDS.map((shard) => (
        <GlassShard key={shard.id} spec={shard} reducedMotion={reducedMotion} />
      ))}

      {/* Floating 3D Geometric Accent */}
      <Float speed={2} rotationIntensity={0.6} floatIntensity={0.5} enabled={!reducedMotion}>
        <mesh position={[-1.4, 1.55, 0.6]} rotation={[0.5, 0.4, 0]}>
          <octahedronGeometry args={[0.18, 0]} />
          <meshPhysicalMaterial
            color="#ff334b"
            metalness={0.7}
            roughness={0.2}
            emissive="#a31515"
            emissiveIntensity={0.5}
          />
        </mesh>
      </Float>
    </group>
  );
}

export function HeroScene3D({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.8], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.95} />
      <spotLight
        position={[2.5, 4.5, 6.5]}
        angle={0.55}
        penumbra={0.9}
        intensity={3.2}
        color="#fff8f5"
      />
      <pointLight position={[3.6, 0.8, 1.8]} intensity={1.15} color="#ff2a3b" distance={10} />
      <pointLight position={[-1.8, -1.2, 3.0]} intensity={0.65} color="#a31515" distance={9} />

      <Suspense fallback={null}>
        <HeroComposition reducedMotion={reducedMotion} />
      </Suspense>
    </Canvas>
  );
}
