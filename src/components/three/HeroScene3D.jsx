import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { ErrorBoundary } from "../ui/ErrorBoundary";

function createCodeScreenTexture(isDark) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d");

  const accent = isDark ? "#e2e8f0" : "#f97316";
  const accentSoft = isDark ? "#bae6fd" : "#fdba74";
  const statusBg = isDark ? "#1e293b" : "#ea580c";
  const statusText = isDark ? "#f1f5f9" : "#ffffff";

  // Clean IDE canvas
  ctx.fillStyle = isDark ? "#0b1120" : "#1c1917";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Top tab bar
  ctx.fillStyle = isDark ? "#131c31" : "#292524";
  ctx.fillRect(0, 0, canvas.width, 52);

  // Window dots
  const dots = isDark ? ["#94a3b8", "#cbd5e1", "#f8fafc"] : ["#fb923c", "#fbbf24", "#34d399"];
  dots.forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(30 + i * 24, 26, 7, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  // Active tab
  ctx.fillStyle = isDark ? "#0b1120" : "#1c1917";
  ctx.fillRect(118, 10, 196, 42);
  ctx.fillStyle = accent;
  ctx.fillRect(118, 10, 196, 3.5);
  ctx.font = "600 18px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#f8fafc";
  ctx.fillText("server.js", 150, 37);

  ctx.fillStyle = "#94a3b8";
  ctx.fillText("App.jsx", 342, 37);
  ctx.fillText("schema.js", 468, 37);

  // Sidebar rail
  ctx.fillStyle = isDark ? "#0f172a" : "#242120";
  ctx.fillRect(0, 52, 62, 538);
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i === 0 ? accent : "#57534e";
    ctx.fillRect(20, 82 + i * 48, 22, 22);
  }

  const lines = [
    [
      { text: "import", color: accentSoft },
      { text: " express ", color: "#f8fafc" },
      { text: "from", color: accentSoft },
      { text: " 'express'", color: isDark ? "#cbd5e1" : "#fed7aa" },
      { text: ";", color: "#94a3b8" },
    ],
    [
      { text: "import", color: accentSoft },
      { text: " { connectDB } ", color: "#f8fafc" },
      { text: "from", color: accentSoft },
      { text: " './config/db'", color: isDark ? "#cbd5e1" : "#fed7aa" },
      { text: ";", color: "#94a3b8" },
    ],
    [{ text: "", color: "#f8fafc" }],
    [{ text: "// High-energy MERN & Enterprise APIs", color: "#78716c" }],
    [
      { text: "const", color: accentSoft },
      { text: " app = express();", color: "#f8fafc" },
    ],
    [
      { text: "await", color: accentSoft },
      { text: " connectDB();", color: "#f8fafc" },
    ],
    [{ text: "", color: "#f8fafc" }],
    [
      { text: "app.get(", color: "#f8fafc" },
      { text: "'/api/portfolio'", color: accent },
      { text: ", ", color: "#94a3b8" },
      { text: "async", color: accentSoft },
      { text: " (req, res) => {", color: "#f8fafc" },
    ],
    [
      { text: "  const", color: accentSoft },
      { text: " data = ", color: "#f8fafc" },
      { text: "await", color: accentSoft },
      { text: " Portfolio.loadAll();", color: "#e2e8f0" },
    ],
    [
      { text: "  return", color: accentSoft },
      { text: " res.status(", color: "#f8fafc" },
      { text: "200", color: accent },
      { text: ").json({ success: ", color: "#f8fafc" },
      { text: "true", color: accentSoft },
      { text: ", data });", color: "#f8fafc" },
    ],
    [{ text: "});", color: "#f8fafc" }],
    [{ text: "", color: "#f8fafc" }],
    [
      { text: "app.listen(", color: "#f8fafc" },
      { text: "5000", color: accent },
      { text: ", () => console.log(", color: "#f8fafc" },
      { text: "'Live'", color: accentSoft },
      { text: "));", color: "#f8fafc" },
    ],
  ];

  ctx.font = "500 22px 'JetBrains Mono', monospace";
  lines.forEach((tokens, idx) => {
    const y = 104 + idx * 31;
    ctx.fillStyle = "#57534e";
    ctx.fillText(String(idx + 1).padStart(2, " "), 78, y);
    let x = 128;
    tokens.forEach((tok) => {
      ctx.fillStyle = tok.color;
      ctx.fillText(tok.text, x, y);
      x += ctx.measureText(tok.text).width;
    });
  });

  // Terminal panel
  ctx.fillStyle = isDark ? "#1e293b" : "#292524";
  ctx.fillRect(62, 505, 962, 3);
  ctx.fillStyle = isDark ? "#080d19" : "#171412";
  ctx.fillRect(62, 508, 962, 82);

  ctx.font = "500 18px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#a8a29e";
  ctx.fillText("TERMINAL", 88, 536);
  ctx.fillStyle = isDark ? "#bae6fd" : "#fdba74";
  ctx.fillText("✓ MongoDB connected   ·   API healthy   ·   0 errors", 88, 568);

  // Bottom status bar
  ctx.fillStyle = statusBg;
  ctx.fillRect(0, 590, canvas.width, 50);
  ctx.font = "600 17px 'JetBrains Mono', monospace";
  ctx.fillStyle = statusText;
  ctx.fillText("Live Branch  ·  MERN + SAP CPI  ·  UTF-8", 28, 622);
  ctx.fillText("Ln 13, Col 42", 855, 622);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function createBadgeTexture(label, sublabel, isDark = false) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 176;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = isDark ? "#131c31" : "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Top accent stripe
  ctx.fillStyle = isDark ? "#e2e8f0" : "#f97316";
  ctx.fillRect(0, 0, canvas.width, 12);

  // Subtle frame
  ctx.strokeStyle = isDark ? "#334155" : "#fdba74";
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, canvas.width - 6, canvas.height - 6);

  ctx.font = "700 42px 'JetBrains Mono', monospace";
  ctx.fillStyle = isDark ? "#f8fafc" : "#1c1917";
  ctx.fillText(label, 38, 86);

  ctx.font = "500 26px 'Inter', sans-serif";
  ctx.fillStyle = isDark ? "#94a3b8" : "#c2410c";
  ctx.fillText(sublabel, 38, 134);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function DeveloperLaptop({ isDark }) {
  const groupRef = useRef();
  const screenTexture = useMemo(() => createCodeScreenTexture(isDark), [isDark]);
  const apiBadgeTex = useMemo(
    () => createBadgeTexture("GET /api  200", "REST · OData · Webhooks", isDark),
    [isDark]
  );
  const codeBadgeTex = useMemo(
    () => createBadgeTexture("<FullStack />", "React · Node · MongoDB", isDark),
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
    const targetY = -0.3 + state.pointer.x * 0.3 + Math.sin(t * 0.5) * 0.08;
    const targetX = 0.22 - state.pointer.y * 0.16;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.06);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.06);
  });

  const chassisColor = isDark ? "#475569" : "#f1f5f9";
  const keyColor = isDark ? "#0f172a" : "#292524";
  const bezelColor = isDark ? "#0b1120" : "#1c1917";
  const accentColor = isDark ? "#e2e8f0" : "#f97316";
  const dbBodyColor = isDark ? "#334155" : "#fed7aa";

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
    <group ref={groupRef} position={[0, -0.34, 0]} scale={0.94}>
      <Float speed={1.6} rotationIntensity={0.05} floatIntensity={0.3}>
        {/* Ambient Celestial Accent behind laptop (Moon in Dark Mode, Warm Sun Orb in Light Mode) */}
        <mesh position={[1.9, 2.35, -2.1]}>
          <sphereGeometry args={[isDark ? 0.52 : 0.42, 32, 32]} />
          <meshStandardMaterial
            color={isDark ? "#f8fafc" : "#fb923c"}
            emissive={isDark ? "#cbd5e1" : "#f97316"}
            emissiveIntensity={isDark ? 1.1 : 0.55}
            roughness={isDark ? 0.5 : 0.35}
          />
        </mesh>

        {/* Subtle Orbit Ring */}
        <mesh position={[0, 1.0, -0.2]} rotation={[1.38, 0.18, 0]}>
          <torusGeometry args={[2.95, 0.012, 16, 120]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={isDark ? 0.55 : 0.3}
            transparent
            opacity={isDark ? 0.38 : 0.42}
          />
        </mesh>

        {/* Laptop Base Chassis */}
        <group position={[0, 0, 0.45]}>
          <RoundedBox args={[3.55, 0.14, 2.35]} radius={0.05} smoothness={4} castShadow receiveShadow>
            <meshStandardMaterial color={chassisColor} metalness={0.62} roughness={0.28} />
          </RoundedBox>

          {/* Subtle recessed tray */}
          <RoundedBox args={[3.16, 0.02, 1.24]} radius={0.02} smoothness={2} position={[0, 0.072, -0.22]}>
            <meshStandardMaterial color={isDark ? "#1e293b" : "#e2e8f0"} metalness={0.2} roughness={0.6} />
          </RoundedBox>

          {/* Keycaps */}
          {keys.map(([x, y, z, width], idx) => (
            <RoundedBox key={idx} args={[width, 0.032, 0.18]} radius={0.008} smoothness={1} position={[x, y, z]}>
              <meshStandardMaterial color={keyColor} roughness={0.5} metalness={0.18} />
            </RoundedBox>
          ))}

          {/* Trackpad */}
          <RoundedBox args={[1.1, 0.012, 0.62]} radius={0.02} smoothness={2} position={[0, 0.072, 0.72]}>
            <meshStandardMaterial color={isDark ? "#334155" : "#cbd5e1"} metalness={0.45} roughness={0.32} />
          </RoundedBox>

          {/* Hinge */}
          <mesh position={[0, 0.09, -1.14]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.055, 0.055, 2.6, 20]} />
            <meshStandardMaterial color={accentColor} metalness={0.65} roughness={0.28} />
          </mesh>

          {/* Screen Lid */}
          <group position={[0, 0.09, -1.13]} rotation={[-0.24, 0, 0]}>
            <RoundedBox args={[3.55, 2.28, 0.09]} radius={0.05} smoothness={4} position={[0, 1.14, 0]} castShadow>
              <meshStandardMaterial color={chassisColor} metalness={0.68} roughness={0.25} />
            </RoundedBox>

            <RoundedBox args={[3.41, 2.14, 0.02]} radius={0.03} smoothness={2} position={[0, 1.14, 0.044]}>
              <meshStandardMaterial color={bezelColor} roughness={0.4} metalness={0.2} />
            </RoundedBox>

            <mesh position={[0, 1.13, 0.058]}>
              <planeGeometry args={[3.22, 1.98]} />
              <meshBasicMaterial map={screenTexture} toneMapped={false} />
            </mesh>

            <mesh position={[0, 2.155, 0.058]}>
              <circleGeometry args={[0.022, 16]} />
              <meshBasicMaterial color={accentColor} />
            </mesh>
          </group>
        </group>

        {/* Floating API Status Card */}
        <Float speed={2.2} rotationIntensity={0.08} floatIntensity={0.38}>
          <group position={[2.24, 1.68, -0.35]} rotation={[0.05, -0.25, 0]}>
            <RoundedBox args={[1.55, 0.54, 0.05]} radius={0.03} smoothness={2}>
              <meshStandardMaterial color={isDark ? "#131c31" : "#ffffff"} roughness={0.3} metalness={0.12} />
            </RoundedBox>
            <mesh position={[0, 0, 0.028]}>
              <planeGeometry args={[1.5, 0.5]} />
              <meshBasicMaterial map={apiBadgeTex} toneMapped={false} />
            </mesh>
          </group>
        </Float>

        {/* Floating FullStack Badge */}
        <Float speed={2.0} rotationIntensity={0.08} floatIntensity={0.35}>
          <group position={[-2.2, 1.42, -0.15]} rotation={[0.04, 0.28, 0]}>
            <RoundedBox args={[1.55, 0.54, 0.05]} radius={0.03} smoothness={2}>
              <meshStandardMaterial color={isDark ? "#131c31" : "#ffffff"} roughness={0.3} metalness={0.12} />
            </RoundedBox>
            <mesh position={[0, 0, 0.028]}>
              <planeGeometry args={[1.5, 0.5]} />
              <meshBasicMaterial map={codeBadgeTex} toneMapped={false} />
            </mesh>
          </group>
        </Float>

        {/* 3D Database Stack */}
        <Float speed={2.4} rotationIntensity={0.12} floatIntensity={0.32}>
          <group position={[2.3, 0.16, 0.72]}>
            {[0, 0.24, 0.48].map((y, idx) => (
              <group key={idx} position={[0, y, 0]}>
                <mesh castShadow>
                  <cylinderGeometry args={[0.38, 0.38, 0.17, 32]} />
                  <meshStandardMaterial
                    color={idx === 2 ? accentColor : dbBodyColor}
                    emissive={idx === 2 ? accentColor : "#000000"}
                    emissiveIntensity={idx === 2 ? (isDark ? 0.25 : 0.15) : 0}
                    metalness={0.5}
                    roughness={0.3}
                  />
                </mesh>
                <mesh position={[0.26, 0, 0.29]}>
                  <sphereGeometry args={[0.028, 12, 12]} />
                  <meshBasicMaterial color={isDark ? "#bae6fd" : "#ffffff"} />
                </mesh>
              </group>
            ))}
          </group>
        </Float>

        {/* Server Module Cube */}
        <Float speed={2.1} rotationIntensity={0.14} floatIntensity={0.28}>
          <group position={[-2.26, 0.18, 0.72]} rotation={[0.1, 0.35, 0]}>
            <RoundedBox args={[0.72, 0.72, 0.72]} radius={0.07} smoothness={3} castShadow>
              <meshStandardMaterial
                color={isDark ? "#1e293b" : "#f97316"}
                metalness={0.48}
                roughness={0.3}
              />
            </RoundedBox>
            {[-0.16, 0, 0.16].map((y, idx) => (
              <mesh key={idx} position={[0, y, 0.365]}>
                <boxGeometry args={[0.48, 0.06, 0.015]} />
                <meshStandardMaterial
                  color={idx === 0 ? (isDark ? "#e2e8f0" : "#ffffff") : isDark ? "#475569" : "#7c2d12"}
                  roughness={0.35}
                />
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
      <div className="animate-float-slow w-full max-w-sm rounded-2xl bg-stone-900 dark:bg-slate-900 border border-orange-300 dark:border-slate-600 shadow-2xl overflow-hidden">
        <div className="flex items-center gap-1.5 px-4 py-2.5 bg-stone-800 dark:bg-slate-800 border-b border-stone-700 dark:border-slate-700">
          <span className="w-2.5 h-2.5 rounded-full bg-orange-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 text-xs font-mono-tech text-stone-200">server.js</span>
        </div>
        <pre className="p-5 text-xs font-mono-tech text-stone-100 leading-relaxed">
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
          camera={{ position: [0, 1.35, 6.9], fov: 36 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          className="w-full h-full"
        >
          <hemisphereLight
            intensity={isDark ? 0.9 : 1.1}
            color={isDark ? "#e2e8f0" : "#fff7ed"}
            groundColor={isDark ? "#0f172a" : "#fed7aa"}
          />
          <directionalLight
            position={[5, 8, 6]}
            intensity={isDark ? 1.35 : 1.55}
            color={isDark ? "#f1f5f9" : "#ffffff"}
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <directionalLight
            position={[-5, 3, -4]}
            intensity={0.75}
            color={isDark ? "#bae6fd" : "#fdba74"}
          />

          <DeveloperLaptop isDark={isDark} />

          <Sparkles
            count={45}
            scale={7.2}
            size={isDark ? 2.1 : 1.8}
            speed={0.4}
            opacity={isDark ? 0.72 : 0.45}
            color={isDark ? "#f1f5f9" : "#f97316"}
          />

          <ContactShadows
            position={[0, -1.32, 0]}
            opacity={isDark ? 0.42 : 0.24}
            scale={9}
            blur={2.5}
            far={4}
            color={isDark ? "#020617" : "#9a3412"}
          />
        </Canvas>
      </ErrorBoundary>
    </div>
  );
}
