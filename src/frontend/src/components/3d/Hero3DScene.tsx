import { Float, OrbitControls, Stars } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, memo, useMemo, useRef, useState } from "react";
import * as THREE from "three";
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
  | "staff"
  | "qr"
  | "ai-partners"
  | "agentforce"
  | "agent-builder"
  | "data-cloud"
  | "mulesoft"
  | "atlas"
  | "slack"
  | "agents"
  | "ai"
  | "sap";

interface Hero3DSceneProps {
  type: HeroType;
  scrollProgress?: number;
  mouseX?: number;
  mouseY?: number;
}

function ParticleConstellation() {
  const pointsRef = useRef<ThreePoints>(null);
  const count = 72;
  const { positions, velocities } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
      vel[i * 3] = (Math.random() - 0.5) * 0.004;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.004;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.002;
    }
    return { positions: pos, velocities: vel };
  }, []);

  useFrame(() => {
    if (!pointsRef.current) return;
    const pos = pointsRef.current.geometry.attributes.position as {
      array: Float32Array;
      needsUpdate: boolean;
    };
    for (let i = 0; i < count; i++) {
      pos.array[i * 3] += velocities[i * 3];
      pos.array[i * 3 + 1] += velocities[i * 3 + 1];
      pos.array[i * 3 + 2] += velocities[i * 3 + 2];
      // wrap around bounds
      if (Math.abs(pos.array[i * 3]) > 8) velocities[i * 3] *= -1;
      if (Math.abs(pos.array[i * 3 + 1]) > 5) velocities[i * 3 + 1] *= -1;
      if (Math.abs(pos.array[i * 3 + 2]) > 4) velocities[i * 3 + 2] *= -1;
    }
    pos.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#00d4ff"
        transparent
        opacity={0.85}
        sizeAttenuation
      />
    </points>
  );
}

// ─── Globe delivery center coordinates (lat/lon → 3D sphere surface) ───
function latLonToVec3(
  lat: number,
  lon: number,
  radius: number,
): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return [
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  ];
}

const GLOBE_RADIUS = 2.2;

const DELIVERY_CENTERS = [
  { name: "Hyderabad", lat: 17.4, lon: 78.5 },
  { name: "Dubai", lat: 25.2, lon: 55.3 },
  { name: "Singapore", lat: 1.3, lon: 103.8 },
  { name: "North America", lat: 43.7, lon: -79.4 },
] as const;

function GlobeWireframe({ reduced }: { reduced: boolean }) {
  const meshRef = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    if (reduced || !meshRef.current) return;
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.1;
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[GLOBE_RADIUS, 32, 24]} />
      <meshBasicMaterial color="#00d4ff" wireframe transparent opacity={0.18} />
    </mesh>
  );
}

function GlobeGlowSphere() {
  return (
    <mesh>
      <sphereGeometry args={[GLOBE_RADIUS * 0.98, 32, 24]} />
      <meshStandardMaterial
        color="#0a1b3f"
        emissive="#001a33"
        emissiveIntensity={0.6}
        transparent
        opacity={0.55}
      />
    </mesh>
  );
}

function DeliveryNode({
  lat,
  lon,
  reduced,
}: { lat: number; lon: number; reduced: boolean }) {
  const meshRef = useRef<Mesh>(null);
  const outerRef = useRef<Mesh>(null);
  const [x, y, z] = latLonToVec3(lat, lon, GLOBE_RADIUS);

  useFrame(({ clock }) => {
    if (reduced) return;
    const t = clock.getElapsedTime();
    const pulse = 1 + Math.sin(t * 2.4 + lat) * 0.35;
    if (meshRef.current) meshRef.current.scale.setScalar(pulse);
    if (outerRef.current) {
      outerRef.current.scale.setScalar(1 + Math.sin(t * 1.8 + lat) * 0.5);
      const mat = outerRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.25 + Math.sin(t * 1.8 + lat) * 0.15;
    }
  });

  return (
    <group position={[x, y, z]}>
      {/* Outer glow ring */}
      <mesh ref={outerRef}>
        <sphereGeometry args={[0.1, 12, 12]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.2} />
      </mesh>
      {/* Core node */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshStandardMaterial
          color="#00f0ff"
          emissive="#00d9ff"
          emissiveIntensity={2.5}
          metalness={0.3}
          roughness={0.1}
        />
      </mesh>
    </group>
  );
}

function EnergyArc({
  from,
  to,
  phaseOffset,
  reduced,
}: {
  from: [number, number, number];
  to: [number, number, number];
  phaseOffset: number;
  reduced: boolean;
}) {
  const matRef = useRef<THREE.LineBasicMaterial>(null);

  const positions = useMemo(() => {
    const [fx, fy, fz] = from;
    const [tx, ty, tz] = to;
    const midX = (fx + tx) / 2;
    const midY = (fy + ty) / 2 + GLOBE_RADIUS * 0.6;
    const midZ = (fz + tz) / 2;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(fx, fy, fz),
      new THREE.Vector3(midX, midY, midZ),
      new THREE.Vector3(tx, ty, tz),
    ]);
    const pts = curve.getPoints(40);
    const arr = new Float32Array(pts.length * 3);
    for (let i = 0; i < pts.length; i++) {
      arr[i * 3] = pts[i].x;
      arr[i * 3 + 1] = pts[i].y;
      arr[i * 3 + 2] = pts[i].z;
    }
    return arr;
  }, [from, to]);

  useFrame(({ clock }) => {
    if (reduced || !matRef.current) return;
    const t = (clock.getElapsedTime() * 0.5 + phaseOffset) % 1;
    matRef.current.opacity = 0.2 + Math.abs(Math.sin(t * Math.PI)) * 0.55;
  });

  return (
    <line>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial
        ref={matRef}
        color="#00f0ff"
        transparent
        opacity={reduced ? 0.4 : 0.55}
      />
    </line>
  );
}

function NeuralConstellation({
  scrollProgress,
  reduced,
  isMobile,
}: {
  scrollProgress: number;
  reduced: boolean;
  isMobile: boolean;
}) {
  const pointsRef = useRef<ThreePoints>(null);
  const count = isMobile ? 40 : 120;

  // opacity: 0 at scroll 0 → 1 at 15% → 0 at 40%
  const opacity = useMemo(() => {
    if (scrollProgress <= 0) return 0;
    if (scrollProgress <= 0.15) return scrollProgress / 0.15;
    if (scrollProgress <= 0.4) return 1 - (scrollProgress - 0.15) / 0.25;
    return 0;
  }, [scrollProgress]);

  const { positions, velocities } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = GLOBE_RADIUS + 0.5 + Math.random() * 2.5;
      const phi = Math.random() * Math.PI * 2;
      const theta = Math.random() * Math.PI;
      pos[i * 3] = r * Math.sin(theta) * Math.cos(phi);
      pos[i * 3 + 1] = r * Math.cos(theta);
      pos[i * 3 + 2] = r * Math.sin(theta) * Math.sin(phi);
      vel[i * 3] = (Math.random() - 0.5) * 0.003;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.003;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.002;
    }
    return { positions: pos, velocities: vel };
  }, [count]);

  useFrame(() => {
    if (reduced || !pointsRef.current) return;
    const pos = pointsRef.current.geometry.attributes.position as {
      array: Float32Array;
      needsUpdate: boolean;
    };
    for (let i = 0; i < count; i++) {
      pos.array[i * 3] += velocities[i * 3];
      pos.array[i * 3 + 1] += velocities[i * 3 + 1];
      pos.array[i * 3 + 2] += velocities[i * 3 + 2];
      const dist = Math.sqrt(
        pos.array[i * 3] ** 2 +
          pos.array[i * 3 + 1] ** 2 +
          pos.array[i * 3 + 2] ** 2,
      );
      if (dist < GLOBE_RADIUS + 0.3 || dist > GLOBE_RADIUS + 3.5) {
        velocities[i * 3] *= -1;
        velocities[i * 3 + 1] *= -1;
        velocities[i * 3 + 2] *= -1;
      }
    }
    pos.needsUpdate = true;
    const mat = pointsRef.current.material as THREE.PointsMaterial;
    mat.opacity = opacity * 0.9;
  });

  if (opacity <= 0.01) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#00d9ff"
        transparent
        opacity={opacity * 0.9}
        sizeAttenuation
      />
    </points>
  );
}

function GlobeSceneInner({
  scrollProgress,
  mouseX: _mouseX,
  mouseY,
  reduced,
  isMobile,
}: {
  scrollProgress: number;
  mouseX: number;
  mouseY: number;
  reduced: boolean;
  isMobile: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const hasSettled = useRef(false);
  const startTime = useRef<number | null>(null);
  const baseRotY = useRef(0);

  // Pre-compute node positions
  const nodePositions = useMemo(
    () => DELIVERY_CENTERS.map((c) => latLonToVec3(c.lat, c.lon, GLOBE_RADIUS)),
    [],
  );

  // Arc pairs: connect all 4 nodes with each other (6 pairs)
  const arcPairs = useMemo<
    [number, number, [number, number, number], [number, number, number]][]
  >(() => {
    const pairs: [
      number,
      number,
      [number, number, number],
      [number, number, number],
    ][] = [];
    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        pairs.push([i, j, nodePositions[i], nodePositions[j]]);
      }
    }
    return pairs;
  }, [nodePositions]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();

    if (startTime.current === null) startTime.current = t;
    const elapsed = t - startTime.current;

    // Rotation: 180° over 3s then settle to 0.1°/frame
    let rotY: number;
    if (!hasSettled.current && elapsed < 3) {
      rotY = (elapsed / 3) * Math.PI;
      baseRotY.current = rotY;
    } else {
      hasSettled.current = true;
      baseRotY.current += reduced ? 0 : 0.0017;
      rotY = baseRotY.current;
    }

    // Mouse parallax ±10° on X
    const targetTiltX = reduced ? 0 : mouseY * (Math.PI / 18);
    const currentTiltX = groupRef.current.rotation.x;
    groupRef.current.rotation.x += (targetTiltX - currentTiltX) * 0.05;
    groupRef.current.rotation.y = rotY;

    // Vary globe rotation speed slightly with scroll
    if (hasSettled.current && !reduced) {
      const scrollBoost = 1 + scrollProgress * 0.5;
      baseRotY.current += 0.0017 * (scrollBoost - 1);
    }
  });

  return (
    <group ref={groupRef}>
      <GlobeGlowSphere />
      <GlobeWireframe reduced={reduced} />
      {DELIVERY_CENTERS.map((c, _i) => (
        <DeliveryNode key={c.name} lat={c.lat} lon={c.lon} reduced={reduced} />
      ))}
      {arcPairs.map(([i, j, from, to]) => (
        <EnergyArc
          key={`arc-${i}-${j}`}
          from={from}
          to={to}
          phaseOffset={(i * 0.25 + j * 0.15) % 1}
          reduced={reduced}
        />
      ))}
      <NeuralConstellation
        scrollProgress={scrollProgress}
        reduced={reduced}
        isMobile={isMobile}
      />
    </group>
  );
}

function HomeScene({
  scrollProgress = 0,
  mouseX = 0,
  mouseY = 0,
}: {
  scrollProgress?: number;
  mouseX?: number;
  mouseY?: number;
}) {
  const reduced =
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;
  const isMobile =
    typeof window !== "undefined" ? window.innerWidth < 768 : false;

  return (
    <>
      <Stars
        radius={150}
        depth={80}
        count={isMobile ? 2000 : 5000}
        factor={3}
        saturation={0.1}
        fade
      />
      <pointLight position={[6, 6, 6]} intensity={5} color="#00f0ff" />
      <pointLight position={[-4, -4, 4]} intensity={3} color="#0052ff" />
      <pointLight position={[0, 5, -5]} intensity={2} color="#00d9ff" />
      <ambientLight intensity={0.12} />
      <GlobeSceneInner
        scrollProgress={scrollProgress}
        mouseX={mouseX}
        mouseY={mouseY}
        reduced={reduced}
        isMobile={isMobile}
      />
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
  const globeRef = useRef<Mesh>(null);
  const wireRef = useRef<Mesh>(null);
  const ring1Ref = useRef<Mesh>(null);
  const ring2Ref = useRef<Mesh>(null);
  const ring3Ref = useRef<Mesh>(null);
  const nodeRefs = useRef<(Mesh | null)[]>([]);

  const nodeDefs = useMemo(
    () => [
      { angle: 0.0, elev: 0.4, r: 3.2, color: "#00d4ff" },
      { angle: 0.9, elev: -0.3, r: 3.1, color: "#3B82F6" },
      { angle: 1.8, elev: 0.6, r: 3.3, color: "#00eeff" },
      { angle: 2.8, elev: -0.5, r: 3.0, color: "#00d4ff" },
      { angle: 3.9, elev: 0.2, r: 3.2, color: "#0090ff" },
      { angle: 4.8, elev: -0.2, r: 3.1, color: "#00eeff" },
      { angle: 5.7, elev: 0.5, r: 3.3, color: "#3B82F6" },
    ],
    [],
  );

  const connPairs = useMemo<[number, number][]>(
    () => [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 0],
      [0, 3],
      [1, 4],
    ],
    [],
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (globeRef.current) {
      globeRef.current.rotation.y = t * 0.12;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y = -t * 0.08;
      wireRef.current.rotation.x = Math.sin(t * 0.1) * 0.1;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.y = t * 0.35;
      ring1Ref.current.rotation.z = t * 0.1;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = t * 0.25;
      ring2Ref.current.rotation.z = -t * 0.15;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y = -t * 0.2;
      ring3Ref.current.rotation.x = t * 0.18;
    }
    nodeRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const nd = nodeDefs[i];
      const orbit = t * 0.18 + nd.angle;
      mesh.position.x = Math.cos(orbit) * nd.r * Math.cos(nd.elev);
      mesh.position.y = Math.sin(nd.elev) * nd.r + Math.sin(t * 0.5 + i) * 0.15;
      mesh.position.z = Math.sin(orbit) * nd.r * Math.cos(nd.elev);
      const pulse = 1 + Math.sin(t * 2 + i * 0.8) * 0.2;
      mesh.scale.setScalar(pulse);
    });
  });

  return (
    <>
      <Stars
        radius={120}
        depth={60}
        count={4000}
        factor={3}
        saturation={0.1}
        fade
      />
      <pointLight position={[5, 5, 5]} intensity={4} color="#00d4ff" />
      <pointLight position={[-5, -3, 3]} intensity={2.5} color="#0052ff" />
      <pointLight position={[0, 4, -4]} intensity={2} color="#00eeff" />
      <ambientLight intensity={0.2} />

      {/* Globe core */}
      <mesh ref={globeRef}>
        <sphereGeometry args={[1.6, 32, 32]} />
        <meshStandardMaterial
          color="#0a2a5e"
          emissive="#003a7a"
          emissiveIntensity={0.5}
          metalness={0.7}
          roughness={0.25}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Wireframe outer shell */}
      <mesh ref={wireRef}>
        <sphereGeometry args={[1.85, 18, 18]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={0.6}
          wireframe
          transparent
          opacity={0.22}
        />
      </mesh>

      {/* 3 orbiting torus rings at different angles */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 4, 0, Math.PI / 6]}>
        <torusGeometry args={[2.5, 0.022, 8, 100]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={1.1}
          transparent
          opacity={0.7}
        />
      </mesh>
      <mesh ref={ring2Ref} rotation={[Math.PI / 2, Math.PI / 5, 0]}>
        <torusGeometry args={[3.0, 0.016, 8, 100]} />
        <meshStandardMaterial
          color="#3B82F6"
          emissive="#0052ff"
          emissiveIntensity={0.9}
          transparent
          opacity={0.55}
        />
      </mesh>
      <mesh ref={ring3Ref} rotation={[0, Math.PI / 3, Math.PI / 4]}>
        <torusGeometry args={[3.6, 0.013, 8, 100]} />
        <meshStandardMaterial
          color="#00eeff"
          emissive="#00eeff"
          emissiveIntensity={0.7}
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* 7 location pin nodes as orbiting satellites */}
      {nodeDefs.map((nd, i) => (
        <mesh
          // biome-ignore lint/suspicious/noArrayIndexKey: stable positional orbit node
          key={`loc-node-${i}`}
          ref={(el) => {
            nodeRefs.current[i] = el;
          }}
          position={[
            Math.cos(nd.angle) * nd.r,
            Math.sin(nd.elev) * nd.r,
            Math.sin(nd.angle) * nd.r,
          ]}
        >
          <sphereGeometry args={[0.14, 12, 12]} />
          <meshStandardMaterial
            color={nd.color}
            emissive={nd.color}
            emissiveIntensity={2.0}
            metalness={0.4}
            roughness={0.1}
          />
        </mesh>
      ))}

      {/* Cylinder connection lines between nodes */}
      {connPairs.map(([a, b], _idx) => {
        const na = nodeDefs[a];
        const nb = nodeDefs[b];
        const ax = Math.cos(na.angle) * na.r * Math.cos(na.elev);
        const ay = Math.sin(na.elev) * na.r;
        const az = Math.sin(na.angle) * na.r * Math.cos(na.elev);
        const bx = Math.cos(nb.angle) * nb.r * Math.cos(nb.elev);
        const by = Math.sin(nb.elev) * nb.r;
        const bz = Math.sin(nb.angle) * nb.r * Math.cos(nb.elev);
        const midX = (ax + bx) / 2;
        const midY = (ay + by) / 2;
        const midZ = (az + bz) / 2;
        const dx = bx - ax;
        const dy = by - ay;
        const dz = bz - az;
        const length = Math.sqrt(dx * dx + dy * dy + dz * dz);
        return (
          // biome-ignore lint/suspicious/noArrayIndexKey: location connection cylinders
          <mesh key={`conn-${_idx}`} position={[midX, midY, midZ]}>
            <cylinderGeometry args={[0.005, 0.005, length, 4]} />
            <meshBasicMaterial color="#00d4ff" transparent opacity={0.2} />
          </mesh>
        );
      })}

      <ParticleConstellation />
    </>
  );
}

function QRScene() {
  const laserRef = useRef<THREE.Mesh>(null);
  const gridRef = useRef<THREE.Group>(null);
  const [particles] = useState(() =>
    Array.from({ length: 40 }, () => ({
      x: (Math.random() - 0.5) * 10,
      y: (Math.random() - 0.5) * 10,
      z: (Math.random() - 0.5) * 6,
      speed: 0.3 + Math.random() * 0.7,
      phase: Math.random() * Math.PI * 2,
    })),
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (laserRef.current) {
      // laser sweeps up and down like a scanner
      laserRef.current.position.y = Math.sin(t * 1.4) * 2.2;
      const mat = laserRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.55 + Math.sin(t * 3) * 0.35;
    }
    if (gridRef.current) {
      // gentle breathe-scale effect
      const s = 1 + Math.sin(t * 0.8) * 0.04;
      gridRef.current.scale.set(s, s, 1);
    }
  });

  // Build a QR-like decorative grid: 5x5 modules, some filled
  const modulePattern = [
    1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1,
  ];
  const allModules = Array.from({ length: 64 }, () =>
    Math.random() > 0.45 ? 1 : 0,
  );

  return (
    <>
      <Stars
        radius={100}
        depth={50}
        count={2500}
        factor={3}
        saturation={0}
        fade
      />
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 0, 6]} intensity={3} color="#00d4ff" />
      <pointLight position={[-5, 5, 4]} intensity={1.5} color="#3B82F6" />

      {/* Outer decorative ring */}
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.3}>
        <mesh rotation={[0.2, 0, 0]}>
          <torusGeometry args={[4.5, 0.05, 8, 80]} />
          <meshBasicMaterial color="#3B82F6" opacity={0.3} transparent />
        </mesh>
      </Float>

      {/* QR-pattern wireframe grid group */}
      <group ref={gridRef} position={[0, 0, 0]}>
        {/* Outer QR border frame */}
        <mesh position={[0, 0, -0.5]}>
          <boxGeometry args={[6.6, 6.6, 0.08]} />
          <meshStandardMaterial color="#0a1628" />
        </mesh>
        {/* Grid border glow outline */}
        <mesh position={[0, 0, -0.3]}>
          <boxGeometry args={[6.8, 6.8, 0.04]} />
          <meshBasicMaterial
            color="#00d4ff"
            opacity={0.5}
            transparent
            wireframe
          />
        </mesh>

        {/* Corner finder squares */}
        {(
          [
            [-2.2, 2.2],
            [2.2, 2.2],
            [-2.2, -2.2],
          ] as [number, number][]
        ).map(([cx, cy], _idx) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: fixed QR corner positions
          <group key={`corner-${_idx}`} position={[cx, cy, 0]}>
            <mesh>
              <boxGeometry args={[1.5, 1.5, 0.12]} />
              <meshStandardMaterial
                color="#1e3a5f"
                emissive="#3B82F6"
                emissiveIntensity={0.4}
              />
            </mesh>
            <mesh>
              <boxGeometry args={[1.6, 1.6, 0.06]} />
              <meshBasicMaterial
                color="#00d4ff"
                opacity={0.6}
                transparent
                wireframe
              />
            </mesh>
            <mesh>
              <boxGeometry args={[0.7, 0.7, 0.18]} />
              <meshStandardMaterial
                color="#3B82F6"
                emissive="#00d4ff"
                emissiveIntensity={1.2}
              />
            </mesh>
          </group>
        ))}

        {/* Fixed QR pattern (5x5 anchor pattern) */}
        {modulePattern.map((on, idx) => {
          if (!on) return null;
          const col = idx % 5;
          const row = Math.floor(idx / 5);
          return (
            <mesh
              // biome-ignore lint/suspicious/noArrayIndexKey: QR module grid position
              key={`pat-${idx}`}
              position={[(col - 2) * 0.52 + 2.2, (2 - row) * 0.52 - 2.2, 0.05]}
            >
              <boxGeometry args={[0.45, 0.45, 0.1]} />
              <meshStandardMaterial
                color="#3B82F6"
                emissive="#3B82F6"
                emissiveIntensity={0.6}
              />
            </mesh>
          );
        })}

        {/* Data modules (random 8x8 area) */}
        {allModules.map((on, idx) => {
          if (!on) return null;
          const col = idx % 8;
          const row = Math.floor(idx / 8);
          return (
            <mesh
              // biome-ignore lint/suspicious/noArrayIndexKey: QR data module grid
              key={`data-${idx}`}
              position={[
                (col - 3.5) * 0.46 - 0.3,
                (3.5 - row) * 0.46 - 0.3,
                0.05,
              ]}
            >
              <boxGeometry args={[0.38, 0.38, 0.08]} />
              <meshStandardMaterial
                color={on ? "#1e3a5f" : "#0a1628"}
                emissive="#00d4ff"
                emissiveIntensity={0.25}
              />
            </mesh>
          );
        })}
      </group>

      {/* Laser scan line */}
      <mesh ref={laserRef} position={[0, 0, 0.2]}>
        <planeGeometry args={[6.8, 0.08]} />
        <meshBasicMaterial color="#00d4ff" opacity={0.8} transparent />
      </mesh>

      {/* Floating data particles */}
      {particles.map((p, _idx) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: QR floating particles
        <mesh key={`qr-p-${_idx}`} position={[p.x, p.y, p.z]}>
          <sphereGeometry args={[0.06 + p.speed * 0.04, 6, 6]} />
          <meshBasicMaterial
            color={_idx % 3 === 0 ? "#00d4ff" : "#3B82F6"}
            opacity={0.7}
            transparent
          />
        </mesh>
      ))}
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

function AgentforceScene() {
  const coreRef = useRef<Mesh>(null);
  const coreWireRef = useRef<Mesh>(null);
  const agentRefs = useRef<(Mesh | null)[]>([]);
  const ring1Ref = useRef<Mesh>(null);
  const ring2Ref = useRef<Mesh>(null);

  const nodePositions = useMemo<[number, number, number][]>(
    () => [
      [-3.5, 1.8, 0.5],
      [3.5, 1.8, -0.5],
      [-3.8, -1.2, 0],
      [3.8, -1.0, 0.5],
      [0, 3.2, -1],
      [0, -3.0, 0.5],
    ],
    [],
  );

  const agentOrbitData = useMemo(
    () => [
      { r: 2.4, speed: 0.38, phase: 0, elev: 0.3, color: "#00d4ff" },
      {
        r: 2.4,
        speed: 0.38,
        phase: (Math.PI * 2) / 3,
        elev: -0.2,
        color: "#3B82F6",
      },
      {
        r: 2.4,
        speed: 0.38,
        phase: (Math.PI * 4) / 3,
        elev: 0.15,
        color: "#00eeff",
      },
    ],
    [],
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.22;
      coreRef.current.rotation.x = t * 0.14;
    }
    if (coreWireRef.current) {
      coreWireRef.current.rotation.y = -t * 0.18;
      coreWireRef.current.rotation.x = t * 0.1;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.3;
      ring1Ref.current.rotation.z = t * 0.12;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = t * 0.24;
      ring2Ref.current.rotation.x = -t * 0.16;
    }
    agentOrbitData.forEach((orb, i) => {
      const mesh = agentRefs.current[i];
      if (!mesh) return;
      const angle = t * orb.speed + orb.phase;
      mesh.position.x = Math.cos(angle) * orb.r;
      mesh.position.y = Math.sin(orb.elev * 2 + t * 0.2) * 0.6;
      mesh.position.z = Math.sin(angle) * orb.r;
      mesh.rotation.y = t * 0.9;
      const pulse = 1 + Math.sin(t * 2.5 + i) * 0.18;
      mesh.scale.setScalar(pulse);
    });
  });

  return (
    <>
      <Stars
        radius={120}
        depth={60}
        count={4000}
        factor={3}
        saturation={0.1}
        fade
      />
      <pointLight position={[5, 5, 5]} intensity={5} color="#00d4ff" />
      <pointLight position={[-5, -3, 3]} intensity={3} color="#0052ff" />
      <pointLight position={[0, 4, -4]} intensity={2.5} color="#00eeff" />
      <ambientLight intensity={0.2} />

      {/* Atlas Core */}
      <mesh ref={coreRef}>
        <dodecahedronGeometry args={[1.2, 0]} />
        <meshStandardMaterial
          color="#0052ff"
          emissive="#00d4ff"
          emissiveIntensity={0.55}
          metalness={0.75}
          roughness={0.12}
          transparent
          opacity={0.85}
        />
      </mesh>
      <mesh ref={coreWireRef}>
        <dodecahedronGeometry args={[1.35, 0]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={1.8}
          wireframe
          transparent
          opacity={0.45}
        />
      </mesh>

      {/* Orbital rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 3.5, 0, Math.PI / 6]}>
        <torusGeometry args={[2.4, 0.02, 8, 100]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={1.3}
          transparent
          opacity={0.65}
        />
      </mesh>
      <mesh ref={ring2Ref} rotation={[0, Math.PI / 5, Math.PI / 3]}>
        <torusGeometry args={[3.2, 0.015, 8, 100]} />
        <meshStandardMaterial
          color="#3B82F6"
          emissive="#0052ff"
          emissiveIntensity={0.9}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* 3 orbiting agent spheres */}
      {agentOrbitData.map((orb, i) => (
        <mesh
          // biome-ignore lint/suspicious/noArrayIndexKey: stable orbit index
          key={`agent-orb-${i}`}
          ref={(el) => {
            agentRefs.current[i] = el;
          }}
          position={[
            Math.cos(orb.phase) * orb.r,
            0,
            Math.sin(orb.phase) * orb.r,
          ]}
        >
          <sphereGeometry args={[0.28, 16, 16]} />
          <meshStandardMaterial
            color={orb.color}
            emissive={orb.color}
            emissiveIntensity={2.2}
            metalness={0.4}
            roughness={0.1}
          />
        </mesh>
      ))}

      {/* Neural network nodes */}
      {nodePositions.map((pos, i) => (
        <Float
          // biome-ignore lint/suspicious/noArrayIndexKey: stable positional node
          key={`nn-node-${i}`}
          speed={1.2 + i * 0.2}
          rotationIntensity={0.3}
          floatIntensity={0.4}
        >
          <mesh position={pos}>
            <octahedronGeometry args={[0.18]} />
            <meshStandardMaterial
              color="#00eeff"
              emissive="#00d4ff"
              emissiveIntensity={1.8}
              metalness={0.5}
              roughness={0.15}
            />
          </mesh>
        </Float>
      ))}

      <ParticleConstellation />
    </>
  );
}

function AIPartnersScene() {
  const hubRef = useRef<Mesh>(null);
  const hubWireRef = useRef<Mesh>(null);
  const nodeRefs = useRef<(Mesh | null)[]>([]);
  const glowRefs = useRef<(Mesh | null)[]>([]);

  const neuralNodes = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const r = 2.8;
        const elev = i % 3 === 0 ? 0.5 : i % 3 === 1 ? -0.4 : 0.0;
        const colors = [
          "#00d4ff",
          "#3B82F6",
          "#00eeff",
          "#0090ff",
          "#00d4ff",
          "#60A5FA",
          "#00eeff",
          "#3B82F6",
        ];
        return { angle, r, elev, color: colors[i] };
      }),
    [],
  );

  const synapsePairs = useMemo<[number, number][]>(
    () => [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 0],
      [0, 4],
      [1, 5],
      [2, 6],
    ],
    [],
  );

  const dataParticles = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        x: (Math.random() - 0.5) * 14,
        y: (Math.random() - 0.5) * 10,
        z: (Math.random() - 0.5) * 8,
        speed: 0.3 + Math.random() * 0.6,
        phase: (i / 30) * Math.PI * 2,
      })),
    [],
  );

  const particleRefs = useRef<(Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (hubRef.current) {
      hubRef.current.rotation.x = t * 0.14;
      hubRef.current.rotation.y = t * 0.2;
    }
    if (hubWireRef.current) {
      hubWireRef.current.rotation.x = -t * 0.12;
      hubWireRef.current.rotation.y = t * 0.18;
    }
    neuralNodes.forEach((_nd, i) => {
      const mesh = nodeRefs.current[i];
      const glow = glowRefs.current[i];
      if (!mesh) return;
      const orbit = t * 0.22 + _nd.angle;
      mesh.position.x = Math.cos(orbit) * _nd.r * Math.cos(_nd.elev);
      mesh.position.y =
        Math.sin(_nd.elev) * _nd.r + Math.sin(t * 0.7 + i) * 0.2;
      mesh.position.z = Math.sin(orbit) * _nd.r * Math.cos(_nd.elev);
      const pulse = 1 + Math.sin(t * 2.5 + i * 1.1) * 0.3;
      if (glow) {
        glow.position.copy(mesh.position);
        glow.scale.setScalar(pulse * 1.6);
      }
    });
    particleRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const pd = dataParticles[i];
      mesh.position.x = pd.x + Math.sin(t * pd.speed + pd.phase) * 1.5;
      mesh.position.y = pd.y + Math.cos(t * pd.speed * 0.7 + pd.phase) * 1.2;
      mesh.position.z =
        pd.z + Math.sin(t * pd.speed * 0.5 + pd.phase + 1) * 0.8;
    });
  });

  return (
    <>
      <Stars
        radius={130}
        depth={70}
        count={5000}
        factor={3}
        saturation={0.15}
        fade
      />
      <pointLight position={[5, 5, 5]} intensity={4} color="#00d4ff" />
      <pointLight position={[-5, -3, 3]} intensity={2.5} color="#3B82F6" />
      <pointLight position={[0, 4, -4]} intensity={2} color="#00eeff" />
      <ambientLight intensity={0.15} />

      {/* Central icosahedron hub */}
      <mesh ref={hubRef}>
        <icosahedronGeometry args={[1.2, 1]} />
        <meshStandardMaterial
          color="#0052ff"
          emissive="#00d4ff"
          emissiveIntensity={0.55}
          metalness={0.7}
          roughness={0.15}
          transparent
          opacity={0.85}
        />
      </mesh>
      <mesh ref={hubWireRef}>
        <icosahedronGeometry args={[1.26, 1]} />
        <meshStandardMaterial
          color="#00eeff"
          emissive="#00d4ff"
          emissiveIntensity={1.6}
          wireframe
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* 8 neural nodes + glow halos */}
      {neuralNodes.map((_nd, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: stable neural node positions
        <group key={`neural-${i}`}>
          {/* glow halo */}
          <mesh
            ref={(el) => {
              glowRefs.current[i] = el;
            }}
            position={[
              Math.cos(_nd.angle) * _nd.r,
              0,
              Math.sin(_nd.angle) * _nd.r,
            ]}
          >
            <sphereGeometry args={[0.18, 8, 8]} />
            <meshStandardMaterial
              color={_nd.color}
              emissive={_nd.color}
              emissiveIntensity={0.4}
              transparent
              opacity={0.18}
            />
          </mesh>
          {/* solid node */}
          <mesh
            ref={(el) => {
              nodeRefs.current[i] = el;
            }}
            position={[
              Math.cos(_nd.angle) * _nd.r,
              0,
              Math.sin(_nd.angle) * _nd.r,
            ]}
          >
            <sphereGeometry args={[0.16, 14, 14]} />
            <meshStandardMaterial
              color={_nd.color}
              emissive={_nd.color}
              emissiveIntensity={2.2}
              metalness={0.5}
              roughness={0.1}
            />
          </mesh>
        </group>
      ))}

      {/* Synapse connection cylinders between nodes */}
      {synapsePairs.map(([a, b], _idx) => {
        const na = neuralNodes[a];
        const nb = neuralNodes[b];
        const ax = Math.cos(na.angle) * na.r * Math.cos(na.elev);
        const ay = Math.sin(na.elev) * na.r;
        const az = Math.sin(na.angle) * na.r * Math.cos(na.elev);
        const bx = Math.cos(nb.angle) * nb.r * Math.cos(nb.elev);
        const by = Math.sin(nb.elev) * nb.r;
        const bz = Math.sin(nb.angle) * nb.r * Math.cos(nb.elev);
        const midX = (ax + bx) / 2;
        const midY = (ay + by) / 2;
        const midZ = (az + bz) / 2;
        const dx = bx - ax;
        const dy = by - ay;
        const dz = bz - az;
        const length = Math.sqrt(dx * dx + dy * dy + dz * dz);
        return (
          // biome-ignore lint/suspicious/noArrayIndexKey: synapse connection cylinders
          <mesh key={`syn-${_idx}`} position={[midX, midY, midZ]}>
            <cylinderGeometry args={[0.007, 0.007, length, 4]} />
            <meshBasicMaterial color="#00d4ff" transparent opacity={0.18} />
          </mesh>
        );
      })}

      {/* Data flow particles */}
      {dataParticles.map((pd, _idx) => (
        <mesh
          // biome-ignore lint/suspicious/noArrayIndexKey: AI data flow particles
          key={`ai-particle-${_idx}`}
          ref={(el) => {
            particleRefs.current[_idx] = el;
          }}
          position={[pd.x, pd.y, pd.z]}
        >
          <sphereGeometry args={[0.05, 6, 6]} />
          <meshBasicMaterial
            color={
              _idx % 3 === 0
                ? "#00d4ff"
                : _idx % 3 === 1
                  ? "#3B82F6"
                  : "#00eeff"
            }
            transparent
            opacity={0.65}
          />
        </mesh>
      ))}

      <ParticleConstellation />
    </>
  );
}

function AgentBuilderScene() {
  const centralRef = useRef<Mesh>(null);
  const ring1Ref = useRef<Mesh>(null);
  const ring2Ref = useRef<Mesh>(null);
  const nodeRefs = useRef<(Mesh | null)[]>([]);
  const lineGroupRef = useRef<THREE.Group>(null);

  const nodes = useMemo(
    () => [
      { angle: 0, r: 2.8, color: "#00d4ff", size: 0.18 },
      { angle: Math.PI * 0.4, r: 2.6, color: "#3B82F6", size: 0.14 },
      { angle: Math.PI * 0.8, r: 3.0, color: "#00eeff", size: 0.16 },
      { angle: Math.PI * 1.2, r: 2.7, color: "#0090ff", size: 0.14 },
      { angle: Math.PI * 1.6, r: 2.9, color: "#00d4ff", size: 0.16 },
      { angle: Math.PI * 0.2, r: 3.2, color: "#00ccff", size: 0.12 },
    ],
    [],
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (centralRef.current) {
      centralRef.current.rotation.y = t * 0.25;
      centralRef.current.rotation.x = t * 0.15;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.3;
      ring1Ref.current.rotation.y = t * 0.1;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = t * 0.2;
      ring2Ref.current.rotation.z = -t * 0.15;
    }
    if (lineGroupRef.current) {
      lineGroupRef.current.rotation.y = t * 0.08;
    }
    nodeRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const nd = nodes[i];
      const orbit = t * 0.2 + nd.angle;
      mesh.position.x = Math.cos(orbit) * nd.r;
      mesh.position.y = Math.sin(t * 0.6 + i * 1.0) * 0.5;
      mesh.position.z = Math.sin(orbit) * nd.r * 0.4;
      const pulse = 1 + Math.sin(t * 2.5 + i) * 0.25;
      mesh.scale.setScalar(pulse);
    });
  });

  return (
    <>
      <Stars
        radius={120}
        depth={60}
        count={3500}
        factor={3}
        saturation={0.1}
        fade
      />
      <pointLight position={[4, 4, 4]} intensity={5} color="#00d4ff" />
      <pointLight position={[-4, -2, 3]} intensity={3} color="#0052ff" />
      <pointLight position={[0, 5, -3]} intensity={2} color="#00eeff" />
      <ambientLight intensity={0.2} />

      {/* Central bot-like octahedron */}
      <mesh ref={centralRef}>
        <octahedronGeometry args={[1.2, 0]} />
        <meshStandardMaterial
          color="#0052ff"
          emissive="#00d4ff"
          emissiveIntensity={0.6}
          metalness={0.8}
          roughness={0.1}
          wireframe={false}
          transparent
          opacity={0.85}
        />
      </mesh>
      {/* Wireframe overlay */}
      <mesh rotation={[0.3, 0.3, 0]}>
        <octahedronGeometry args={[1.25, 0]} />
        <meshBasicMaterial
          color="#00d4ff"
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Orbit rings representing workflow connections */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[2.0, 0.022, 8, 100]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={1.4}
          transparent
          opacity={0.8}
        />
      </mesh>
      <mesh ref={ring2Ref} rotation={[0, Math.PI / 3, Math.PI / 5]}>
        <torusGeometry args={[2.6, 0.016, 8, 100]} />
        <meshStandardMaterial
          color="#3B82F6"
          emissive="#0052ff"
          emissiveIntensity={1.0}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Workflow node satellites */}
      {nodes.map((nd) => (
        <mesh
          key={`ab-node-${nd.angle.toFixed(3)}`}
          ref={(el) => {
            nodeRefs.current[nodes.indexOf(nd)] = el;
          }}
          position={[
            Math.cos(nd.angle) * nd.r,
            0,
            Math.sin(nd.angle) * nd.r * 0.4,
          ]}
        >
          <boxGeometry args={[nd.size * 1.4, nd.size * 1.4, nd.size * 1.4]} />
          <meshStandardMaterial
            color={nd.color}
            emissive={nd.color}
            emissiveIntensity={2.0}
            metalness={0.4}
            roughness={0.1}
          />
        </mesh>
      ))}

      {/* Connector lines from center to nodes */}
      <group ref={lineGroupRef}>
        {nodes.map((nd) => {
          const x = Math.cos(nd.angle) * nd.r;
          const z = Math.sin(nd.angle) * nd.r * 0.4;
          const length = Math.sqrt(x * x + z * z);
          return (
            <mesh
              key={`ab-line-${nd.angle.toFixed(3)}`}
              position={[x / 2, 0, z / 2]}
            >
              <cylinderGeometry args={[0.007, 0.007, length, 4]} />
              <meshBasicMaterial color="#00d4ff" transparent opacity={0.3} />
            </mesh>
          );
        })}
      </group>

      <ParticleConstellation />
    </>
  );
}

function DataCloudScene() {
  const cloudCoreRef = useRef<Mesh>(null);
  const ring1Ref = useRef<Mesh>(null);
  const ring2Ref = useRef<Mesh>(null);
  const ring3Ref = useRef<Mesh>(null);
  const dbNodeRefs = useRef<(Mesh | null)[]>([]);
  const streamRefs = useRef<(Mesh | null)[]>([]);

  const dbNodes = useMemo(
    () => [
      { angle: 0, r: 3.0, color: "#00d4ff", size: 0.22 },
      { angle: Math.PI * 0.5, r: 2.8, color: "#3B82F6", size: 0.18 },
      { angle: Math.PI, r: 3.1, color: "#00eeff", size: 0.2 },
      { angle: Math.PI * 1.5, r: 2.9, color: "#0090ff", size: 0.18 },
      { angle: Math.PI * 0.25, r: 3.5, color: "#00ccff", size: 0.14 },
      { angle: Math.PI * 0.75, r: 3.3, color: "#00d4ff", size: 0.14 },
    ],
    [],
  );

  const streams = useMemo(
    () => [
      { x: -1.5, z: 0.5, speed: 0.9 },
      { x: 1.2, z: -0.8, speed: 1.1 },
      { x: 0.3, z: 1.5, speed: 0.7 },
      { x: -0.8, z: -1.2, speed: 1.3 },
    ],
    [],
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (cloudCoreRef.current) {
      cloudCoreRef.current.rotation.y = t * 0.15;
      const pulse = 1 + Math.sin(t * 1.0) * 0.04;
      cloudCoreRef.current.scale.setScalar(pulse);
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.25;
      ring1Ref.current.rotation.y = t * 0.08;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = t * 0.18;
      ring2Ref.current.rotation.z = -t * 0.12;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y = -t * 0.22;
      ring3Ref.current.rotation.x = t * 0.15;
    }
    dbNodeRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const nd = dbNodes[i];
      const orbit = t * 0.18 + nd.angle;
      mesh.position.x = Math.cos(orbit) * nd.r;
      mesh.position.y = Math.sin(t * 0.5 + i * 0.9) * 0.6;
      mesh.position.z = Math.sin(orbit) * nd.r * 0.5;
      const pulse = 1 + Math.sin(t * 2.0 + i * 0.7) * 0.2;
      mesh.scale.setScalar(pulse);
    });
    streamRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const s = streams[i];
      mesh.position.y = ((t * s.speed + i * 2.0) % 8.0) - 4.0;
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.3 + Math.sin(t * 3 + i) * 0.2;
    });
  });

  return (
    <>
      <Stars
        radius={120}
        depth={60}
        count={4000}
        factor={3}
        saturation={0.1}
        fade
      />
      <pointLight position={[4, 4, 4]} intensity={5} color="#00d4ff" />
      <pointLight position={[-4, -2, 3]} intensity={3} color="#0052ff" />
      <pointLight position={[0, 5, -3]} intensity={2} color="#00eeff" />
      <ambientLight intensity={0.2} />

      {/* Cloud core — sphere with glow rings */}
      <group>
        <mesh ref={cloudCoreRef}>
          <sphereGeometry args={[1.3, 32, 32]} />
          <meshStandardMaterial
            color="#0a2a5e"
            emissive="#003a7a"
            emissiveIntensity={0.7}
            metalness={0.6}
            roughness={0.2}
            transparent
            opacity={0.9}
          />
        </mesh>
        {/* Glow wireframe shell */}
        <mesh>
          <sphereGeometry args={[1.5, 18, 18]} />
          <meshBasicMaterial
            color="#00d4ff"
            wireframe
            transparent
            opacity={0.2}
          />
        </mesh>
      </group>

      {/* 3 layered data rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 6, 0, 0]}>
        <torusGeometry args={[2.2, 0.025, 8, 100]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={1.3}
          transparent
          opacity={0.75}
        />
      </mesh>
      <mesh ref={ring2Ref} rotation={[Math.PI / 2, Math.PI / 4, 0]}>
        <torusGeometry args={[2.8, 0.018, 8, 100]} />
        <meshStandardMaterial
          color="#3B82F6"
          emissive="#0052ff"
          emissiveIntensity={1.0}
          transparent
          opacity={0.55}
        />
      </mesh>
      <mesh ref={ring3Ref} rotation={[0, Math.PI / 3, Math.PI / 5]}>
        <torusGeometry args={[3.5, 0.013, 8, 100]} />
        <meshStandardMaterial
          color="#00eeff"
          emissive="#00eeff"
          emissiveIntensity={0.8}
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Database node satellites — cylinder-like (box+sphere) */}
      {dbNodes.map((nd) => (
        <mesh
          key={`dc-node-${nd.angle.toFixed(3)}`}
          ref={(el) => {
            dbNodeRefs.current[dbNodes.indexOf(nd)] = el;
          }}
          position={[
            Math.cos(nd.angle) * nd.r,
            0,
            Math.sin(nd.angle) * nd.r * 0.5,
          ]}
        >
          <cylinderGeometry args={[nd.size, nd.size, nd.size * 1.5, 8]} />
          <meshStandardMaterial
            color={nd.color}
            emissive={nd.color}
            emissiveIntensity={1.8}
            metalness={0.5}
            roughness={0.1}
          />
        </mesh>
      ))}

      {/* Upward flowing data streams */}
      {streams.map((s) => (
        <mesh
          key={`dc-stream-${s.x}-${s.z}`}
          ref={(el) => {
            streamRefs.current[streams.indexOf(s)] = el;
          }}
          position={[s.x, 0, s.z]}
        >
          <cylinderGeometry args={[0.012, 0.012, 1.5, 4]} />
          <meshBasicMaterial color="#00d4ff" transparent opacity={0.4} />
        </mesh>
      ))}

      <ParticleConstellation />
    </>
  );
}

function MuleSoftScene() {
  const hubRef = useRef<Mesh>(null);
  const outerRingRef = useRef<Mesh>(null);
  const apiNodeRefs = useRef<(Mesh | null)[]>([]);
  const connGroupRef = useRef<THREE.Group>(null);

  const apiNodes = useMemo(
    () => [
      { angle: 0, r: 3.2, color: "#00d4ff", label: "SAP" },
      { angle: Math.PI * (2 / 7), r: 3.0, color: "#3B82F6", label: "Oracle" },
      { angle: Math.PI * (4 / 7), r: 3.3, color: "#00eeff", label: "AWS" },
      { angle: Math.PI * (6 / 7), r: 3.1, color: "#0090ff", label: "Workday" },
      {
        angle: Math.PI * (8 / 7),
        r: 3.2,
        color: "#00ccff",
        label: "SalesForce",
      },
      { angle: Math.PI * (10 / 7), r: 3.0, color: "#00d4ff", label: "ERP" },
      { angle: Math.PI * (12 / 7), r: 3.1, color: "#3B82F6", label: "Legacy" },
    ],
    [],
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (hubRef.current) {
      hubRef.current.rotation.y = t * 0.2;
      hubRef.current.rotation.x = t * 0.1;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.12;
      outerRingRef.current.rotation.y = t * 0.06;
    }
    if (connGroupRef.current) {
      connGroupRef.current.rotation.y = t * 0.1;
    }
    apiNodeRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const nd = apiNodes[i];
      const orbit = t * 0.15 + nd.angle;
      mesh.position.x = Math.cos(orbit) * nd.r;
      mesh.position.y = Math.sin(t * 0.4 + i * 0.8) * 0.4;
      mesh.position.z = Math.sin(orbit) * nd.r * 0.45;
      const pulse = 1 + Math.sin(t * 1.8 + i * 0.9) * 0.18;
      mesh.scale.setScalar(pulse);
    });
  });

  return (
    <>
      <Stars
        radius={120}
        depth={60}
        count={4000}
        factor={3}
        saturation={0.1}
        fade
      />
      <pointLight position={[4, 4, 4]} intensity={5} color="#00d4ff" />
      <pointLight position={[-4, -2, 3]} intensity={3} color="#0052ff" />
      <pointLight position={[0, 5, -3]} intensity={2} color="#00eeff" />
      <ambientLight intensity={0.2} />

      {/* Central integration hub */}
      <mesh ref={hubRef}>
        <icosahedronGeometry args={[1.1, 1]} />
        <meshStandardMaterial
          color="#0052ff"
          emissive="#00d4ff"
          emissiveIntensity={0.55}
          metalness={0.75}
          roughness={0.12}
          transparent
          opacity={0.88}
        />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshBasicMaterial
          color="#00eeff"
          wireframe
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Outer connection ring */}
      <mesh ref={outerRingRef} rotation={[Math.PI / 5, 0, Math.PI / 6]}>
        <torusGeometry args={[2.5, 0.02, 8, 100]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={1.2}
          transparent
          opacity={0.65}
        />
      </mesh>

      {/* API system node satellites */}
      {apiNodes.map((nd) => (
        <mesh
          key={`ms-node-${nd.label}`}
          ref={(el) => {
            apiNodeRefs.current[apiNodes.indexOf(nd)] = el;
          }}
          position={[
            Math.cos(nd.angle) * nd.r,
            0,
            Math.sin(nd.angle) * nd.r * 0.45,
          ]}
        >
          <octahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial
            color={nd.color}
            emissive={nd.color}
            emissiveIntensity={2.2}
            metalness={0.4}
            roughness={0.1}
          />
        </mesh>
      ))}

      {/* Connector lines from hub to API nodes */}
      <group ref={connGroupRef}>
        {apiNodes.map((nd) => {
          const x = Math.cos(nd.angle) * nd.r;
          const z = Math.sin(nd.angle) * nd.r * 0.45;
          const length = Math.sqrt(x * x + z * z);
          const colors = ["#00d4ff", "#3B82F6", "#00eeff", "#0090ff"];
          const colorIdx = [
            "SAP",
            "Oracle",
            "AWS",
            "Workday",
            "SalesForce",
            "ERP",
            "Legacy",
          ].indexOf(nd.label);
          return (
            <mesh key={`ms-conn-${nd.label}`} position={[x / 2, 0, z / 2]}>
              <cylinderGeometry args={[0.008, 0.008, length, 4]} />
              <meshBasicMaterial
                color={colors[colorIdx % colors.length]}
                transparent
                opacity={0.35}
              />
            </mesh>
          );
        })}
      </group>

      <ParticleConstellation />
    </>
  );
}

const NEURAL_DATA = Array.from({ length: 10 }, (_, i) => ({
  id: `neural-${i}`,
}));

function AtlasScene() {
  const coreRef = useRef<Mesh>(null);
  const wireRef = useRef<Mesh>(null);
  const ring1Ref = useRef<Mesh>(null);
  const ring2Ref = useRef<Mesh>(null);
  const reactNodeRefs = useRef<(Mesh | null)[]>([]);
  const neuralRefs = useRef<(Mesh | null)[]>([]);

  const reactColors = [
    { id: "rn-0", color: "#f59e0b" },
    { id: "rn-1", color: "#60a5fa" },
    { id: "rn-2", color: "#00d4ff" },
  ];

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.x = t * 0.12;
      coreRef.current.rotation.y = t * 0.18;
      coreRef.current.rotation.z = t * 0.08;
    }
    if (wireRef.current) {
      wireRef.current.rotation.x = -t * 0.14;
      wireRef.current.rotation.y = -t * 0.16;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.22;
      ring1Ref.current.rotation.y = t * 0.1;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -t * 0.15;
      ring2Ref.current.rotation.z = t * 0.18;
    }
    reactNodeRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const angle = t * 0.25 + (i / 3) * Math.PI * 2;
      mesh.position.x = Math.cos(angle) * 3.2;
      mesh.position.y = Math.sin(t * 0.5 + i) * 0.3;
      mesh.position.z = Math.sin(angle) * 3.2;
      mesh.rotation.y = t * 0.8;
    });
    neuralRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const phi = ((i + 1) / 11) * Math.PI;
      const theta = ((i * 137.5) / 180) * Math.PI;
      const r = 2.5 + (i % 3) * 1.0;
      mesh.position.x = r * Math.sin(phi) * Math.cos(theta);
      mesh.position.y = r * Math.cos(phi);
      mesh.position.z = r * Math.sin(phi) * Math.sin(theta);
      const pulse = 1 + Math.sin(t * 2 + i) * 0.15;
      mesh.scale.setScalar(pulse);
    });
  });

  return (
    <>
      <Stars
        radius={120}
        depth={60}
        count={4000}
        factor={3}
        saturation={0.1}
        fade
      />
      <pointLight position={[5, 5, 5]} intensity={2} color="#3B82F6" />
      <pointLight position={[-5, -3, 3]} intensity={1.5} color="#00d4ff" />
      <pointLight position={[0, 4, -4]} intensity={1} color="#f59e0b" />
      <ambientLight intensity={0.15} />

      {/* Central dodecahedron */}
      <mesh ref={coreRef}>
        <dodecahedronGeometry args={[1.6, 0]} />
        <meshStandardMaterial
          color="#1a3a6e"
          emissive="#3B82F6"
          emissiveIntensity={0.6}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Wireframe icosahedron wrapper */}
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[2.2, 1]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={1.2}
          wireframe
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* 3 ReAct orbital nodes */}
      {reactColors.map((item, i) => (
        <mesh
          key={item.id}
          ref={(el) => {
            reactNodeRefs.current[i] = el;
          }}
          position={[
            Math.cos((i / 3) * Math.PI * 2) * 3.2,
            0,
            Math.sin((i / 3) * Math.PI * 2) * 3.2,
          ]}
        >
          <sphereGeometry args={[0.3, 16, 16]} />
          <meshStandardMaterial
            color={item.color}
            emissive={item.color}
            emissiveIntensity={0.9}
            metalness={0.5}
            roughness={0.1}
          />
        </mesh>
      ))}

      {/* Connection lines from center to ReAct nodes */}
      {reactColors.map((item, i) => {
        const angle = (i / 3) * Math.PI * 2;
        const x = Math.cos(angle) * 3.2;
        const z = Math.sin(angle) * 3.2;
        const length = Math.sqrt(x * x + z * z);
        return (
          <mesh key={`${item.id}-line`} position={[x / 2, 0, z / 2]}>
            <cylinderGeometry args={[0.01, 0.01, length, 4]} />
            <meshBasicMaterial color="#00d4ff" transparent opacity={0.25} />
          </mesh>
        );
      })}

      {/* 10 neural network nodes */}
      {NEURAL_DATA.map((n, i) => (
        <mesh
          key={n.id}
          ref={(el) => {
            neuralRefs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.15, 12, 12]} />
          <meshStandardMaterial
            color="#3B82F6"
            emissive="#3B82F6"
            emissiveIntensity={0.7}
            metalness={0.4}
            roughness={0.2}
          />
        </mesh>
      ))}

      {/* 2 torus rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[2.8, 0.03, 8, 80]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={1.0}
          transparent
          opacity={0.6}
        />
      </mesh>
      <mesh ref={ring2Ref} rotation={[0, Math.PI / 3, Math.PI / 6]}>
        <torusGeometry args={[3.8, 0.03, 8, 80]} />
        <meshStandardMaterial
          color="#3B82F6"
          emissive="#3B82F6"
          emissiveIntensity={0.8}
          transparent
          opacity={0.5}
        />
      </mesh>

      <ParticleConstellation />
    </>
  );
}

const PANEL_DATA = Array.from({ length: 8 }, (_, i) => ({
  id: `panel-${i}-static`,
  angle: (i / 8) * Math.PI * 2,
  radius: 2.8 + (i % 3) * 0.35,
  yOffset: (i - 3.5) * 0.25,
}));

const MSG_DATA = Array.from({ length: 20 }, (_, i) => ({
  id: `msg-${i}-static`,
  angleOffset: (i / 20) * Math.PI * 2,
}));

const CONN_DATA = Array.from({ length: 6 }, (_, i) => ({
  id: `conn-${i}-static`,
  angle: (i / 8) * Math.PI * 2,
}));

const TEMPLATE_DATA = Array.from({ length: 12 }, (_, i) => ({
  id: `tmpl-${i}-static`,
  angle: (i / 12) * Math.PI * 2,
}));

function SlackScene() {
  const coreRef = useRef<Mesh>(null);
  const ringRef = useRef<Mesh>(null);
  const panelRefs = useRef<(Mesh | null)[]>([]);
  const msgRefs = useRef<(Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.x = t * 0.1;
      coreRef.current.rotation.y = t * 0.15;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = t * 0.08;
      ringRef.current.rotation.z = t * 0.12;
    }
    panelRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const angle = t * 0.12 + (i / 8) * Math.PI * 2;
      const r = 2.8 + (i % 2) * 1.0;
      mesh.position.x = Math.cos(angle) * r;
      mesh.position.y = ((i % 5) - 2) * 0.4;
      mesh.position.z = Math.sin(angle) * r;
      mesh.rotation.y = -angle;
    });
    msgRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const angle = t * 0.35 + (i / 20) * Math.PI * 2;
      const r = 2.8 + (i % 3) * 0.5;
      mesh.position.x = Math.cos(angle) * r;
      mesh.position.y = Math.sin(t * 0.8 + i) * 0.5;
      mesh.position.z = Math.sin(angle) * r;
    });
  });

  return (
    <>
      <Stars
        radius={120}
        depth={60}
        count={3500}
        factor={3}
        saturation={0.1}
        fade
      />
      <pointLight position={[5, 5, 5]} intensity={2} color="#3B82F6" />
      <pointLight position={[-5, -3, 3]} intensity={1} color="#22c55e" />
      <ambientLight intensity={0.15} />

      {/* Central octahedron */}
      <mesh ref={coreRef}>
        <octahedronGeometry args={[1.4, 0]} />
        <meshStandardMaterial
          color="#1a3a6e"
          emissive="#00d4ff"
          emissiveIntensity={0.7}
          metalness={0.7}
          roughness={0.2}
        />
      </mesh>

      {/* 8 rectangular panels */}
      {PANEL_DATA.map((p, i) => (
        <group key={p.id}>
          <mesh
            ref={(el) => {
              panelRefs.current[i] = el;
            }}
            position={[
              Math.cos((i / 8) * Math.PI * 2) * 3.3,
              ((i % 5) - 2) * 0.4,
              Math.sin((i / 8) * Math.PI * 2) * 3.3,
            ]}
          >
            <boxGeometry args={[0.9, 0.5, 0.05]} />
            <meshStandardMaterial
              color="#0a1f4a"
              emissive="#3B82F6"
              emissiveIntensity={0.4}
              metalness={0.5}
              roughness={0.3}
            />
          </mesh>
          <mesh
            position={[
              Math.cos((i / 8) * Math.PI * 2) * 3.3,
              ((i % 5) - 2) * 0.4,
              Math.sin((i / 8) * Math.PI * 2) * 3.3,
            ]}
          >
            <boxGeometry args={[0.92, 0.52, 0.06]} />
            <meshBasicMaterial
              color="#00d4ff"
              wireframe
              transparent
              opacity={0.3}
            />
          </mesh>
        </group>
      ))}

      {/* 20 message flow spheres */}
      {MSG_DATA.map((m, i) => (
        <mesh
          key={m.id}
          ref={(el) => {
            msgRefs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.07, 8, 8]} />
          <meshStandardMaterial
            color="#22c55e"
            emissive="#22c55e"
            emissiveIntensity={0.9}
            metalness={0.3}
            roughness={0.2}
          />
        </mesh>
      ))}

      {/* 6 connection lines from center to panels */}
      {CONN_DATA.map((c, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const r = 3.3;
        const x = Math.cos(angle) * r;
        const z = Math.sin(angle) * r;
        const length = Math.sqrt(x * x + z * z);
        return (
          <mesh key={c.id} position={[x / 2, 0, z / 2]}>
            <cylinderGeometry args={[0.01, 0.01, length, 4]} />
            <meshBasicMaterial color="#00d4ff" transparent opacity={0.3} />
          </mesh>
        );
      })}

      {/* Large torus ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[4.0, 0.02, 8, 100]} />
        <meshStandardMaterial
          color="#3B82F6"
          emissive="#3B82F6"
          emissiveIntensity={0.8}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Points particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[
              new Float32Array(
                Array.from(
                  { length: 150 * 3 },
                  () => (Math.random() - 0.5) * 14,
                ),
              ),
              3,
            ]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          color="#00d4ff"
          transparent
          opacity={0.6}
          sizeAttenuation
        />
      </points>
    </>
  );
}

function AgentsScene() {
  const coreRef = useRef<Mesh>(null);
  const ring1Ref = useRef<Mesh>(null);
  const ring2Ref = useRef<Mesh>(null);
  const agentRefs = useRef<(Mesh | null)[]>([]);
  const templateRefs = useRef<(Mesh | null)[]>([]);

  const agentConfigs = useMemo(
    () => [
      {
        id: "agent-tetra",
        geometry: "tetra",
        args: [0.4, 0],
        color: "#f59e0b",
      },
      { id: "agent-octa", geometry: "octa", args: [0.35, 0], color: "#3B82F6" },
      {
        id: "agent-sphere",
        geometry: "sphere",
        args: [0.32, 16, 16],
        color: "#a855f7",
      },
      {
        id: "agent-box",
        geometry: "box",
        args: [0.5, 0.5, 0.5],
        color: "#22c55e",
      },
      {
        id: "agent-torus",
        geometry: "torus",
        args: [0.28, 0.1, 8, 20],
        color: "#ef4444",
      },
    ],
    [],
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.x = t * 0.12;
      coreRef.current.rotation.y = t * 0.18;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.2;
      ring1Ref.current.rotation.z = t * 0.1;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * 0.15;
      ring2Ref.current.rotation.x = t * 0.12;
    }
    agentRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const angle = t * 0.18 + (i / 5) * Math.PI * 2;
      mesh.position.x = Math.cos(angle) * 3.5;
      mesh.position.y = Math.sin(t * 0.4 + i) * 0.4;
      mesh.position.z = Math.sin(angle) * 3.5;
      mesh.rotation.x = t * 0.6;
      mesh.rotation.y = t * 0.8;
    });
    templateRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const angle = t * 0.25 + (i / 12) * Math.PI * 2;
      mesh.position.x = Math.cos(angle) * 2.0;
      mesh.position.y = Math.sin(t * 0.5 + i) * 0.2;
      mesh.position.z = Math.sin(angle) * 2.0;
      const pulse = 1 + Math.sin(t * 2 + i) * 0.12;
      mesh.scale.setScalar(pulse);
    });
  });

  return (
    <>
      <Stars
        radius={120}
        depth={60}
        count={4000}
        factor={3}
        saturation={0.1}
        fade
      />
      <pointLight position={[5, 5, 5]} intensity={2} color="#3B82F6" />
      <pointLight position={[-5, -3, 3]} intensity={1.5} color="#00d4ff" />
      <pointLight position={[0, 4, -4]} intensity={1} color="#f59e0b" />
      <pointLight position={[-3, 2, -3]} intensity={1} color="#a855f7" />
      <pointLight position={[3, -2, 3]} intensity={1} color="#22c55e" />
      <ambientLight intensity={0.15} />

      {/* Central icosahedron */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshStandardMaterial
          color="#0d2452"
          emissive="#3B82F6"
          emissiveIntensity={0.5}
          metalness={0.6}
          roughness={0.2}
        />
      </mesh>

      {/* 5 agent satellites */}
      {agentConfigs.map((cfg, i) => (
        <group key={cfg.id}>
          <mesh
            ref={(el) => {
              agentRefs.current[i] = el;
            }}
            position={[
              Math.cos((i / 5) * Math.PI * 2) * 3.5,
              0,
              Math.sin((i / 5) * Math.PI * 2) * 3.5,
            ]}
          >
            {cfg.geometry === "tetra" ? (
              <tetrahedronGeometry args={cfg.args as [number, number]} />
            ) : cfg.geometry === "octa" ? (
              <octahedronGeometry args={cfg.args as [number, number]} />
            ) : cfg.geometry === "sphere" ? (
              <sphereGeometry args={cfg.args as [number, number, number]} />
            ) : cfg.geometry === "box" ? (
              <boxGeometry args={cfg.args as [number, number, number]} />
            ) : (
              <torusGeometry
                args={cfg.args as [number, number, number, number]}
              />
            )}
            <meshStandardMaterial
              color={cfg.color}
              emissive={cfg.color}
              emissiveIntensity={0.8}
              metalness={0.5}
              roughness={0.2}
            />
          </mesh>
          {/* Connection line to center */}
          <mesh
            position={[
              Math.cos((i / 5) * Math.PI * 2) * 1.75,
              0,
              Math.sin((i / 5) * Math.PI * 2) * 1.75,
            ]}
          >
            <cylinderGeometry args={[0.01, 0.01, 3.5, 4]} />
            <meshBasicMaterial color="#00d4ff" transparent opacity={0.2} />
          </mesh>
        </group>
      ))}

      {/* 12 template spheres */}
      {TEMPLATE_DATA.map((tmpl, i) => (
        <mesh
          key={tmpl.id}
          ref={(el) => {
            templateRefs.current[i] = el;
          }}
          position={[Math.cos(tmpl.angle) * 2.0, 0, Math.sin(tmpl.angle) * 2.0]}
        >
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial
            color="#00d4ff"
            emissive="#00d4ff"
            emissiveIntensity={0.6}
            metalness={0.4}
            roughness={0.2}
          />
        </mesh>
      ))}

      {/* 2 large torus rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[3.8, 0.03, 8, 80]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={0.9}
          transparent
          opacity={0.55}
        />
      </mesh>
      <mesh ref={ring2Ref} rotation={[0, Math.PI / 3, Math.PI / 6]}>
        <torusGeometry args={[4.5, 0.03, 8, 80]} />
        <meshStandardMaterial
          color="#60a5fa"
          emissive="#60a5fa"
          emissiveIntensity={0.7}
          transparent
          opacity={0.45}
        />
      </mesh>

      {/* Points particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[
              new Float32Array(
                Array.from(
                  { length: 200 * 3 },
                  () => (Math.random() - 0.5) * 14,
                ),
              ),
              3,
            ]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          color="#60a5fa"
          transparent
          opacity={0.7}
          sizeAttenuation
        />
      </points>
    </>
  );
}

function SAPHeroScene() {
  const groupRef = useRef<THREE.Group>(null);
  const lineRef = useRef<THREE.LineSegments>(null);

  const modules = useMemo(
    () => [
      { name: "ABAP", angle: 0, color: "#3b82f6" },
      { name: "PP", angle: Math.PI / 4, color: "#06b6d4" },
      { name: "SD", angle: Math.PI / 2, color: "#3b82f6" },
      { name: "MM", angle: (3 * Math.PI) / 4, color: "#06b6d4" },
      { name: "FI", angle: Math.PI, color: "#3b82f6" },
      { name: "CO", angle: (5 * Math.PI) / 4, color: "#06b6d4" },
      { name: "HR", angle: (3 * Math.PI) / 2, color: "#3b82f6" },
      { name: "CRM", angle: (7 * Math.PI) / 4, color: "#06b6d4" },
    ],
    [],
  );

  const { spherePositions, linePositions } = useMemo(() => {
    const radius = 2.8;
    const sPos: number[] = [];
    const lPos: number[] = [];
    for (const m of modules) {
      const x = Math.cos(m.angle) * radius;
      const y = Math.sin(m.angle) * radius;
      const z = 0;
      sPos.push(x, y, z);
      lPos.push(0, 0, 0, x, y, z);
    }
    return {
      spherePositions: new Float32Array(sPos),
      linePositions: new Float32Array(lPos),
    };
  }, [modules]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.z += delta * 0.15;
      groupRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central sphere */}
      <mesh>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#1d4ed8"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Orbiting module spheres */}
      {modules.map((m, i) => (
        <mesh
          key={m.name}
          position={[
            spherePositions[i * 3],
            spherePositions[i * 3 + 1],
            spherePositions[i * 3 + 2],
          ]}
        >
          <sphereGeometry args={[0.28, 16, 16]} />
          <meshStandardMaterial
            color={m.color}
            emissive={m.color}
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}

      {/* Connecting lines from center to each module */}
      <lineSegments ref={lineRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#3b82f6" transparent opacity={0.4} />
      </lineSegments>
    </group>
  );
}

const SceneContent = memo(
  ({
    type,
    scrollProgress = 0,
    mouseX = 0,
    mouseY = 0,
  }: {
    type: HeroType;
    scrollProgress?: number;
    mouseX?: number;
    mouseY?: number;
  }) => {
    switch (type) {
      case "home":
        return (
          <HomeScene
            scrollProgress={scrollProgress}
            mouseX={mouseX}
            mouseY={mouseY}
          />
        );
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
      case "qr":
        return <QRScene />;
      case "ai-partners":
        return <AIPartnersScene />;
      case "agentforce":
        return <AgentforceScene />;
      case "agent-builder":
        return <AgentBuilderScene />;
      case "data-cloud":
        return <DataCloudScene />;
      case "mulesoft":
        return <MuleSoftScene />;
      case "atlas":
        return <AtlasScene />;
      case "slack":
        return <SlackScene />;
      case "agents":
        return <AgentsScene />;
      case "ai":
        return <AtlasScene />;
      case "sap":
        return <SAPHeroScene />;
      default:
        return (
          <HomeScene
            scrollProgress={scrollProgress}
            mouseX={mouseX}
            mouseY={mouseY}
          />
        );
    }
  },
);

SceneContent.displayName = "SceneContent";

const Hero3DScene = memo(
  ({ type, scrollProgress = 0, mouseX = 0, mouseY = 0 }: Hero3DSceneProps) => {
    const [webGLLost, setWebGLLost] = useState(false);

    if (webGLLost) {
      // Static fallback: deep space dark gradient with node indicators
      return (
        <div
          className="w-full h-full deep-space-bg flex items-center justify-center"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 50%, #0a1b3f 0%, #030810 100%)",
          }}
        >
          <div className="text-center opacity-60">
            <div className="w-32 h-32 rounded-full border border-[#00f0ff]/30 mx-auto mb-4" />
            <p className="text-[#00f0ff]/50 text-xs">
              Globe — WebGL unavailable
            </p>
          </div>
        </div>
      );
    }

    return (
      <Suspense
        fallback={
          <div className="w-full h-full" style={{ background: "#030810" }} />
        }
      >
        <Canvas
          camera={{ position: [0, 0, 6] }}
          dpr={[1, 1.5]}
          style={{ width: "100%", height: "100%" }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", () =>
              setWebGLLost(true),
            );
          }}
        >
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <SceneContent
            type={type}
            scrollProgress={scrollProgress}
            mouseX={mouseX}
            mouseY={mouseY}
          />
          {type !== "home" && (
            <OrbitControls
              autoRotate
              autoRotateSpeed={0.8}
              enableZoom={false}
              enablePan={false}
              enableRotate={false}
            />
          )}
        </Canvas>
      </Suspense>
    );
  },
);

Hero3DScene.displayName = "Hero3DScene";

export default Hero3DScene;
