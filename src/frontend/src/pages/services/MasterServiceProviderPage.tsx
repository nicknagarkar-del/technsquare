import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  Globe,
  Handshake,
  Landmark,
  Network,
  Rocket,
  Shield,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import ServiceScene3D from "../../components/3d/ServiceScene3D";
import PageHero from "../../components/PageHero";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { useStaggerAnimation } from "../../hooks/useStaggerAnimation";

const keyServices = [
  {
    icon: Users,
    title: "Contingent Workforce Strategy",
    description:
      "Design and execute a workforce strategy that aligns contingent talent to business cycles. We analyse demand patterns, skill gaps, and budget constraints to build a right-sized, flexible workforce model.",
    metric: "35%",
    metricLabel: "Cost Reduction",
  },
  {
    icon: Handshake,
    title: "Vendor Onboarding & Management",
    description:
      "Qualify, audit, and onboard sub-vendors through a rigorous scorecard framework. We manage ongoing performance reviews, capacity planning, and relationship governance so you never chase suppliers.",
    metric: "200+",
    metricLabel: "Vendors Managed",
  },
  {
    icon: Shield,
    title: "Compliance & Risk Management",
    description:
      "Enforce consistent compliance standards across every vendor and contractor in your ecosystem. From background checks and certification tracking to co-employment risk mitigation — we protect your brand and liability exposure.",
    metric: "98%",
    metricLabel: "Compliance Rate",
  },
  {
    icon: Landmark,
    title: "Rate Card Standardization",
    description:
      "Establish transparent, market-aligned rate cards by role, skill level, and geography. Eliminate invoice surprises, reduce markup variance, and create predictable budgeting for every project phase.",
    metric: "25%",
    metricLabel: "Savings via Standardization",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics & Reporting",
    description:
      "Real-time dashboards and executive-ready reports on vendor performance, time-to-fill, cost-per-hire, quality scores, and diversity metrics. Make data-driven decisions with confidence.",
    metric: "Real-Time",
    metricLabel: "Dashboard Access",
  },
  {
    icon: TrendingUp,
    title: "Workforce Forecasting",
    description:
      "Predictive workforce planning using historical data, project pipelines, and market intelligence. Anticipate hiring surges, avoid bench costs, and align talent supply to demand before gaps appear.",
    metric: "90%",
    metricLabel: "Forecast Accuracy",
  },
  {
    icon: FileText,
    title: "Contract Lifecycle Management",
    description:
      "End-to-end contract administration — from SOW creation and amendment tracking to renewal alerts and termination compliance. Every agreement is digitised, searchable, and audit-ready.",
    metric: "100%",
    metricLabel: "Digital Audit Trail",
  },
  {
    icon: Network,
    title: "Technology & VMS Integration",
    description:
      "Seamless integration with your existing Vendor Management System (VMS), ATS, HRIS, and finance platforms. We configure workflows, automate data sync, and eliminate manual re-entry across systems.",
    metric: "48hr",
    metricLabel: "Integration SLA",
  },
];

const roiMetrics = [
  { value: "30%", label: "Cost Savings Achieved" },
  { value: "98%", label: "Compliance Rate" },
  { value: "200+", label: "Vendors Managed" },
  { value: "48hr", label: "Response SLA" },
  { value: "60%", label: "Reduction in Overhead" },
];

const comparisonRows = [
  {
    factor: "Vendor Management",
    msp: "Single accountable partner",
    direct: "Fragmented across departments",
  },
  {
    factor: "Billing & Invoicing",
    msp: "One consolidated invoice",
    direct: "Multiple vendor invoices",
  },
  {
    factor: "Rate Consistency",
    msp: "Standardised rate cards",
    direct: "Ad-hoc negotiations per hire",
  },
  {
    factor: "Compliance Tracking",
    msp: "Centralised, automated",
    direct: "Manual, inconsistent",
  },
  {
    factor: "Performance Visibility",
    msp: "Real-time dashboards",
    direct: "Sporadic reporting",
  },
  { factor: "Risk Exposure", msp: "Absorbed by MSP", direct: "Born by client" },
  {
    factor: "Scalability",
    msp: "Elastic, on-demand",
    direct: "Fixed internal capacity",
  },
];

const differentiators = [
  {
    icon: Globe,
    title: "Global Reach, Local Execution",
    description:
      "Operate across India, Asia Pacific, and North America with local programme managers who understand regional labour markets, compliance nuances, and cultural dynamics.",
  },
  {
    icon: Briefcase,
    title: "Single Point of Accountability",
    description:
      "One contract, one invoice, one escalation path. Technsquare absorbs the complexity of multi-vendor ecosystems so your procurement and HR teams can focus on strategic priorities.",
  },
  {
    icon: Zap,
    title: "Technology-First Delivery",
    description:
      "We do not just manage vendors — we optimise them. Our VMS integrations, AI-driven matching, and predictive analytics turn your contingent workforce into a competitive advantage.",
  },
  {
    icon: Rocket,
    title: "Rapid Programme Stand-Up",
    description:
      "Launch a fully operational MSP programme in 4–6 weeks. Our proven playbooks, pre-qualified vendor networks, and templated contracts compress implementation timelines by 50%.",
  },
];

const complianceBadges = [
  "ISO 9001",
  "ISO 27001",
  "SOC 2 Type II",
  "GDPR Compliant",
  "APAC Labour Law Expertise",
  "US FLSA & IRS Compliance",
];

const howItWorks = [
  {
    num: "01",
    title: "Workforce Audit",
    desc: "We analyse your current vendor landscape, spend patterns, compliance gaps, and workforce demand cycles to build a baseline and identify quick wins.",
    day: "Week 1",
  },
  {
    num: "02",
    title: "Vendor Consolidation",
    desc: "Qualify and onboard a curated vendor panel aligned to your skill needs and geographic footprint. Retire underperforming suppliers and negotiate standardised rate cards.",
    day: "Weeks 2–4",
  },
  {
    num: "03",
    title: "Process Standardization",
    desc: "Deploy unified SOW templates, onboarding checklists, compliance workflows, and billing protocols across every vendor and engagement type.",
    day: "Weeks 4–6",
  },
  {
    num: "04",
    title: "Continuous Optimization",
    desc: "Monthly business reviews, quarterly vendor scorecards, and annual rate-card benchmarking ensure your programme improves in cost, quality, and speed over time.",
    day: "Ongoing",
  },
];

const techStack = [
  {
    category: "VMS Platforms",
    tools: ["SAP Fieldglass", "Beeline", "Workday"],
  },
  {
    category: "Analytics",
    tools: ["Power BI", "Tableau", "Azure Analytics"],
  },
  {
    category: "Compliance",
    tools: ["DocuSign", "ServiceNow", "Workday"],
  },
  {
    category: "Integration",
    tools: ["REST APIs", "Microsoft Graph", "Oracle Fusion"],
  },
];

export default function MasterServiceProviderPage() {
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
  const techSection = useScrollAnimation({ threshold: 0.08 });
  const ctaSection = useScrollAnimation({ threshold: 0.2 });

  return (
    <div>
      <PageHero
        imageSrc="/assets/generated/hero-msp.dim_1920x800.png"
        title="Master Service Provider"
        subtitle="One Partner. Every Vendor. Total Visibility. Simplify your contingent workforce ecosystem with a single accountable MSP that drives cost savings, compliance, and operational excellence."
        overlayColor="from-[#0a1628]/90 via-blue-900/70 to-blue-700/40"
        scene3DType="msp"
      />

      {/* ── What is MSP? ── */}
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
                  Vendor Simplification, Enterprise Scale
                </span>
              </div>
              <h2 className="mb-6 text-3xl font-bold tracking-tight">
                What is a Master Service Provider?
              </h2>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                A Master Service Provider (MSP) is a strategic partner that
                assumes full accountability for managing your contingent
                workforce ecosystem — from staffing suppliers and independent
                contractors to statement-of-work (SOW) vendors and project-based
                consultants. Technsquare acts as the single point of contact,
                absorbing the operational complexity of multi-vendor
                environments so your internal teams can focus on core business
                outcomes.
              </p>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Our MSP model integrates Vendor Management System (VMS)
                technology with dedicated programme managers who oversee SLAs,
                billing consolidation, risk tracking, and supplier diversity
                reporting. Clients benefit from standardised onboarding, unified
                invoicing, real-time talent pipeline visibility, and a single
                escalation path — eliminating the operational friction of
                managing dozens of staffing vendors independently.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Whether you are running a transformation programme across
                multiple geographies or need a single point of accountability
                for 200+ contractors, Technsquare&apos;s MSP framework scales to
                match your complexity while delivering measurable cost reduction
                and compliance confidence.
              </p>
            </div>
            <div
              className={`overflow-hidden rounded-xl shadow-lg animate-on-scroll ${introSection.isVisible ? "is-visible" : ""}`}
              style={{ transitionDelay: "0.2s" }}
            >
              <ServiceScene3D service="msp" />
            </div>
          </div>
        </div>
      </section>

      {/* ── ROI Metrics Banner ── */}
      <section className="bg-primary py-12">
        <div className="container">
          <div className="grid gap-8 grid-cols-2 md:grid-cols-5 text-center">
            {roiMetrics.map((stat) => (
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
              Key MSP Services
            </h2>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Eight integrated services that transform fragmented vendor
              ecosystems into a streamlined, cost-optimised, and fully compliant
              workforce engine.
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
                  key={svc.title}
                  data-ocid={`msp.services.item.${i + 1}`}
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
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Technology Stack ── */}
      <section
        ref={techSection.ref as React.RefObject<HTMLElement>}
        className="py-16"
      >
        <div className="container">
          <div
            className={`mb-12 text-center animate-on-scroll ${techSection.isVisible ? "is-visible" : ""}`}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Technology Stack
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Enterprise-grade platforms and integrations that power our MSP
              delivery, analytics, and compliance operations.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {techStack.map((group, i) => (
              <div
                key={group.category}
                data-ocid={`msp.tech.item.${i + 1}`}
                className={`stagger-item ${techSection.isVisible ? "is-visible" : ""} rounded-xl border border-border bg-card p-6 card-hover-lift`}
                style={
                  {
                    "--stagger-delay": `${(i + 1) * 120}ms`,
                  } as React.CSSProperties
                }
              >
                <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-primary">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.tools.map((tool) => (
                    <Badge
                      key={tool}
                      variant="outline"
                      className="border-primary/40 bg-primary/5 text-primary text-xs font-medium hover:bg-primary/10 transition-colors"
                    >
                      {tool}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MSP vs Direct Hire Comparison ── */}
      <section
        ref={comparisonSection.ref as React.RefObject<HTMLElement>}
        className="bg-muted/30 py-16"
      >
        <div className="container">
          <div
            className={`mb-12 text-center animate-on-scroll ${comparisonSection.isVisible ? "is-visible" : ""}`}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              MSP vs. Direct Hire — Which is Right for You?
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              A side-by-side comparison to help you choose the best workforce
              management strategy for your scale, complexity, and risk profile.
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
                      MSP
                    </th>
                    <th className="px-6 py-4 text-center font-semibold text-muted-foreground">
                      Direct Hire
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
                        {row.msp}
                      </td>
                      <td className="px-6 py-4 text-center text-muted-foreground">
                        {row.direct}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-primary/20 bg-primary/5 px-6 py-5">
            <p className="text-sm text-foreground/90">
              <strong className="text-primary">Best fit:</strong> MSP is ideal
              for organisations with 50+ contingent workers, multi-vendor
              complexity, or cross-border compliance requirements. Direct hire
              works for small, stable teams with simple procurement processes.
              Many clients start with MSP and layer in EOR or GCC as they scale.
            </p>
          </div>
        </div>
      </section>

      {/* ── Why Choose Technsquare MSP ── */}
      <section
        ref={whySection.ref as React.RefObject<HTMLElement>}
        className="py-16"
      >
        <div className="container">
          <div
            className={`mb-12 text-center animate-on-scroll ${whySection.isVisible ? "is-visible" : ""}`}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Why Choose Technsquare MSP?
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Four differentiators that set our Master Service Provider
              programme apart from generic staffing vendors.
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
                  key={item.title}
                  data-ocid={`msp.why.item.${i + 1}`}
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

      {/* ── Featured Case Study ── */}
      <section className="bg-muted/30 py-16">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Featured Case Study
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Real outcomes from a global financial services client that
              transformed its contingent workforce with Technsquare MSP.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div className="rounded-xl border border-border bg-card p-8 card-hover-lift">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/5 px-4 py-1.5 mb-6">
                <Briefcase className="h-3.5 w-3.5 text-primary shrink-0" />
                <span className="text-sm font-semibold text-primary">
                  Global Financial Services
                </span>
              </div>
              <h3 className="mb-4 text-xl font-bold">
                Consolidating 40+ Staffing Vendors into a Single MSP Programme
              </h3>
              <p className="mb-4 text-sm text-muted-foreground leading-relaxed">
                A Fortune 500 financial services firm was managing over 40
                staffing vendors across 12 countries, resulting in inconsistent
                rates, compliance gaps, and fragmented reporting. Technsquare
                designed and deployed a unified MSP programme in 6 weeks,
                consolidating vendor relationships, standardising rate cards,
                and implementing a real-time analytics dashboard.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="rounded-lg bg-primary/5 border border-primary/20 px-4 py-3 text-center">
                  <div className="text-2xl font-bold text-primary">32%</div>
                  <div className="text-xs text-muted-foreground">
                    Cost Reduction
                  </div>
                </div>
                <div className="rounded-lg bg-primary/5 border border-primary/20 px-4 py-3 text-center">
                  <div className="text-2xl font-bold text-primary">6 Weeks</div>
                  <div className="text-xs text-muted-foreground">
                    Programme Launch
                  </div>
                </div>
                <div className="rounded-lg bg-primary/5 border border-primary/20 px-4 py-3 text-center">
                  <div className="text-2xl font-bold text-primary">99.2%</div>
                  <div className="text-xs text-muted-foreground">
                    Compliance Rate
                  </div>
                </div>
                <div className="rounded-lg bg-primary/5 border border-primary/20 px-4 py-3 text-center">
                  <div className="text-2xl font-bold text-primary">40→8</div>
                  <div className="text-xs text-muted-foreground">
                    Vendors Consolidated
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The client now enjoys a single invoice, a standardised
                onboarding experience for every contractor, and monthly
                executive dashboards showing cost-per-hire, time-to-fill, and
                vendor quality scores.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="rounded-xl border border-border bg-card p-6 card-hover-lift">
                <h4 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary">
                  <CheckCircle2 className="h-4 w-4" />
                  Client Challenges
                </h4>
                <ul className="space-y-2">
                  {[
                    "Fragmented vendor management across 12 countries",
                    "No standardised rate cards — invoice variance of 40%+",
                    "Compliance audits failing due to inconsistent documentation",
                    "No visibility into contingent workforce spend or quality",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-border bg-card p-6 card-hover-lift">
                <h4 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary">
                  <CheckCircle2 className="h-4 w-4" />
                  Technsquare Solutions
                </h4>
                <ul className="space-y-2">
                  {[
                    "Curated vendor panel of 8 pre-qualified suppliers",
                    "Standardised rate cards by role, level, and geography",
                    "Automated compliance tracking with audit-ready documentation",
                    "Real-time Power BI dashboard for spend and quality metrics",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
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
              protect your data and your workforce.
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
              From audit to optimised programme in as little as 6 weeks.
            </p>
          </div>

          <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((step, i) => (
              <div
                key={step.num}
                data-ocid={`msp.process.item.${i + 1}`}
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
            <Network className="mx-auto mb-6 h-14 w-14 text-sky-400" />
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
              Simplify Your Vendor Ecosystem Today
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-white/80">
              Let us audit your current contingent workforce programme and show
              you exactly where cost, compliance, and visibility improvements
              can be made — no obligation, full confidentiality.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                type="button"
                data-ocid="msp.cta.consultation_button"
                asChild
                className="btn-primary-gradient px-10 py-3 text-base font-bold"
              >
                <Link to="/consultation">
                  Get a Free MSP Assessment
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                type="button"
                data-ocid="msp.cta.download_button"
                variant="outline"
                asChild
                className="border-white/40 text-white hover:bg-white/10 px-8 py-3 text-base"
              >
                <Link to="/consultation">
                  Download MSP Guide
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
