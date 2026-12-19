import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function SpatialField({ reducedMotion }: { reducedMotion: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const { camera } = useThree();
  const scrollState = useRef({ progress: 0 });

  const { positions, colors } = useMemo(() => {
    const count = 220;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cRed = new THREE.Color('#ff2a3b');
    const cDeep = new THREE.Color('#a31515');
    const cSoft = new THREE.Color('#ffffff');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 26;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 24;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 18 - 4;

      const pick = Math.random();
      const c = pick < 0.55 ? cRed : pick < 0.85 ? cDeep : cSoft;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.2,
      onUpdate: (self) => {
        scrollState.current.progress = self.progress;
      },
    });
    return () => trigger.kill();
  }, [reducedMotion]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    const p = scrollState.current.progress;

    // Smooth camera drift through 3D space as user scrolls
    const targetY = -p * 4.5;
    const targetZ = 8 - Math.sin(p * Math.PI) * 1.8;
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.05);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.05);
    camera.rotation.x = THREE.MathUtils.lerp(camera.rotation.x, -p * 0.14, 0.05);

    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.018;
      pointsRef.current.position.y = p * 2.4;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.12 + p * 2.2;
      ring1Ref.current.rotation.y = t * 0.16;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * 0.14 + p * 3.0;
      ring2Ref.current.rotation.z = t * 0.08;
    }
  });

  return (
    <>
      <ambientLight intensity={0.25} />
      <pointLight position={[6, 5, 4]} intensity={1.8} color="#ff2a3b" distance={22} />
      <pointLight position={[-6, -4, 2]} intensity={0.9} color="#a31515" distance={20} />

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.075}
          vertexColors
          transparent
          opacity={0.72}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Subtle spatial wireframe rings pushed deep in Z-space so they never intersect foreground content */}
      <mesh ref={ring1Ref} position={[6.5, -2.0, -11]}>
        <torusGeometry args={[2.8, 0.01, 12, 72]} />
        <meshStandardMaterial
          color="#ff2a3b"
          emissive="#a31515"
          emissiveIntensity={0.4}
          transparent
          opacity={0.11}
          wireframe
        />
      </mesh>

      <mesh ref={ring2Ref} position={[-6.8, -5.0, -13]}>
        <octahedronGeometry args={[2.1, 0]} />
        <meshStandardMaterial
          color="#ff334b"
          emissive="#a31515"
          emissiveIntensity={0.3}
          transparent
          opacity={0.08}
          wireframe
        />
      </mesh>
    </>
  );
}

export function Ambient3DCanvas({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-[1]" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      >
        <SpatialField reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
