import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Clock,
  Cloud,
  Cog,
  Cpu,
  FileCheck,
  Globe,
  Lightbulb,
  ListChecks,
  Rocket,
  ShieldCheck,
  Smartphone,
  Target,
  TrendingUp,
  Wrench,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import ServiceScene3D from "../../components/3d/ServiceScene3D";
import PageHero from "../../components/PageHero";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { useStaggerAnimation } from "../../hooks/useStaggerAnimation";

const phases = [
  {
    icon: Lightbulb,
    num: "01",
    title: "Discovery & Strategy",
    duration: "2-4 weeks",
    activities: [
      "Stakeholder interviews & workshops",
      "Market research & trend analysis",
      "Competitive landscape analysis",
      "User journey mapping & personas",
      "Technical feasibility study",
      "ROI modeling & business case",
    ],
    deliverables: [
      "Product Vision Document",
      "Technical Feasibility Report",
      "Go-to-Market Strategy",
      "Risk Assessment Matrix",
    ],
    tools: ["Jira", "Confluence", "Figma", "Miro", "SWOT Analysis"],
    kpi: "90% of projects launch on-scope",
    kpiIcon: Target,
  },
  {
    icon: Cog,
    num: "02",
    title: "Architecture & Design",
    duration: "3-6 weeks",
    activities: [
      "System architecture design",
      "Database schema & data flow",
      "API contract definition",
      "UI/UX wireframes & prototypes",
      "Security blueprint & compliance",
      "Scalability & resilience planning",
    ],
    deliverables: [
      "Architecture Decision Records",
      "API Specification (OpenAPI)",
      "UI Design System",
      "Infrastructure Blueprint",
    ],
    tools: ["AWS/Azure/GCP", "Docker", "Kubernetes", "Figma", "Draw.io"],
    kpi: "99.9% uptime SLA achieved",
    kpiIcon: ShieldCheck,
  },
  {
    icon: Rocket,
    num: "03",
    title: "Agile Development",
    duration: "8-16 weeks",
    activities: [
      "Sprint planning & backlog grooming",
      "Feature development & coding",
      "Peer code reviews & pair programming",
      "CI/CD pipeline setup & automation",
      "Unit & integration testing",
      "Daily standups & sprint demos",
    ],
    deliverables: [
      "Working Software Increments",
      "Automated Test Reports",
      "CI/CD Pipeline Configuration",
      "Sprint Review Demos",
    ],
    tools: [
      "GitHub/GitLab",
      "Jenkins",
      "SonarQube",
      "Jest",
      "Postman",
      "VS Code",
    ],
    kpi: "2-week sprint velocity, 30% faster delivery",
    kpiIcon: Zap,
  },
  {
    icon: CheckCircle2,
    num: "04",
    title: "QA & Launch",
    duration: "2-4 weeks",
    activities: [
      "End-to-end functional testing",
      "Performance & load testing",
      "Security penetration testing",
      "User Acceptance Testing (UAT)",
      "Production deployment & rollback plan",
      "Monitoring & alerting setup",
      "Launch readiness review",
    ],
    deliverables: [
      "Test Coverage Report (80%+)",
      "Performance Benchmark Results",
      "Security Audit Report",
      "Go-Live Checklist",
      "Operations Runbook",
    ],
    tools: [
      "Selenium",
      "JMeter",
      "OWASP ZAP",
      "Datadog",
      "New Relic",
      "AWS CloudWatch",
    ],
    kpi: "Zero critical bugs at launch",
    kpiIcon: FileCheck,
  },
  {
    icon: TrendingUp,
    num: "05",
    title: "Support & Scale",
    duration: "Ongoing",
    activities: [
      "24/7 production monitoring",
      "Bug triage & hotfix deployment",
      "Feature roadmap planning",
      "Performance optimization",
      "Capacity & cost planning",
      "User feedback analysis",
      "Technology upgrades & migrations",
    ],
    deliverables: [
      "Monthly Performance Reports",
      "Quarterly Roadmap Updates",
      "Optimized & Refactored Codebase",
      "SLA Compliance Reports",
    ],
    tools: [
      "PagerDuty",
      "Splunk",
      "Grafana",
      "Jira",
      "Hotjar",
      "Google Analytics",
    ],
    kpi: "35% performance improvement post-launch",
    kpiIcon: BarChart3,
  },
];

const competencies = [
  {
    icon: Cpu,
    title: "Embedded Systems & Firmware",
    desc: "Technsquare's embedded engineering team delivers reliable, low-latency firmware solutions — reducing hardware defects and accelerating your product's path to certification and market launch.",
    skills: ["C/C++", "FreeRTOS", "Zephyr", "ARM"],
    clientOutcome: "40% reduction in firmware defect rates",
    industries: ["Automotive", "Healthcare", "Telecommunications"],
    proofPoint: "30+ embedded products certified & shipped",
    trustBadge: "ISO 26262 Functional Safety",
  },
  {
    icon: Globe,
    title: "IoT Platform Development",
    desc: "End-to-end IoT ecosystems built for scale — from edge device connectivity to cloud dashboards — giving your operations real-time visibility and data-driven control.",
    skills: ["MQTT", "Azure IoT Hub", "AWS IoT", "Edge ML"],
    clientOutcome: "Real-time visibility across 10,000+ connected devices",
    industries: ["Retail & E-commerce", "Healthcare", "Technology"],
    proofPoint: "50+ IoT deployments across 12 countries",
    trustBadge: "Azure IoT Certified Partner",
  },
  {
    icon: Cloud,
    title: "SaaS Product Engineering",
    desc: "Multi-tenant SaaS architectures engineered for 99.9% uptime and elastic scale — so your platform grows with your customer base without re-architecture costs.",
    skills: ["React", "Node.js", "PostgreSQL", "Kubernetes"],
    clientOutcome: "99.9% uptime SLAs delivered consistently",
    industries: ["Technology", "Retail & E-commerce", "Healthcare"],
    proofPoint: "120+ SaaS products engineered end-to-end",
    trustBadge: "AWS & Azure Certified Team",
  },
  {
    icon: Smartphone,
    title: "Mobile Application Development",
    desc: "High-performance iOS and Android applications with seamless UX — shipped on schedule and built to handle millions of users from day one.",
    skills: ["React Native", "Flutter", "Swift", "Kotlin"],
    clientOutcome: "4.7+ average App Store/Play Store rating",
    industries: ["Healthcare", "Retail & E-commerce", "Telecommunications"],
    proofPoint: "80+ mobile apps live in production",
    trustBadge: "Google Play & Apple App Store Certified",
  },
  {
    icon: Zap,
    title: "API & Microservices Architecture",
    desc: "Future-proof API platforms and microservices that reduce system coupling, enable independent team velocity, and cut integration overhead by design.",
    skills: ["OpenAPI", "GraphQL", "Kong", "Apigee"],
    clientOutcome: "60% reduction in integration lead time",
    industries: ["Technology", "Automotive", "Telecommunications"],
    proofPoint: "200+ enterprise API integrations delivered",
    trustBadge: "OpenAPI & REST Best Practices Certified",
  },
  {
    icon: Cog,
    title: "Cloud-Native Engineering",
    desc: "Cloud-native solutions on AWS, Azure, and GCP — designed for auto-scaling, cost optimization, and zero-downtime deployments that keep your enterprise competitive.",
    skills: ["Docker", "Kubernetes", "Serverless", "Terraform"],
    clientOutcome: "35% average reduction in cloud infrastructure costs",
    industries: ["Technology", "Healthcare", "Retail & E-commerce"],
    proofPoint: "500+ cloud workloads migrated and modernized",
    trustBadge: "Microsoft Gold Cloud Partner",
  },
];

const techStack = [
  "React",
  "Node.js",
  "Python",
  "Rust",
  "AWS",
  "Azure",
  "GCP",
  "Kubernetes",
  "Docker",
  "Terraform",
  "PostgreSQL",
  "Redis",
];

const outcomes = [
  { value: "120+", label: "Products Shipped to Market" },
  { value: "35%", label: "Avg Time-to-Market Reduction" },
  { value: "50+", label: "Startups Successfully Scaled" },
  { value: "12", label: "Patents Filed by Clients" },
];

function LifecycleTimeline() {
  const [activePhase, setActivePhase] = useState(0);

  return (
    <div className="relative">
      {/* Desktop horizontal stepper */}
      <div className="hidden md:block">
        {/* Stepper dots / connector */}
        <div className="relative mb-8 flex items-center justify-between px-4">
          {/* Animated background line */}
          <div className="absolute left-0 right-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-border" />
          <motion.div
            className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-gradient-to-r from-primary to-sky-400"
            initial={{ width: "0%" }}
            animate={{ width: `${(activePhase / (phases.length - 1)) * 100}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
          {phases.map((phase, i) => {
            const Icon = phase.icon;
            const isActive = i === activePhase;
            const isPast = i < activePhase;
            return (
              <button
                key={phase.num}
                type="button"
                data-ocid={`product.lifecycle.phase_button.${i + 1}`}
                onClick={() => setActivePhase(i)}
                className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/30 scale-110"
                    : isPast
                      ? "border-primary/60 bg-primary/20 text-primary"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-primary"
                }`}
              >
                <Icon className="h-6 w-6" />
              </button>
            );
          })}
        </div>

        {/* Phase labels under dots */}
        <div className="mb-8 flex justify-between px-2">
          {phases.map((phase, i) => (
            <button
              key={phase.num}
              type="button"
              onClick={() => setActivePhase(i)}
              className={`text-center transition-colors duration-300 ${
                i === activePhase ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              <div className="text-xs font-bold uppercase tracking-wider text-primary/70">
                Phase {phase.num}
              </div>
              <div className="text-sm font-semibold">{phase.title}</div>
            </button>
          ))}
        </div>

        {/* Active Phase Detail Card */}
        <motion.div
          key={activePhase}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl border border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 p-8 shadow-xl"
        >
          <PhaseDetail phase={phases[activePhase]} />
        </motion.div>
      </div>

      {/* Mobile vertical timeline */}
      <div className="md:hidden space-y-6">
        {phases.map((phase, i) => {
          const Icon = phase.icon;
          const isActive = i === activePhase;
          return (
            <div key={phase.num} className="relative pl-8">
              {/* Vertical connector line */}
              {i < phases.length - 1 && (
                <div className="absolute left-[19px] top-10 bottom-[-24px] w-0.5 bg-border" />
              )}
              <button
                type="button"
                data-ocid={`product.lifecycle.phase_button.${i + 1}`}
                onClick={() => setActivePhase(i)}
                className={`absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                    : "border-border bg-card text-muted-foreground"
                }`}
              >
                <Icon className="h-5 w-5" />
              </button>
              <div
                className={`rounded-xl border p-5 transition-all duration-300 ${
                  isActive
                    ? "border-primary/30 bg-gradient-to-br from-card to-primary/5 shadow-lg"
                    : "border-border bg-card"
                }`}
              >
                <div className="mb-1 text-xs font-bold uppercase tracking-wider text-primary/70">
                  Phase {phase.num} · {phase.duration}
                </div>
                <h3 className="mb-2 text-lg font-semibold">{phase.title}</h3>
                {isActive && <PhaseDetail phase={phase} />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PhaseDetail({ phase }: { phase: (typeof phases)[0] }) {
  const KpiIcon = phase.kpiIcon;
  return (
    <div className="space-y-6">
      {/* Header row */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="mb-1 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
            <Clock className="h-3.5 w-3.5" />
            {phase.duration}
          </div>
          <h3 className="text-2xl font-bold">{phase.title}</h3>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary/20 to-sky-400/20 px-4 py-2">
          <KpiIcon className="h-5 w-5 text-primary" />
          <span className="text-sm font-semibold text-foreground">
            {phase.kpi}
          </span>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Key Activities */}
        <div className="rounded-xl border border-border bg-background/50 p-5">
          <h4 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-foreground">
            <ListChecks className="h-4 w-4 text-primary" />
            Key Activities
          </h4>
          <ul className="space-y-2">
            {phase.activities.map((activity) => (
              <li
                key={activity}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                {activity}
              </li>
            ))}
          </ul>
        </div>

        {/* Deliverables */}
        <div className="rounded-xl border border-border bg-background/50 p-5">
          <h4 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-foreground">
            <FileCheck className="h-4 w-4 text-primary" />
            Deliverables
          </h4>
          <ul className="space-y-2">
            {phase.deliverables.map((del) => (
              <li
                key={del}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary/70" />
                {del}
              </li>
            ))}
          </ul>
        </div>

        {/* Tools & Tech */}
        <div className="rounded-xl border border-border bg-background/50 p-5">
          <h4 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-foreground">
            <Wrench className="h-4 w-4 text-primary" />
            Tools & Technologies
          </h4>
          <div className="flex flex-wrap gap-2">
            {phase.tools.map((tool) => (
              <Badge
                key={tool}
                variant="outline"
                className="border-primary/30 bg-primary/5 text-primary text-xs font-medium hover:bg-primary/10 transition-colors"
              >
                {tool}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductEngineeringPage() {
  const introSection = useScrollAnimation({ threshold: 0.1 });
  const lifecycleSection = useScrollAnimation({ threshold: 0.08 });
  const _phaseStagger = useStaggerAnimation(phases.length, {
    staggerDelay: 110,
  });
  const competenciesSection = useScrollAnimation({ threshold: 0.08 });
  const competencyStagger = useStaggerAnimation(competencies.length, {
    staggerDelay: 100,
  });
  const techSection = useScrollAnimation({ threshold: 0.1 });
  const statsSection = useScrollAnimation({ threshold: 0.1 });

  return (
    <div>
      <PageHero
        imageSrc="/assets/generated/hero-product-engineering.dim_1920x800.png"
        title="Product Engineering Services"
        subtitle="From concept to market leadership — end-to-end product development with a proven agile framework"
        overlayColor="from-[#0a1628]/90 via-blue-900/70 to-blue-800/40"
        scene3DType="product"
      />

      {/* ── Intro ── */}
      <section
        ref={introSection.ref as React.RefObject<HTMLElement>}
        className="py-16"
      >
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2">
            <div
              className={`overflow-hidden rounded-xl shadow-lg animate-on-scroll ${introSection.isVisible ? "is-visible" : ""}`}
            >
              <ServiceScene3D service="product-eng" />
            </div>
            <div
              className={`animate-on-scroll ${introSection.isVisible ? "is-visible" : ""}`}
              style={{ transitionDelay: "0.2s" }}
            >
              <h2 className="mb-6 text-3xl font-bold tracking-tight">
                Build Products That Define Markets
              </h2>
              <p className="mb-4 text-muted-foreground">
                Technsquare's product engineering services cover the complete
                product lifecycle — from initial discovery and UX research
                through architecture, agile development, quality assurance,
                go-to-market launch, and long-term growth scaling. We combine
                technical excellence with user-centric design thinking to create
                products that deliver real, measurable value to end users from
                day one.
              </p>
              <p className="mb-4 text-muted-foreground">
                Whether you are an early-stage startup building your first MVP
                or an enterprise launching a new digital product line, our
                experienced cross-functional teams bring the engineering depth
                and delivery agility needed to compete in today's product-led
                growth landscape. We have taken over 120 products from concept
                to market across industries including healthcare, automotive,
                telecommunications, and fintech.
              </p>
              <p className="text-muted-foreground">
                We leverage modern development practices — cloud-native
                architecture, AI/ML-assisted features, DevSecOps automation, and
                SRE-grade observability — to build products that are scalable,
                maintainable, secure, and fully prepared for the performance
                demands of a global user base.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section
        ref={statsSection.ref as React.RefObject<HTMLElement>}
        className="bg-primary py-12"
      >
        <div className="container">
          <div
            className={`grid gap-8 grid-cols-2 md:grid-cols-4 text-center animate-on-scroll ${statsSection.isVisible ? "is-visible" : ""}`}
          >
            {outcomes.map((stat) => (
              <div key={stat.label}>
                <div className="mb-1 text-3xl font-bold text-primary-foreground">
                  {stat.value}
                </div>
                <div className="text-sm text-primary-foreground/80">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Lifecycle ── */}
      <section
        ref={lifecycleSection.ref as React.RefObject<HTMLElement>}
        className="bg-muted/30 py-16"
      >
        <div className="container">
          <h2
            className={`mb-4 text-center text-3xl font-bold tracking-tight animate-on-scroll ${lifecycleSection.isVisible ? "is-visible" : ""}`}
          >
            Product Development Lifecycle
          </h2>
          <p
            className={`mb-8 text-center text-muted-foreground max-w-2xl mx-auto animate-on-scroll ${lifecycleSection.isVisible ? "is-visible" : ""}`}
            style={{ transitionDelay: "0.1s" }}
          >
            Five structured phases that take every product from idea to global
            scale.
          </p>

          {/* Phase Overview Summary Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-10 rounded-xl border border-primary/20 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 p-6"
          >
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">
                    Typical Timeline
                  </div>
                  <div className="text-lg font-bold text-foreground">
                    12-24 Weeks
                  </div>
                </div>
              </div>
              <div className="hidden h-8 w-px bg-border md:block" />
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                  <ListChecks className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">
                    Phases
                  </div>
                  <div className="text-lg font-bold text-foreground">
                    5 Structured Stages
                  </div>
                </div>
              </div>
              <div className="hidden h-8 w-px bg-border md:block" />
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                  <Wrench className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">
                    Tools & Tech
                  </div>
                  <div className="text-lg font-bold text-foreground">
                    30+ Platforms
                  </div>
                </div>
              </div>
              <div className="hidden h-8 w-px bg-border md:block" />
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                  <Target className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">
                    Success Rate
                  </div>
                  <div className="text-lg font-bold text-foreground">
                    90%+ On-Scope
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <LifecycleTimeline />
        </div>
      </section>

      {/* ── Core Competencies ── */}
      <section
        ref={competenciesSection.ref as React.RefObject<HTMLElement>}
        className="py-16"
      >
        <div className="container">
          <h2
            className={`mb-4 text-center text-3xl font-bold tracking-tight animate-on-scroll ${competenciesSection.isVisible ? "is-visible" : ""}`}
          >
            Core Competencies That Deliver Business Results
          </h2>
          <p
            className={`mb-12 text-center text-muted-foreground max-w-2xl mx-auto animate-on-scroll ${competenciesSection.isVisible ? "is-visible" : ""}`}
            style={{ transitionDelay: "0.1s" }}
          >
            Six battle-tested engineering capabilities trusted by global
            enterprises to accelerate delivery, reduce costs, and drive
            measurable outcomes.
          </p>

          {/* Trust Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 rounded-xl border-y border-blue-500/10 bg-gradient-to-r from-slate-900 via-blue-950/30 to-slate-900 py-8"
          >
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {[
                { value: "500+", label: "Engineers" },
                { value: "120+", label: "Products Shipped" },
                { value: "35%", label: "Faster Delivery" },
                { value: "98%", label: "Client Retention" },
              ].map((stat, idx) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center text-center"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="mb-1 text-3xl font-bold text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-sm font-medium text-slate-300">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div
            ref={competencyStagger.ref as React.RefObject<HTMLDivElement>}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {competencies.map((comp, i) => {
              const Icon = comp.icon;
              return (
                <div
                  key={comp.title}
                  className={`${competencyStagger.getItemClass(
                    i,
                  )} group relative rounded-2xl border border-blue-500/20 bg-gradient-to-br from-slate-900 to-slate-800 p-6 transition-all duration-300 hover:border-blue-400/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] flex flex-col gap-4`}
                  style={competencyStagger.getItemStyle(i)}
                >
                  {/* Top row: icon + trust badge */}
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                      <Icon className="h-6 w-6 text-blue-400" />
                    </div>
                    <div className="inline-flex items-center gap-1 rounded-full border border-blue-500/30 bg-blue-500/10 px-2 py-1 text-xs font-medium text-blue-300">
                      <CheckCircle2 className="h-3 w-3" />
                      {comp.trustBadge}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-white">{comp.title}</h3>

                  {/* Description */}
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {comp.desc}
                  </p>

                  {/* Client Impact */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-400">
                      Client Impact:
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-blue-500/30 bg-blue-600/20 px-3 py-1 text-xs font-semibold text-blue-300">
                      <TrendingUp className="h-3 w-3" />
                      {comp.clientOutcome}
                    </span>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-1.5">
                    {comp.skills.map((s) => (
                      <Badge
                        key={s}
                        variant="outline"
                        className="border-blue-500/40 bg-blue-500/5 text-blue-300 text-xs font-medium hover:bg-blue-500/10 transition-colors"
                      >
                        {s}
                      </Badge>
                    ))}
                  </div>

                  {/* Industries */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-slate-400">Industries:</span>
                    {comp.industries.map((ind) => (
                      <span
                        key={ind}
                        className="rounded-full bg-slate-700 px-2 py-0.5 text-xs text-slate-300"
                      >
                        {ind}
                      </span>
                    ))}
                  </div>

                  {/* Proof Point */}
                  <p className="text-xs italic text-slate-400">
                    {comp.proofPoint}
                  </p>

                  {/* CTA */}
                  <Link
                    to="/contact"
                    className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
                    data-ocid={`product.competency.cta.${i + 1}`}
                  >
                    Talk to an Expert
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Tech Stack ── */}
      <section
        ref={techSection.ref as React.RefObject<HTMLElement>}
        className="bg-muted/30 py-12"
      >
        <div className="container">
          <div
            className={`text-center mb-8 animate-on-scroll ${techSection.isVisible ? "is-visible" : ""}`}
          >
            <h2 className="mb-3 text-2xl font-bold tracking-tight">
              Technology Stack
            </h2>
            <p className="text-muted-foreground">
              The platforms and frameworks our engineers are certified in.
            </p>
          </div>
          <div
            className={`flex flex-wrap gap-3 justify-center animate-on-scroll ${techSection.isVisible ? "is-visible" : ""}`}
            style={{ transitionDelay: "0.15s" }}
          >
            {techStack.map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="border-primary/40 bg-primary/5 text-primary px-4 py-2 text-sm font-semibold hover:bg-primary/10 transition-colors"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* ── Banner ── */}
      <section className="py-8">
        <div className="container">
          <div className="overflow-hidden rounded-xl h-64 md:h-80">
            <ServiceScene3D service="product-eng" />
          </div>
        </div>
      </section>

      {/* ── Request a Demo CTA ── */}
      <section
        style={{
          background:
            "linear-gradient(135deg, #0a1628 0%, #0f2850 50%, #0a1628 100%)",
        }}
        className="py-20"
      >
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center text-center"
          >
            <Rocket className="mx-auto mb-6 h-14 w-14 text-sky-400" />
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
              Ship Your Product Faster with Technsquare
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-white/80">
              From MVP to market-leading platform — our cross-functional product
              engineering teams reduce time-to-market by up to 35% with agile
              delivery, built-in QA automation, and continuous stakeholder
              collaboration.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                type="button"
                data-ocid="product.cta.demo_button"
                asChild
                className="btn-primary-gradient px-10 py-3 text-base font-bold"
              >
                <Link to="/contact">
                  Request a Demo
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                type="button"
                data-ocid="product.cta.services_button"
                variant="outline"
                asChild
                className="border-white/40 text-white hover:bg-white/10 px-8 py-3 text-base"
              >
                <Link to="/services">
                  All Services
                  <TrendingUp className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
