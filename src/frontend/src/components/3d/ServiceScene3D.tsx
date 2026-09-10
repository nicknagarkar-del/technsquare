import { Float, OrbitControls, Stars } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Suspense,
  createContext,
  memo,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { CSSProperties } from "react";
import type { Group, Mesh, PointLight } from "three";

type ServiceType =
  | "enterprise-app"
  | "product-eng"
  | "staff-aug"
  | "microsoft"
  | "oracle"
  | "ai-ml"
  | "ai"
  | "semiconductor"
  | "software"
  | "cloud"
  | "gcc"
  | "eor"
  | "msp"
  | "digital"
  | "sap"
  | "location-india"
  | "location-asia"
  | "location-na";

interface ServiceScene3DProps {
  service: ServiceType;
  height?: number;
}

function EnterpriseCenter() {
  const ref = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.y = t * 0.3;
      ref.current.rotation.x = t * 0.15;
    }
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1.2, 1]} />
      <meshStandardMaterial
        color="#0A6FFF"
        emissive="#003aaa"
        emissiveIntensity={0.8}
        metalness={0.8}
        roughness={0.12}
      />
    </mesh>
  );
}

function EnterpriseKnots() {
  const r1 = useRef<Mesh>(null);
  const r2 = useRef<Mesh>(null);
  const r3 = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (r1.current) {
      r1.current.position.x = Math.cos(t * 0.4) * 2.2;
      r1.current.position.y = Math.sin(t * 0.4) * 0.5;
      r1.current.position.z = Math.sin(t * 0.4) * 2.2;
      r1.current.rotation.x = t * 1.2;
      r1.current.rotation.z = t * 0.8;
    }
    if (r2.current) {
      r2.current.position.x = Math.cos(t * 0.3 + 2.1) * 1.9;
      r2.current.position.y = Math.sin(t * 0.35 + 1.0) * 1.6;
      r2.current.position.z = Math.sin(t * 0.3 + 2.1) * 1.9;
      r2.current.rotation.y = t * 1.0;
      r2.current.rotation.x = t * 0.7;
    }
    if (r3.current) {
      r3.current.position.x = Math.cos(t * 0.25 + 4.2) * 2.4;
      r3.current.position.y = Math.sin(t * 0.2 + 2.0) * 0.8;
      r3.current.position.z = Math.sin(t * 0.25 + 4.2) * 2.4;
      r3.current.rotation.z = t * 1.5;
      r3.current.rotation.y = t * 0.6;
    }
  });
  const knots = [
    { ref: r1, color: "#00d4ff", emissive: "#007aaa" },
    { ref: r2, color: "#3B82F6", emissive: "#1a3ab0" },
    { ref: r3, color: "#60A5FA", emissive: "#2050c0" },
  ];
  return (
    <>
      {knots.map((k, _i) => (
        <mesh key={`knot-${k.color}`} ref={k.ref}>
          <torusKnotGeometry args={[0.3, 0.08, 80, 12]} />
          <meshStandardMaterial
            color={k.color}
            emissive={k.emissive}
            emissiveIntensity={1.2}
            metalness={0.7}
            roughness={0.15}
          />
        </mesh>
      ))}
    </>
  );
}

function EnterpriseDataCubes() {
  const refs = useRef<(Mesh | null)[]>([]);
  const count = 8;
  const cubeData = Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    const r = 3.0 + (i % 3) * 0.5;
    return { angle, r, speed: 0.18 + i * 0.03 };
  });
  const colors = [
    "#00BFFF",
    "#0FF0FC",
    "#3B82F6",
    "#60A5FA",
    "#00EEFF",
    "#1a6dff",
    "#38bdf8",
    "#7dd3fc",
  ];
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const d = cubeData[i];
      const a = d.angle + t * d.speed;
      mesh.position.x = Math.cos(a) * d.r;
      mesh.position.y = Math.sin(a * 0.7) * 1.2;
      mesh.position.z = Math.sin(a) * d.r;
      mesh.rotation.x = t * 0.7;
      mesh.rotation.y = t * 0.9;
    });
  });
  return (
    <>
      {colors.map((color, i) => (
        <mesh
          key={`cube-${color}`}
          ref={(el) => {
            refs.current[i] = el;
          }}
        >
          <boxGeometry args={[0.22, 0.22, 0.22]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1.6}
            metalness={0.8}
            roughness={0.08}
          />
        </mesh>
      ))}
    </>
  );
}

function EnterpriseAppScene() {
  return (
    <>
      <pointLight position={[4, 4, 4]} intensity={3} color="#00BFFF" />
      <pointLight position={[-4, -3, 3]} intensity={2} color="#3B82F6" />
      <pointLight position={[0, -4, -2]} intensity={1.5} color="#0FF0FC" />
      <EnterpriseCenter />
      <EnterpriseKnots />
      <EnterpriseDataCubes />
    </>
  );
}

function ProductCentralKnot() {
  const ref = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.x = t * 0.35;
      ref.current.rotation.y = t * 0.5;
    }
  });
  return (
    <mesh ref={ref}>
      <torusKnotGeometry args={[0.6, 0.15, 120, 16]} />
      <meshStandardMaterial
        color="#F59E0B"
        emissive="#b45309"
        emissiveIntensity={0.9}
        metalness={0.85}
        roughness={0.1}
      />
    </mesh>
  );
}

function ProductDodecahedra() {
  const refs = useRef<(Mesh | null)[]>([]);
  const count = 3;
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const base = (i / count) * Math.PI * 2;
      const a = base + t * 0.28;
      const r = 2.0 + i * 0.3;
      mesh.position.x = Math.cos(a) * r;
      mesh.position.y = Math.sin(a * 0.6) * 1.0;
      mesh.position.z = Math.sin(a) * r;
      mesh.rotation.x = t * 0.8;
      mesh.rotation.y = t * 0.6;
    });
  });
  const colors = ["#FCD34D", "#3B82F6", "#F97316"];
  return (
    <>
      {colors.map((color, i) => (
        <mesh
          key={`dodec-${color}`}
          ref={(el) => {
            refs.current[i] = el;
          }}
        >
          <dodecahedronGeometry args={[0.28, 0]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1.0}
            metalness={0.7}
            roughness={0.2}
          />
        </mesh>
      ))}
    </>
  );
}

function ProductBolts() {
  const count = 12;
  const r = 3.2;
  const bolts = Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    return { x: Math.cos(angle) * r, z: Math.sin(angle) * r, i };
  });
  const groupRef = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.15;
    }
  });
  return (
    <group ref={groupRef}>
      {bolts.map((b) => (
        <mesh key={`bolt-${b.i}`} position={[b.x, 0, b.z]}>
          <cylinderGeometry args={[0.06, 0.06, 0.4, 8]} />
          <meshStandardMaterial
            color="#FCD34D"
            emissive="#a16207"
            emissiveIntensity={0.8}
            metalness={0.9}
            roughness={0.05}
          />
        </mesh>
      ))}
    </group>
  );
}

function ProductEngScene() {
  return (
    <>
      <pointLight position={[4, 4, 4]} intensity={3} color="#F59E0B" />
      <pointLight position={[-3, -3, 3]} intensity={2} color="#3B82F6" />
      <pointLight position={[0, 4, -3]} intensity={1.5} color="#F97316" />
      <ProductCentralKnot />
      <ProductDodecahedra />
      <ProductBolts />
    </>
  );
}

function StaffCenterSphere() {
  const ref = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.4;
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.6, 32, 32]} />
      <meshStandardMaterial
        color="#818CF8"
        emissive="#3730a3"
        emissiveIntensity={0.8}
        metalness={0.7}
        roughness={0.2}
      />
    </mesh>
  );
}

function StaffOrbitingPersons() {
  const refs = useRef<(Mesh | null)[]>([]);
  const count = 10;
  const personData = Array.from({ length: count }, (_, i) => ({
    baseAngle: (i / count) * Math.PI * 2,
    r: 1.5 + (i % 3) * 0.55,
    speed: 0.22 + i * 0.025,
    yAmp: 0.3 + (i % 4) * 0.2,
  }));
  const colors = [
    "#818CF8",
    "#06B6D4",
    "#A78BFA",
    "#38bdf8",
    "#c4b5fd",
    "#67e8f9",
    "#7C3AED",
    "#0284c7",
    "#d8b4fe",
    "#00e5ff",
  ];
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const d = personData[i];
      const a = d.baseAngle + t * d.speed;
      mesh.position.x = Math.cos(a) * d.r;
      mesh.position.y = Math.sin(t * 0.4 + i) * d.yAmp;
      mesh.position.z = Math.sin(a) * d.r;
      mesh.rotation.y = t * 1.2;
    });
  });
  return (
    <>
      {colors.map((color, i) => (
        <mesh
          key={`person-${color}`}
          ref={(el) => {
            refs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1.5}
            metalness={0.6}
            roughness={0.15}
          />
        </mesh>
      ))}
    </>
  );
}

function StaffOuterRings() {
  const refs = useRef<(Mesh | null)[]>([]);
  const ringData = [
    { r: 3.0, speed: 0.2, tilt: 0 },
    { r: 3.3, speed: -0.15, tilt: Math.PI * 0.3 },
    { r: 2.8, speed: 0.25, tilt: Math.PI * 0.6 },
    { r: 3.5, speed: -0.18, tilt: Math.PI * 0.15 },
    { r: 3.1, speed: 0.12, tilt: Math.PI * 0.45 },
    { r: 2.6, speed: -0.22, tilt: Math.PI * 0.75 },
  ];
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      mesh.rotation.z = t * ringData[i].speed;
    });
  });
  return (
    <>
      {ringData.map((d, i) => (
        <mesh
          key={`staff-ring-r${d.r}-s${d.speed}`}
          ref={(el) => {
            refs.current[i] = el;
          }}
          rotation={[d.tilt, 0, 0]}
        >
          <torusGeometry args={[d.r, 0.02, 8, 64]} />
          <meshStandardMaterial
            color="#06B6D4"
            emissive="#06B6D4"
            emissiveIntensity={0.8}
            transparent
            opacity={0.5}
          />
        </mesh>
      ))}
    </>
  );
}

function StaffAugScene() {
  return (
    <>
      <pointLight position={[4, 4, 4]} intensity={3} color="#818CF8" />
      <pointLight position={[-3, -3, 3]} intensity={2} color="#06B6D4" />
      <pointLight position={[0, 4, -3]} intensity={1.5} color="#A78BFA" />
      <StaffCenterSphere />
      <StaffOrbitingPersons />
      <StaffOuterRings />
    </>
  );
}

function MicrosoftScene() {
  const tiles: { pos: [number, number, number]; color: string }[] = [
    { pos: [-0.35, 0.35, 0], color: "#00A4EF" },
    { pos: [0.35, 0.35, 0], color: "#FFB900" },
    { pos: [-0.35, -0.35, 0], color: "#7FBA00" },
    { pos: [0.35, -0.35, 0], color: "#F25022" },
  ];
  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.4}>
      {tiles.map((t) => (
        <mesh key={`ms-tile-${t.color}`} position={t.pos}>
          <boxGeometry args={[0.6, 0.6, 0.6]} />
          <meshStandardMaterial color={t.color} />
        </mesh>
      ))}
    </Float>
  );
}

function OracleScene() {
  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.4}>
      <mesh>
        <cylinderGeometry args={[0.8, 0.8, 0.4, 32]} />
        <meshStandardMaterial color="#C74634" />
      </mesh>
      <mesh>
        <torusGeometry args={[1, 0.08, 8, 32]} />
        <meshStandardMaterial color="#E8503A" />
      </mesh>
    </Float>
  );
}

function AiMlScene() {
  const count = 7;
  const radius = 1.0;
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
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      {nodes.map((n) => (
        <mesh key={n.id} position={n.pos}>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial color="#06B6D4" />
        </mesh>
      ))}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#0891B2" />
      </mesh>
    </Float>
  );
}

function SemiconductorScene() {
  const pins = Array.from({ length: 9 }, (_, i) => {
    const row = Math.floor(i / 3) - 1;
    const col = (i % 3) - 1;
    return {
      id: i,
      pos: [col * 0.5, 0.2, row * 0.5] as [number, number, number],
    };
  });
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.3}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.5, 0.1, 1.5]} />
        <meshStandardMaterial color="#3B82F6" />
      </mesh>
      {pins.map((p) => (
        <mesh key={p.id} position={p.pos}>
          <cylinderGeometry args={[0.05, 0.05, 0.3, 8]} />
          <meshStandardMaterial color="#60A5FA" />
        </mesh>
      ))}
    </Float>
  );
}

function SoftwareScene() {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh position={[-0.5, 0, 0]}>
        <boxGeometry args={[0.2, 1.2, 0.2]} />
        <meshStandardMaterial color="#06B6D4" />
      </mesh>
      <mesh position={[0.5, 0, 0]}>
        <boxGeometry args={[0.2, 1.2, 0.2]} />
        <meshStandardMaterial color="#06B6D4" />
      </mesh>
    </Float>
  );
}

function CloudScene() {
  const spheres: { pos: [number, number, number]; scale: number }[] = [
    { pos: [0, 0, 0], scale: 1.0 },
    { pos: [-0.6, -0.2, 0], scale: 0.7 },
    { pos: [0.6, -0.2, 0], scale: 0.7 },
  ];
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      {spheres.map((s) => (
        <mesh
          key={`cloud-${s.pos[0]}-${s.pos[1]}`}
          position={s.pos}
          scale={[s.scale, s.scale, s.scale]}
        >
          <sphereGeometry args={[0.5, 16, 16]} />
          <meshStandardMaterial color="white" transparent opacity={0.9} />
        </mesh>
      ))}
    </Float>
  );
}

function GccGlobe() {
  const ref = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.2;
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[1.0, 48, 48]} />
      <meshStandardMaterial
        color="#1a6dff"
        emissive="#002288"
        emissiveIntensity={0.5}
        wireframe
        transparent
        opacity={0.55}
      />
    </mesh>
  );
}

function GccOrbitRings() {
  const r1 = useRef<Mesh>(null);
  const r2 = useRef<Mesh>(null);
  const r3 = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (r1.current) r1.current.rotation.z = t * 0.22;
    if (r2.current) r2.current.rotation.y = t * 0.18;
    if (r3.current) r3.current.rotation.x = t * 0.15;
  });
  return (
    <>
      <mesh ref={r1} rotation={[0, 0, 0]}>
        <torusGeometry args={[1.7, 0.025, 8, 80]} />
        <meshStandardMaterial
          color="#00BFFF"
          emissive="#00BFFF"
          emissiveIntensity={1.4}
        />
      </mesh>
      <mesh ref={r2} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[1.9, 0.02, 8, 80]} />
        <meshStandardMaterial
          color="#FCD34D"
          emissive="#a16207"
          emissiveIntensity={1.0}
        />
      </mesh>
      <mesh ref={r3} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.1, 0.018, 8, 80]} />
        <meshStandardMaterial
          color="#60A5FA"
          emissive="#1d4ed8"
          emissiveIntensity={0.9}
        />
      </mesh>
    </>
  );
}

function GccLocationPins() {
  const refs = useRef<(Mesh | null)[]>([]);
  const count = 8;
  const pinData = Array.from({ length: count }, (_, i) => ({
    baseAngle: (i / count) * Math.PI * 2,
    r: 2.6,
    speed: 0.15 + i * 0.02,
    yOffset: Math.sin(i * 1.3) * 0.8,
  }));
  const colors = [
    "#00BFFF",
    "#FCD34D",
    "#60A5FA",
    "#F97316",
    "#38bdf8",
    "#fbbf24",
    "#818CF8",
    "#0FF0FC",
  ];
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const d = pinData[i];
      const a = d.baseAngle + t * d.speed;
      mesh.position.x = Math.cos(a) * d.r;
      mesh.position.y = d.yOffset;
      mesh.position.z = Math.sin(a) * d.r;
    });
  });
  return (
    <>
      {colors.map((color, i) => (
        <mesh
          key={`pin-${color}`}
          ref={(el) => {
            refs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.1, 12, 12]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={2.0}
          />
        </mesh>
      ))}
    </>
  );
}

function GccPulsingLight() {
  const ref = useRef<PointLight>(null);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.intensity = 2.0 + Math.sin(clock.getElapsedTime() * 2) * 1.0;
    }
  });
  return (
    <pointLight ref={ref} position={[0, 0, 0]} color="#00BFFF" intensity={2} />
  );
}

function GccScene() {
  return (
    <>
      <pointLight position={[4, 4, 4]} intensity={2.5} color="#00BFFF" />
      <pointLight position={[-4, -3, 3]} intensity={2} color="#FCD34D" />
      <GccPulsingLight />
      <GccGlobe />
      <GccOrbitRings />
      <GccLocationPins />
    </>
  );
}

function EorGlobalSphere() {
  const outerRef = useRef<Mesh>(null);
  const innerRef = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.y = t * 0.15;
      outerRef.current.rotation.x = t * 0.07;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = t * -0.2;
      innerRef.current.rotation.x = t * 0.1;
    }
  });
  return (
    <>
      {/* Inner glow sphere */}
      <mesh ref={innerRef}>
        <sphereGeometry args={[1.2, 64, 64]} />
        <meshStandardMaterial
          color="#004488"
          emissive="#001a44"
          emissiveIntensity={1.2}
          metalness={0.9}
          roughness={0.05}
          transparent
          opacity={0.85}
        />
      </mesh>
      {/* Wireframe icosahedron shell */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshStandardMaterial
          color="#00BFFF"
          emissive="#0088CC"
          emissiveIntensity={0.9}
          wireframe
          transparent
          opacity={0.8}
        />
      </mesh>
    </>
  );
}

function EorWorldGrid() {
  const equatorRef = useRef<Mesh>(null);
  const longRef1 = useRef<Mesh>(null);
  const longRef2 = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (equatorRef.current) equatorRef.current.rotation.y = t * 0.1;
    if (longRef1.current) longRef1.current.rotation.y = t * 0.08;
    if (longRef2.current) longRef2.current.rotation.y = t * -0.09;
  });
  return (
    <>
      {/* Equator */}
      <mesh ref={equatorRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.8, 0.015, 8, 120]} />
        <meshStandardMaterial
          color="#06B6D4"
          emissive="#06B6D4"
          emissiveIntensity={0.8}
          transparent
          opacity={0.6}
        />
      </mesh>
      {/* Longitude band +60° */}
      <mesh ref={longRef1} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.8, 0.015, 8, 120]} />
        <meshStandardMaterial
          color="#06B6D4"
          emissive="#06B6D4"
          emissiveIntensity={0.7}
          transparent
          opacity={0.55}
        />
      </mesh>
      {/* Longitude band -60° */}
      <mesh ref={longRef2} rotation={[-Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.8, 0.015, 8, 120]} />
        <meshStandardMaterial
          color="#06B6D4"
          emissive="#06B6D4"
          emissiveIntensity={0.7}
          transparent
          opacity={0.55}
        />
      </mesh>
    </>
  );
}

function EorOrbitRings() {
  const refs = useRef<(Mesh | null)[]>([]);
  const ringConf = [
    { r: 1.8, speed: 0.25, tilt: 0 },
    { r: 2.1, speed: -0.2, tilt: Math.PI * 0.25 },
    { r: 2.4, speed: 0.18, tilt: Math.PI * 0.5 },
    { r: 2.7, speed: -0.14, tilt: Math.PI * 0.75 },
    { r: 3.0, speed: 0.1, tilt: Math.PI * 0.6 },
  ];
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      mesh.rotation.z = t * ringConf[i].speed;
    });
  });
  const colors = ["#00BFFF", "#06B6D4", "#00BFFF", "#06B6D4", "#00BFFF"];
  return (
    <>
      {ringConf.map((conf, i) => (
        <mesh
          key={`eor-ring-r${conf.r}-s${conf.speed}`}
          ref={(el) => {
            refs.current[i] = el;
          }}
          rotation={[conf.tilt, 0, 0]}
        >
          <torusGeometry args={[conf.r, 0.025, 8, 96]} />
          <meshStandardMaterial
            color={colors[i]}
            emissive={colors[i]}
            emissiveIntensity={1.2}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}
    </>
  );
}

function EorJurisdictionSpheres() {
  const refs = useRef<(Mesh | null)[]>([]);
  const count = 12;
  const sphereData = Array.from({ length: count }, (_, i) => ({
    baseAngle: (i / count) * Math.PI * 2,
    r: i < 6 ? 1.5 : 2.6,
    speed: (i < 6 ? 0.32 : 0.18) + i * 0.012,
  }));
  const colors = [
    "#00BFFF",
    "#06B6D4",
    "#00BFFF",
    "#22d3ee",
    "#00BFFF",
    "#38bdf8",
    "#06B6D4",
    "#00BFFF",
    "#22d3ee",
    "#06B6D4",
    "#38bdf8",
    "#00BFFF",
  ];
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const d = sphereData[i];
      const a = d.baseAngle + t * d.speed;
      mesh.position.x = Math.cos(a) * d.r;
      mesh.position.y = Math.sin(t * 0.4 + i) * 0.5;
      mesh.position.z = Math.sin(a) * d.r;
      // Pulsing scale
      const pulse = 1.0 + Math.sin(t * 2.0 + i * 0.8) * 0.3;
      mesh.scale.setScalar(pulse);
    });
  });
  return (
    <>
      {colors.map((color, i) => (
        <mesh
          key={`juris-${i}-${color}`}
          ref={(el) => {
            refs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={2.0}
          />
        </mesh>
      ))}
    </>
  );
}

function EorComplianceShield() {
  const ref = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.y = t * 0.35;
      ref.current.rotation.x = t * 0.18;
    }
  });
  return (
    <mesh ref={ref}>
      <octahedronGeometry args={[0.9, 0]} />
      <meshStandardMaterial
        color="#FFD700"
        emissive="#AA8800"
        emissiveIntensity={1.5}
        metalness={0.9}
        roughness={0.05}
      />
    </mesh>
  );
}

function EorScene() {
  return (
    <>
      <pointLight position={[5, 5, 5]} intensity={4} color="#00BFFF" />
      <pointLight position={[-4, -4, 4]} intensity={3} color="#06B6D4" />
      <pointLight position={[0, 5, -4]} intensity={2} color="#FFD700" />
      <pointLight position={[-5, 0, 5]} intensity={1.5} color="#7C3AED" />
      <EorGlobalSphere />
      <EorWorldGrid />
      <EorOrbitRings />
      <EorJurisdictionSpheres />
      <EorComplianceShield />
    </>
  );
}

function MspRingStack() {
  const r1 = useRef<Mesh>(null);
  const r2 = useRef<Mesh>(null);
  const r3 = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (r1.current) r1.current.rotation.z = t * 0.3;
    if (r2.current) r2.current.rotation.x = t * 0.25 + Math.PI * 0.3;
    if (r3.current) r3.current.rotation.y = t * 0.2 + Math.PI * 0.6;
  });
  return (
    <>
      <mesh ref={r1} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.9, 0.06, 12, 80]} />
        <meshStandardMaterial
          color="#0d9488"
          emissive="#0d9488"
          emissiveIntensity={1.2}
          metalness={0.7}
          roughness={0.1}
        />
      </mesh>
      <mesh ref={r2} rotation={[Math.PI * 0.3, 0, 0]}>
        <torusGeometry args={[1.2, 0.05, 12, 80]} />
        <meshStandardMaterial
          color="#F97316"
          emissive="#9a3412"
          emissiveIntensity={1.0}
          metalness={0.7}
          roughness={0.1}
        />
      </mesh>
      <mesh ref={r3} rotation={[Math.PI * 0.6, 0, 0]}>
        <torusGeometry args={[1.5, 0.04, 12, 80]} />
        <meshStandardMaterial
          color="#06B6D4"
          emissive="#0e7490"
          emissiveIntensity={0.9}
          metalness={0.7}
          roughness={0.1}
        />
      </mesh>
    </>
  );
}

function MspVendorNodes() {
  const refs = useRef<(Mesh | null)[]>([]);
  const count = 6;
  const nodeData = Array.from({ length: count }, (_, i) => ({
    baseAngle: (i / count) * Math.PI * 2,
    r: 2.2,
    speed: 0.2 + i * 0.03,
  }));
  const colors = [
    "#0d9488",
    "#F97316",
    "#06B6D4",
    "#14b8a6",
    "#fb923c",
    "#22d3ee",
  ];
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const d = nodeData[i];
      const a = d.baseAngle + t * d.speed;
      mesh.position.x = Math.cos(a) * d.r;
      mesh.position.y = Math.sin(a * 0.5) * 0.8;
      mesh.position.z = Math.sin(a) * d.r;
      mesh.rotation.x = t * 0.9;
      mesh.rotation.y = t * 0.7;
    });
  });
  return (
    <>
      {colors.map((color, i) => (
        <mesh
          key={`vendor-${color}`}
          ref={(el) => {
            refs.current[i] = el;
          }}
        >
          <octahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1.4}
            metalness={0.8}
            roughness={0.1}
          />
        </mesh>
      ))}
    </>
  );
}

function MspPacketSpheres() {
  const refs = useRef<(Mesh | null)[]>([]);
  const count = 12;
  const packetData = Array.from({ length: count }, (_, i) => ({
    baseAngle: (i / count) * Math.PI * 2,
    r: 3.2,
    speed: 0.35 + i * 0.02,
  }));
  const colors = [
    "#0d9488",
    "#F97316",
    "#06B6D4",
    "#14b8a6",
    "#fb923c",
    "#22d3ee",
    "#0d9488",
    "#F97316",
    "#06B6D4",
    "#14b8a6",
    "#fb923c",
    "#22d3ee",
  ];
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const d = packetData[i];
      const a = d.baseAngle + t * d.speed;
      mesh.position.x = Math.cos(a) * d.r;
      mesh.position.y = Math.sin(a * 0.3) * 0.4;
      mesh.position.z = Math.sin(a) * d.r;
    });
  });
  return (
    <>
      {colors.map((color, i) => (
        <mesh
          key={`packet-${i}-${color}`}
          ref={(el) => {
            refs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.07, 8, 8]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={2.0}
          />
        </mesh>
      ))}
    </>
  );
}

function MspScene() {
  return (
    <>
      <pointLight position={[4, 4, 4]} intensity={3} color="#0d9488" />
      <pointLight position={[-3, -3, 3]} intensity={2} color="#F97316" />
      <pointLight position={[0, 4, -3]} intensity={1.5} color="#06B6D4" />
      <MspRingStack />
      <MspVendorNodes />
      <MspPacketSpheres />
    </>
  );
}

function DigitalHolographicPanel() {
  const ref = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ref.current) {
      ref.current.position.y = Math.sin(t * 0.5) * 0.15;
      ref.current.rotation.y = Math.sin(t * 0.3) * 0.12;
    }
  });
  return (
    <mesh ref={ref} position={[0, 0.4, 0]}>
      <planeGeometry args={[2.2, 1.4, 1, 1]} />
      <meshStandardMaterial
        color="#0A6FFF"
        emissive="#003aaa"
        emissiveIntensity={0.9}
        metalness={0.9}
        roughness={0.05}
        transparent
        opacity={0.55}
      />
    </mesh>
  );
}

function DigitalFloatingPanels() {
  const panelRefs = useRef<(Mesh | null)[]>([]);
  const panelData = [
    { pos: [-2.2, 0.6, -0.8], rotSpeed: 0.18, floatPhase: 0 },
    { pos: [2.2, 0.4, -0.6], rotSpeed: -0.14, floatPhase: 1.2 },
    { pos: [-1.8, -0.8, -1.2], rotSpeed: 0.22, floatPhase: 2.4 },
    { pos: [1.6, -0.6, -1.0], rotSpeed: -0.19, floatPhase: 3.6 },
    { pos: [0, 1.4, -1.4], rotSpeed: 0.15, floatPhase: 4.8 },
  ];
  const colors = ["#00d4ff", "#3B82F6", "#0FF0FC", "#60A5FA", "#00BFFF"];
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    panelRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const d = panelData[i];
      mesh.position.y = d.pos[1] + Math.sin(t * 0.4 + d.floatPhase) * 0.22;
      mesh.rotation.y = t * d.rotSpeed;
      mesh.rotation.x = Math.sin(t * 0.25 + d.floatPhase) * 0.08;
    });
  });
  return (
    <>
      {panelData.map((d, i) => (
        <mesh
          key={`dpanel-${d.pos[0].toFixed(1)}-${d.pos[1].toFixed(1)}`}
          ref={(el) => {
            panelRefs.current[i] = el;
          }}
          position={d.pos as [number, number, number]}
        >
          <planeGeometry args={[0.85, 0.55, 1, 1]} />
          <meshStandardMaterial
            color={colors[i]}
            emissive={colors[i]}
            emissiveIntensity={0.8}
            metalness={0.8}
            roughness={0.1}
            transparent
            opacity={0.5}
          />
        </mesh>
      ))}
    </>
  );
}

function DigitalDataParticles() {
  const refs = useRef<(Mesh | null)[]>([]);
  const count = 18;
  const particleData = Array.from({ length: count }, (_, i) => ({
    baseAngle: (i / count) * Math.PI * 2,
    r: 1.4 + (i % 4) * 0.45,
    speed: 0.28 + i * 0.018,
    yAmp: 0.4 + (i % 5) * 0.22,
    phase: i * 0.7,
    size: 0.045 + (i % 3) * 0.03,
  }));
  const colors = [
    "#00d4ff",
    "#0FF0FC",
    "#3B82F6",
    "#60A5FA",
    "#00BFFF",
    "#38bdf8",
    "#7dd3fc",
    "#0ea5e9",
    "#e0f2fe",
    "#bfdbfe",
    "#00e5ff",
    "#1a6dff",
    "#4adecc",
    "#22d3ee",
    "#67e8f9",
    "#a5f3fc",
    "#0284c7",
    "#0369a1",
  ];
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const d = particleData[i];
      const a = d.baseAngle + t * d.speed;
      mesh.position.x = Math.cos(a) * d.r;
      mesh.position.y = Math.sin(t * 0.35 + d.phase) * d.yAmp;
      mesh.position.z = Math.sin(a) * d.r;
    });
  });
  return (
    <>
      {colors.map((color, i) => (
        <mesh
          key={`dp-${color}`}
          ref={(el) => {
            refs.current[i] = el;
          }}
        >
          <sphereGeometry args={[particleData[i].size, 8, 8]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={2.2}
            metalness={0.5}
            roughness={0.1}
          />
        </mesh>
      ))}
    </>
  );
}

function DigitalCentralOrb() {
  const orbRef = useRef<Mesh>(null);
  const ringRef = useRef<Mesh>(null);
  const ring2Ref = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (orbRef.current) {
      orbRef.current.rotation.y = t * 0.5;
      orbRef.current.rotation.x = t * 0.2;
      const scale = 1 + Math.sin(t * 1.2) * 0.06;
      orbRef.current.scale.set(scale, scale, scale);
    }
    if (ringRef.current) ringRef.current.rotation.z = t * 0.35;
    if (ring2Ref.current) ring2Ref.current.rotation.x = t * 0.28;
  });
  return (
    <>
      <mesh ref={orbRef}>
        <icosahedronGeometry args={[0.75, 2]} />
        <meshStandardMaterial
          color="#0A6FFF"
          emissive="#0033cc"
          emissiveIntensity={1.2}
          metalness={0.9}
          roughness={0.05}
          wireframe
          transparent
          opacity={0.85}
        />
      </mesh>
      <mesh ref={ringRef}>
        <torusGeometry args={[1.25, 0.03, 8, 80]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={1.8}
        />
      </mesh>
      <mesh ref={ring2Ref} rotation={[Math.PI / 2.5, 0, 0]}>
        <torusGeometry args={[1.0, 0.025, 8, 80]} />
        <meshStandardMaterial
          color="#0FF0FC"
          emissive="#0FF0FC"
          emissiveIntensity={1.6}
        />
      </mesh>
    </>
  );
}

function DigitalCircuitNodes() {
  const refs = useRef<(Mesh | null)[]>([]);
  const count = 8;
  const nodeData = Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    const r = 2.0;
    return {
      pos: [
        Math.cos(angle) * r,
        Math.sin(angle) * 0.6,
        Math.sin(angle) * r,
      ] as [number, number, number],
      speed: 0.12 + i * 0.015,
      phase: i * 0.78,
    };
  });
  const colors = [
    "#00BFFF",
    "#0FF0FC",
    "#3B82F6",
    "#60A5FA",
    "#00e5ff",
    "#38bdf8",
    "#1a6dff",
    "#7dd3fc",
  ];
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const d = nodeData[i];
      const pulse = 0.08 + Math.sin(t * 1.5 + d.phase) * 0.04;
      mesh.scale.set(pulse / 0.08, pulse / 0.08, pulse / 0.08);
    });
  });
  return (
    <>
      {nodeData.map((d, i) => (
        <mesh
          key={`dcnode-${colors[i]}`}
          ref={(el) => {
            refs.current[i] = el;
          }}
          position={d.pos}
        >
          <octahedronGeometry args={[0.14, 0]} />
          <meshStandardMaterial
            color={colors[i]}
            emissive={colors[i]}
            emissiveIntensity={1.5}
            metalness={0.7}
            roughness={0.1}
          />
        </mesh>
      ))}
    </>
  );
}

function DigitalPulsingLight() {
  const ref = useRef<PointLight>(null);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.intensity =
        2.5 + Math.sin(clock.getElapsedTime() * 1.8) * 1.2;
    }
  });
  return (
    <pointLight
      ref={ref}
      position={[0, 0, 0]}
      color="#00d4ff"
      intensity={2.5}
    />
  );
}

function DigitalScene() {
  return (
    <>
      <pointLight position={[5, 5, 5]} intensity={4} color="#00BFFF" />
      <pointLight position={[-4, -3, 4]} intensity={3} color="#3B82F6" />
      <pointLight position={[0, -4, -3]} intensity={2} color="#0FF0FC" />
      <DigitalPulsingLight />
      <DigitalCentralOrb />
      <DigitalHolographicPanel />
      <DigitalFloatingPanels />
      <DigitalCircuitNodes />
      <DigitalDataParticles />
    </>
  );
}

function LocationIndiaScene() {
  const dots: [number, number, number][] = [
    [0.5, 0.5, 1.0],
    [-0.4, 0.3, 1.0],
    [0.2, -0.6, 1.0],
  ];
  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.3}>
      <mesh>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color="#FF9933" wireframe />
      </mesh>
      {dots.map((pos) => (
        <mesh key={`india-${pos[0]}-${pos[1]}`} position={pos}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial
            color="#FFD700"
            emissive="#FF9933"
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}
    </Float>
  );
}

function LocationAsiaScene() {
  const dots: [number, number, number][] = [
    [0.8, 0.2, 0.7],
    [0.3, 0.6, 0.9],
    [-0.3, -0.4, 0.9],
  ];
  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.3}>
      <mesh>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color="#06B6D4" wireframe />
      </mesh>
      {dots.map((pos) => (
        <mesh key={`asia-${pos[0]}-${pos[1]}`} position={pos}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial
            color="#67E8F9"
            emissive="#06B6D4"
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}
    </Float>
  );
}

function SAPCentralSphere() {
  const ref = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.y = t * 0.25;
      ref.current.rotation.x = t * 0.12;
      const s = 1 + Math.sin(t * 1.2) * 0.06;
      ref.current.scale.setScalar(s);
    }
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.9, 48, 48]} />
      <meshStandardMaterial
        color="#0A6FFF"
        emissive="#002288"
        emissiveIntensity={1.0}
        metalness={0.85}
        roughness={0.08}
      />
    </mesh>
  );
}

function SAPModuleSpheres() {
  const refs = useRef<(Mesh | null)[]>([]);
  const count = 8;
  const moduleData = Array.from({ length: count }, (_, i) => ({
    baseAngle: (i / count) * Math.PI * 2,
    r: 2.2 + (i % 3) * 0.35,
    speed: 0.18 + i * 0.03,
    yAmp: 0.25 + (i % 4) * 0.18,
  }));
  const colors = [
    "#3B82F6", // ABAP blue
    "#22c55e", // PP green
    "#f59e0b", // SD amber
    "#06b6d4", // MM cyan
    "#a855f7", // FI purple
    "#f43f5e", // CO rose
    "#f97316", // HR orange
    "#14b8a6", // CRM teal
  ];
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const d = moduleData[i];
      const a = d.baseAngle + t * d.speed;
      mesh.position.x = Math.cos(a) * d.r;
      mesh.position.y = Math.sin(t * 0.35 + i) * d.yAmp;
      mesh.position.z = Math.sin(a) * d.r;
      const pulse = 1 + Math.sin(t * 2 + i * 0.9) * 0.25;
      mesh.scale.setScalar(pulse);
    });
  });
  return (
    <>
      {colors.map((color, i) => (
        <mesh
          key={`sap-mod-${color}`}
          ref={(el) => {
            refs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.18, 20, 20]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1.8}
            metalness={0.7}
            roughness={0.12}
          />
        </mesh>
      ))}
    </>
  );
}

function SAPArcLines() {
  const groupRef = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.08;
    }
  });

  const count = 8;
  const lines: {
    start: [number, number, number];
    end: [number, number, number];
  }[] = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const r = 2.2 + (i % 3) * 0.35;
    lines.push({
      start: [0, 0, 0],
      end: [Math.cos(angle) * r, Math.sin(i * 1.1) * 0.4, Math.sin(angle) * r],
    });
  }

  return (
    <group ref={groupRef}>
      {lines.map((line, _i) => {
        const start = new Float32Array(line.start);
        const end = new Float32Array(line.end);
        const positions = new Float32Array([...start, ...end]);
        return (
          <lineSegments
            key={`sap-arc-${line.start[0].toFixed(2)}-${line.start[2].toFixed(2)}`}
          >
            <bufferAttribute attach="geometry" args={[positions, 3]} />
            <lineBasicMaterial color="#38bdf8" transparent opacity={0.35} />
          </lineSegments>
        );
      })}
    </group>
  );
}

function SAPScene() {
  return (
    <>
      <pointLight position={[4, 4, 4]} intensity={3} color="#0A6FFF" />
      <pointLight position={[-4, -3, 3]} intensity={2} color="#3B82F6" />
      <pointLight position={[0, 4, -3]} intensity={1.5} color="#06B6D4" />
      <SAPCentralSphere />
      <SAPModuleSpheres />
      <SAPArcLines />
    </>
  );
}

function LocationNaScene() {
  const dots: [number, number, number][] = [
    [-0.6, 0.4, 0.8],
    [-0.2, 0.3, 1.0],
  ];
  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.3}>
      <mesh>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color="#3B82F6" wireframe />
      </mesh>
      {dots.map((pos) => (
        <mesh key={`na-${pos[0]}-${pos[1]}`} position={pos}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial
            color="#93C5FD"
            emissive="#3B82F6"
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}
    </Float>
  );
}

const ServiceSceneContent = memo(({ service }: { service: ServiceType }) => {
  switch (service) {
    case "enterprise-app":
      return <EnterpriseAppScene />;
    case "product-eng":
      return <ProductEngScene />;
    case "staff-aug":
      return <StaffAugScene />;
    case "microsoft":
      return <MicrosoftScene />;
    case "oracle":
      return <OracleScene />;
    case "ai-ml":
      return <AiMlScene />;
    case "ai":
      return <SemiconductorScene />;
    case "semiconductor":
      return <SemiconductorScene />;
    case "software":
      return <SoftwareScene />;
    case "cloud":
      return <CloudScene />;
    case "gcc":
      return <GccScene />;
    case "eor":
      return <EorScene />;
    case "msp":
      return <MspScene />;
    case "digital":
      return <DigitalScene />;
    case "sap":
      return <SAPScene />;
    case "location-india":
      return <LocationIndiaScene />;
    case "location-asia":
      return <LocationAsiaScene />;
    case "location-na":
      return <LocationNaScene />;
    default:
      return <EnterpriseAppScene />;
  }
});

ServiceSceneContent.displayName = "ServiceSceneContent";

// Large primary scenes use a wider camera FOV (50) for more immersive framing.
// Smaller supplementary scenes keep the old FOV (65).
const WIDE_FOV_SERVICES: ServiceType[] = [
  "enterprise-app",
  "product-eng",
  "staff-aug",
  "gcc",
  "msp",
  "eor",
  "sap",
];

// Inner component that runs useFrame inside <Canvas>
function EntranceGroup({
  isVisible,
  children,
}: {
  isVisible: boolean;
  children: React.ReactNode;
}) {
  const groupRef = useRef<import("three").Group>(null);
  const entranceRef = useRef(0);
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useFrame((_, delta) => {
    if (!groupRef.current || reducedMotion) return;
    if (isVisible && entranceRef.current < 1) {
      entranceRef.current = Math.min(1, entranceRef.current + delta / 1.5);
      const t = entranceRef.current;
      const ease = 1 - (1 - t) ** 3;
      groupRef.current.scale.setScalar(0.8 + 0.2 * ease);
      groupRef.current.rotation.y = (-15 * (1 - ease) * Math.PI) / 180;
    }
  });

  return <group ref={groupRef}>{children}</group>;
}

const ServiceScene3D = memo(
  ({ service, height = 480 }: ServiceScene3DProps) => {
    const isWide = WIDE_FOV_SERVICES.includes(service);
    const fov = isWide ? 50 : 65;
    const heightPx = `${height}px`;

    // Intersection Observer for entrance visibility
    const wrapperRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);
    useEffect(() => {
      const el = wrapperRef.current;
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            obs.disconnect();
          }
        },
        { threshold: 0.1 },
      );
      obs.observe(el);
      return () => obs.disconnect();
    }, []);

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Mouse parallax tilt state
    const [tiltX, setTiltX] = useState(0);
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      if (reducedMotion) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const normalised = (e.clientX - rect.left) / rect.width - 0.5;
      setTiltX(normalised * 8);
    };
    const handleMouseLeave = () => setTiltX(0);

    const wrapperStyle: CSSProperties = {
      width: "100%",
      height: heightPx,
      minHeight: "160px",
      transform: reducedMotion
        ? undefined
        : `perspective(800px) rotateX(${tiltX}deg)`,
      transition: "transform 0.15s ease-out",
    };

    return (
      <div
        ref={wrapperRef}
        style={wrapperStyle}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <Suspense
          fallback={
            <div
              style={{ width: "100%", height: heightPx, minHeight: "160px" }}
              className="bg-slate-900"
            />
          }
        >
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0, isWide ? 6 : 3], fov }}
            style={{ width: "100%", height: heightPx }}
            gl={{ alpha: false }}
          >
            <color attach="background" args={["#050d1a"]} />
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <Stars
              radius={isWide ? 5 : 100}
              depth={isWide ? 3 : 50}
              count={isWide ? 2000 : 1000}
              factor={isWide ? 3 : 4}
              saturation={0}
              fade
            />
            <EntranceGroup isVisible={isVisible}>
              <ServiceSceneContent service={service} />
            </EntranceGroup>
            <OrbitControls
              autoRotate
              autoRotateSpeed={isWide ? 0.8 : 1.2}
              enableZoom={false}
              enablePan={false}
              enableRotate={false}
            />
          </Canvas>
        </Suspense>
      </div>
    );
  },
);

ServiceScene3D.displayName = "ServiceScene3D";

export default ServiceScene3D;
