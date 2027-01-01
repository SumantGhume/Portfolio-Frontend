import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { ErrorBoundary } from "../ui/ErrorBoundary";

const GROUP_COLORS = {
  Language: "#f97316",
  Frontend: "#0ea5e9",
  Backend: "#10b981",
  Database: "#14b8a6",
  "AI & LLM": "#8b5cf6",
  "Cloud & DevOps": "#f59e0b",
  "API & Integration": "#3b82f6",
  Tool: "#ec4899",
};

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
    const pts = fibonacciSpherePositions(safeItems.length || 1, 2.85);
    return safeItems.map((item, idx) => ({
      item,
      position: pts[idx],
      hue: GROUP_COLORS[item.group] || item.color || "#38bdf8",
    }));
  }, [items]);

  const lineGeometry = useMemo(() => {
    const vertices = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].position.distanceTo(nodes[j].position) < 2.1) {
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
      groupRef.current.rotation.y += delta * 0.14;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <sphereGeometry args={[1.9, 20, 20]} />
        <meshBasicMaterial
          color={isDark ? "#60a5fa" : "#94a3b8"}
          wireframe
          transparent
          opacity={isDark ? 0.12 : 0.16}
        />
      </mesh>

      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial
          color={isDark ? "#818cf8" : "#cbd5e1"}
          transparent
          opacity={isDark ? 0.3 : 0.55}
        />
      </lineSegments>

      {nodes.map(({ item, position, hue }, idx) => {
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
              scale={isActive ? 1.65 : 1}
            >
              <sphereGeometry args={[0.09, 16, 16]} />
              <meshStandardMaterial
                color={hue}
                emissive={hue}
                emissiveIntensity={isActive ? 1.4 : 0.45}
                roughness={0.25}
                metalness={0.4}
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
                    ? "scale-110 text-white shadow-lg"
                    : isDark
                    ? "bg-[#131f38]/95 text-slate-100 border-slate-600/70 hover:border-sky-400"
                    : "bg-white/95 text-slate-800 border-slate-200 hover:border-orange-400 shadow-sm"
                }`}
                style={
                  isActive
                    ? { backgroundColor: hue, borderColor: hue, boxShadow: `0 0 18px ${hue}70` }
                    : undefined
                }
              >
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full mr-1.5 align-middle"
                  style={{ backgroundColor: isActive ? "#ffffff" : hue }}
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
  const selectedColor = selected
    ? GROUP_COLORS[selected.group] || selected.color || "#38bdf8"
    : "#38bdf8";

  return (
    <div className="relative w-full h-[460px] sm:h-[520px] rounded-2xl theme-card overflow-hidden">
      <div className="absolute top-4 left-5 z-10 pointer-events-none">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono-tech uppercase tracking-wider badge-accent">
          Interactive 3D · Drag to Rotate
        </span>
      </div>

      {selected && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 px-5 py-3 rounded-xl theme-card shadow-xl flex items-center gap-4 max-w-[92%]">
          <span
            className="w-3 h-3 rounded-full shrink-0"
            style={{ backgroundColor: selectedColor, boxShadow: `0 0 10px ${selectedColor}` }}
          />
          <div className="min-w-0">
            <div className="font-display font-semibold text-sm text-stone-900 dark:text-slate-100 truncate">
              {selected.name}
            </div>
            <div className="text-xs text-stone-500 dark:text-slate-400">
              {selected.group} · Proficiency {selected.proficiency || 80}%
            </div>
          </div>
          <div className="w-20 h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden shrink-0">
            <div
              className="h-full rounded-full"
              style={{ width: `${selected.proficiency || 80}%`, backgroundColor: selectedColor }}
            />
          </div>
        </div>
      )}

      <ErrorBoundary fallback={<ConstellationFallback items={items} />}>
        <Canvas
          camera={{ position: [0, 0, 8.8], fov: 42 }}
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
