import { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import workWebImg from '../../assets/work-web.jpg';
import workUiuxImg from '../../assets/work-uiux.jpg';
import workVideoImg from '../../assets/work-video.jpg';
import workCinemaImg from '../../assets/work-cinema.jpg';
import type { WorkItem } from '../../data/portfolio';

const TEXTURE_MAP: Record<WorkItem['imageKey'], string> = {
  web: workWebImg,
  uiux: workUiuxImg,
  video: workVideoImg,
  cinema: workCinemaImg,
  creative: workUiuxImg,
};

interface CarouselCardProps {
  work: WorkItem;
  index: number;
  activeFloat: number;
  isMobile: boolean;
  isTablet: boolean;
  onSelect: (work: WorkItem) => void;
  onFocusIndex: (index: number) => void;
  onHoverChange: (work: WorkItem | null) => void;
  reducedMotion: boolean;
}

function CarouselCard({
  work,
  index,
  activeFloat,
  isMobile,
  isTablet,
  onSelect,
  onFocusIndex,
  onHoverChange,
  reducedMotion,
}: CarouselCardProps) {
  const groupRef = useRef<THREE.Group>(null);
  const frameMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const planeMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const [hovered, setHovered] = useState(false);

  const texture = useTexture(TEXTURE_MAP[work.imageKey]);

  useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
  }, [texture]);

  // Exact 3:4 (0.75) proportions matching source 864x1152 images with inner frame padding
  const frameW = isMobile ? 1.62 : isTablet ? 1.82 : 2.02;
  const frameH = frameW / 0.75;
  const pad = 0.12;
  const cardW = frameW - pad;
  const cardH = frameH - pad;
  const spacing = isMobile ? 2.45 : isTablet ? 2.85 : 3.25;

  const offset = index - activeFloat;
  const absOffset = Math.abs(offset);
  const isActive = absOffset < 0.42;

  useFrame(() => {
    if (!groupRef.current) return;

    // Exact center (x = 0, z = 0.6) when offset === 0; side previews curve back in Z
    const targetX = offset * spacing;
    const hoverZ = hovered && isActive && !reducedMotion ? 0.22 : 0;
    const targetZ = 0.65 - Math.min(3.6, absOffset * 1.35) + hoverZ;
    const targetScale =
      Math.max(0.58, 1.0 - absOffset * 0.24) *
      (hovered && isActive && !reducedMotion ? 1.035 : 1);
    const targetRotY = THREE.MathUtils.clamp(-offset * 0.34, -0.62, 0.62);

    const lerpFactor = reducedMotion ? 1 : 0.12;
    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      targetX,
      lerpFactor
    );
    groupRef.current.position.z = THREE.MathUtils.lerp(
      groupRef.current.position.z,
      targetZ,
      lerpFactor
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      lerpFactor
    );
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, lerpFactor)
    );

    // Smooth opacity & crimson rim brightness for active vs inactive cards
    const targetOpacity = isMobile
      ? Math.max(0, 1 - absOffset * 1.15)
      : Math.max(0.38, 1 - absOffset * 0.34);

    if (planeMatRef.current) {
      planeMatRef.current.opacity = THREE.MathUtils.lerp(
        planeMatRef.current.opacity,
        targetOpacity,
        lerpFactor
      );
    }
    if (frameMatRef.current) {
      frameMatRef.current.opacity = THREE.MathUtils.lerp(
        frameMatRef.current.opacity,
        targetOpacity,
        lerpFactor
      );
      const targetEmissive = isActive ? (hovered ? 0.55 : 0.28) : 0.06;
      frameMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        frameMatRef.current.emissiveIntensity,
        targetEmissive,
        lerpFactor
      );
    }
  });

  // Hide far-off cards on mobile to keep GPU load minimal
  if (isMobile && absOffset > 1.25) return null;

  return (
    <group
      ref={groupRef}
      position={[offset * spacing, 0, 0.65 - Math.min(3.6, absOffset * 1.35)]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        if (isActive) onHoverChange(work);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        onHoverChange(null);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        if (isActive) {
          onSelect(work);
        } else {
          onFocusIndex(index);
        }
      }}
    >
      {/* Physical 3D Red-Bordered Frame Backing with Clean Inner Matte */}
      <mesh position={[0, 0, -0.04]}>
        <boxGeometry args={[frameW, frameH, 0.06]} />
        <meshStandardMaterial
          ref={frameMatRef}
          color={isActive ? '#22090f' : '#110d14'}
          metalness={0.62}
          roughness={0.3}
          emissive="#ff2a3b"
          emissiveIntensity={isActive ? 0.28 : 0.06}
          transparent
          opacity={1}
        />
      </mesh>

      {/* Dark Inner Matte so image never touches the red frame edge */}
      <mesh position={[0, 0, -0.005]}>
        <planeGeometry args={[cardW + 0.04, cardH + 0.04]} />
        <meshBasicMaterial color="#070609" />
      </mesh>

      {/* Unobstructed, Unstretched 3:4 Textured 3D Project Plane */}
      <mesh position={[0, 0, 0.006]}>
        <planeGeometry args={[cardW, cardH]} />
        <meshStandardMaterial
          ref={planeMatRef}
          map={texture}
          roughness={0.36}
          metalness={0.08}
          transparent
          opacity={1}
        />
      </mesh>
    </group>
  );
}

function CenteredCarouselScene({
  works,
  activeFloat,
  onSelect,
  onFocusIndex,
  onHoverChange,
  reducedMotion,
}: {
  works: WorkItem[];
  activeFloat: number;
  onSelect: (work: WorkItem) => void;
  onFocusIndex: (index: number) => void;
  onHoverChange: (work: WorkItem | null) => void;
  reducedMotion: boolean;
}) {
  const { size, pointer, camera } = useThree();
  const isMobile = size.width < 768;
  const isTablet = size.width >= 768 && size.width < 1024;

  useFrame(() => {
    const baseZ = isMobile ? 5.1 : isTablet ? 5.55 : 5.95;
    const parallaxX = reducedMotion || isMobile ? 0 : pointer.x * 0.18;
    const parallaxY = reducedMotion || isMobile ? 0 : pointer.y * 0.1;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, parallaxX, 0.06);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0.05 + parallaxY, 0.06);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, baseZ, 0.06);
    camera.lookAt(0, 0, 0.5);
  });

  return (
    <group>
      {/* Subtle depth floor accent well below the centered cards */}
      {!isMobile && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.65, -0.5]}>
          <ringGeometry args={[2.2, 2.24, 96]} />
          <meshBasicMaterial color="#ff2a3b" transparent opacity={0.22} />
        </mesh>
      )}

      {works.map((work, index) => (
        <CarouselCard
          key={work.id}
          work={work}
          index={index}
          activeFloat={activeFloat}
          isMobile={isMobile}
          isTablet={isTablet}
          onSelect={onSelect}
          onFocusIndex={onFocusIndex}
          onHoverChange={onHoverChange}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  );
}

export function WorksGallery3D({
  works,
  activeFloat,
  onSelect,
  onFocusIndex,
  onHoverChange,
  reducedMotion,
}: {
  works: WorkItem[];
  activeFloat: number;
  onSelect: (work: WorkItem) => void;
  onFocusIndex: (index: number) => void;
  onHoverChange: (work: WorkItem | null) => void;
  reducedMotion: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.05, 6.1], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.85} />
      <spotLight position={[0, 4, 7]} angle={0.55} penumbra={0.85} intensity={2.6} color="#ffffff" />
      <pointLight position={[0, 0.4, 5.5]} intensity={1.6} color="#ff2a3b" distance={14} />
      <pointLight position={[-4, -2, 2]} intensity={0.75} color="#a31515" distance={12} />

      <Suspense fallback={null}>
        <CenteredCarouselScene
          works={works}
          activeFloat={activeFloat}
          onSelect={onSelect}
          onFocusIndex={onFocusIndex}
          onHoverChange={onHoverChange}
          reducedMotion={reducedMotion}
        />
      </Suspense>
    </Canvas>
  );
}
