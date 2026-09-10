import { Canvas, useFrame } from "@react-three/fiber";
import { Link } from "@tanstack/react-router";
import {
  Bot,
  Brain,
  Building2,
  ChevronRight,
  Cloud,
  Code2,
  Database,
  Puzzle,
  ShieldCheck,
  Slack,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import type React from "react";
import { Suspense, useRef } from "react";
import type { Group } from "three";
import FlashOverlay from "../components/FlashOverlay";
import PageHero from "../components/PageHero";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

// ── Agent Swarm 3D Scene ─────────────────────────────────────────────────────

const SWARM_ORBITS: {
  color: string;
  speed: number;
  radius: number;
  yOffset: number;
}[] = [
  { color: "#F59E0B", speed: 0.8, radius: 1.4, yOffset: 0.2 }, // amber
  { color: "#3B82F6", speed: 0.6, radius: 1.7, yOffset: -0.3 }, // blue
  { color: "#A855F7", speed: 1.0, radius: 1.2, yOffset: 0.5 }, // purple
  { color: "#22C55E", speed: 0.55, radius: 2.0, yOffset: -0.1 }, // green
  { color: "#EF4444", speed: 0.9, radius: 1.5, yOffset: 0.3 }, // red
  { color: "#F8FAFC", speed: 0.45, radius: 1.9, yOffset: -0.4 }, // white
];

function AgentSwarmSphere({
  color,
  speed,
  radius,
  yOffset,
  idx,
}: {
  color: string;
  speed: number;
  radius: number;
  yOffset: number;
  idx: number;
}) {
  const ref = useRef<import("three").Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const angle = t * speed + (idx / SWARM_ORBITS.length) * Math.PI * 2;
    ref.current.position.x = Math.cos(angle) * radius;
    ref.current.position.y = yOffset + Math.sin(t * 0.4 + idx) * 0.2;
    ref.current.position.z = Math.sin(angle) * radius;
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.18, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2}
      />
    </mesh>
  );
}

function AgentSwarmScene() {
  const groupRef = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (groupRef.current)
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.12;
  });
  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 0, 0]} intensity={4} color="#00F0FF" />
      <mesh>
        <sphereGeometry args={[0.42, 32, 32]} />
        <meshStandardMaterial
          color="#00F0FF"
          emissive="#00a8cc"
          emissiveIntensity={1.6}
          metalness={0.9}
          roughness={0.05}
        />
      </mesh>
      {SWARM_ORBITS.map((o, i) => (
        <AgentSwarmSphere key={o.color} {...o} idx={i} />
      ))}
    </group>
  );
}

function AgentSwarmCanvas() {
  return (
    <div
      data-ocid="agentforce.swarm_canvas"
      style={{ width: "100%", aspectRatio: "16/9", maxHeight: "320px" }}
      aria-hidden="true"
    >
      <Suspense
        fallback={
          <div
            style={{ width: "100%", height: "100%" }}
            className="bg-[#030d1a] rounded-xl"
          />
        }
      >
        <Canvas
          camera={{ position: [0, 0, 4.5], fov: 55 }}
          style={{ borderRadius: "0.75rem" }}
          gl={{ alpha: false }}
        >
          <color attach="background" args={["#030d1a"]} />
          <AgentSwarmScene />
        </Canvas>
      </Suspense>
    </div>
  );
}

export function AgentforcePage() {
  useScrollAnimation();

  return (
    <div className="min-h-screen bg-[#0a1628]">
      <FlashOverlay />

      {/* Hero */}
      <PageHero
        imageSrc=""
        scene3DType="agentforce"
        title="Salesforce & Agentic AI — Agentforce"
        subtitle="Salesforce has gone all-in on Agentic AI through Agentforce — now its core strategic platform, enabling businesses to build, deploy, and manage AI agents natively within the Salesforce ecosystem."
      />
      {/* Agent Swarm 3D accent — decorative orbiting agent visualization */}
      <div className="relative z-10 px-4 pb-4 -mt-6">
        <div className="container mx-auto max-w-2xl">
          <AgentSwarmCanvas />
        </div>
      </div>

      {/* Circuit overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-20">
        <svg
          width="100%"
          height="100%"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          role="presentation"
        >
          <defs>
            <pattern
              id="circuit-agentforce"
              x="0"
              y="0"
              width="80"
              height="80"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M10 40 H30 M50 40 H70 M40 10 V30 M40 50 V70"
                stroke="#00d4ff"
                strokeWidth="0.5"
                fill="none"
                opacity="0.4"
              />
              <circle cx="40" cy="40" r="2" fill="#00d4ff" opacity="0.3" />
              <circle cx="10" cy="40" r="1.5" fill="#3B82F6" opacity="0.4" />
              <circle cx="70" cy="40" r="1.5" fill="#3B82F6" opacity="0.4" />
              <circle cx="40" cy="10" r="1.5" fill="#00d4ff" opacity="0.3" />
              <circle cx="40" cy="70" r="1.5" fill="#00d4ff" opacity="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit-agentforce)" />
        </svg>
      </div>

      <div className="relative z-10">
        {/* What Agentforce Does */}
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                What Agentforce Does
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-3xl mx-auto text-[#94a3b8] text-lg leading-relaxed">
                Agentforce agents are powered by the{" "}
                <span className="text-[#00d4ff] font-semibold">
                  Atlas Reasoning Engine
                </span>{" "}
                — Salesforce's proprietary reasoning layer that enables agents
                to think through complex goals, break them into steps, retrieve
                data, and take action across CRM, ERP, and third-party systems
                without human handholding.
              </p>
            </div>
            {/* Architecture Diagram */}
            <div className="mb-14 animate-on-scroll is-visible">
              <AgentforceArchitectureDiagram />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {AGENTFORCE_COMPONENTS.map((item, i) => (
                <div
                  key={item.title}
                  data-ocid={`agentforce.component.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-white/10 hover:bg-white/10 transition-all duration-300 group relative"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-blue-500/15 text-[#00d4ff] group-hover:bg-blue-500/25 transition-colors">
                      {item.icon}
                    </div>
                    <h3 className="font-bold text-white text-lg">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[#94a3b8] text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>
                  {item.href && (
                    <Link
                      to={
                        item.href as
                          | "/agent-builder"
                          | "/data-cloud"
                          | "/mulesoft"
                          | "/atlas-reasoning-engine"
                          | "/slack-integration"
                          | "/out-of-box-agents"
                      }
                      data-ocid={`agentforce.component.details_link.${i + 1}`}
                      className="inline-flex items-center gap-1.5 text-[#00d4ff] text-xs font-semibold hover:text-white transition-colors group/link"
                    >
                      View Details
                      <ChevronRight className="h-3.5 w-3.5 group-hover/link:translate-x-0.5 transition-transform" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases by Enterprise Function */}
        <section className="py-20 bg-[#06111e]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Use Cases by Enterprise Function
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {USE_CASES.map((uc, i) => (
                <div
                  key={uc.title}
                  data-ocid={`agentforce.usecase.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-white/10 hover:bg-white/10 transition-all duration-300 group"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`p-2.5 rounded-xl ${uc.iconBg} group-hover:scale-110 transition-transform`}
                    >
                      {uc.icon}
                    </div>
                    <h3 className="font-bold text-white text-lg">{uc.title}</h3>
                  </div>
                  <UseCaseWorkflowSVG
                    color={uc.svgColor}
                    role={uc.svgRole}
                    action={uc.svgAction}
                    outcome={uc.svgOutcome}
                  />
                  <ul className="space-y-2">
                    {uc.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-sm text-[#94a3b8]"
                      >
                        <ChevronRight className="h-4 w-4 text-[#00d4ff] mt-0.5 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Enterprise Business Benefits */}
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Enterprise Business Benefits
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
            </div>
            {/* Metrics Chart */}
            <div className="mb-14 animate-on-scroll is-visible">
              <BenefitsMetricsChart />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {BENEFITS.map((b, i) => (
                <div
                  key={b.title}
                  data-ocid={`agentforce.benefit.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-white/10 hover:bg-white/10 transition-all duration-300"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#3B82F6] mb-2">
                    {b.stat}
                  </div>
                  <h3 className="font-bold text-white text-lg mb-2">
                    {b.title}
                  </h3>
                  <p className="text-[#94a3b8] text-sm leading-relaxed">
                    {b.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Adoption Roadmap */}
        <section className="py-20 bg-[#06111e]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Agentic AI Adoption Roadmap
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-2xl mx-auto text-[#94a3b8]">
                A realistic phased approach for enterprise clients deploying
                Agentforce at scale.
              </p>
            </div>
            {/* Roadmap Timeline SVG */}
            <div className="mb-14 animate-on-scroll is-visible">
              <RoadmapTimelineSVG />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {ROADMAP.map((phase, i) => (
                <div
                  key={phase.phase}
                  data-ocid={`agentforce.roadmap.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-white/10 hover:bg-white/10 transition-all duration-300 relative overflow-hidden"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="absolute top-4 right-4 text-6xl font-black text-white/5">
                    {i + 1}
                  </div>
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#3B82F6] text-white font-extrabold text-lg mb-4">
                    {i + 1}
                  </div>
                  <div className="text-[#00d4ff] text-xs font-semibold uppercase tracking-widest mb-1">
                    {phase.timeline}
                  </div>
                  <h3 className="text-white font-extrabold text-xl mb-3">
                    {phase.phase}
                  </h3>
                  <p className="text-[#94a3b8] text-sm leading-relaxed mb-3">
                    {phase.description}
                  </p>
                  <div className="text-[#60A5FA] text-xs italic">
                    {phase.example}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Considerations */}
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Key Considerations for Enterprise Clients
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {CONSIDERATIONS.map((c, i) => (
                <div
                  key={c.title}
                  data-ocid={`agentforce.consideration.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-white/10 hover:bg-white/10 transition-all duration-300 group"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-amber-500/15 text-amber-400 group-hover:bg-amber-500/25 transition-colors">
                      {c.icon}
                    </div>
                    <h3 className="font-bold text-white">{c.title}</h3>
                  </div>
                  <p className="text-[#94a3b8] text-sm leading-relaxed">
                    {c.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technsquare's Opportunity */}
        <section className="py-20 bg-gradient-to-br from-[#06111e] via-[#0a1f4e] to-[#06111e]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <div className="inline-block px-4 py-1.5 rounded-full bg-blue-500/15 border border-white/5 text-[#00d4ff] text-xs font-semibold uppercase tracking-widest mb-4">
                Technsquare's Opportunity
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Your Agentforce Growth Partner
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-2xl mx-auto text-[#94a3b8]">
                Technsquare's positioning in IT Staff Augmentation and
                Enterprise Technology Solutions makes Agentic AI a significant
                growth opportunity.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {OPPORTUNITIES.map((opp, i) => (
                <div
                  key={opp.title}
                  data-ocid={`agentforce.opportunity.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-white/10 hover:bg-white/10 transition-all duration-300 group"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-[#00d4ff]/20 to-[#3B82F6]/20 text-[#00d4ff] group-hover:from-[#00d4ff]/30 group-hover:to-[#3B82F6]/30 transition-colors shrink-0">
                      {opp.icon}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-white text-lg mb-2">
                        {opp.title}
                      </h3>
                      <p className="text-[#94a3b8] text-sm leading-relaxed">
                        {opp.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center animate-on-scroll">
              <Link
                to="/consultation"
                data-ocid="agentforce.cta_button"
                className="btn-primary-gradient inline-flex items-center gap-2 rounded-lg px-8 py-4 text-base font-bold text-white shadow-trust transition-all hover:scale-105 hover:shadow-elevated"
              >
                <Zap className="h-5 w-5" />
                Start Your Agentforce Journey
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

// ─── SVG Diagram Components ──────────────────────────────────────────────────

function AgentforceArchitectureDiagram() {
  const nodes = [
    {
      id: "atlas",
      label: "Atlas Reasoning",
      sublabel: "Engine",
      angle: 0,
      color: "#F59E0B",
      glow: "#F59E0B",
    },
    {
      id: "builder",
      label: "Agent Builder",
      sublabel: "",
      angle: 60,
      color: "#3B82F6",
      glow: "#3B82F6",
    },
    {
      id: "datacloud",
      label: "Data Cloud",
      sublabel: "",
      angle: 120,
      color: "#06B6D4",
      glow: "#06B6D4",
    },
    {
      id: "mulesoft",
      label: "MuleSoft",
      sublabel: "Integration",
      angle: 180,
      color: "#8B5CF6",
      glow: "#8B5CF6",
    },
    {
      id: "slack",
      label: "Slack",
      sublabel: "Integration",
      angle: 240,
      color: "#10B981",
      glow: "#10B981",
    },
    {
      id: "outofbox",
      label: "Out-of-Box",
      sublabel: "Agents",
      angle: 300,
      color: "#EC4899",
      glow: "#EC4899",
    },
  ];
  const cx = 400;
  const cy = 220;
  const r = 155;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 800 440"
        className="w-full max-w-3xl mx-auto"
        aria-label="Agentforce Architecture Diagram"
        role="img"
      >
        <defs>
          <radialGradient id="hubGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1e40af" />
            <stop offset="100%" stopColor="#0a1628" />
          </radialGradient>
          <filter id="glow-arch">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <style>{`
            @keyframes dash-anim { to { stroke-dashoffset: 0; } }
            .arch-line { stroke-dasharray: 8 4; stroke-dashoffset: 40; animation: dash-anim 2s linear infinite; }
            @keyframes pulse-node { 0%,100%{opacity:.9} 50%{opacity:1} }
            .arch-node { animation: pulse-node 2.5s ease-in-out infinite; }
          `}</style>
        </defs>
        {/* Connection lines */}
        {nodes.map((n) => {
          const nx = cx + r * Math.cos(toRad(n.angle));
          const ny = cy + r * Math.sin(toRad(n.angle));
          return (
            <line
              key={`line-${n.id}`}
              x1={cx}
              y1={cy}
              x2={nx}
              y2={ny}
              stroke={n.color}
              strokeWidth="1.5"
              opacity="0.5"
              className="arch-line"
            />
          );
        })}
        {/* Center hub */}
        <circle
          cx={cx}
          cy={cy}
          r="52"
          fill="url(#hubGrad)"
          stroke="#3B82F6"
          strokeWidth="2"
          filter="url(#glow-arch)"
        />
        <circle
          cx={cx}
          cy={cy}
          r="42"
          fill="none"
          stroke="#06B6D4"
          strokeWidth="1"
          opacity="0.5"
          strokeDasharray="4 4"
        />
        <text
          x={cx}
          y={cy - 8}
          textAnchor="middle"
          fill="#ffffff"
          fontSize="11"
          fontWeight="bold"
        >
          Agentforce
        </text>
        <text x={cx} y={cy + 7} textAnchor="middle" fill="#06B6D4" fontSize="9">
          Platform Core
        </text>
        <text
          x={cx}
          y={cy + 20}
          textAnchor="middle"
          fill="#94a3b8"
          fontSize="8"
        >
          AI-Native CRM
        </text>
        {/* Outer nodes */}
        {nodes.map((n) => {
          const nx = cx + r * Math.cos(toRad(n.angle));
          const ny = cy + r * Math.sin(toRad(n.angle));
          return (
            <g key={n.id} className="arch-node">
              <circle
                cx={nx}
                cy={ny}
                r="40"
                fill="#0f1e35"
                stroke={n.color}
                strokeWidth="2"
                filter="url(#glow-arch)"
                opacity="0.95"
              />
              <circle
                cx={nx}
                cy={ny}
                r="33"
                fill="none"
                stroke={n.color}
                strokeWidth="0.5"
                opacity="0.3"
              />
              <text
                x={nx}
                y={ny - 6}
                textAnchor="middle"
                fill={n.color}
                fontSize="9"
                fontWeight="bold"
              >
                {n.label}
              </text>
              {n.sublabel && (
                <text
                  x={nx}
                  y={ny + 7}
                  textAnchor="middle"
                  fill="#94a3b8"
                  fontSize="8"
                >
                  {n.sublabel}
                </text>
              )}
            </g>
          );
        })}
        {/* Title */}
        <text x={cx} y={415} textAnchor="middle" fill="#94a3b8" fontSize="10">
          Agentforce Component Architecture — Hub & Spoke Model
        </text>
      </svg>
    </div>
  );
}

function UseCaseWorkflowSVG({
  color,
  role,
  action,
  outcome,
}: {
  color: string;
  role: string;
  action: string;
  outcome: string;
}) {
  return (
    <svg
      viewBox="0 0 280 52"
      className="w-full mt-2 mb-1"
      aria-hidden="true"
      role="presentation"
    >
      <defs>
        <style>{`
          @keyframes flow-arrow { 0%{stroke-dashoffset:20} 100%{stroke-dashoffset:0} }
          .flow-arr { stroke-dasharray:4 3; animation: flow-arrow 1.2s linear infinite; }
        `}</style>
      </defs>
      {/* Role box */}
      <rect
        x="2"
        y="10"
        width="74"
        height="32"
        rx="6"
        fill="#0f1e35"
        stroke={color}
        strokeWidth="1.5"
        opacity="0.9"
      />
      <text
        x="39"
        y="29"
        textAnchor="middle"
        fill={color}
        fontSize="8.5"
        fontWeight="bold"
      >
        {role}
      </text>
      {/* Arrow 1 */}
      <line
        x1="76"
        y1="26"
        x2="102"
        y2="26"
        stroke={color}
        strokeWidth="1.5"
        className="flow-arr"
      />
      <polygon points="102,22 110,26 102,30" fill={color} opacity="0.9" />
      {/* Agent Action box */}
      <rect
        x="110"
        y="10"
        width="60"
        height="32"
        rx="6"
        fill={color}
        opacity="0.2"
        stroke={color}
        strokeWidth="1.5"
      />
      <text
        x="140"
        y="24"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="7.5"
        fontWeight="bold"
      >
        AI Agent
      </text>
      <text x="140" y="35" textAnchor="middle" fill="#e2e8f0" fontSize="7">
        {action}
      </text>
      {/* Arrow 2 */}
      <line
        x1="170"
        y1="26"
        x2="196"
        y2="26"
        stroke={color}
        strokeWidth="1.5"
        className="flow-arr"
      />
      <polygon points="196,22 204,26 196,30" fill={color} opacity="0.9" />
      {/* Outcome box */}
      <rect
        x="204"
        y="10"
        width="74"
        height="32"
        rx="6"
        fill="#0f1e35"
        stroke="#10B981"
        strokeWidth="1.5"
        opacity="0.9"
      />
      <text
        x="241"
        y="29"
        textAnchor="middle"
        fill="#10B981"
        fontSize="8.5"
        fontWeight="bold"
      >
        {outcome}
      </text>
    </svg>
  );
}

function BenefitsMetricsChart() {
  const metrics = [
    {
      label: "Ticket Deflection",
      value: 70,
      max: 100,
      display: "60–80%",
      color: "#06B6D4",
    },
    {
      label: "Lead Response Time",
      value: 30,
      max: 100,
      display: "25–35%",
      color: "#3B82F6",
    },
    {
      label: "Pipeline Conversion",
      value: 17,
      max: 100,
      display: "15–20%",
      color: "#8B5CF6",
    },
    {
      label: "Cost Savings (M/yr)",
      value: 80,
      max: 100,
      display: "$8–15M",
      color: "#F59E0B",
    },
  ];
  const cx = (i: number) => 80 + i * 160;
  const cy = 130;
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 640 210"
        className="w-full max-w-2xl mx-auto"
        aria-label="Enterprise Benefits Metrics"
        role="img"
      >
        <defs>
          <style>{`
            @keyframes ring-fill { from { stroke-dashoffset: 330; } }
            .ring-anim { animation: ring-fill 1.8s ease-out forwards; }
          `}</style>
        </defs>
        {metrics.map((m, i) => {
          const x = cx(i);
          const pct = (m.value / m.max) * circumference;
          return (
            <g key={m.label}>
              {/* Track */}
              <circle
                cx={x}
                cy={cy}
                r={radius}
                fill="none"
                stroke="#1e293b"
                strokeWidth="10"
              />
              {/* Progress ring */}
              <circle
                cx={x}
                cy={cy}
                r={radius}
                fill="none"
                stroke={m.color}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${pct} ${circumference}`}
                strokeDashoffset={circumference * 0.25}
                transform={`rotate(-90 ${x} ${cy})`}
                filter="url(#glow-arch)"
                opacity="0.9"
                className="ring-anim"
              />
              {/* Display value */}
              <text
                x={x}
                y={cy - 5}
                textAnchor="middle"
                fill={m.color}
                fontSize="13"
                fontWeight="bold"
              >
                {m.display}
              </text>
              <text
                x={x}
                y={cy + 11}
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="8"
              >
                improvement
              </text>
              {/* Label */}
              <text
                x={x}
                y={cy + 72}
                textAnchor="middle"
                fill="#e2e8f0"
                fontSize="9"
                fontWeight="600"
              >
                {m.label}
              </text>
            </g>
          );
        })}
        <text x={320} y={198} textAnchor="middle" fill="#475569" fontSize="9">
          Enterprise KPI Benchmarks — Agentforce Deployments
        </text>
      </svg>
    </div>
  );
}

function RoadmapTimelineSVG() {
  const phases = [
    {
      name: "Assist",
      timeframe: "Months 1–3",
      desc: "Copilot-style AI\nsuggestions & drafts",
      color: "#3B82F6",
      x: 80,
    },
    {
      name: "Automate",
      timeframe: "Months 3–9",
      desc: "End-to-end\nworkflow automation",
      color: "#8B5CF6",
      x: 240,
    },
    {
      name: "Orchestrate",
      timeframe: "Months 9–18",
      desc: "Multi-system\nagent coordination",
      color: "#EC4899",
      x: 400,
    },
    {
      name: "Transform",
      timeframe: "18+ Months",
      desc: "New revenue\nstreams via AI",
      color: "#F59E0B",
      x: 560,
    },
  ];
  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 680 200"
        className="w-full max-w-3xl mx-auto"
        aria-label="Agentforce Adoption Roadmap Timeline"
        role="img"
      >
        <defs>
          <linearGradient id="timelineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="33%" stopColor="#8B5CF6" />
            <stop offset="66%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
          <style>{`
            @keyframes line-grow { from{stroke-dashoffset:600} to{stroke-dashoffset:0} }
            .timeline-line { stroke-dasharray:600; animation: line-grow 2s ease-out forwards; }
            @keyframes pop-in { from{transform:scale(0)} to{transform:scale(1)} }
          `}</style>
        </defs>
        {/* Main timeline line */}
        <line
          x1="80"
          y1="90"
          x2="560"
          y2="90"
          stroke="url(#timelineGrad)"
          strokeWidth="3"
          className="timeline-line"
        />
        {/* Connector arrows between phases */}
        {[160, 320, 480].map((ax) => (
          <polygon
            key={ax}
            points={`${ax - 6},84 ${ax + 6},90 ${ax - 6},96`}
            fill="#475569"
            opacity="0.6"
          />
        ))}
        {phases.map((p) => (
          <g key={p.name}>
            {/* Vertical connector */}
            <line
              x1={p.x}
              y1="90"
              x2={p.x}
              y2="45"
              stroke={p.color}
              strokeWidth="1.5"
              strokeDasharray="3 2"
              opacity="0.7"
            />
            {/* Top box */}
            <rect
              x={p.x - 52}
              y="8"
              width="104"
              height="36"
              rx="6"
              fill="#0f1e35"
              stroke={p.color}
              strokeWidth="1.5"
            />
            <text
              x={p.x}
              y="23"
              textAnchor="middle"
              fill={p.color}
              fontSize="11"
              fontWeight="bold"
            >
              {p.name}
            </text>
            <text
              x={p.x}
              y="37"
              textAnchor="middle"
              fill="#94a3b8"
              fontSize="8.5"
            >
              {p.timeframe}
            </text>
            {/* Milestone circle */}
            <circle
              cx={p.x}
              cy={90}
              r="10"
              fill={p.color}
              opacity="0.2"
              stroke={p.color}
              strokeWidth="2"
            />
            <circle cx={p.x} cy={90} r="5" fill={p.color} />
            {/* Description below */}
            {p.desc.split("\n").map((line, li) => (
              <text
                key={`desc-${line.trim().slice(0, 20)}`}
                x={p.x}
                y={115 + li * 13}
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="8.5"
              >
                {line}
              </text>
            ))}
          </g>
        ))}
        {/* Progress arrow at end */}
        <polygon points="568,84 582,90 568,96" fill="#F59E0B" opacity="0.8" />
        <text x="340" y="188" textAnchor="middle" fill="#475569" fontSize="9">
          Enterprise Adoption Journey — Agentforce Phased Rollout
        </text>
      </svg>
    </div>
  );
}

export default AgentforcePage;

// ─── Data ─────────────────────────────────────────────────────────────────────

const AGENTFORCE_COMPONENTS: {
  title: string;
  icon: React.ReactNode;
  description: string;
  href?: string;
}[] = [
  {
    title: "Agent Builder",
    icon: <Code2 className="h-5 w-5" />,
    description:
      "Low-code/no-code tool to build custom agents using natural language instructions and workflows — no engineering degree required.",
    href: "/agent-builder",
  },
  {
    title: "Atlas Reasoning Engine",
    icon: <Brain className="h-5 w-5" />,
    description:
      "The brain that plans, reasons, and self-corrects agent behaviour across multi-step enterprise tasks.",
    href: "/atlas-reasoning-engine",
  },
  {
    title: "Data Cloud",
    icon: <Database className="h-5 w-5" />,
    description:
      "Provides agents unified, real-time access to all enterprise data — structured and unstructured — for context-aware decisions.",
    href: "/data-cloud",
  },
  {
    title: "MuleSoft Integration",
    icon: <Puzzle className="h-5 w-5" />,
    description:
      "Connects agents to any external API, ERP, or legacy system, unlocking the full enterprise technology estate.",
    href: "/mulesoft",
  },
  {
    title: "Slack Integration",
    icon: <Slack className="h-5 w-5" />,
    description:
      "Agents operate natively inside Slack conversations and workflows, meeting employees where they already work.",
    href: "/slack-integration",
  },
  {
    title: "Out-of-Box Agents",
    icon: <Bot className="h-5 w-5" />,
    description:
      "Pre-built agents for Sales, Service, Marketing, Commerce, and HR — deploy value in days, not months.",
    href: "/out-of-box-agents",
  },
];

const USE_CASES = [
  {
    title: "Sales & Revenue",
    icon: <TrendingUp className="h-5 w-5 text-emerald-400" />,
    iconBg: "bg-emerald-500/15",
    svgColor: "#10B981",
    svgRole: "Sales Rep",
    svgAction: "Qualify & Book",
    svgOutcome: "Closed Deal",
    bullets: [
      "Autonomous prospect research, personalised outreach, and meeting booking without rep involvement",
      "Deal coaching agent flags at-risk deals and auto-updates forecasts",
      "Contract renewal agent triggers retention workflows 90 days before renewal",
    ],
  },
  {
    title: "Customer Service",
    icon: <Users className="h-5 w-5 text-blue-400" />,
    iconBg: "bg-blue-500/15",
    svgColor: "#3B82F6",
    svgRole: "Support Desk",
    svgAction: "Auto-Resolve",
    svgOutcome: "CSAT +NPS",
    bullets: [
      "Service agent resolves 80%+ of routine tickets autonomously across chat, email, and voice",
      "Escalation agent detects emotional signals and routes to humans with full context",
      "Proactive service agent monitors telemetry and reaches out before failures happen",
    ],
  },
  {
    title: "Marketing",
    icon: <Zap className="h-5 w-5 text-purple-400" />,
    iconBg: "bg-purple-500/15",
    svgColor: "#8B5CF6",
    svgRole: "Marketer",
    svgAction: "Generate & Test",
    svgOutcome: "Conversions",
    bullets: [
      "Campaign agent generates, tests, and optimises content across segments in real time",
      "Journey orchestration agent personalises customer journeys based on live behaviour",
      "Eliminates manual segment maintenance with AI-driven audience updates",
    ],
  },
  {
    title: "Commerce & Field Service",
    icon: <Building2 className="h-5 w-5 text-amber-400" />,
    iconBg: "bg-amber-500/15",
    svgColor: "#F59E0B",
    svgRole: "Operations",
    svgAction: "Route & Fulfil",
    svgOutcome: "Orders Done",
    bullets: [
      "Order management agent handles exceptions, substitutions, and fulfilment issues autonomously",
      "Field service agent optimises engineer scheduling and pre-orders parts",
      "Real-time customer updates throughout the field service lifecycle",
    ],
  },
  {
    title: "HR & Internal Operations",
    icon: <ShieldCheck className="h-5 w-5 text-cyan-400" />,
    iconBg: "bg-cyan-500/15",
    svgColor: "#06B6D4",
    svgRole: "HR Team",
    svgAction: "Onboard & Help",
    svgOutcome: "Day-1 Ready",
    bullets: [
      "Employee onboarding agent guides new hires through the entire journey across systems",
      "IT helpdesk agent resolves Level 1/2 tickets and provisions access without team involvement",
      "Dramatically reduces time-to-productive for new employees",
    ],
  },
];

const BENEFITS = [
  {
    stat: "60–80%",
    title: "Cost Reduction",
    description:
      "Deflect routine service interactions without human involvement. Enterprises with 500-seat contact centres see $8–15M annual savings within 18 months.",
  },
  {
    stat: "25–35%",
    title: "Revenue Acceleration",
    description:
      "Improvement in lead response time with 15–20% increase in pipeline conversion when AI agents handle qualification and follow-up.",
  },
  {
    stat: "∞ Scale",
    title: "Scalability Without Headcount",
    description:
      "A single Agentforce deployment handles millions of simultaneous interactions — peak demand without emergency hiring.",
  },
  {
    stat: "360°",
    title: "Data-Driven Decisions",
    description:
      "Agents connected to Data Cloud have real-time access to every customer interaction and signal for complete-context decisions.",
  },
  {
    stat: "+NPS",
    title: "Employee Experience",
    description:
      "By offloading repetitive low-value tasks, human employees focus on complex, creative, relationship-driven work — reducing burnout.",
  },
  {
    stat: "100%",
    title: "Compliance & Auditability",
    description:
      "Unlike shadow AI tools, Agentforce operates within Salesforce's Trust Layer — every action is logged, auditable, and governed.",
  },
];

const ROADMAP = [
  {
    phase: "Assist",
    timeline: "Months 1–3",
    description:
      "AI assists humans. Copilot-style suggestions, draft generation, next best action recommendations. Low risk, high adoption.",
    example: "Einstein Copilot for sales reps",
  },
  {
    phase: "Automate",
    timeline: "Months 3–9",
    description:
      "AI handles defined, repeatable workflows end-to-end. Human approves edge cases only.",
    example: "Service agent resolving Tier-1 tickets autonomously",
  },
  {
    phase: "Orchestrate",
    timeline: "Months 9–18",
    description:
      "AI orchestrates across multiple systems and agents. Complex multi-step processes with minimal human touchpoints.",
    example: "Full lead-to-close pipeline managed by coordinating agents",
  },
  {
    phase: "Transform",
    timeline: "18+ Months",
    description:
      "Business model innovation. New products, services, and revenue streams enabled only by Agentic AI capabilities.",
    example:
      "Proactive personalised service at scale — commercially impossible before",
  },
];

const CONSIDERATIONS = [
  {
    title: "Data Readiness is Prerequisite #1",
    icon: <Database className="h-4 w-4" />,
    description:
      "Agentic AI is only as good as the data it acts on. Salesforce Data Cloud unification is typically the critical first investment.",
  },
  {
    title: "Governance Before Scale",
    icon: <ShieldCheck className="h-4 w-4" />,
    description:
      "Define what agents can and cannot do, approval workflows for high-stakes actions, and escalation protocols before broad deployment.",
  },
  {
    title: "Change Management is Underestimated",
    icon: <Users className="h-4 w-4" />,
    description:
      "The technology is the easy part. Getting sales and service teams to trust and work alongside agents requires deliberate enablement.",
  },
  {
    title: "Start Narrow, Prove Fast",
    icon: <Zap className="h-4 w-4" />,
    description:
      "Pick one high-volume, well-defined use case (e.g. service ticket deflection), show measurable ROI in 90 days, then expand.",
  },
  {
    title: "Integration Complexity",
    icon: <Puzzle className="h-4 w-4" />,
    description:
      "Most enterprise value comes from agents spanning Salesforce + ERP + legacy systems. MuleSoft investment is often necessary.",
  },
];

const OPPORTUNITIES = [
  {
    title: "Agentforce Implementation Service",
    icon: <Bot className="h-6 w-6" />,
    description:
      "Offer end-to-end Agentforce implementation as a managed service for Salesforce-using enterprise clients across all verticals.",
  },
  {
    title: "Centre of Excellence for Agentic AI",
    icon: <Brain className="h-6 w-6" />,
    description:
      "Build a CoE around Agentic AI to develop reusable agent templates for Healthcare, Telecom, Retail, and Financial Services verticals.",
  },
  {
    title: "Data Cloud Unification Consulting",
    icon: <Cloud className="h-6 w-6" />,
    description:
      "Position Data Cloud unification as a prerequisite consulting service — high margin, sticky engagement with clear ROI.",
  },
  {
    title: "Managed Agent Operations",
    icon: <ShieldCheck className="h-6 w-6" />,
    description:
      "Develop a Managed Agent Operations service — monitoring, tuning, and optimising deployed agents post-launch for enterprise clients.",
  },
];
