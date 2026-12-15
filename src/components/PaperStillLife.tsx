import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';

const ArchitecturalSculpture: React.FC<{ mousePos: { x: number; y: number }; isHovered: boolean }> = ({
  mousePos,
  isHovered,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const wireframeRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const satelliteGroupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const speedMult = isHovered ? 1.85 : 1.0;

    if (groupRef.current) {
      const targetRotY = mousePos.x * 0.25;
      const targetRotX = -mousePos.y * 0.18;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.06);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.06);
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.35 * speedMult;
      coreRef.current.rotation.x = Math.sin(t * 0.5) * 0.18;
    }

    if (wireframeRef.current) {
      wireframeRef.current.rotation.y -= delta * 0.22 * speedMult;
      wireframeRef.current.rotation.z += delta * 0.12 * speedMult;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.28 * speedMult;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.2 * speedMult;
    }

    if (satelliteGroupRef.current) {
      satelliteGroupRef.current.rotation.y += delta * 0.45 * speedMult;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.05, 0]}>
      <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.45}>
        {/* 1. Primary Sculptural Core: Faceted Antique White Icosahedron */}
        <mesh ref={coreRef} castShadow receiveShadow>
          <icosahedronGeometry args={[0.88, 0]} />
          <meshStandardMaterial
            color="#f0e6d5"
            roughness={0.35}
            metalness={0.08}
            flatShading={true}
          />
        </mesh>

        {/* 2. Inner Architectural Obsidian Wireframe Cage */}
        <mesh ref={wireframeRef} scale={1.16}>
          <icosahedronGeometry args={[0.88, 1]} />
          <meshStandardMaterial
            color="#181715"
            wireframe
            transparent
            opacity={0.18}
          />
        </mesh>

        {/* 3. Outer Precision Gyroscope Ring (Terracotta Copper #B55436) */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3.2, 0.35, 0]}>
          <torusGeometry args={[1.38, 0.024, 16, 96]} />
          <meshStandardMaterial color="#B55436" roughness={0.28} metalness={0.72} />
        </mesh>

        {/* 4. Secondary Counter-Orbit Ring (Obsidian Ink #181715) */}
        <mesh ref={ring2Ref} rotation={[-Math.PI / 2.6, -0.45, 0.3]}>
          <torusGeometry args={[1.62, 0.014, 12, 96]} />
          <meshStandardMaterial color="#181715" roughness={0.4} metalness={0.6} />
        </mesh>

        {/* 5. Orbiting Geometric Nodes */}
        <group ref={satelliteGroupRef}>
          {/* Terracotta Sphere Node */}
          <mesh position={[1.38, 0.24, 0]}>
            <sphereGeometry args={[0.085, 24, 24]} />
            <meshStandardMaterial color="#B55436" roughness={0.2} metalness={0.5} />
          </mesh>

          {/* Dust Grey Architectural Cube */}
          <mesh position={[-1.45, -0.25, 0.45]} rotation={[0.5, 0.7, 0.2]}>
            <boxGeometry args={[0.16, 0.16, 0.16]} />
            <meshStandardMaterial color="#e2ddd5" roughness={0.45} metalness={0.15} />
          </mesh>

          {/* Soft Linen Octahedron */}
          <mesh position={[0.4, 0.95, -1.1]} rotation={[0.2, 0.4, 0.8]}>
            <octahedronGeometry args={[0.13, 0]} />
            <meshStandardMaterial color="#181715" roughness={0.3} metalness={0.7} />
          </mesh>
        </group>
      </Float>

      {/* Subtle Soft Linen Architectural Plinth Disc */}
      <mesh position={[0, -1.28, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[1.85, 64]} />
        <meshStandardMaterial color="#e7e0d5" roughness={0.9} metalness={0.0} transparent opacity={0.55} />
      </mesh>

      {/* Soft Contact Shadows grounded on the pedestal */}
      <ContactShadows
        position={[0, -1.26, 0]}
        opacity={0.28}
        blur={2.8}
        far={4}
        resolution={512}
        color="#181715"
      />
    </group>
  );
};

export const PaperStillLifeFallback: React.FC = () => {
  return (
    <div className="relative w-full aspect-square max-w-[420px] mx-auto flex items-center justify-center p-8 bg-[#f0e6d5] border border-[#e2ddd5] rounded-[20px] shadow-page">
      <svg
        viewBox="0 0 360 360"
        className="w-full h-auto"
        aria-label="Interactive 3D geometric architecture sculpture."
      >
        <ellipse cx="180" cy="295" rx="105" ry="16" fill="#181715" fillOpacity="0.08" />
        <ellipse cx="180" cy="180" rx="135" ry="52" transform="rotate(-24 180 180)" fill="none" stroke="#181715" strokeWidth="1.5" strokeOpacity="0.65" />
        <ellipse cx="180" cy="180" rx="115" ry="44" transform="rotate(28 180 180)" fill="none" stroke="#B55436" strokeWidth="2.5" />
        <polygon points="180,82 112,175 180,252" fill="#f3eee3" stroke="#e2ddd5" strokeWidth="1.5" />
        <polygon points="180,82 180,252 248,175" fill="#e7e0d5" stroke="#e2ddd5" strokeWidth="1.5" />
        <polygon points="180,82 248,175 215,130" fill="#f0e6d5" stroke="#e2ddd5" strokeWidth="1.5" />
        <circle cx="282" cy="130" r="10" fill="#B55436" />
        <rect x="75" y="212" width="18" height="18" rx="3" transform="rotate(20 75 212)" fill="#181715" />
      </svg>
    </div>
  );
};

export const PaperStillLife: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const checkPrefs = () => {
      setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    };
    checkPrefs();

    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setHasWebGL(false);
    } catch {
      setHasWebGL(false);
    }

    const handlePointerMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
    };
  }, []);

  if (reducedMotion || !hasWebGL) {
    return <PaperStillLifeFallback />;
  }

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full aspect-square max-w-[460px] mx-auto select-none rounded-[24px] bg-gradient-to-br from-[#f0e6d5]/70 via-[#f3eee3]/40 to-[#e7e0d5]/70 border border-[#e2ddd5] shadow-page overflow-hidden cursor-grab active:cursor-grabbing"
      aria-hidden="true"
    >
      {/* Subtle coordinate badge inside 3D stage */}
      <div className="absolute top-4 left-4 z-10 pointer-events-none flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#f3eee3]/85 border border-[#e2ddd5] backdrop-blur-xs">
        <span className="w-1.5 h-1.5 rounded-full bg-[#B55436]" />
        <span className="font-mono text-[10px] tracking-wider uppercase text-[#656159]">
          Interactive 3D · Move Cursor
        </span>
      </div>

      <Canvas
        camera={{ position: [0, 0.55, 5.2], fov: 36 }}
        dpr={[1, 1.85]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <directionalLight position={[4, 5, 4]} intensity={2.4} color="#FFF6E8" />
        <pointLight position={[-4, 2, 3]} intensity={1.1} color="#e7e0d5" />
        <directionalLight position={[-2, -3, -4]} intensity={0.9} color="#B55436" />
        <ambientLight intensity={0.55} />

        <Suspense fallback={null}>
          <ArchitecturalSculpture mousePos={mousePos} isHovered={isHovered} />
        </Suspense>
      </Canvas>

      <span className="sr-only">
        Interactive 3D architectural sculpture with levitating faceted polyhedron, orbital gyroscope rings, and geometric nodes.
      </span>
    </div>
  );
};
