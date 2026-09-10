import FlashOverlay from "@/components/FlashOverlay";
import PageHero from "@/components/PageHero";
import { Canvas, useFrame } from "@react-three/fiber";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  Factory,
  Globe,
  Landmark,
  Layers,
  MessageSquare,
  ShieldCheck,
  ShoppingCart,
  TrendingUp,
  Truck,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { Mesh } from "three";

type ModuleShape =
  | "torusKnot"
  | "torus"
  | "octahedron"
  | "box"
  | "icosahedron"
  | "dodecahedron"
  | "sphere"
  | "cylinder";

function SAPModuleIcon({
  shape,
  color,
}: { shape: ModuleShape; color: string }) {
  const meshRef = useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5;
      meshRef.current.rotation.y += delta * 0.7;
    }
  });

  const geometryArgs = {
    torusKnot: [0.35, 0.12, 64, 8],
    torus: [0.35, 0.12, 16, 32],
    octahedron: [0.4],
    box: [0.5, 0.5, 0.5],
    icosahedron: [0.4],
    dodecahedron: [0.4],
    sphere: [0.35, 16, 16],
    cylinder: [0.25, 0.25, 0.6, 16],
  } as const;

  return (
    <mesh ref={meshRef}>
      {shape === "torusKnot" && (
        <torusKnotGeometry args={geometryArgs.torusKnot} />
      )}
      {shape === "torus" && <torusGeometry args={geometryArgs.torus} />}
      {shape === "octahedron" && (
        <octahedronGeometry args={geometryArgs.octahedron} />
      )}
      {shape === "box" && <boxGeometry args={geometryArgs.box} />}
      {shape === "icosahedron" && (
        <icosahedronGeometry args={geometryArgs.icosahedron} />
      )}
      {shape === "dodecahedron" && (
        <dodecahedronGeometry args={geometryArgs.dodecahedron} />
      )}
      {shape === "sphere" && <sphereGeometry args={geometryArgs.sphere} />}
      {shape === "cylinder" && (
        <cylinderGeometry args={geometryArgs.cylinder} />
      )}
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.4}
      />
    </mesh>
  );
}

function ModuleIconCanvas({
  shape,
  color,
}: { shape: ModuleShape; color: string }) {
  return (
    <div
      className="mb-3 h-16 w-16 overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] transition-all duration-300 group-hover:h-20 group-hover:w-20 group-hover:scale-110 group-hover:rounded-xl group-hover:border-white/30 group-hover:shadow-[0_0_18px_var(--glow)]"
      style={{ "--glow": `${color}66` } as React.CSSProperties}
    >
      <Canvas
        camera={{ position: [0, 0, 1.5] }}
        dpr={[1, 1]}
        gl={{ antialias: false }}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[2, 2, 2]} intensity={1.5} />
        <pointLight position={[-2, -1, 1]} intensity={0.6} color={color} />
        <SAPModuleIcon shape={shape} color={color} />
      </Canvas>
    </div>
  );
}

const sapModules = [
  {
    icon: Database,
    title: "SAP S/4HANA",
    description:
      "Next-generation ERP suite built on in-memory HANA database. Real-time analytics, simplified data model, and intelligent automation for finance, procurement, and supply chain.",
    color: "#3B82F6",
    shape: "torusKnot" as ModuleShape,
  },
  {
    icon: Globe,
    title: "SAP BTP (Business Technology Platform)",
    description:
      "Unified platform for data, analytics, AI, application development, and integration. Extend SAP and non-SAP systems with low-code tools and enterprise-grade governance.",
    color: "#8B5CF6",
    shape: "torus" as ModuleShape,
  },
  {
    icon: BarChart3,
    title: "SAP Analytics Cloud",
    description:
      "Cloud-native BI and planning solution combining business intelligence, augmented analytics, and enterprise planning in a single interface powered by AI.",
    color: "#10B981",
    shape: "octahedron" as ModuleShape,
  },
  {
    icon: Cpu,
    title: "SAP AI Core & AI Business Services",
    description:
      "Embed AI into SAP workflows with pre-trained services for document processing, recommendation, classification, and custom ML model lifecycle management.",
    color: "#F59E0B",
    shape: "box" as ModuleShape,
  },
  {
    icon: Users,
    title: "SAP SuccessFactors",
    description:
      "Cloud-based HCM suite covering talent acquisition, onboarding, performance management, learning, compensation, and workforce analytics across global teams.",
    color: "#EC4899",
    shape: "icosahedron" as ModuleShape,
  },
  {
    icon: ShoppingCart,
    title: "SAP CX (Customer Experience)",
    description:
      "End-to-end customer experience suite spanning commerce, marketing, sales, service, and customer data — delivering personalised omnichannel engagement.",
    color: "#06B6D4",
    shape: "dodecahedron" as ModuleShape,
  },
  {
    icon: Factory,
    title: "SAP Manufacturing & Industry 4.0",
    description:
      "Digital manufacturing solutions integrating IoT, MES, and ERP for smart factories. Real-time production monitoring, predictive maintenance, and quality management.",
    color: "#EF4444",
    shape: "sphere" as ModuleShape,
  },
  {
    icon: Truck,
    title: "SAP Supply Chain Management",
    description:
      "Resilient supply chain planning and execution — demand sensing, inventory optimisation, logistics tracking, and supplier collaboration on a single platform.",
    color: "#14B8A6",
    shape: "cylinder" as ModuleShape,
  },
];

const useCases = [
  {
    icon: Landmark,
    title: "Financial Services",
    points: [
      "Real-time regulatory reporting and compliance automation",
      "Integrated risk management and fraud detection",
      "Customer 360° view across banking, insurance, and wealth",
    ],
  },
  {
    icon: Factory,
    title: "Manufacturing",
    points: [
      "Industry 4.0 smart factory with IoT-enabled production lines",
      "Predictive maintenance reducing downtime by 35%",
      "End-to-end supply chain visibility and traceability",
    ],
  },
  {
    icon: ShoppingCart,
    title: "Retail & Consumer Goods",
    points: [
      "Omnichannel commerce with unified inventory and pricing",
      "AI-driven demand forecasting and assortment planning",
      "Personalised customer journeys across all touchpoints",
    ],
  },
  {
    icon: Truck,
    title: "Logistics & Transportation",
    points: [
      "Real-time shipment tracking and route optimisation",
      "Warehouse automation with robotics integration",
      "Freight cost management and carbon footprint tracking",
    ],
  },
  {
    icon: BookOpen,
    title: "Public Sector & Education",
    points: [
      "Citizen-centric service delivery platforms",
      "Budget planning and grant management automation",
      "Transparent procurement and vendor management",
    ],
  },
  {
    icon: Layers,
    title: "Healthcare & Pharma",
    points: [
      "Clinical trial management and regulatory compliance",
      "Pharma supply chain with cold-chain monitoring",
      "Patient engagement and healthcare provider networks",
    ],
  },
];

const benefits = [
  { icon: TrendingUp, value: "40–60%", label: "Faster financial close" },
  {
    icon: ShieldCheck,
    value: "99.9%",
    label: "Uptime with cloud-native architecture",
  },
  {
    icon: Zap,
    value: "3×",
    label: "Faster reporting with real-time analytics",
  },
  { icon: Clock, value: "50%", label: "Reduction in manual processes" },
  { icon: Users, value: "30%", label: "Improvement in workforce productivity" },
];

const phases = [
  {
    phase: "Phase 1",
    title: "Discovery & Blueprint",
    duration: "Weeks 1–4",
    description:
      "Current-state assessment, process mapping, fit-gap analysis, and target architecture blueprint. Stakeholder workshops and ROI modelling.",
  },
  {
    phase: "Phase 2",
    title: "Design & Configuration",
    duration: "Weeks 5–16",
    description:
      "System configuration, custom development, data migration strategy, integration design, and security framework implementation.",
  },
  {
    phase: "Phase 3",
    title: "Testing & Training",
    duration: "Weeks 17–22",
    description:
      "Unit, integration, and UAT testing cycles. End-user training, change management, and go-live readiness assessment.",
  },
  {
    phase: "Phase 4",
    title: "Go-Live & Optimisation",
    duration: "Weeks 23–28+",
    description:
      "Production cutover, hypercare support, performance tuning, and continuous improvement roadmap with quarterly business reviews.",
  },
];

export default function SAPEnterprisePage() {
  const [flashDone, setFlashDone] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className="min-h-screen bg-[#0a1628]">
      {!flashDone && <FlashOverlay onDone={() => setFlashDone(true)} />}

      <PageHero
        imageSrc="/assets/images/sap-hero.jpg"
        title="SAP Enterprise Solutions"
        subtitle="Transform your enterprise with intelligent, cloud-native SAP implementations"
        description="From S/4HANA migration to BTP extensions and AI-powered analytics — Technsquare delivers end-to-end SAP transformation for global enterprises."
        scene3DType="sap"
        overlayColor="from-[#0a1628]/90 via-[#0a1628]/70 to-[#0a1628]/40"
        ctaButton={{ label: "Request SAP Consultation", href: "/contact" }}
      />

      {/* SAP Modules */}
      <section className="relative py-20 md:py-28 bg-[#0a1628]">
        <div className="container">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
              SAP Module Expertise
            </h2>
            <p className="text-lg text-slate-300">
              Deep capabilities across the full SAP portfolio — from core ERP to
              cloud platform extensions and AI services.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {sapModules.map((m, i) => (
              <div
                key={m.title}
                data-ocid={`sap.module.card.${i + 1}`}
                className="group rounded-xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-white/30 hover:bg-white/[0.08] hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
              >
                <ModuleIconCanvas shape={m.shape} color={m.color} />
                <div
                  className="mb-4 inline-flex rounded-lg p-3"
                  style={{ backgroundColor: `${m.color}15` }}
                >
                  <m.icon className="h-6 w-6" style={{ color: m.color }} />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-white">
                  {m.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {m.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="relative py-20 md:py-28 bg-[#070f1d]">
        <div className="container">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
              Global Use Cases by Industry
            </h2>
            <p className="text-lg text-slate-300">
              Proven SAP implementations across industries and geographies —
              tailored to local compliance and global standards.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {useCases.map((u, i) => (
              <div
                key={u.title}
                data-ocid={`sap.usecase.card.${i + 1}`}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
              >
                <div className="mb-4 inline-flex rounded-lg bg-blue-500/10 p-3">
                  <u.icon className="h-6 w-6 text-blue-400" />
                </div>
                <h3 className="mb-3 text-lg font-semibold text-white">
                  {u.title}
                </h3>
                <ul className="space-y-2">
                  {u.points.map((p, j) => (
                    <li
                      key={`${u.title}-${j}`}
                      className="flex items-start gap-2 text-sm text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="relative py-20 md:py-28 bg-[#0a1628]">
        <div className="container">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
              Enterprise Business Benefits
            </h2>
            <p className="text-lg text-slate-300">
              Measurable outcomes from SAP transformation engagements.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {benefits.map((b, i) => (
              <div
                key={b.label}
                data-ocid={`sap.benefit.card.${i + 1}`}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-6 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
              >
                <div className="mx-auto mb-4 inline-flex rounded-full bg-blue-500/10 p-3">
                  <b.icon className="h-6 w-6 text-blue-400" />
                </div>
                <div className="mb-1 text-3xl font-bold text-white">
                  {b.value}
                </div>
                <div className="text-sm text-slate-300">{b.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Phase Model */}
      <section className="relative py-20 md:py-28 bg-[#070f1d]">
        <div className="container">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
              SAP Implementation Roadmap
            </h2>
            <p className="text-lg text-slate-300">
              A proven phased approach for enterprise SAP deployment — from
              blueprint to live production.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {phases.map((p, i) => (
              <div
                key={p.title}
                data-ocid={`sap.phase.card.${i + 1}`}
                className="relative rounded-xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
              >
                <div className="mb-3 inline-block rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">
                  {p.phase}
                </div>
                <h3 className="mb-1 text-lg font-semibold text-white">
                  {p.title}
                </h3>
                <p className="mb-3 text-xs text-slate-400">{p.duration}</p>
                <p className="text-sm leading-relaxed text-slate-300">
                  {p.description}
                </p>
                {i < phases.length - 1 && (
                  <div className="absolute -right-3 top-1/2 hidden -translate-y-1/2 lg:block">
                    <ArrowRight className="h-5 w-5 text-slate-600" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technsquare Services */}
      <section className="relative py-20 md:py-28 bg-[#0a1628]">
        <div className="container">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
              Technsquare SAP Services
            </h2>
            <p className="text-lg text-slate-300">
              End-to-end SAP delivery capabilities from certified consultants
              and architects.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Workflow,
                title: "S/4HANA Migration",
                desc: "Greenfield, brownfield, and selective data transition strategies with zero business disruption.",
              },
              {
                icon: Layers,
                title: "BTP Extension Development",
                desc: "Custom apps, integrations, and extensions using SAP Build, CAP, and Kyma runtime.",
              },
              {
                icon: MessageSquare,
                title: "SAP AI & Analytics",
                desc: "Embedded AI services, predictive analytics, and intelligent process automation.",
              },
              {
                icon: ShieldCheck,
                title: "Security & Compliance",
                desc: "Role design, GRC implementation, SOX compliance, and data privacy frameworks.",
              },
              {
                icon: Zap,
                title: "Integration Architecture",
                desc: "SAP-to-SAP and SAP-to-non-SAP integrations using BTP Integration Suite, MuleSoft, and APIs.",
              },
              {
                icon: Clock,
                title: "Managed Services",
                desc: "24/7 application support, monitoring, patching, and continuous optimisation.",
              },
            ].map((s, i) => (
              <div
                key={s.title}
                data-ocid={`sap.service.card.${i + 1}`}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
              >
                <div className="mb-4 inline-flex rounded-lg bg-blue-500/10 p-3">
                  <s.icon className="h-6 w-6 text-blue-400" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-white">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 md:py-28 bg-[#070f1d]">
        <div className="container">
          <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-white/[0.03] p-10 text-center backdrop-blur-sm">
            <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
              Ready to Transform with SAP?
            </h2>
            <p className="mb-8 text-lg text-slate-300">
              Schedule a free SAP readiness assessment with our certified
              architects and discover your fastest path to intelligent
              enterprise.
            </p>
            <Link
              to="/contact"
              data-ocid="sap.cta.consultation_button"
              className="btn-primary-gradient inline-flex items-center gap-2 rounded-lg px-8 py-4 text-base font-semibold text-white shadow-trust transition-all hover:scale-105 hover:shadow-elevated"
            >
              Request SAP Consultation
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
