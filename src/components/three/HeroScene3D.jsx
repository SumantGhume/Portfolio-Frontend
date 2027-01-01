import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { ErrorBoundary } from "../ui/ErrorBoundary";

function createCodeScreenTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d");

  // Clean slate IDE background
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Top title / tab bar
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(0, 0, canvas.width, 52);

  // Window traffic dots (muted professional tones)
  const dots = ["#ef4444", "#f59e0b", "#10b981"];
  dots.forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(30 + i * 24, 26, 7, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  // Active tab
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(118, 10, 190, 42);
  ctx.fillStyle = "#3b82f6";
  ctx.fillRect(118, 10, 190, 3);
  ctx.font = "600 18px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#e2e8f0";
  ctx.fillText("server.js", 148, 37);

  // Secondary tab
  ctx.fillStyle = "#64748b";
  ctx.fillText("App.jsx", 336, 37);
  ctx.fillText("schema.js", 460, 37);

  // Sidebar accent rail
  ctx.fillStyle = "#131c31";
  ctx.fillRect(0, 52, 62, 528);
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i === 0 ? "#3b82f6" : "#475569";
    ctx.fillRect(20, 82 + i * 48, 22, 22);
  }

  // Subtle line numbers & code
  const lines = [
    [
      { text: "import", color: "#93c5fd" },
      { text: " express ", color: "#e2e8f0" },
      { text: "from", color: "#93c5fd" },
      { text: " 'express'", color: "#86efac" },
      { text: ";", color: "#94a3b8" },
    ],
    [
      { text: "import", color: "#93c5fd" },
      { text: " { connectDB } ", color: "#e2e8f0" },
      { text: "from", color: "#93c5fd" },
      { text: " './config/db'", color: "#86efac" },
      { text: ";", color: "#94a3b8" },
    ],
    [{ text: "", color: "#e2e8f0" }],
    [{ text: "// Enterprise API & Portfolio Service", color: "#64748b" }],
    [
      { text: "const", color: "#93c5fd" },
      { text: " app = express();", color: "#e2e8f0" },
    ],
    [
      { text: "await", color: "#93c5fd" },
      { text: " connectDB();", color: "#e2e8f0" },
    ],
    [{ text: "", color: "#e2e8f0" }],
    [
      { text: "app.get(", color: "#e2e8f0" },
      { text: "'/api/portfolio'", color: "#86efac" },
      { text: ", ", color: "#94a3b8" },
      { text: "async", color: "#93c5fd" },
      { text: " (req, res) => {", color: "#e2e8f0" },
    ],
    [
      { text: "  const", color: "#93c5fd" },
      { text: " data = ", color: "#e2e8f0" },
      { text: "await", color: "#93c5fd" },
      { text: " Portfolio.loadAll();", color: "#cbd5e1" },
    ],
    [
      { text: "  return", color: "#93c5fd" },
      { text: " res.status(", color: "#e2e8f0" },
      { text: "200", color: "#fcd34d" },
      { text: ").json({ success: ", color: "#e2e8f0" },
      { text: "true", color: "#60a5fa" },
      { text: ", data });", color: "#e2e8f0" },
    ],
    [{ text: "});", color: "#e2e8f0" }],
    [{ text: "", color: "#e2e8f0" }],
    [
      { text: "app.listen(", color: "#e2e8f0" },
      { text: "5000", color: "#fcd34d" },
      { text: ", () => console.log(", color: "#e2e8f0" },
      { text: "'API Ready'", color: "#86efac" },
      { text: "));", color: "#e2e8f0" },
    ],
  ];

  ctx.font = "500 22px 'JetBrains Mono', monospace";
  lines.forEach((tokens, idx) => {
    const y = 104 + idx * 31;
    // Line number
    ctx.fillStyle = "#475569";
    ctx.fillText(String(idx + 1).padStart(2, " "), 78, y);

    let x = 128;
    tokens.forEach((tok) => {
      ctx.fillStyle = tok.color;
      ctx.fillText(tok.text, x, y);
      x += ctx.measureText(tok.text).width;
    });
  });

  // Terminal panel divider
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(62, 505, 962, 3);
  ctx.fillStyle = "#0b1220";
  ctx.fillRect(62, 508, 962, 82);

  ctx.font = "500 18px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#94a3b8";
  ctx.fillText("TERMINAL", 88, 536);
  ctx.fillStyle = "#34d399";
  ctx.fillText("✓ MongoDB connected   ·   API healthy   ·   0 errors", 88, 568);

  // Bottom status bar
  ctx.fillStyle = "#1d4ed8";
  ctx.fillRect(0, 590, canvas.width, 50);
  ctx.font = "600 17px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#eff6ff";
  ctx.fillText("Live Branch  ·  MERN + SAP CPI  ·  UTF-8", 28, 622);
  ctx.fillText("Ln 13, Col 42", 855, 622);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function createBadgeTexture(label, sublabel, accent = "#2563eb", isDark = false) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = isDark ? "#1e293b" : "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle top accent bar
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, canvas.width, 10);

  // Border
  ctx.strokeStyle = isDark ? "#334155" : "#cbd5e1";
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, canvas.width - 6, canvas.height - 6);

  ctx.font = "700 42px 'JetBrains Mono', monospace";
  ctx.fillStyle = isDark ? "#f8fafc" : "#0f172a";
  ctx.fillText(label, 38, 86);

  ctx.font = "500 26px 'Inter', sans-serif";
  ctx.fillStyle = isDark ? "#94a3b8" : "#475569";
  ctx.fillText(sublabel, 38, 134);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function DeveloperLaptop({ isDark }) {
  const groupRef = useRef();
  const screenTexture = useMemo(() => createCodeScreenTexture(), []);
  const apiBadgeTex = useMemo(
    () => createBadgeTexture("GET /api  200", "REST · OData · Webhooks", "#2563eb", isDark),
    [isDark]
  );
  const codeBadgeTex = useMemo(
    () => createBadgeTexture("<FullStack />", "React · Node · MongoDB", "#0f766e", isDark),
    [isDark]
  );

  useEffect(() => {
    return () => {
      screenTexture.dispose();
    };
  }, [screenTexture]);

  useEffect(() => {
    return () => {
      apiBadgeTex.dispose();
      codeBadgeTex.dispose();
    };
  }, [apiBadgeTex, codeBadgeTex]);

  // Smooth cursor-reactive tilt
  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const targetY = -0.32 + state.pointer.x * 0.28 + Math.sin(t * 0.45) * 0.06;
    const targetX = 0.22 - state.pointer.y * 0.14;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.06);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.06);
  });

  const chassisColor = isDark ? "#334155" : "#cbd5e1";
  const keyColor = isDark ? "#1e293b" : "#334155";
  const bezelColor = "#0f172a";

  // Precomputed keycap positions
  const keys = useMemo(() => {
    const arr = [];
    for (let r = 0; r < 4; r++) {
      const cols = r === 3 ? 9 : 12;
      for (let c = 0; c < cols; c++) {
        const x = -1.42 + (c * 2.84) / (cols - 1);
        const z = -0.62 + r * 0.27;
        arr.push([x, 0.088, z, r === 3 && c === 4 ? 0.62 : 0.19]);
      }
    }
    return arr;
  }, []);

  return (
    <group ref={groupRef} position={[0, -0.35, 0]} scale={0.94}>
      <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.28}>
        {/* Laptop Base Chassis */}
        <group position={[0, 0, 0.45]}>
          <RoundedBox args={[3.55, 0.14, 2.35]} radius={0.05} smoothness={4} castShadow receiveShadow>
            <meshStandardMaterial color={chassisColor} metalness={0.72} roughness={0.28} />
          </RoundedBox>

          {/* Subtle keyboard recess */}
          <RoundedBox args={[3.16, 0.02, 1.24]} radius={0.02} smoothness={2} position={[0, 0.072, -0.22]}>
            <meshStandardMaterial color={isDark ? "#0f172a" : "#94a3b8"} metalness={0.25} roughness={0.65} />
          </RoundedBox>

          {/* Keycaps */}
          {keys.map(([x, y, z, width], idx) => (
            <RoundedBox key={idx} args={[width, 0.032, 0.18]} radius={0.008} smoothness={1} position={[x, y, z]}>
              <meshStandardMaterial color={keyColor} roughness={0.55} metalness={0.2} />
            </RoundedBox>
          ))}

          {/* Trackpad */}
          <RoundedBox args={[1.1, 0.012, 0.62]} radius={0.02} smoothness={2} position={[0, 0.072, 0.72]}>
            <meshStandardMaterial color={isDark ? "#1e293b" : "#b8c4d4"} metalness={0.55} roughness={0.32} />
          </RoundedBox>

          {/* Metallic Hinge */}
          <mesh position={[0, 0.09, -1.14]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.055, 0.055, 2.6, 20]} />
            <meshStandardMaterial color={isDark ? "#1e293b" : "#64748b"} metalness={0.8} roughness={0.25} />
          </mesh>

          {/* Screen Lid Group */}
          <group position={[0, 0.09, -1.13]} rotation={[-0.24, 0, 0]}>
            {/* Aluminum Back Lid */}
            <RoundedBox args={[3.55, 2.28, 0.09]} radius={0.05} smoothness={4} position={[0, 1.14, 0]} castShadow>
              <meshStandardMaterial color={chassisColor} metalness={0.75} roughness={0.26} />
            </RoundedBox>

            {/* Dark Screen Bezel */}
            <RoundedBox args={[3.41, 2.14, 0.02]} radius={0.03} smoothness={2} position={[0, 1.14, 0.044]}>
              <meshStandardMaterial color={bezelColor} roughness={0.4} metalness={0.2} />
            </RoundedBox>

            {/* Live Code Editor Display */}
            <mesh position={[0, 1.13, 0.058]}>
              <planeGeometry args={[3.22, 1.98]} />
              <meshBasicMaterial map={screenTexture} toneMapped={false} />
            </mesh>

            {/* Tiny webcam dot */}
            <mesh position={[0, 2.155, 0.058]}>
              <circleGeometry args={[0.022, 16]} />
              <meshBasicMaterial color="#334155" />
            </mesh>
          </group>
        </group>

        {/* Floating API Status Card (Top Right) */}
        <Float speed={2.1} rotationIntensity={0.08} floatIntensity={0.35}>
          <group position={[2.22, 1.65, -0.35]} rotation={[0.05, -0.25, 0]}>
            <RoundedBox args={[1.55, 0.54, 0.05]} radius={0.03} smoothness={2}>
              <meshStandardMaterial color={isDark ? "#1e293b" : "#ffffff"} roughness={0.35} metalness={0.1} />
            </RoundedBox>
            <mesh position={[0, 0, 0.028]}>
              <planeGeometry args={[1.5, 0.5]} />
              <meshBasicMaterial map={apiBadgeTex} toneMapped={false} />
            </mesh>
          </group>
        </Float>

        {/* Floating FullStack Badge (Top Left) */}
        <Float speed={1.9} rotationIntensity={0.08} floatIntensity={0.32}>
          <group position={[-2.18, 1.4, -0.15]} rotation={[0.04, 0.28, 0]}>
            <RoundedBox args={[1.55, 0.54, 0.05]} radius={0.03} smoothness={2}>
              <meshStandardMaterial color={isDark ? "#1e293b" : "#ffffff"} roughness={0.35} metalness={0.1} />
            </RoundedBox>
            <mesh position={[0, 0, 0.028]}>
              <planeGeometry args={[1.5, 0.5]} />
              <meshBasicMaterial map={codeBadgeTex} toneMapped={false} />
            </mesh>
          </group>
        </Float>

        {/* 3D Database Stack (Right Side) */}
        <Float speed={2.3} rotationIntensity={0.1} floatIntensity={0.3}>
          <group position={[2.28, 0.15, 0.72]}>
            {[0, 0.24, 0.48].map((y, idx) => (
              <group key={idx} position={[0, y, 0]}>
                <mesh castShadow>
                  <cylinderGeometry args={[0.38, 0.38, 0.17, 32]} />
                  <meshStandardMaterial
                    color={idx === 2 ? "#2563eb" : isDark ? "#475569" : "#94a3b8"}
                    metalness={0.62}
                    roughness={0.28}
                  />
                </mesh>
                {/* Status dot */}
                <mesh position={[0.26, 0, 0.29]}>
                  <sphereGeometry args={[0.028, 12, 12]} />
                  <meshBasicMaterial color={idx === 2 ? "#34d399" : "#e2e8f0"} />
                </mesh>
              </group>
            ))}
          </group>
        </Float>

        {/* Subtle Server Cube (Left Side) */}
        <Float speed={2.0} rotationIntensity={0.12} floatIntensity={0.26}>
          <group position={[-2.25, 0.18, 0.72]} rotation={[0.1, 0.35, 0]}>
            <RoundedBox args={[0.72, 0.72, 0.72]} radius={0.07} smoothness={3} castShadow>
              <meshStandardMaterial
                color={isDark ? "#334155" : "#64748b"}
                metalness={0.65}
                roughness={0.3}
              />
            </RoundedBox>
            {[-0.16, 0, 0.16].map((y, idx) => (
              <mesh key={idx} position={[0, y, 0.365]}>
                <boxGeometry args={[0.48, 0.06, 0.015]} />
                <meshStandardMaterial color={idx === 0 ? "#3b82f6" : "#0f172a"} roughness={0.4} />
              </mesh>
            ))}
          </group>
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
          <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 text-xs font-mono-tech text-slate-300">server.js</span>
        </div>
        <pre className="p-5 text-xs font-mono-tech text-slate-200 leading-relaxed">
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
          camera={{ position: [0, 1.35, 6.8], fov: 36 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          className="w-full h-full"
        >
          <hemisphereLight
            intensity={isDark ? 0.85 : 1.05}
            color="#f8fafc"
            groundColor={isDark ? "#1e293b" : "#cbd5e1"}
          />
          <directionalLight
            position={[5, 8, 6]}
            intensity={isDark ? 1.35 : 1.5}
            color="#ffffff"
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <directionalLight position={[-5, 3, -4]} intensity={0.65} color="#bfdbfe" />

          <DeveloperLaptop isDark={isDark} />

          <ContactShadows
            position={[0, -1.32, 0]}
            opacity={isDark ? 0.45 : 0.24}
            scale={9}
            blur={2.4}
            far={4}
            color={isDark ? "#000000" : "#334155"}
          />
        </Canvas>
      </ErrorBoundary>
    </div>
  );
}
