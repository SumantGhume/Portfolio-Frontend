import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Float,
  OrbitControls,
  RoundedBox,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";
import { ErrorBoundary } from "../ui/ErrorBoundary";

function createCodeScreenTexture(isDark) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d");

  // Crisp dark IDE canvas (looks sleek in both light & dark modes)
  ctx.fillStyle = isDark ? "#0b1222" : "#111827";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Top tab bar
  ctx.fillStyle = isDark ? "#131f38" : "#1f2937";
  ctx.fillRect(0, 0, canvas.width, 52);

  // Colorful window dots
  ["#fb7185", "#fbbf24", "#34d399"].forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(30 + i * 24, 26, 7, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  // Active tab
  ctx.fillStyle = isDark ? "#0b1222" : "#111827";
  ctx.fillRect(118, 10, 196, 42);
  ctx.fillStyle = isDark ? "#38bdf8" : "#f97316";
  ctx.fillRect(118, 10, 196, 4);
  ctx.font = "600 18px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#f8fafc";
  ctx.fillText("server.js", 150, 37);

  ctx.fillStyle = "#94a3b8";
  ctx.fillText("App.jsx", 342, 37);
  ctx.fillText("schema.js", 468, 37);

  // Left icon rail
  ctx.fillStyle = isDark ? "#0e172a" : "#172030";
  ctx.fillRect(0, 52, 62, 538);
  const railColors = ["#38bdf8", "#34d399", "#fbbf24", "#a78bfa", "#64748b"];
  railColors.forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.globalAlpha = i === 0 ? 1 : 0.45;
    ctx.fillRect(20, 82 + i * 48, 22, 22);
  });
  ctx.globalAlpha = 1;

  // Rich colorful syntax highlighting
  const lines = [
    [
      { text: "import", color: "#c084fc" },
      { text: " express ", color: "#e2e8f0" },
      { text: "from", color: "#c084fc" },
      { text: " 'express'", color: "#6ee7b7" },
      { text: ";", color: "#94a3b8" },
    ],
    [
      { text: "import", color: "#c084fc" },
      { text: " { connectDB } ", color: "#e2e8f0" },
      { text: "from", color: "#c084fc" },
      { text: " './config/db'", color: "#6ee7b7" },
      { text: ";", color: "#94a3b8" },
    ],
    [{ text: "", color: "#e2e8f0" }],
    [{ text: "// MERN · SAP CPI · Gemini AI Pipelines", color: "#64748b" }],
    [
      { text: "const", color: "#38bdf8" },
      { text: " app = ", color: "#e2e8f0" },
      { text: "express", color: "#fbbf24" },
      { text: "();", color: "#e2e8f0" },
    ],
    [
      { text: "await", color: "#c084fc" },
      { text: " connectDB();", color: "#7dd3fc" },
    ],
    [{ text: "", color: "#e2e8f0" }],
    [
      { text: "app.", color: "#e2e8f0" },
      { text: "get", color: "#fbbf24" },
      { text: "(", color: "#e2e8f0" },
      { text: "'/api/portfolio'", color: "#fb923c" },
      { text: ", ", color: "#94a3b8" },
      { text: "async", color: "#c084fc" },
      { text: " (req, res) => {", color: "#e2e8f0" },
    ],
    [
      { text: "  const", color: "#38bdf8" },
      { text: " data = ", color: "#e2e8f0" },
      { text: "await", color: "#c084fc" },
      { text: " Portfolio.loadAll();", color: "#7dd3fc" },
    ],
    [
      { text: "  return", color: "#c084fc" },
      { text: " res.status(", color: "#e2e8f0" },
      { text: "200", color: "#34d399" },
      { text: ").json({ ok: ", color: "#e2e8f0" },
      { text: "true", color: "#38bdf8" },
      { text: ", data });", color: "#e2e8f0" },
    ],
    [{ text: "});", color: "#e2e8f0" }],
    [{ text: "", color: "#e2e8f0" }],
    [
      { text: "app.", color: "#e2e8f0" },
      { text: "listen", color: "#fbbf24" },
      { text: "(", color: "#e2e8f0" },
      { text: "5000", color: "#34d399" },
      { text: ", () => console.log(", color: "#e2e8f0" },
      { text: "'Live 🚀'", color: "#6ee7b7" },
      { text: "));", color: "#e2e8f0" },
    ],
  ];

  ctx.font = "500 22px 'JetBrains Mono', monospace";
  lines.forEach((tokens, idx) => {
    const y = 104 + idx * 31;
    ctx.fillStyle = "#475569";
    ctx.fillText(String(idx + 1).padStart(2, " "), 78, y);
    let x = 128;
    tokens.forEach((tok) => {
      ctx.fillStyle = tok.color;
      ctx.fillText(tok.text, x, y);
      x += ctx.measureText(tok.text).width;
    });
  });

  // Terminal panel
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(62, 505, 962, 3);
  ctx.fillStyle = "#090f1d";
  ctx.fillRect(62, 508, 962, 82);

  ctx.font = "600 18px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#94a3b8";
  ctx.fillText("TERMINAL", 88, 536);
  ctx.fillStyle = "#34d399";
  ctx.fillText("✓ MongoDB connected   ·   API healthy   ·   0 errors", 88, 568);

  // Colorful status bar
  ctx.fillStyle = isDark ? "#312e81" : "#ea580c";
  ctx.fillRect(0, 590, canvas.width, 50);
  ctx.font = "600 17px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#ffffff";
  ctx.fillText("Live Branch  ·  MERN + SAP CPI  ·  UTF-8", 28, 622);
  ctx.fillText("Ln 13, Col 42", 855, 622);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function createBadgeTexture(label, sublabel, stripeColor, subColor, isDark = false) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = isDark ? "#131f38" : "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Vibrant top bar
  ctx.fillStyle = stripeColor;
  ctx.fillRect(0, 0, canvas.width, 14);

  // Clean border
  ctx.strokeStyle = isDark ? "rgba(148,163,184,0.4)" : "#e2e8f0";
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, canvas.width - 6, canvas.height - 6);

  ctx.font = "700 42px 'JetBrains Mono', monospace";
  ctx.fillStyle = isDark ? "#f8fafc" : "#0f172a";
  ctx.fillText(label, 38, 88);

  ctx.font = "600 25px 'Inter', sans-serif";
  ctx.fillStyle = subColor;
  ctx.fillText(sublabel, 38, 134);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function DataPacket({ curve, color, speed = 0.35, offset = 0 }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = (state.clock.getElapsedTime() * speed + offset) % 1;
    const point = curve.getPointAt(t);
    meshRef.current.position.copy(point);
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.06, 14, 14]} />
      <meshStandardMaterial
        color="#ffffff"
        emissive={color}
        emissiveIntensity={2.0}
        roughness={0.1}
      />
    </mesh>
  );
}

function DataStreams({ isDark }) {
  const { serverToLaptop, laptopToDb, lineGeo1, lineGeo2 } = useMemo(() => {
    const c1 = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-1.95, 0.25, 0.45),
      new THREE.Vector3(-1.25, 1.05, 0.85),
      new THREE.Vector3(-0.35, 0.3, 0.25)
    );
    const c2 = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(0.45, 0.35, 0.25),
      new THREE.Vector3(1.25, 1.1, 0.85),
      new THREE.Vector3(1.95, 0.42, 0.45)
    );
    const g1 = new THREE.BufferGeometry().setFromPoints(c1.getPoints(40));
    const g2 = new THREE.BufferGeometry().setFromPoints(c2.getPoints(40));
    return { serverToLaptop: c1, laptopToDb: c2, lineGeo1: g1, lineGeo2: g2 };
  }, []);

  return (
    <group>
      <line geometry={lineGeo1}>
        <lineBasicMaterial
          color={isDark ? "#38bdf8" : "#f97316"}
          transparent
          opacity={0.45}
        />
      </line>
      <line geometry={lineGeo2}>
        <lineBasicMaterial
          color={isDark ? "#34d399" : "#0d9488"}
          transparent
          opacity={0.45}
        />
      </line>
      <DataPacket curve={serverToLaptop} color="#f97316" speed={0.34} offset={0} />
      <DataPacket curve={serverToLaptop} color="#38bdf8" speed={0.34} offset={0.5} />
      <DataPacket curve={laptopToDb} color="#10b981" speed={0.38} offset={0.2} />
      <DataPacket curve={laptopToDb} color="#818cf8" speed={0.38} offset={0.7} />
    </group>
  );
}

function OrbitingRingWithPulses({ isDark }) {
  const ringRef = useRef();

  useFrame((state) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.z = state.clock.getElapsedTime() * 0.28;
  });

  const pulses = [
    { angle: 0, color: "#f97316" },
    { angle: Math.PI * 0.66, color: "#38bdf8" },
    { angle: Math.PI * 1.33, color: "#10b981" },
  ];

  const radius = 2.42;

  return (
    <group rotation={[1.38, 0.14, 0]} position={[0, 0.72, -0.1]}>
      <group ref={ringRef}>
        <mesh>
          <torusGeometry args={[radius, 0.011, 14, 100]} />
          <meshStandardMaterial
            color={isDark ? "#60a5fa" : "#94a3b8"}
            emissive={isDark ? "#38bdf8" : "#0d9488"}
            emissiveIntensity={isDark ? 0.55 : 0.2}
            transparent
            opacity={isDark ? 0.45 : 0.4}
          />
        </mesh>
        {pulses.map((p, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(p.angle) * radius, Math.sin(p.angle) * radius, 0]}
          >
            <sphereGeometry args={[0.055, 14, 14]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive={p.color}
              emissiveIntensity={1.6}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function DeveloperLaptop({ isDark }) {
  const groupRef = useRef();
  const screenTexture = useMemo(() => createCodeScreenTexture(isDark), [isDark]);
  const apiBadgeTex = useMemo(
    () =>
      createBadgeTexture(
        "GET /api 200",
        "REST · OData · Webhooks",
        isDark ? "#38bdf8" : "#2563eb",
        isDark ? "#7dd3fc" : "#1d4ed8",
        isDark
      ),
    [isDark]
  );
  const codeBadgeTex = useMemo(
    () =>
      createBadgeTexture(
        "<FullStack/>",
        "React · Node · MongoDB",
        isDark ? "#34d399" : "#0d9488",
        isDark ? "#6ee7b7" : "#0f766e",
        isDark
      ),
    [isDark]
  );

  useEffect(() => {
    return () => {
      screenTexture.dispose();
      apiBadgeTex.dispose();
      codeBadgeTex.dispose();
    };
  }, [screenTexture, apiBadgeTex, codeBadgeTex]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const targetY = Math.sin(t * 0.4) * 0.1 + state.pointer.x * 0.18;
    const targetX = 0.08 - state.pointer.y * 0.09;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.05);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
  });

  const chassisColor = isDark ? "#334155" : "#e2e8f0";
  const keyColor = isDark ? "#0f172a" : "#1e293b";
  const bezelColor = "#0f172a";

  const keys = useMemo(() => {
    const arr = [];
    for (let r = 0; r < 4; r++) {
      const cols = r === 3 ? 9 : 12;
      for (let c = 0; c < cols; c++) {
        const x = -1.35 + (c * 2.7) / (cols - 1);
        const z = -0.58 + r * 0.255;
        arr.push([x, 0.088, z, r === 3 && c === 4 ? 0.58 : 0.18]);
      }
    }
    return arr;
  }, []);

  return (
    <group ref={groupRef} position={[0, -0.78, 0]} scale={1.06}>
      <Float speed={1.4} rotationIntensity={0.04} floatIntensity={0.18}>
        {/* Animated Orbital Ring & Data Pulses */}
        <OrbitingRingWithPulses isDark={isDark} />

        {/* Live Animated API Data Streams */}
        <DataStreams isDark={isDark} />

        {/* Laptop Base */}
        <group position={[0, 0, 0.42]}>
          <RoundedBox args={[3.35, 0.14, 2.2]} radius={0.05} smoothness={4} castShadow receiveShadow>
            <meshStandardMaterial color={chassisColor} metalness={0.68} roughness={0.28} />
          </RoundedBox>

          <RoundedBox args={[2.98, 0.02, 1.18]} radius={0.02} smoothness={2} position={[0, 0.072, -0.2]}>
            <meshStandardMaterial color={isDark ? "#1e293b" : "#cbd5e1"} metalness={0.2} roughness={0.6} />
          </RoundedBox>

          {keys.map(([x, y, z, width], idx) => (
            <RoundedBox key={idx} args={[width, 0.032, 0.17]} radius={0.008} smoothness={1} position={[x, y, z]}>
              <meshStandardMaterial color={keyColor} roughness={0.5} metalness={0.18} />
            </RoundedBox>
          ))}

          {/* Trackpad */}
          <RoundedBox args={[1.05, 0.012, 0.58]} radius={0.02} smoothness={2} position={[0, 0.072, 0.68]}>
            <meshStandardMaterial color={isDark ? "#334155" : "#cbd5e1"} metalness={0.5} roughness={0.3} />
          </RoundedBox>

          {/* Accent Hinge */}
          <mesh position={[0, 0.09, -1.06]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.052, 0.052, 2.45, 20]} />
            <meshStandardMaterial
              color={isDark ? "#38bdf8" : "#f97316"}
              metalness={0.65}
              roughness={0.28}
            />
          </mesh>

          {/* Screen Lid */}
          <group position={[0, 0.09, -1.05]} rotation={[-0.22, 0, 0]}>
            <RoundedBox args={[3.35, 2.15, 0.09]} radius={0.05} smoothness={4} position={[0, 1.075, 0]} castShadow>
              <meshStandardMaterial color={chassisColor} metalness={0.72} roughness={0.26} />
            </RoundedBox>

            <RoundedBox args={[3.21, 2.01, 0.02]} radius={0.03} smoothness={2} position={[0, 1.075, 0.044]}>
              <meshStandardMaterial color={bezelColor} roughness={0.4} metalness={0.2} />
            </RoundedBox>

            <mesh position={[0, 1.07, 0.058]}>
              <planeGeometry args={[3.04, 1.86]} />
              <meshBasicMaterial map={screenTexture} toneMapped={false} />
            </mesh>

            <mesh position={[0, 2.03, 0.058]}>
              <circleGeometry args={[0.02, 16]} />
              <meshBasicMaterial color="#34d399" />
            </mesh>
          </group>
        </group>

        {/* Top-Right Badge — comfortably framed inside canvas */}
        <Float speed={2.1} rotationIntensity={0.06} floatIntensity={0.26}>
          <group position={[1.92, 1.65, 0.12]} rotation={[0.04, -0.22, 0]}>
            <RoundedBox args={[1.42, 0.49, 0.05]} radius={0.03} smoothness={2}>
              <meshStandardMaterial color={isDark ? "#131f38" : "#ffffff"} roughness={0.3} metalness={0.12} />
            </RoundedBox>
            <mesh position={[0, 0, 0.028]}>
              <planeGeometry args={[1.38, 0.46]} />
              <meshBasicMaterial map={apiBadgeTex} toneMapped={false} />
            </mesh>
          </group>
        </Float>

        {/* Top-Left Badge — comfortably framed inside canvas */}
        <Float speed={1.9} rotationIntensity={0.06} floatIntensity={0.24}>
          <group position={[-1.92, 1.48, 0.12]} rotation={[0.04, 0.24, 0]}>
            <RoundedBox args={[1.42, 0.49, 0.05]} radius={0.03} smoothness={2}>
              <meshStandardMaterial color={isDark ? "#131f38" : "#ffffff"} roughness={0.3} metalness={0.12} />
            </RoundedBox>
            <mesh position={[0, 0, 0.028]}>
              <planeGeometry args={[1.38, 0.46]} />
              <meshBasicMaterial map={codeBadgeTex} toneMapped={false} />
            </mesh>
          </group>
        </Float>

        {/* Emerald Database Stack (Right) */}
        <Float speed={2.3} rotationIntensity={0.08} floatIntensity={0.24}>
          <group position={[2.02, 0.05, 0.52]}>
            {[0, 0.22, 0.44].map((y, idx) => (
              <group key={idx} position={[0, y, 0]}>
                <mesh castShadow>
                  <cylinderGeometry args={[0.35, 0.35, 0.16, 32]} />
                  <meshStandardMaterial
                    color={idx === 2 ? "#10b981" : isDark ? "#334155" : "#0d9488"}
                    emissive={idx === 2 ? "#10b981" : "#000000"}
                    emissiveIntensity={idx === 2 ? 0.32 : 0}
                    metalness={0.55}
                    roughness={0.28}
                  />
                </mesh>
                <mesh position={[0.24, 0, 0.26]}>
                  <sphereGeometry args={[0.028, 12, 12]} />
                  <meshBasicMaterial color={idx === 2 ? "#fde68a" : "#6ee7b7"} />
                </mesh>
              </group>
            ))}
          </group>
        </Float>

        {/* Indigo / Amber Server Rack Cube (Left) */}
        <Float speed={2.0} rotationIntensity={0.1} floatIntensity={0.22}>
          <group position={[-2.02, 0.12, 0.52]} rotation={[0.08, 0.34, 0]}>
            <RoundedBox args={[0.66, 0.66, 0.66]} radius={0.07} smoothness={3} castShadow>
              <meshStandardMaterial
                color={isDark ? "#312e81" : "#f97316"}
                metalness={0.48}
                roughness={0.28}
              />
            </RoundedBox>
            {[
              { y: 0.14, c: "#38bdf8" },
              { y: 0, c: "#34d399" },
              { y: -0.14, c: "#fbbf24" },
            ].map((slot, idx) => (
              <group key={idx}>
                <mesh position={[0, slot.y, 0.335]}>
                  <boxGeometry args={[0.42, 0.055, 0.015]} />
                  <meshStandardMaterial color="#0f172a" roughness={0.4} />
                </mesh>
                <mesh position={[0.16, slot.y, 0.348]}>
                  <sphereGeometry args={[0.022, 10, 10]} />
                  <meshBasicMaterial color={slot.c} />
                </mesh>
              </group>
            ))}
          </group>
        </Float>

        {/* Small floating colored Moon/Sun accent — well inside canvas bounds */}
        <Float speed={1.7} rotationIntensity={0.08} floatIntensity={0.16}>
          <mesh position={[1.38, 2.08, -1.15]}>
            <sphereGeometry args={[0.24, 28, 28]} />
            <meshStandardMaterial
              color={isDark ? "#bae6fd" : "#fbbf24"}
              emissive={isDark ? "#38bdf8" : "#f97316"}
              emissiveIntensity={isDark ? 0.95 : 0.65}
              roughness={0.3}
            />
          </mesh>
        </Float>
      </Float>
    </group>
  );
}

function CSSFallbackWorkstation() {
  return (
    <div className="w-full h-full flex items-center justify-center p-6">
      <div className="animate-float-slow w-full max-w-sm rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl overflow-hidden">
        <div className="flex items-center gap-1.5 px-4 py-2.5 bg-slate-800 border-b border-slate-700">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 text-xs font-mono-tech text-slate-200">server.js</span>
        </div>
        <pre className="p-5 text-xs font-mono-tech text-slate-100 leading-relaxed">
{`const app = express();
await connectDB();

app.get('/api/portfolio', async (req, res) => {
  const data = await Portfolio.loadAll();
  res.json({ success: true, data });
});`}
        </pre>
      </div>
    </div>
  );
}

export default function HeroScene3D({ isDark = false }) {
  return (
    <div className="w-full h-full relative">
      <ErrorBoundary fallback={<CSSFallbackWorkstation />}>
        <Canvas
          shadows
          camera={{ position: [0, 1.05, 7.6], fov: 39 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          className="w-full h-full"
        >
          <hemisphereLight
            intensity={isDark ? 0.95 : 1.15}
            color={isDark ? "#e0f2fe" : "#fff7ed"}
            groundColor={isDark ? "#1e1b4b" : "#cbd5e1"}
          />
          <directionalLight
            position={[6, 9, 7]}
            intensity={isDark ? 1.35 : 1.5}
            color="#ffffff"
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <directionalLight
            position={[-6, 3, -4]}
            intensity={0.75}
            color={isDark ? "#818cf8" : "#5eead4"}
          />
          <pointLight
            position={[3, 2, 4]}
            intensity={0.65}
            color={isDark ? "#38bdf8" : "#fdba74"}
            distance={12}
          />

          <DeveloperLaptop isDark={isDark} />

          <Sparkles
            count={40}
            scale={[5.6, 3.8, 3.5]}
            size={2}
            speed={0.45}
            opacity={isDark ? 0.72 : 0.45}
            color={isDark ? "#7dd3fc" : "#f59e0b"}
          />

          <ContactShadows
            position={[0, -1.18, 0]}
            opacity={isDark ? 0.45 : 0.24}
            scale={9}
            blur={2.4}
            far={4}
            color={isDark ? "#020617" : "#475569"}
          />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            maxPolarAngle={Math.PI / 1.8}
            minPolarAngle={Math.PI / 3.2}
            dampingFactor={0.07}
          />
        </Canvas>
      </ErrorBoundary>
    </div>
  );
}
