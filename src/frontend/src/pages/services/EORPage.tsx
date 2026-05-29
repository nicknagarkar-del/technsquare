import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  FileText,
  Globe,
  Handshake,
  Landmark,
  MapPin,
  MessageSquare,
  Rocket,
  Shield,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import type React from "react";
import { useState } from "react";
import ServiceScene3D from "../../components/3d/ServiceScene3D";
import PageHero from "../../components/PageHero";
import { useCountUp } from "../../hooks/useCountUp";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { useStaggerAnimation } from "../../hooks/useStaggerAnimation";

const keyServices = [
  {
    id: "rapid-deployment",
    icon: Rocket,
    title: "Rapid Talent Deployment",
    description:
      "Onboard skilled professionals in 48 hours across 15+ countries. No entity registration, no legal delays — just immediate access to top-tier talent.",
    metric: "48hr",
    metricLabel: "Avg. Onboarding",
    impact: "60% faster market entry",
  },
  {
    id: "payroll-compliance",
    icon: Landmark,
    title: "Payroll & Compliance Management",
    description:
      "100% compliant payroll processing in local currency with zero penalties guaranteed. We handle every local tax law, statutory deduction, and filing deadline.",
    metric: "100%",
    metricLabel: "Compliance Track Record",
    impact: "Zero compliance risk",
  },
  {
    id: "benefits-admin",
    icon: Users,
    title: "Employee Benefits Administration",
    description:
      "Competitive, locally compliant benefits packages that attract and retain top talent — health, PTO, retirement, and statutory benefits all managed for you.",
    metric: "15+",
    metricLabel: "Countries Covered",
    impact: "40% higher retention",
  },
  {
    id: "ip-protection",
    icon: FileText,
    title: "IP & Contract Protection",
    description:
      "Every engagement includes ironclad IP assignment clauses, NDAs, and work-for-hire agreements ensuring all work product belongs to your company from day one.",
    metric: "Zero",
    metricLabel: "IP Disputes",
    impact: "Full IP ownership",
  },
  {
    id: "multi-country",
    icon: MapPin,
    title: "Multi-Country Coverage",
    description:
      "India (Hyderabad, Nagpur, Pune), Asia Pacific (Dubai, Singapore, Indonesia), and North America. One EOR partner across all your target markets.",
    metric: "15+",
    metricLabel: "Countries",
    impact: "Single vendor governance",
  },
  {
    id: "risk-mitigation",
    icon: Shield,
    title: "Risk Mitigation & Legal Compliance",
    description:
      "Eliminate permanent establishment risk, misclassification liability, and local labor law exposure. Technsquare absorbs the full compliance burden.",
    metric: "Zero",
    metricLabel: "Misclassification Incidents",
    impact: "Zero legal exposure",
  },
  {
    id: "hr-support",
    icon: Handshake,
    title: "Seamless HR & Admin Support",
    description:
      "Dedicated HR support for onboarding, offboarding, performance admin, and day-to-day employee queries — freeing your team to focus on business outcomes.",
    metric: "24/7",
    metricLabel: "HR Support",
    impact: "80% less admin overhead",
  },
  {
    id: "gcc-transition",
    icon: TrendingUp,
    title: "GCC Transition Pathway",
    description:
      "When your team reaches 40–50+ professionals, we guide a smooth transition from EOR to your own Global Capability Center — preserving talent, IP, and institutional knowledge.",
    metric: "30+",
    metricLabel: "GCCs Established",
    impact: "Seamless scale-up path",
  },
];

const roiMetrics = [
  { value: 48, suffix: "hr", label: "Avg. Onboarding" },
  { value: 15, suffix: "+", label: "Countries Covered" },
  { value: 100, suffix: "%", label: "Compliance Track Record" },
  { value: 60, suffix: "%", label: "Faster Market Entry" },
  { value: 40, suffix: "%", label: "Cost Saving vs. DIY Entity" },
];

const comparisonRows = [
  { factor: "Speed to Start", eor: "48 hours", gcc: "6–18 months" },
  { factor: "Legal Entity Needed", eor: "No", gcc: "Yes" },
  {
    factor: "Control Level",
    eor: "Full operational",
    gcc: "Full legal + operational",
  },
  {
    factor: "IP Ownership",
    eor: "Contractual (via assignment)",
    gcc: "Direct",
  },
  {
    factor: "Compliance Burden",
    eor: "Technsquare manages it",
    gcc: "You manage it",
  },
  {
    factor: "Cost at Scale",
    eor: "Higher per head (fees)",
    gcc: "Lower per head",
  },
  {
    factor: "Exit Flexibility",
    eor: "Easy — 30-day notice",
    gcc: "Complex — entity wind-down",
  },
  { factor: "Best For", eor: "0–50 employees", gcc: "50+ employees" },
];

const differentiators = [
  {
    id: "local-expertise",
    icon: Globe,
    title: "Local Expertise",
    description:
      "Deep in-country knowledge across India, APAC, and North America. Our local teams understand every nuance of labor law, tax regulation, and cultural expectation.",
  },
  {
    id: "single-contact",
    icon: Briefcase,
    title: "Single Point of Contact",
    description:
      "One dedicated account manager coordinates every EOR engagement across all geographies — no fragmented vendor relationships, no communication gaps.",
  },
  {
    id: "tech-enabled",
    icon: Zap,
    title: "Technology-Enabled Process",
    description:
      "Real-time dashboards for hiring status, payroll tracking, compliance reporting, and employee analytics — giving you full visibility without the operational overhead.",
  },
  {
    id: "gcc-ready",
    icon: ArrowRight,
    title: "GCC Transition Ready",
    description:
      "Unlike standalone EOR providers, Technsquare offers a seamless pathway to your own GCC when scale justifies it — preserving talent, IP, and institutional knowledge.",
  },
];

const techStack = [
  {
    category: "Payroll & Finance",
    items: [
      "ADP Workforce Now",
      "Workday HCM",
      "SAP SuccessFactors",
      "Paylocity",
      "Deel",
    ],
  },
  {
    category: "Compliance & Legal",
    items: ["DocuSign CLM", "ServiceNow GRC", "Ironclad", "Lexion"],
  },
  {
    category: "HR Technology",
    items: ["BambooHR", "Greenhouse", "Lever", "HiBob", "Rippling"],
  },
  {
    category: "Countries Supported",
    items: [
      "India",
      "Singapore",
      "Dubai (UAE)",
      "Indonesia",
      "USA",
      "Canada",
      "UK",
      "Australia",
    ],
  },
];

const complianceBadges = [
  "GDPR Compliant",
  "SOC 2 Type II",
  "ISO 27001",
  "Local Labor Law Expertise",
  "APAC Employment Law",
  "FEMA / US Compliance",
  "IR35 (UK) Compliant",
  "PDPA (Singapore) Compliant",
];

const howItWorks = [
  {
    id: "step-1",
    num: "01",
    title: "Requirements Briefing",
    desc: "Share your role requirements, skill needs, and location preferences. We align on timelines, budgets, and compliance scope within 24 hours.",
    day: "Day 1",
  },
  {
    id: "step-2",
    num: "02",
    title: "EOR Agreement",
    desc: "We draft and finalize the EOR service agreement, employment contracts, IP assignment clauses, and compliance scope — all tailored to your needs.",
    day: "Days 2–3",
  },
  {
    id: "step-3",
    num: "03",
    title: "Employee Onboarding",
    desc: "Technsquare handles all local employment contracts, background checks, payroll setup, benefits enrollment, and compliance verification.",
    day: "Days 3–7",
  },
  {
    id: "step-4",
    num: "04",
    title: "Ongoing Compliance",
    desc: "Your team member starts work — fully compliant, fully supported. We manage payroll, taxes, benefits, and HR admin on an ongoing basis.",
    day: "Day 7+",
  },
];

const caseStudy = {
  client: "Global SaaS Unicorn",
  challenge:
    "A rapidly scaling SaaS company needed to hire 25 senior engineers in India within 30 days to meet a product launch deadline. They had no Indian entity and faced a 6-month incorporation timeline.",
  solution:
    "Technsquare activated our EOR infrastructure in Hyderabad and Pune, onboarding all 25 engineers within 21 days. We handled employment contracts, payroll in INR, health benefits, and full compliance with Indian labor law and PF/ESI regulations.",
  result:
    "Product launch delivered on time. The client saved 4 months of market delay and ₹2.8 crore in entity setup costs. 18 of the 25 engineers transitioned to the client's own GCC 14 months later.",
  tags: [
    "EOR",
    "India Expansion",
    "SaaS",
    "GCC Transition",
    "21-Day Onboarding",
  ],
};

const faqs = [
  {
    id: "faq-1",
    question: "How quickly can Technsquare onboard employees via EOR?",
    answer:
      "Our average onboarding time is 48 hours from signed agreement to employee start date. For bulk hires (10+ roles), we scale our operations and typically deliver within 5–7 business days. This includes employment contract generation, background verification, payroll setup, and benefits enrollment.",
  },
  {
    id: "faq-2",
    question: "Who owns the intellectual property created by EOR employees?",
    answer:
      "Your company owns 100% of the intellectual property. Every EOR engagement includes ironclad IP assignment clauses, work-for-hire agreements, and NDAs as standard. Our legal team ensures these clauses are enforceable under local law in every country we operate.",
  },
  {
    id: "faq-3",
    question: "What happens when our team grows beyond 50 people?",
    answer:
      "Technsquare offers a seamless GCC Transition Pathway. When your team reaches 40–50+ professionals, we guide you through entity incorporation, talent transfer, and operational handover — preserving continuity, IP, and institutional knowledge. Many clients start with EOR and transition to GCC within 12–18 months.",
  },
  {
    id: "faq-4",
    question: "Which countries does Technsquare support for EOR?",
    answer:
      "We currently support 15+ countries across India (Hyderabad, Nagpur, Pune), Asia Pacific (Singapore, Dubai, Indonesia), and North America (USA, Canada). We are continuously expanding our coverage based on client demand. Contact us for the latest country availability.",
  },
];

function FAQItem({
  faq,
  index,
}: { faq: (typeof faqs)[number]; index: number }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <button
        type="button"
        data-ocid={`eor.faq.item.${index + 1}`}
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between px-6 py-4 text-left font-semibold text-foreground hover:bg-muted/30 transition-colors"
      >
        <span>{faq.question}</span>
        <ChevronDown
          className={`h-5 w-5 text-primary shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      {isOpen && (
        <div className="px-6 pb-4 text-sm text-muted-foreground leading-relaxed border-t border-border/60 pt-3">
          {faq.answer}
        </div>
      )}
    </div>
  );
}

function EorGlanceCard({
  value,
  suffix,
  label,
  Icon,
  color,
}: {
  value: number;
  suffix: string;
  label: string;
  Icon: React.ComponentType<{
    className?: string;
    style?: React.CSSProperties;
  }>;
  color: string;
}) {
  const count = useCountUp(value, 2200);
  return (
    <div
      className="relative flex flex-col items-center gap-3 rounded-2xl border bg-white/5 p-6 text-center backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1"
      style={{ borderColor: `${color}40` }}
    >
      <div
        className="flex h-14 w-14 items-center justify-center rounded-full"
        style={{ background: `${color}20`, boxShadow: `0 0 20px ${color}40` }}
      >
        <Icon className="h-7 w-7" style={{ color }} />
      </div>
      <div
        className="text-5xl font-extrabold leading-none tracking-tight"
        style={{ color }}
      >
        {count}
        {suffix}
      </div>
      <div className="text-sm font-medium text-white/70">{label}</div>
    </div>
  );
}

function AnimatedStat({
  value,
  suffix,
  label,
}: { value: number; suffix: string; label: string }) {
  const count = useCountUp(value, 2000);
  return (
    <div>
      <div className="mb-1 text-3xl font-bold text-primary-foreground">
        {count}
        {suffix}
      </div>
      <div className="text-sm text-primary-foreground/80">{label}</div>
    </div>
  );
}

export default function EORPage() {
  const introSection = useScrollAnimation({ threshold: 0.1 });
  const servicesSection = useScrollAnimation({ threshold: 0.08 });
  const servicesStagger = useStaggerAnimation(keyServices.length, {
    staggerDelay: 100,
  });
  const comparisonSection = useScrollAnimation({ threshold: 0.08 });
  const whySection = useScrollAnimation({ threshold: 0.08 });
  const whyStagger = useStaggerAnimation(differentiators.length, {
    staggerDelay: 120,
  });
  const processSection = useScrollAnimation({ threshold: 0.08 });
  const ctaSection = useScrollAnimation({ threshold: 0.2 });

  return (
    <div>
      <PageHero
        imageSrc="/assets/generated/hero-eor-3d-professional.dim_1920x800.jpg"
        title="Employer of Record Services"
        subtitle="Hire Globally in Days — Not Months. No Entity Setup Required."
        overlayColor="from-[#050d1a]/80 via-[#050d1a]/30 to-transparent"
        scene3DType="eor"
        ctaButton={{ label: "Request EOR Consultation", href: "/consultation" }}
      />

      {/* ── EOR at a Glance ── */}
      <section className="relative bg-[#050d1a] py-14 overflow-hidden">
        {/* Subtle dot-grid background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, #00BFFF 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />
        <div className="container relative z-10">
          <div className="mb-10 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00BFFF]/30 bg-[#00BFFF]/10 px-4 py-1 text-xs font-semibold text-[#00BFFF] uppercase tracking-widest mb-4">
              Global Workforce Solutions&nbsp;|&nbsp;15+
              Countries&nbsp;|&nbsp;48hr Onboarding
            </span>
            <h2 className="text-3xl font-bold text-white tracking-tight">
              EOR at a Glance
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {(
              [
                {
                  value: 48,
                  suffix: "hr",
                  label: "Average Onboarding Time",
                  icon: Clock,
                  color: "#06B6D4",
                },
                {
                  value: 15,
                  suffix: "+",
                  label: "Countries Covered",
                  icon: Globe,
                  color: "#00BFFF",
                },
                {
                  value: 100,
                  suffix: "%",
                  label: "Compliance Rate",
                  icon: Shield,
                  color: "#FFD700",
                },
                {
                  value: 500,
                  suffix: "+",
                  label: "Professionals Placed",
                  icon: Users,
                  color: "#22c55e",
                },
              ] as Array<{
                value: number;
                suffix: string;
                label: string;
                icon: React.ComponentType<{
                  className?: string;
                  style?: React.CSSProperties;
                }>;
                color: string;
              }>
            ).map((item) => {
              const Icon = item.icon;
              return (
                <EorGlanceCard
                  key={item.label}
                  value={item.value}
                  suffix={item.suffix}
                  label={item.label}
                  Icon={Icon}
                  color={item.color}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* ── What is EOR? ── */}
      <section
        ref={introSection.ref as React.RefObject<HTMLElement>}
        className="py-16"
      >
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div
              className={`animate-on-scroll ${introSection.isVisible ? "is-visible" : ""}`}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/5 px-4 py-1.5 mb-6">
                <TrendingUp className="h-3.5 w-3.5 text-primary shrink-0" />
                <span className="text-sm font-semibold text-primary">
                  Global Hiring, Simplified
                </span>
              </div>
              <h2 className="mb-6 text-3xl font-bold tracking-tight">
                What is an Employer of Record?
              </h2>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                An Employer of Record (EOR) is a third-party organisation that
                legally employs staff on your behalf in another country. You
                direct the day-to-day work, set priorities, and manage outcomes
                — while Technsquare handles every local employment legality:
                payroll, taxes, benefits, compliance, and contracts.
              </p>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                This means you can hire top talent in India, Dubai, Singapore,
                Indonesia, or North America without setting up a local entity,
                navigating complex labor laws, or risking permanent
                establishment exposure. Technsquare acts as the legal employer;
                you retain full operational control.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Whether you are testing a new market with a small team or
                scaling rapidly across multiple geographies, our EOR model
                removes the legal and administrative barriers so you can focus
                on what matters: building great products and delivering results.
              </p>
            </div>
            <div
              className={`overflow-hidden rounded-xl shadow-lg animate-on-scroll ${introSection.isVisible ? "is-visible" : ""}`}
              style={{ transitionDelay: "0.2s" }}
            >
              <ServiceScene3D service="eor" />
            </div>
          </div>
        </div>
      </section>

      {/* ── ROI Metrics Banner ── */}
      <section className="bg-primary py-12">
        <div className="container">
          <div className="grid gap-8 grid-cols-2 md:grid-cols-5 text-center">
            {roiMetrics.map((stat) => (
              <AnimatedStat
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Key Services ── */}
      <section
        ref={servicesSection.ref as React.RefObject<HTMLElement>}
        className="bg-muted/30 py-16"
      >
        <div className="container">
          <div
            className={`mb-12 animate-on-scroll ${servicesSection.isVisible ? "is-visible" : ""}`}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Key EOR Services
            </h2>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Eight integrated services that cover every aspect of global
              employment — from rapid hiring to long-term GCC transition.
            </p>
          </div>

          <div
            ref={servicesStagger.ref as React.RefObject<HTMLDivElement>}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
          >
            {keyServices.map((svc, i) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.id}
                  data-ocid={`eor.services.item.${i + 1}`}
                  className={`${servicesStagger.getItemClass(
                    i,
                  )} group rounded-xl border border-border bg-card p-6 card-hover-lift flex flex-col gap-4`}
                  style={servicesStagger.getItemStyle(i)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-primary leading-tight">
                        {svc.metric}
                      </div>
                      <div className="text-xs text-muted-foreground leading-tight">
                        {svc.metricLabel}
                      </div>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold">{svc.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                    {svc.description}
                  </p>
                  <div className="mt-1">
                    <Badge
                      variant="outline"
                      className="border-primary/30 bg-primary/5 text-primary text-xs font-medium"
                    >
                      <Zap className="mr-1 h-3 w-3" />
                      {svc.impact}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── EOR vs GCC Comparison ── */}
      <section
        ref={comparisonSection.ref as React.RefObject<HTMLElement>}
        className="py-16"
      >
        <div className="container">
          <div
            className={`mb-12 text-center animate-on-scroll ${comparisonSection.isVisible ? "is-visible" : ""}`}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              EOR vs. GCC — Which is Right for You?
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              A side-by-side comparison to help you choose the best global
              employment strategy for your current stage and scale.
            </p>
          </div>

          <div
            className={`overflow-hidden rounded-xl border border-border bg-card animate-on-scroll ${comparisonSection.isVisible ? "is-visible" : ""}`}
            style={{ transitionDelay: "0.15s" }}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Factor
                    </th>
                    <th className="px-6 py-4 text-center font-semibold text-primary">
                      EOR
                    </th>
                    <th className="px-6 py-4 text-center font-semibold text-muted-foreground">
                      GCC
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <tr
                      key={row.factor}
                      className={`border-b border-border/60 ${i % 2 === 0 ? "bg-card" : "bg-muted/20"}`}
                    >
                      <td className="px-6 py-4 font-medium text-foreground">
                        {row.factor}
                      </td>
                      <td className="px-6 py-4 text-center text-primary font-semibold">
                        {row.eor}
                      </td>
                      <td className="px-6 py-4 text-center text-muted-foreground">
                        {row.gcc}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-primary/20 bg-primary/5 px-6 py-5">
            <p className="text-sm text-foreground/90">
              <strong className="text-primary">Common approach:</strong> Start
              with EOR for fast market entry, then transition to a GCC once your
              team reaches 40–50+ employees. Technsquare supports both models
              and guides the transition seamlessly.
            </p>
          </div>
        </div>
      </section>

      {/* ── Why Choose Technsquare EOR ── */}
      <section
        ref={whySection.ref as React.RefObject<HTMLElement>}
        className="bg-muted/30 py-16"
      >
        <div className="container">
          <div
            className={`mb-12 text-center animate-on-scroll ${whySection.isVisible ? "is-visible" : ""}`}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Why Choose Technsquare EOR?
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Four differentiators that set our Employer of Record services
              apart from generic providers.
            </p>
          </div>

          <div
            ref={whyStagger.ref as React.RefObject<HTMLDivElement>}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
          >
            {differentiators.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  data-ocid={`eor.why.item.${i + 1}`}
                  className={`${whyStagger.getItemClass(
                    i,
                  )} rounded-xl border border-border bg-card p-6 card-hover-lift flex flex-col gap-4`}
                  style={whyStagger.getItemStyle(i)}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Technology & Compliance Badges ── */}
      <section className="py-16">
        <div className="container">
          <div className="mb-10 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Technology & Compliance Standards
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Enterprise-grade security, privacy, and compliance frameworks that
              protect your data and your people.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {complianceBadges.map((badge) => (
              <Badge
                key={badge}
                variant="outline"
                className="border-primary/40 bg-primary/5 text-primary px-4 py-2 text-sm font-medium hover:bg-primary/10 transition-colors"
              >
                <Shield className="mr-1.5 h-3.5 w-3.5" />
                {badge}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section
        ref={processSection.ref as React.RefObject<HTMLElement>}
        className="bg-muted/30 py-16"
      >
        <div className="container">
          <div
            className={`mb-12 text-center animate-on-scroll ${processSection.isVisible ? "is-visible" : ""}`}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              How It Works
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              From requirement to operational team in as little as 10 days.
            </p>
          </div>

          <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((step, i) => (
              <div
                key={step.id}
                data-ocid={`eor.process.item.${i + 1}`}
                className={`stagger-item ${
                  processSection.isVisible ? "is-visible" : ""
                } rounded-xl border border-border bg-card p-6 card-hover-lift flex flex-col gap-3`}
                style={
                  {
                    "--stagger-delay": `${(i + 1) * 130}ms`,
                  } as React.CSSProperties
                }
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <span className="text-sm font-bold text-primary">
                      {step.num}
                    </span>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-primary/30 bg-primary/5 text-primary text-xs"
                  >
                    <Clock className="mr-1 h-3 w-3" />
                    {step.day}
                  </Badge>
                </div>
                <h3 className="font-semibold">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Technology Stack ── */}
      <section className="py-16">
        <div className="container">
          <div className="mb-10 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              EOR Technology Stack
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Enterprise-grade platforms powering payroll, compliance, HR, and
              global operations.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {techStack.map((cat, idx) => (
              <div
                key={cat.category}
                data-ocid={`eor.techstack.item.${idx + 1}`}
                className="rounded-xl border border-border bg-card p-6 card-hover-lift flex flex-col gap-3"
              >
                <h3 className="text-base font-semibold text-foreground">
                  {cat.category}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {cat.items.map((item) => (
                    <Badge
                      key={item}
                      variant="outline"
                      className="border-primary/40 bg-primary/5 text-primary text-xs font-medium hover:bg-primary/10 transition-colors"
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Case Study ── */}
      <section className="bg-muted/30 py-16">
        <div className="container">
          <div className="mb-10 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Featured Case Study
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Real results from a real EOR engagement.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-8 card-hover-lift">
            <div className="mb-6">
              <Badge
                variant="outline"
                className="border-primary/40 bg-primary/5 text-primary text-sm font-medium px-3 py-1"
              >
                {caseStudy.client}
              </Badge>
            </div>
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="flex flex-col gap-3">
                <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  Challenge
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {caseStudy.challenge}
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  Solution
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {caseStudy.solution}
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Result
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {caseStudy.result}
                </p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {caseStudy.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="border-primary/30 bg-primary/5 text-primary text-xs"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ Accordion ── */}
      <section className="py-16">
        <div className="container">
          <div className="mb-10 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Everything you need to know about our Employer of Record services.
            </p>
          </div>
          <div className="mx-auto max-w-3xl space-y-4">
            {faqs.map((faq, idx) => (
              <FAQItem key={faq.id} faq={faq} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        ref={ctaSection.ref as React.RefObject<HTMLElement>}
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
            <Globe className="mx-auto mb-6 h-14 w-14 text-sky-400" />
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
              Start Hiring Globally Today
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-white/80">
              Tell us where you need talent and we will have pre-vetted
              candidates ready for interview within 48 hours — fully compliant,
              fully supported, and ready to deliver.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                type="button"
                data-ocid="eor.cta.consultation_button"
                asChild
                className="btn-primary-gradient px-10 py-3 text-base font-bold"
              >
                <Link to="/consultation">
                  Get a Free EOR Consultation
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                type="button"
                data-ocid="eor.cta.download_button"
                variant="outline"
                asChild
                className="border-white/40 text-white hover:bg-white/10 px-8 py-3 text-base"
              >
                <Link to="/consultation">
                  Download EOR Guide
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
