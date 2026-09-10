import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  Bot,
  Brain,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  MessageCircle,
  Settings2,
  Sparkles,
  Star,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import type React from "react";
import FlashOverlay from "../components/FlashOverlay";
import PageHero from "../components/PageHero";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { useStaggerAnimation } from "../hooks/useStaggerAnimation";

// ─── Data ──────────────────────────────────────────────────────────────────────

const categories = [
  {
    id: "sourcing",
    label: "Talent Sourcing",
    icon: Brain,
    emoji: "🧠",
    color: "text-cyan-400",
    borderColor: "border-cyan-500/30",
    bgColor: "bg-cyan-500/10",
    description:
      "AI-powered platforms for finding and engaging top IT talent globally — faster and with higher precision than traditional search.",
    tools: [
      {
        name: "GLOZO",
        url: "https://www.glozo.com",
        tagline: "Skills-Weighted Technical Sourcing",
        description:
          "AI-powered technical candidate sourcing that weights skills by tenure and complexity. Perfect for niche tech roles including Microsoft, Oracle, AI/ML and Semiconductor specialists.",
        highlights: [
          "Skills weighted by role complexity & tenure",
          "Deep specialisation in niche tech stacks",
          "Ideal for Microsoft, Oracle, AI/ML, Semiconductor roles",
          "Reduces time-to-shortlist by up to 70%",
        ],
        badges: ["Technical Sourcing", "Skill Weighting", "Niche Roles"],
      },
      {
        name: "Gem",
        url: "https://www.gem.com/product/ai-powered-sourcing",
        tagline: "800M+ Profile Search Engine",
        description:
          "800M+ profile search with 30–40% better response rates. Deep ATS/CRM integration for high-volume hiring pipelines — ideal for enterprises managing large-scale augmentation programmes.",
        highlights: [
          "800M+ candidate profile database",
          "30–40% higher candidate response rates",
          "Native ATS & CRM integrations",
          "High-volume hiring pipeline automation",
        ],
        badges: ["High Volume", "ATS/CRM", "Response Rate"],
      },
      {
        name: "Leonar",
        url: "https://www.leonar.ai",
        tagline: "Multi-Channel Outreach & CRM",
        description:
          "870M profile database with multi-channel outreach (email, LinkedIn, SMS) and a built-in CRM for end-to-end candidate engagement from first contact to placement.",
        highlights: [
          "870M profiles across global markets",
          "Multi-channel outreach: email, LinkedIn, SMS",
          "Built-in CRM — no extra tools needed",
          "End-to-end candidate engagement tracking",
        ],
        badges: ["Multi-Channel", "Built-in CRM", "870M Profiles"],
      },
    ],
  },
  {
    id: "delivery",
    label: "Staffing Delivery",
    icon: Settings2,
    emoji: "⚙️",
    color: "text-blue-400",
    borderColor: "border-blue-500/30",
    bgColor: "bg-blue-500/10",
    description:
      "End-to-end staffing delivery platforms that automate screening, interviewing, matching, and onboarding for faster, higher-quality placements.",
    tools: [
      {
        name: "Aqore AI",
        url: "https://www.aqore.com/ai",
        tagline: "End-to-End Staffing Automation",
        description:
          "End-to-end staffing platform with AI sourcing, screening, voice interviews, resume builder, and payroll — built specifically for staffing agencies managing complex IT placements.",
        highlights: [
          "AI voice interview & candidate scoring",
          "Automated resume builder & screening",
          "Integrated payroll & compliance",
          "Built specifically for staffing agencies",
        ],
        badges: ["Voice Interviews", "Payroll", "Staffing-First"],
      },
      {
        name: "Optshift",
        url: "https://www.optshift.ai",
        tagline: "Deep-Tech & GCC Hiring",
        description:
          "Specialised for complex deep-tech hiring for GCCs and large enterprises — a natural fit for Technsquare's Global Capability Center service line and semiconductor engineering placements.",
        highlights: [
          "Designed for GCC & enterprise hiring",
          "Deep-tech role specialisation (VLSI, AI, Cloud)",
          "Enterprise compliance & governance",
          "Perfect for Technsquare's GCC clients",
        ],
        badges: ["GCC Hiring", "Deep Tech", "Enterprise"],
      },
      {
        name: "Jellie AI",
        url: "https://jellie.ai",
        tagline: "Unified Staffing Command Centre",
        description:
          "Unified platform combining sourcing, CRM, ATS, outreach, and candidate marketing in a single workflow — eliminating tool-switching and providing a single source of truth for delivery teams.",
        highlights: [
          "Sourcing + CRM + ATS in one platform",
          "Candidate marketing & employer branding",
          "Outreach automation across channels",
          "Single source of truth for delivery teams",
        ],
        badges: ["All-in-One", "Candidate Marketing", "ATS"],
      },
    ],
  },
  {
    id: "client",
    label: "Client Interaction",
    icon: MessageCircle,
    emoji: "💬",
    color: "text-indigo-400",
    borderColor: "border-indigo-500/30",
    bgColor: "bg-indigo-500/10",
    description:
      "AI assistants and interview platforms that manage client-facing communication, scheduling, and reporting — 24/7 with zero manual overhead.",
    tools: [
      {
        name: "Cora",
        url: "https://www.cora.st/recruiting",
        tagline: "24/7 Recruiting AI Assistant",
        description:
          "Full-cycle AI assistant handling candidate communication, scheduling, and client-facing status updates 24/7 — ensuring clients always receive timely updates without burdening delivery consultants.",
        highlights: [
          "24/7 automated candidate & client comms",
          "Intelligent interview scheduling",
          "Real-time client status updates",
          "Full-cycle recruiting workflow support",
        ],
        badges: ["24/7 AI", "Scheduling", "Client Updates"],
      },
      {
        name: "Rebecca by Pete & Gabi",
        url: "https://www.petegabi.com",
        tagline: "AI Interview & Scoring Platform",
        description:
          "AI-powered live interview platform with candidate scoring and detailed client-ready reports — giving hiring managers objective, structured assessments for every candidate evaluated.",
        highlights: [
          "AI-powered live interview facilitation",
          "Automated candidate scoring & ranking",
          "Detailed client-ready assessment reports",
          "Objective, bias-reduced evaluation",
        ],
        badges: ["Live Interviews", "Scoring", "Client Reports"],
      },
    ],
  },
];

const recommendedStack = [
  {
    name: "Aqore AI",
    url: "https://www.aqore.com/ai",
    role: "Staffing Delivery",
    icon: Settings2,
    color: "text-blue-400",
    reason:
      "Manages the full placement lifecycle — screening, AI voice interviews, compliance, and payroll — in one platform built specifically for IT staffing agencies.",
  },
  {
    name: "GLOZO",
    url: "https://www.glozo.com",
    role: "Talent Sourcing",
    icon: Brain,
    color: "text-cyan-400",
    reason:
      "Skills-weighted sourcing engine that excels at niche technical roles across Microsoft, Oracle, AI/ML, and Semiconductor stacks — Technsquare's core verticals.",
  },
  {
    name: "Cora",
    url: "https://www.cora.st/recruiting",
    role: "Client Interaction",
    icon: MessageCircle,
    color: "text-indigo-400",
    reason:
      "24/7 AI assistant ensuring clients in India, APAC, and North America receive real-time updates and seamless communication across time zones.",
  },
];

// ─── Tool Card ─────────────────────────────────────────────────────────────────

function ToolCard({
  tool,
  category,
  index,
  getItemClass,
  getItemStyle,
}: {
  tool: (typeof categories)[number]["tools"][number];
  category: (typeof categories)[number];
  index: number;
  getItemClass: (i: number) => string;
  getItemStyle: (i: number) => React.CSSProperties;
}) {
  return (
    <div
      data-ocid={`ai-partners.${category.id}.item.${index + 1}`}
      className={`${getItemClass(index)} group relative overflow-hidden rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm card-hover-lift flex flex-col transition-all duration-300 hover:border-white/10 hover:shadow-[0_0_28px_rgba(59,130,246,0.35)]`}
      style={getItemStyle(index)}
    >
      {/* Top accent bar */}
      <div className={`h-1 w-full ${category.bgColor}`} />

      <div className="flex flex-col gap-4 p-6 flex-1">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-lg font-bold ${category.color}`}>
                {category.emoji}
              </span>
              <Badge
                variant="outline"
                className={`${category.bgColor} ${category.color} border border-current/30 text-xs font-semibold shadow-[0_0_8px_currentColor] opacity-90`}
              >
                {category.label}
              </Badge>
            </div>
            <h3 className="text-lg font-bold text-foreground">{tool.name}</h3>
            <p className={`text-xs font-medium ${category.color} mt-0.5`}>
              {tool.tagline}
            </p>
          </div>
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid={`ai-partners.${category.id}.visit.${index + 1}`}
            className={`shrink-0 flex items-center gap-1.5 rounded-lg border ${category.borderColor} ${category.bgColor} px-3 py-1.5 text-xs font-semibold ${category.color} transition-all duration-200 hover:scale-105 hover:shadow-md`}
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Visit
          </a>
        </div>

        {/* Description */}
        <p className="text-sm leading-relaxed text-muted-foreground">
          {tool.description}
        </p>

        {/* Highlights */}
        <div>
          <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground/70">
            <span className="h-px flex-1 bg-border" />
            Key Highlights
            <span className="h-px flex-1 bg-border" />
          </h4>
          <ul className="space-y-1.5">
            {tool.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-xs">
                <CheckCircle2
                  className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${category.color}`}
                />
                <span className="text-foreground/85">{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Badges */}
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {tool.badges.map((b) => (
            <Badge
              key={b}
              variant="outline"
              className="border-primary/30 bg-primary/5 text-primary text-xs"
            >
              {b}
            </Badge>
          ))}
        </div>

        {/* CTA */}
        <a
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid={`ai-partners.${category.id}.website.${index + 1}`}
          className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-primary/40 bg-primary/5 px-4 py-2.5 text-sm font-semibold text-primary transition-all duration-200 hover:bg-primary hover:text-primary-foreground"
        >
          Visit Website
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}

export default function AIPartnersPage() {
  const introSection = useScrollAnimation({ threshold: 0.05 });
  const sourcingSection = useScrollAnimation({ threshold: 0.05 });
  const sourcingStagger = useStaggerAnimation(categories[0].tools.length, {
    staggerDelay: 120,
  });
  const deliverySection = useScrollAnimation({ threshold: 0.05 });
  const deliveryStagger = useStaggerAnimation(categories[1].tools.length, {
    staggerDelay: 120,
  });
  const clientSection = useScrollAnimation({ threshold: 0.05 });
  const clientStagger = useStaggerAnimation(categories[2].tools.length, {
    staggerDelay: 120,
  });
  const recommendedSection = useScrollAnimation({ threshold: 0.08 });
  const ctaSection = useScrollAnimation({ threshold: 0.1 });

  return (
    <div className="relative">
      <FlashOverlay />
      <PageHero
        imageSrc="/assets/generated/hero-ai-partners.dim_1920x800.png"
        scene3DType="ai-partners"
        title="AI Technology Partners"
        subtitle="Empowering Technsquare's delivery with intelligent AI tools across sourcing, delivery and client interaction"
        overlayColor="from-[#0a1628]/90 via-blue-900/70 to-indigo-800/40"
        accentClass="hero-accent-services"
      />

      {/* ── Intro ── */}
      <section
        ref={introSection.ref as React.RefObject<HTMLElement>}
        className="py-16"
      >
        <div className="container">
          <div
            className={`max-w-4xl mx-auto text-center animate-on-scroll ${
              introSection.isVisible ? "is-visible" : ""
            }`}
          >
            <div className="mb-6 flex justify-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-5 py-2 text-sm font-semibold text-primary">
                <Sparkles className="h-4 w-4" />
                AI-Powered Staffing & Consulting
              </div>
            </div>
            <h2 className="mb-6 text-3xl font-bold tracking-tight md:text-4xl">
              The AI Stack Behind{" "}
              <span className="text-primary">Technsquare's Excellence</span>
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Technsquare leverages best-in-class AI platforms to deliver
              superior IT staffing and consulting outcomes for clients globally.
              Across talent sourcing, staffing delivery, and client interaction,
              we integrate purpose-built AI tools that reduce time-to-hire,
              improve candidate quality, and keep every stakeholder informed in
              real time — enabling us to consistently outperform traditional
              staffing models across India, Asia Pacific, and North America.
            </p>

            {/* Stats row */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { value: "3", label: "AI Tool Categories" },
                { value: "8", label: "Curated AI Platforms" },
                { value: "70%", label: "Faster Time-to-Shortlist" },
                { value: "97%", label: "Client Satisfaction" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-border bg-card px-4 py-5 text-center"
                >
                  <div className="text-2xl font-bold text-primary">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Talent Sourcing ── */}
      <section
        ref={sourcingSection.ref as React.RefObject<HTMLElement>}
        className="bg-muted/30 py-16"
        data-ocid="ai-partners.sourcing.section"
      >
        <div className="container">
          <div
            className={`mb-10 animate-on-scroll ${
              sourcingSection.isVisible ? "is-visible" : ""
            }`}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/15 border border-cyan-500/30">
                <Brain className="h-5 w-5 text-cyan-400" />
              </div>
              <Badge
                variant="outline"
                className="border-cyan-500/40 bg-cyan-500/10 text-cyan-400 font-semibold"
              >
                Category 1
              </Badge>
            </div>
            <h2 className="mb-3 text-3xl font-bold tracking-tight md:text-4xl">
              {categories[0].label}
            </h2>
            <p className="max-w-2xl text-lg text-muted-foreground">
              {categories[0].description}
            </p>
          </div>
          <div
            ref={sourcingStagger.ref as React.RefObject<HTMLDivElement>}
            className="grid gap-8 md:grid-cols-3"
          >
            {categories[0].tools.map((tool, i) => (
              <ToolCard
                key={tool.name}
                tool={tool}
                category={categories[0]}
                index={i}
                getItemClass={sourcingStagger.getItemClass}
                getItemStyle={sourcingStagger.getItemStyle}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Staffing Delivery ── */}
      <section
        ref={deliverySection.ref as React.RefObject<HTMLElement>}
        className="py-16"
        data-ocid="ai-partners.delivery.section"
      >
        <div className="container">
          <div
            className={`mb-10 animate-on-scroll ${
              deliverySection.isVisible ? "is-visible" : ""
            }`}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/15 border border-blue-500/30">
                <Settings2 className="h-5 w-5 text-blue-400" />
              </div>
              <Badge
                variant="outline"
                className="border-blue-500/40 bg-blue-500/10 text-blue-400 font-semibold"
              >
                Category 2
              </Badge>
            </div>
            <h2 className="mb-3 text-3xl font-bold tracking-tight md:text-4xl">
              {categories[1].label}
            </h2>
            <p className="max-w-2xl text-lg text-muted-foreground">
              {categories[1].description}
            </p>
          </div>
          <div
            ref={deliveryStagger.ref as React.RefObject<HTMLDivElement>}
            className="grid gap-8 md:grid-cols-3"
          >
            {categories[1].tools.map((tool, i) => (
              <ToolCard
                key={tool.name}
                tool={tool}
                category={categories[1]}
                index={i}
                getItemClass={deliveryStagger.getItemClass}
                getItemStyle={deliveryStagger.getItemStyle}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Client Interaction ── */}
      <section
        ref={clientSection.ref as React.RefObject<HTMLElement>}
        className="bg-muted/30 py-16"
        data-ocid="ai-partners.client.section"
      >
        <div className="container">
          <div
            className={`mb-10 animate-on-scroll ${
              clientSection.isVisible ? "is-visible" : ""
            }`}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/15 border border-indigo-500/30">
                <MessageCircle className="h-5 w-5 text-indigo-400" />
              </div>
              <Badge
                variant="outline"
                className="border-indigo-500/40 bg-indigo-500/10 text-indigo-400 font-semibold"
              >
                Category 3
              </Badge>
            </div>
            <h2 className="mb-3 text-3xl font-bold tracking-tight md:text-4xl">
              {categories[2].label}
            </h2>
            <p className="max-w-2xl text-lg text-muted-foreground">
              {categories[2].description}
            </p>
          </div>
          <div
            ref={clientStagger.ref as React.RefObject<HTMLDivElement>}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-2 max-w-3xl"
          >
            {categories[2].tools.map((tool, i) => (
              <ToolCard
                key={tool.name}
                tool={tool}
                category={categories[2]}
                index={i}
                getItemClass={clientStagger.getItemClass}
                getItemStyle={clientStagger.getItemStyle}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Recommended Stack ── */}
      <section
        ref={recommendedSection.ref as React.RefObject<HTMLElement>}
        className="py-16"
        data-ocid="ai-partners.recommended.section"
      >
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-2xl border border-primary/40 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-1"
          >
            {/* Glow ring */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 via-cyan-500/10 to-indigo-500/5 blur-xl" />

            <div className="relative rounded-xl border border-primary/20 bg-white/5 backdrop-blur-sm px-8 py-10">
              {/* Header */}
              <div className="mb-8 text-center">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-5 py-2 text-sm font-bold text-primary">
                  <Star className="h-4 w-4 fill-primary" />
                  Technsquare's Recommended Stack
                </div>
                <h2 className="mb-3 text-2xl font-bold tracking-tight md:text-3xl">
                  Our Integrated AI Recommendation
                </h2>
                <p className="mx-auto max-w-2xl text-muted-foreground">
                  For IT staff augmentation across India, APAC, and North
                  America, we recommend this integrated AI stack for maximum
                  efficiency — combining the best sourcing, delivery, and client
                  interaction platforms into one seamless workflow.
                </p>
              </div>

              {/* Cards */}
              <div className="grid gap-6 md:grid-cols-3">
                {recommendedStack.map((rec, i) => {
                  const Icon = rec.icon;
                  return (
                    <motion.div
                      key={rec.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.15 }}
                      data-ocid={`ai-partners.recommended.item.${i + 1}`}
                      className="group relative flex flex-col gap-4 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm p-6 transition-all duration-300 hover:border-white/10 hover:bg-white/10 hover:shadow-[0_0_28px_rgba(59,130,246,0.35)]"
                    >
                      {/* Number badge */}
                      <div className="absolute -top-3 -right-3 flex h-7 w-7 items-center justify-center rounded-full border border-primary/40 bg-primary text-xs font-bold text-primary-foreground shadow-lg">
                        {i + 1}
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/10">
                          <Icon className={`h-6 w-6 ${rec.color}`} />
                        </div>
                        <div>
                          <div
                            className={`text-xs font-semibold ${rec.color} uppercase tracking-wider`}
                          >
                            {rec.role}
                          </div>
                          <div className="text-lg font-bold text-foreground">
                            {rec.name}
                          </div>
                        </div>
                      </div>

                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {rec.reason}
                      </p>

                      <a
                        href={rec.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-ocid={`ai-partners.recommended.visit.${i + 1}`}
                        className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all duration-200 hover:gap-3"
                      >
                        Learn More <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </motion.div>
                  );
                })}
              </div>

              {/* Integration flow */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm">
                <div className="flex items-center gap-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-2">
                  <Brain className="h-4 w-4 text-cyan-400" />
                  <span className="font-medium text-cyan-300">GLOZO</span>
                  <span className="text-muted-foreground">finds talent</span>
                </div>
                <ChevronRight className="h-4 w-4 text-primary/60" />
                <div className="flex items-center gap-2 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-2">
                  <Settings2 className="h-4 w-4 text-blue-400" />
                  <span className="font-medium text-blue-300">Aqore AI</span>
                  <span className="text-muted-foreground">
                    screens & places
                  </span>
                </div>
                <ChevronRight className="h-4 w-4 text-primary/60" />
                <div className="flex items-center gap-2 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3 py-2">
                  <MessageCircle className="h-4 w-4 text-indigo-400" />
                  <span className="font-medium text-indigo-300">Cora</span>
                  <span className="text-muted-foreground">
                    keeps clients informed
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        ref={ctaSection.ref as React.RefObject<HTMLElement>}
        className="bg-muted/30 py-16"
      >
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-primary/30 bg-primary/5 px-8 py-12 text-center"
            data-ocid="ai-partners.cta.section"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
              <Zap className="h-4 w-4" />
              AI-Driven Results
            </div>
            <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">
              Want to learn how Technsquare leverages AI for your projects?
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
              Our delivery teams combine deep technology expertise with
              cutting-edge AI tooling to source, screen, and place the right
              talent — faster than traditional staffing, with better outcomes
              every time.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button
                type="button"
                data-ocid="ai-partners.cta.contact_button"
                asChild
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-base font-semibold"
              >
                <Link to="/contact">
                  Contact Us
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                type="button"
                data-ocid="ai-partners.cta.services_button"
                variant="outline"
                asChild
                className="border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 text-base font-semibold"
              >
                <Link to="/services">
                  <Users className="mr-2 h-5 w-5" />
                  Our Services
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
