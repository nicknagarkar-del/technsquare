/**
 * Shared layout component for all 5 industry detail pages.
 * Each industry page passes its own data object and renders using this template.
 */
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import type { ElementType } from "react";
import IndustryScene3D from "../../components/3d/IndustryScene3D";
import { useCountUp } from "../../hooks/useCountUp";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { useStaggerAnimation } from "../../hooks/useStaggerAnimation";

type IndustryType =
  | "technology"
  | "retail"
  | "automotive"
  | "healthcare"
  | "telecom";

export interface TechCategory {
  category: string;
  items: string[];
}

export interface ServiceCard {
  icon: ElementType<{ className?: string }>;
  title: string;
  description: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: ElementType<{ className?: string }>;
}

export interface ProcessStep {
  step: number;
  icon: ElementType<{ className?: string }>;
  title: string;
  description: string;
}

export interface CaseStudy {
  client: string;
  challenge: string;
  solution: string;
  result: string;
  tags: string[];
}

export interface IndustryDetailData {
  slug: string;
  name: string;
  industryType: IndustryType;
  heroTitle: string;
  heroSubtitle: string;
  overview: string[];
  services: ServiceCard[];
  techStack: TechCategory[];
  stats: Stat[];
  caseStudy: CaseStudy;
  process: ProcessStep[];
}

function StatCounter({ stat }: { stat: Stat }) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });
  const count = useCountUp(stat.value, 1600, isVisible);
  const Icon = stat.icon;
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="flex flex-col items-center gap-2 text-center"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 mb-1">
        <Icon className="h-7 w-7 text-primary" />
      </div>
      <div className="text-4xl font-bold text-primary">
        {count}
        {stat.suffix}
      </div>
      <p className="text-sm text-muted-foreground max-w-[140px]">
        {stat.label}
      </p>
    </div>
  );
}

export default function IndustryDetailPage({
  data,
}: { data: IndustryDetailData }) {
  const overviewSection = useScrollAnimation({ threshold: 0.1 });
  const servicesSection = useScrollAnimation({ threshold: 0.1 });
  const serviceStagger = useStaggerAnimation(data.services.length, {
    staggerDelay: 90,
  });
  const techSection = useScrollAnimation({ threshold: 0.1 });
  const statsSection = useScrollAnimation({ threshold: 0.1 });
  const caseStudySection = useScrollAnimation({ threshold: 0.1 });
  const processSection = useScrollAnimation({ threshold: 0.1 });
  const processStagger = useStaggerAnimation(data.process.length, {
    staggerDelay: 100,
  });

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-[#0a1628]">
        <div className="absolute inset-0 z-0">
          <IndustryScene3D industry={data.industryType} />
        </div>
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#0a1628]/95 via-[#0a1628]/70 to-transparent" />
        <div className="container relative z-20">
          <Link
            to="/industries"
            className="inline-flex items-center gap-1.5 text-sm text-blue-300 hover:text-blue-200 transition-colors mb-8"
            data-ocid={`${data.slug}.back_link`}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Industries
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl mb-4">
              {data.heroTitle}
            </h1>
            <p className="text-lg text-blue-200/90 md:text-xl leading-relaxed">
              {data.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                type="button"
                data-ocid={`${data.slug}.hero_cta`}
                asChild
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-base font-semibold shadow-lg hover:scale-[1.03] transition-transform"
              >
                <Link to="/contact">
                  Get Started
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                type="button"
                data-ocid={`${data.slug}.hero_services_link`}
                variant="outline"
                asChild
                className="border-blue-400/50 text-blue-200 hover:bg-blue-900/40 px-8 py-3 text-base"
              >
                <Link to="/services">Our Services</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Industry Overview ── */}
      <section
        ref={overviewSection.ref as React.RefObject<HTMLElement>}
        className="py-20"
      >
        <div className="container">
          <div
            className={`mb-10 text-center animate-on-scroll ${
              overviewSection.isVisible ? "is-visible" : ""
            }`}
          >
            <h2 className="mb-3 text-3xl font-bold tracking-tight md:text-4xl">
              Industry Overview
            </h2>
            <div className="mx-auto h-1 w-16 rounded-full bg-primary" />
          </div>
          <div
            className={`mx-auto max-w-4xl space-y-5 animate-on-scroll ${
              overviewSection.isVisible ? "is-visible" : ""
            }`}
            style={{ transitionDelay: "0.15s" }}
          >
            {data.overview.map((para) => (
              <p
                key={para.slice(0, 40)}
                className="text-base leading-relaxed text-muted-foreground"
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ── Key Services ── */}
      <section
        ref={servicesSection.ref as React.RefObject<HTMLElement>}
        className="bg-muted/30 py-20 border-y border-border"
      >
        <div className="container">
          <div
            className={`mb-12 text-center animate-on-scroll ${
              servicesSection.isVisible ? "is-visible" : ""
            }`}
          >
            <h2 className="mb-3 text-3xl font-bold tracking-tight md:text-4xl">
              Key Services
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Specialized capabilities we bring to every {data.name} engagement.
            </p>
          </div>
          <div
            ref={serviceStagger.ref as React.RefObject<HTMLDivElement>}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {data.services.map((svc, i) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.title}
                  data-ocid={`${data.slug}.service_card.${i + 1}`}
                  className={`${serviceStagger.getItemClass(i)} group rounded-xl border border-border bg-card p-5 flex flex-col gap-3 card-hover-lift`}
                  style={serviceStagger.getItemStyle(i)}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground text-base leading-tight">
                    {svc.title}
                  </h3>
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
        className="py-20"
      >
        <div className="container">
          <div
            className={`mb-12 text-center animate-on-scroll ${
              techSection.isVisible ? "is-visible" : ""
            }`}
          >
            <h2 className="mb-3 text-3xl font-bold tracking-tight md:text-4xl">
              Technology Stack
            </h2>
            <p className="mx-auto max-w-xl text-muted-foreground">
              The tools and platforms powering our {data.name} solutions.
            </p>
          </div>
          <div
            className={`animate-on-scroll ${
              techSection.isVisible ? "is-visible" : ""
            }`}
            style={{ transitionDelay: "0.1s" }}
          >
            {data.techStack.map((cat) => (
              <div key={cat.category} className="mb-8">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  {cat.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <Badge
                      key={item}
                      variant="outline"
                      className="border-primary/40 bg-primary/5 text-primary px-4 py-1.5 text-sm font-medium hover:bg-primary/10 transition-colors"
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

      {/* ── Client Success Metrics ── */}
      <section
        ref={statsSection.ref as React.RefObject<HTMLElement>}
        className="bg-primary py-20"
      >
        <div className="container">
          <div
            className={`mb-12 text-center animate-on-scroll ${
              statsSection.isVisible ? "is-visible" : ""
            }`}
          >
            <h2 className="mb-2 text-3xl font-bold tracking-tight text-primary-foreground md:text-4xl">
              Client Success Metrics
            </h2>
            <p className="text-primary-foreground/70">
              Measurable outcomes across our {data.name} engagements.
            </p>
          </div>
          <div
            className={`grid gap-10 grid-cols-2 md:grid-cols-4 animate-on-scroll ${
              statsSection.isVisible ? "is-visible" : ""
            }`}
            style={{ transitionDelay: "0.1s" }}
          >
            {data.stats.map((stat) => (
              <StatCounter key={stat.label} stat={stat} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Case Study ── */}
      <section
        ref={caseStudySection.ref as React.RefObject<HTMLElement>}
        className="py-20"
      >
        <div className="container">
          <div
            className={`mb-10 text-center animate-on-scroll ${
              caseStudySection.isVisible ? "is-visible" : ""
            }`}
          >
            <h2 className="mb-3 text-3xl font-bold tracking-tight md:text-4xl">
              Case Study Highlight
            </h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl rounded-2xl border border-primary/30 bg-card shadow-lg overflow-hidden"
            data-ocid={`${data.slug}.case_study`}
          >
            <div className="bg-primary/10 border-b border-primary/20 px-8 py-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Case Study
                </span>
                <span className="text-muted-foreground">·</span>
                <span className="font-semibold text-foreground">
                  {data.caseStudy.client}
                </span>
              </div>
            </div>
            <div className="px-8 py-7 space-y-5">
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Challenge
                </p>
                <p className="text-foreground leading-relaxed">
                  {data.caseStudy.challenge}
                </p>
              </div>
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Solution
                </p>
                <p className="text-foreground leading-relaxed">
                  {data.caseStudy.solution}
                </p>
              </div>
              <div className="rounded-lg bg-primary/5 border border-primary/20 px-5 py-4">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-primary">
                  Result
                </p>
                <p className="font-semibold text-foreground">
                  {data.caseStudy.result}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {data.caseStudy.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="border-primary/40 bg-primary/5 text-primary text-xs"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── How We Work ── */}
      <section
        ref={processSection.ref as React.RefObject<HTMLElement>}
        className="bg-muted/30 py-20 border-y border-border"
      >
        <div className="container">
          <div
            className={`mb-12 text-center animate-on-scroll ${
              processSection.isVisible ? "is-visible" : ""
            }`}
          >
            <h2 className="mb-3 text-3xl font-bold tracking-tight md:text-4xl">
              How We Work
            </h2>
            <p className="mx-auto max-w-xl text-muted-foreground">
              A structured engagement model that reduces risk and accelerates
              outcomes.
            </p>
          </div>
          <div
            ref={processStagger.ref as React.RefObject<HTMLDivElement>}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
          >
            {data.process.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  data-ocid={`${data.slug}.process_step.${i + 1}`}
                  className={`${processStagger.getItemClass(i)} relative rounded-xl border border-border bg-card p-6 flex flex-col gap-3 card-hover-lift`}
                  style={processStagger.getItemStyle(i)}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                      {step.step}
                    </span>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Related Services ── */}
      <section className="py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-10 text-center"
          >
            <h2 className="mb-3 text-3xl font-bold tracking-tight md:text-4xl">
              Related Services
            </h2>
            <p className="text-muted-foreground">
              Explore the core service lines that power our {data.name}{" "}
              solutions.
            </p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Enterprise Application Development",
                desc: "Mission-critical applications on Microsoft, Azure, and Oracle Cloud.",
                to: "/services/enterprise-application-development" as const,
                ocid: `${data.slug}.related_enterprise`,
              },
              {
                title: "Product Engineering Services",
                desc: "Full-lifecycle product engineering from ideation to production.",
                to: "/services/product-engineering" as const,
                ocid: `${data.slug}.related_product`,
              },
              {
                title: "Staff Augmentation",
                desc: "On-demand technology talent scaled to your project needs.",
                to: "/services/staff-augmentation" as const,
                ocid: `${data.slug}.related_staff`,
              },
            ].map((svc, i) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link
                  to={svc.to}
                  data-ocid={svc.ocid}
                  className="block rounded-xl border border-border bg-card p-6 card-hover-lift group transition-all hover:border-primary/50"
                >
                  <div className="mb-2 flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {svc.title}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{svc.desc}</p>
                  <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-primary">
                    Learn More <ChevronRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-muted/30 py-20 border-t border-border">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-primary/30 bg-primary/5 px-8 py-14 text-center"
          >
            <TrendingUp className="mx-auto mb-4 h-12 w-12 text-primary" />
            <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">
              Ready to Transform Your {data.name} Operations?
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-muted-foreground">
              Let's discuss how Technsquare can accelerate your{" "}
              {data.name.toLowerCase()} technology roadmap — from strategy to
              delivery.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                type="button"
                data-ocid={`${data.slug}.cta_contact_button`}
                asChild
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-base font-semibold shadow-lg hover:scale-[1.03] transition-transform"
              >
                <Link to="/contact">
                  Contact Us
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                type="button"
                data-ocid={`${data.slug}.cta_industries_button`}
                variant="outline"
                asChild
                className="border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 text-base"
              >
                <Link to="/industries">All Industries</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
