import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { ErrorBoundary } from "../ui/ErrorBoundary";

function OrbitalRing({ radius, tube = 0.018, color, rotationSpeed, initialRotation, nodeCount = 2 }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.z = t * rotationSpeed[2];
    groupRef.current.rotation.x = initialRotation[0] + Math.sin(t * 0.4) * 0.12;
    groupRef.current.rotation.y = initialRotation[1] + t * rotationSpeed[1];
  });

  const nodes = useMemo(() => {
    return Array.from({ length: nodeCount }, (_, idx) => {
      const angle = (idx / nodeCount) * Math.PI * 2;
      return [Math.cos(angle) * radius, Math.sin(angle) * radius, 0];
    });
  }, [radius, nodeCount]);

  return (
    <group ref={groupRef} rotation={initialRotation}>
      <mesh>
        <torusGeometry args={[radius, tube, 16, 120]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.85}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.78}
        />
      </mesh>
      {nodes.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.095, 20, 20]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive={color}
            emissiveIntensity={2.0}
            roughness={0.1}
          />
        </mesh>
      ))}
    </group>
  );
}

function CoreArtifact({ isDark }) {
  const groupRef = useRef();
  const wireRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    // Smooth pointer parallax
    const targetX = state.pointer.x * 0.55;
    const targetY = state.pointer.y * 0.4;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      t * 0.18 + targetX,
      0.06
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      Math.sin(t * 0.35) * 0.18 - targetY,
      0.06
    );
    if (wireRef.current) {
      wireRef.current.rotation.y = -t * 0.25;
      wireRef.current.rotation.z = t * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Iridescent Distorted Sphere/Icosahedron */}
      <Float speed={2.2} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh scale={1.38}>
          <icosahedronGeometry args={[1, 4]} />
          <MeshDistortMaterial
            color={isDark ? "#4f46e5" : "#3b82f6"}
            emissive={isDark ? "#1d4ed8" : "#60a5fa"}
            emissiveIntensity={isDark ? 0.45 : 0.2}
            roughness={0.16}
            metalness={0.85}
            distort={0.34}
            speed={2.1}
          />
        </mesh>

        {/* Outer Wireframe Geometric Shell */}
        <mesh ref={wireRef} scale={1.72}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial
            color={isDark ? "#38bdf8" : "#4f46e5"}
            wireframe
            transparent
            opacity={isDark ? 0.32 : 0.22}
          />
        </mesh>
      </Float>

      {/* Orbital Rings with Glowing Nodes */}
      <OrbitalRing
        radius={2.35}
        tube={0.016}
        color="#38bdf8"
        initialRotation={[1.15, 0.3, 0]}
        rotationSpeed={[0, 0.14, 0.32]}
        nodeCount={3}
      />
      <OrbitalRing
        radius={2.78}
        tube={0.014}
        color="#a78bfa"
        initialRotation={[0.55, -0.7, 0.4]}
        rotationSpeed={[0, -0.1, -0.24]}
        nodeCount={2}
      />
      <OrbitalRing
        radius={3.15}
        tube={0.01}
        color="#e879f9"
        initialRotation={[-0.9, 0.5, 0.2]}
        rotationSpeed={[0, 0.08, 0.18]}
        nodeCount={2}
      />

      {/* Floating Satellite Polyhedra */}
      <Float speed={3.2} rotationIntensity={1.6} floatIntensity={1.4}>
        <mesh position={[-2.9, 1.55, -0.8]} scale={0.32}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0ea5e9"
            emissiveIntensity={0.6}
            roughness={0.2}
            metalness={0.9}
          />
        </mesh>
      </Float>

      <Float speed={2.6} rotationIntensity={1.4} floatIntensity={1.1}>
        <mesh position={[2.8, -1.3, 0.6]} scale={0.26}>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#c084fc"
            emissive="#a855f7"
            emissiveIntensity={0.6}
            roughness={0.25}
            metalness={0.85}
          />
        </mesh>
      </Float>

      <Float speed={2.8} rotationIntensity={1.2} floatIntensity={1.2}>
        <mesh position={[2.3, 2.0, -1.2]} scale={0.2}>
          <torusGeometry args={[1, 0.35, 16, 48]} />
          <meshStandardMaterial
            color="#2dd4bf"
            emissive="#14b8a6"
            emissiveIntensity={0.65}
            roughness={0.2}
            metalness={0.85}
          />
        </mesh>
      </Float>
    </group>
  );
}

function AmbientParticles({ isDark }) {
  const pointsRef = useRef();
  const count = 420;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.03 + state.pointer.x * 0.08;
    pointsRef.current.rotation.x = Math.sin(t * 0.04) * 0.06 - state.pointer.y * 0.06;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color={isDark ? "#7dd3fc" : "#4f46e5"}
        transparent
        opacity={isDark ? 0.65 : 0.4}
        sizeAttenuation
      />
    </points>
  );
}

function CSSFallbackOrb() {
  return (
    <div className="w-full h-full flex items-center justify-center relative pointer-events-none">
      <div className="relative w-64 h-64 sm:w-80 sm:h-80 animate-float-slow">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-sky-500/40 via-indigo-500/40 to-fuchsia-500/40 blur-2xl" />
        <div className="absolute inset-6 rounded-full border border-sky-400/50 animate-spin-slow" />
        <div
          className="absolute inset-12 rounded-full border border-indigo-400/50 animate-spin-slow"
          style={{ animationDirection: "reverse", animationDuration: "18s" }}
        />
        <div className="absolute inset-16 rounded-full bg-gradient-to-tr from-sky-500 via-indigo-600 to-purple-500 shadow-2xl shadow-indigo-500/50" />
      </div>
    </div>
  );
}

export default function HeroScene3D({ isDark = true }) {
  return (
    <div className="w-full h-full relative">
      <ErrorBoundary fallback={<CSSFallbackOrb />}>
        <Canvas
          camera={{ position: [0, 0, 8.2], fov: 42 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          className="w-full h-full"
        >
          <ambientLight intensity={isDark ? 0.45 : 0.7} />
          <directionalLight position={[6, 6, 5]} intensity={1.6} color="#38bdf8" />
          <directionalLight position={[-6, -4, -3]} intensity={1.2} color="#c084fc" />
          <pointLight position={[0, 0, 4]} intensity={1.2} color="#818cf8" distance={10} />

          <CoreArtifact isDark={isDark} />
          <AmbientParticles isDark={isDark} />
          <Sparkles
            count={65}
            scale={7}
            size={2}
            speed={0.45}
            opacity={isDark ? 0.55 : 0.35}
            color="#38bdf8"
          />
        </Canvas>
      </ErrorBoundary>
    </div>
  );
}
