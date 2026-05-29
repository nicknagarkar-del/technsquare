import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock,
  Cpu,
  FileText,
  Globe,
  Landmark,
  Layers,
  MapPin,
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
    icon: Building2,
    title: "Dedicated Offshore Team Setup",
    description:
      "End-to-end establishment of your dedicated offshore centre — from entity registration and office fit-out to IT infrastructure and security hardening — so your team is productive from week one.",
    metric: "90 days",
    metricLabel: "Avg. Setup-to-Operational",
  },
  {
    icon: Users,
    title: "Talent Acquisition & Onboarding",
    description:
      "Access 1.4 million engineering graduates annually across Hyderabad, Pune, and Nagpur. Our recruitment pipelines and employer brand campaigns deliver pre-vetted talent at scale.",
    metric: "1.4M+",
    metricLabel: "Graduates / Year",
  },
  {
    icon: FileText,
    title: "IP Ownership & Legal Framework",
    description:
      "Ironclad IP protection from day one — assignment clauses, invention agreements, and data-residency policies that ensure every line of code and every patent belongs to you.",
    metric: "Zero",
    metricLabel: "IP Disputes",
  },
  {
    icon: Layers,
    title: "Infrastructure & Workspace",
    description:
      "Enterprise-grade IT infrastructure, SOC 2-aligned security architecture, collaboration tooling, and ergonomic workspaces designed for hybrid distributed teams.",
    metric: "99.9%",
    metricLabel: "Uptime SLA",
  },
  {
    icon: Landmark,
    title: "HR & Payroll Management",
    description:
      "Full-spectrum HR operations — compensation benchmarking, benefits administration, performance cycles, and retention programmes — aligned to parent-company standards.",
    metric: "100%",
    metricLabel: "Payroll Accuracy",
  },
  {
    icon: Shield,
    title: "Compliance & Governance",
    description:
      "Local labour law, tax, FEMA, and corporate governance compliance managed by in-country legal experts. Regular audits and board reporting keep you audit-ready.",
    metric: "SOC 2",
    metricLabel: "Certified",
  },
  {
    icon: Rocket,
    title: "Knowledge Transfer Programs",
    description:
      "Structured onboarding, shadowing, and reverse-mentorship programmes that accelerate domain knowledge transfer and cultural alignment between onshore and offshore teams.",
    metric: "4×",
    metricLabel: "Faster Ramp-Up",
  },
  {
    icon: TrendingUp,
    title: "GCC Scaling & Optimization",
    description:
      "Continuous operational excellence — capacity planning, cost benchmarking, process automation, and innovation-lab incubation that evolve your GCC from delivery centre to R&D engine.",
    metric: "30+",
    metricLabel: "GCCs Optimised",
  },
];

const roiMetrics = [
  { value: "40%", label: "Cost Reduction vs On-Shore" },
  { value: "6 mo", label: "Typical Setup Timeline" },
  { value: "15+", label: "Countries Supported" },
  { value: "500+", label: "GCC Professionals Placed" },
  { value: "98%", label: "Client Retention Rate" },
];

const comparisonRows = [
  { factor: "Speed to Start", gcc: "6–18 months", eor: "Days to weeks" },
  { factor: "Legal Entity Needed", gcc: "Yes", eor: "No" },
  { factor: "Control Level", gcc: "Full", eor: "Moderate" },
  {
    factor: "IP Ownership",
    gcc: "Direct",
    eor: "Contractual (via assignment)",
  },
  { factor: "Compliance Burden", gcc: "You manage it", eor: "EOR manages it" },
  { factor: "Cost at Scale", gcc: "Lower", eor: "Higher (fees add up)" },
  { factor: "Exit Flexibility", gcc: "Complex", eor: "Easy" },
];

const differentiators = [
  {
    icon: Globe,
    title: "Deep Local Ecosystem",
    description:
      "Long-standing relationships with top engineering colleges, government bodies, and real-estate partners across Hyderabad, Pune, and Nagpur — giving you first access to talent and faster approvals.",
  },
  {
    icon: Cpu,
    title: "Technology-First Operations",
    description:
      "We do not just set up offices — we architect digital workplaces. Azure AD, Microsoft 365, ServiceNow, Jira, Confluence, and Tableau are configured out-of-the-box for enterprise collaboration.",
  },
  {
    icon: Zap,
    title: "COO-Level Governance",
    description:
      "A dedicated Technsquare operations leader sits in your GCC, managing KPIs, sprint cadence, and stakeholder reporting as if they were your own employee — not a distant vendor.",
  },
  {
    icon: ArrowRight,
    title: "EOR-to-GCC Transition",
    description:
      "Already using our EOR? We offer a seamless, zero-disruption migration path when your team crosses the 40–50 employee threshold — preserving talent, IP, and institutional knowledge.",
  },
];

const complianceBadges = [
  "SOC 2 Type II",
  "ISO 27001",
  "GDPR Compliant",
  "Local Labour Law Expertise",
  "FEMA / RBI Compliance",
  "Corporate Governance Audits",
];

const howItWorks = [
  {
    num: "01",
    title: "Needs Assessment",
    desc: "We analyse your technology roadmap, headcount plans, and compliance requirements to design a GCC blueprint tailored to your business case and risk appetite.",
    day: "Week 1",
  },
  {
    num: "02",
    title: "Center Design",
    desc: "Entity formation, location selection, office design, IT architecture, and security framework — every detail planned before a single hire is made.",
    day: "Weeks 2–8",
  },
  {
    num: "03",
    title: "Talent Deployment",
    desc: "Parallel recruitment sprints, structured interviews, and accelerated onboarding. Your first engineers are at their desks within 90 days of kick-off.",
    day: "Weeks 8–14",
  },
  {
    num: "04",
    title: "Operations Handover",
    desc: "Full operational governance, KPI dashboards, and continuous improvement cycles kick in. Your GCC is now a self-sustaining innovation engine.",
    day: "Week 14+",
  },
];

const techStack = [
  { category: "Cloud", items: ["Azure", "AWS", "Oracle Cloud"] },
  {
    category: "Microsoft",
    items: ["Dynamics 365", "Power BI", "Azure DevOps"],
  },
  { category: "AI / ML", items: ["TensorFlow", "PyTorch", "Azure AI"] },
  { category: "Semiconductor", items: ["VLSI Design", "Embedded Systems"] },
];

const caseStudy = {
  client: "Fortune 500 Healthcare Enterprise",
  challenge:
    "Needed a 200-person GCC in India to accelerate product engineering and reduce R&D costs by 35% within 18 months.",
  solution:
    "Technsquare designed a full GCC in Hyderabad — entity setup, talent acquisition, Azure-based DevOps toolchain, and SOC 2 security framework — operational in 84 days.",
  outcomes: [
    { value: "84 days", label: "Setup-to-Operational" },
    { value: "42%", label: "R&D Cost Reduction" },
    { value: "200+", label: "Engineers Hired" },
    { value: "12", label: "Products Shipped in Year 1" },
  ],
};

export default function GlobalCapabilityCenterPage() {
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
  const caseStudySection = useScrollAnimation({ threshold: 0.1 });
  const ctaSection = useScrollAnimation({ threshold: 0.2 });

  return (
    <div>
      <PageHero
        imageSrc="/assets/generated/hero-gcc.dim_1920x800.png"
        title="Global Capability Centers"
        subtitle="Build Your Own Offshore Innovation Engine — Full Control, Full IP, Full Scale."
        overlayColor="from-[#0a1628]/90 via-indigo-900/70 to-indigo-700/40"
        scene3DType="gcc"
      />

      {/* ── What is a GCC? ── */}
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
                  Strategic Offshore Expansion
                </span>
              </div>
              <h2 className="mb-6 text-3xl font-bold tracking-tight">
                What is a Global Capability Center?
              </h2>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                A Global Capability Center (GCC) is your own legal entity and
                delivery centre in another country — typically India — where you
                directly employ talent, own the infrastructure, and control
                every aspect of operations. Unlike outsourcing or staff
                augmentation, a GCC is a strategic asset: your IP, your culture,
                your governance.
              </p>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Technsquare specialises in end-to-end GCC setup, governance, and
                continuous optimisation for Fortune 500 enterprises. We manage
                every aspect of GCC establishment — entity formation, talent
                acquisition, infrastructure setup, operational governance, and
                IP protection frameworks — transforming offshore presence from a
                cost-centre into a strategic innovation engine.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our GCC clients benefit from access to 1.4 million engineering
                graduates per year across Hyderabad, Pune, and Nagpur, supported
                by Technsquare&apos;s recruitment pipelines and
                employer-of-record services. We design performance frameworks
                aligned to parent-company KPIs and provide COO-level operational
                support to ensure your GCC contributes to core product and
                delivery milestones from day one.
              </p>
            </div>
            <div
              className={`overflow-hidden rounded-xl shadow-lg animate-on-scroll ${introSection.isVisible ? "is-visible" : ""}`}
              style={{ transitionDelay: "0.2s" }}
            >
              <ServiceScene3D service="gcc" />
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
              Key GCC Services
            </h2>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Eight integrated services that cover every phase of GCC
              establishment, from initial feasibility study to continuous
              optimisation.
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
                  data-ocid={`gcc.services.item.${i + 1}`}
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
      <section className="py-16">
        <div className="container">
          <div className="mb-10 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Technology Stack by Category
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Enterprise-grade tooling configured out-of-the-box for every GCC
              we establish.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {techStack.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-border bg-card p-6 card-hover-lift flex flex-col gap-4"
              >
                <h3 className="text-lg font-semibold text-primary">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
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

      {/* ── GCC vs EOR Comparison ── */}
      <section
        ref={comparisonSection.ref as React.RefObject<HTMLElement>}
        className="bg-muted/30 py-16"
      >
        <div className="container">
          <div
            className={`mb-12 text-center animate-on-scroll ${comparisonSection.isVisible ? "is-visible" : ""}`}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              GCC vs. EOR — Which is Right for You?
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
                      GCC
                    </th>
                    <th className="px-6 py-4 text-center font-semibold text-muted-foreground">
                      EOR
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
                        {row.gcc}
                      </td>
                      <td className="px-6 py-4 text-center text-muted-foreground">
                        {row.eor}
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

      {/* ── Why Choose Technsquare GCC ── */}
      <section
        ref={whySection.ref as React.RefObject<HTMLElement>}
        className="py-16"
      >
        <div className="container">
          <div
            className={`mb-12 text-center animate-on-scroll ${whySection.isVisible ? "is-visible" : ""}`}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Why Choose Technsquare GCC?
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Four differentiators that set our Global Capability Center
              services apart from generic setup providers.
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
                  data-ocid={`gcc.why.item.${i + 1}`}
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
      <section className="bg-muted/30 py-16">
        <div className="container">
          <div className="mb-10 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Technology & Compliance Standards
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Enterprise-grade security, privacy, and compliance frameworks that
              protect your data, your people, and your IP.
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
        className="py-16"
      >
        <div className="container">
          <div
            className={`mb-12 text-center animate-on-scroll ${processSection.isVisible ? "is-visible" : ""}`}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              How It Works
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              From feasibility study to fully operational GCC in as little as 90
              days.
            </p>
          </div>

          <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((step, i) => (
              <div
                key={step.num}
                data-ocid={`gcc.process.item.${i + 1}`}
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

      {/* ── Featured Case Study ── */}
      <section
        ref={caseStudySection.ref as React.RefObject<HTMLElement>}
        className="bg-muted/30 py-16"
      >
        <div className="container">
          <div
            className={`mb-12 text-center animate-on-scroll ${caseStudySection.isVisible ? "is-visible" : ""}`}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Featured Case Study
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Real outcomes from a Fortune 500 healthcare enterprise that
              partnered with Technsquare to build a world-class GCC.
            </p>
          </div>

          <div
            className={`rounded-xl border border-border bg-card overflow-hidden animate-on-scroll ${caseStudySection.isVisible ? "is-visible" : ""}`}
            style={{ transitionDelay: "0.15s" }}
          >
            <div className="grid lg:grid-cols-2">
              <div className="p-8 flex flex-col gap-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/5 px-4 py-1.5 w-fit">
                  <Building2 className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span className="text-sm font-semibold text-primary">
                    {caseStudy.client}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">The Challenge</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {caseStudy.challenge}
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">
                    Technsquare Solution
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {caseStudy.solution}
                  </p>
                </div>
              </div>
              <div className="bg-muted/40 border-t lg:border-t-0 lg:border-l border-border p-8 flex flex-col justify-center">
                <h3 className="text-lg font-semibold mb-6 text-center">
                  Outcomes Delivered
                </h3>
                <div className="grid grid-cols-2 gap-6 text-center">
                  {caseStudy.outcomes.map((o) => (
                    <div key={o.label}>
                      <div className="text-2xl font-bold text-primary leading-tight">
                        {o.value}
                      </div>
                      <div className="text-sm text-muted-foreground leading-tight mt-1">
                        {o.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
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
              Start Building Your GCC Today
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-white/80">
              Share your headcount targets and technology roadmap and we will
              deliver a tailored GCC blueprint within 7 days — including
              location analysis, cost model, and 90-day execution plan.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                type="button"
                data-ocid="gcc.cta.consultation_button"
                asChild
                className="btn-primary-gradient px-10 py-3 text-base font-bold"
              >
                <Link to="/consultation">
                  Get a Free GCC Blueprint
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                type="button"
                data-ocid="gcc.cta.download_button"
                variant="outline"
                asChild
                className="border-white/40 text-white hover:bg-white/10 px-8 py-3 text-base"
              >
                <Link to="/consultation">
                  Download GCC Guide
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
