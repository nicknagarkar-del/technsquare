import { Link } from "@tanstack/react-router";
import {
  Bell,
  Bot,
  ChevronRight,
  FileText,
  Globe,
  Hash,
  Layers,
  Lock,
  MessageSquare,
  Search,
  Shield,
  Slack,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import FlashOverlay from "../components/FlashOverlay";
import PageHero from "../components/PageHero";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const KEY_STATS = [
  {
    stat: "1 Platform",
    label: "Work with colleagues, agents, and data in one place",
  },
  {
    stat: "3 Pre-Built Skills",
    label: "Create canvases, send DMs, look up users — out of the box",
  },
  {
    stat: "0 App Switching",
    label: "Complete Salesforce tasks without leaving Slack",
  },
  {
    stat: "Enterprise Grade",
    label: "Einstein Trust Layer + Slack security standards",
  },
];

const SLACK_ACTIONS = [
  {
    icon: <FileText className="h-5 w-5" />,
    title: "Create & Update Canvases",
    description:
      "Agentforce can create new Slack canvases or update existing ones with summaries, meeting notes, project briefs, and CRM data.",
  },
  {
    icon: <MessageSquare className="h-5 w-5" />,
    title: "Send Direct Messages",
    description:
      "Agents automatically send targeted DMs to the right team members with context, updates, and action items.",
  },
  {
    icon: <Users className="h-5 w-5" />,
    title: "Look Up Users",
    description:
      "Agents identify and surface the right Slack user for any task — routing, escalation, or information retrieval — without human lookup.",
  },
];

const ENTERPRISE_SEARCH = [
  {
    icon: <Search className="h-5 w-5" />,
    title: "DM & Channel Search",
    description:
      "Searches across all permissioned direct messages and public channels for relevant context.",
  },
  {
    icon: <FileText className="h-5 w-5" />,
    title: "Canvas Intelligence",
    description:
      "Reads Slack canvases containing meeting notes, project plans, and documentation.",
  },
  {
    icon: <Lock className="h-5 w-5" />,
    title: "Permission-Aware",
    description:
      "Only accesses data the user is authorised to see, respecting workspace permissions.",
  },
  {
    icon: <Zap className="h-5 w-5" />,
    title: "Real-Time Context",
    description:
      "Combines Slack conversational data with live Salesforce CRM data for complete situational awareness.",
  },
];

const AGENTIC_OS_USE_CASES = [
  {
    icon: <Layers className="h-5 w-5 text-emerald-300" />,
    iconBg: "bg-emerald-400/15",
    title: "Opportunity Management",
    bullets: [
      "Update deal stages, log call notes, and set next steps — all triggered from a Slack message",
      "Auto-sync opportunity changes back to Salesforce CRM in real time",
      "Notify account teams instantly when deals progress or stall",
    ],
  },
  {
    icon: <Search className="h-5 w-5 text-blue-300" />,
    iconBg: "bg-blue-400/15",
    title: "Account Research",
    bullets: [
      "Ask Slackbot to research a prospect and receive a full company brief drawn from CRM + web data",
      "Surface news, financials, and competitive intelligence inside the thread",
      "Share research summaries with the sales team in one click",
    ],
  },
  {
    icon: <Workflow className="h-5 w-5 text-purple-300" />,
    iconBg: "bg-purple-400/15",
    title: "Case Routing",
    bullets: [
      "Route complex support cases to the right team or specialist agent based on Slack conversation context",
      "Auto-create cases with full conversation history attached",
      "Escalate high-priority issues with recommended resolution steps",
    ],
  },
  {
    icon: <Bell className="h-5 w-5 text-cyan-300" />,
    iconBg: "bg-cyan-400/15",
    title: "CRM Update Suggestions",
    bullets: [
      "Agentforce proactively suggests CRM updates based on what was said in meetings captured in Slack",
      "One-click approval to apply suggested changes to records",
      "Reduce manual data entry and keep CRM data fresh automatically",
    ],
  },
];

const SECURITY_TRUST = [
  {
    icon: <Shield className="h-5 w-5" />,
    title: "Einstein Trust Layer",
    description:
      "All AI interactions governed by Salesforce's enterprise trust framework — no data leaves without authorisation.",
  },
  {
    icon: <Lock className="h-5 w-5" />,
    title: "Data Masking",
    description:
      "Sensitive customer data is masked before being sent to LLMs, preventing exposure.",
  },
  {
    icon: <Globe className="h-5 w-5" />,
    title: "Zero Data Retention",
    description:
      "AI providers do not retain Salesforce data used in agent interactions.",
  },
  {
    icon: <Users className="h-5 w-5" />,
    title: "Admin-Controlled Access",
    description:
      "Workspace owners and admins control which channels, users, and data agents can access.",
  },
];

const BENEFITS = [
  {
    stat: "80% Faster",
    title: "Response Time Improvement",
    description:
      "When agents handle routine Slack-based requests, teams see dramatically faster response times.",
  },
  {
    stat: "Zero Context Switching",
    title: "No App Hopping",
    description:
      "Teams complete CRM tasks without leaving Slack, reducing friction and errors.",
  },
  {
    stat: "24/7 Coverage",
    title: "Always-On Agents",
    description:
      "Agentforce agents in Slack respond to requests at any hour, in any timezone.",
  },
  {
    stat: "Unified Workspace",
    title: "One Thread for Everything",
    description:
      "Colleagues, AI agents, and live enterprise data all accessible from a single Slack thread.",
  },
];

const TECHNSQUARE_SERVICES = [
  {
    icon: <Slack className="h-6 w-6" />,
    title: "Agentforce + Slack Setup",
    description:
      "End-to-end configuration of Agentforce agents within your Slack workspace and Salesforce org.",
  },
  {
    icon: <Bot className="h-6 w-6" />,
    title: "Custom Slack Skills",
    description:
      "Building additional Slack agent skills beyond the 3 out-of-box templates for your specific workflows.",
  },
  {
    icon: <Search className="h-6 w-6" />,
    title: "Enterprise Search Configuration",
    description:
      "Setting up Slack Enterprise Search with correct permission scopes and data access policies.",
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Governance & Monitoring",
    description:
      "Ongoing management of agent permissions, audit logs, and Trust Layer compliance for Slack integrations.",
  },
];

export default function SlackIntegrationPage() {
  useScrollAnimation();

  return (
    <div className="min-h-screen bg-[#0a1628]">
      <FlashOverlay />

      <PageHero
        imageSrc=""
        scene3DType="slack"
        title="Slack Integration"
        subtitle="Where Work Happens — Agentforce Agents Native in Slack"
        description="Slack and Agentforce are natural companions — both offer a conversational interface for finding information and accessing automations. Think of Slack as the one place where you can work with colleagues, agents, and data simultaneously. Combining Slack and Agentforce helps teams work faster and easier."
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
              id="circuit-slack"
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
          <rect width="100%" height="100%" fill="url(#circuit-slack)" />
        </svg>
      </div>

      <div className="relative z-10">
        {/* Overview + Key Stats */}
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Overview
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-3xl mx-auto text-[#94a3b8] text-lg leading-relaxed">
                Slack and Agentforce together create the{" "}
                <span className="text-[#00d4ff] font-semibold">
                  agentic operating system for modern enterprise work
                </span>
                . Agentforce agents operate natively inside Slack conversations
                and workflows, enabling users to update opportunities, research
                accounts, route complex cases, or trigger cross-functional
                workflows — all through conversation, without opening a single
                Salesforce application.
              </p>
            </div>

            {/* Agentic OS Workflow Diagram */}
            <div className="animate-on-scroll is-visible mb-14 rounded-2xl overflow-hidden border border-white/5 bg-white/5 backdrop-blur-sm">
              <svg
                viewBox="0 0 900 500"
                width="100%"
                height="500"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Slack + Agentforce workflow diagram"
                role="img"
              >
                {/* Background */}
                <rect width="900" height="500" fill="#07101f" />

                {/* ── Slack sidebar ── */}
                <rect x="0" y="0" width="190" height="500" fill="#3F0E40" />
                {/* Workspace name */}
                <text
                  x="16"
                  y="30"
                  fill="#fff"
                  fontSize="13"
                  fontWeight="bold"
                  fontFamily="sans-serif"
                >
                  Technsquare
                </text>
                <text
                  x="16"
                  y="48"
                  fill="#c9a9ca"
                  fontSize="11"
                  fontFamily="sans-serif"
                >
                  ● Online
                </text>
                {/* Channel list */}
                <text
                  x="16"
                  y="80"
                  fill="#a07fa2"
                  fontSize="10"
                  fontFamily="sans-serif"
                  fontWeight="600"
                >
                  CHANNELS
                </text>
                {/* Active channel */}
                <rect
                  x="8"
                  y="88"
                  width="174"
                  height="24"
                  rx="4"
                  fill="#1164A3"
                />
                <text
                  x="18"
                  y="104"
                  fill="#fff"
                  fontSize="12"
                  fontFamily="sans-serif"
                >
                  # sales-team
                </text>
                <text
                  x="18"
                  y="128"
                  fill="#c9a9ca"
                  fontSize="12"
                  fontFamily="sans-serif"
                >
                  # customer-service
                </text>
                <text
                  x="18"
                  y="150"
                  fill="#c9a9ca"
                  fontSize="12"
                  fontFamily="sans-serif"
                >
                  # marketing-ops
                </text>
                <text
                  x="18"
                  y="172"
                  fill="#c9a9ca"
                  fontSize="12"
                  fontFamily="sans-serif"
                >
                  # engineering
                </text>
                {/* DMs */}
                <text
                  x="16"
                  y="205"
                  fill="#a07fa2"
                  fontSize="10"
                  fontFamily="sans-serif"
                  fontWeight="600"
                >
                  DIRECT MESSAGES
                </text>
                <circle cx="26" cy="222" r="7" fill="#4CAF50" />
                <text
                  x="38"
                  y="226"
                  fill="#c9a9ca"
                  fontSize="12"
                  fontFamily="sans-serif"
                >
                  Agentforce Bot
                </text>
                <circle cx="26" cy="248" r="7" fill="#9c9" />
                <text
                  x="38"
                  y="252"
                  fill="#c9a9ca"
                  fontSize="12"
                  fontFamily="sans-serif"
                >
                  Slackbot
                </text>

                {/* ── Chat area ── */}
                <rect x="190" y="0" width="510" height="500" fill="#1a1d21" />
                {/* Header */}
                <rect x="190" y="0" width="510" height="50" fill="#222529" />
                <text
                  x="206"
                  y="20"
                  fill="#d1d2d3"
                  fontSize="13"
                  fontFamily="sans-serif"
                  fontWeight="700"
                >
                  # sales-team
                </text>
                <text
                  x="206"
                  y="38"
                  fill="#868686"
                  fontSize="11"
                  fontFamily="sans-serif"
                >
                  Agentforce active · 12 members
                </text>

                {/* Message 1 — user */}
                <circle cx="218" cy="86" r="16" fill="#1164A3" />
                <text
                  x="213"
                  y="91"
                  fill="#fff"
                  fontSize="12"
                  fontFamily="sans-serif"
                  fontWeight="bold"
                >
                  NK
                </text>
                <text
                  x="242"
                  y="80"
                  fill="#d1d2d3"
                  fontSize="12"
                  fontFamily="sans-serif"
                  fontWeight="600"
                >
                  Nick Kumar
                </text>
                <text
                  x="242"
                  y="96"
                  fill="#a0a0a0"
                  fontSize="10"
                  fontFamily="sans-serif"
                >
                  Today at 10:24 AM
                </text>
                {/* User bubble */}
                <rect
                  x="242"
                  y="105"
                  width="310"
                  height="36"
                  rx="8"
                  fill="#2a2e34"
                />
                <text
                  x="256"
                  y="127"
                  fill="#d1d2d3"
                  fontSize="12"
                  fontFamily="sans-serif"
                >
                  Update opportunity for Acme Corp to Closed Won
                </text>

                {/* Arrow down */}
                <line
                  x1="400"
                  y1="148"
                  x2="400"
                  y2="168"
                  stroke="#00d4ff"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                <polygon points="394,168 406,168 400,178" fill="#00d4ff" />

                {/* Message 2 — Agentforce */}
                <circle cx="218" cy="206" r="16" fill="#4CAF50" />
                <text
                  x="210"
                  y="211"
                  fill="#fff"
                  fontSize="10"
                  fontFamily="sans-serif"
                  fontWeight="bold"
                >
                  AF
                </text>
                <text
                  x="242"
                  y="200"
                  fill="#4CAF50"
                  fontSize="12"
                  fontFamily="sans-serif"
                  fontWeight="600"
                >
                  Agentforce Bot
                </text>
                <text
                  x="312"
                  y="200"
                  fill="#868686"
                  fontSize="10"
                  fontFamily="sans-serif"
                >
                  APP
                </text>
                <rect
                  x="308"
                  y="190"
                  width="28"
                  height="14"
                  rx="3"
                  fill="#2ea040"
                  opacity="0.4"
                />
                <text
                  x="242"
                  y="215"
                  fill="#a0a0a0"
                  fontSize="10"
                  fontFamily="sans-serif"
                >
                  Today at 10:24 AM
                </text>
                {/* Agent bubble */}
                <rect
                  x="242"
                  y="224"
                  width="380"
                  height="56"
                  rx="8"
                  fill="#1e2a1e"
                  stroke="#4CAF50"
                  strokeWidth="1"
                />
                <text
                  x="256"
                  y="245"
                  fill="#d1d2d3"
                  fontSize="12"
                  fontFamily="sans-serif"
                >
                  ✅ Done! Opportunity "Acme Corp Enterprise Deal"
                </text>
                <text
                  x="256"
                  y="263"
                  fill="#d1d2d3"
                  fontSize="12"
                  fontFamily="sans-serif"
                >
                  updated to{" "}
                  <tspan fill="#4CAF50" fontWeight="bold">
                    Closed Won
                  </tspan>{" "}
                  in Salesforce CRM.
                </text>

                {/* Message 3 — Slackbot suggestion */}
                <circle cx="218" cy="318" r="16" fill="#ECB22E" />
                <text
                  x="210"
                  y="323"
                  fill="#fff"
                  fontSize="10"
                  fontFamily="sans-serif"
                  fontWeight="bold"
                >
                  SB
                </text>
                <text
                  x="242"
                  y="312"
                  fill="#ECB22E"
                  fontSize="12"
                  fontFamily="sans-serif"
                  fontWeight="600"
                >
                  Slackbot
                </text>
                <text
                  x="242"
                  y="327"
                  fill="#a0a0a0"
                  fontSize="10"
                  fontFamily="sans-serif"
                >
                  Today at 10:25 AM
                </text>
                <rect
                  x="242"
                  y="336"
                  width="340"
                  height="38"
                  rx="8"
                  fill="#2a2510"
                  stroke="#ECB22E"
                  strokeWidth="1"
                />
                <text
                  x="256"
                  y="358"
                  fill="#d1d2d3"
                  fontSize="12"
                  fontFamily="sans-serif"
                >
                  💡 Suggest updating next follow-up date to Dec 15?
                </text>

                {/* ── Flow arrows on right panel ── */}
                <rect x="700" y="0" width="200" height="500" fill="#0d1825" />
                <text
                  x="720"
                  y="28"
                  fill="#00d4ff"
                  fontSize="12"
                  fontFamily="sans-serif"
                  fontWeight="700"
                >
                  DATA FLOW
                </text>

                {/* Slack node */}
                <rect
                  x="720"
                  y="50"
                  width="130"
                  height="36"
                  rx="8"
                  fill="#4A154B"
                />
                <text
                  x="785"
                  y="72"
                  fill="#fff"
                  fontSize="12"
                  fontFamily="sans-serif"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  Slack Message
                </text>

                {/* Arrow 1 */}
                <line
                  x1="785"
                  y1="86"
                  x2="785"
                  y2="116"
                  stroke="#00d4ff"
                  strokeWidth="1.5"
                />
                <polygon points="780,116 790,116 785,124" fill="#00d4ff" />

                {/* Agentforce node */}
                <rect
                  x="720"
                  y="124"
                  width="130"
                  height="36"
                  rx="8"
                  fill="#164040"
                  stroke="#00d4ff"
                  strokeWidth="1"
                />
                <text
                  x="785"
                  y="146"
                  fill="#00d4ff"
                  fontSize="12"
                  fontFamily="sans-serif"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  Agentforce
                </text>

                {/* Arrow 2 */}
                <line
                  x1="785"
                  y1="160"
                  x2="785"
                  y2="190"
                  stroke="#3B82F6"
                  strokeWidth="1.5"
                />
                <polygon points="780,190 790,190 785,198" fill="#3B82F6" />

                {/* Salesforce node */}
                <rect
                  x="720"
                  y="198"
                  width="130"
                  height="36"
                  rx="8"
                  fill="#0f2040"
                  stroke="#3B82F6"
                  strokeWidth="1"
                />
                <text
                  x="785"
                  y="220"
                  fill="#3B82F6"
                  fontSize="12"
                  fontFamily="sans-serif"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  Salesforce CRM
                </text>

                {/* Arrow 3 */}
                <line
                  x1="785"
                  y1="234"
                  x2="785"
                  y2="264"
                  stroke="#4CAF50"
                  strokeWidth="1.5"
                />
                <polygon points="780,264 790,264 785,272" fill="#4CAF50" />

                {/* Response node */}
                <rect
                  x="720"
                  y="272"
                  width="130"
                  height="36"
                  rx="8"
                  fill="#0d2010"
                  stroke="#4CAF50"
                  strokeWidth="1"
                />
                <text
                  x="785"
                  y="294"
                  fill="#4CAF50"
                  fontSize="12"
                  fontFamily="sans-serif"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  Response
                </text>

                {/* Return arrow */}
                <line
                  x1="785"
                  y1="308"
                  x2="785"
                  y2="338"
                  stroke="#ECB22E"
                  strokeWidth="1.5"
                />
                <polygon points="780,338 790,338 785,346" fill="#ECB22E" />

                {/* Slack confirmation */}
                <rect
                  x="720"
                  y="346"
                  width="130"
                  height="36"
                  rx="8"
                  fill="#2a1a00"
                  stroke="#ECB22E"
                  strokeWidth="1"
                />
                <text
                  x="785"
                  y="368"
                  fill="#ECB22E"
                  fontSize="12"
                  fontFamily="sans-serif"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  Back to Slack
                </text>

                {/* Bottom legend */}
                <text
                  x="200"
                  y="492"
                  fill="#4a6082"
                  fontSize="10"
                  fontFamily="sans-serif"
                >
                  Slack + Agentforce Agentic OS — Real-time CRM actions via
                  conversation
                </text>
              </svg>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
              {KEY_STATS.map((item, i) => (
                <div
                  key={item.stat}
                  data-ocid={`slack.stat.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-5 text-center"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#3B82F6] mb-1">
                    {item.stat}
                  </div>
                  <div className="text-[#94a3b8] text-sm">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Slack Actions */}
        <section className="py-20 bg-[#06111e]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Slack Actions
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-2xl mx-auto text-[#94a3b8] text-lg">
                Three pre-built Slack skills are available out of the box.
              </p>
            </div>
            {/* Slack Actions Visual Cards SVG */}
            <div className="animate-on-scroll is-visible mb-10 flex flex-col md:flex-row gap-6 justify-center">
              {/* Canvas Card */}
              <div className="flex-1 min-w-0">
                <svg
                  viewBox="0 0 280 160"
                  width="100%"
                  height="160"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="Create & Update Canvases action"
                  role="img"
                >
                  <rect
                    width="280"
                    height="160"
                    rx="14"
                    fill="#0d1f35"
                    stroke="#3B82F6"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="20"
                    y="20"
                    width="60"
                    height="60"
                    rx="10"
                    fill="#1a3a6a"
                  />
                  {/* Document icon */}
                  <rect
                    x="32"
                    y="30"
                    width="36"
                    height="44"
                    rx="3"
                    fill="#3B82F6"
                    opacity="0.7"
                  />
                  <rect
                    x="36"
                    y="40"
                    width="28"
                    height="3"
                    rx="1"
                    fill="#fff"
                  />
                  <rect
                    x="36"
                    y="48"
                    width="20"
                    height="3"
                    rx="1"
                    fill="#fff"
                  />
                  <rect
                    x="36"
                    y="56"
                    width="24"
                    height="3"
                    rx="1"
                    fill="#fff"
                  />
                  <rect
                    x="36"
                    y="64"
                    width="16"
                    height="3"
                    rx="1"
                    fill="#fff"
                  />
                  <text
                    x="96"
                    y="44"
                    fill="#fff"
                    fontSize="14"
                    fontFamily="sans-serif"
                    fontWeight="700"
                  >
                    Create &amp;
                  </text>
                  <text
                    x="96"
                    y="62"
                    fill="#fff"
                    fontSize="14"
                    fontFamily="sans-serif"
                    fontWeight="700"
                  >
                    Update Canvases
                  </text>
                  <text
                    x="20"
                    y="105"
                    fill="#94a3b8"
                    fontSize="11"
                    fontFamily="sans-serif"
                  >
                    Auto-generate meeting notes,
                  </text>
                  <text
                    x="20"
                    y="120"
                    fill="#94a3b8"
                    fontSize="11"
                    fontFamily="sans-serif"
                  >
                    project briefs &amp; CRM summaries.
                  </text>
                  <rect
                    x="20"
                    y="138"
                    width="80"
                    height="14"
                    rx="7"
                    fill="#1164A3"
                    opacity="0.6"
                  />
                  <text
                    x="60"
                    y="149"
                    fill="#00d4ff"
                    fontSize="10"
                    fontFamily="sans-serif"
                    textAnchor="middle"
                  >
                    Pre-built Skill
                  </text>
                </svg>
              </div>
              {/* DM Card */}
              <div className="flex-1 min-w-0">
                <svg
                  viewBox="0 0 280 160"
                  width="100%"
                  height="160"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="Send Direct Messages action"
                  role="img"
                >
                  <rect
                    width="280"
                    height="160"
                    rx="14"
                    fill="#0d1f35"
                    stroke="#06B6D4"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="20"
                    y="20"
                    width="60"
                    height="60"
                    rx="10"
                    fill="#0a3040"
                  />
                  {/* Chat bubble icon */}
                  <rect
                    x="28"
                    y="28"
                    width="44"
                    height="34"
                    rx="6"
                    fill="#06B6D4"
                    opacity="0.7"
                  />
                  <rect
                    x="34"
                    y="36"
                    width="32"
                    height="3"
                    rx="1"
                    fill="#fff"
                  />
                  <rect
                    x="34"
                    y="44"
                    width="24"
                    height="3"
                    rx="1"
                    fill="#fff"
                  />
                  <polygon
                    points="32,62 42,55 32,55"
                    fill="#06B6D4"
                    opacity="0.7"
                  />
                  <text
                    x="96"
                    y="44"
                    fill="#fff"
                    fontSize="14"
                    fontFamily="sans-serif"
                    fontWeight="700"
                  >
                    Send Direct
                  </text>
                  <text
                    x="96"
                    y="62"
                    fill="#fff"
                    fontSize="14"
                    fontFamily="sans-serif"
                    fontWeight="700"
                  >
                    Messages
                  </text>
                  <text
                    x="20"
                    y="105"
                    fill="#94a3b8"
                    fontSize="11"
                    fontFamily="sans-serif"
                  >
                    Deliver targeted updates &amp; action
                  </text>
                  <text
                    x="20"
                    y="120"
                    fill="#94a3b8"
                    fontSize="11"
                    fontFamily="sans-serif"
                  >
                    items to the right people, instantly.
                  </text>
                  <rect
                    x="20"
                    y="138"
                    width="80"
                    height="14"
                    rx="7"
                    fill="#0a3040"
                    opacity="0.8"
                  />
                  <text
                    x="60"
                    y="149"
                    fill="#06B6D4"
                    fontSize="10"
                    fontFamily="sans-serif"
                    textAnchor="middle"
                  >
                    Pre-built Skill
                  </text>
                </svg>
              </div>
              {/* Lookup Card */}
              <div className="flex-1 min-w-0">
                <svg
                  viewBox="0 0 280 160"
                  width="100%"
                  height="160"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="Look Up Users action"
                  role="img"
                >
                  <rect
                    width="280"
                    height="160"
                    rx="14"
                    fill="#0d1f35"
                    stroke="#a855f7"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="20"
                    y="20"
                    width="60"
                    height="60"
                    rx="10"
                    fill="#2a1040"
                  />
                  {/* Person + search icon */}
                  <circle cx="44" cy="38" r="10" fill="#a855f7" opacity="0.7" />
                  <rect
                    x="32"
                    y="50"
                    width="24"
                    height="14"
                    rx="4"
                    fill="#a855f7"
                    opacity="0.5"
                  />
                  <circle
                    cx="64"
                    cy="62"
                    r="8"
                    fill="none"
                    stroke="#a855f7"
                    strokeWidth="2"
                    opacity="0.9"
                  />
                  <line
                    x1="70"
                    y1="68"
                    x2="76"
                    y2="74"
                    stroke="#a855f7"
                    strokeWidth="2"
                  />
                  <text
                    x="96"
                    y="44"
                    fill="#fff"
                    fontSize="14"
                    fontFamily="sans-serif"
                    fontWeight="700"
                  >
                    Look Up
                  </text>
                  <text
                    x="96"
                    y="62"
                    fill="#fff"
                    fontSize="14"
                    fontFamily="sans-serif"
                    fontWeight="700"
                  >
                    Users
                  </text>
                  <text
                    x="20"
                    y="105"
                    fill="#94a3b8"
                    fontSize="11"
                    fontFamily="sans-serif"
                  >
                    Identify the right person for routing,
                  </text>
                  <text
                    x="20"
                    y="120"
                    fill="#94a3b8"
                    fontSize="11"
                    fontFamily="sans-serif"
                  >
                    escalation or information retrieval.
                  </text>
                  <rect
                    x="20"
                    y="138"
                    width="80"
                    height="14"
                    rx="7"
                    fill="#2a1040"
                    opacity="0.8"
                  />
                  <text
                    x="60"
                    y="149"
                    fill="#a855f7"
                    fontSize="10"
                    fontFamily="sans-serif"
                    textAnchor="middle"
                  >
                    Pre-built Skill
                  </text>
                </svg>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SLACK_ACTIONS.map((action, i) => (
                <div
                  key={action.title}
                  data-ocid={`slack.action.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-white/10 hover:bg-white/10 transition-all duration-300 group"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-blue-500/15 text-[#00d4ff] group-hover:bg-blue-500/25 transition-colors">
                      {action.icon}
                    </div>
                    <h3 className="font-bold text-white text-lg">
                      {action.title}
                    </h3>
                  </div>
                  <p className="text-[#94a3b8] text-sm leading-relaxed">
                    {action.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Enterprise Search */}
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Enterprise Search
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-3xl mx-auto text-[#94a3b8] text-lg leading-relaxed">
                With Slack Enterprise Search, Agentforce can draw from
                conversational data across DMs, channels, and canvases —
                enhancing the relevancy of responses and actions by drawing from
                public and permissioned information in Slack.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {ENTERPRISE_SEARCH.map((cap, i) => (
                <div
                  key={cap.title}
                  data-ocid={`slack.search.item.${i + 1}`}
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

        {/* Agentic OS Vision */}
        <section className="py-20 bg-[#06111e]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Agentic OS Vision
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-3xl mx-auto text-[#94a3b8] text-lg leading-relaxed">
                Through Slackbot, Agentforce creates a true agentic operating
                system. Slackbot draws on both Salesforce data and Slack
                conversation history to assign leads to specialised agents and
                proactively suggest CRM updates based on meeting discussions.
              </p>
            </div>
            {/* Agentic OS Ecosystem Spoke Diagram */}
            <div className="animate-on-scroll is-visible mb-12 flex justify-center">
              <svg
                viewBox="0 0 700 380"
                width="100%"
                height="380"
                style={{ maxWidth: 700 }}
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Agentic OS connected ecosystem diagram with Slack at center"
                role="img"
              >
                <rect width="700" height="380" fill="#07101f" rx="16" />

                {/* Title */}
                <text
                  x="350"
                  y="28"
                  fill="#fff"
                  fontSize="14"
                  fontFamily="sans-serif"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  Agentic OS — Connected Ecosystem
                </text>

                {/* Central Slack hub */}
                <circle
                  cx="350"
                  cy="200"
                  r="52"
                  fill="#4A154B"
                  stroke="#ECB22E"
                  strokeWidth="2"
                />
                <text
                  x="350"
                  y="194"
                  fill="#fff"
                  fontSize="14"
                  fontFamily="sans-serif"
                  fontWeight="800"
                  textAnchor="middle"
                >
                  Slack
                </text>
                <text
                  x="350"
                  y="212"
                  fill="#ECB22E"
                  fontSize="11"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                >
                  Agentic OS
                </text>

                {/* ── Spoke 1: Salesforce CRM (top-left) ── */}
                <line
                  x1="308"
                  y1="162"
                  x2="192"
                  y2="90"
                  stroke="#3B82F6"
                  strokeWidth="1.5"
                  strokeDasharray="5 3"
                />
                <circle
                  cx="170"
                  cy="78"
                  r="38"
                  fill="#0f2040"
                  stroke="#3B82F6"
                  strokeWidth="1.5"
                />
                <text
                  x="170"
                  y="73"
                  fill="#60a5fa"
                  fontSize="11"
                  fontFamily="sans-serif"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  Salesforce
                </text>
                <text
                  x="170"
                  y="89"
                  fill="#60a5fa"
                  fontSize="10"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                >
                  CRM
                </text>

                {/* ── Spoke 2: Agentforce (top-right) ── */}
                <line
                  x1="392"
                  y1="162"
                  x2="508"
                  y2="90"
                  stroke="#4CAF50"
                  strokeWidth="1.5"
                  strokeDasharray="5 3"
                />
                <circle
                  cx="530"
                  cy="78"
                  r="38"
                  fill="#0d2010"
                  stroke="#4CAF50"
                  strokeWidth="1.5"
                />
                <text
                  x="530"
                  y="73"
                  fill="#86efac"
                  fontSize="11"
                  fontFamily="sans-serif"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  Agent
                </text>
                <text
                  x="530"
                  y="89"
                  fill="#86efac"
                  fontSize="10"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                >
                  force
                </text>

                {/* ── Spoke 3: CRM Data / Data Cloud (left) ── */}
                <line
                  x1="298"
                  y1="200"
                  x2="155"
                  y2="200"
                  stroke="#06B6D4"
                  strokeWidth="1.5"
                  strokeDasharray="5 3"
                />
                <circle
                  cx="120"
                  cy="200"
                  r="38"
                  fill="#0a2535"
                  stroke="#06B6D4"
                  strokeWidth="1.5"
                />
                <text
                  x="120"
                  y="195"
                  fill="#67e8f9"
                  fontSize="11"
                  fontFamily="sans-serif"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  Data
                </text>
                <text
                  x="120"
                  y="211"
                  fill="#67e8f9"
                  fontSize="10"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                >
                  Cloud
                </text>

                {/* ── Spoke 4: Teams / Calendar (right) ── */}
                <line
                  x1="402"
                  y1="200"
                  x2="545"
                  y2="200"
                  stroke="#a855f7"
                  strokeWidth="1.5"
                  strokeDasharray="5 3"
                />
                <circle
                  cx="580"
                  cy="200"
                  r="38"
                  fill="#1e0a35"
                  stroke="#a855f7"
                  strokeWidth="1.5"
                />
                <text
                  x="580"
                  y="195"
                  fill="#d8b4fe"
                  fontSize="11"
                  fontFamily="sans-serif"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  Calendar
                </text>
                <text
                  x="580"
                  y="211"
                  fill="#d8b4fe"
                  fontSize="10"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                >
                  &amp; Teams
                </text>

                {/* ── Spoke 5: MuleSoft / ERP (bottom-left) ── */}
                <line
                  x1="308"
                  y1="238"
                  x2="192"
                  y2="310"
                  stroke="#f59e0b"
                  strokeWidth="1.5"
                  strokeDasharray="5 3"
                />
                <circle
                  cx="170"
                  cy="322"
                  r="38"
                  fill="#2a1a00"
                  stroke="#f59e0b"
                  strokeWidth="1.5"
                />
                <text
                  x="170"
                  y="317"
                  fill="#fcd34d"
                  fontSize="11"
                  fontFamily="sans-serif"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  Mule
                </text>
                <text
                  x="170"
                  y="333"
                  fill="#fcd34d"
                  fontSize="10"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                >
                  Soft/ERP
                </text>

                {/* ── Spoke 6: Atlas Reasoning Engine (bottom-right) ── */}
                <line
                  x1="392"
                  y1="238"
                  x2="508"
                  y2="310"
                  stroke="#ef4444"
                  strokeWidth="1.5"
                  strokeDasharray="5 3"
                />
                <circle
                  cx="530"
                  cy="322"
                  r="38"
                  fill="#200a0a"
                  stroke="#ef4444"
                  strokeWidth="1.5"
                />
                <text
                  x="530"
                  y="317"
                  fill="#fca5a5"
                  fontSize="11"
                  fontFamily="sans-serif"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  Atlas
                </text>
                <text
                  x="530"
                  y="333"
                  fill="#fca5a5"
                  fontSize="10"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                >
                  Reasoning
                </text>

                {/* Pulse dots on spokes */}
                <circle cx="230" cy="126" r="4" fill="#3B82F6" opacity="0.8" />
                <circle cx="470" cy="126" r="4" fill="#4CAF50" opacity="0.8" />
                <circle cx="226" cy="200" r="4" fill="#06B6D4" opacity="0.8" />
                <circle cx="474" cy="200" r="4" fill="#a855f7" opacity="0.8" />
                <circle cx="230" cy="274" r="4" fill="#f59e0b" opacity="0.8" />
                <circle cx="470" cy="274" r="4" fill="#ef4444" opacity="0.8" />

                {/* Legend */}
                <text
                  x="350"
                  y="374"
                  fill="#4a6082"
                  fontSize="10"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                >
                  Slack at center — all enterprise systems connected through
                  Agentforce agents
                </text>
              </svg>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {AGENTIC_OS_USE_CASES.map((uc, i) => (
                <div
                  key={uc.title}
                  data-ocid={`slack.usecase.item.${i + 1}`}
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

        {/* Security & Trust */}
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Security & Trust
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
            </div>
            {/* Security Trust Layer — Concentric Rings SVG */}
            <div className="animate-on-scroll is-visible mb-12 flex justify-center">
              <svg
                viewBox="0 0 600 420"
                width="100%"
                height="420"
                style={{ maxWidth: 600 }}
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Salesforce Einstein Trust Layer security rings diagram"
                role="img"
              >
                <rect width="600" height="420" fill="#07101f" rx="16" />

                {/* Title */}
                <text
                  x="300"
                  y="32"
                  fill="#fff"
                  fontSize="15"
                  fontFamily="sans-serif"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  Salesforce Einstein Trust Layer
                </text>

                {/* Outer ring — Enterprise Data Governance */}
                <circle
                  cx="300"
                  cy="230"
                  r="170"
                  fill="none"
                  stroke="#1e3a5f"
                  strokeWidth="32"
                  opacity="0.85"
                />
                <circle
                  cx="300"
                  cy="230"
                  r="170"
                  fill="none"
                  stroke="#1164A3"
                  strokeWidth="1.5"
                  opacity="0.5"
                />
                <text
                  x="300"
                  y="92"
                  fill="#60a5fa"
                  fontSize="12"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                  fontWeight="600"
                >
                  Enterprise Data Governance
                </text>
                <text
                  x="300"
                  y="108"
                  fill="#4a8ad4"
                  fontSize="10"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                >
                  Policies · Permissions · Compliance
                </text>

                {/* Middle ring — Einstein Trust Layer */}
                <circle
                  cx="300"
                  cy="230"
                  r="125"
                  fill="none"
                  stroke="#1a2e50"
                  strokeWidth="30"
                  opacity="0.9"
                />
                <circle
                  cx="300"
                  cy="230"
                  r="125"
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth="1.5"
                  opacity="0.6"
                />
                <text
                  x="300"
                  y="133"
                  fill="#93c5fd"
                  fontSize="12"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                  fontWeight="600"
                >
                  Einstein Trust Layer
                </text>
                <text
                  x="300"
                  y="149"
                  fill="#6b9fd4"
                  fontSize="10"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                >
                  Auditability · Access Control
                </text>

                {/* Inner ring — Data Masking */}
                <circle
                  cx="300"
                  cy="230"
                  r="82"
                  fill="none"
                  stroke="#0d1f35"
                  strokeWidth="28"
                  opacity="0.95"
                />
                <circle
                  cx="300"
                  cy="230"
                  r="82"
                  fill="none"
                  stroke="#06B6D4"
                  strokeWidth="1.5"
                  opacity="0.7"
                />
                <text
                  x="300"
                  y="177"
                  fill="#67e8f9"
                  fontSize="12"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                  fontWeight="600"
                >
                  Data Masking
                </text>
                <text
                  x="300"
                  y="193"
                  fill="#4ec9da"
                  fontSize="10"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                >
                  &amp; Zero Retention
                </text>

                {/* Core */}
                <circle
                  cx="300"
                  cy="230"
                  r="44"
                  fill="#0a1628"
                  stroke="#00d4ff"
                  strokeWidth="2"
                />

                {/* Lock icon paths */}
                <rect
                  x="285"
                  y="225"
                  width="30"
                  height="22"
                  rx="4"
                  fill="#00d4ff"
                  opacity="0.85"
                />
                <path
                  d="M291 225 Q291 210 309 210 Q309 210 309 225"
                  fill="none"
                  stroke="#00d4ff"
                  strokeWidth="3"
                />
                <circle cx="300" cy="234" r="4" fill="#0a1628" />
                <rect
                  x="298"
                  y="236"
                  width="4"
                  height="7"
                  rx="1"
                  fill="#0a1628"
                />

                {/* Spoke labels at ring edges */}
                {/* Top label already inline */}
                {/* Left spoke */}
                <line
                  x1="130"
                  y1="230"
                  x2="80"
                  y2="230"
                  stroke="#1164A3"
                  strokeWidth="1"
                  strokeDasharray="3 2"
                />
                <text
                  x="75"
                  y="226"
                  fill="#60a5fa"
                  fontSize="10"
                  fontFamily="sans-serif"
                  textAnchor="end"
                >
                  Secure Data
                </text>
                <text
                  x="75"
                  y="238"
                  fill="#60a5fa"
                  fontSize="10"
                  fontFamily="sans-serif"
                  textAnchor="end"
                >
                  Retrieval
                </text>

                {/* Right spoke */}
                <line
                  x1="470"
                  y1="230"
                  x2="520"
                  y2="230"
                  stroke="#1164A3"
                  strokeWidth="1"
                  strokeDasharray="3 2"
                />
                <text
                  x="526"
                  y="226"
                  fill="#60a5fa"
                  fontSize="10"
                  fontFamily="sans-serif"
                >
                  Admin
                </text>
                <text
                  x="526"
                  y="238"
                  fill="#60a5fa"
                  fontSize="10"
                  fontFamily="sans-serif"
                >
                  Controlled
                </text>

                {/* Bottom spoke */}
                <line
                  x1="300"
                  y1="400"
                  x2="300"
                  y2="350"
                  stroke="#1164A3"
                  strokeWidth="1"
                  strokeDasharray="3 2"
                />
                <text
                  x="300"
                  y="414"
                  fill="#60a5fa"
                  fontSize="10"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                >
                  No LLM Data Retention
                </text>
              </svg>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SECURITY_TRUST.map((s, i) => (
                <div
                  key={s.title}
                  data-ocid={`slack.security.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-white/10 hover:bg-white/10 transition-all duration-300 group"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-blue-500/15 text-[#00d4ff] group-hover:bg-blue-500/25 transition-colors">
                      {s.icon}
                    </div>
                    <h3 className="font-bold text-white text-lg">{s.title}</h3>
                  </div>
                  <p className="text-[#94a3b8] text-sm leading-relaxed">
                    {s.description}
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {BENEFITS.map((b, i) => (
                <div
                  key={b.title}
                  data-ocid={`slack.benefit.item.${i + 1}`}
                  className="animate-on-scroll is-visible bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-white/10 hover:bg-white/10 transition-all duration-300"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#3B82F6] mb-2">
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
        <section className="py-20 bg-[#0a1628]">
          <div className="container">
            <div className="animate-on-scroll is-visible text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Technsquare Slack Integration Services
              </h2>
              <div className="mx-auto mb-6 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
              <p className="max-w-2xl mx-auto text-[#94a3b8] text-lg">
                End-to-end services to bring Agentforce into your Slack
                workspace.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {TECHNSQUARE_SERVICES.map((svc, i) => (
                <div
                  key={svc.title}
                  data-ocid={`slack.service.item.${i + 1}`}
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
                  <Slack className="h-10 w-10" />
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Ready to bring Agentforce into Slack?
              </h2>
              <p className="text-[#94a3b8] text-lg mb-8 leading-relaxed">
                Technsquare will configure, secure, and deploy Agentforce inside
                your Slack workspace — so your teams get AI-powered answers and
                actions without ever leaving the conversation.
              </p>
              <Link
                to="/consultation"
                data-ocid="slack.cta_button"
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
