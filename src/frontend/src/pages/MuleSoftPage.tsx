import { Link } from "@tanstack/react-router";
import {
  ChevronRight,
  Code2,
  Cpu,
  Globe,
  Layers,
  Link2,
  Network,
  Puzzle,
  RefreshCw,
  Shield,
  Zap,
} from "lucide-react";
import FlashOverlay from "../components/FlashOverlay";
import PageHero from "../components/PageHero";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const CAPABILITIES = [
  {
    icon: <Layers className="h-5 w-5" />,
    title: "Anypoint Platform",
    description:
      "MuleSoft's unified integration platform — design, build, test, deploy, and manage integrations, APIs, and automations from a single control plane with full observability.",
  },
  {
    icon: <Network className="h-5 w-5" />,
    title: "API-Led Connectivity",
    description:
      "Three-layer API architecture (System, Process, Experience) creates reusable, governed connectivity — so new agent capabilities are built by composing existing APIs, not rebuilding integrations.",
  },
  {
    icon: <Link2 className="h-5 w-5" />,
    title: "Pre-Built Connectors",
    description:
      "700+ pre-built connectors for SAP, Oracle ERP, Workday, ServiceNow, Snowflake, AWS, Azure, and more — dramatically reducing integration development time for common enterprise systems.",
  },
  {
    icon: <RefreshCw className="h-5 w-5" />,
    title: "Real-Time & Batch Integration",
    description:
      "Supports both real-time event-driven integrations for agent actions and scheduled batch processing for data synchronisation — covering every enterprise integration pattern.",
  },
  {
    icon: <Zap className="h-5 w-5" />,
    title: "Event-Driven Architecture",
    description:
      "Kafka and AsyncAPI support enables reactive integrations that trigger agent actions from real-time business events — inventory alerts, payment confirmations, IoT signals, and service incidents.",
  },
  {
    icon: <Shield className="h-5 w-5" />,
    title: "Enterprise Security & Governance",
    description:
      "API gateways with OAuth, JWT, rate limiting, and threat protection. Full integration audit trails aligned with ISO 27001, SOC 2, and GDPR compliance requirements.",
  },
];

const USE_CASES_MS = [
  {
    icon: <Layers className="h-5 w-5 text-blue-300" />,
    iconBg: "bg-blue-400/15",
    title: "SAP + Salesforce Integration",
    bullets: [
      "Bi-directional sync of customer master data between SAP S/4HANA and Salesforce CRM",
      "Agentforce service agents access real-time SAP inventory and order data",
      "Quote-to-cash automation bridging Salesforce CPQ and SAP billing systems",
      "Plant and warehouse data flowing into Sales Cloud for accurate delivery promises",
    ],
  },
  {
    icon: <RefreshCw className="h-5 w-5 text-cyan-300" />,
    iconBg: "bg-cyan-400/15",
    title: "Oracle ERP + CRM Sync",
    bullets: [
      "Oracle EBS and Oracle Cloud ERP synced with Salesforce in real time",
      "Finance approvals triggering Salesforce contract and opportunity updates",
      "Procurement data flowing into Agentforce purchasing and supplier agents",
      "AR/AP data available to service agents for billing query resolution",
    ],
  },
  {
    icon: <Cpu className="h-5 w-5 text-purple-300" />,
    iconBg: "bg-purple-400/15",
    title: "Legacy System Modernisation",
    bullets: [
      "Wrap legacy COBOL, mainframe, and on-premise systems behind modern REST APIs",
      "Agentforce agents access legacy data without risking core system stability",
      "Phased migration path from legacy to cloud without big-bang cutover",
      "Event streaming from legacy systems into Salesforce Data Cloud for AI grounding",
    ],
  },
  {
    icon: <Globe className="h-5 w-5 text-green-300" />,
    iconBg: "bg-green-400/15",
    title: "Omnichannel Data Flows",
    bullets: [
      "Unified customer data flowing from e-commerce, POS, mobile, and in-store channels",
      "Real-time inventory sync across all commerce channels via MuleSoft event streams",
      "Customer behaviour signals aggregated into Salesforce Data Cloud for agent grounding",
      "Partner ecosystem APIs exposed securely through MuleSoft API gateway",
    ],
  },
];

const ENTERPRISE_BENEFITS_MS = [
  {
    stat: "700+",
    title: "Agents Acting Across All Systems",
    description:
      "With 700+ pre-built connectors, Agentforce agents can trigger actions in any enterprise system — SAP, Oracle, Workday, ServiceNow — without custom integration work.",
  },
  {
    stat: "0 Silos",
    title: "Eliminates Integration Silos",
    description:
      "API-led connectivity replaces point-to-point integrations with a governed, reusable API layer — one integration, used by multiple agents and applications simultaneously.",
  },
  {
    stat: "60%",
    title: "Reduced Development Time",
    description:
      "Pre-built connectors and reusable API templates reduce new integration development time by 60% — accelerating every new agent capability that needs cross-system access.",
  },
  {
    stat: "99.9%",
    title: "Enterprise-Grade Reliability",
    description:
      "MuleSoft's CloudHub 2.0 delivers 99.9% uptime SLA with automated failover, horizontal scaling, and zero-downtime deployments across all integration flows.",
  },
];

const TECHNSQUARE_MS = [
  {
    icon: <Layers className="h-5 w-5" />,
    title: "MuleSoft Implementation",
    description:
      "Full Anypoint Platform setup, integration flow design, API development, and deployment — connecting your Agentforce environment to every enterprise system.",
  },
  {
    icon: <Link2 className="h-5 w-5" />,
    title: "Custom Connector Development",
    description:
      "Where a pre-built connector doesn't exist, our MuleSoft engineers build certified custom connectors for proprietary or niche enterprise systems.",
  },
  {
    icon: <Network className="h-5 w-5" />,
    title: "Integration Architecture Design",
    description:
      "API-led connectivity blueprint design, integration pattern selection, and governance framework — ensuring your integration layer scales with your Agentforce ambitions.",
  },
  {
    icon: <RefreshCw className="h-5 w-5" />,
    title: "Managed Integration Services",
    description:
      "24/7 monitoring, incident response, performance tuning, and continuous optimisation of all MuleSoft integration flows — post-launch and long term.",
  },
];

const INTEGRATION_SYSTEMS = [
  { name: "SAP S/4HANA", category: "ERP", color: "text-blue-400" },
  { name: "Oracle ERP Cloud", category: "ERP", color: "text-cyan-400" },
  {
    name: "Microsoft Dynamics 365",
    category: "CRM / ERP",
    color: "text-blue-300",
  },
  { name: "Workday", category: "HCM", color: "text-emerald-400" },
  { name: "ServiceNow", category: "ITSM", color: "text-amber-400" },
  { name: "AWS / Azure / GCP", category: "Cloud", color: "text-purple-400" },
  {
    name: "Legacy SOAP / REST APIs",
    category: "Legacy",
    color: "text-rose-400",
  },
  { name: "Salesforce Clouds", category: "CRM", color: "text-cyan-300" },
];

const USE_CASES = [
  {
    title: "ERP-to-Agentforce Integration",
    description:
      "Connect SAP or Oracle ERP order, inventory, and contract data to Agentforce agents so they can answer real-time stock and delivery queries autonomously.",
    outcome:
      "Agents resolve 75% of supply chain queries without human escalation",
  },
  {
    title: "Legacy System Modernisation",
    description:
      "Wrap legacy mainframe and SOAP services in modern REST APIs using MuleSoft — enabling Agentforce and modern apps to consume data without replatforming.",
    outcome: "50% faster API exposure of legacy systems vs. custom builds",
  },
  {
    title: "Omnichannel Customer 360",
    description:
      "Aggregate customer data from e-commerce, POS, loyalty, and CRM systems through MuleSoft into Salesforce Data Cloud for a unified customer profile.",
    outcome: "Single customer view achieved across 8+ source systems",
  },
  {
    title: "Finance & HR Process Automation",
    description:
      "Automate employee onboarding, payroll integration, and purchase order workflows across Workday, SAP, and Salesforce using event-driven MuleSoft flows.",
    outcome: "65% reduction in manual data entry across HR and Finance",
  },
];

const TECHNSQUARE_SERVICES = [
  {
    icon: <Puzzle className="h-6 w-6" />,
    title: "MuleSoft Implementation",
    description:
      "End-to-end Anypoint Platform deployment — architecture design, connector development, DataWeave transformation, API gateway configuration, and go-live support.",
  },
  {
    icon: <Code2 className="h-6 w-6" />,
    title: "Legacy API Modernisation",
    description:
      "Wrap existing SOAP, EDI, and mainframe interfaces in modern RESTful APIs, making your legacy estate available to Agentforce agents and modern applications.",
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: "MuleSoft + Agentforce Accelerator",
    description:
      "Pre-built integration templates connecting MuleSoft to Agentforce for common enterprise scenarios — SAP order management, Oracle HR, and Workday payroll.",
  },
];

export default function MuleSoftPage() {
  useScrollAnimation();

  return (
    <div className="min-h-screen bg-[#0a1628]">
      <FlashOverlay />

      <PageHero
        imageSrc=""
        scene3DType="mulesoft"
        title="MuleSoft Integration"
        subtitle="MuleSoft connects Agentforce agents to any external API, ERP, or legacy system — giving AI agents the ability to act across your entire enterprise technology landscape in real time."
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
              id="circuit-mulesoft"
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
          <rect width="100%" height="100%" fill="url(#circuit-mulesoft)" />
        </svg>
      </div>

      <div className="relative z-10">
        {/* What is MuleSoft */}
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                What is MuleSoft?
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-3xl mx-auto text-[#94a3b8] text-lg leading-relaxed">
                MuleSoft is Salesforce's{" "}
                <span className="text-[#00d4ff] font-semibold">
                  enterprise integration platform
                </span>{" "}
                that connects Agentforce agents to any external API, ERP, or
                legacy system via its Anypoint Platform and API-led connectivity
                framework. Without MuleSoft, Agentforce agents are limited to
                Salesforce data — with MuleSoft, agents can{" "}
                <span className="text-[#00d4ff] font-semibold">
                  act across every system in your enterprise
                </span>
                .
              </p>
            </div>

            {/* Integration Architecture Diagram SVG */}
            <div className="animate-on-scroll is-visible mb-14 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm p-6 overflow-x-auto">
              <h3 className="text-center text-lg font-bold text-white mb-6">
                Integration Architecture — How MuleSoft Connects Your Enterprise
              </h3>
              <svg
                viewBox="0 0 860 340"
                className="w-full max-w-4xl mx-auto"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="MuleSoft Integration Architecture Diagram"
              >
                <title>MuleSoft Integration Architecture Diagram</title>
                <defs>
                  <filter id="glow-ms">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <linearGradient
                    id="hubGrad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#0ea5e9" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                  <linearGradient
                    id="lineGrad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#00d4ff" stopOpacity="0" />
                    <stop offset="50%" stopColor="#00d4ff" stopOpacity="1" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                  </linearGradient>
                  <style>{`
                    @keyframes flow1 { 0%{stroke-dashoffset:120} 100%{stroke-dashoffset:0} }
                    @keyframes flow2 { 0%{stroke-dashoffset:100} 100%{stroke-dashoffset:0} }
                    .flow-line { stroke-dasharray: 6 4; animation: flow1 1.8s linear infinite; }
                    .flow-line2 { stroke-dasharray: 6 4; animation: flow2 2.2s linear infinite; }
                    @keyframes pulse-hub { 0%,100%{opacity:.15} 50%{opacity:.35} }
                    .hub-pulse { animation: pulse-hub 2s ease-in-out infinite; }
                  `}</style>
                </defs>

                {/* Background */}
                <rect width="860" height="340" fill="#050e1a" rx="12" />

                {/* LEFT — Source Systems */}
                {/* SAP */}
                <rect
                  x="20"
                  y="30"
                  width="140"
                  height="42"
                  rx="8"
                  fill="#16a34a22"
                  stroke="#16a34a"
                  strokeWidth="1.5"
                />
                <circle cx="40" cy="51" r="8" fill="#16a34a" />
                <text
                  x="55"
                  y="48"
                  fill="#4ade80"
                  fontSize="11"
                  fontWeight="700"
                >
                  SAP S/4HANA
                </text>
                <text x="55" y="63" fill="#86efac" fontSize="9">
                  ERP System
                </text>

                {/* Oracle */}
                <rect
                  x="20"
                  y="88"
                  width="140"
                  height="42"
                  rx="8"
                  fill="#dc262622"
                  stroke="#dc2626"
                  strokeWidth="1.5"
                />
                <circle cx="40" cy="109" r="8" fill="#dc2626" />
                <text
                  x="55"
                  y="106"
                  fill="#fca5a5"
                  fontSize="11"
                  fontWeight="700"
                >
                  Oracle ERP
                </text>
                <text x="55" y="121" fill="#fca5a5" fontSize="9">
                  ERP Cloud
                </text>

                {/* Salesforce */}
                <rect
                  x="20"
                  y="146"
                  width="140"
                  height="42"
                  rx="8"
                  fill="#2563eb22"
                  stroke="#2563eb"
                  strokeWidth="1.5"
                />
                <circle cx="40" cy="167" r="8" fill="#2563eb" />
                <text
                  x="55"
                  y="164"
                  fill="#93c5fd"
                  fontSize="11"
                  fontWeight="700"
                >
                  Salesforce CRM
                </text>
                <text x="55" y="179" fill="#93c5fd" fontSize="9">
                  CRM Platform
                </text>

                {/* Workday */}
                <rect
                  x="20"
                  y="204"
                  width="140"
                  height="42"
                  rx="8"
                  fill="#ea580c22"
                  stroke="#ea580c"
                  strokeWidth="1.5"
                />
                <circle cx="40" cy="225" r="8" fill="#ea580c" />
                <text
                  x="55"
                  y="222"
                  fill="#fdba74"
                  fontSize="11"
                  fontWeight="700"
                >
                  Workday
                </text>
                <text x="55" y="237" fill="#fdba74" fontSize="9">
                  HCM / Payroll
                </text>

                {/* Legacy DB */}
                <rect
                  x="20"
                  y="262"
                  width="140"
                  height="42"
                  rx="8"
                  fill="#64748b22"
                  stroke="#64748b"
                  strokeWidth="1.5"
                />
                <circle cx="40" cy="283" r="8" fill="#64748b" />
                <text
                  x="55"
                  y="280"
                  fill="#cbd5e1"
                  fontSize="11"
                  fontWeight="700"
                >
                  Legacy / SOAP
                </text>
                <text x="55" y="295" fill="#cbd5e1" fontSize="9">
                  On-Premise Systems
                </text>

                {/* Animated flow lines from source boxes to hub */}
                <line
                  x1="160"
                  y1="51"
                  x2="340"
                  y2="170"
                  stroke="#4ade80"
                  strokeWidth="1.5"
                  className="flow-line"
                  opacity="0.7"
                />
                <line
                  x1="160"
                  y1="109"
                  x2="340"
                  y2="170"
                  stroke="#f87171"
                  strokeWidth="1.5"
                  className="flow-line2"
                  opacity="0.7"
                />
                <line
                  x1="160"
                  y1="167"
                  x2="340"
                  y2="170"
                  stroke="#60a5fa"
                  strokeWidth="1.5"
                  className="flow-line"
                  opacity="0.7"
                />
                <line
                  x1="160"
                  y1="225"
                  x2="340"
                  y2="170"
                  stroke="#fb923c"
                  strokeWidth="1.5"
                  className="flow-line2"
                  opacity="0.7"
                />
                <line
                  x1="160"
                  y1="283"
                  x2="340"
                  y2="170"
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                  className="flow-line"
                  opacity="0.7"
                />

                {/* CENTER — MuleSoft Hub */}
                <ellipse
                  cx="430"
                  cy="170"
                  rx="80"
                  ry="80"
                  fill="#0ea5e910"
                  className="hub-pulse"
                />
                <ellipse cx="430" cy="170" rx="65" ry="65" fill="#0ea5e918" />
                <rect
                  x="350"
                  y="128"
                  width="160"
                  height="84"
                  rx="14"
                  fill="url(#hubGrad)"
                  opacity="0.9"
                  filter="url(#glow-ms)"
                />
                <rect
                  x="350"
                  y="128"
                  width="160"
                  height="84"
                  rx="14"
                  fill="none"
                  stroke="#00d4ff"
                  strokeWidth="2"
                />
                {/* Gear icon simplified */}
                <circle
                  cx="430"
                  cy="158"
                  r="12"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2"
                />
                <circle cx="430" cy="158" r="5" fill="#fff" opacity="0.9" />
                {[0, 60, 120, 180, 240, 300].map((deg) => (
                  <rect
                    key={`spoke-${deg}`}
                    x="427"
                    y="143"
                    width="6"
                    height="6"
                    rx="1"
                    fill="#fff"
                    opacity="0.8"
                    transform={`rotate(${deg} 430 158)`}
                  />
                ))}
                <text
                  x="430"
                  y="187"
                  fill="white"
                  fontSize="11"
                  fontWeight="800"
                  textAnchor="middle"
                >
                  MuleSoft Anypoint
                </text>
                <text
                  x="430"
                  y="202"
                  fill="#bae6fd"
                  fontSize="9"
                  textAnchor="middle"
                >
                  Integration Platform
                </text>

                {/* Animated flow lines from hub to destinations */}
                <line
                  x1="520"
                  y1="170"
                  x2="690"
                  y2="60"
                  stroke="#00d4ff"
                  strokeWidth="1.5"
                  className="flow-line"
                  opacity="0.8"
                />
                <line
                  x1="520"
                  y1="170"
                  x2="690"
                  y2="110"
                  stroke="#00d4ff"
                  strokeWidth="1.5"
                  className="flow-line2"
                  opacity="0.8"
                />
                <line
                  x1="520"
                  y1="170"
                  x2="690"
                  y2="160"
                  stroke="#00d4ff"
                  strokeWidth="1.5"
                  className="flow-line"
                  opacity="0.8"
                />
                <line
                  x1="520"
                  y1="170"
                  x2="690"
                  y2="210"
                  stroke="#00d4ff"
                  strokeWidth="1.5"
                  className="flow-line2"
                  opacity="0.8"
                />
                <line
                  x1="520"
                  y1="170"
                  x2="690"
                  y2="260"
                  stroke="#00d4ff"
                  strokeWidth="1.5"
                  className="flow-line"
                  opacity="0.8"
                />

                {/* RIGHT — Destination Systems */}
                {/* Agentforce */}
                <rect
                  x="690"
                  y="39"
                  width="150"
                  height="42"
                  rx="8"
                  fill="#0ea5e922"
                  stroke="#0ea5e9"
                  strokeWidth="1.5"
                />
                <circle cx="710" cy="60" r="8" fill="#0ea5e9" />
                <text
                  x="724"
                  y="57"
                  fill="#7dd3fc"
                  fontSize="11"
                  fontWeight="700"
                >
                  Agentforce
                </text>
                <text x="724" y="72" fill="#7dd3fc" fontSize="9">
                  AI Agents
                </text>

                {/* Data Cloud */}
                <rect
                  x="690"
                  y="89"
                  width="150"
                  height="42"
                  rx="8"
                  fill="#7c3aed22"
                  stroke="#7c3aed"
                  strokeWidth="1.5"
                />
                <circle cx="710" cy="110" r="8" fill="#7c3aed" />
                <text
                  x="724"
                  y="107"
                  fill="#c4b5fd"
                  fontSize="11"
                  fontWeight="700"
                >
                  Data Cloud
                </text>
                <text x="724" y="122" fill="#c4b5fd" fontSize="9">
                  Unified Data
                </text>

                {/* Slack */}
                <rect
                  x="690"
                  y="139"
                  width="150"
                  height="42"
                  rx="8"
                  fill="#65a30d22"
                  stroke="#65a30d"
                  strokeWidth="1.5"
                />
                <circle cx="710" cy="160" r="8" fill="#65a30d" />
                <text
                  x="724"
                  y="157"
                  fill="#bef264"
                  fontSize="11"
                  fontWeight="700"
                >
                  Slack
                </text>
                <text x="724" y="172" fill="#bef264" fontSize="9">
                  Collaboration
                </text>

                {/* Mobile Apps */}
                <rect
                  x="690"
                  y="189"
                  width="150"
                  height="42"
                  rx="8"
                  fill="#db277722"
                  stroke="#db2777"
                  strokeWidth="1.5"
                />
                <circle cx="710" cy="210" r="8" fill="#db2777" />
                <text
                  x="724"
                  y="207"
                  fill="#f9a8d4"
                  fontSize="11"
                  fontWeight="700"
                >
                  Mobile Apps
                </text>
                <text x="724" y="222" fill="#f9a8d4" fontSize="9">
                  Customer Facing
                </text>

                {/* Analytics */}
                <rect
                  x="690"
                  y="239"
                  width="150"
                  height="42"
                  rx="8"
                  fill="#d9770622"
                  stroke="#d97706"
                  strokeWidth="1.5"
                />
                <circle cx="710" cy="260" r="8" fill="#d97706" />
                <text
                  x="724"
                  y="257"
                  fill="#fcd34d"
                  fontSize="11"
                  fontWeight="700"
                >
                  Analytics / BI
                </text>
                <text x="724" y="272" fill="#fcd34d" fontSize="9">
                  Insights Platform
                </text>

                {/* Labels */}
                <text
                  x="90"
                  y="318"
                  fill="#64748b"
                  fontSize="10"
                  textAnchor="middle"
                >
                  SOURCE SYSTEMS
                </text>
                <text
                  x="430"
                  y="318"
                  fill="#00d4ff"
                  fontSize="10"
                  textAnchor="middle"
                >
                  MULESOFT HUB
                </text>
                <text
                  x="765"
                  y="318"
                  fill="#64748b"
                  fontSize="10"
                  textAnchor="middle"
                >
                  DESTINATIONS
                </text>
              </svg>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
              {[
                { stat: "700+", label: "Pre-Built Connectors" },
                { stat: "60%", label: "Faster Integration Delivery" },
                { stat: "99.9%", label: "Uptime SLA" },
                { stat: "$500M+", label: "Business Value Unlocked" },
              ].map((item, i) => (
                <div
                  key={item.label}
                  data-ocid={`mulesoft.stat.item.${i + 1}`}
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
                  data-ocid={`mulesoft.capability.item.${i + 1}`}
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

        {/* Enterprise Benefits */}
        <section className="py-20 bg-[#06111e]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Enterprise Benefits
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
            </div>
            {/* Animated Bar Chart SVG */}
            <div className="animate-on-scroll is-visible mb-10 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm p-6">
              <h3 className="text-center text-base font-bold text-[#94a3b8] mb-5 uppercase tracking-wider">
                Measured Business Impact
              </h3>
              <svg
                viewBox="0 0 680 260"
                className="w-full max-w-3xl mx-auto"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="MuleSoft Enterprise Benefits Bar Chart"
              >
                <title>MuleSoft Enterprise Benefits Bar Chart</title>
                <defs>
                  <linearGradient
                    id="barGrad1"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#0ea5e9" />
                    <stop offset="100%" stopColor="#00d4ff" />
                  </linearGradient>
                  <linearGradient
                    id="barGrad2"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#60a5fa" />
                  </linearGradient>
                  <linearGradient
                    id="barGrad3"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#7c3aed" />
                    <stop offset="100%" stopColor="#a78bfa" />
                  </linearGradient>
                  <linearGradient
                    id="barGrad4"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#16a34a" />
                    <stop offset="100%" stopColor="#4ade80" />
                  </linearGradient>
                  <style>{`
                    @keyframes grow-bar1 { 0%{width:0} 100%{width:504px} }
                    @keyframes grow-bar2 { 0%{width:0} 100%{width:336px} }
                    @keyframes grow-bar3 { 0%{width:0} 100%{width:420px} }
                    @keyframes grow-bar4 { 0%{width:0} 100%{width:294px} }
                    .bar1 { animation: grow-bar1 1.6s cubic-bezier(.4,0,.2,1) forwards; }
                    .bar2 { animation: grow-bar2 1.6s .2s cubic-bezier(.4,0,.2,1) forwards; }
                    .bar3 { animation: grow-bar3 1.6s .4s cubic-bezier(.4,0,.2,1) forwards; }
                    .bar4 { animation: grow-bar4 1.6s .6s cubic-bezier(.4,0,.2,1) forwards; }
                  `}</style>
                </defs>
                <rect width="680" height="260" fill="#050e1a" rx="12" />
                {/* Grid lines */}
                {[0, 25, 50, 75, 100].map((v, _i) => {
                  const x = 160 + (v / 100) * 480;
                  return (
                    <g key={v}>
                      <line
                        x1={x}
                        y1="20"
                        x2={x}
                        y2="220"
                        stroke="#1e3a5f"
                        strokeWidth="1"
                      />
                      <text
                        x={x}
                        y="235"
                        fill="#475569"
                        fontSize="9"
                        textAnchor="middle"
                      >
                        {v}%
                      </text>
                    </g>
                  );
                })}
                {/* Bars */}
                {[
                  {
                    label: "Integration Time Saved",
                    sub: "Dev cycle reduction",
                    pct: 60,
                    gradId: "barGrad1",
                    cls: "bar1",
                    w: 288,
                    y: 45,
                  },
                  {
                    label: "Manual Data Entry Cut",
                    sub: "Across HR & Finance",
                    pct: 65,
                    gradId: "barGrad2",
                    cls: "bar2",
                    w: 312,
                    y: 95,
                  },
                  {
                    label: "Service Query Deflection",
                    sub: "Via Agentforce agents",
                    pct: 75,
                    gradId: "barGrad3",
                    cls: "bar3",
                    w: 360,
                    y: 145,
                  },
                  {
                    label: "API Reuse Rate",
                    sub: "Across new integrations",
                    pct: 70,
                    gradId: "barGrad4",
                    cls: "bar4",
                    w: 336,
                    y: 195,
                  },
                ].map((bar) => (
                  <g key={bar.label}>
                    <text
                      x="155"
                      y={bar.y + 14}
                      fill="#e2e8f0"
                      fontSize="11"
                      fontWeight="700"
                      textAnchor="end"
                    >
                      {bar.label}
                    </text>
                    <text
                      x="155"
                      y={bar.y + 26}
                      fill="#64748b"
                      fontSize="8.5"
                      textAnchor="end"
                    >
                      {bar.sub}
                    </text>
                    <rect
                      x="160"
                      y={bar.y}
                      height="28"
                      rx="5"
                      fill="#1e3a5f"
                      width="480"
                    />
                    <rect
                      x="160"
                      y={bar.y}
                      height="28"
                      rx="5"
                      fill={`url(#${bar.gradId})`}
                      width="0"
                      className={bar.cls}
                    />
                    <text
                      x={160 + bar.w + 6}
                      y={bar.y + 18}
                      fill="#00d4ff"
                      fontSize="12"
                      fontWeight="800"
                    >
                      {bar.pct}%
                    </text>
                  </g>
                ))}
              </svg>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {ENTERPRISE_BENEFITS_MS.map((b, i) => (
                <div
                  key={b.title}
                  data-ocid={`mulesoft.benefit.item.${i + 1}`}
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

        {/* Use Cases */}
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Use Cases
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-2xl mx-auto text-[#94a3b8] text-lg">
                Real enterprise integration scenarios where MuleSoft unlocks
                Agentforce's full potential.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {USE_CASES_MS.map((uc, i) => (
                <div
                  key={uc.title}
                  data-ocid={`mulesoft.usecase.item.${i + 1}`}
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
                From integration architecture through managed operations —
                Technsquare delivers end-to-end MuleSoft expertise.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {TECHNSQUARE_MS.map((svc, i) => (
                <div
                  key={svc.title}
                  data-ocid={`mulesoft.technsquare-service.item.${i + 1}`}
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

        {/* Integration Ecosystem */}
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Integration Ecosystem
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-2xl mx-auto text-[#94a3b8] text-lg">
                Systems Technsquare connects to Agentforce via MuleSoft — out of
                the box.
              </p>
            </div>
            {/* Circular Ecosystem SVG */}
            <div className="animate-on-scroll is-visible mb-10 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm p-6">
              <svg
                viewBox="0 0 560 420"
                className="w-full max-w-2xl mx-auto"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="MuleSoft Integration Ecosystem Diagram"
              >
                <title>MuleSoft Integration Ecosystem Diagram</title>
                <defs>
                  <radialGradient id="hubCenterGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#1e40af" stopOpacity="0.1" />
                  </radialGradient>
                  <filter id="eco-glow">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <style>{`
                    @keyframes eco-orbit { 0%{opacity:.3} 50%{opacity:1} 100%{opacity:.3} }
                    .eco-dot { animation: eco-orbit 2s ease-in-out infinite; }
                    .eco-dot:nth-child(2n) { animation-delay: .5s; }
                    .eco-dot:nth-child(3n) { animation-delay: 1s; }
                  `}</style>
                </defs>
                <rect width="560" height="420" fill="#050e1a" rx="12" />
                {/* Orbit rings */}
                <circle
                  cx="280"
                  cy="210"
                  r="150"
                  fill="none"
                  stroke="#1e3a5f"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="280"
                  cy="210"
                  r="100"
                  fill="none"
                  stroke="#1e3a5f"
                  strokeWidth="0.5"
                  strokeDasharray="3 5"
                />
                {/* Center hub */}
                <circle
                  cx="280"
                  cy="210"
                  r="55"
                  fill="url(#hubCenterGrad)"
                  stroke="#00d4ff"
                  strokeWidth="2"
                  filter="url(#eco-glow)"
                />
                <circle
                  cx="280"
                  cy="210"
                  r="40"
                  fill="#0c1e38"
                  stroke="#0ea5e9"
                  strokeWidth="1.5"
                />
                <text
                  x="280"
                  y="204"
                  fill="#00d4ff"
                  fontSize="11"
                  fontWeight="800"
                  textAnchor="middle"
                >
                  MuleSoft
                </text>
                <text
                  x="280"
                  y="219"
                  fill="#bae6fd"
                  fontSize="9"
                  textAnchor="middle"
                >
                  Anypoint Hub
                </text>
                <text
                  x="280"
                  y="232"
                  fill="#64748b"
                  fontSize="8"
                  textAnchor="middle"
                >
                  700+ Connectors
                </text>
                {/* Spokes to each partner */}
                {[
                  {
                    label: "SAP",
                    cat: "ERP",
                    angle: -90,
                    color: "#16a34a",
                    icon: "⚙",
                  },
                  {
                    label: "Oracle",
                    cat: "ERP/Cloud",
                    angle: -45,
                    color: "#dc2626",
                    icon: "◈",
                  },
                  {
                    label: "Workday",
                    cat: "HCM",
                    angle: 0,
                    color: "#ea580c",
                    icon: "◆",
                  },
                  {
                    label: "ServiceNow",
                    cat: "ITSM",
                    angle: 45,
                    color: "#d97706",
                    icon: "★",
                  },
                  {
                    label: "Microsoft",
                    cat: "Azure/D365",
                    angle: 90,
                    color: "#2563eb",
                    icon: "▣",
                  },
                  {
                    label: "Google Cloud",
                    cat: "GCP",
                    angle: 135,
                    color: "#16a34a",
                    icon: "☁",
                  },
                  {
                    label: "AWS",
                    cat: "Cloud",
                    angle: 180,
                    color: "#ea580c",
                    icon: "▲",
                  },
                  {
                    label: "Salesforce",
                    cat: "CRM",
                    angle: -135,
                    color: "#0ea5e9",
                    icon: "⬡",
                  },
                ].map((p, _idx) => {
                  const rad = (p.angle * Math.PI) / 180;
                  const r = 150;
                  const cx = 280 + r * Math.cos(rad);
                  const cy = 210 + r * Math.sin(rad);
                  const sx = 280 + 55 * Math.cos(rad);
                  const sy = 210 + 55 * Math.sin(rad);
                  return (
                    <g key={p.label}>
                      <line
                        x1={sx}
                        y1={sy}
                        x2={cx}
                        y2={cy}
                        stroke={p.color}
                        strokeWidth="1.2"
                        strokeDasharray="4 3"
                        opacity="0.6"
                        className="eco-dot"
                      />
                      <circle
                        cx={cx}
                        cy={cy}
                        r="30"
                        fill={`${p.color}22`}
                        stroke={p.color}
                        strokeWidth="1.5"
                      />
                      <text
                        x={cx}
                        y={cy - 4}
                        fill={p.color}
                        fontSize="14"
                        textAnchor="middle"
                      >
                        {p.icon}
                      </text>
                      <text
                        x={cx}
                        y={cy + 10}
                        fill="#e2e8f0"
                        fontSize="9"
                        fontWeight="700"
                        textAnchor="middle"
                      >
                        {p.label}
                      </text>
                      <text
                        x={cx}
                        y={cy + 21}
                        fill="#64748b"
                        fontSize="7.5"
                        textAnchor="middle"
                      >
                        {p.cat}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {INTEGRATION_SYSTEMS.map((sys, i) => (
                <div
                  key={sys.name}
                  data-ocid={`mulesoft.integration.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-5 text-center hover:border-white/10 hover:bg-white/10 transition-all duration-300"
                  style={{ animationDelay: `${i * 0.06}s` }}
                >
                  <div className={`font-bold text-base mb-1 ${sys.color}`}>
                    {sys.name}
                  </div>
                  <div className="text-[#94a3b8] text-xs">{sys.category}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Integration Scenarios */}
        <section className="py-20 bg-[#06111e]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Key Integration Scenarios
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-2xl mx-auto text-[#94a3b8] text-lg">
                Common enterprise integration patterns Technsquare delivers with
                MuleSoft.
              </p>
            </div>
            {/* Mini Flow Diagrams for Integration Scenarios */}
            <div className="animate-on-scroll is-visible mb-10 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm p-6">
              <h3 className="text-center text-base font-bold text-[#94a3b8] mb-5 uppercase tracking-wider">
                Integration Flow Patterns
              </h3>
              <svg
                viewBox="0 0 760 280"
                className="w-full max-w-3xl mx-auto"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="MuleSoft Integration Scenarios Flow Diagram"
              >
                <title>MuleSoft Integration Scenarios Flow Diagram</title>
                <defs>
                  <marker
                    id="arrow-ms"
                    markerWidth="8"
                    markerHeight="8"
                    refX="6"
                    refY="3"
                    orient="auto"
                  >
                    <path d="M0,0 L0,6 L8,3 z" fill="#00d4ff" />
                  </marker>
                  <style>{`
                    @keyframes dash-flow { 0%{stroke-dashoffset:30} 100%{stroke-dashoffset:0} }
                    .dash-anim { stroke-dasharray: 6 3; animation: dash-flow 1.4s linear infinite; }
                  `}</style>
                </defs>
                <rect width="760" height="280" fill="#050e1a" rx="12" />
                {/* Row 1 */}
                <rect
                  x="20"
                  y="30"
                  width="120"
                  height="38"
                  rx="7"
                  fill="#16a34a22"
                  stroke="#16a34a"
                  strokeWidth="1.5"
                />
                <text
                  x="80"
                  y="51"
                  fill="#4ade80"
                  fontSize="10"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  SAP S/4HANA
                </text>
                <text
                  x="80"
                  y="63"
                  fill="#86efac"
                  fontSize="8"
                  textAnchor="middle"
                >
                  Source ERP
                </text>
                <line
                  x1="140"
                  y1="49"
                  x2="200"
                  y2="49"
                  stroke="#00d4ff"
                  strokeWidth="1.5"
                  className="dash-anim"
                  markerEnd="url(#arrow-ms)"
                />
                <rect
                  x="200"
                  y="30"
                  width="130"
                  height="38"
                  rx="7"
                  fill="#0ea5e922"
                  stroke="#0ea5e9"
                  strokeWidth="1.5"
                />
                <text
                  x="265"
                  y="48"
                  fill="#7dd3fc"
                  fontSize="9"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  MuleSoft Transform
                </text>
                <text
                  x="265"
                  y="61"
                  fill="#7dd3fc"
                  fontSize="8"
                  textAnchor="middle"
                >
                  DataWeave Mapping
                </text>
                <line
                  x1="330"
                  y1="49"
                  x2="390"
                  y2="49"
                  stroke="#00d4ff"
                  strokeWidth="1.5"
                  className="dash-anim"
                  markerEnd="url(#arrow-ms)"
                />
                <rect
                  x="390"
                  y="30"
                  width="120"
                  height="38"
                  rx="7"
                  fill="#2563eb22"
                  stroke="#2563eb"
                  strokeWidth="1.5"
                />
                <text
                  x="450"
                  y="51"
                  fill="#93c5fd"
                  fontSize="10"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  Agentforce
                </text>
                <text
                  x="450"
                  y="63"
                  fill="#93c5fd"
                  fontSize="8"
                  textAnchor="middle"
                >
                  AI Agent Actions
                </text>
                <text
                  x="600"
                  y="51"
                  fill="#4ade80"
                  fontSize="9"
                  fontWeight="600"
                  textAnchor="middle"
                >
                  75% query resolution
                </text>
                <text
                  x="600"
                  y="63"
                  fill="#64748b"
                  fontSize="8"
                  textAnchor="middle"
                >
                  without escalation
                </text>
                {/* Row 2 */}
                <rect
                  x="20"
                  y="95"
                  width="120"
                  height="38"
                  rx="7"
                  fill="#64748b22"
                  stroke="#64748b"
                  strokeWidth="1.5"
                />
                <text
                  x="80"
                  y="116"
                  fill="#cbd5e1"
                  fontSize="10"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  Legacy COBOL
                </text>
                <text
                  x="80"
                  y="128"
                  fill="#94a3b8"
                  fontSize="8"
                  textAnchor="middle"
                >
                  Mainframe System
                </text>
                <line
                  x1="140"
                  y1="114"
                  x2="200"
                  y2="114"
                  stroke="#00d4ff"
                  strokeWidth="1.5"
                  className="dash-anim"
                  markerEnd="url(#arrow-ms)"
                />
                <rect
                  x="200"
                  y="95"
                  width="130"
                  height="38"
                  rx="7"
                  fill="#0ea5e922"
                  stroke="#0ea5e9"
                  strokeWidth="1.5"
                />
                <text
                  x="265"
                  y="113"
                  fill="#7dd3fc"
                  fontSize="9"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  REST API Wrapper
                </text>
                <text
                  x="265"
                  y="126"
                  fill="#7dd3fc"
                  fontSize="8"
                  textAnchor="middle"
                >
                  MuleSoft Modernise
                </text>
                <line
                  x1="330"
                  y1="114"
                  x2="390"
                  y2="114"
                  stroke="#00d4ff"
                  strokeWidth="1.5"
                  className="dash-anim"
                  markerEnd="url(#arrow-ms)"
                />
                <rect
                  x="390"
                  y="95"
                  width="120"
                  height="38"
                  rx="7"
                  fill="#7c3aed22"
                  stroke="#7c3aed"
                  strokeWidth="1.5"
                />
                <text
                  x="450"
                  y="116"
                  fill="#c4b5fd"
                  fontSize="10"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  Modern Apps
                </text>
                <text
                  x="450"
                  y="128"
                  fill="#c4b5fd"
                  fontSize="8"
                  textAnchor="middle"
                >
                  & Data Cloud
                </text>
                <text
                  x="600"
                  y="116"
                  fill="#4ade80"
                  fontSize="9"
                  fontWeight="600"
                  textAnchor="middle"
                >
                  50% faster API
                </text>
                <text
                  x="600"
                  y="128"
                  fill="#64748b"
                  fontSize="8"
                  textAnchor="middle"
                >
                  legacy exposure
                </text>
                {/* Row 3 */}
                <rect
                  x="20"
                  y="160"
                  width="120"
                  height="38"
                  rx="7"
                  fill="#db277722"
                  stroke="#db2777"
                  strokeWidth="1.5"
                />
                <text
                  x="80"
                  y="181"
                  fill="#f9a8d4"
                  fontSize="10"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  E-Commerce + POS
                </text>
                <text
                  x="80"
                  y="193"
                  fill="#f9a8d4"
                  fontSize="8"
                  textAnchor="middle"
                >
                  Multi-Channel
                </text>
                <line
                  x1="140"
                  y1="179"
                  x2="200"
                  y2="179"
                  stroke="#00d4ff"
                  strokeWidth="1.5"
                  className="dash-anim"
                  markerEnd="url(#arrow-ms)"
                />
                <rect
                  x="200"
                  y="160"
                  width="130"
                  height="38"
                  rx="7"
                  fill="#0ea5e922"
                  stroke="#0ea5e9"
                  strokeWidth="1.5"
                />
                <text
                  x="265"
                  y="178"
                  fill="#7dd3fc"
                  fontSize="9"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  Event Aggregation
                </text>
                <text
                  x="265"
                  y="191"
                  fill="#7dd3fc"
                  fontSize="8"
                  textAnchor="middle"
                >
                  Unified Customer 360
                </text>
                <line
                  x1="330"
                  y1="179"
                  x2="390"
                  y2="179"
                  stroke="#00d4ff"
                  strokeWidth="1.5"
                  className="dash-anim"
                  markerEnd="url(#arrow-ms)"
                />
                <rect
                  x="390"
                  y="160"
                  width="120"
                  height="38"
                  rx="7"
                  fill="#0ea5e922"
                  stroke="#0ea5e9"
                  strokeWidth="1.5"
                />
                <text
                  x="450"
                  y="181"
                  fill="#7dd3fc"
                  fontSize="10"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  Data Cloud
                </text>
                <text
                  x="450"
                  y="193"
                  fill="#7dd3fc"
                  fontSize="8"
                  textAnchor="middle"
                >
                  AI Grounding
                </text>
                <text
                  x="600"
                  y="181"
                  fill="#4ade80"
                  fontSize="9"
                  fontWeight="600"
                  textAnchor="middle"
                >
                  Single view across
                </text>
                <text
                  x="600"
                  y="193"
                  fill="#64748b"
                  fontSize="8"
                  textAnchor="middle"
                >
                  8+ source systems
                </text>
                {/* Row 4 */}
                <rect
                  x="20"
                  y="225"
                  width="120"
                  height="38"
                  rx="7"
                  fill="#ea580c22"
                  stroke="#ea580c"
                  strokeWidth="1.5"
                />
                <text
                  x="80"
                  y="246"
                  fill="#fdba74"
                  fontSize="10"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  Workday + SAP
                </text>
                <text
                  x="80"
                  y="258"
                  fill="#fdba74"
                  fontSize="8"
                  textAnchor="middle"
                >
                  HR / Finance
                </text>
                <line
                  x1="140"
                  y1="244"
                  x2="200"
                  y2="244"
                  stroke="#00d4ff"
                  strokeWidth="1.5"
                  className="dash-anim"
                  markerEnd="url(#arrow-ms)"
                />
                <rect
                  x="200"
                  y="225"
                  width="130"
                  height="38"
                  rx="7"
                  fill="#0ea5e922"
                  stroke="#0ea5e9"
                  strokeWidth="1.5"
                />
                <text
                  x="265"
                  y="243"
                  fill="#7dd3fc"
                  fontSize="9"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  Event-Driven Flow
                </text>
                <text
                  x="265"
                  y="256"
                  fill="#7dd3fc"
                  fontSize="8"
                  textAnchor="middle"
                >
                  Automated Routing
                </text>
                <line
                  x1="330"
                  y1="244"
                  x2="390"
                  y2="244"
                  stroke="#00d4ff"
                  strokeWidth="1.5"
                  className="dash-anim"
                  markerEnd="url(#arrow-ms)"
                />
                <rect
                  x="390"
                  y="225"
                  width="120"
                  height="38"
                  rx="7"
                  fill="#16a34a22"
                  stroke="#16a34a"
                  strokeWidth="1.5"
                />
                <text
                  x="450"
                  y="246"
                  fill="#4ade80"
                  fontSize="10"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  Salesforce
                </text>
                <text
                  x="450"
                  y="258"
                  fill="#4ade80"
                  fontSize="8"
                  textAnchor="middle"
                >
                  Automated Workflow
                </text>
                <text
                  x="600"
                  y="246"
                  fill="#4ade80"
                  fontSize="9"
                  fontWeight="600"
                  textAnchor="middle"
                >
                  65% less manual
                </text>
                <text
                  x="600"
                  y="258"
                  fill="#64748b"
                  fontSize="8"
                  textAnchor="middle"
                >
                  data entry
                </text>
                {/* Column headers */}
                <text
                  x="80"
                  y="18"
                  fill="#64748b"
                  fontSize="9"
                  textAnchor="middle"
                  fontWeight="600"
                >
                  SOURCE
                </text>
                <text
                  x="265"
                  y="18"
                  fill="#00d4ff"
                  fontSize="9"
                  textAnchor="middle"
                  fontWeight="600"
                >
                  MULESOFT TRANSFORM
                </text>
                <text
                  x="450"
                  y="18"
                  fill="#64748b"
                  fontSize="9"
                  textAnchor="middle"
                  fontWeight="600"
                >
                  DESTINATION
                </text>
                <text
                  x="600"
                  y="18"
                  fill="#64748b"
                  fontSize="9"
                  textAnchor="middle"
                  fontWeight="600"
                >
                  OUTCOME
                </text>
              </svg>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {USE_CASES.map((uc, i) => (
                <div
                  key={uc.title}
                  data-ocid={`mulesoft.scenario.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-white/10 hover:bg-white/10 transition-all duration-300"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <h3 className="font-bold text-white text-lg mb-2">
                    {uc.title}
                  </h3>
                  <p className="text-[#94a3b8] text-sm leading-relaxed mb-4">
                    {uc.description}
                  </p>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-500/15 border border-white/5">
                    <Zap className="h-3.5 w-3.5 text-[#00d4ff] shrink-0" />
                    <span className="text-[#00d4ff] text-xs font-semibold">
                      {uc.outcome}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technsquare MuleSoft Services */}
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Technsquare MuleSoft Services
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-2xl mx-auto text-[#94a3b8] text-lg">
                Accelerated packages to connect your enterprise to Agentforce
                fast.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {TECHNSQUARE_SERVICES.map((svc, i) => (
                <div
                  key={svc.title}
                  data-ocid={`mulesoft.service.item.${i + 1}`}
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
                  <Network className="h-10 w-10" />
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Ready to Connect Your Enterprise?
              </h2>
              <p className="text-[#94a3b8] text-lg mb-8 leading-relaxed">
                MuleSoft unlocks the full power of Agentforce by connecting
                agents to every system. Technsquare's integration architects
                will design and build your connectivity layer — so agents can
                act everywhere.
              </p>
              <Link
                to="/consultation"
                data-ocid="mulesoft.cta_button"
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
