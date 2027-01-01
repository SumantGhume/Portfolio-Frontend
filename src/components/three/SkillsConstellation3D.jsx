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
    const pts = fibonacciSpherePositions(safeItems.length || 1, 3.0);
    return safeItems.map((item, idx) => ({
      item,
      position: pts[idx],
    }));
  }, [items]);

  const lineGeometry = useMemo(() => {
    const vertices = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].position.distanceTo(nodes[j].position) < 2.2) {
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
    }
  });

  const accentHex = isDark ? "#e2e8f0" : "#f97316";
  const lineHex = isDark ? "#94a3b8" : "#fdba74";

  return (
    <group ref={groupRef}>
      <mesh>
        <sphereGeometry args={[2.0, 20, 20]} />
        <meshBasicMaterial
          color={lineHex}
          wireframe
          transparent
          opacity={isDark ? 0.14 : 0.22}
        />
      </mesh>

      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial
          color={lineHex}
          transparent
          opacity={isDark ? 0.3 : 0.45}
        />
      </lineSegments>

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
              scale={isActive ? 1.55 : 1}
            >
              <sphereGeometry args={[0.09, 16, 16]} />
              <meshStandardMaterial
                color={isActive ? accentHex : isDark ? "#cbd5e1" : "#ea580c"}
                emissive={isActive ? accentHex : isDark ? "#94a3b8" : "#f97316"}
                emissiveIntensity={isActive ? 0.9 : 0.25}
                roughness={0.3}
                metalness={0.45}
              />
            </mesh>

            <Html center distanceFactor={10} style={{ pointerEvents: "auto" }}>
              <button
                type="button"
                onMouseEnter={() => setHoveredId(id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onSelect?.(item)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-mono-tech font-semibold whitespace-nowrap border transition-all duration-150 select-none ${
                  isActive
                    ? isDark
                      ? "scale-105 bg-slate-100 text-slate-900 border-white shadow-lg shadow-slate-200/30"
                      : "scale-105 bg-orange-600 text-white border-orange-600 shadow-lg shadow-orange-500/35"
                    : isDark
                    ? "bg-slate-900/90 text-slate-100 border-slate-500/50 hover:border-slate-200"
                    : "bg-white/95 text-stone-800 border-orange-200 hover:border-orange-500 shadow-sm"
                }`}
              >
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
          className="px-3.5 py-1.5 rounded-full text-xs font-mono-tech badge-accent"
        >
          {item.name}
        </span>
      ))}
    </div>
  );
}

export default function SkillsConstellation3D({ items = [], isDark = false }) {
  const [selected, setSelected] = useState(null);

  return (
    <div className="relative w-full h-[440px] sm:h-[500px] rounded-2xl theme-card overflow-hidden">
      <div className="absolute top-4 left-5 z-10 pointer-events-none">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono-tech uppercase tracking-wider badge-accent">
          Interactive 3D · Drag to Rotate
        </span>
      </div>

      {selected && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 px-5 py-3 rounded-xl theme-card shadow-xl flex items-center gap-4 max-w-[92%]">
          <span className="w-2.5 h-2.5 rounded-full shrink-0 bg-orange-500 dark:bg-slate-200" />
          <div className="min-w-0">
            <div className="font-display font-semibold text-sm text-stone-900 dark:text-slate-100 truncate">
              {selected.name}
            </div>
            <div className="text-xs text-stone-500 dark:text-slate-400">
              {selected.group} · Proficiency {selected.proficiency || 80}%
            </div>
          </div>
          <div className="w-20 h-2 rounded-full bg-orange-100 dark:bg-slate-800 overflow-hidden shrink-0">
            <div
              className="h-full rounded-full bar-accent"
              style={{ width: `${selected.proficiency || 80}%` }}
            />
          </div>
        </div>
      )}

      <ErrorBoundary fallback={<ConstellationFallback items={items} />}>
        <Canvas
          camera={{ position: [0, 0, 8.2], fov: 44 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.9} />
          <directionalLight position={[6, 6, 6]} intensity={1.0} />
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
