import { Button } from "@/components/ui/button";
import { Html, OrbitControls, Stars } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Building2, Globe, MapPin, Users } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/* ── Types ── */
interface MarkerData {
  lat: number;
  lon: number;
  label: string;
  type: "delivery" | "office" | "talent";
  count?: string;
}

/* ── Constants ── */
const RADIUS = 2.5;

const MARKERS: MarkerData[] = [
  {
    lat: 17.4065,
    lon: 78.4772,
    label: "Hyderabad",
    type: "delivery",
    count: "250+",
  },
  { lat: 21.1458, lon: 79.0882, label: "Nagpur", type: "office", count: "HQ" },
  {
    lat: 18.5204,
    lon: 73.8567,
    label: "Pune",
    type: "delivery",
    count: "180+",
  },
  {
    lat: 25.2048,
    lon: 55.2708,
    label: "Dubai",
    type: "delivery",
    count: "120+",
  },
  {
    lat: 1.3521,
    lon: 103.8198,
    label: "Singapore",
    type: "delivery",
    count: "90+",
  },
  {
    lat: 37.7749,
    lon: -122.4194,
    label: "San Francisco",
    type: "talent",
    count: "60+",
  },
  {
    lat: 43.6532,
    lon: -79.3832,
    label: "Toronto",
    type: "talent",
    count: "40+",
  },
];

/* ── Helpers ── */
function latLonToVector3(
  lat: number,
  lon: number,
  radius: number,
): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

/* ── 3D Components ── */
function WireframeSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[RADIUS, 64, 64]} />
      <meshBasicMaterial color="#00F0FF" wireframe transparent opacity={0.25} />
    </mesh>
  );
}

function InnerSphere() {
  return (
    <mesh>
      <sphereGeometry args={[RADIUS - 0.02, 32, 32]} />
      <meshBasicMaterial color="#0a1628" transparent opacity={0.9} />
    </mesh>
  );
}

function GridLines() {
  const lines = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const segments = 24;

    // Latitude lines
    for (let i = 1; i < segments; i++) {
      const lat = (i / segments) * Math.PI - Math.PI / 2;
      const r = Math.cos(lat) * RADIUS;
      const y = Math.sin(lat) * RADIUS;
      for (let j = 0; j <= segments; j++) {
        const lon = (j / segments) * Math.PI * 2;
        points.push(new THREE.Vector3(Math.cos(lon) * r, y, Math.sin(lon) * r));
      }
    }

    // Longitude lines
    for (let i = 0; i < segments; i++) {
      const lon = (i / segments) * Math.PI * 2;
      for (let j = 0; j <= segments; j++) {
        const lat = (j / segments) * Math.PI - Math.PI / 2;
        const r = Math.cos(lat) * RADIUS;
        const y = Math.sin(lat) * RADIUS;
        points.push(new THREE.Vector3(Math.cos(lon) * r, y, Math.sin(lon) * r));
      }
    }

    return points;
  }, []);

  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[new Float32Array(lines.flatMap((p) => [p.x, p.y, p.z])), 3]}
        />
      </bufferGeometry>
      <lineBasicMaterial color="#00F0FF" transparent opacity={0.08} />
    </lineSegments>
  );
}

function ConnectionArcs() {
  const arcs = useMemo(() => {
    const hyderabad = latLonToVector3(17.4065, 78.4772, RADIUS);
    const dubai = latLonToVector3(25.2048, 55.2708, RADIUS);
    const singapore = latLonToVector3(1.3521, 103.8198, RADIUS);
    const sf = latLonToVector3(37.7749, -122.4194, RADIUS);

    const connections = [
      [hyderabad, dubai],
      [hyderabad, singapore],
      [dubai, sf],
      [singapore, sf],
      [dubai, singapore],
    ];

    return connections.map(([start, end]) => {
      const mid = new THREE.Vector3()
        .addVectors(start, end)
        .multiplyScalar(0.5);
      mid.normalize().multiplyScalar(RADIUS * 1.3);
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      return curve.getPoints(50);
    });
  }, []);

  const materialRefs = useRef<THREE.LineBasicMaterial[]>([]);

  useFrame(({ clock }) => {
    materialRefs.current.forEach((mat, i) => {
      if (mat) {
        mat.opacity = 0.3 + Math.sin(clock.getElapsedTime() * 2 + i) * 0.2;
      }
    });
  });

  return (
    <>
      {arcs.map((points, i) => {
        const positions = new Float32Array(
          points.flatMap((p) => [p.x, p.y, p.z]),
        );
        return (
          <lineSegments
            key={`arc-${points[0]?.x.toFixed(2)}-${points[0]?.y.toFixed(2)}`}
          >
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[positions, 3]}
              />
            </bufferGeometry>
            <lineBasicMaterial
              ref={(el) => {
                if (el) materialRefs.current[i] = el;
              }}
              color="#00F0FF"
              transparent
              opacity={0.3}
            />
          </lineSegments>
        );
      })}
    </>
  );
}

function PulsingMarker({ marker }: { marker: MarkerData }) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const position = useMemo(
    () => latLonToVector3(marker.lat, marker.lon, RADIUS),
    [marker],
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (meshRef.current) {
      const scale = 1 + Math.sin(t * 3 + marker.lon) * 0.15;
      meshRef.current.scale.setScalar(scale);
    }
    if (ringRef.current) {
      const scale = 1 + ((t * 0.8 + marker.lat) % 2);
      ringRef.current.scale.setScalar(scale);
      (ringRef.current.material as THREE.MeshBasicMaterial).opacity = Math.max(
        0,
        1 - ((t * 0.8 + marker.lat) % 2) / 2,
      );
    }
  });

  const color =
    marker.type === "delivery"
      ? "#00F0FF"
      : marker.type === "office"
        ? "#FFD700"
        : "#FF6B6B";

  return (
    <group ref={groupRef} position={position}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh ref={ringRef}>
        <ringGeometry args={[0.08, 0.1, 32]} />
        <meshBasicMaterial color={color} transparent side={THREE.DoubleSide} />
      </mesh>
      <Html distanceFactor={8} style={{ pointerEvents: "none" }}>
        <div
          className="flex flex-col items-center"
          style={{ transform: "translate(-50%, -100%)", marginTop: "-12px" }}
        >
          <div className="glass-strong rounded-lg px-3 py-1.5 border border-primary/30 whitespace-nowrap">
            <div className="flex items-center gap-1.5">
              <MapPin className="h-3 w-3 text-primary" />
              <span className="text-xs font-semibold text-foreground">
                {marker.label}
              </span>
            </div>
            {marker.count && (
              <div className="text-[10px] text-muted-foreground text-center mt-0.5">
                {marker.count}
              </div>
            )}
          </div>
        </div>
      </Html>
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={0.5} />
      <Stars
        radius={100}
        depth={50}
        count={3000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />
      <InnerSphere />
      <WireframeSphere />
      <GridLines />
      <ConnectionArcs />
      {MARKERS.map((marker) => (
        <PulsingMarker key={marker.label} marker={marker} />
      ))}
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={4}
        maxDistance={12}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </>
  );
}

/* ── Page ── */
export default function GlobeViewPage() {
  return (
    <div className="relative min-h-screen bg-background">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10 px-6 py-4">
        <div className="flex items-center justify-between">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            asChild
            className="text-muted-foreground hover:text-foreground glass"
          >
            <Link to="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <div className="flex items-center gap-2 glass-strong rounded-lg px-4 py-2">
            <Globe className="h-5 w-5 text-primary" />
            <span className="text-sm font-semibold text-foreground">
              Global Presence
            </span>
          </div>
        </div>
      </div>

      {/* 3D Canvas */}
      <div className="h-screen w-full">
        <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
          <Scene />
        </Canvas>
      </div>

      {/* Overlay Stats */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-fade-in-up"
        style={{
          animationDelay: "1s",
          animationDuration: "0.6s",
          animationFillMode: "both",
        }}
      >
        <div className="glass-strong rounded-2xl border border-primary/20 px-8 py-6">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Building2 className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">7</div>
                <div className="text-xs text-muted-foreground">
                  Global Offices
                </div>
              </div>
            </div>
            <div className="h-10 w-px bg-border" />
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">500+</div>
                <div className="text-xs text-muted-foreground">
                  Engineers Worldwide
                </div>
              </div>
            </div>
            <div className="h-10 w-px bg-border" />
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">3</div>
                <div className="text-xs text-muted-foreground">Continents</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div
        className="absolute bottom-8 right-8 z-10 animate-fade-in-right"
        style={{
          animationDelay: "1.2s",
          animationDuration: "0.6s",
          animationFillMode: "both",
        }}
      >
        <div className="glass-strong rounded-xl border border-primary/20 px-4 py-3">
          <div className="text-xs font-semibold text-foreground mb-2">
            Legend
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="h-2.5 w-2.5 rounded-full bg-[#00F0FF]" />
              <span className="text-xs text-muted-foreground">
                Delivery Center
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2.5 w-2.5 rounded-full bg-[#FFD700]" />
              <span className="text-xs text-muted-foreground">
                Headquarters
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2.5 w-2.5 rounded-full bg-[#FF6B6B]" />
              <span className="text-xs text-muted-foreground">Talent Hub</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
