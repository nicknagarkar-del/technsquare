import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  Award,
  BarChart,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  Database,
  Globe,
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

const engagementModels = [
  {
    icon: Users,
    title: "Dedicated Team",
    color: "bg-blue-500/10 border-blue-500/30",
    iconColor: "text-blue-400",
    description:
      "A fully dedicated offshore engineering team that operates as a seamless extension of your in-house capability. Ideal for long-running product programmes, GCC setups, and sustained R&D delivery.",
    points: [
      "Dedicated delivery manager & technical lead",
      "Full-time allocation — no shared resource dilution",
      "IP-secured environment aligned to your security policies",
      "Monthly performance reviews & KPI reporting",
    ],
  },
  {
    icon: Clock,
    title: "Time & Material",
    color: "bg-emerald-500/10 border-emerald-500/30",
    iconColor: "text-emerald-400",
    description:
      "Flexible resource engagement billed on actual effort — perfect for agile projects with evolving scope, sprint-by-sprint delivery, and skill needs that vary across phases of a programme.",
    points: [
      "Scale up or down at sprint boundaries",
      "Transparent time-tracking & weekly billing",
      "Access to full Technsquare specialist bench",
      "No penalty for scope change or resource swap",
    ],
  },
  {
    icon: Briefcase,
    title: "Project-Based",
    color: "bg-amber-500/10 border-amber-500/30",
    iconColor: "text-amber-400",
    description:
      "Fixed-price, fixed-scope staffing engagement with defined deliverables, timelines, and contractual milestones. Provides budget certainty for well-scoped software delivery initiatives.",
    points: [
      "Fixed price with milestone-based payments",
      "Defined SOW with agreed acceptance criteria",
      "Managed risk through structured change control",
      "Guaranteed delivery SLAs with escalation paths",
    ],
  },
];

const talentCategories = [
  {
    icon: Code2,
    title: "Full Stack Developers",
    desc: "Front-to-back engineers proficient in modern web frameworks and API development.",
    skills: ["React", "Node.js", ".NET", "Java", "TypeScript"],
  },
  {
    icon: Zap,
    title: "Cloud Engineers",
    desc: "Certified cloud architects and DevOps engineers across AWS, Azure, and GCP.",
    skills: ["Azure", "AWS", "GCP", "Terraform", "Kubernetes"],
  },
  {
    icon: BarChart,
    title: "Data Scientists",
    desc: "ML engineers, data analysts, and AI specialists who build production models.",
    skills: ["Python", "TensorFlow", "Spark", "SQL", "Azure ML"],
  },
  {
    icon: Shield,
    title: "DevOps Engineers",
    desc: "Platform and reliability engineers who automate infrastructure and deployments.",
    skills: ["GitHub Actions", "ArgoCD", "Ansible", "Docker", "Prometheus"],
  },
  {
    icon: Award,
    title: "QA Engineers",
    desc: "Automation-first QA specialists covering functional, performance, and security testing.",
    skills: ["Selenium", "Playwright", "JMeter", "OWASP ZAP", "Cypress"],
  },
  {
    icon: Database,
    title: "Business Analysts",
    desc: "Domain-experienced BAs bridging business requirements and technical delivery.",
    skills: ["JIRA", "Confluence", "BPMN", "SQL", "Power BI"],
  },
];

const hiringSteps = [
  {
    num: "01",
    title: "Requirement Analysis",
    desc: "We run a structured discovery session to understand your technical stack, team dynamics, project context, and must-have vs nice-to-have skills for the role.",
  },
  {
    num: "02",
    title: "Candidate Shortlist",
    desc: "Our talent team taps the Technsquare bench and active pipeline to shortlist pre-screened candidates, sharing profiles within 48-72 hours of requirement sign-off.",
  },
  {
    num: "03",
    title: "Technical Interview",
    desc: "You conduct a focused technical interview with each shortlisted candidate — we provide interview guides, time-zone-friendly scheduling, and feedback capture support.",
  },
  {
    num: "04",
    title: "Onboarding",
    desc: "Selected engineers are onboarded within 5-10 business days — access provisioned, tools configured, team introductions made, and a 30-day integration milestone set.",
  },
];

const outcomes = [
  { value: "2,000+", label: "Engineers Placed Globally" },
  { value: "<10 days", label: "Avg Onboarding Time" },
  { value: "97%", label: "Client Satisfaction Score" },
  { value: "18+", label: "Countries Served" },
];

export default function StaffAugmentationPage() {
  const introSection = useScrollAnimation({ threshold: 0.1 });
  const modelsSection = useScrollAnimation({ threshold: 0.08 });
  const modelsStagger = useStaggerAnimation(engagementModels.length, {
    staggerDelay: 130,
  });
  const talentSection = useScrollAnimation({ threshold: 0.08 });
  const talentStagger = useStaggerAnimation(talentCategories.length, {
    staggerDelay: 100,
  });
  const hiringSection = useScrollAnimation({ threshold: 0.08 });
  const statsSection = useScrollAnimation({ threshold: 0.1 });
  const ctaSection = useScrollAnimation({ threshold: 0.2 });

  return (
    <div>
      <PageHero
        imageSrc="/assets/generated/hero-staff-augmentation.dim_1920x800.png"
        title="Staff Augmentation Services"
        subtitle="Scale your team with pre-vetted, top-tier IT professionals from a global talent pool — on demand, on time"
        overlayColor="from-[#0a1628]/90 via-blue-900/70 to-blue-700/40"
        scene3DType="staff"
      />

      {/* ── Intro ── */}
      <section
        ref={introSection.ref as React.RefObject<HTMLElement>}
        className="py-16"
      >
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2">
            <div
              className={`animate-on-scroll ${introSection.isVisible ? "is-visible" : ""}`}
            >
              <h2 className="mb-6 text-3xl font-bold tracking-tight">
                Flexible Staffing Solutions That Scale With Your Ambition
              </h2>
              <p className="mb-4 text-muted-foreground">
                Technsquare's staff augmentation services give enterprises
                immediate access to highly skilled IT professionals who
                integrate seamlessly with your existing teams. Whether you need
                to close a skill gap, accelerate a delivery milestone, or build
                a long-term offshore capability, we have the talent, the
                process, and the global footprint to make it happen.
              </p>
              <p className="mb-4 text-muted-foreground">
                Our talent pool spans the full technology spectrum — Microsoft
                .NET and Azure architects, Oracle Cloud consultants, AI/ML
                engineers, semiconductor design engineers, DevOps specialists,
                and full-stack developers. Every professional is put through a
                rigorous multi-stage assessment covering technical competency,
                domain knowledge, communication skills, and cultural alignment
                before placement.
              </p>
              <p className="text-muted-foreground">
                With delivery centres in Hyderabad, Pune, and Nagpur, and teams
                across Dubai, Singapore, and North America, we provide on-site,
                hybrid, and fully remote engagement models that meet your
                data-security requirements, time-zone preferences, and
                collaboration workflows — with typical onboarding completed in
                under 10 business days.
              </p>
            </div>
            <div
              className={`overflow-hidden rounded-xl shadow-lg animate-on-scroll ${introSection.isVisible ? "is-visible" : ""}`}
              style={{ transitionDelay: "0.2s" }}
            >
              <ServiceScene3D service="staff-aug" />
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

      {/* ── Engagement Models ── */}
      <section
        ref={modelsSection.ref as React.RefObject<HTMLElement>}
        className="bg-muted/30 py-16"
      >
        <div className="container">
          <h2
            className={`mb-4 text-center text-3xl font-bold tracking-tight animate-on-scroll ${modelsSection.isVisible ? "is-visible" : ""}`}
          >
            Engagement Models
          </h2>
          <p
            className={`mb-12 text-center text-muted-foreground max-w-2xl mx-auto animate-on-scroll ${modelsSection.isVisible ? "is-visible" : ""}`}
            style={{ transitionDelay: "0.1s" }}
          >
            Three flexible models that align resourcing cost to your project
            phase, budget, and risk appetite.
          </p>
          <div
            ref={modelsStagger.ref as React.RefObject<HTMLDivElement>}
            className="grid gap-8 md:grid-cols-3"
          >
            {engagementModels.map((model, i) => {
              const Icon = model.icon;
              return (
                <div
                  key={model.title}
                  className={`${modelsStagger.getItemClass(
                    i,
                  )} rounded-xl border ${model.color} bg-card p-6 card-hover-lift flex flex-col gap-4`}
                  style={modelsStagger.getItemStyle(i)}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-card border ${model.color}`}
                    >
                      <Icon className={`h-6 w-6 ${model.iconColor}`} />
                    </div>
                    <h3 className="text-lg font-semibold">{model.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {model.description}
                  </p>
                  <ul className="mt-auto space-y-2">
                    {model.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span className="text-foreground/90">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Talent Categories ── */}
      <section
        ref={talentSection.ref as React.RefObject<HTMLElement>}
        className="py-16"
      >
        <div className="container">
          <h2
            className={`mb-4 text-center text-3xl font-bold tracking-tight animate-on-scroll ${talentSection.isVisible ? "is-visible" : ""}`}
          >
            Talent Categories
          </h2>
          <p
            className={`mb-12 text-center text-muted-foreground max-w-2xl mx-auto animate-on-scroll ${talentSection.isVisible ? "is-visible" : ""}`}
            style={{ transitionDelay: "0.1s" }}
          >
            Six specialist engineering disciplines, each with a deep bench of
            assessed professionals ready to deploy.
          </p>
          <div
            ref={talentStagger.ref as React.RefObject<HTMLDivElement>}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {talentCategories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.title}
                  className={`${talentStagger.getItemClass(
                    i,
                  )} rounded-xl border border-border bg-card p-6 card-hover-lift flex flex-col gap-3`}
                  style={talentStagger.getItemStyle(i)}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-colors hover:bg-primary/20">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-semibold">{cat.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{cat.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {cat.skills.map((s) => (
                      <Badge
                        key={s}
                        variant="outline"
                        className="border-primary/40 bg-primary/5 text-primary text-xs font-medium hover:bg-primary/10 transition-colors"
                      >
                        {s}
                      </Badge>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Hiring Process ── */}
      <section
        ref={hiringSection.ref as React.RefObject<HTMLElement>}
        className="bg-muted/30 py-16"
      >
        <div className="container">
          <h2
            className={`mb-4 text-center text-3xl font-bold tracking-tight animate-on-scroll ${hiringSection.isVisible ? "is-visible" : ""}`}
          >
            How We Hire for You
          </h2>
          <p
            className={`mb-12 text-center text-muted-foreground max-w-2xl mx-auto animate-on-scroll ${hiringSection.isVisible ? "is-visible" : ""}`}
            style={{ transitionDelay: "0.1s" }}
          >
            A four-step process designed to place the right engineer, fast.
          </p>
          <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {hiringSteps.map((step, i) => (
              <div
                key={step.num}
                className={`stagger-item ${
                  hiringSection.isVisible ? "is-visible" : ""
                } rounded-xl border border-border bg-card p-6 card-hover-lift flex flex-col gap-3`}
                style={
                  {
                    "--stagger-delay": `${(i + 1) * 130}ms`,
                  } as React.CSSProperties
                }
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <span className="text-sm font-bold text-primary">
                      {step.num}
                    </span>
                  </div>
                  {i < hiringSteps.length - 1 && (
                    <ChevronRight
                      className="hidden lg:block h-5 w-5 text-muted-foreground/40 absolute"
                      style={{ right: "-1.25rem", top: "1.5rem" }}
                    />
                  )}
                  <h3 className="font-semibold">{step.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Technsquare ── */}
      <section className="py-16">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10 text-center"
          >
            <h2 className="mb-3 text-2xl font-bold tracking-tight md:text-3xl">
              Why Enterprises Choose Technsquare for Staffing
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Speed, quality, and global coverage — the three pillars that set
              our talent augmentation apart.
            </p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: "⚡",
                title: "Speed to Productivity",
                desc: "Pre-screened bench and structured onboarding means your new engineer is contributing meaningful code within days, not weeks.",
              },
              {
                icon: "🌍",
                title: "Global Talent Reach",
                desc: "Access to 1.4M+ engineering graduates annually across India, with additional presence in Dubai, Singapore, and North America.",
              },
              {
                icon: "🔒",
                title: "IP & Compliance Security",
                desc: "Fully compliant contracts, GDPR-aligned data practices, NDA-protected IP frameworks, and ISO 27001-certified delivery environments.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="rounded-xl border border-border bg-card p-6 text-center card-hover-lift"
              >
                <div className="mb-3 text-4xl">{item.icon}</div>
                <h3 className="mb-2 font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Request a Demo CTA ── */}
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
              Scale Your Technical Team in as Little as 2 Weeks
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-white/80">
              Tell us your skill requirements and we'll deliver a shortlist of
              pre-vetted engineers within 48 hours — ready to integrate with
              your team, hit sprint milestones, and scale on demand.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                type="button"
                data-ocid="staffing.cta.demo_button"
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
                data-ocid="staffing.cta.services_button"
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
