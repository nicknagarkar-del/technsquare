import { Link } from "@tanstack/react-router";
import {
  BarChart3,
  ChevronRight,
  Cloud,
  Database,
  GitMerge,
  Globe,
  RefreshCw,
  Search,
  Server,
  Users,
  Zap,
} from "lucide-react";
import FlashOverlay from "../components/FlashOverlay";
import PageHero from "../components/PageHero";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const CAPABILITIES = [
  {
    icon: <RefreshCw className="h-5 w-5" />,
    title: "Real-Time Data Unification",
    description:
      "Ingests, harmonises, and unifies data from every enterprise source in real time — CRM, ERP, marketing, commerce, and third-party platforms — into a single canonical data model.",
  },
  {
    icon: <Users className="h-5 w-5" />,
    title: "360° Customer Profiles",
    description:
      "Builds a unified, real-time customer profile combining every interaction, transaction, behaviour, and signal across all channels — the complete picture in one place.",
  },
  {
    icon: <Database className="h-5 w-5" />,
    title: "Structured + Unstructured Data",
    description:
      "Ingests structured records (CRM, ERP, finance) and unstructured content (emails, support transcripts, documents) — giving agents the full context to make intelligent decisions.",
  },
  {
    icon: <Zap className="h-5 w-5" />,
    title: "AI-Ready Data Layer",
    description:
      "Pre-processes and enriches data specifically for AI consumption — vector embeddings, semantic search, and grounding data feeds that fuel Agentforce agents with live intelligence.",
  },
  {
    icon: <Cloud className="h-5 w-5" />,
    title: "Native Salesforce Integration",
    description:
      "Built directly into the Salesforce platform — agents in Agentforce access Data Cloud in milliseconds with no API latency, no data copies, and no synchronisation lag.",
  },
  {
    icon: <Globe className="h-5 w-5" />,
    title: "Cross-Cloud Activation",
    description:
      "Activates unified data across Sales Cloud, Service Cloud, Marketing Cloud, and Commerce Cloud — ensuring every team and every agent operates from the same source of truth.",
  },
];

const USE_CASES_DC = [
  {
    icon: <Users className="h-5 w-5 text-blue-300" />,
    iconBg: "bg-blue-400/15",
    title: "Personalised Customer Journeys",
    bullets: [
      "Real-time audience segmentation based on live behavioural signals",
      "Dynamic journey orchestration that adapts as customers interact",
      "Next best action recommendations powered by unified profile data",
      "Cross-channel personalisation: web, email, SMS, in-app, and agent",
    ],
  },
  {
    icon: <BarChart3 className="h-5 w-5 text-cyan-300" />,
    iconBg: "bg-cyan-400/15",
    title: "Predictive Analytics",
    bullets: [
      "Churn prediction models trained on complete customer history",
      "Propensity-to-buy scoring updated in real time as signals change",
      "Revenue forecasting with 95%+ accuracy using unified pipeline data",
      "Anomaly detection for fraud, service failures, and at-risk accounts",
    ],
  },
  {
    icon: <Zap className="h-5 w-5 text-yellow-300" />,
    iconBg: "bg-yellow-400/15",
    title: "Agent Grounding with Fresh Data",
    bullets: [
      "Agentforce agents grounded with live product inventory and pricing",
      "Service agents with real-time case history and entitlement data",
      "Sales agents with live pipeline, contract, and relationship context",
      "HR agents grounded with current policy, benefits, and org structure",
    ],
  },
  {
    icon: <Search className="h-5 w-5 text-green-300" />,
    iconBg: "bg-green-400/15",
    title: "Sales Intelligence",
    bullets: [
      "Account health scoring combining CRM, support, billing, and usage",
      "Whitespace analysis identifying expansion opportunities by segment",
      "Competitive intelligence aggregation from third-party data feeds",
      "Relationship mapping across buying committee contacts and influencers",
    ],
  },
];

const TECHNSQUARE_DC = [
  {
    icon: <Server className="h-5 w-5" />,
    title: "Data Strategy Consulting",
    description:
      "We map your existing data landscape, identify unification priorities, and design a Data Cloud architecture aligned with your Agentforce and AI roadmap.",
  },
  {
    icon: <Cloud className="h-5 w-5" />,
    title: "Data Cloud Implementation",
    description:
      "End-to-end Data Cloud setup — data stream configuration, identity resolution rules, calculated insights, and activation pathways across all Salesforce clouds.",
  },
  {
    icon: <Database className="h-5 w-5" />,
    title: "Data Migration & Integration",
    description:
      "Structured migration from legacy data warehouses, CDPs, and marketing platforms into Data Cloud — with full data quality validation and reconciliation.",
  },
  {
    icon: <RefreshCw className="h-5 w-5" />,
    title: "Ongoing Optimisation",
    description:
      "Post-implementation monitoring, data quality management, and continuous enrichment of unified profiles — keeping your AI data layer sharp and current.",
  },
];

const BENEFITS = [
  {
    stat: "360°",
    title: "Complete Customer View",
    description:
      "Every touchpoint, transaction, and interaction unified into a single profile — the foundation every AI agent needs to make context-aware decisions.",
  },
  {
    stat: "Real-Time",
    title: "Always Fresh Data",
    description:
      "Agents act on live signals — a cart abandonment 3 minutes ago, a support ticket opened today — not week-old batch data that leads to irrelevant outreach.",
  },
  {
    stat: "10x",
    title: "Marketing ROI Uplift",
    description:
      "Enterprises report 10x improvement in campaign ROI when switching from batch-segment marketing to real-time Data Cloud-powered personalisation.",
  },
  {
    stat: "60%",
    title: "Reduction in Data Silos",
    description:
      "By unifying CRM, ERP, marketing, and operational data, Data Cloud eliminates the fragmented data landscape that slows decision-making.",
  },
];

const TECHNSQUARE_SERVICES = [
  {
    icon: <Database className="h-6 w-6" />,
    title: "Data Cloud Assessment & Design",
    description:
      "Technsquare's data architects assess your current data landscape and design a Data Cloud architecture that aligns with your business objectives and AI readiness goals.",
  },
  {
    icon: <GitMerge className="h-6 w-6" />,
    title: "Data Source Integration",
    description:
      "Connect all your data sources — Salesforce orgs, SAP, Oracle ERP, marketing clouds, and data warehouses — to Data Cloud using certified connectors and MuleSoft pipelines.",
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Managed Data Cloud Operations",
    description:
      "Ongoing monitoring, data quality management, schema evolution, and performance optimisation to keep your Data Cloud deployment delivering value at scale.",
  },
];

const INDUSTRIES = [
  {
    name: "Healthcare",
    use: "Unified patient records + real-time care gap alerts",
    outcome: "23% reduction in readmission rates",
  },
  {
    name: "Retail",
    use: "Cross-channel purchase history + real-time browsing behaviour",
    outcome: "18% increase in conversion from personalised journeys",
  },
  {
    name: "Telecom",
    use: "Network event data + billing + CRM merged for churn prediction",
    outcome: "31% improvement in churn identification accuracy",
  },
  {
    name: "Financial Services",
    use: "Transaction signals + life-event detection for next-best-offer",
    outcome: "40% uplift in cross-sell attachment rates",
  },
];

export default function DataCloudPage() {
  useScrollAnimation();

  return (
    <div className="min-h-screen bg-[#0a1628]">
      <FlashOverlay />

      <PageHero
        imageSrc=""
        scene3DType="data-cloud"
        title="Data Cloud"
        subtitle="Salesforce Data Cloud gives Agentforce agents unified, real-time access to all enterprise data — structured and unstructured — so every AI decision is grounded in complete, live context."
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
              id="circuit-data-cloud"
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
          <rect width="100%" height="100%" fill="url(#circuit-data-cloud)" />
        </svg>
      </div>

      <div className="relative z-10">
        {/* What is Data Cloud */}
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                What is Data Cloud?
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-3xl mx-auto text-[#94a3b8] text-lg leading-relaxed">
                Data Cloud is Salesforce's{" "}
                <span className="text-[#00d4ff] font-semibold">
                  real-time data platform
                </span>{" "}
                that provides Agentforce agents unified, instant access to all
                enterprise data — structured records from CRM and ERP alongside
                unstructured content like emails, support transcripts, and
                documents. It is{" "}
                <span className="text-[#00d4ff] font-semibold">
                  prerequisite #1 for Agentic AI
                </span>{" "}
                — agents are only as intelligent as the data they can access.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
              {[
                { stat: "Real-Time", label: "Data Freshness" },
                { stat: "360°", label: "Customer Profile Completeness" },
                { stat: "40%", label: "Faster Personalisation" },
                { stat: "100%", label: "Data Silo Elimination" },
              ].map((item, i) => (
                <div
                  key={item.label}
                  data-ocid={`data-cloud.stat.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-5 text-center"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#3B82F6] mb-1">
                    {item.stat}
                  </div>
                  <div className="text-[#94a3b8] text-sm">{item.label}</div>
                </div>
              ))}
            </div>

            {/* Data Unification Architecture SVG Diagram */}
            <div className="animate-on-scroll is-visible mb-14">
              <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-6 text-center">
                Data Unification Architecture
              </h3>
              <div className="w-full overflow-x-auto">
                <svg
                  viewBox="0 0 900 420"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full max-w-4xl mx-auto block"
                  style={{ minWidth: 340 }}
                  aria-label="Data Unification Architecture diagram"
                  role="img"
                >
                  <defs>
                    <linearGradient
                      id="dcBlue"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#06B6D4" />
                      <stop offset="100%" stopColor="#3B82F6" />
                    </linearGradient>
                    <linearGradient
                      id="dcGreen"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#10B981" />
                      <stop offset="100%" stopColor="#059669" />
                    </linearGradient>
                    <linearGradient
                      id="dcAmber"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#D97706" />
                    </linearGradient>
                    <linearGradient
                      id="dcPurple"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#7C3AED" />
                    </linearGradient>
                    <linearGradient
                      id="dcPink"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#EC4899" />
                      <stop offset="100%" stopColor="#DB2777" />
                    </linearGradient>
                    <linearGradient
                      id="dcTeal"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#14B8A6" />
                      <stop offset="100%" stopColor="#0D9488" />
                    </linearGradient>
                    <linearGradient
                      id="cloudGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#0EA5E9" />
                      <stop offset="100%" stopColor="#1D4ED8" />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="3" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                    <marker
                      id="arrowBlue"
                      markerWidth="8"
                      markerHeight="6"
                      refX="7"
                      refY="3"
                      orient="auto"
                    >
                      <polygon
                        points="0 0, 8 3, 0 6"
                        fill="#3B82F6"
                        opacity="0.8"
                      />
                    </marker>
                    <marker
                      id="arrowCyan"
                      markerWidth="8"
                      markerHeight="6"
                      refX="7"
                      refY="3"
                      orient="auto"
                    >
                      <polygon
                        points="0 0, 8 3, 0 6"
                        fill="#06B6D4"
                        opacity="0.8"
                      />
                    </marker>
                  </defs>

                  {/* Background */}
                  <rect width="900" height="420" fill="#0a1628" rx="16" />

                  {/* Source boxes — row 1 */}
                  {[
                    { x: 30, label: "CRM", grad: "dcBlue" },
                    { x: 165, label: "ERP", grad: "dcGreen" },
                    { x: 300, label: "Web", grad: "dcAmber" },
                    { x: 435, label: "IoT", grad: "dcPurple" },
                    { x: 570, label: "Documents", grad: "dcPink" },
                    { x: 705, label: "Email", grad: "dcTeal" },
                  ].map((src) => (
                    <g key={src.label}>
                      <rect
                        x={src.x}
                        y={30}
                        width={110}
                        height={48}
                        rx="10"
                        fill={`url(#${src.grad})`}
                        opacity="0.25"
                        stroke={`url(#${src.grad})`}
                        strokeWidth="1.5"
                      />
                      <text
                        x={src.x + 55}
                        y={59}
                        textAnchor="middle"
                        fill="#e2e8f0"
                        fontSize="13"
                        fontWeight="bold"
                        fontFamily="system-ui, sans-serif"
                      >
                        {src.label}
                      </text>
                    </g>
                  ))}

                  {/* Converging arrows downward from sources to Data Cloud */}
                  {[85, 220, 355, 490, 625, 760].map((cx) => (
                    <line
                      key={cx}
                      x1={cx}
                      y1={80}
                      x2={450}
                      y2={175}
                      stroke="#3B82F6"
                      strokeWidth="1.5"
                      strokeDasharray="5,3"
                      opacity="0.5"
                      markerEnd="url(#arrowBlue)"
                    />
                  ))}

                  {/* Data Cloud cylinder */}
                  <ellipse
                    cx="450"
                    cy="178"
                    rx="90"
                    ry="18"
                    fill="url(#cloudGrad)"
                    opacity="0.9"
                    filter="url(#glow)"
                  />
                  <rect
                    x="360"
                    y="178"
                    width="180"
                    height="80"
                    fill="url(#cloudGrad)"
                    opacity="0.85"
                  />
                  <ellipse
                    cx="450"
                    cy="258"
                    rx="90"
                    ry="18"
                    fill="#1D4ED8"
                    opacity="0.95"
                  />
                  <text
                    x="450"
                    y="223"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="15"
                    fontWeight="800"
                    fontFamily="system-ui, sans-serif"
                  >
                    Data Cloud
                  </text>
                  <text
                    x="450"
                    y="243"
                    textAnchor="middle"
                    fill="#BAE6FD"
                    fontSize="10"
                    fontFamily="system-ui, sans-serif"
                  >
                    Unified Data Layer
                  </text>

                  {/* Output arrows right */}
                  {[
                    {
                      y: 300,
                      label: "AI Agents",
                      grad: "dcPurple",
                      color: "#8B5CF6",
                    },
                    {
                      y: 340,
                      label: "Dashboards",
                      grad: "dcGreen",
                      color: "#10B981",
                    },
                    {
                      y: 380,
                      label: "Analytics",
                      grad: "dcAmber",
                      color: "#F59E0B",
                    },
                  ].map((out) => (
                    <g key={out.label}>
                      <line
                        x1={450}
                        y1={258}
                        x2={540}
                        y2={out.y - 10}
                        stroke={out.color}
                        strokeWidth="1.5"
                        strokeDasharray="5,3"
                        opacity="0.6"
                        markerEnd="url(#arrowCyan)"
                      />
                      <rect
                        x={548}
                        y={out.y - 18}
                        width={130}
                        height={32}
                        rx="8"
                        fill={`url(#${out.grad})`}
                        opacity="0.2"
                        stroke={out.color}
                        strokeWidth="1.2"
                      />
                      <text
                        x={613}
                        y={out.y + 3}
                        textAnchor="middle"
                        fill="#e2e8f0"
                        fontSize="12"
                        fontWeight="600"
                        fontFamily="system-ui, sans-serif"
                      >
                        {out.label}
                      </text>
                    </g>
                  ))}

                  {/* Agentforce label at bottom */}
                  <line
                    x1={450}
                    y1={258}
                    x2={240}
                    y2={345}
                    stroke="#06B6D4"
                    strokeWidth="2"
                    strokeDasharray="5,3"
                    opacity="0.7"
                    markerEnd="url(#arrowCyan)"
                  />
                  <rect
                    x={115}
                    y={330}
                    width={150}
                    height={34}
                    rx="9"
                    fill="url(#cloudGrad)"
                    opacity="0.3"
                    stroke="#06B6D4"
                    strokeWidth="1.5"
                  />
                  <text
                    x={190}
                    y={352}
                    textAnchor="middle"
                    fill="#67E8F9"
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="system-ui, sans-serif"
                  >
                    Agentforce
                  </text>

                  {/* Labels row */}
                  <text
                    x="450"
                    y="408"
                    textAnchor="middle"
                    fill="#475569"
                    fontSize="10"
                    fontFamily="system-ui, sans-serif"
                  >
                    All enterprise data sources unified into a real-time
                    intelligence layer for AI agents
                  </text>
                </svg>
              </div>
            </div>

            <div className="animate-on-scroll is-visible text-center mb-10">
              <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-4">
                Key Capabilities
              </h3>
              <div className="mx-auto h-[3px] w-16 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {CAPABILITIES.map((cap, i) => (
                <div
                  key={cap.title}
                  data-ocid={`data-cloud.capability.item.${i + 1}`}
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

        {/* 360 Customer Profile Visual */}
        <section className="py-20 bg-[#06111e]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                360° Customer Profile
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-2xl mx-auto text-[#94a3b8] text-lg">
                Every data signal unified into a single, complete customer
                identity — the foundation for intelligent, personalised AI
                actions.
              </p>
            </div>
            <div className="flex justify-center">
              <svg
                viewBox="0 0 520 520"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full max-w-lg"
                aria-label="360 degree customer profile diagram"
                role="img"
              >
                <defs>
                  <radialGradient id="profileCenter" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.7" />
                  </radialGradient>
                  <filter id="profileGlow">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <rect width="520" height="520" fill="#0a1628" rx="16" />

                {/* Outer decorative rings */}
                <circle
                  cx="260"
                  cy="260"
                  r="230"
                  fill="none"
                  stroke="#1e3a5f"
                  strokeWidth="1"
                  strokeDasharray="4,6"
                />
                <circle
                  cx="260"
                  cy="260"
                  r="190"
                  fill="none"
                  stroke="#1e3a5f"
                  strokeWidth="1"
                  strokeDasharray="3,7"
                />
                <circle
                  cx="260"
                  cy="260"
                  r="150"
                  fill="none"
                  stroke="#0EA5E9"
                  strokeWidth="0.8"
                  opacity="0.25"
                />

                {/* Data rings — 8 segments as colored arcs */}
                {[
                  {
                    label: "Purchase History",
                    angle: 0,
                    color: "#06B6D4",
                    r: 175,
                  },
                  {
                    label: "Support History",
                    angle: 45,
                    color: "#3B82F6",
                    r: 175,
                  },
                  {
                    label: "Web Behavior",
                    angle: 90,
                    color: "#8B5CF6",
                    r: 175,
                  },
                  {
                    label: "Email Engagement",
                    angle: 135,
                    color: "#EC4899",
                    r: 175,
                  },
                  {
                    label: "Social Signals",
                    angle: 180,
                    color: "#F59E0B",
                    r: 175,
                  },
                  {
                    label: "Location Data",
                    angle: 225,
                    color: "#10B981",
                    r: 175,
                  },
                  {
                    label: "Financial Data",
                    angle: 270,
                    color: "#EF4444",
                    r: 175,
                  },
                  {
                    label: "Preferences",
                    angle: 315,
                    color: "#14B8A6",
                    r: 175,
                  },
                ].map((seg) => {
                  const rad = (seg.angle * Math.PI) / 180;
                  const lx = 260 + seg.r * Math.cos(rad);
                  const ly = 260 + seg.r * Math.sin(rad);
                  // label beyond ring
                  const labelR = 215;
                  const labx = 260 + labelR * Math.cos(rad);
                  const laby = 260 + labelR * Math.sin(rad);
                  // pill position
                  const pillR = 120;
                  const px = 260 + pillR * Math.cos(rad);
                  const py = 260 + pillR * Math.sin(rad);
                  return (
                    <g key={seg.label}>
                      {/* Spoke line */}
                      <line
                        x1="260"
                        y1="260"
                        x2={lx}
                        y2={ly}
                        stroke={seg.color}
                        strokeWidth="1.5"
                        opacity="0.4"
                      />
                      {/* Data node on ring */}
                      <circle
                        cx={lx}
                        cy={ly}
                        r="7"
                        fill={seg.color}
                        opacity="0.85"
                        filter="url(#profileGlow)"
                      />
                      {/* Pill connector */}
                      <circle
                        cx={px}
                        cy={py}
                        r="4"
                        fill={seg.color}
                        opacity="0.5"
                      />
                      {/* Label */}
                      <text
                        x={labx}
                        y={laby + 1}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill="#94a3b8"
                        fontSize="9"
                        fontFamily="system-ui, sans-serif"
                        fontWeight="600"
                      >
                        {seg.label
                          .split(" ")
                          .map((word: string, wi: number) => (
                            <tspan
                              key={`word-${word.trim().slice(0, 15)}`}
                              x={labx}
                              dy={
                                wi === 0
                                  ? seg.label.includes(" ")
                                    ? "-6"
                                    : "0"
                                  : "12"
                              }
                            >
                              {word}
                            </tspan>
                          ))}
                      </text>
                    </g>
                  );
                })}

                {/* Central profile circle */}
                <circle
                  cx="260"
                  cy="260"
                  r="56"
                  fill="url(#profileCenter)"
                  filter="url(#profileGlow)"
                />
                <circle
                  cx="260"
                  cy="260"
                  r="56"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="2"
                  opacity="0.8"
                />
                {/* Person icon simplified */}
                <circle cx="260" cy="248" r="14" fill="#BAE6FD" opacity="0.9" />
                <path
                  d="M230 285 Q230 268 260 268 Q290 268 290 285"
                  fill="#BAE6FD"
                  opacity="0.7"
                />
                <text
                  x="260"
                  y="304"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="9"
                  fontWeight="800"
                  fontFamily="system-ui, sans-serif"
                >
                  UNIFIED
                </text>
                <text
                  x="260"
                  y="315"
                  textAnchor="middle"
                  fill="#67E8F9"
                  fontSize="9"
                  fontWeight="700"
                  fontFamily="system-ui, sans-serif"
                >
                  PROFILE
                </text>

                <text
                  x="260"
                  y="506"
                  textAnchor="middle"
                  fill="#475569"
                  fontSize="9"
                  fontFamily="system-ui, sans-serif"
                >
                  8 data dimensions merged into one real-time customer identity
                </text>
              </svg>
            </div>
          </div>
        </section>

        {/* Enterprise Benefits */}
        <section className="py-20 bg-[#06111e]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Enterprise Business Benefits
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {BENEFITS.map((b, i) => (
                <div
                  key={b.title}
                  data-ocid={`data-cloud.benefit.item.${i + 1}`}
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

            {/* Animated Metrics Donut Charts */}
            <div className="animate-on-scroll is-visible mt-14">
              <h3 className="text-2xl font-extrabold text-white text-center mb-8">
                Key Performance Metrics
              </h3>
              <div className="flex flex-wrap justify-center gap-8">
                {[
                  {
                    label: "Latency",
                    value: "&lt;1ms",
                    subtitle: "Real-Time Processing",
                    pct: 98,
                    color: "#06B6D4",
                    dash: 220,
                    offset: 4,
                  },
                  {
                    label: "Sources",
                    value: "200+",
                    subtitle: "Data Sources Unified",
                    pct: 85,
                    color: "#3B82F6",
                    dash: 220,
                    offset: 33,
                  },
                  {
                    label: "Accuracy",
                    value: "95%",
                    subtitle: "Forecast Accuracy",
                    pct: 95,
                    color: "#8B5CF6",
                    dash: 220,
                    offset: 11,
                  },
                  {
                    label: "ROI",
                    value: "10x",
                    subtitle: "Marketing ROI Uplift",
                    pct: 90,
                    color: "#10B981",
                    dash: 220,
                    offset: 22,
                  },
                ].map((metric) => {
                  const circumference = 2 * Math.PI * 38;
                  const fillLen = (metric.pct / 100) * circumference;
                  const gapLen = circumference - fillLen;
                  return (
                    <div
                      key={metric.label}
                      className="flex flex-col items-center gap-3"
                    >
                      <svg
                        viewBox="0 0 100 100"
                        className="w-28 h-28"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-label={`${metric.label} metric`}
                        role="img"
                      >
                        <circle
                          cx="50"
                          cy="50"
                          r="38"
                          fill="none"
                          stroke="#1e3a5f"
                          strokeWidth="8"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r="38"
                          fill="none"
                          stroke={metric.color}
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray={`${fillLen} ${gapLen}`}
                          strokeDashoffset={circumference * 0.25}
                          style={{
                            transformOrigin: "50px 50px",
                            animation: "spin-donut 1.2s ease-out forwards",
                            filter: `drop-shadow(0 0 4px ${metric.color}99)`,
                          }}
                        />
                        <text
                          x="50"
                          y="46"
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="14"
                          fontWeight="800"
                          fontFamily="system-ui, sans-serif"
                        >
                          {metric.value}
                        </text>
                        <text
                          x="50"
                          y="60"
                          textAnchor="middle"
                          fill="#64748b"
                          fontSize="8"
                          fontFamily="system-ui, sans-serif"
                        >
                          {metric.label}
                        </text>
                      </svg>
                      <span className="text-[#94a3b8] text-xs text-center max-w-[110px] leading-tight">
                        {metric.subtitle}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Use Cases
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-2xl mx-auto text-[#94a3b8] text-lg">
                How enterprise teams use Salesforce Data Cloud to deliver
                smarter, faster, more personalised outcomes.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {USE_CASES_DC.map((uc, i) => (
                <div
                  key={uc.title}
                  data-ocid={`data-cloud.usecase.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-white/10 hover:bg-white/10 transition-all duration-300 group"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`p-2.5 rounded-xl ${uc.iconBg} group-hover:scale-110 transition-transform`}
                    >
                      {uc.icon}
                    </div>
                    <h3 className="font-bold text-white text-xl">{uc.title}</h3>
                  </div>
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

        {/* How Technsquare Helps */}
        <section className="py-20 bg-[#06111e]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                How Technsquare Helps
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-2xl mx-auto text-[#94a3b8] text-lg">
                From data strategy through production deployment — Technsquare
                delivers complete Data Cloud expertise.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {TECHNSQUARE_DC.map((svc, i) => (
                <div
                  key={svc.title}
                  data-ocid={`data-cloud.technsquare-service.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-white/10 hover:bg-white/10 transition-all duration-300 group text-center"
                  style={{ animationDelay: `${i * 0.08}s` }}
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

        {/* Industry Outcomes */}
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Industry Outcomes
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-2xl mx-auto text-[#94a3b8] text-lg">
                Measurable results enterprises achieve after Data Cloud
                unification.
              </p>
            </div>
            {/* Industry Outcomes Visual Grid SVG */}
            <div className="animate-on-scroll is-visible mb-12 overflow-x-auto">
              <svg
                viewBox="0 0 860 280"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full max-w-4xl mx-auto block"
                style={{ minWidth: 500 }}
                aria-label="Industry outcomes comparison table"
                role="img"
              >
                <defs>
                  <linearGradient id="rowHc" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.18" />
                    <stop
                      offset="100%"
                      stopColor="#06B6D4"
                      stopOpacity="0.04"
                    />
                  </linearGradient>
                  <linearGradient id="rowRt" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#10B981" stopOpacity="0.18" />
                    <stop
                      offset="100%"
                      stopColor="#10B981"
                      stopOpacity="0.04"
                    />
                  </linearGradient>
                  <linearGradient id="rowTc" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.18" />
                    <stop
                      offset="100%"
                      stopColor="#8B5CF6"
                      stopOpacity="0.04"
                    />
                  </linearGradient>
                  <linearGradient id="rowFs" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.18" />
                    <stop
                      offset="100%"
                      stopColor="#F59E0B"
                      stopOpacity="0.04"
                    />
                  </linearGradient>
                </defs>
                <rect width="860" height="280" fill="#0a1628" rx="14" />

                {/* Header row */}
                <rect
                  x="0"
                  y="0"
                  width="860"
                  height="44"
                  fill="#0f2040"
                  rx="14"
                />
                <rect x="0" y="30" width="860" height="14" fill="#0f2040" />
                {[
                  { x: 20, label: "Industry" },
                  { x: 165, label: "Data Use Case" },
                  { x: 480, label: "Outcome" },
                  { x: 685, label: "Uplift" },
                ].map((col) => (
                  <text
                    key={col.label}
                    x={col.x}
                    y="27"
                    fill="#38BDF8"
                    fontSize="12"
                    fontWeight="700"
                    fontFamily="system-ui, sans-serif"
                  >
                    {col.label}
                  </text>
                ))}

                {/* Data rows */}
                {[
                  {
                    y: 44,
                    label: "Healthcare",
                    color: "#06B6D4",
                    grad: "rowHc",
                    use: "Unified patient records + real-time care gap alerts",
                    outcome: "23% reduction in readmission",
                    bar: 0.46,
                    barColor: "#06B6D4",
                  },
                  {
                    y: 104,
                    label: "Retail",
                    color: "#10B981",
                    grad: "rowRt",
                    use: "Cross-channel purchase + real-time browsing behaviour",
                    outcome: "18% increase in conversion",
                    bar: 0.36,
                    barColor: "#10B981",
                  },
                  {
                    y: 164,
                    label: "Telecom",
                    color: "#8B5CF6",
                    grad: "rowTc",
                    use: "Network + billing + CRM merged for churn prediction",
                    outcome: "31% improvement in churn ID",
                    bar: 0.62,
                    barColor: "#8B5CF6",
                  },
                  {
                    y: 224,
                    label: "Financial Services",
                    color: "#F59E0B",
                    grad: "rowFs",
                    use: "Transaction signals + life-event detection for next-best-offer",
                    outcome: "40% uplift in cross-sell rates",
                    bar: 0.8,
                    barColor: "#F59E0B",
                  },
                ].map((row) => (
                  <g key={row.label}>
                    <rect
                      x="0"
                      y={row.y}
                      width="860"
                      height="58"
                      fill={`url(#${row.grad})`}
                    />
                    <line
                      x1="0"
                      y1={row.y}
                      x2="860"
                      y2={row.y}
                      stroke="#1e3a5f"
                      strokeWidth="1"
                    />
                    {/* Industry badge */}
                    <rect
                      x="10"
                      y={row.y + 14}
                      width="130"
                      height="28"
                      rx="6"
                      fill={row.color}
                      opacity="0.2"
                      stroke={row.color}
                      strokeWidth="1"
                    />
                    <text
                      x="75"
                      y={row.y + 32}
                      textAnchor="middle"
                      fill={row.color}
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="system-ui, sans-serif"
                    >
                      {row.label}
                    </text>
                    {/* Use case text */}
                    <foreignObject
                      x="158"
                      y={row.y + 8}
                      width="312"
                      height="48"
                    >
                      <div
                        style={{
                          color: "#94a3b8",
                          fontSize: "10px",
                          lineHeight: "1.4",
                          fontFamily: "system-ui, sans-serif",
                        }}
                      >
                        {row.use}
                      </div>
                    </foreignObject>
                    {/* Outcome text */}
                    <text
                      x="478"
                      y={row.y + 28}
                      fill="#e2e8f0"
                      fontSize="10"
                      fontWeight="600"
                      fontFamily="system-ui, sans-serif"
                    >
                      {row.outcome}
                    </text>
                    {/* Bar */}
                    <rect
                      x="680"
                      y={row.y + 18}
                      width="160"
                      height="14"
                      rx="7"
                      fill="#1e3a5f"
                    />
                    <rect
                      x="680"
                      y={row.y + 18}
                      width={160 * row.bar}
                      height="14"
                      rx="7"
                      fill={row.barColor}
                      opacity="0.8"
                    />
                  </g>
                ))}
                <line
                  x1="0"
                  y1="280"
                  x2="860"
                  y2="280"
                  stroke="#1e3a5f"
                  strokeWidth="1"
                />
              </svg>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {INDUSTRIES.map((ind, i) => (
                <div
                  key={ind.name}
                  data-ocid={`data-cloud.industry.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-white/10 hover:bg-white/10 transition-all duration-300"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <h3 className="font-bold text-[#00d4ff] text-lg mb-2">
                    {ind.name}
                  </h3>
                  <p className="text-[#94a3b8] text-sm leading-relaxed mb-4">
                    {ind.use}
                  </p>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-500/15 border border-white/5">
                    <Zap className="h-3.5 w-3.5 text-[#00d4ff] shrink-0" />
                    <span className="text-[#00d4ff] text-xs font-semibold">
                      {ind.outcome}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Animated donut chart keyframe */}
        <style>{`
          @keyframes spin-donut {
            from { stroke-dashoffset: 251.33; }
            to   { stroke-dashoffset: var(--final-offset, 62); }
          }
        `}</style>

        {/* Technsquare Data Services */}
        <section className="py-20 bg-[#06111e]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Technsquare Data Cloud Services
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-2xl mx-auto text-[#94a3b8] text-lg">
                Specialised services to accelerate your Data Cloud journey.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {TECHNSQUARE_SERVICES.map((svc, i) => (
                <div
                  key={svc.title}
                  data-ocid={`data-cloud.service.item.${i + 1}`}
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
                  <Database className="h-10 w-10" />
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Ready to Unify Your Enterprise Data?
              </h2>
              <p className="text-[#94a3b8] text-lg mb-8 leading-relaxed">
                Data Cloud is the foundation every Agentforce deployment needs.
                Technsquare's data architects will design and implement your
                unified data layer — ready to fuel AI agents with live
                intelligence.
              </p>
              <Link
                to="/consultation"
                data-ocid="data-cloud.cta_button"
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
