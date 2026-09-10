import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRightLeft,
  BarChart3,
  Brain,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Database,
  Eye,
  GitBranch,
  Hand,
  Layers,
  Network,
  Puzzle,
  RefreshCw,
  Search,
  Target,
  Workflow,
} from "lucide-react";
import FlashOverlay from "../components/FlashOverlay";
import PageHero from "../components/PageHero";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const KEY_STATS = [
  {
    stat: "2×",
    label: "Improvement",
    sub: "Response relevance in initial trials",
  },
  { stat: "33%", label: "Boost", sub: "Overall accuracy in customer service" },
  { stat: "ReAct", label: "Loop", sub: "Reason–Act–Observe cycle" },
  {
    stat: "100%",
    label: "Auditable",
    sub: "Every agent action logged & governed",
  },
];

const REACT_STEPS = [
  {
    step: "01",
    title: "Reason",
    description:
      "Atlas analyses the user's intent, breaks the goal into steps, and selects the best tools and data sources to achieve the outcome.",
  },
  {
    step: "02",
    title: "Act",
    description:
      "It executes actions across Salesforce, ERP systems, web searches, or internal documents to retrieve or modify data in real time.",
  },
  {
    step: "03",
    title: "Observe",
    description:
      "It evaluates the result, self-corrects if needed, and loops back to reason — or hands off to a human agent for complex/sensitive cases.",
  },
];

const CORE_ARCHITECTURE = [
  {
    icon: <Activity className="h-5 w-5" />,
    title: "Asynchronous & Event-Driven",
    description:
      "Built with async, event-driven, graph-based workflows for high-throughput enterprise use — handling millions of interactions without blocking.",
  },
  {
    icon: <GitBranch className="h-5 w-5" />,
    title: "Graph-Based Workflows",
    description:
      "Complex multi-step reasoning flows modelled as directed graphs, enabling parallel and conditional execution paths that adapt dynamically.",
  },
  {
    icon: <Layers className="h-5 w-5" />,
    title: "Concurrent Design",
    description:
      "Handles multiple simultaneous agent sessions without performance degradation — scaling horizontally as enterprise demand grows.",
  },
  {
    icon: <Network className="h-5 w-5" />,
    title: "Cooperative Agent Swarms",
    description:
      "Multiple specialised agents collaborate, delegate tasks, and share context to resolve complex goals that no single agent could handle alone.",
  },
  {
    icon: <Puzzle className="h-5 w-5" />,
    title: "Modular & Pluggable",
    description:
      "Reasoning orchestrator can be extended with new tools, memory sources, and policies without core changes — future-proof by design.",
  },
  {
    icon: <RefreshCw className="h-5 w-5" />,
    title: "Self-Reflection Cycles",
    description:
      "Agents evaluate their own outputs, identify errors, and retry with refined approaches automatically — continuous improvement built in.",
  },
];

const KEY_CAPABILITIES = [
  {
    icon: <Target className="h-5 w-5" />,
    title: "Planning & Goal Decomposition",
    description:
      "Breaks complex enterprise goals into executable steps with dependency tracking — a single directive like 'renew all at-risk contracts' becomes research, scoring, outreach, and escalation sub-tasks automatically.",
  },
  {
    icon: <Cpu className="h-5 w-5" />,
    title: "Tool Usage & Orchestration",
    description:
      "Connects LLMs to Salesforce tools, external APIs, and enterprise systems in a structured manner — selecting and invoking the right tool at the right time.",
  },
  {
    icon: <Database className="h-5 w-5" />,
    title: "Memory Access",
    description:
      "Retrieves structured and unstructured data from Salesforce Data 360, Data Cloud, web searches, and internal documents — grounding every decision in real-time context.",
  },
  {
    icon: <ArrowRightLeft className="h-5 w-5" />,
    title: "Multi-Agent Communication",
    description:
      "Coordinates specialist agents in a swarm, routing tasks to the most capable agent and sharing context across the collective for seamless collaboration.",
  },
  {
    icon: <Eye className="h-5 w-5" />,
    title: "Self-Reflection",
    description:
      "Monitors its own reasoning quality, flags low-confidence outputs, and escalates when appropriate — never silently failing or guessing.",
  },
  {
    icon: <Hand className="h-5 w-5" />,
    title: "Human Handoff",
    description:
      "Detects when a question hits a business rule limit or requires human judgement and transfers with full context — ensuring no drop in customer experience.",
  },
];

const BENEFITS = [
  {
    stat: "2×",
    title: "Relevance",
    description:
      "Proven improvement in response relevance vs. baseline models — initial trials showed Atlas outperformed both competitor solutions and customer-developed systems.",
  },
  {
    stat: "33%",
    title: "Accuracy Gain",
    description:
      "Verified accuracy improvement in live customer service deployments — agents resolve more issues correctly on the first attempt.",
  },
  {
    stat: "60–80%",
    title: "Deflection",
    description:
      "Routine interactions handled without human involvement — freeing human agents to focus on complex, high-value conversations.",
  },
  {
    stat: "100%",
    title: "Auditability",
    description:
      "Every reasoning step logged and governed within Salesforce's Trust Layer — satisfying compliance requirements in regulated industries.",
  },
];

const TECHNSQUARE_SERVICES = [
  {
    icon: <Brain className="h-6 w-6" />,
    title: "Atlas Implementation",
    description:
      "End-to-end deployment of Atlas-powered Agentforce agents within your Salesforce org — from initial configuration to production-ready reasoning chains.",
  },
  {
    icon: <Workflow className="h-6 w-6" />,
    title: "ReAct Loop Optimisation",
    description:
      "Tuning reasoning chains, tool selection logic, and self-reflection thresholds for your specific use cases — maximising accuracy and minimising escalation.",
  },
  {
    icon: <Network className="h-6 w-6" />,
    title: "Multi-Agent Architecture",
    description:
      "Designing cooperative agent swarms for complex enterprise workflows across Sales, Service, and HR — enabling agents to collaborate like specialist teams.",
  },
  {
    icon: <BarChart3 className="h-6 w-6" />,
    title: "Monitoring & Governance",
    description:
      "Ongoing agent performance monitoring, audit log review, and policy governance post-launch — ensuring your agents stay compliant and effective.",
  },
];

export default function AtlasReasoningEnginePage() {
  useScrollAnimation();

  return (
    <div className="min-h-screen bg-[#0a1628]">
      <FlashOverlay />

      <PageHero
        imageSrc=""
        scene3DType="atlas"
        title="Atlas Reasoning Engine"
        subtitle="The Brain Behind Agentforce — Reinforcement Learning Meets Enterprise AI"
        description="The Atlas Reasoning Engine is the central component of Agentforce — Salesforce's agentic layer — enabling agents to understand human intent and take autonomous action. It employs reinforcement learning and feedback loops to deliver accurate, context-sensitive responses."
        ctaButton={{ label: "Request Consultation", href: "/consultation" }}
      />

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
              id="circuit-atlas"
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
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit-atlas)" />
        </svg>
      </div>

      <div className="relative z-10">
        {/* What It Is */}
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                What It Is
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-3xl mx-auto text-[#94a3b8] text-lg leading-relaxed">
                The{" "}
                <span className="text-[#00d4ff] font-semibold">
                  Atlas Reasoning Engine
                </span>{" "}
                acts as the brain of Agentforce, employing reinforcement
                learning and feedback loops. It enables agents to{" "}
                <span className="text-[#00d4ff] font-semibold">
                  understand human intent and take autonomous action
                </span>{" "}
                across CRM, ERP, and third-party systems. Initial trials showed
                a 2× improvement in response relevance and a 33% boost in
                overall accuracy in customer service applications, outperforming
                both competitor solutions and customer-developed systems.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
              {KEY_STATS.map((item, i) => (
                <div
                  key={item.label}
                  data-ocid={`atlas.stat.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-5 text-center"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#3B82F6] mb-1">
                    {item.stat}
                  </div>
                  <div className="text-white text-sm font-semibold">
                    {item.label}
                  </div>
                  <div className="text-[#94a3b8] text-xs mt-1">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works — ReAct Loop */}
        <section className="py-20 bg-[#06111e]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                How It Works — ReAct Loop
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-2xl mx-auto text-[#94a3b8] text-lg">
                Atlas uses a Reason–Act–Observe (ReAct) loop — a cycle of
                reasoning, acting, and observing that drives autonomous
                decision-making.
              </p>
            </div>

            {/* ReAct Loop SVG Diagram */}
            <div className="animate-on-scroll is-visible flex justify-center mb-14">
              <svg
                viewBox="0 0 500 400"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="ReAct Loop Diagram: Reason, Act, Observe cycle"
                className="w-full max-w-lg h-auto"
                role="img"
              >
                <title>ReAct Loop Diagram: Reason, Act, Observe cycle</title>
                <defs>
                  <radialGradient id="rg-reason" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#1e3a6e" stopOpacity="0.7" />
                  </radialGradient>
                  <radialGradient id="rg-act" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#0e4f5e" stopOpacity="0.7" />
                  </radialGradient>
                  <radialGradient id="rg-observe" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#3b1a6e" stopOpacity="0.7" />
                  </radialGradient>
                  <radialGradient id="rg-center" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#1e40af" stopOpacity="1" />
                    <stop offset="100%" stopColor="#0a1628" stopOpacity="1" />
                  </radialGradient>
                  <filter id="glow-blue">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <marker
                    id="arrow-blue"
                    markerWidth="8"
                    markerHeight="8"
                    refX="4"
                    refY="3"
                    orient="auto"
                  >
                    <path d="M0,0 L0,6 L8,3 z" fill="#3B82F6" />
                  </marker>
                  <marker
                    id="arrow-cyan"
                    markerWidth="8"
                    markerHeight="8"
                    refX="4"
                    refY="3"
                    orient="auto"
                  >
                    <path d="M0,0 L0,6 L8,3 z" fill="#06B6D4" />
                  </marker>
                  <marker
                    id="arrow-purple"
                    markerWidth="8"
                    markerHeight="8"
                    refX="4"
                    refY="3"
                    orient="auto"
                  >
                    <path d="M0,0 L0,6 L8,3 z" fill="#8B5CF6" />
                  </marker>
                </defs>

                {/* Connecting arcs between nodes */}
                {/* Reason → Act */}
                <path
                  d="M 305,110 Q 380,200 320,290"
                  fill="none"
                  stroke="#06B6D4"
                  strokeWidth="2.5"
                  strokeDasharray="200"
                  strokeDashoffset="200"
                  markerEnd="url(#arrow-cyan)"
                >
                  <animate
                    attributeName="strokeDashoffset"
                    from="200"
                    to="0"
                    dur="1.5s"
                    begin="0.5s"
                    fill="freeze"
                  />
                </path>
                {/* Act → Observe */}
                <path
                  d="M 205,290 Q 130,240 165,155"
                  fill="none"
                  stroke="#8B5CF6"
                  strokeWidth="2.5"
                  strokeDasharray="200"
                  strokeDashoffset="200"
                  markerEnd="url(#arrow-purple)"
                >
                  <animate
                    attributeName="strokeDashoffset"
                    from="200"
                    to="0"
                    dur="1.5s"
                    begin="1.2s"
                    fill="freeze"
                  />
                </path>
                {/* Observe → Reason */}
                <path
                  d="M 215,120 Q 250,70 285,115"
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth="2.5"
                  strokeDasharray="150"
                  strokeDashoffset="150"
                  markerEnd="url(#arrow-blue)"
                >
                  <animate
                    attributeName="strokeDashoffset"
                    from="150"
                    to="0"
                    dur="1s"
                    begin="1.9s"
                    fill="freeze"
                  />
                </path>

                {/* REASON node — top right */}
                <circle
                  cx="300"
                  cy="100"
                  r="62"
                  fill="url(#rg-reason)"
                  stroke="#3B82F6"
                  strokeWidth="2"
                  filter="url(#glow-blue)"
                />
                <text
                  x="300"
                  y="94"
                  textAnchor="middle"
                  fill="white"
                  fontSize="14"
                  fontWeight="bold"
                >
                  REASON
                </text>
                <text
                  x="300"
                  y="110"
                  textAnchor="middle"
                  fill="#93c5fd"
                  fontSize="10"
                >
                  Plan next step
                </text>
                <text
                  x="300"
                  y="124"
                  textAnchor="middle"
                  fill="#93c5fd"
                  fontSize="9"
                >
                  Analyse intent &amp; decompose
                </text>

                {/* ACT node — bottom center */}
                <circle
                  cx="260"
                  cy="305"
                  r="62"
                  fill="url(#rg-act)"
                  stroke="#06B6D4"
                  strokeWidth="2"
                  filter="url(#glow-blue)"
                />
                <text
                  x="260"
                  y="299"
                  textAnchor="middle"
                  fill="white"
                  fontSize="14"
                  fontWeight="bold"
                >
                  ACT
                </text>
                <text
                  x="260"
                  y="315"
                  textAnchor="middle"
                  fill="#67e8f9"
                  fontSize="10"
                >
                  Execute action
                </text>
                <text
                  x="260"
                  y="329"
                  textAnchor="middle"
                  fill="#67e8f9"
                  fontSize="9"
                >
                  Call tools &amp; systems
                </text>

                {/* OBSERVE node — top left */}
                <circle
                  cx="185"
                  cy="100"
                  r="62"
                  fill="url(#rg-observe)"
                  stroke="#8B5CF6"
                  strokeWidth="2"
                  filter="url(#glow-blue)"
                />
                <text
                  x="185"
                  y="94"
                  textAnchor="middle"
                  fill="white"
                  fontSize="14"
                  fontWeight="bold"
                >
                  OBSERVE
                </text>
                <text
                  x="185"
                  y="110"
                  textAnchor="middle"
                  fill="#c4b5fd"
                  fontSize="10"
                >
                  Check results
                </text>
                <text
                  x="185"
                  y="124"
                  textAnchor="middle"
                  fill="#c4b5fd"
                  fontSize="9"
                >
                  Evaluate &amp; self-correct
                </text>

                {/* Center circle — Atlas Engine */}
                <circle
                  cx="248"
                  cy="195"
                  r="52"
                  fill="url(#rg-center)"
                  stroke="#00d4ff"
                  strokeWidth="1.5"
                />
                {/* Brain icon simplified */}
                <ellipse
                  cx="248"
                  cy="190"
                  rx="18"
                  ry="14"
                  fill="none"
                  stroke="#00d4ff"
                  strokeWidth="1.5"
                />
                <path
                  d="M 230 190 Q 235 178 248 180 Q 261 178 266 190"
                  fill="none"
                  stroke="#00d4ff"
                  strokeWidth="1.2"
                />
                <line
                  x1="248"
                  y1="176"
                  x2="248"
                  y2="204"
                  stroke="#00d4ff"
                  strokeWidth="1"
                  strokeDasharray="3,2"
                />
                <text
                  x="248"
                  y="213"
                  textAnchor="middle"
                  fill="#00d4ff"
                  fontSize="10"
                  fontWeight="bold"
                >
                  Atlas Engine
                </text>
                <text
                  x="248"
                  y="226"
                  textAnchor="middle"
                  fill="#94a3b8"
                  fontSize="8"
                >
                  ReAct Core
                </text>

                {/* Outer labels */}
                <text
                  x="248"
                  y="378"
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="11"
                >
                  Reason–Act–Observe continuous loop
                </text>
              </svg>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {REACT_STEPS.map((rs, i) => (
                <div
                  key={rs.title}
                  data-ocid={`atlas.react.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-white/10 hover:bg-white/10 transition-all duration-300 group"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#3B82F6]">
                      {rs.step}
                    </div>
                    <h3 className="font-bold text-white text-xl">{rs.title}</h3>
                  </div>
                  <p className="text-[#94a3b8] text-sm leading-relaxed">
                    {rs.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Architecture */}
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Core Architecture
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-2xl mx-auto text-[#94a3b8] text-lg">
                Built with asynchronous, event-driven, graph-based workflows and
                concurrent design principles, Atlas employs cooperative agent
                swarms.
              </p>
            </div>

            {/* Architecture Layers SVG */}
            <div className="animate-on-scroll is-visible flex justify-center mb-14">
              <svg
                viewBox="0 0 560 340"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Atlas Architecture layers stack diagram"
                className="w-full max-w-2xl h-auto"
                role="img"
              >
                <title>Atlas Architecture layers stack diagram</title>
                <defs>
                  <linearGradient id="lg-l1" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#1e3a6e" />
                    <stop offset="100%" stopColor="#1e4a8e" />
                  </linearGradient>
                  <linearGradient id="lg-l2" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0e2d5e" />
                    <stop offset="100%" stopColor="#0e3d7e" />
                  </linearGradient>
                  <linearGradient id="lg-l3" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0a2050" />
                    <stop offset="100%" stopColor="#0a3070" />
                  </linearGradient>
                  <linearGradient id="lg-l4" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#071540" />
                    <stop offset="100%" stopColor="#072560" />
                  </linearGradient>
                  <linearGradient id="lg-l5" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#040e30" />
                    <stop offset="100%" stopColor="#041e50" />
                  </linearGradient>
                  <marker
                    id="arch-arrow"
                    markerWidth="7"
                    markerHeight="7"
                    refX="3"
                    refY="3"
                    orient="auto"
                  >
                    <path d="M0,0 L0,6 L7,3 z" fill="#00d4ff" />
                  </marker>
                </defs>

                {/* Layer 1 — LLM */}
                <rect
                  x="40"
                  y="20"
                  width="480"
                  height="48"
                  rx="8"
                  fill="url(#lg-l1)"
                  stroke="#3B82F6"
                  strokeWidth="1.5"
                />
                <text
                  x="130"
                  y="42"
                  fill="#93c5fd"
                  fontSize="12"
                  fontWeight="bold"
                >
                  LLM Layer
                </text>
                <text x="130" y="57" fill="#64748b" fontSize="10">
                  Foundation model (language understanding + generation)
                </text>
                <text
                  x="68"
                  y="50"
                  fill="#00d4ff"
                  fontSize="18"
                  fontWeight="bold"
                >
                  ①
                </text>

                {/* Arrow down */}
                <line
                  x1="280"
                  y1="68"
                  x2="280"
                  y2="85"
                  stroke="#00d4ff"
                  strokeWidth="1.5"
                  markerEnd="url(#arch-arrow)"
                />

                {/* Layer 2 — Atlas Reasoning */}
                <rect
                  x="60"
                  y="88"
                  width="440"
                  height="48"
                  rx="8"
                  fill="url(#lg-l2)"
                  stroke="#06B6D4"
                  strokeWidth="2"
                />
                <text
                  x="140"
                  y="110"
                  fill="#67e8f9"
                  fontSize="12"
                  fontWeight="bold"
                >
                  Atlas Reasoning Engine
                </text>
                <text x="140" y="125" fill="#64748b" fontSize="10">
                  ReAct loop · planning · self-reflection · agent orchestration
                </text>
                <text
                  x="82"
                  y="118"
                  fill="#06B6D4"
                  fontSize="18"
                  fontWeight="bold"
                >
                  ②
                </text>

                {/* Arrow down */}
                <line
                  x1="280"
                  y1="136"
                  x2="280"
                  y2="153"
                  stroke="#00d4ff"
                  strokeWidth="1.5"
                  markerEnd="url(#arch-arrow)"
                />

                {/* Layer 3 — Tool Registry */}
                <rect
                  x="80"
                  y="156"
                  width="400"
                  height="48"
                  rx="8"
                  fill="url(#lg-l3)"
                  stroke="#8B5CF6"
                  strokeWidth="1.5"
                />
                <text
                  x="155"
                  y="178"
                  fill="#c4b5fd"
                  fontSize="12"
                  fontWeight="bold"
                >
                  Tool Registry
                </text>
                <text x="155" y="193" fill="#64748b" fontSize="10">
                  Flows · APIs · Apex · MuleSoft connectors · web search
                </text>
                <text
                  x="97"
                  y="186"
                  fill="#8B5CF6"
                  fontSize="18"
                  fontWeight="bold"
                >
                  ③
                </text>

                {/* Arrow down */}
                <line
                  x1="280"
                  y1="204"
                  x2="280"
                  y2="221"
                  stroke="#00d4ff"
                  strokeWidth="1.5"
                  markerEnd="url(#arch-arrow)"
                />

                {/* Layer 4 — Memory & State */}
                <rect
                  x="100"
                  y="224"
                  width="360"
                  height="48"
                  rx="8"
                  fill="url(#lg-l4)"
                  stroke="#F59E0B"
                  strokeWidth="1.5"
                />
                <text
                  x="170"
                  y="246"
                  fill="#fcd34d"
                  fontSize="12"
                  fontWeight="bold"
                >
                  Memory &amp; State
                </text>
                <text x="170" y="261" fill="#64748b" fontSize="10">
                  Session context · conversation history · policy rules
                </text>
                <text
                  x="116"
                  y="254"
                  fill="#F59E0B"
                  fontSize="18"
                  fontWeight="bold"
                >
                  ④
                </text>

                {/* Arrow down */}
                <line
                  x1="280"
                  y1="272"
                  x2="280"
                  y2="289"
                  stroke="#00d4ff"
                  strokeWidth="1.5"
                  markerEnd="url(#arch-arrow)"
                />

                {/* Layer 5 — Data Sources */}
                <rect
                  x="120"
                  y="292"
                  width="320"
                  height="38"
                  rx="8"
                  fill="url(#lg-l5)"
                  stroke="#10B981"
                  strokeWidth="1.5"
                />
                <text
                  x="195"
                  y="310"
                  fill="#6ee7b7"
                  fontSize="12"
                  fontWeight="bold"
                >
                  Data Sources
                </text>
                <text x="195" y="323" fill="#64748b" fontSize="10">
                  Data Cloud · CRM · ERP · documents · web
                </text>
                <text
                  x="133"
                  y="315"
                  fill="#10B981"
                  fontSize="16"
                  fontWeight="bold"
                >
                  ⑤
                </text>
              </svg>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {CORE_ARCHITECTURE.map((cap, i) => (
                <div
                  key={cap.title}
                  data-ocid={`atlas.architecture.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-white/10 hover:bg-white/10 transition-all duration-300 group"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-blue-500/15 text-[#00d4ff] group-hover:bg-blue-500/25 transition-colors">
                      {cap.icon}
                    </div>
                    <h3 className="font-bold text-white text-lg">
                      {cap.title}
                    </h3>
                  </div>
                  <p className="text-[#94a3b8] text-sm leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Capabilities */}
        <section className="py-20 bg-[#06111e]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Key Capabilities
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-2xl mx-auto text-[#94a3b8] text-lg">
                As a modular, pluggable reasoning orchestrator, Atlas manages
                planning, tool usage, memory access, multi-agent communication,
                and self-reflection cycles.
              </p>
            </div>

            {/* Radial Spoke SVG Diagram */}
            <div className="animate-on-scroll is-visible flex justify-center mb-14">
              <svg
                viewBox="0 0 500 500"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Atlas capabilities radial diagram"
                className="w-full max-w-md h-auto"
                role="img"
              >
                <title>Atlas capabilities radial diagram</title>
                <defs>
                  <radialGradient id="rg-hub" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#1d4ed8" stopOpacity="1" />
                    <stop offset="100%" stopColor="#0a1628" stopOpacity="1" />
                  </radialGradient>
                  <filter id="node-glow">
                    <feGaussianBlur stdDeviation="2.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Spoke lines */}
                {/* Planning — top */}
                <line
                  x1="250"
                  y1="250"
                  x2="250"
                  y2="70"
                  stroke="#3B82F6"
                  strokeWidth="1.5"
                  strokeDasharray="5,4"
                  opacity="0.7"
                />
                {/* Tool Usage — top-right */}
                <line
                  x1="250"
                  y1="250"
                  x2="406"
                  y2="152"
                  stroke="#06B6D4"
                  strokeWidth="1.5"
                  strokeDasharray="5,4"
                  opacity="0.7"
                />
                {/* Memory Access — bottom-right */}
                <line
                  x1="250"
                  y1="250"
                  x2="406"
                  y2="348"
                  stroke="#8B5CF6"
                  strokeWidth="1.5"
                  strokeDasharray="5,4"
                  opacity="0.7"
                />
                {/* Multi-Agent — bottom */}
                <line
                  x1="250"
                  y1="250"
                  x2="250"
                  y2="420"
                  stroke="#10B981"
                  strokeWidth="1.5"
                  strokeDasharray="5,4"
                  opacity="0.7"
                />
                {/* Self-Reflection — bottom-left */}
                <line
                  x1="250"
                  y1="250"
                  x2="94"
                  y2="348"
                  stroke="#F59E0B"
                  strokeWidth="1.5"
                  strokeDasharray="5,4"
                  opacity="0.7"
                />
                {/* Policy Enforcement — top-left */}
                <line
                  x1="250"
                  y1="250"
                  x2="94"
                  y2="152"
                  stroke="#EF4444"
                  strokeWidth="1.5"
                  strokeDasharray="5,4"
                  opacity="0.7"
                />

                {/* Hub — Atlas center */}
                <circle
                  cx="250"
                  cy="250"
                  r="58"
                  fill="url(#rg-hub)"
                  stroke="#00d4ff"
                  strokeWidth="2"
                  filter="url(#node-glow)"
                />
                <text
                  x="250"
                  y="244"
                  textAnchor="middle"
                  fill="#00d4ff"
                  fontSize="13"
                  fontWeight="bold"
                >
                  Atlas
                </text>
                <text
                  x="250"
                  y="260"
                  textAnchor="middle"
                  fill="#93c5fd"
                  fontSize="10"
                >
                  Reasoning
                </text>
                <text
                  x="250"
                  y="274"
                  textAnchor="middle"
                  fill="#93c5fd"
                  fontSize="10"
                >
                  Engine
                </text>

                {/* Planning node — top */}
                <circle
                  cx="250"
                  cy="60"
                  r="34"
                  fill="#1e3a6e"
                  stroke="#3B82F6"
                  strokeWidth="1.5"
                  filter="url(#node-glow)"
                />
                <text
                  x="250"
                  y="55"
                  textAnchor="middle"
                  fill="#93c5fd"
                  fontSize="10"
                  fontWeight="bold"
                >
                  Planning
                </text>
                <text
                  x="250"
                  y="69"
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="8"
                >
                  Goal decomp.
                </text>

                {/* Tool Usage — top-right */}
                <circle
                  cx="415"
                  cy="143"
                  r="34"
                  fill="#0e4f5e"
                  stroke="#06B6D4"
                  strokeWidth="1.5"
                  filter="url(#node-glow)"
                />
                <text
                  x="415"
                  y="138"
                  textAnchor="middle"
                  fill="#67e8f9"
                  fontSize="9"
                  fontWeight="bold"
                >
                  Tool Usage
                </text>
                <text
                  x="415"
                  y="152"
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="8"
                >
                  API &amp; systems
                </text>

                {/* Memory Access — bottom-right */}
                <circle
                  cx="415"
                  cy="357"
                  r="34"
                  fill="#1a1458"
                  stroke="#8B5CF6"
                  strokeWidth="1.5"
                  filter="url(#node-glow)"
                />
                <text
                  x="415"
                  y="352"
                  textAnchor="middle"
                  fill="#c4b5fd"
                  fontSize="9"
                  fontWeight="bold"
                >
                  Memory
                </text>
                <text
                  x="415"
                  y="366"
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="8"
                >
                  Data retrieval
                </text>

                {/* Multi-Agent — bottom */}
                <circle
                  cx="250"
                  cy="430"
                  r="34"
                  fill="#0a2e20"
                  stroke="#10B981"
                  strokeWidth="1.5"
                  filter="url(#node-glow)"
                />
                <text
                  x="250"
                  y="425"
                  textAnchor="middle"
                  fill="#6ee7b7"
                  fontSize="9"
                  fontWeight="bold"
                >
                  Multi-Agent
                </text>
                <text
                  x="250"
                  y="439"
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="8"
                >
                  Swarm collab.
                </text>

                {/* Self-Reflection — bottom-left */}
                <circle
                  cx="85"
                  cy="357"
                  r="34"
                  fill="#2e1b00"
                  stroke="#F59E0B"
                  strokeWidth="1.5"
                  filter="url(#node-glow)"
                />
                <text
                  x="85"
                  y="352"
                  textAnchor="middle"
                  fill="#fcd34d"
                  fontSize="9"
                  fontWeight="bold"
                >
                  Self-Reflect
                </text>
                <text
                  x="85"
                  y="366"
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="8"
                >
                  Error detect
                </text>

                {/* Policy Enforcement — top-left */}
                <circle
                  cx="85"
                  cy="143"
                  r="34"
                  fill="#2e0a0a"
                  stroke="#EF4444"
                  strokeWidth="1.5"
                  filter="url(#node-glow)"
                />
                <text
                  x="85"
                  y="138"
                  textAnchor="middle"
                  fill="#fca5a5"
                  fontSize="9"
                  fontWeight="bold"
                >
                  Policy
                </text>
                <text
                  x="85"
                  y="152"
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="8"
                >
                  Governance
                </text>
              </svg>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {KEY_CAPABILITIES.map((cap, i) => (
                <div
                  key={cap.title}
                  data-ocid={`atlas.capability.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-white/10 hover:bg-white/10 transition-all duration-300 group"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-blue-500/15 text-[#00d4ff] group-hover:bg-blue-500/25 transition-colors">
                      {cap.icon}
                    </div>
                    <h3 className="font-bold text-white text-lg">
                      {cap.title}
                    </h3>
                  </div>
                  <p className="text-[#94a3b8] text-sm leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dynamic Data Retrieval */}
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Dynamic Data Retrieval
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-3xl mx-auto text-[#94a3b8] text-lg leading-relaxed">
                Atlas dynamically retrieves the most relevant structured and
                unstructured data from{" "}
                <span className="text-[#00d4ff] font-semibold">
                  Salesforce Data 360
                </span>
                ,{" "}
                <span className="text-[#00d4ff] font-semibold">
                  web searches
                </span>
                , or{" "}
                <span className="text-[#00d4ff] font-semibold">
                  internal documents
                </span>
                . When it encounters a tough question or a strict business rule,
                it smoothly hands the conversation off to a human agent —
                ensuring{" "}
                <span className="text-[#00d4ff] font-semibold">
                  no drop in customer experience
                </span>
                .
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {[
                {
                  icon: <Database className="h-6 w-6" />,
                  title: "Salesforce Data 360",
                  desc: "Unified customer profiles, transactions, and interactions",
                },
                {
                  icon: <Search className="h-6 w-6" />,
                  title: "Web & External Search",
                  desc: "Real-time retrieval from public and proprietary sources",
                },
                {
                  icon: <CheckCircle2 className="h-6 w-6" />,
                  title: "Human Handoff",
                  desc: "Seamless escalation with full context preserved",
                },
              ].map((item, i) => (
                <div
                  key={item.title}
                  data-ocid={`atlas.data.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-6 text-center hover:border-white/10 transition-all duration-300"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="flex justify-center mb-4">
                    <div className="p-3 rounded-xl bg-blue-500/15 text-[#00d4ff]">
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="font-bold text-white text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[#94a3b8] text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Enterprise Business Benefits */}
        <section className="py-20 bg-[#06111e]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Enterprise Business Benefits
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
            </div>

            {/* Proven Results Bar Chart SVG */}
            <div className="animate-on-scroll is-visible flex justify-center mb-14">
              <svg
                viewBox="0 0 560 280"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Atlas proven results bar chart"
                className="w-full max-w-2xl h-auto"
                role="img"
              >
                <title>Atlas proven results bar chart</title>
                <defs>
                  <linearGradient
                    id="bar-blue"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#1e3a6e" />
                  </linearGradient>
                  <linearGradient
                    id="bar-cyan"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#06B6D4" />
                    <stop offset="100%" stopColor="#0e4f5e" />
                  </linearGradient>
                  <linearGradient
                    id="bar-purple"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#3b1a6e" />
                  </linearGradient>
                  <linearGradient
                    id="bar-green"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#10B981" />
                    <stop offset="100%" stopColor="#0a2e20" />
                  </linearGradient>
                </defs>

                {/* Background */}
                <rect
                  x="0"
                  y="0"
                  width="560"
                  height="280"
                  rx="12"
                  fill="#06111e"
                />

                {/* Grid lines */}
                <line
                  x1="60"
                  y1="30"
                  x2="540"
                  y2="30"
                  stroke="#1e3a6e"
                  strokeWidth="0.5"
                />
                <line
                  x1="60"
                  y1="80"
                  x2="540"
                  y2="80"
                  stroke="#1e3a6e"
                  strokeWidth="0.5"
                />
                <line
                  x1="60"
                  y1="130"
                  x2="540"
                  y2="130"
                  stroke="#1e3a6e"
                  strokeWidth="0.5"
                />
                <line
                  x1="60"
                  y1="180"
                  x2="540"
                  y2="180"
                  stroke="#1e3a6e"
                  strokeWidth="0.5"
                />
                <line
                  x1="60"
                  y1="205"
                  x2="540"
                  y2="205"
                  stroke="#334155"
                  strokeWidth="1"
                />

                {/* Y axis labels */}
                <text
                  x="52"
                  y="34"
                  textAnchor="end"
                  fill="#475569"
                  fontSize="9"
                >
                  100%
                </text>
                <text
                  x="52"
                  y="84"
                  textAnchor="end"
                  fill="#475569"
                  fontSize="9"
                >
                  75%
                </text>
                <text
                  x="52"
                  y="134"
                  textAnchor="end"
                  fill="#475569"
                  fontSize="9"
                >
                  50%
                </text>
                <text
                  x="52"
                  y="184"
                  textAnchor="end"
                  fill="#475569"
                  fontSize="9"
                >
                  25%
                </text>

                {/* Bar 1 — Response Relevance 2x = 100% of scale */}
                <rect
                  x="100"
                  y="205"
                  width="70"
                  height="0"
                  rx="4"
                  fill="url(#bar-blue)"
                >
                  <animate
                    attributeName="height"
                    from="0"
                    to="175"
                    dur="1.2s"
                    begin="0.2s"
                    fill="freeze"
                  />
                  <animate
                    attributeName="y"
                    from="205"
                    to="30"
                    dur="1.2s"
                    begin="0.2s"
                    fill="freeze"
                  />
                </rect>
                <text
                  x="135"
                  y="22"
                  textAnchor="middle"
                  fill="#93c5fd"
                  fontSize="14"
                  fontWeight="bold"
                >
                  2×
                </text>
                <text
                  x="135"
                  y="222"
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="9"
                >
                  Response
                </text>
                <text
                  x="135"
                  y="233"
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="9"
                >
                  Relevance
                </text>

                {/* Bar 2 — Accuracy 33% */}
                <rect
                  x="210"
                  y="205"
                  width="70"
                  height="0"
                  rx="4"
                  fill="url(#bar-cyan)"
                >
                  <animate
                    attributeName="height"
                    from="0"
                    to="58"
                    dur="1.2s"
                    begin="0.5s"
                    fill="freeze"
                  />
                  <animate
                    attributeName="y"
                    from="205"
                    to="147"
                    dur="1.2s"
                    begin="0.5s"
                    fill="freeze"
                  />
                </rect>
                <text
                  x="245"
                  y="140"
                  textAnchor="middle"
                  fill="#67e8f9"
                  fontSize="14"
                  fontWeight="bold"
                >
                  33%
                </text>
                <text
                  x="245"
                  y="222"
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="9"
                >
                  Accuracy
                </text>
                <text
                  x="245"
                  y="233"
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="9"
                >
                  Boost
                </text>

                {/* Bar 3 — Deflection 70% */}
                <rect
                  x="320"
                  y="205"
                  width="70"
                  height="0"
                  rx="4"
                  fill="url(#bar-purple)"
                >
                  <animate
                    attributeName="height"
                    from="0"
                    to="123"
                    dur="1.2s"
                    begin="0.8s"
                    fill="freeze"
                  />
                  <animate
                    attributeName="y"
                    from="205"
                    to="82"
                    dur="1.2s"
                    begin="0.8s"
                    fill="freeze"
                  />
                </rect>
                <text
                  x="355"
                  y="75"
                  textAnchor="middle"
                  fill="#c4b5fd"
                  fontSize="14"
                  fontWeight="bold"
                >
                  70%
                </text>
                <text
                  x="355"
                  y="222"
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="9"
                >
                  Ticket
                </text>
                <text
                  x="355"
                  y="233"
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="9"
                >
                  Deflection
                </text>

                {/* Bar 4 — Auditability 100% */}
                <rect
                  x="430"
                  y="205"
                  width="70"
                  height="0"
                  rx="4"
                  fill="url(#bar-green)"
                >
                  <animate
                    attributeName="height"
                    from="0"
                    to="175"
                    dur="1.2s"
                    begin="1.1s"
                    fill="freeze"
                  />
                  <animate
                    attributeName="y"
                    from="205"
                    to="30"
                    dur="1.2s"
                    begin="1.1s"
                    fill="freeze"
                  />
                </rect>
                <text
                  x="465"
                  y="22"
                  textAnchor="middle"
                  fill="#6ee7b7"
                  fontSize="14"
                  fontWeight="bold"
                >
                  100%
                </text>
                <text
                  x="465"
                  y="222"
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="9"
                >
                  Full
                </text>
                <text
                  x="465"
                  y="233"
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="9"
                >
                  Auditability
                </text>

                {/* Chart title */}
                <text
                  x="280"
                  y="262"
                  textAnchor="middle"
                  fill="#475569"
                  fontSize="10"
                >
                  Atlas Reasoning Engine — Proven Performance Metrics
                </text>
              </svg>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {BENEFITS.map((b, i) => (
                <div
                  key={b.title}
                  data-ocid={`atlas.benefit.item.${i + 1}`}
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

        {/* Technsquare Atlas Services */}
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Technsquare Atlas Services
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-2xl mx-auto text-[#94a3b8] text-lg">
                Specialised services to unlock the full power of Atlas Reasoning
                for your enterprise.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {TECHNSQUARE_SERVICES.map((svc, i) => (
                <div
                  key={svc.title}
                  data-ocid={`atlas.service.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-white/10 hover:bg-white/10 transition-all duration-300 group text-center"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="flex justify-center mb-4">
                    <div className="p-3 rounded-xl bg-blue-500/15 text-[#00d4ff] group-hover:bg-blue-500/25 transition-colors">
                      {svc.icon}
                    </div>
                  </div>
                  <h3 className="font-bold text-white text-lg mb-2">
                    {svc.title}
                  </h3>
                  <p className="text-[#94a3b8] text-sm leading-relaxed">
                    {svc.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-b from-[#0a1628] to-[#06111e]">
          <div className="container">
            <div className="animate-on-scroll is-visible max-w-3xl mx-auto text-center bg-white/5 backdrop-blur-sm border border-white/5 rounded-2xl p-12">
              <div className="flex justify-center mb-6">
                <div className="p-4 rounded-2xl bg-blue-500/15 text-[#00d4ff]">
                  <Brain className="h-10 w-10" />
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Ready to deploy the Atlas Reasoning Engine?
              </h2>
              <p className="text-[#94a3b8] text-lg mb-8 leading-relaxed">
                Technsquare's Agentforce experts will configure and tune the
                Atlas Reasoning Engine for your most complex enterprise
                workflows — so your agents think as clearly as your best people.
              </p>
              <Link
                to="/consultation"
                data-ocid="atlas.cta_button"
                className="btn-primary-gradient inline-flex items-center gap-2 rounded-lg px-8 py-4 text-base font-semibold text-white shadow-trust transition-all hover:scale-105 hover:shadow-elevated"
              >
                Request a Consultation
                <ChevronRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
