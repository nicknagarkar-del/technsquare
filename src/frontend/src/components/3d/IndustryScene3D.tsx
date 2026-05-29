import { Float, OrbitControls, Stars, Torus } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, memo, useRef } from "react";
import type * as THREE from "three";

type IndustryType =
  | "technology"
  | "retail"
  | "automotive"
  | "healthcare"
  | "telecom";

interface IndustryScene3DProps {
  industry: IndustryType;
  height?: number;
}

// ─── Technology: Circuit nodes + glowing data cubes + neural mesh ───
function CircuitNode({
  position,
  color,
}: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.4;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.6;
    }
  });
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.6}>
      <mesh ref={meshRef} position={position}>
        <boxGeometry args={[0.35, 0.35, 0.35]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.6}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    </Float>
  );
}

function NeuralOrb({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (ref.current) {
      ref.current.rotation.x = s.clock.elapsedTime * 0.3;
      ref.current.rotation.z = s.clock.elapsedTime * 0.5;
    }
  });
  return (
    <Float speed={2} floatIntensity={0.8}>
      <mesh ref={ref} position={position}>
        <icosahedronGeometry args={[0.25, 1]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={0.8}
          wireframe
        />
      </mesh>
    </Float>
  );
}

function TechnologyScene() {
  const cubePositions: [number, number, number][] = [
    [-2, 0.5, -0.5],
    [-0.8, -0.3, 0.3],
    [0.5, 0.8, -0.2],
    [1.8, -0.2, 0.4],
    [-1.5, -0.8, 0.2],
  ];
  const orbPositions: [number, number, number][] = [
    [-1.2, 1.0, 0.5],
    [0.3, -0.9, -0.3],
    [1.4, 0.5, 0.3],
    [-0.2, 0.2, 0.8],
  ];
  const colors = ["#3b82f6", "#06b6d4", "#60a5fa", "#0ea5e9", "#38bdf8"];
  return (
    <>
      {cubePositions.map((pos, i) => (
        <CircuitNode
          key={`cn-${pos[0]}-${pos[1]}`}
          position={pos}
          color={colors[i % colors.length]}
        />
      ))}
      {orbPositions.map((pos) => (
        <NeuralOrb key={`no-${pos[0]}-${pos[1]}`} position={pos} />
      ))}
      <Float speed={0.6} rotationIntensity={0.15}>
        <mesh rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[2.2, 0.03, 6, 60]} />
          <meshStandardMaterial
            color="#3b82f6"
            emissive="#3b82f6"
            emissiveIntensity={0.5}
          />
        </mesh>
      </Float>
      <Float speed={0.8} rotationIntensity={0.1}>
        <mesh rotation={[0, Math.PI / 4, 0]}>
          <torusGeometry args={[1.6, 0.02, 6, 48]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={0.6}
          />
        </mesh>
      </Float>
    </>
  );
}

// ─── Retail: Product cubes + checkout orbs + dodecahedron wireframe ───
function RetailCube({
  position,
  color,
}: { position: [number, number, number]; color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (ref.current) {
      ref.current.rotation.y = s.clock.elapsedTime * 0.5;
      ref.current.rotation.x = s.clock.elapsedTime * 0.3;
    }
  });
  return (
    <Float speed={1.8} floatIntensity={0.7}>
      <mesh ref={ref} position={position}>
        <boxGeometry args={[0.42, 0.42, 0.42]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          metalness={0.6}
          roughness={0.3}
        />
      </mesh>
    </Float>
  );
}

function RetailScene() {
  const cubePos: [number, number, number][] = [
    [-1.8, 0.4, 0],
    [-0.9, -0.5, 0.3],
    [0, 0.6, -0.2],
    [0.9, -0.3, 0.4],
    [1.8, 0.2, 0],
  ];
  const colors = ["#06b6d4", "#0e7490", "#22d3ee", "#0891b2", "#67e8f9"];
  return (
    <>
      {cubePos.map((pos, i) => (
        <RetailCube
          key={`rc-${pos[0]}-${pos[1]}`}
          position={pos}
          color={colors[i % colors.length]}
        />
      ))}
      <Float speed={0.7} rotationIntensity={0.2}>
        <mesh>
          <torusGeometry args={[2.0, 0.04, 8, 50]} />
          <meshStandardMaterial
            color="#06b6d4"
            emissive="#06b6d4"
            emissiveIntensity={0.5}
          />
        </mesh>
      </Float>
      <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.5}>
        <mesh position={[0, 0, 0]}>
          <dodecahedronGeometry args={[0.6, 0]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={0.7}
            wireframe
          />
        </mesh>
      </Float>
      <Float speed={1.5} floatIntensity={0.6}>
        <mesh position={[-0.5, 0.8, 0.5]}>
          <sphereGeometry args={[0.22, 12, 12]} />
          <meshStandardMaterial
            color="#67e8f9"
            emissive="#67e8f9"
            emissiveIntensity={0.9}
          />
        </mesh>
      </Float>
    </>
  );
}

// ─── Automotive: Vehicle hub + ADAS rings + IoT sensor dots ───
function SensorDot({
  angle,
  radius,
  color,
}: { angle: number; radius: number; color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    if (ref.current) {
      ref.current.position.x = Math.cos(angle + t * 0.5) * radius;
      ref.current.position.z = Math.sin(angle + t * 0.5) * radius;
    }
  });
  return (
    <mesh
      ref={ref}
      position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}
    >
      <sphereGeometry args={[0.06, 8, 8]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.2}
      />
    </mesh>
  );
}

function AutomotiveScene() {
  const sensorAngles = Array.from(
    { length: 10 },
    (_, i) => (i / 10) * Math.PI * 2,
  );
  return (
    <>
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.3}>
        <mesh>
          <octahedronGeometry args={[0.55, 0]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={0.5}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
      </Float>
      {([1.2, 1.8, 2.4] as number[]).map((r, i) => (
        <mesh key={`ring-${r}`} rotation={[Math.PI / 2, 0, 0]}>
          <Torus args={[r, 0.025, 6, 60]} />
          <meshStandardMaterial
            color={i === 0 ? "#f59e0b" : i === 1 ? "#fb923c" : "#3b82f6"}
            emissive={i === 0 ? "#f59e0b" : i === 1 ? "#fb923c" : "#3b82f6"}
            emissiveIntensity={0.6 - i * 0.1}
            transparent
            opacity={0.8 - i * 0.15}
          />
        </mesh>
      ))}
      {sensorAngles.map((angle, i) => (
        <SensorDot
          key={`sd-${angle.toFixed(3)}`}
          angle={angle}
          radius={1.5}
          color={i % 2 === 0 ? "#f59e0b" : "#60a5fa"}
        />
      ))}
      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.4}>
        <mesh position={[1.8, 0.4, 0]}>
          <tetrahedronGeometry args={[0.3, 0]} />
          <meshStandardMaterial
            color="#fb923c"
            emissive="#fb923c"
            emissiveIntensity={0.8}
          />
        </mesh>
      </Float>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh position={[-1.8, 0.3, 0]}>
          <tetrahedronGeometry args={[0.25, 0]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#fbbf24"
            emissiveIntensity={0.7}
          />
        </mesh>
      </Float>
    </>
  );
}

// ─── Healthcare: DNA helix + medical orbs + ECG sphere ───
function DNANode({
  t,
  radius,
  offset,
  color,
}: { t: number; radius: number; offset: number; color: string }) {
  const x = Math.cos(t * 2 + offset) * radius;
  const y = t - 1.5;
  const z = Math.sin(t * 2 + offset) * radius;
  return (
    <mesh position={[x, y, z]}>
      <sphereGeometry args={[0.1, 8, 8]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.9}
      />
    </mesh>
  );
}

function HealthcareScene() {
  const dnaSteps = Array.from({ length: 14 }, (_, i) => (i / 13) * 3);
  const medOrbs: { pos: [number, number, number]; c: string }[] = [
    { pos: [-1.8, 0.5, 0], c: "#4ade80" },
    { pos: [1.8, -0.3, 0], c: "#86efac" },
    { pos: [0, 1.4, 0.5], c: "#6ee7b7" },
  ];
  return (
    <>
      {dnaSteps.map((t) => (
        <DNANode
          key={`dna-a-${t.toFixed(4)}`}
          t={t}
          radius={0.6}
          offset={0}
          color="#22c55e"
        />
      ))}
      {dnaSteps.map((t) => (
        <DNANode
          key={`dna-b-${t.toFixed(4)}`}
          t={t}
          radius={0.6}
          offset={Math.PI}
          color="#60a5fa"
        />
      ))}
      {medOrbs.map(({ pos, c }, i) => (
        <Float
          key={`mo-${pos[0]}-${pos[1]}`}
          speed={1.5 + i * 0.3}
          floatIntensity={0.8}
        >
          <mesh position={pos}>
            <icosahedronGeometry args={[0.22, 1]} />
            <meshStandardMaterial
              color={c}
              emissive={c}
              emissiveIntensity={0.8}
            />
          </mesh>
        </Float>
      ))}
      <Float speed={0.8} rotationIntensity={0.15}>
        <mesh position={[0, 0, -0.5]}>
          <sphereGeometry args={[0.45, 16, 16]} />
          <meshStandardMaterial
            color="#22c55e"
            emissive="#22c55e"
            emissiveIntensity={0.4}
            wireframe
          />
        </mesh>
      </Float>
      <Float speed={0.5} rotationIntensity={0.1}>
        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[2.1, 0.03, 6, 60]} />
          <meshStandardMaterial
            color="#22c55e"
            emissive="#22c55e"
            emissiveIntensity={0.5}
          />
        </mesh>
      </Float>
    </>
  );
}

// ─── Telecom: 5G arcs + satellite dish + data packet spheres ───
function SignalRing({
  radius,
  speed,
  color,
  opacity,
}: { radius: number; speed: number; color: string; opacity: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (ref.current) {
      ref.current.rotation.y = s.clock.elapsedTime * speed;
    }
  });
  return (
    <mesh ref={ref} rotation={[Math.PI / 2.5, 0, 0]}>
      <torusGeometry args={[radius, 0.03, 6, 60]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.7}
        transparent
        opacity={opacity}
      />
    </mesh>
  );
}

function TelecomScene() {
  const packetPositions: [number, number, number][] = [
    [-2, 0.5, 0.3],
    [-1, -0.6, -0.2],
    [0.5, 0.9, 0.4],
    [1.5, -0.2, 0.3],
    [2, 0.6, -0.4],
  ];
  const packetColors = ["#a855f7", "#c084fc", "#e879f9", "#d946ef", "#7c3aed"];
  return (
    <>
      <SignalRing radius={1.0} speed={0.6} color="#a855f7" opacity={0.9} />
      <SignalRing radius={1.6} speed={0.45} color="#c084fc" opacity={0.75} />
      <SignalRing radius={2.2} speed={0.3} color="#e879f9" opacity={0.55} />
      <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.3}>
        <mesh>
          <cylinderGeometry args={[0.06, 0.3, 1.6, 8]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#a855f7"
            emissiveIntensity={0.6}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </Float>
      {packetPositions.map((pos, i) => (
        <Float
          key={`pp-${pos[0]}-${pos[1]}`}
          speed={2 + i * 0.3}
          floatIntensity={0.6}
        >
          <mesh position={pos}>
            <sphereGeometry args={[0.14, 10, 10]} />
            <meshStandardMaterial
              color={packetColors[i]}
              emissive={packetColors[i]}
              emissiveIntensity={1.0}
            />
          </mesh>
        </Float>
      ))}
      <Float speed={0.8} rotationIntensity={0.15} floatIntensity={0.2}>
        <mesh position={[0, -0.8, 0]} rotation={[Math.PI / 6, 0, 0]}>
          <sphereGeometry args={[0.9, 8, 4, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial
            color="#d946ef"
            emissive="#d946ef"
            emissiveIntensity={0.5}
            wireframe
          />
        </mesh>
      </Float>
    </>
  );
}

// ─── Fallback gradient per industry ───
const industryGradients: Record<IndustryType, string> = {
  technology: "from-blue-950 via-blue-900 to-cyan-900",
  retail: "from-cyan-950 via-teal-900 to-cyan-800",
  automotive: "from-amber-950 via-orange-900 to-blue-900",
  healthcare: "from-green-950 via-green-900 to-blue-900",
  telecom: "from-purple-950 via-violet-900 to-purple-800",
};

const IndustrySceneContent = memo(
  ({ industry }: { industry: IndustryType }) => {
    switch (industry) {
      case "technology":
        return <TechnologyScene />;
      case "retail":
        return <RetailScene />;
      case "automotive":
        return <AutomotiveScene />;
      case "healthcare":
        return <HealthcareScene />;
      case "telecom":
        return <TelecomScene />;
      default:
        return <TechnologyScene />;
    }
  },
);

IndustrySceneContent.displayName = "IndustrySceneContent";

const IndustryScene3D = memo(
  ({ industry, height = 520 }: IndustryScene3DProps) => {
    const gradientFallback = industryGradients[industry];
    const h = `${height}px`;
    return (
      <Suspense
        fallback={
          <div
            style={{ width: "100%", height: h }}
            className={`bg-gradient-to-br ${gradientFallback} animate-pulse`}
          />
        }
      >
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5], fov: 50 }}
          style={{ width: "100%", height: h }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.4} />
          <pointLight position={[5, 5, 5]} intensity={2.5} />
          <pointLight position={[-5, -3, 3]} intensity={1.5} color="#60a5fa" />
          <spotLight
            position={[0, 8, 0]}
            angle={0.4}
            penumbra={1}
            intensity={1.5}
          />
          <Stars
            radius={80}
            depth={40}
            count={1200}
            factor={3}
            saturation={0.3}
            fade
          />
          <IndustrySceneContent industry={industry} />
          <OrbitControls
            autoRotate
            autoRotateSpeed={0.8}
            enableZoom={false}
            enablePan={false}
            enableRotate={false}
          />
        </Canvas>
      </Suspense>
    );
  },
);

IndustryScene3D.displayName = "IndustryScene3D";

export default IndustryScene3D;
