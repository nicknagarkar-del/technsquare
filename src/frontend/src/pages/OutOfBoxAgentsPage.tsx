import { Link } from "@tanstack/react-router";
import {
  Bot,
  ChevronRight,
  Code2,
  Database,
  FileText,
  Layers,
  MessageSquare,
  Rocket,
  ShieldCheck,
  ShoppingCart,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import FlashOverlay from "../components/FlashOverlay";
import PageHero from "../components/PageHero";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const KEY_STATS = [
  {
    stat: "5 Functions",
    label: "Pre-built agents for Sales, Service, Marketing, Commerce, and HR",
  },
  {
    stat: "Days Not Months",
    label: "Deployment timeline using Salesforce-native tools",
  },
  {
    stat: "No Custom Dev",
    label: "Deploy with Flows, Prompt Templates, and Apex you already have",
  },
  {
    stat: "100% Customisable",
    label:
      "Extend any pre-built agent with your own instructions and workflows",
  },
];

const AGENT_CATEGORIES = [
  {
    icon: <TrendingUp className="h-5 w-5" />,
    title: "Sales & Revenue Agent",
    color: "text-emerald-400",
    bg: "bg-emerald-500/15",
    description: "Autonomously handles the full top-of-funnel sales cycle",
    capabilities: [
      "Researches prospects, drafts personalised outreach, and follows up — without sales rep involvement",
      "Deal coaching: reviews pipeline, flags at-risk deals, suggests next best actions, and auto-updates forecasts",
      "Contract renewal: identifies renewal risk 90 days out and triggers personalised retention workflows",
    ],
  },
  {
    icon: <MessageSquare className="h-5 w-5" />,
    title: "Customer Service Agent",
    color: "text-blue-400",
    bg: "bg-blue-500/15",
    description:
      "Resolves 80%+ of routine service tickets autonomously across all channels",
    capabilities: [
      "Handles password resets, order tracking, refund processing, and account updates across chat, email, and voice",
      "Escalation agent identifies emotional signals and routes to human agents with full context and recommended resolution",
      "Proactive service: monitors product telemetry, predicts failures before they happen, and reaches out to customers first",
    ],
  },
  {
    icon: <Zap className="h-5 w-5" />,
    title: "Marketing Agent",
    color: "text-purple-400",
    bg: "bg-purple-500/15",
    description:
      "Generates, tests, and optimises campaigns based on real-time engagement data",
    capabilities: [
      "Campaign agent creates and optimises campaign content across segments based on live performance signals",
      "Journey orchestration agent personalises customer journeys dynamically based on behaviour — no manual segment maintenance",
      "Eliminates the need for manual A/B test management and segment refresh cycles",
    ],
  },
  {
    icon: <ShoppingCart className="h-5 w-5" />,
    title: "Commerce & Field Service Agent",
    color: "text-amber-400",
    bg: "bg-amber-500/15",
    description: "Manages order exceptions and field operations autonomously",
    capabilities: [
      "Order management agent handles exceptions, substitutions, and fulfilment issues without human intervention",
      "Field service agent optimises engineer scheduling, pre-orders required parts, and updates customers in real time",
      "Reduces order exception escalations and improves first-visit resolution rates for field teams",
    ],
  },
  {
    icon: <Users className="h-5 w-5" />,
    title: "HR & Internal Operations Agent",
    color: "text-cyan-400",
    bg: "bg-cyan-500/15",
    description:
      "Automates employee lifecycle and IT helpdesk workflows end-to-end",
    capabilities: [
      "Employee onboarding agent guides new hires through the entire onboarding journey across systems",
      "IT helpdesk agent resolves Level 1/2 tickets, provisions access, and resets configurations without IT team involvement",
      "Reduces onboarding time and IT ticket backlog with zero additional headcount",
    ],
  },
];

const BUILD_TOOLS = [
  {
    icon: <Layers className="h-5 w-5" />,
    title: "Flows",
    description:
      "Use existing Salesforce Flows as agent actions — no new development required",
  },
  {
    icon: <FileText className="h-5 w-5" />,
    title: "Prompt Templates",
    description:
      "Define agent reasoning instructions with natural language prompt templates",
  },
  {
    icon: <Code2 className="h-5 w-5" />,
    title: "Apex",
    description:
      "Extend agent capabilities with custom Apex code for complex business logic",
  },
  {
    icon: <Database className="h-5 w-5" />,
    title: "Data Cloud",
    description:
      "Give agents real-time access to all unified enterprise data for context-aware decisions",
  },
];

const BENEFITS = [
  {
    stat: "80%+ Deflection",
    title: "Routine Service Tickets",
    description:
      "Routine service tickets resolved autonomously — proven in live deployments",
  },
  {
    stat: "25–35% Pipeline Gain",
    title: "Lead Response & Conversion",
    description:
      "Improvement in lead response time and pipeline conversion with sales agents",
  },
  {
    stat: "90-Day ROI",
    title: "Measurable Return",
    description:
      "Measurable return from a single focused use case deployment in under 3 months",
  },
  {
    stat: "Infinite Scale",
    title: "Millions of Interactions",
    description:
      "Handle millions of simultaneous interactions — impossible with human teams alone",
  },
];

const TECHNSQUARE_SERVICES = [
  {
    icon: <Rocket className="h-6 w-6" />,
    title: "Rapid Agent Deployment",
    description:
      "Configure and launch pre-built Agentforce agents within your existing Salesforce org in days",
  },
  {
    icon: <ShieldCheck className="h-6 w-6" />,
    title: "Agent Customisation",
    description:
      "Extend out-of-box templates with custom Flows, Prompt Templates, and Apex for your specific business rules",
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Multi-Agent Orchestration",
    description:
      "Design and deploy coordinated agent swarms across Sales, Service, Commerce, and HR simultaneously",
  },
  {
    icon: <Bot className="h-6 w-6" />,
    title: "Centre of Excellence",
    description:
      "Building reusable agent templates for your industry vertical — Healthcare, Telecom, Retail, or Financial Services",
  },
];

export default function OutOfBoxAgentsPage() {
  useScrollAnimation();

  return (
    <div className="min-h-screen bg-[#0a1628]">
      <FlashOverlay />

      <PageHero
        imageSrc=""
        scene3DType="agents"
        title="Out-of-Box Agents"
        subtitle="Deploy Pre-Built AI Agents Instantly — Or Build Your Own"
        description="Organizations can deploy pre-built agents or create their own with out-of-the-box templates and familiar Salesforce tools such as Flows, Prompt Templates, Apex, and the Data Cloud. Get from zero to autonomous AI agents in days, not months."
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
              id="circuit-ooba"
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
          <rect width="100%" height="100%" fill="url(#circuit-ooba)" />
        </svg>
      </div>

      <div className="relative z-10">
        {/* Overview */}
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                What are Out-of-Box Agents?
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-3xl mx-auto text-[#94a3b8] text-lg leading-relaxed">
                Agentforce provides a rich library of{" "}
                <span className="text-[#00d4ff] font-semibold">
                  out-of-the-box agent templates
                </span>{" "}
                deployable with familiar Salesforce tools. Organizations do not
                need to start from scratch — pre-built agents for every major
                enterprise function are ready to configure, test, and deploy,
                backed by the Atlas Reasoning Engine and Salesforce's Trust
                Layer.
              </p>
            </div>

            {/* Key Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
              {KEY_STATS.map((item, i) => (
                <div
                  key={item.label}
                  data-ocid={`ooba.stat.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-5 text-center"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#3B82F6] mb-2">
                    {item.stat}
                  </div>
                  <div className="text-[#94a3b8] text-sm leading-snug">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Agent Categories */}
            <div className="animate-on-scroll is-visible text-center mb-10">
              <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-4">
                Out-of-Box Agents by Function
              </h3>
              <div className="mx-auto h-[3px] w-16 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {AGENT_CATEGORIES.map((agent, i) => (
                <div
                  key={agent.title}
                  data-ocid={`ooba.agent.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-white/10 hover:bg-white/10 transition-all duration-300 group"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className={`p-2 rounded-lg ${agent.bg} ${agent.color} group-hover:scale-110 transition-transform`}
                    >
                      {agent.icon}
                    </div>
                    <h3 className="font-bold text-white text-lg">
                      {agent.title}
                    </h3>
                  </div>
                  <p className="text-[#94a3b8] text-sm mb-4 leading-relaxed">
                    {agent.description}
                  </p>
                  <ul className="space-y-2">
                    {agent.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2 text-sm text-[#94a3b8]"
                      >
                        <ChevronRight className="h-4 w-4 text-[#00d4ff] mt-0.5 shrink-0" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Agent Visual Matrix SVG */}
            <div className="animate-on-scroll is-visible mt-14 mb-2">
              <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-6 text-center">
                Agent Capability Matrix
              </h3>
              <div className="mx-auto mb-8 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              {/* Illustrated Agent Cards Grid */}
              <div className="w-full overflow-x-auto pb-2">
                <svg
                  viewBox="0 0 1060 240"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full min-w-[660px] max-w-5xl mx-auto block"
                  aria-label="Out-of-Box Agent Cards"
                  role="img"
                >
                  <defs>
                    <linearGradient
                      id="cardGradAmber"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#f59e0b"
                        stopOpacity="0.22"
                      />
                      <stop
                        offset="100%"
                        stopColor="#0a1628"
                        stopOpacity="0.92"
                      />
                    </linearGradient>
                    <linearGradient
                      id="cardGradBlue"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#3B82F6"
                        stopOpacity="0.22"
                      />
                      <stop
                        offset="100%"
                        stopColor="#0a1628"
                        stopOpacity="0.92"
                      />
                    </linearGradient>
                    <linearGradient
                      id="cardGradPurple"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#a855f7"
                        stopOpacity="0.22"
                      />
                      <stop
                        offset="100%"
                        stopColor="#0a1628"
                        stopOpacity="0.92"
                      />
                    </linearGradient>
                    <linearGradient
                      id="cardGradGreen"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#10b981"
                        stopOpacity="0.22"
                      />
                      <stop
                        offset="100%"
                        stopColor="#0a1628"
                        stopOpacity="0.92"
                      />
                    </linearGradient>
                    <linearGradient
                      id="cardGradOrange"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#f97316"
                        stopOpacity="0.22"
                      />
                      <stop
                        offset="100%"
                        stopColor="#0a1628"
                        stopOpacity="0.92"
                      />
                    </linearGradient>
                    <filter
                      id="cardGlow"
                      x="-10%"
                      y="-10%"
                      width="120%"
                      height="120%"
                    >
                      <feGaussianBlur stdDeviation="3" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* ---- Card 1: Sales Agent (amber) ---- */}
                  <rect
                    x="10"
                    y="10"
                    width="192"
                    height="220"
                    rx="14"
                    fill="url(#cardGradAmber)"
                    stroke="#f59e0b"
                    strokeWidth="1.2"
                    opacity="0.9"
                  />
                  {/* Icon bg circle */}
                  <circle
                    cx="106"
                    cy="58"
                    r="30"
                    fill="#f59e0b"
                    fillOpacity="0.18"
                  />
                  {/* Person body */}
                  <circle
                    cx="106"
                    cy="44"
                    r="11"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="2"
                  />
                  <path
                    d="M82 80 Q106 64 130 80"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  {/* Dollar sign */}
                  <text
                    x="112"
                    y="78"
                    fontSize="18"
                    fill="#f59e0b"
                    fontWeight="bold"
                    textAnchor="middle"
                  >
                    $
                  </text>
                  {/* Agent label */}
                  <text
                    x="106"
                    y="106"
                    fontSize="13"
                    fontWeight="700"
                    fill="#fbbf24"
                    textAnchor="middle"
                  >
                    Sales Agent
                  </text>
                  <line
                    x1="30"
                    y1="116"
                    x2="182"
                    y2="116"
                    stroke="#f59e0b"
                    strokeWidth="0.6"
                    opacity="0.4"
                  />
                  {/* Bullets */}
                  <circle cx="28" cy="131" r="3" fill="#f59e0b" opacity="0.8" />
                  <text
                    x="36"
                    y="135"
                    fontSize="9.5"
                    fill="#cbd5e1"
                    fontFamily="sans-serif"
                  >
                    Prospect research &amp; outreach
                  </text>
                  <circle cx="28" cy="152" r="3" fill="#f59e0b" opacity="0.8" />
                  <text
                    x="36"
                    y="156"
                    fontSize="9.5"
                    fill="#cbd5e1"
                    fontFamily="sans-serif"
                  >
                    Deal coaching &amp; pipeline flags
                  </text>
                  <circle cx="28" cy="173" r="3" fill="#f59e0b" opacity="0.8" />
                  <text
                    x="36"
                    y="177"
                    fontSize="9.5"
                    fill="#cbd5e1"
                    fontFamily="sans-serif"
                  >
                    Contract renewal workflows
                  </text>
                  {/* Bottom badge */}
                  <rect
                    x="60"
                    y="196"
                    width="92"
                    height="20"
                    rx="10"
                    fill="#f59e0b"
                    fillOpacity="0.18"
                    stroke="#f59e0b"
                    strokeWidth="0.8"
                  />
                  <text
                    x="106"
                    y="210"
                    fontSize="9"
                    fill="#fbbf24"
                    textAnchor="middle"
                    fontWeight="600"
                  >
                    Sales &amp; Revenue
                  </text>

                  {/* ---- Card 2: Service Agent (blue) ---- */}
                  <rect
                    x="218"
                    y="10"
                    width="192"
                    height="220"
                    rx="14"
                    fill="url(#cardGradBlue)"
                    stroke="#3B82F6"
                    strokeWidth="1.2"
                    opacity="0.9"
                  />
                  <circle
                    cx="314"
                    cy="58"
                    r="30"
                    fill="#3B82F6"
                    fillOpacity="0.18"
                  />
                  {/* Headset icon */}
                  <path
                    d="M298 52 Q298 38 314 38 Q330 38 330 52"
                    fill="none"
                    stroke="#60a5fa"
                    strokeWidth="2"
                  />
                  <rect
                    x="294"
                    y="52"
                    width="7"
                    height="14"
                    rx="3.5"
                    fill="#3B82F6"
                  />
                  <rect
                    x="327"
                    y="52"
                    width="7"
                    height="14"
                    rx="3.5"
                    fill="#3B82F6"
                  />
                  <path
                    d="M330 59 Q334 70 328 72"
                    fill="none"
                    stroke="#60a5fa"
                    strokeWidth="1.5"
                  />
                  <text
                    x="314"
                    y="106"
                    fontSize="13"
                    fontWeight="700"
                    fill="#60a5fa"
                    textAnchor="middle"
                  >
                    Service Agent
                  </text>
                  <line
                    x1="238"
                    y1="116"
                    x2="390"
                    y2="116"
                    stroke="#3B82F6"
                    strokeWidth="0.6"
                    opacity="0.4"
                  />
                  <circle
                    cx="236"
                    cy="131"
                    r="3"
                    fill="#3B82F6"
                    opacity="0.8"
                  />
                  <text
                    x="244"
                    y="135"
                    fontSize="9.5"
                    fill="#cbd5e1"
                    fontFamily="sans-serif"
                  >
                    80%+ ticket deflection
                  </text>
                  <circle
                    cx="236"
                    cy="152"
                    r="3"
                    fill="#3B82F6"
                    opacity="0.8"
                  />
                  <text
                    x="244"
                    y="156"
                    fontSize="9.5"
                    fill="#cbd5e1"
                    fontFamily="sans-serif"
                  >
                    Emotional signal escalation
                  </text>
                  <circle
                    cx="236"
                    cy="173"
                    r="3"
                    fill="#3B82F6"
                    opacity="0.8"
                  />
                  <text
                    x="244"
                    y="177"
                    fontSize="9.5"
                    fill="#cbd5e1"
                    fontFamily="sans-serif"
                  >
                    Proactive telemetry alerts
                  </text>
                  <rect
                    x="268"
                    y="196"
                    width="92"
                    height="20"
                    rx="10"
                    fill="#3B82F6"
                    fillOpacity="0.18"
                    stroke="#3B82F6"
                    strokeWidth="0.8"
                  />
                  <text
                    x="314"
                    y="210"
                    fontSize="9"
                    fill="#60a5fa"
                    textAnchor="middle"
                    fontWeight="600"
                  >
                    Customer Service
                  </text>

                  {/* ---- Card 3: Marketing Agent (purple) ---- */}
                  <rect
                    x="426"
                    y="10"
                    width="192"
                    height="220"
                    rx="14"
                    fill="url(#cardGradPurple)"
                    stroke="#a855f7"
                    strokeWidth="1.2"
                    opacity="0.9"
                  />
                  <circle
                    cx="522"
                    cy="58"
                    r="30"
                    fill="#a855f7"
                    fillOpacity="0.18"
                  />
                  {/* Megaphone */}
                  <path
                    d="M504 56 L516 48 L516 68 L504 60 Z"
                    fill="none"
                    stroke="#c084fc"
                    strokeWidth="2"
                  />
                  <rect
                    x="504"
                    y="56"
                    width="12"
                    height="10"
                    rx="1"
                    fill="#a855f7"
                    fillOpacity="0.3"
                  />
                  <path
                    d="M516 50 Q530 48 534 58 Q530 68 516 66"
                    fill="none"
                    stroke="#c084fc"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M504 66 L504 74"
                    stroke="#c084fc"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <text
                    x="522"
                    y="106"
                    fontSize="13"
                    fontWeight="700"
                    fill="#c084fc"
                    textAnchor="middle"
                  >
                    Marketing Agent
                  </text>
                  <line
                    x1="446"
                    y1="116"
                    x2="598"
                    y2="116"
                    stroke="#a855f7"
                    strokeWidth="0.6"
                    opacity="0.4"
                  />
                  <circle
                    cx="444"
                    cy="131"
                    r="3"
                    fill="#a855f7"
                    opacity="0.8"
                  />
                  <text
                    x="452"
                    y="135"
                    fontSize="9.5"
                    fill="#cbd5e1"
                    fontFamily="sans-serif"
                  >
                    Campaign gen &amp; optimisation
                  </text>
                  <circle
                    cx="444"
                    cy="152"
                    r="3"
                    fill="#a855f7"
                    opacity="0.8"
                  />
                  <text
                    x="452"
                    y="156"
                    fontSize="9.5"
                    fill="#cbd5e1"
                    fontFamily="sans-serif"
                  >
                    Dynamic journey orchestration
                  </text>
                  <circle
                    cx="444"
                    cy="173"
                    r="3"
                    fill="#a855f7"
                    opacity="0.8"
                  />
                  <text
                    x="452"
                    y="177"
                    fontSize="9.5"
                    fill="#cbd5e1"
                    fontFamily="sans-serif"
                  >
                    Auto A/B test management
                  </text>
                  <rect
                    x="476"
                    y="196"
                    width="92"
                    height="20"
                    rx="10"
                    fill="#a855f7"
                    fillOpacity="0.18"
                    stroke="#a855f7"
                    strokeWidth="0.8"
                  />
                  <text
                    x="522"
                    y="210"
                    fontSize="9"
                    fill="#c084fc"
                    textAnchor="middle"
                    fontWeight="600"
                  >
                    Marketing
                  </text>

                  {/* ---- Card 4: Commerce Agent (green) ---- */}
                  <rect
                    x="634"
                    y="10"
                    width="192"
                    height="220"
                    rx="14"
                    fill="url(#cardGradGreen)"
                    stroke="#10b981"
                    strokeWidth="1.2"
                    opacity="0.9"
                  />
                  <circle
                    cx="730"
                    cy="58"
                    r="30"
                    fill="#10b981"
                    fillOpacity="0.18"
                  />
                  {/* Shopping cart */}
                  <path
                    d="M710 44 L714 44 L720 62 L742 62 L746 50 L716 50"
                    fill="none"
                    stroke="#34d399"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="722" cy="66" r="3" fill="#10b981" />
                  <circle cx="740" cy="66" r="3" fill="#10b981" />
                  <text
                    x="730"
                    y="106"
                    fontSize="13"
                    fontWeight="700"
                    fill="#34d399"
                    textAnchor="middle"
                  >
                    Commerce Agent
                  </text>
                  <line
                    x1="654"
                    y1="116"
                    x2="806"
                    y2="116"
                    stroke="#10b981"
                    strokeWidth="0.6"
                    opacity="0.4"
                  />
                  <circle
                    cx="652"
                    cy="131"
                    r="3"
                    fill="#10b981"
                    opacity="0.8"
                  />
                  <text
                    x="660"
                    y="135"
                    fontSize="9.5"
                    fill="#cbd5e1"
                    fontFamily="sans-serif"
                  >
                    Order exception handling
                  </text>
                  <circle
                    cx="652"
                    cy="152"
                    r="3"
                    fill="#10b981"
                    opacity="0.8"
                  />
                  <text
                    x="660"
                    y="156"
                    fontSize="9.5"
                    fill="#cbd5e1"
                    fontFamily="sans-serif"
                  >
                    Field engineer scheduling
                  </text>
                  <circle
                    cx="652"
                    cy="173"
                    r="3"
                    fill="#10b981"
                    opacity="0.8"
                  />
                  <text
                    x="660"
                    y="177"
                    fontSize="9.5"
                    fill="#cbd5e1"
                    fontFamily="sans-serif"
                  >
                    Real-time customer updates
                  </text>
                  <rect
                    x="684"
                    y="196"
                    width="92"
                    height="20"
                    rx="10"
                    fill="#10b981"
                    fillOpacity="0.18"
                    stroke="#10b981"
                    strokeWidth="0.8"
                  />
                  <text
                    x="730"
                    y="210"
                    fontSize="9"
                    fill="#34d399"
                    textAnchor="middle"
                    fontWeight="600"
                  >
                    Commerce &amp; Field
                  </text>

                  {/* ---- Card 5: HR Agent (orange) ---- */}
                  <rect
                    x="842"
                    y="10"
                    width="192"
                    height="220"
                    rx="14"
                    fill="url(#cardGradOrange)"
                    stroke="#f97316"
                    strokeWidth="1.2"
                    opacity="0.9"
                  />
                  <circle
                    cx="938"
                    cy="58"
                    r="30"
                    fill="#f97316"
                    fillOpacity="0.18"
                  />
                  {/* People / org-chart */}
                  <circle
                    cx="938"
                    cy="40"
                    r="8"
                    fill="none"
                    stroke="#fb923c"
                    strokeWidth="2"
                  />
                  <circle
                    cx="918"
                    cy="62"
                    r="6"
                    fill="none"
                    stroke="#fb923c"
                    strokeWidth="1.8"
                  />
                  <circle
                    cx="958"
                    cy="62"
                    r="6"
                    fill="none"
                    stroke="#fb923c"
                    strokeWidth="1.8"
                  />
                  <line
                    x1="938"
                    y1="48"
                    x2="938"
                    y2="56"
                    stroke="#fb923c"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="938"
                    y1="56"
                    x2="918"
                    y2="56"
                    stroke="#fb923c"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="938"
                    y1="56"
                    x2="958"
                    y2="56"
                    stroke="#fb923c"
                    strokeWidth="1.5"
                  />
                  <text
                    x="938"
                    y="106"
                    fontSize="13"
                    fontWeight="700"
                    fill="#fb923c"
                    textAnchor="middle"
                  >
                    HR Agent
                  </text>
                  <line
                    x1="862"
                    y1="116"
                    x2="1014"
                    y2="116"
                    stroke="#f97316"
                    strokeWidth="0.6"
                    opacity="0.4"
                  />
                  <circle
                    cx="860"
                    cy="131"
                    r="3"
                    fill="#f97316"
                    opacity="0.8"
                  />
                  <text
                    x="868"
                    y="135"
                    fontSize="9.5"
                    fill="#cbd5e1"
                    fontFamily="sans-serif"
                  >
                    End-to-end onboarding flows
                  </text>
                  <circle
                    cx="860"
                    cy="152"
                    r="3"
                    fill="#f97316"
                    opacity="0.8"
                  />
                  <text
                    x="868"
                    y="156"
                    fontSize="9.5"
                    fill="#cbd5e1"
                    fontFamily="sans-serif"
                  >
                    L1/L2 IT ticket resolution
                  </text>
                  <circle
                    cx="860"
                    cy="173"
                    r="3"
                    fill="#f97316"
                    opacity="0.8"
                  />
                  <text
                    x="868"
                    y="177"
                    fontSize="9.5"
                    fill="#cbd5e1"
                    fontFamily="sans-serif"
                  >
                    Zero extra headcount needed
                  </text>
                  <rect
                    x="892"
                    y="196"
                    width="92"
                    height="20"
                    rx="10"
                    fill="#f97316"
                    fillOpacity="0.18"
                    stroke="#f97316"
                    strokeWidth="0.8"
                  />
                  <text
                    x="938"
                    y="210"
                    fontSize="9"
                    fill="#fb923c"
                    textAnchor="middle"
                    fontWeight="600"
                  >
                    HR &amp; Operations
                  </text>
                </svg>
              </div>

              {/* Capability Matrix Table SVG */}
              <div className="w-full overflow-x-auto pb-2 mt-10">
                <svg
                  viewBox="0 0 860 280"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full min-w-[540px] max-w-4xl mx-auto block"
                  aria-label="Agent Capability Matrix"
                  role="img"
                >
                  <defs>
                    <linearGradient
                      id="tableHeaderGrad"
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="0"
                    >
                      <stop offset="0%" stopColor="#1e3a5f" />
                      <stop offset="100%" stopColor="#0f2a4a" />
                    </linearGradient>
                  </defs>
                  {/* Table background */}
                  <rect
                    x="0"
                    y="0"
                    width="860"
                    height="280"
                    rx="12"
                    fill="#0d1f38"
                    stroke="#1e3a5f"
                    strokeWidth="1"
                  />
                  {/* Header row */}
                  <rect
                    x="0"
                    y="0"
                    width="860"
                    height="44"
                    rx="12"
                    fill="url(#tableHeaderGrad)"
                  />
                  <rect
                    x="0"
                    y="32"
                    width="860"
                    height="12"
                    fill="url(#tableHeaderGrad)"
                  />
                  {/* Column headers */}
                  <text
                    x="130"
                    y="27"
                    fontSize="11"
                    fill="#94a3b8"
                    textAnchor="middle"
                    fontWeight="600"
                  >
                    Agent
                  </text>
                  <text
                    x="298"
                    y="27"
                    fontSize="10.5"
                    fill="#00d4ff"
                    textAnchor="middle"
                    fontWeight="600"
                  >
                    Autonomous Actions
                  </text>
                  <text
                    x="420"
                    y="27"
                    fontSize="10.5"
                    fill="#00d4ff"
                    textAnchor="middle"
                    fontWeight="600"
                  >
                    Multi-System Integ.
                  </text>
                  <text
                    x="542"
                    y="27"
                    fontSize="10.5"
                    fill="#00d4ff"
                    textAnchor="middle"
                    fontWeight="600"
                  >
                    Human Escalation
                  </text>
                  <text
                    x="664"
                    y="27"
                    fontSize="10.5"
                    fill="#00d4ff"
                    textAnchor="middle"
                    fontWeight="600"
                  >
                    24/7 Operation
                  </text>
                  <text
                    x="786"
                    y="27"
                    fontSize="10.5"
                    fill="#00d4ff"
                    textAnchor="middle"
                    fontWeight="600"
                  >
                    Audit Trail
                  </text>
                  {/* Vertical dividers */}
                  {[244, 366, 488, 610, 732].map((x) => (
                    <line
                      key={x}
                      x1={x}
                      y1="0"
                      x2={x}
                      y2="280"
                      stroke="#1e3a5f"
                      strokeWidth="0.8"
                    />
                  ))}
                  {/* Row data */}
                  {[
                    {
                      label: "Sales Agent",
                      color: "#f59e0b",
                      checks: [true, true, true, true, true],
                    },
                    {
                      label: "Service Agent",
                      color: "#3B82F6",
                      checks: [true, true, true, true, true],
                    },
                    {
                      label: "Marketing Agent",
                      color: "#a855f7",
                      checks: [true, true, false, true, true],
                    },
                    {
                      label: "Commerce Agent",
                      color: "#10b981",
                      checks: [true, true, true, true, true],
                    },
                    {
                      label: "HR Agent",
                      color: "#f97316",
                      checks: [true, true, false, true, true],
                    },
                  ].map((row, ri) => {
                    const y = 44 + ri * 47;
                    const isAlt = ri % 2 === 1;
                    const colXs = [298, 420, 542, 664, 786];
                    return (
                      <g key={row.label}>
                        <rect
                          x="0"
                          y={y}
                          width="860"
                          height="47"
                          fill={isAlt ? "#0a1628" : "#0d1f38"}
                          opacity="0.7"
                        />
                        {/* Row label dot */}
                        <circle
                          cx="24"
                          cy={y + 23}
                          r="5"
                          fill={row.color}
                          opacity="0.9"
                        />
                        <text
                          x="36"
                          y={y + 27}
                          fontSize="11"
                          fill="#e2e8f0"
                          fontWeight="600"
                          fontFamily="sans-serif"
                        >
                          {row.label}
                        </text>
                        {/* Capability cells */}
                        {row.checks.map((check, ci) => (
                          <g key={`check-${ri}-col${colXs[ci] ?? ci}`}>
                            {check ? (
                              <>
                                <circle
                                  cx={colXs[ci]}
                                  cy={y + 23}
                                  r="11"
                                  fill="#00d4ff"
                                  fillOpacity="0.18"
                                  stroke="#00d4ff"
                                  strokeWidth="1"
                                />
                                <text
                                  x={colXs[ci]}
                                  y={y + 27}
                                  fontSize="13"
                                  fill="#00d4ff"
                                  textAnchor="middle"
                                  fontWeight="700"
                                >
                                  ✓
                                </text>
                              </>
                            ) : (
                              <text
                                x={colXs[ci]}
                                y={y + 27}
                                fontSize="14"
                                fill="#475569"
                                textAnchor="middle"
                              >
                                –
                              </text>
                            )}
                          </g>
                        ))}
                        {/* Row bottom line */}
                        <line
                          x1="0"
                          y1={y + 47}
                          x2="860"
                          y2={y + 47}
                          stroke="#1e3a5f"
                          strokeWidth="0.6"
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Building Your Own */}
        <section className="py-20 bg-[#06111e]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Building Your Own
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-3xl mx-auto text-[#94a3b8] text-lg leading-relaxed">
                Beyond pre-built templates, Agentforce's Agent Builder lets
                teams create fully custom agents with familiar Salesforce tools.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {BUILD_TOOLS.map((tool, i) => (
                <div
                  key={tool.title}
                  data-ocid={`ooba.build.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-white/10 hover:bg-white/10 transition-all duration-300 group text-center"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className="flex justify-center mb-4">
                    <div className="p-3 rounded-xl bg-blue-500/15 text-[#00d4ff] group-hover:bg-blue-500/25 transition-colors">
                      {tool.icon}
                    </div>
                  </div>
                  <h3 className="font-bold text-white text-lg mb-2">
                    {tool.title}
                  </h3>
                  <p className="text-[#94a3b8] text-sm leading-relaxed">
                    {tool.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Build Process SVG Diagram */}
            <div className="animate-on-scroll is-visible mt-14">
              <h3 className="text-2xl font-extrabold text-white mb-6 text-center">
                Agent Assembly — 4 Building Blocks
              </h3>
              <div className="mx-auto mb-8 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <div className="w-full overflow-x-auto pb-2">
                <svg
                  viewBox="0 0 780 320"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full min-w-[480px] max-w-3xl mx-auto block"
                  aria-label="Agent Assembly Building Blocks"
                  role="img"
                >
                  <defs>
                    <linearGradient id="blockFlows" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#06b6d4" />
                      <stop offset="100%" stopColor="#0891b2" />
                    </linearGradient>
                    <linearGradient
                      id="blockPrompt"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#7c3aed" />
                    </linearGradient>
                    <linearGradient id="blockApex" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f59e0b" />
                      <stop offset="100%" stopColor="#d97706" />
                    </linearGradient>
                    <linearGradient id="blockData" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#059669" />
                    </linearGradient>
                    <linearGradient id="blockAgent" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#1e40af" />
                      <stop offset="100%" stopColor="#2563eb" />
                    </linearGradient>
                    <filter id="blockShadow">
                      <feDropShadow
                        dx="0"
                        dy="4"
                        stdDeviation="6"
                        floodColor="#000"
                        floodOpacity="0.4"
                      />
                    </filter>
                    <filter id="agentGlow">
                      <feGaussianBlur stdDeviation="4" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Arrows from blocks to agent */}
                  <path
                    d="M156 130 Q260 130 300 160"
                    fill="none"
                    stroke="#06b6d4"
                    strokeWidth="1.8"
                    strokeDasharray="6 3"
                    opacity="0.7"
                    markerEnd="url(#arrowBlue)"
                  />
                  <path
                    d="M156 185 Q260 185 300 190"
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="1.8"
                    strokeDasharray="6 3"
                    opacity="0.7"
                  />
                  <path
                    d="M156 240 Q260 240 300 220"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="1.8"
                    strokeDasharray="6 3"
                    opacity="0.7"
                  />
                  <path
                    d="M156 295 Q260 295 300 250"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="1.8"
                    strokeDasharray="6 3"
                    opacity="0.7"
                  />

                  {/* Block 1 — Flows (cyan) */}
                  <rect
                    x="10"
                    y="105"
                    width="146"
                    height="52"
                    rx="10"
                    fill="url(#blockFlows)"
                    filter="url(#blockShadow)"
                  />
                  {/* Flow icon: branching lines */}
                  <circle
                    cx="34"
                    cy="131"
                    r="7"
                    fill="white"
                    fillOpacity="0.2"
                  />
                  <path
                    d="M34 124 L34 118 M34 138 L34 144 M34 118 L46 112 M34 118 L46 124 M34 144 L46 138 M34 144 L46 150"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.9"
                  />
                  <text
                    x="52"
                    y="127"
                    fontSize="13"
                    fontWeight="700"
                    fill="white"
                  >
                    Flows
                  </text>
                  <text
                    x="52"
                    y="143"
                    fontSize="9.5"
                    fill="rgba(255,255,255,0.75)"
                    fontFamily="sans-serif"
                  >
                    Automate steps &amp; logic
                  </text>

                  {/* Block 2 — Prompt Templates (purple) */}
                  <rect
                    x="10"
                    y="163"
                    width="146"
                    height="52"
                    rx="10"
                    fill="url(#blockPrompt)"
                    filter="url(#blockShadow)"
                  />
                  <rect
                    x="24"
                    y="176"
                    width="22"
                    height="16"
                    rx="3"
                    fill="white"
                    fillOpacity="0.15"
                  />
                  <line
                    x1="27"
                    y1="181"
                    x2="43"
                    y2="181"
                    stroke="white"
                    strokeWidth="1.2"
                  />
                  <line
                    x1="27"
                    y1="185"
                    x2="40"
                    y2="185"
                    stroke="white"
                    strokeWidth="1.2"
                  />
                  <line
                    x1="27"
                    y1="189"
                    x2="43"
                    y2="189"
                    stroke="white"
                    strokeWidth="1.2"
                  />
                  <text
                    x="52"
                    y="185"
                    fontSize="13"
                    fontWeight="700"
                    fill="white"
                  >
                    Prompt Templates
                  </text>
                  <text
                    x="52"
                    y="201"
                    fontSize="9.5"
                    fill="rgba(255,255,255,0.75)"
                    fontFamily="sans-serif"
                  >
                    Natural language reasoning
                  </text>

                  {/* Block 3 — Apex (amber) */}
                  <rect
                    x="10"
                    y="221"
                    width="146"
                    height="52"
                    rx="10"
                    fill="url(#blockApex)"
                    filter="url(#blockShadow)"
                  />
                  {/* Code brackets icon */}
                  <text
                    x="24"
                    y="253"
                    fontSize="20"
                    fill="white"
                    opacity="0.85"
                    fontFamily="monospace"
                    fontWeight="700"
                  >
                    &lt;/&gt;
                  </text>
                  <text
                    x="52"
                    y="243"
                    fontSize="13"
                    fontWeight="700"
                    fill="white"
                  >
                    Apex Code
                  </text>
                  <text
                    x="52"
                    y="259"
                    fontSize="9.5"
                    fill="rgba(255,255,255,0.75)"
                    fontFamily="sans-serif"
                  >
                    Custom business logic
                  </text>

                  {/* Block 4 — Data Cloud (green) */}
                  <rect
                    x="10"
                    y="279"
                    width="146"
                    height="52"
                    rx="10"
                    fill="url(#blockData)"
                    filter="url(#blockShadow)"
                  />
                  {/* Cylinder / database icon */}
                  <ellipse
                    cx="34"
                    cy="299"
                    rx="11"
                    ry="4"
                    fill="white"
                    fillOpacity="0.2"
                  />
                  <rect
                    x="23"
                    y="299"
                    width="22"
                    height="16"
                    fill="white"
                    fillOpacity="0.12"
                  />
                  <ellipse
                    cx="34"
                    cy="315"
                    rx="11"
                    ry="4"
                    fill="white"
                    fillOpacity="0.2"
                  />
                  <text
                    x="52"
                    y="301"
                    fontSize="13"
                    fontWeight="700"
                    fill="white"
                  >
                    Data Cloud
                  </text>
                  <text
                    x="52"
                    y="317"
                    fontSize="9.5"
                    fill="rgba(255,255,255,0.75)"
                    fontFamily="sans-serif"
                  >
                    Unified real-time data
                  </text>

                  {/* Plus connectors */}
                  <text
                    x="165"
                    y="137"
                    fontSize="22"
                    fill="#64748b"
                    fontWeight="300"
                  >
                    +
                  </text>
                  <text
                    x="165"
                    y="195"
                    fontSize="22"
                    fill="#64748b"
                    fontWeight="300"
                  >
                    +
                  </text>
                  <text
                    x="165"
                    y="253"
                    fontSize="22"
                    fill="#64748b"
                    fontWeight="300"
                  >
                    +
                  </text>
                  <text
                    x="165"
                    y="311"
                    fontSize="22"
                    fill="#64748b"
                    fontWeight="300"
                  >
                    =
                  </text>

                  {/* Central Agent Output */}
                  <rect
                    x="300"
                    y="100"
                    width="200"
                    height="200"
                    rx="20"
                    fill="url(#blockAgent)"
                    filter="url(#agentGlow)"
                    stroke="#60a5fa"
                    strokeWidth="1.5"
                  />
                  {/* Robot/agent icon */}
                  <rect
                    x="356"
                    y="130"
                    width="88"
                    height="72"
                    rx="10"
                    fill="white"
                    fillOpacity="0.1"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeOpacity="0.4"
                  />
                  <rect
                    x="368"
                    y="120"
                    width="64"
                    height="16"
                    rx="8"
                    fill="white"
                    fillOpacity="0.15"
                  />
                  <circle
                    cx="385"
                    cy="158"
                    r="9"
                    fill="#00d4ff"
                    fillOpacity="0.4"
                  />
                  <circle
                    cx="415"
                    cy="158"
                    r="9"
                    fill="#00d4ff"
                    fillOpacity="0.4"
                  />
                  <circle cx="385" cy="158" r="4" fill="#00d4ff" />
                  <circle cx="415" cy="158" r="4" fill="#00d4ff" />
                  <rect
                    x="374"
                    y="172"
                    width="52"
                    height="4"
                    rx="2"
                    fill="white"
                    fillOpacity="0.3"
                  />
                  <rect
                    x="380"
                    y="182"
                    width="40"
                    height="3"
                    rx="1.5"
                    fill="white"
                    fillOpacity="0.2"
                  />
                  {/* Antenna */}
                  <line
                    x1="400"
                    y1="120"
                    x2="400"
                    y2="108"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="400" cy="106" r="4" fill="#00d4ff" />
                  <text
                    x="400"
                    y="225"
                    fontSize="15"
                    fontWeight="800"
                    fill="white"
                    textAnchor="middle"
                  >
                    AI Agent
                  </text>
                  <text
                    x="400"
                    y="242"
                    fontSize="10"
                    fill="#93c5fd"
                    textAnchor="middle"
                    fontFamily="sans-serif"
                  >
                    Powered by Agentforce
                  </text>
                  <text
                    x="400"
                    y="258"
                    fontSize="10"
                    fill="rgba(255,255,255,0.5)"
                    textAnchor="middle"
                    fontFamily="sans-serif"
                  >
                    Atlas Reasoning Engine
                  </text>

                  {/* Capability bubbles */}
                  {[
                    { x: 560, y: 128, label: "Plans", color: "#06b6d4" },
                    { x: 600, y: 170, label: "Acts", color: "#8b5cf6" },
                    { x: 580, y: 220, label: "Learns", color: "#10b981" },
                    { x: 540, y: 255, label: "Scales", color: "#f59e0b" },
                  ].map((bub) => (
                    <g key={bub.label}>
                      <circle
                        cx={bub.x}
                        cy={bub.y}
                        r="28"
                        fill={bub.color}
                        fillOpacity="0.15"
                        stroke={bub.color}
                        strokeWidth="1"
                      />
                      <text
                        x={bub.x}
                        y={bub.y + 5}
                        fontSize="12"
                        fontWeight="700"
                        fill={bub.color}
                        textAnchor="middle"
                      >
                        {bub.label}
                      </text>
                    </g>
                  ))}

                  {/* Connecting lines from agent to bubbles */}
                  <line
                    x1="500"
                    y1="160"
                    x2="532"
                    y2="140"
                    stroke="#64748b"
                    strokeWidth="1"
                    strokeDasharray="4 3"
                    opacity="0.5"
                  />
                  <line
                    x1="500"
                    y1="185"
                    x2="572"
                    y2="170"
                    stroke="#64748b"
                    strokeWidth="1"
                    strokeDasharray="4 3"
                    opacity="0.5"
                  />
                  <line
                    x1="500"
                    y1="210"
                    x2="552"
                    y2="220"
                    stroke="#64748b"
                    strokeWidth="1"
                    strokeDasharray="4 3"
                    opacity="0.5"
                  />
                  <line
                    x1="500"
                    y1="225"
                    x2="512"
                    y2="247"
                    stroke="#64748b"
                    strokeWidth="1"
                    strokeDasharray="4 3"
                    opacity="0.5"
                  />

                  {/* Right label */}
                  <text
                    x="660"
                    y="160"
                    fontSize="12"
                    fill="#64748b"
                    fontFamily="sans-serif"
                  >
                    Autonomous
                  </text>
                  <text
                    x="660"
                    y="176"
                    fontSize="12"
                    fill="#64748b"
                    fontFamily="sans-serif"
                  >
                    agent ready
                  </text>
                  <text
                    x="660"
                    y="192"
                    fontSize="12"
                    fill="#64748b"
                    fontFamily="sans-serif"
                  >
                    to deploy
                  </text>
                  <path
                    d="M650 175 L656 175"
                    stroke="#00d4ff"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
            </div>

            {/* Deployment Timeline SVG */}
            <div className="animate-on-scroll is-visible mt-16">
              <h3 className="text-2xl font-extrabold text-white mb-6 text-center">
                Typical Deployment Timeline
              </h3>
              <div className="mx-auto mb-8 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <div className="w-full overflow-x-auto pb-2">
                <svg
                  viewBox="0 0 820 180"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full min-w-[480px] max-w-3xl mx-auto block"
                  aria-label="Agent Deployment Timeline"
                  role="img"
                >
                  <defs>
                    <linearGradient
                      id="timelineGrad"
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="0"
                    >
                      <stop offset="0%" stopColor="#06b6d4" />
                      <stop offset="30%" stopColor="#3B82F6" />
                      <stop offset="60%" stopColor="#8b5cf6" />
                      <stop offset="80%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#f59e0b" />
                    </linearGradient>
                    <filter id="milestoneGlow">
                      <feGaussianBlur stdDeviation="3" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Background track */}
                  <rect
                    x="60"
                    y="86"
                    width="700"
                    height="8"
                    rx="4"
                    fill="#1e3a5f"
                  />
                  {/* Gradient progress bar */}
                  <rect
                    x="60"
                    y="86"
                    width="700"
                    height="8"
                    rx="4"
                    fill="url(#timelineGrad)"
                    opacity="0.85"
                  />

                  {/* Milestones */}
                  {[
                    {
                      x: 60,
                      label: "Week 1",
                      title: "Configure",
                      color: "#06b6d4",
                      desc: "Set up agent in Salesforce org",
                    },
                    {
                      x: 235,
                      label: "Week 2",
                      title: "Train",
                      color: "#3B82F6",
                      desc: "Define prompts & test actions",
                    },
                    {
                      x: 410,
                      label: "Week 3",
                      title: "Pilot",
                      color: "#8b5cf6",
                      desc: "Run live with select users",
                    },
                    {
                      x: 585,
                      label: "Week 4",
                      title: "Full Deploy",
                      color: "#10b981",
                      desc: "Organisation-wide rollout",
                    },
                    {
                      x: 760,
                      label: "Month 3",
                      title: "Optimise",
                      color: "#f59e0b",
                      desc: "Tune, expand & measure ROI",
                    },
                  ].map((ms, i) => {
                    const isAbove = i % 2 === 0;
                    return (
                      <g key={ms.title} filter="url(#milestoneGlow)">
                        {/* Connector line */}
                        <line
                          x1={ms.x}
                          y1={isAbove ? 86 : 94}
                          x2={ms.x}
                          y2={isAbove ? 64 : 116}
                          stroke={ms.color}
                          strokeWidth="1.5"
                          strokeDasharray="4 2"
                        />
                        {/* Milestone circle */}
                        <circle
                          cx={ms.x}
                          cy="90"
                          r="10"
                          fill={ms.color}
                          fillOpacity="0.25"
                          stroke={ms.color}
                          strokeWidth="2"
                        />
                        <circle cx={ms.x} cy="90" r="4" fill={ms.color} />
                        {/* Label above or below */}
                        {isAbove ? (
                          <>
                            <text
                              x={ms.x}
                              y="55"
                              fontSize="12"
                              fontWeight="700"
                              fill={ms.color}
                              textAnchor="middle"
                            >
                              {ms.title}
                            </text>
                            <text
                              x={ms.x}
                              y="39"
                              fontSize="9.5"
                              fill="#64748b"
                              textAnchor="middle"
                              fontFamily="sans-serif"
                            >
                              {ms.label}
                            </text>
                            <text
                              x={ms.x}
                              y="68"
                              fontSize="8.5"
                              fill="#94a3b8"
                              textAnchor="middle"
                              fontFamily="sans-serif"
                            >
                              {ms.desc}
                            </text>
                          </>
                        ) : (
                          <>
                            <text
                              x={ms.x}
                              y="132"
                              fontSize="9.5"
                              fill="#64748b"
                              textAnchor="middle"
                              fontFamily="sans-serif"
                            >
                              {ms.label}
                            </text>
                            <text
                              x={ms.x}
                              y="146"
                              fontSize="12"
                              fontWeight="700"
                              fill={ms.color}
                              textAnchor="middle"
                            >
                              {ms.title}
                            </text>
                            <text
                              x={ms.x}
                              y="160"
                              fontSize="8.5"
                              fill="#94a3b8"
                              textAnchor="middle"
                              fontFamily="sans-serif"
                            >
                              {ms.desc}
                            </text>
                          </>
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Enterprise Benefits */}
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Enterprise Benefits
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {BENEFITS.map((b, i) => (
                <div
                  key={b.title}
                  data-ocid={`ooba.benefit.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-white/10 hover:bg-white/10 transition-all duration-300"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#3B82F6] mb-2">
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

        {/* Technsquare Services */}
        <section className="py-20 bg-[#06111e]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Technsquare Out-of-Box Agent Services
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-2xl mx-auto text-[#94a3b8] text-lg">
                Accelerated deployment and customisation of pre-built Agentforce
                agents.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {TECHNSQUARE_SERVICES.map((svc, i) => (
                <div
                  key={svc.title}
                  data-ocid={`ooba.service.item.${i + 1}`}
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
                  <Bot className="h-10 w-10" />
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Ready to deploy your first Agentforce agent?
              </h2>
              <p className="text-[#94a3b8] text-lg mb-8 leading-relaxed">
                Technsquare can have your first out-of-box Agentforce agent live
                in 1–2 weeks — configured for your industry, integrated with
                your data, and delivering measurable ROI from day one.
              </p>
              <Link
                to="/consultation"
                data-ocid="ooba.cta_button"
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
