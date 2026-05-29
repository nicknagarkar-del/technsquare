import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, memo, useRef } from "react";
import type { Mesh } from "three";

const buildingData = [
  {
    pos: [-5.5, -0.5, -3] as [number, number, number],
    scale: [0.4, 1.8, 0.4] as [number, number, number],
    colorIdx: 0,
  },
  {
    pos: [-4.0, -0.2, -2] as [number, number, number],
    scale: [0.5, 2.6, 0.5] as [number, number, number],
    colorIdx: 1,
  },
  {
    pos: [-2.6, -0.4, -2.5] as [number, number, number],
    scale: [0.45, 2.2, 0.45] as [number, number, number],
    colorIdx: 2,
  },
  {
    pos: [-1.2, 0.3, -1] as [number, number, number],
    scale: [0.6, 3.6, 0.6] as [number, number, number],
    colorIdx: 3,
  },
  {
    pos: [0.0, 0.7, -0.5] as [number, number, number],
    scale: [0.7, 4.4, 0.7] as [number, number, number],
    colorIdx: 4,
  },
  {
    pos: [1.3, 0.1, -1] as [number, number, number],
    scale: [0.55, 3.2, 0.55] as [number, number, number],
    colorIdx: 3,
  },
  {
    pos: [2.7, -0.3, -2] as [number, number, number],
    scale: [0.5, 2.6, 0.5] as [number, number, number],
    colorIdx: 2,
  },
  {
    pos: [4.1, -0.1, -1.5] as [number, number, number],
    scale: [0.5, 2.8, 0.5] as [number, number, number],
    colorIdx: 1,
  },
  {
    pos: [5.5, -0.6, -3] as [number, number, number],
    scale: [0.4, 1.6, 0.4] as [number, number, number],
    colorIdx: 0,
  },
  {
    pos: [-3.0, -0.8, -4] as [number, number, number],
    scale: [0.35, 1.4, 0.35] as [number, number, number],
    colorIdx: 0,
  },
  {
    pos: [3.0, -0.8, -4] as [number, number, number],
    scale: [0.35, 1.5, 0.35] as [number, number, number],
    colorIdx: 0,
  },
  {
    pos: [-6.5, -1.0, -5] as [number, number, number],
    scale: [0.3, 1.2, 0.3] as [number, number, number],
    colorIdx: 0,
  },
  {
    pos: [6.5, -1.0, -5] as [number, number, number],
    scale: [0.3, 1.0, 0.3] as [number, number, number],
    colorIdx: 0,
  },
];

const buildingColors = ["#002060", "#003a8c", "#0050c8", "#1a6dff", "#0075ff"];
const buildingEmissive = [
  "#000d2e",
  "#001840",
  "#002060",
  "#0a2050",
  "#002870",
];

function Cityscape() {
  const refs = useRef<(Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const base = buildingData[i].pos[1];
      mesh.position.y = base + Math.sin(t * 0.25 + i * 0.7) * 0.04;
    });
  });

  return (
    <>
      {buildingData.map((b, i) => (
        <mesh
          key={`tower-${b.pos.join("-")}`}
          ref={(el) => {
            refs.current[i] = el;
          }}
          position={b.pos}
          scale={b.scale}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            color={buildingColors[b.colorIdx]}
            emissive={buildingEmissive[b.colorIdx]}
            emissiveIntensity={0.8}
            metalness={0.85}
            roughness={0.15}
          />
        </mesh>
      ))}
      {/* Tech floor grid */}
      <mesh position={[0, -1.6, -2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[24, 14, 24, 14]} />
        <meshStandardMaterial
          color="#000814"
          emissive="#001030"
          emissiveIntensity={0.4}
          wireframe
          transparent
          opacity={0.55}
        />
      </mesh>
      {/* Data stream particles rising */}
      <DataRise />
    </>
  );
}

function DataRise() {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    x: (i - 9) * 0.7 + (Math.random() - 0.5) * 0.4,
    z: (Math.random() - 0.5) * 2 - 1,
    phase: Math.random() * Math.PI * 2,
    speed: 0.4 + Math.random() * 0.6,
    color: ["#00BFFF", "#0FF0FC", "#60A5FA"][i % 3],
  }));

  const particleRefs = useRef<(Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    particleRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const p = particles[i];
      const y = -1.5 + ((t * p.speed + p.phase) % 4.0);
      mesh.position.y = y;
      mesh.scale.setScalar(0.3 + Math.sin(t + p.phase) * 0.1);
    });
  });

  return (
    <>
      {particles.map((p, i) => (
        <mesh
          key={`data-${p.id}`}
          ref={(el) => {
            particleRefs.current[i] = el;
          }}
          position={[p.x, -1.5, p.z]}
        >
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshStandardMaterial
            color={p.color}
            emissive={p.color}
            emissiveIntensity={3}
          />
        </mesh>
      ))}
    </>
  );
}

const EnterpriseBanner = memo(() => {
  return (
    <div style={{ width: "100%", height: "100%", background: "#050d1a" }}>
      <Suspense
        fallback={
          <div
            style={{ width: "100%", height: "100%", background: "#050d1a" }}
          />
        }
      >
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0.5, 7], fov: 70 }}
          style={{ width: "100%", height: "100%" }}
          gl={{ alpha: false }}
        >
          <color attach="background" args={["#050d1a"]} />
          <ambientLight intensity={0.2} />
          <pointLight
            position={[-2, 2, 3]}
            intensity={3}
            color="#00BFFF"
            distance={8}
          />
          <pointLight
            position={[0, 3, 2]}
            intensity={3.5}
            color="#0FF0FC"
            distance={8}
          />
          <pointLight
            position={[2, 2, 3]}
            intensity={3}
            color="#3B82F6"
            distance={8}
          />
          <pointLight
            position={[0, -1, 4]}
            intensity={1.5}
            color="#00BFFF"
            distance={6}
          />
          <Cityscape />
        </Canvas>
      </Suspense>
    </div>
  );
});

EnterpriseBanner.displayName = "EnterpriseBanner";

export default EnterpriseBanner;
