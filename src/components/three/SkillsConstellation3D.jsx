import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { ErrorBoundary } from "../ui/ErrorBoundary";

function fibonacciSpherePositions(count, radius) {
  const positions = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = count === 1 ? 0 : 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    positions.push(
      new THREE.Vector3(
        Math.cos(theta) * r * radius,
        y * radius,
        Math.sin(theta) * r * radius
      )
    );
  }
  return positions;
}

function TechCloud({ items, onSelect, selectedId, isDark }) {
  const groupRef = useRef();
  const [hoveredId, setHoveredId] = useState(null);

  const nodes = useMemo(() => {
    const safeItems = items.slice(0, 32);
    const pts = fibonacciSpherePositions(safeItems.length || 1, 3.05);
    return safeItems.map((item, idx) => ({
      item,
      position: pts[idx],
    }));
  }, [items]);

  // Subtle connecting lines between nearby nodes
  const lineGeometry = useMemo(() => {
    const vertices = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].position.distanceTo(nodes[j].position) < 2.25) {
          vertices.push(
            nodes[i].position.x,
            nodes[i].position.y,
            nodes[i].position.z,
            nodes[j].position.x,
            nodes[j].position.y,
            nodes[j].position.z
          );
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
    return geo;
  }, [nodes]);

  useFrame((_, delta) => {
    if (groupRef.current && !hoveredId) {
      groupRef.current.rotation.y += delta * 0.12;
      groupRef.current.rotation.x += delta * 0.02;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central wireframe sphere */}
      <mesh>
        <sphereGeometry args={[2.1, 20, 20]} />
        <meshBasicMaterial
          color={isDark ? "#38bdf8" : "#6366f1"}
          wireframe
          transparent
          opacity={isDark ? 0.08 : 0.06}
        />
      </mesh>

      {/* Constellation edges */}
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial
          color={isDark ? "#6366f1" : "#4f46e5"}
          transparent
          opacity={isDark ? 0.28 : 0.18}
        />
      </lineSegments>

      {/* Interactive Tech Nodes */}
      {nodes.map(({ item, position }, idx) => {
        const id = item._id || item.name || idx;
        const isActive = hoveredId === id || selectedId === id;
        return (
          <group key={id} position={[position.x, position.y, position.z]}>
            <mesh
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredId(id);
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                setHoveredId(null);
                document.body.style.cursor = "auto";
              }}
              onClick={() => onSelect?.(item)}
              scale={isActive ? 1.7 : 1}
            >
              <sphereGeometry args={[0.1, 16, 16]} />
              <meshStandardMaterial
                color={item.color || "#38bdf8"}
                emissive={item.color || "#38bdf8"}
                emissiveIntensity={isActive ? 1.8 : 0.8}
                roughness={0.2}
              />
            </mesh>

            <Html
              center
              distanceFactor={10}
              style={{ pointerEvents: "auto" }}
            >
              <button
                type="button"
                onMouseEnter={() => setHoveredId(id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onSelect?.(item)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-mono-tech font-medium whitespace-nowrap border backdrop-blur-md transition-all duration-200 select-none ${
                  isActive
                    ? "scale-110 bg-sky-500 text-white border-sky-300 shadow-lg shadow-sky-500/40"
                    : isDark
                    ? "bg-slate-950/80 text-slate-200 border-slate-700/80 hover:border-sky-400"
                    : "bg-white/90 text-slate-800 border-slate-300 hover:border-sky-500 shadow-sm"
                }`}
                style={{
                  boxShadow: isActive ? `0 0 18px ${item.color || "#38bdf8"}80` : undefined,
                }}
              >
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full mr-1.5 align-middle"
                  style={{ backgroundColor: item.color || "#38bdf8" }}
                />
                {item.name}
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

function ConstellationFallback({ items }) {
  return (
    <div className="w-full h-full flex flex-wrap items-center justify-center gap-2.5 p-6">
      {items.map((item) => (
        <span
          key={item._id || item.name}
          className="px-3.5 py-1.5 rounded-full text-xs font-mono-tech border border-slate-700/60 bg-slate-900/60 text-slate-200"
        >
          {item.name}
        </span>
      ))}
    </div>
  );
}

export default function SkillsConstellation3D({ items = [], isDark = true }) {
  const [selected, setSelected] = useState(null);

  return (
    <div className="relative w-full h-[460px] sm:h-[520px] rounded-3xl glass-panel overflow-hidden">
      <div className="absolute top-4 left-5 z-10 pointer-events-none">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono-tech uppercase tracking-wider bg-sky-500/15 text-sky-600 dark:text-sky-300 border border-sky-500/25">
          Interactive 3D • Drag to Rotate
        </span>
      </div>

      {selected && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 px-5 py-3 rounded-2xl glass-panel border border-sky-500/30 shadow-2xl flex items-center gap-4 max-w-[92%]">
          <span
            className="w-3.5 h-3.5 rounded-full shrink-0"
            style={{
              backgroundColor: selected.color || "#38bdf8",
              boxShadow: `0 0 12px ${selected.color || "#38bdf8"}`,
            }}
          />
          <div className="min-w-0">
            <div className="font-display font-semibold text-sm text-slate-900 dark:text-white truncate">
              {selected.name}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {selected.group} • Proficiency {selected.proficiency || 80}%
            </div>
          </div>
          <div className="w-20 h-1.5 rounded-full bg-slate-300/60 dark:bg-slate-800 overflow-hidden shrink-0">
            <div
              className="h-full rounded-full"
              style={{
                width: `${selected.proficiency || 80}%`,
                backgroundColor: selected.color || "#38bdf8",
              }}
            />
          </div>
        </div>
      )}

      <ErrorBoundary fallback={<ConstellationFallback items={items} />}>
        <Canvas
          camera={{ position: [0, 0, 8.2], fov: 45 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.8} />
          <pointLight position={[8, 8, 8]} intensity={1.2} color="#38bdf8" />
          <pointLight position={[-8, -6, -6]} intensity={0.8} color="#c084fc" />
          <TechCloud
            items={items}
            selectedId={selected?._id || selected?.name}
            onSelect={setSelected}
            isDark={isDark}
          />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={false}
            dampingFactor={0.07}
          />
        </Canvas>
      </ErrorBoundary>
    </div>
  );
}
