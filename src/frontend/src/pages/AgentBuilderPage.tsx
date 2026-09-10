import { Link } from "@tanstack/react-router";
import {
  Bot,
  Brain,
  ChevronRight,
  Code2,
  Cpu,
  GitBranch,
  Layers,
  MessageSquare,
  Settings,
  Shield,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import FlashOverlay from "../components/FlashOverlay";
import PageHero from "../components/PageHero";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const KEY_CAPABILITIES = [
  {
    icon: <Brain className="h-5 w-5" />,
    title: "Atlas Reasoning Engine Integration",
    description:
      "Every agent built in Agent Builder is powered by Salesforce's Atlas Reasoning Engine — enabling multi-step planning, real-time decision making, and autonomous self-correction.",
  },
  {
    icon: <Workflow className="h-5 w-5" />,
    title: "Visual Workflow Builder",
    description:
      "Drag-and-drop canvas to design agent logic flows. Define triggers, conditions, actions, and escalation paths without writing a single line of code.",
  },
  {
    icon: <MessageSquare className="h-5 w-5" />,
    title: "Natural Language Instructions",
    description:
      "Configure agent persona, tone, goals, and constraints in plain English. No prompt engineering expertise required — describe what you want the agent to do.",
  },
  {
    icon: <Code2 className="h-5 w-5" />,
    title: "Pre-Built Agent Templates",
    description:
      "50+ out-of-box agent templates for Sales SDR, Service Tier-1, HR Onboarding, and IT Helpdesk — deploy in hours, not months, with proven patterns.",
  },
  {
    icon: <Cpu className="h-5 w-5" />,
    title: "Multi-Channel Deployment",
    description:
      "Deploy agents across chat, email, voice, Slack, WhatsApp, and web simultaneously from a single build — one agent, every channel.",
  },
  {
    icon: <Shield className="h-5 w-5" />,
    title: "Governance Built-In",
    description:
      "Every agent action is governed by Salesforce's Trust Layer. Define what agents can and cannot do, approval gates for high-stakes actions, and complete audit trails.",
  },
];

const USE_CASES_EXPANDED = [
  {
    icon: <Zap className="h-5 w-5 text-yellow-300" />,
    iconBg: "bg-yellow-400/15",
    title: "Sales Automation",
    bullets: [
      "SDR agent researches prospects 24/7 and drafts personalised outreach",
      "Lead qualification agent scores and routes inbound leads in real time",
      "Deal coaching agent flags at-risk pipeline and suggests next best actions",
      "Contract renewal agent triggers retention workflows 90 days before expiry",
    ],
  },
  {
    icon: <Bot className="h-5 w-5 text-blue-300" />,
    iconBg: "bg-blue-400/15",
    title: "Customer Service Bots",
    bullets: [
      "Resolves 80%+ of routine tickets — password resets, order tracking, refunds",
      "Detects emotional signals and escalates to human agents with full context",
      "Proactive service agent monitors telemetry and reaches out before failures",
      "Operates across chat, email, and voice from a single agent configuration",
    ],
  },
  {
    icon: <Users className="h-5 w-5 text-green-300" />,
    iconBg: "bg-green-400/15",
    title: "HR Onboarding Agents",
    bullets: [
      "Guides new hires through the full onboarding journey across all HR systems",
      "Auto-provisions system access, sends welcome sequences, and collects docs",
      "Answers benefits, policy, and payroll questions without HR team involvement",
      "Integrates with Workday, SAP SuccessFactors, and ServiceNow out of the box",
    ],
  },
  {
    icon: <Settings className="h-5 w-5 text-purple-300" />,
    iconBg: "bg-purple-400/15",
    title: "IT Helpdesk Agents",
    bullets: [
      "Resolves Level 1/2 tickets — access provisioning, password resets, config changes",
      "Integrates with ServiceNow, Jira, and Active Directory natively via MuleSoft",
      "Routes complex issues to the right team with full diagnostic context",
      "Learns from ticket history to improve resolution accuracy over time",
    ],
  },
];

const BENEFITS = [
  {
    stat: "10×",
    title: "Faster Agent Deployment",
    description:
      "Low-code Agent Builder compresses agent development from months to days — enterprises deploy production agents within 2–4 weeks.",
  },
  {
    stat: "0 Code",
    title: "No-Code Accessibility",
    description:
      "Business analysts and operations managers build and modify agents without engineering support — removing the IT bottleneck from AI adoption.",
  },
  {
    stat: "50+",
    title: "Reusable Templates",
    description:
      "Pre-built agent templates across Sales, Service, HR, and IT functions dramatically reduce build time and ensure best-practice agent architectures.",
  },
  {
    stat: "100%",
    title: "Governance & Auditability",
    description:
      "Every agent action logged, auditable, and governed by enterprise data policies — unlike shadow AI tools operating outside IT governance.",
  },
  {
    stat: "80%",
    title: "Ticket Deflection Rate",
    description:
      "Service agents built in Agent Builder consistently deflect 60–80% of routine support interactions without human involvement.",
  },
  {
    stat: "24 / 7",
    title: "Always-On Operations",
    description:
      "Agents built on Agentforce never sleep, never take leave — running sales outreach, service resolution, and onboarding around the clock.",
  },
];

const TECHNSQUARE_IMPL = [
  {
    icon: <Brain className="h-5 w-5" />,
    title: "Agentforce Implementation",
    description:
      "End-to-end implementation from Agent Builder configuration to multi-channel deployment. We handle technical setup, integration wiring, and go-live testing.",
  },
  {
    icon: <Users className="h-5 w-5" />,
    title: "Training & Enablement",
    description:
      "Hands-on training for your business analysts and operations teams to build, modify, and govern agents independently after launch.",
  },
  {
    icon: <Code2 className="h-5 w-5" />,
    title: "Custom Agent Development",
    description:
      "Bespoke agent development for complex workflows that go beyond out-of-box templates — tailored to your industry, data model, and processes.",
  },
  {
    icon: <Settings className="h-5 w-5" />,
    title: "Managed Agent Operations",
    description:
      "Post-launch monitoring, performance tuning, and continuous optimisation of deployed agents — so your AI workforce keeps improving.",
  },
];

const FEATURES = [
  {
    icon: <MessageSquare className="h-5 w-5" />,
    title: "Natural Language Instructions",
    description:
      "Define agent behaviour using plain English — no coding required. Describe what the agent should do and Agentforce translates it into executable logic.",
  },
  {
    icon: <GitBranch className="h-5 w-5" />,
    title: "Visual Workflow Designer",
    description:
      "Drag-and-drop workflow canvas lets you connect actions, decisions, and triggers to build sophisticated multi-step agent workflows visually.",
  },
  {
    icon: <Layers className="h-5 w-5" />,
    title: "Pre-built Action Library",
    description:
      "300+ pre-built actions covering Salesforce objects, external APIs, data lookups, approvals, and notifications — ready to drop into any workflow.",
  },
  {
    icon: <Settings className="h-5 w-5" />,
    title: "Guardrails & Governance",
    description:
      "Define what agents can and cannot do. Set topic boundaries, approval thresholds, and escalation rules to keep agents operating within policy.",
  },
  {
    icon: <Cpu className="h-5 w-5" />,
    title: "Multi-Model AI Selection",
    description:
      "Choose the right AI model for each task — from Einstein's Atlas Reasoning Engine to third-party LLMs — optimising for cost, speed, and accuracy.",
  },
  {
    icon: <Workflow className="h-5 w-5" />,
    title: "Testing & Simulation",
    description:
      "Test agents in sandboxed environments before deployment. Simulate real conversations, edge cases, and exception paths to build confidence.",
  },
];

const USE_CASES = [
  {
    title: "Sales Prospecting Agent",
    description:
      "Research prospects, personalise outreach, follow up on stale leads, and book discovery calls — all without rep involvement.",
    outcome: "35% faster pipeline build",
  },
  {
    title: "Service Ticket Resolution Agent",
    description:
      "Resolve password resets, order tracking, refund requests, and account updates autonomously across chat, email, and voice.",
    outcome: "80% ticket deflection rate",
  },
  {
    title: "Contract Renewal Agent",
    description:
      "Identify renewal risk 90 days out, trigger personalised retention workflows, and escalate at-risk accounts to account managers.",
    outcome: "12% improvement in renewal rate",
  },
  {
    title: "Employee Onboarding Agent",
    description:
      "Guide new hires through onboarding steps, provision system access, assign training, and collect documentation automatically.",
    outcome: "60% faster time-to-productive",
  },
];

const TECHNSQUARE_SERVICES = [
  {
    icon: <Bot className="h-6 w-6" />,
    title: "Agent Builder Implementation",
    description:
      "End-to-end Agent Builder deployment — from use case discovery through agent design, testing, and production rollout for your Salesforce org.",
  },
  {
    icon: <Code2 className="h-6 w-6" />,
    title: "Custom Action Development",
    description:
      "Build custom Apex actions, Flow integrations, and external API connectors to extend agent capabilities beyond out-of-box functionality.",
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Agent Template Library",
    description:
      "Deploy Technsquare's pre-built agent templates for Healthcare, Telecom, Retail, and Financial Services — proven patterns that accelerate go-live.",
  },
];

export default function AgentBuilderPage() {
  useScrollAnimation();

  return (
    <div className="min-h-screen bg-[#0a1628]">
      <FlashOverlay />

      <PageHero
        imageSrc=""
        scene3DType="agent-builder"
        title="Agent Builder"
        subtitle="Salesforce's low-code/no-code platform to build, deploy, and manage custom AI agents using natural language instructions and visual workflows — no engineering expertise required."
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
              id="circuit-agent-builder"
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
          <rect width="100%" height="100%" fill="url(#circuit-agent-builder)" />
        </svg>
      </div>

      <div className="relative z-10">
        {/* What is Agent Builder */}
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                What is Agent Builder?
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-3xl mx-auto text-[#94a3b8] text-lg leading-relaxed">
                Agent Builder is Salesforce's{" "}
                <span className="text-[#00d4ff] font-semibold">
                  low-code / no-code tool
                </span>{" "}
                to build custom AI agents using natural language instructions
                and visual workflow configuration. Business teams define what
                agents do, who they serve, and how they behave — all within the
                secure Salesforce ecosystem, powered by the{" "}
                <span className="text-[#00d4ff] font-semibold">
                  Atlas Reasoning Engine
                </span>
                .
              </p>
            </div>

            {/* SVG 1: Agent Builder IDE Mockup */}
            <div className="animate-on-scroll is-visible mb-14 rounded-2xl overflow-hidden border border-white/5 shadow-2xl">
              <svg
                viewBox="0 0 900 480"
                width="100%"
                height="auto"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Agent Builder interface mockup"
                role="img"
              >
                {/* Background */}
                <rect width="900" height="480" fill="#0d1117" rx="12" />
                {/* Title bar */}
                <rect width="900" height="36" fill="#161b22" rx="12" />
                <rect x="0" y="24" width="900" height="12" fill="#161b22" />
                <circle cx="20" cy="18" r="6" fill="#ff5f57" />
                <circle cx="38" cy="18" r="6" fill="#febc2e" />
                <circle cx="56" cy="18" r="6" fill="#28c840" />
                <text
                  x="420"
                  y="23"
                  textAnchor="middle"
                  fill="#8b949e"
                  fontSize="11"
                  fontFamily="monospace"
                >
                  Agent Builder — Salesforce Agentforce
                </text>
                {/* Left panel */}
                <rect x="0" y="36" width="200" height="444" fill="#0d1117" />
                <rect x="0" y="36" width="200" height="444" fill="#13161c" />
                <text
                  x="16"
                  y="60"
                  fill="#8b949e"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  COMPONENTS
                </text>
                {[
                  { y: 84, label: "📋 Agent Instructions", color: "#58a6ff" },
                  { y: 108, label: "🎯 Topics", color: "#3fb950" },
                  { y: 132, label: "⚡ Actions", color: "#ffa657" },
                  { y: 156, label: "🤖 Atlas Reasoning", color: "#bc8cff" },
                  { y: 180, label: "🔗 MuleSoft Flows", color: "#58a6ff" },
                  { y: 204, label: "💬 Channels", color: "#3fb950" },
                  { y: 228, label: "🛡️ Guardrails", color: "#f85149" },
                  { y: 252, label: "📊 Data Sources", color: "#ffa657" },
                  { y: 276, label: "🧪 Test Suite", color: "#58a6ff" },
                ].map((item) => (
                  <g key={item.y}>
                    <rect
                      x="8"
                      y={item.y - 14}
                      width="184"
                      height="22"
                      rx="4"
                      fill="#1c2128"
                    />
                    <text
                      x="16"
                      y={item.y}
                      fill={item.color}
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      {item.label}
                    </text>
                  </g>
                ))}
                <line
                  x1="200"
                  y1="36"
                  x2="200"
                  y2="480"
                  stroke="#21262d"
                  strokeWidth="1"
                />
                {/* Right panel */}
                <rect x="700" y="36" width="200" height="444" fill="#13161c" />
                <text
                  x="716"
                  y="60"
                  fill="#8b949e"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  PROPERTIES
                </text>
                <text
                  x="716"
                  y="84"
                  fill="#58a6ff"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  Node: Reasoning Step
                </text>
                <rect x="710" y="92" width="174" height="1" fill="#21262d" />
                {[
                  { label: "Name", value: "Qualify Lead", y: 108 },
                  { label: "Model", value: "Atlas Engine", y: 128 },
                  { label: "Timeout", value: "30s", y: 148 },
                  { label: "Retries", value: "3", y: 168 },
                ].map((prop) => (
                  <g key={prop.label}>
                    <text
                      x="716"
                      y={prop.y}
                      fill="#8b949e"
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      {prop.label}
                    </text>
                    <rect
                      x="710"
                      y={prop.y + 4}
                      width="174"
                      height="16"
                      rx="3"
                      fill="#1c2128"
                    />
                    <text
                      x="716"
                      y={prop.y + 15}
                      fill="#e6edf3"
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      {prop.value}
                    </text>
                  </g>
                ))}
                <text
                  x="716"
                  y="210"
                  fill="#8b949e"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  Instructions
                </text>
                <rect
                  x="710"
                  y="216"
                  width="174"
                  height="60"
                  rx="3"
                  fill="#1c2128"
                />
                <text
                  x="716"
                  y="230"
                  fill="#e6edf3"
                  fontSize="8"
                  fontFamily="monospace"
                >
                  Research the prospect
                </text>
                <text
                  x="716"
                  y="244"
                  fill="#e6edf3"
                  fontSize="8"
                  fontFamily="monospace"
                >
                  and determine if they
                </text>
                <text
                  x="716"
                  y="258"
                  fill="#e6edf3"
                  fontSize="8"
                  fontFamily="monospace"
                >
                  meet qualification...
                </text>
                <line
                  x1="700"
                  y1="36"
                  x2="700"
                  y2="480"
                  stroke="#21262d"
                  strokeWidth="1"
                />
                {/* Canvas area */}
                <rect x="200" y="36" width="500" height="444" fill="#0d1117" />
                {/* Grid dots */}
                {Array.from({ length: 10 }).map((_, row) =>
                  Array.from({ length: 14 }).map((_, col) => (
                    <circle
                      key={`dot-${220 + col * 34}-${56 + row * 42}`}
                      cx={220 + col * 34}
                      cy={56 + row * 42}
                      r="1"
                      fill="#21262d"
                    />
                  )),
                )}
                {/* Workflow nodes */}
                {/* Trigger node */}
                <rect
                  x="224"
                  y="180"
                  width="110"
                  height="52"
                  rx="8"
                  fill="#1c2128"
                  stroke="#3fb950"
                  strokeWidth="2"
                />
                <rect
                  x="224"
                  y="180"
                  width="110"
                  height="18"
                  rx="6"
                  fill="#3fb950"
                  opacity="0.2"
                />
                <rect
                  x="224"
                  y="192"
                  width="110"
                  height="6"
                  rx="3"
                  fill="#3fb950"
                  opacity="0.2"
                />
                <text
                  x="248"
                  y="194"
                  fill="#3fb950"
                  fontSize="9"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  ⚡ TRIGGER
                </text>
                <text
                  x="248"
                  y="210"
                  fill="#e6edf3"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  New Lead Created
                </text>
                <text
                  x="248"
                  y="224"
                  fill="#8b949e"
                  fontSize="8"
                  fontFamily="monospace"
                >
                  Salesforce CRM
                </text>
                {/* Arrow 1 */}
                <line
                  x1="334"
                  y1="206"
                  x2="374"
                  y2="206"
                  stroke="#00d4ff"
                  strokeWidth="2"
                  markerEnd="url(#arrow)"
                />
                <text
                  x="342"
                  y="200"
                  fill="#00d4ff"
                  fontSize="7"
                  fontFamily="monospace"
                >
                  on_create
                </text>
                {/* Reasoning node */}
                <rect
                  x="374"
                  y="180"
                  width="120"
                  height="52"
                  rx="8"
                  fill="#1c2128"
                  stroke="#bc8cff"
                  strokeWidth="2"
                />
                <text
                  x="398"
                  y="194"
                  fill="#bc8cff"
                  fontSize="9"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  🧠 REASONING
                </text>
                <text
                  x="398"
                  y="210"
                  fill="#e6edf3"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  Qualify Lead
                </text>
                <text
                  x="398"
                  y="224"
                  fill="#8b949e"
                  fontSize="8"
                  fontFamily="monospace"
                >
                  Atlas Engine
                </text>
                {/* Arrow 2 */}
                <line
                  x1="494"
                  y1="206"
                  x2="534"
                  y2="206"
                  stroke="#00d4ff"
                  strokeWidth="2"
                  markerEnd="url(#arrow)"
                />
                <text
                  x="502"
                  y="200"
                  fill="#00d4ff"
                  fontSize="7"
                  fontFamily="monospace"
                >
                  qualified
                </text>
                {/* Action node */}
                <rect
                  x="534"
                  y="180"
                  width="110"
                  height="52"
                  rx="8"
                  fill="#1c2128"
                  stroke="#ffa657"
                  strokeWidth="2"
                />
                <text
                  x="556"
                  y="194"
                  fill="#ffa657"
                  fontSize="9"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  ⚙️ ACTION
                </text>
                <text
                  x="556"
                  y="210"
                  fill="#e6edf3"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  Draft Outreach
                </text>
                <text
                  x="556"
                  y="224"
                  fill="#8b949e"
                  fontSize="8"
                  fontFamily="monospace"
                >
                  Email + Slack
                </text>
                {/* Arrow 3 */}
                <line
                  x1="644"
                  y1="206"
                  x2="668"
                  y2="206"
                  stroke="#00d4ff"
                  strokeWidth="2"
                  markerEnd="url(#arrow)"
                />
                {/* Response node */}
                <rect
                  x="534"
                  y="290"
                  width="110"
                  height="52"
                  rx="8"
                  fill="#1c2128"
                  stroke="#58a6ff"
                  strokeWidth="2"
                />
                <text
                  x="556"
                  y="304"
                  fill="#58a6ff"
                  fontSize="9"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  💬 RESPONSE
                </text>
                <text
                  x="556"
                  y="320"
                  fill="#e6edf3"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  Send Message
                </text>
                <text
                  x="556"
                  y="334"
                  fill="#8b949e"
                  fontSize="8"
                  fontFamily="monospace"
                >
                  Multi-channel
                </text>
                {/* Vertical connector */}
                <line
                  x1="589"
                  y1="232"
                  x2="589"
                  y2="290"
                  stroke="#00d4ff"
                  strokeWidth="2"
                  markerEnd="url(#arrow)"
                />
                <text
                  x="594"
                  y="265"
                  fill="#00d4ff"
                  fontSize="7"
                  fontFamily="monospace"
                >
                  send
                </text>
                {/* Not qualified branch */}
                <line
                  x1="434"
                  y1="232"
                  x2="434"
                  y2="340"
                  stroke="#f85149"
                  strokeWidth="1.5"
                  strokeDasharray="4,3"
                />
                <line
                  x1="434"
                  y1="340"
                  x2="554"
                  y2="340"
                  stroke="#f85149"
                  strokeWidth="1.5"
                  strokeDasharray="4,3"
                  markerEnd="url(#arrow-red)"
                />
                <text
                  x="360"
                  y="295"
                  fill="#f85149"
                  fontSize="7"
                  fontFamily="monospace"
                >
                  not_qualified
                </text>
                <rect
                  x="224"
                  y="310"
                  width="110"
                  height="42"
                  rx="8"
                  fill="#1c2128"
                  stroke="#f85149"
                  strokeWidth="1.5"
                  strokeDasharray="4,2"
                />
                <text
                  x="248"
                  y="328"
                  fill="#f85149"
                  fontSize="9"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  ↗ ESCALATE
                </text>
                <text
                  x="248"
                  y="344"
                  fill="#8b949e"
                  fontSize="8"
                  fontFamily="monospace"
                >
                  Human Rep
                </text>
                {/* Toolbar */}
                <rect x="200" y="36" width="500" height="26" fill="#161b22" />
                {[
                  "Select",
                  "Connect",
                  "Zoom",
                  "Undo",
                  "Redo",
                  "Test",
                  "Deploy",
                ].map((tool, idx) => (
                  <g key={tool}>
                    <rect
                      x={210 + idx * 65}
                      y="41"
                      width="54"
                      height="16"
                      rx="3"
                      fill={tool === "Deploy" ? "#238636" : "#21262d"}
                    />
                    <text
                      x={237 + idx * 65}
                      y="53"
                      textAnchor="middle"
                      fill={tool === "Deploy" ? "#3fb950" : "#8b949e"}
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      {tool}
                    </text>
                  </g>
                ))}
                {/* Arrow markers */}
                <defs>
                  <marker
                    id="arrow"
                    markerWidth="8"
                    markerHeight="8"
                    refX="6"
                    refY="3"
                    orient="auto"
                  >
                    <path d="M0,0 L0,6 L8,3 z" fill="#00d4ff" />
                  </marker>
                  <marker
                    id="arrow-red"
                    markerWidth="8"
                    markerHeight="8"
                    refX="6"
                    refY="3"
                    orient="auto"
                  >
                    <path d="M0,0 L0,6 L8,3 z" fill="#f85149" />
                  </marker>
                </defs>
                {/* Status bar */}
                <rect x="0" y="456" width="900" height="24" fill="#161b22" />
                <text
                  x="16"
                  y="472"
                  fill="#3fb950"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  ● Agent: Sales Prospecting SDR
                </text>
                <text
                  x="280"
                  y="472"
                  fill="#8b949e"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  4 nodes · 3 connections · Ready to test
                </text>
                <text
                  x="680"
                  y="472"
                  fill="#58a6ff"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  Agentforce • Production Org
                </text>
              </svg>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
              {[
                { stat: "2–4 wks", label: "Time to Production Agent" },
                { stat: "80%", label: "Ticket Deflection Rate" },
                { stat: "50+", label: "Pre-built Templates" },
                { stat: "0", label: "Lines of Code Required" },
              ].map((item, i) => (
                <div
                  key={item.label}
                  data-ocid={`agent-builder.stat.item.${i + 1}`}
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

            {/* SVG 2: Agent Building Process Flow */}
            <div className="animate-on-scroll is-visible mb-10 rounded-2xl overflow-hidden border border-white/5 bg-white/5 backdrop-blur-sm p-2">
              <svg
                viewBox="0 0 860 130"
                width="100%"
                height="auto"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Agent building process steps"
                role="img"
              >
                {/* Labels */}
                {[
                  {
                    x: 80,
                    step: "01",
                    icon: "🎯",
                    label: "Define Goal",
                    sublabel: "Identify use case",
                    active: true,
                  },
                  {
                    x: 230,
                    step: "02",
                    icon: "📄",
                    label: "Set Instructions",
                    sublabel: "Natural language config",
                    active: false,
                  },
                  {
                    x: 380,
                    step: "03",
                    icon: "⚙️",
                    label: "Add Actions",
                    sublabel: "Connect Flows & APIs",
                    active: false,
                  },
                  {
                    x: 530,
                    step: "04",
                    icon: "🗄️",
                    label: "Connect Data",
                    sublabel: "Data Cloud + CRM",
                    active: false,
                  },
                  {
                    x: 680,
                    step: "05",
                    icon: "🚀",
                    label: "Test & Deploy",
                    sublabel: "Sandbox → Production",
                    active: false,
                  },
                ].map((s) => (
                  <g key={s.step}>
                    {/* Connector line (not for last) */}
                    {s.x < 680 && (
                      <>
                        <line
                          x1={s.x + 42}
                          y1="48"
                          x2={s.x + 108}
                          y2="48"
                          stroke={s.active ? "#00d4ff" : "#2a3a52"}
                          strokeWidth="2"
                          strokeDasharray={s.active ? "0" : "5,3"}
                        />
                        <polygon
                          points={`${s.x + 114},44 ${s.x + 122},48 ${s.x + 114},52`}
                          fill={s.active ? "#00d4ff" : "#2a3a52"}
                        />
                      </>
                    )}
                    {/* Circle */}
                    <circle
                      cx={s.x}
                      cy="48"
                      r="36"
                      fill={s.active ? "#00d4ff" : "#1c2a3e"}
                      stroke={s.active ? "#00d4ff" : "#2a4a6b"}
                      strokeWidth="2"
                      opacity={s.active ? 1 : 0.85}
                    />
                    {s.active && (
                      <circle
                        cx={s.x}
                        cy="48"
                        r="42"
                        fill="none"
                        stroke="#00d4ff"
                        strokeWidth="1"
                        opacity="0.3"
                      />
                    )}
                    {/* Step number */}
                    <text
                      x={s.x}
                      y="38"
                      textAnchor="middle"
                      fill={s.active ? "#003d55" : "#8b949e"}
                      fontSize="9"
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      {s.step}
                    </text>
                    {/* Icon */}
                    <text x={s.x} y="58" textAnchor="middle" fontSize="18">
                      {s.icon}
                    </text>
                    {/* Label */}
                    <text
                      x={s.x}
                      y="100"
                      textAnchor="middle"
                      fill={s.active ? "#00d4ff" : "#e6edf3"}
                      fontSize="11"
                      fontFamily="sans-serif"
                      fontWeight="bold"
                    >
                      {s.label}
                    </text>
                    <text
                      x={s.x}
                      y="116"
                      textAnchor="middle"
                      fill="#8b949e"
                      fontSize="9"
                      fontFamily="sans-serif"
                    >
                      {s.sublabel}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {KEY_CAPABILITIES.map((cap, i) => (
                <div
                  key={cap.title}
                  data-ocid={`agent-builder.capability.item.${i + 1}`}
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

        {/* Use Cases */}
        <section className="py-20 bg-[#06111e]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Use Cases
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-2xl mx-auto text-[#94a3b8] text-lg">
                Real enterprise deployments across Sales, Service, HR, and IT —
                built with Agent Builder.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {USE_CASES_EXPANDED.map((uc, i) => (
                <div
                  key={uc.title}
                  data-ocid={`agent-builder.usecase.item.${i + 1}`}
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

        {/* Enterprise Benefits */}
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Enterprise Benefits
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {BENEFITS.map((b, i) => (
                <div
                  key={b.title}
                  data-ocid={`agent-builder.benefit.item.${i + 1}`}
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

        {/* How Technsquare Helps */}
        <section className="py-20 bg-[#06111e]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                How Technsquare Helps
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-2xl mx-auto text-[#94a3b8] text-lg">
                From first agent to full enterprise deployment — Technsquare
                delivers end-to-end Agentforce expertise.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {TECHNSQUARE_IMPL.map((svc, i) => (
                <div
                  key={svc.title}
                  data-ocid={`agent-builder.technsquare-service.item.${i + 1}`}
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

        {/* Agent Builder Features */}
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Agent Builder Features
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-2xl mx-auto text-[#94a3b8] text-lg">
                Everything you need to build, test, govern, and deploy
                production-grade AI agents — all in one platform.
              </p>
            </div>

            {/* SVG 3: Feature Grid Visual */}
            <div className="animate-on-scroll is-visible mb-10 rounded-2xl overflow-hidden border border-white/5 bg-white/5 backdrop-blur-sm p-4">
              <svg
                viewBox="0 0 720 320"
                width="100%"
                height="auto"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Agent Builder feature grid overview"
                role="img"
              >
                {/* 2 rows × 3 cols grid */}
                {[
                  {
                    col: 0,
                    row: 0,
                    icon: "💬",
                    label: "Natural Language",
                    sub: "Instructions",
                    color: "#58a6ff",
                    bg: "#0d2040",
                  },
                  {
                    col: 1,
                    row: 0,
                    icon: "📦",
                    label: "Pre-built",
                    sub: "Templates",
                    color: "#3fb950",
                    bg: "#0a1f10",
                  },
                  {
                    col: 2,
                    row: 0,
                    icon: "🖱️",
                    label: "Drag-and-Drop",
                    sub: "Flows",
                    color: "#ffa657",
                    bg: "#1f1500",
                  },
                  {
                    col: 0,
                    row: 1,
                    icon: "🧪",
                    label: "Built-in",
                    sub: "Testing",
                    color: "#bc8cff",
                    bg: "#160d2e",
                  },
                  {
                    col: 1,
                    row: 1,
                    icon: "🔀",
                    label: "Version",
                    sub: "Control",
                    color: "#ff7b72",
                    bg: "#200a0a",
                  },
                  {
                    col: 2,
                    row: 1,
                    icon: "🚀",
                    label: "One-Click",
                    sub: "Deploy",
                    color: "#00d4ff",
                    bg: "#001a20",
                  },
                ].map((feat) => {
                  const x = 20 + feat.col * 230;
                  const y = 20 + feat.row * 140;
                  return (
                    <g key={`${feat.col}-${feat.row}`}>
                      <rect
                        x={x}
                        y={y}
                        width="210"
                        height="120"
                        rx="12"
                        fill={feat.bg}
                        stroke={feat.color}
                        strokeWidth="1.5"
                        opacity="0.9"
                      />
                      {/* Glow accent */}
                      <rect
                        x={x}
                        y={y}
                        width="210"
                        height="4"
                        rx="2"
                        fill={feat.color}
                        opacity="0.6"
                      />
                      {/* Icon circle */}
                      <circle
                        cx={x + 40}
                        cy={y + 44}
                        r="24"
                        fill={feat.color}
                        opacity="0.15"
                      />
                      <text
                        x={x + 40}
                        y={y + 52}
                        textAnchor="middle"
                        fontSize="22"
                      >
                        {feat.icon}
                      </text>
                      {/* Labels */}
                      <text
                        x={x + 76}
                        y={y + 40}
                        fill={feat.color}
                        fontSize="14"
                        fontFamily="sans-serif"
                        fontWeight="bold"
                      >
                        {feat.label}
                      </text>
                      <text
                        x={x + 76}
                        y={y + 58}
                        fill="#e6edf3"
                        fontSize="14"
                        fontFamily="sans-serif"
                        fontWeight="bold"
                      >
                        {feat.sub}
                      </text>
                      {/* Decorative dots */}
                      <circle
                        cx={x + 185}
                        cy={y + 96}
                        r="3"
                        fill={feat.color}
                        opacity="0.4"
                      />
                      <circle
                        cx={x + 197}
                        cy={y + 96}
                        r="2"
                        fill={feat.color}
                        opacity="0.25"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {FEATURES.map((feat, i) => (
                <div
                  key={feat.title}
                  data-ocid={`agent-builder.feature.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-white/10 hover:bg-white/10 transition-all duration-300 group"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-blue-500/15 text-[#00d4ff] group-hover:bg-blue-500/25 transition-colors">
                      {feat.icon}
                    </div>
                    <h3 className="font-bold text-white text-lg">
                      {feat.title}
                    </h3>
                  </div>
                  <p className="text-[#94a3b8] text-sm leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quick-Start Use Cases */}
        <section className="py-20 bg-[#06111e]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Quick-Start Use Cases
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-2xl mx-auto text-[#94a3b8] text-lg">
                Proven agent patterns with measurable outcomes — ready to deploy
                in days.
              </p>
            </div>

            {/* SVG 4: Deployment Timeline */}
            <div className="animate-on-scroll is-visible mb-10 rounded-2xl overflow-hidden border border-white/5 bg-white/5 backdrop-blur-sm px-4 py-6">
              <svg
                viewBox="0 0 860 160"
                width="100%"
                height="auto"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Agent deployment timeline from Day 1 to Day 30"
                role="img"
              >
                {/* Timeline track */}
                <line
                  x1="80"
                  y1="70"
                  x2="780"
                  y2="70"
                  stroke="#1e3a5f"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                {/* Progress fill */}
                <line
                  x1="80"
                  y1="70"
                  x2="380"
                  y2="70"
                  stroke="url(#prog-grad)"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient
                    id="prog-grad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#3fb950" />
                    <stop offset="100%" stopColor="#00d4ff" />
                  </linearGradient>
                </defs>
                {[
                  {
                    x: 80,
                    day: "Day 1",
                    icon: "⚙️",
                    label: "Configure",
                    sub: "Set up agent\ngoals & instructions",
                    done: true,
                  },
                  {
                    x: 270,
                    day: "Day 3",
                    icon: "🧪",
                    label: "Test",
                    sub: "Sandbox testing\n& edge cases",
                    done: true,
                  },
                  {
                    x: 460,
                    day: "Day 7",
                    icon: "🚀",
                    label: "Deploy",
                    sub: "Production rollout\n& monitoring",
                    done: false,
                  },
                  {
                    x: 650,
                    day: "Day 14",
                    icon: "📊",
                    label: "Measure",
                    sub: "Track deflection\nrate & outcomes",
                    done: false,
                  },
                  {
                    x: 780,
                    day: "Day 30",
                    icon: "✨",
                    label: "Optimize",
                    sub: "Tune, expand\n& add new agents",
                    done: false,
                  },
                ].map((m) => (
                  <g key={m.day}>
                    {/* Vertical connector */}
                    <line
                      x1={m.x}
                      y1="70"
                      x2={m.x}
                      y2={m.done ? 36 : 104}
                      stroke={m.done ? "#00d4ff" : "#1e3a5f"}
                      strokeWidth="1.5"
                      strokeDasharray={m.done ? "0" : "3,2"}
                    />
                    {/* Milestone circle */}
                    <circle
                      cx={m.x}
                      cy="70"
                      r="18"
                      fill={m.done ? "#00d4ff" : "#0d1f35"}
                      stroke={m.done ? "#00d4ff" : "#2a4a6b"}
                      strokeWidth="2"
                    />
                    {m.done && (
                      <circle
                        cx={m.x}
                        cy="70"
                        r="24"
                        fill="none"
                        stroke="#00d4ff"
                        strokeWidth="1"
                        opacity="0.3"
                      />
                    )}
                    <text x={m.x} y="76" textAnchor="middle" fontSize="14">
                      {m.icon}
                    </text>
                    {/* Day badge */}
                    <rect
                      x={m.x - 22}
                      y={m.done ? 10 : 92}
                      width="44"
                      height="16"
                      rx="8"
                      fill={m.done ? "#00d4ff" : "#1e3a5f"}
                    />
                    <text
                      x={m.x}
                      y={m.done ? 22 : 104}
                      textAnchor="middle"
                      fill={m.done ? "#003d55" : "#8b949e"}
                      fontSize="9"
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      {m.day}
                    </text>
                    {/* Label */}
                    <text
                      x={m.x}
                      y={m.done ? 38 : 124}
                      textAnchor="middle"
                      fill={m.done ? "#e6edf3" : "#8b949e"}
                      fontSize="11"
                      fontFamily="sans-serif"
                      fontWeight="bold"
                    >
                      {m.label}
                    </text>
                    {/* Sub lines */}
                    {m.sub.split("\n").map((line, li) => (
                      <text
                        key={`sub-${line.trim().slice(0, 20)}`}
                        x={m.x}
                        y={(m.done ? 52 : 138) + li * 12}
                        textAnchor="middle"
                        fill="#586372"
                        fontSize="8"
                        fontFamily="sans-serif"
                      >
                        {line}
                      </text>
                    ))}
                  </g>
                ))}
                {/* Legend */}
                <circle cx="640" cy="145" r="5" fill="#00d4ff" />
                <text
                  x="650"
                  y="149"
                  fill="#8b949e"
                  fontSize="9"
                  fontFamily="sans-serif"
                >
                  Completed
                </text>
                <circle
                  cx="720"
                  cy="145"
                  r="5"
                  fill="#1e3a5f"
                  stroke="#2a4a6b"
                  strokeWidth="1.5"
                />
                <text
                  x="730"
                  y="149"
                  fill="#8b949e"
                  fontSize="9"
                  fontFamily="sans-serif"
                >
                  Upcoming
                </text>
              </svg>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {USE_CASES.map((uc, i) => (
                <div
                  key={uc.title}
                  data-ocid={`agent-builder.quickstart.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-white/10 hover:bg-white/10 transition-all duration-300"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <h3 className="font-bold text-white text-lg mb-2">
                    {uc.title}
                  </h3>
                  <p className="text-[#94a3b8] text-sm leading-relaxed mb-4">
                    {uc.description}
                  </p>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-500/15 border border-white/5">
                    <Zap className="h-3.5 w-3.5 text-[#00d4ff]" />
                    <span className="text-[#00d4ff] text-xs font-semibold">
                      {uc.outcome}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technsquare Services */}
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Technsquare Agent Builder Services
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-2xl mx-auto text-[#94a3b8] text-lg">
                Accelerated deployment packages to get your first Agentforce
                agent live fast.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {TECHNSQUARE_SERVICES.map((svc, i) => (
                <div
                  key={svc.title}
                  data-ocid={`agent-builder.service.item.${i + 1}`}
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
                Ready to Build Your First Agent?
              </h2>
              <p className="text-[#94a3b8] text-lg mb-8 leading-relaxed">
                Technsquare's Agentforce experts can have your first
                production-ready AI agent live in 2–4 weeks. Start with a
                discovery call to map your highest-value use case.
              </p>
              <Link
                to="/consultation"
                data-ocid="agent-builder.cta_button"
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
