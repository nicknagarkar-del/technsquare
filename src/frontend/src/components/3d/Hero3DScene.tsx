import { Float, OrbitControls, Stars } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, memo, useMemo, useRef } from "react";
import type { Mesh, Points as ThreePoints } from "three";

type HeroType =
  | "home"
  | "services"
  | "industries"
  | "locations"
  | "clients"
  | "contact"
  | "enterprise"
  | "product"
  | "staff";

interface Hero3DSceneProps {
  type: HeroType;
}

function HomeScene() {
  const spheres = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: (Math.random() - 0.5) * 10,
    y: (Math.random() - 0.5) * 10,
    z: (Math.random() - 0.5) * 4,
  }));
  return (
    <>
      <Stars
        radius={100}
        depth={50}
        count={3000}
        factor={4}
        saturation={0}
        fade
      />
      {spheres.map((s) => (
        <Float
          key={s.id}
          speed={2}
          rotationIntensity={0.5}
          floatIntensity={0.5}
        >
          <mesh position={[s.x, s.y, s.z]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial color="#3B82F6" />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function ServicesScene() {
  const positions: [number, number, number][] = [
    [-1.2, 1.0, 0],
    [0, 1.0, 0],
    [1.2, 1.0, 0],
    [-1.2, -0.2, 0],
    [0, -0.2, 0],
    [1.2, -0.2, 0],
  ];
  return (
    <>
      <Stars
        radius={100}
        depth={50}
        count={3000}
        factor={4}
        saturation={0}
        fade
      />
      {positions.map((pos) => (
        <Float
          key={`svc-${pos[0]}-${pos[1]}`}
          speed={2}
          rotationIntensity={0.5}
          floatIntensity={0.5}
        >
          <mesh position={pos}>
            <boxGeometry args={[0.8, 0.8, 0.8]} />
            <meshStandardMaterial color="#3B82F6" wireframe />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function IndustriesScene() {
  return (
    <>
      <Stars
        radius={100}
        depth={50}
        count={3000}
        factor={4}
        saturation={0}
        fade
      />
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh rotation={[0, 0, 0]}>
          <torusGeometry args={[2, 0.05, 16, 100]} />
          <meshStandardMaterial color="#3B82F6" />
        </mesh>
      </Float>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.3}>
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.5, 32, 32]} />
          <meshStandardMaterial color="#3B82F6" />
        </mesh>
      </Float>
    </>
  );
}

function LocationsScene() {
  return (
    <>
      <Stars
        radius={100}
        depth={50}
        count={3000}
        factor={4}
        saturation={0}
        fade
      />
      <Float speed={1} rotationIntensity={0.3} floatIntensity={0.2}>
        <mesh>
          <sphereGeometry args={[2, 32, 32]} />
          <meshStandardMaterial color="#0F172A" wireframe />
        </mesh>
      </Float>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.3}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.3, 0.04, 8, 64]} />
          <meshStandardMaterial color="#3B82F6" />
        </mesh>
      </Float>
    </>
  );
}

function ClientsScene() {
  return (
    <>
      <Stars
        radius={100}
        depth={50}
        count={3000}
        factor={4}
        saturation={0}
        fade
      />
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh>
          <icosahedronGeometry args={[2]} />
          <meshStandardMaterial color="#3B82F6" wireframe />
        </mesh>
      </Float>
    </>
  );
}

function ContactScene() {
  const scales: [number, number, number][] = [
    [1.5, 1.5, 1.5],
    [2.5, 2.5, 2.5],
    [3.5, 3.5, 3.5],
  ];
  return (
    <>
      <Stars
        radius={100}
        depth={50}
        count={3000}
        factor={4}
        saturation={0}
        fade
      />
      {scales.map((scale, i) => (
        <Float
          key={`contact-ring-${scale[0]}`}
          speed={1.5 + i * 0.3}
          rotationIntensity={0.3}
          floatIntensity={0.3}
        >
          <mesh scale={scale}>
            <torusGeometry args={[1, 0.03, 8, 64]} />
            <meshStandardMaterial color="#06B6D4" wireframe />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function EnterpriseParticles() {
  const pointsRef = useRef<ThreePoints>(null);
  const count = 2500;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = clock.getElapsedTime() * 0.04;
      pointsRef.current.rotation.x =
        Math.sin(clock.getElapsedTime() * 0.02) * 0.1;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#00BFFF"
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}

function EnterpriseCentralPiece() {
  const knot = useRef<Mesh>(null);
  const ico = useRef<Mesh>(null);
  const wireRef = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (knot.current) {
      knot.current.rotation.x = t * 0.25;
      knot.current.rotation.y = t * 0.35;
      const s = 1 + Math.sin(t * 0.8) * 0.07;
      knot.current.scale.setScalar(s);
    }
    if (ico.current) {
      ico.current.rotation.y = -t * 0.2;
      ico.current.rotation.z = t * 0.15;
    }
    if (wireRef.current) {
      wireRef.current.rotation.x = t * 0.15;
      wireRef.current.rotation.y = -t * 0.25;
    }
  });

  return (
    <>
      {/* Central torus-knot */}
      <mesh ref={knot} position={[0, 0, 0]}>
        <torusKnotGeometry args={[1.1, 0.32, 128, 18, 2, 3]} />
        <meshStandardMaterial
          color="#1a6dff"
          emissive="#1a3a6e"
          emissiveIntensity={0.9}
          metalness={0.6}
          roughness={0.2}
        />
      </mesh>
      {/* Wireframe overlay */}
      <mesh ref={wireRef} position={[0, 0, 0]}>
        <torusKnotGeometry args={[1.15, 0.34, 64, 10, 2, 3]} />
        <meshStandardMaterial
          color="#00EEFF"
          wireframe
          transparent
          opacity={0.18}
        />
      </mesh>
      {/* Outer icosahedron shell */}
      <mesh ref={ico} position={[0, 0, 0]}>
        <icosahedronGeometry args={[2.4, 1]} />
        <meshStandardMaterial
          color="#003080"
          emissive="#001840"
          emissiveIntensity={0.5}
          wireframe
          transparent
          opacity={0.22}
        />
      </mesh>
    </>
  );
}

function EnterpriseOrbitals() {
  const orbitRefs = useRef<(Mesh | null)[]>([]);
  const smallRefs = useRef<(Mesh | null)[]>([]);
  const count = 6;
  const smallCount = 8;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    orbitRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const angle = t * (0.5 + i * 0.1) + (i / count) * Math.PI * 2;
      const r = 2.5 + i * 0.25;
      mesh.position.x = Math.cos(angle) * r;
      mesh.position.y = Math.sin(angle * 0.7) * 1.2;
      mesh.position.z = Math.sin(angle) * r * 0.5;
      mesh.rotation.x = t * 0.8;
      mesh.rotation.y = t * 1.2;
    });
    smallRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const angle = t * 0.3 + (i / smallCount) * Math.PI * 2;
      const r = 3.5;
      mesh.position.x = Math.cos(angle) * r;
      mesh.position.y = Math.cos(angle * 1.3) * 2;
      mesh.position.z = Math.sin(angle) * r;
      mesh.rotation.x = t;
      mesh.rotation.z = t * 0.6;
    });
  });

  const sphereColors = [
    "#00BFFF",
    "#0FF0FC",
    "#3B82F6",
    "#60A5FA",
    "#1D4ED8",
    "#00EEFF",
  ];
  const cubeColors = [
    "#2563EB",
    "#1a6dff",
    "#0284C7",
    "#0EA5E9",
    "#38BDF8",
    "#7DD3FC",
    "#BAE6FD",
    "#00BFFF",
  ];

  return (
    <>
      {sphereColors.map((color, i) => (
        <mesh
          key={`orbit-sphere-${color}`}
          ref={(el) => {
            orbitRefs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.18, 16, 16]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1.2}
            metalness={0.8}
            roughness={0.1}
          />
        </mesh>
      ))}
      {cubeColors.map((color, i) => (
        <mesh
          key={`orbit-cube-${color}`}
          ref={(el) => {
            smallRefs.current[i] = el;
          }}
        >
          <boxGeometry args={[0.14, 0.14, 0.14]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.8}
            metalness={0.6}
            roughness={0.2}
          />
        </mesh>
      ))}
    </>
  );
}

function EnterpriseScene() {
  return (
    <>
      <Stars
        radius={120}
        depth={60}
        count={5000}
        factor={4}
        saturation={0.2}
        fade
      />
      <pointLight position={[5, 5, 5]} intensity={3} color="#00BFFF" />
      <pointLight position={[-5, -3, 3]} intensity={2} color="#0FF0FC" />
      <pointLight position={[0, 4, -4]} intensity={1.5} color="#3B82F6" />
      <EnterpriseParticles />
      <EnterpriseCentralPiece />
      <EnterpriseOrbitals />
    </>
  );
}

function ProductScene() {
  return (
    <>
      <Stars
        radius={100}
        depth={50}
        count={3000}
        factor={4}
        saturation={0}
        fade
      />
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh>
          <torusGeometry args={[1.5, 0.4, 8, 24]} />
          <meshPhongMaterial color="#3B82F6" />
        </mesh>
      </Float>
      <Float speed={3} rotationIntensity={0.8} floatIntensity={0.4}>
        <mesh>
          <torusGeometry args={[0.7, 0.2, 8, 16]} />
          <meshPhongMaterial color="#06B6D4" />
        </mesh>
      </Float>
    </>
  );
}

function StaffScene() {
  const count = 7;
  const radius = 1.8;
  const nodes = Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    return {
      id: i,
      pos: [Math.cos(angle) * radius, Math.sin(angle) * radius, 0] as [
        number,
        number,
        number,
      ],
    };
  });
  return (
    <>
      <Stars
        radius={100}
        depth={50}
        count={3000}
        factor={4}
        saturation={0}
        fade
      />
      {nodes.map((n) => (
        <Float
          key={n.id}
          speed={2}
          rotationIntensity={0.5}
          floatIntensity={0.5}
        >
          <mesh position={n.pos}>
            <sphereGeometry args={[0.3, 16, 16]} />
            <meshStandardMaterial color="#06B6D4" />
          </mesh>
        </Float>
      ))}
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.4}>
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.4, 16, 16]} />
          <meshStandardMaterial color="#3B82F6" />
        </mesh>
      </Float>
    </>
  );
}

const SceneContent = memo(({ type }: { type: HeroType }) => {
  switch (type) {
    case "home":
      return <HomeScene />;
    case "services":
      return <ServicesScene />;
    case "industries":
      return <IndustriesScene />;
    case "locations":
      return <LocationsScene />;
    case "clients":
      return <ClientsScene />;
    case "contact":
      return <ContactScene />;
    case "enterprise":
      return <EnterpriseScene />;
    case "product":
      return <ProductScene />;
    case "staff":
      return <StaffScene />;
    default:
      return <HomeScene />;
  }
});

SceneContent.displayName = "SceneContent";

const Hero3DScene = memo(({ type }: Hero3DSceneProps) => {
  return (
    <Suspense fallback={<div className="w-full h-full bg-slate-900" />}>
      <Canvas
        camera={{ position: [0, 0, 6] }}
        dpr={[1, 2]}
        style={{ width: "100%", height: "100%" }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <SceneContent type={type} />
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
});

Hero3DScene.displayName = "Hero3DScene";

export default Hero3DScene;
