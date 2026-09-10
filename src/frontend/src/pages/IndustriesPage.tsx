import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  Car,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Heart,
  Radio,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import IndustryScene3D from "../components/3d/IndustryScene3D";
import FlashOverlay from "../components/FlashOverlay";
import PageHero from "../components/PageHero";
import { useCountUp } from "../hooks/useCountUp";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { useStaggerAnimation } from "../hooks/useStaggerAnimation";

// Industry-specific static 3D image fallbacks (shown behind WebGL as gradient depth)
const industryImages: Record<string, string> = {
  technology: "/assets/generated/industry-technology-3d.dim_1200x600.jpg",
  retail: "/assets/generated/industry-retail-3d.dim_800x520.jpg",
  automotive: "/assets/generated/industry-automotive-3d.dim_800x520.jpg",
  healthcare: "/assets/generated/industry-healthcare-3d.dim_800x520.jpg",
  telecom: "/assets/generated/industry-telecom-3d.dim_800x520.jpg",
};

// Industry-specific animated gradient overlay classes
const industryOverlays: Record<string, string> = {
  technology: "from-blue-950/70 via-blue-900/40 to-cyan-900/20",
  retail: "from-cyan-950/70 via-teal-900/40 to-cyan-800/20",
  automotive: "from-amber-950/70 via-orange-900/40 to-blue-950/20",
  healthcare: "from-green-950/70 via-green-900/40 to-blue-950/20",
  telecom: "from-purple-950/70 via-violet-900/40 to-purple-800/20",
};

const industries = [
  {
    name: "Technology",
    outcomeBadge: "Accelerate cloud migration by 3×",
    icon: Cpu,
    slug: "technology",
    scene3d: "technology" as const,
    imageAlt:
      "Technology industry — software development and cloud infrastructure",
    tintClass: "bg-blue-500/10",
    sceneHeight: 560,
    description:
      "Technsquare empowers technology companies with end-to-end digital transformation solutions, from enterprise software development to cloud migration on Microsoft Azure and Oracle Cloud platforms. We accelerate product cycles through dedicated Global Capability Centers (GCCs) and Master Service Provider (MSP) models, giving tech firms a scalable, high-quality offshore delivery arm. Our semiconductor services support fabless chip design companies with RTL design, verification, and EDA toolchain automation. With AI/ML capabilities embedded across every engagement, our clients gain predictive insights, automated QA, and intelligent DevOps pipelines.",
    keyServices: [
      "Enterprise Application Development on Microsoft .NET & Azure",
      "Global Capability Center (GCC) Setup & Management",
      "Semiconductor RTL Design & Verification Services",
      "AI/ML Model Development & MLOps Pipelines",
      "Master Service Provider (MSP) Staffing Solutions",
      "Product Engineering & Agile Delivery",
    ],
    techStack: [
      "Azure",
      ".NET",
      "Python",
      "React",
      "Kubernetes",
      "TensorFlow",
      "VHDL",
      "Cadence",
    ],
    outcomes: [
      { value: "45%", label: "Faster time-to-market" },
      { value: "60%", label: "QA cycle reduction" },
      { value: "3×", label: "Engineering throughput via GCC" },
    ],
  },
  {
    name: "Retail & E-commerce",
    outcomeBadge: "Boost e-commerce conversion by 25%",
    icon: ShoppingCart,
    slug: "retail",
    scene3d: "retail" as const,
    imageAlt:
      "Retail and e-commerce industry — omnichannel shopping experience",
    tintClass: "bg-orange-500/10",
    sceneHeight: 480,
    description:
      "Technsquare helps retail and e-commerce leaders build intelligent, omnichannel digital experiences powered by Microsoft Dynamics 365, Oracle Commerce, and AI-driven personalization engines. We deliver scalable product engineering for high-traffic platforms, integrate ERP/POS systems, and provide staff augmentation for seasonal demand spikes. Our Machine Learning models drive demand forecasting, dynamic pricing, and customer churn prevention — enabling retailers to compete in the digital-first era. From inventory optimization to last-mile delivery analytics, we connect every touchpoint of the retail value chain.",
    keyServices: [
      "Omnichannel Platform Development (Web, Mobile, POS)",
      "Microsoft Dynamics 365 Commerce Integration",
      "Oracle Cloud ERP for Retail Operations",
      "AI-Driven Demand Forecasting & Personalization",
      "Staff Augmentation for Peak Season Scalability",
      "Product Engineering for High-Traffic E-commerce Platforms",
    ],
    techStack: [
      "Dynamics 365",
      "Oracle Cloud",
      "React",
      "Node.js",
      "Azure ML",
      "Kafka",
      "Elasticsearch",
    ],
    outcomes: [
      { value: "35%", label: "Increase in conversion rates" },
      { value: "50%", label: "Reduction in inventory costs" },
      { value: "99.9%", label: "Uptime during peak events" },
    ],
  },
  {
    name: "Automotive",
    outcomeBadge: "Reduce embedded development cycles by 30%",
    icon: Car,
    slug: "automotive",
    scene3d: "automotive" as const,
    imageAlt: "Automotive industry — connected vehicles and autonomous systems",
    tintClass: "bg-slate-500/10",
    sceneHeight: 480,
    description:
      "Technsquare drives innovation for automotive OEMs, Tier-1 suppliers, and mobility startups through connected vehicle software, ADAS validation, and digital manufacturing solutions. We provide embedded software development, hardware-software integration, and semiconductor verification for next-generation ECUs and SoCs. Our Microsoft Azure IoT and Oracle Cloud Manufacturing platforms enable real-time plant floor visibility, predictive maintenance, and supply chain digitization. As a Global Capability Center partner, we help automotive companies establish cost-effective offshore R&D centers that operate as extensions of their product teams.",
    keyServices: [
      "Connected Vehicle & Telematics Software Development",
      "ADAS Simulation & Validation Engineering",
      "Embedded Systems & ECU Software Development",
      "Semiconductor Verification for Automotive SoCs",
      "Azure IoT & Oracle Cloud Manufacturing Integration",
      "GCC Setup for Automotive R&D Offshore Delivery",
    ],
    techStack: [
      "C/C++",
      "AUTOSAR",
      "Azure IoT Hub",
      "ROS2",
      "Python",
      "MATLAB/Simulink",
      "SystemVerilog",
    ],
    outcomes: [
      { value: "40%", label: "Reduction in ADAS validation cycle" },
      { value: "30%", label: "Lower R&D cost via GCC" },
      { value: "2×", label: "Faster ECU software delivery" },
    ],
  },
  {
    name: "Healthcare",
    outcomeBadge: "Achieve HIPAA compliance in 90 days",
    icon: Heart,
    slug: "healthcare",
    scene3d: "healthcare" as const,
    imageAlt: "Healthcare industry — telemedicine and digital health platforms",
    tintClass: "bg-rose-500/10",
    sceneHeight: 480,
    description:
      "Technsquare delivers secure, HIPAA/HITECH-compliant technology solutions for hospitals, health systems, medtech companies, and digital health startups. We build EHR/EMR integration platforms, telemedicine applications, and AI-powered clinical decision support tools using Microsoft Azure Health Data Services and Oracle Health. Our staff augmentation model rapidly scales your healthcare IT team with certified cloud architects, data engineers, and software developers — enabling faster product launches without long-term hiring risk. From patient engagement portals to IoMT device connectivity, we help healthcare organizations modernize care delivery.",
    keyServices: [
      "EHR/EMR Integration & Interoperability (HL7, FHIR)",
      "Telemedicine & Patient Engagement Platform Development",
      "AI-Powered Clinical Decision Support & Diagnostics",
      "Microsoft Azure Health Data Services Implementation",
      "Oracle Health Cloud Integration",
      "Healthcare IT Staff Augmentation & GCC Services",
    ],
    techStack: [
      "Azure Health APIs",
      "FHIR R4",
      "HL7 v2",
      "Python",
      "TensorFlow",
      "React",
      "Oracle Health",
    ],
    outcomes: [
      { value: "60%", label: "Reduction in manual data entry" },
      { value: "40%", label: "Faster clinical workflows" },
      { value: "99.99%", label: "Platform uptime SLA" },
    ],
  },
  {
    name: "Telecommunications",
    outcomeBadge: "Deploy 5G applications 40% faster",
    icon: Radio,
    slug: "telecom",
    scene3d: "telecom" as const,
    imageAlt:
      "Telecommunications industry — 5G network and connectivity solutions",
    tintClass: "bg-violet-500/10",
    sceneHeight: 480,
    description:
      "Technsquare partners with telecom carriers, tower companies, and communication equipment vendors to modernize OSS/BSS systems, accelerate 5G rollout, and build cloud-native network functions. We provide software engineering for VoIP/UC platforms, network automation using AI/ML, and Oracle Communications Cloud implementations that reduce operational costs and improve service quality. Our semiconductor expertise supports telecom hardware vendors with PHY layer IP design and FPGA-based prototyping. Through our Master Service Provider and GCC models, telecoms can quickly scale engineering teams for major network transformation programs.",
    keyServices: [
      "5G Network Software & Cloud-Native NF Development",
      "Oracle Communications Cloud Implementation",
      "OSS/BSS Modernization & API Integration",
      "AI/ML-Based Network Operations & Anomaly Detection",
      "Telecom Semiconductor PHY IP & FPGA Design",
      "MSP Staffing for Network Transformation Programs",
    ],
    techStack: [
      "Oracle Communications",
      "Azure",
      "Python",
      "Kubernetes",
      "OpenStack",
      "Ansible",
      "VHDL",
    ],
    outcomes: [
      { value: "50%", label: "Reduction in OSS/BSS operational costs" },
      { value: "70%", label: "Faster network incident resolution" },
      { value: "35%", label: "Capex savings via MSP model" },
    ],
  },
];

function StatCounter({
  target,
  suffix,
  label,
}: { target: number; suffix: string; label: string }) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });
  const count = useCountUp(target, 1500, isVisible);
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="text-center">
      <div className="mb-2 text-4xl font-bold text-primary">
        {count}
        {suffix}
      </div>
      <p className="text-muted-foreground">{label}</p>
    </div>
  );
}

function IndustryCard({
  industry,
  index,
  getItemClass,
  getItemStyle,
}: {
  industry: (typeof industries)[number];
  index: number;
  getItemClass: (i: number) => string;
  getItemStyle: (i: number) => React.CSSProperties;
}) {
  const Icon = industry.icon;
  const sceneH = industry.sceneHeight ?? 480;
  const overlayGradient =
    industryOverlays[industry.scene3d] ?? "from-blue-950/60 to-transparent";
  const imgSrc = industryImages[industry.scene3d];

  // Scroll-activated scale-in at 80% visibility
  const cardRef = useRef<HTMLDivElement>(null);
  const [scaleIn, setScaleIn] = useState(false);
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setScaleIn(true);
          obs.disconnect();
        }
      },
      { threshold: 0.8 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      data-ocid={`industry.item.${index + 1}`}
      className={`${getItemClass(index)} group overflow-hidden rounded-xl card-hover-lift flex flex-col transition-[opacity,transform] duration-[1500ms] ease-out`}
      style={{
        ...getItemStyle(index),
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(59,130,246,0.25)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 0 24px rgba(59,130,246,0.12)",
        opacity: scaleIn ? 1 : 0,
        transform: scaleIn ? "scale(1)" : "scale(0.85)",
      }}
    >
      {/* Visual area — 3D scene over static image backdrop */}
      <div
        className="relative w-full overflow-hidden shrink-0"
        style={{ height: `${sceneH}px` }}
      >
        {/* Static image as depth backdrop */}
        <img
          src={imgSrc}
          alt={industry.imageAlt}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />
        {/* 3D WebGL scene rendered on top */}
        <div className="absolute inset-0 z-10">
          <IndustryScene3D industry={industry.scene3d} height={sceneH} />
        </div>
        {/* Animated gradient overlay — industry-specific palette */}
        <div
          className={`absolute inset-0 z-20 bg-gradient-to-br ${overlayGradient} pointer-events-none`}
        />
        {/* Bottom darkening gradient for text legibility */}
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
        {/* Badge overlay */}
        <div className="absolute bottom-4 left-4 z-30 flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary shadow-lg">
            <Icon className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-white text-lg drop-shadow-md">
            {industry.name}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-col gap-5 p-6 flex-1">
        {/* Outcome Badge */}
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary badge-tech">
            <TrendingUp className="h-3 w-3" />
            {industry.outcomeBadge}
          </span>
        </div>
        {/* Description */}
        <p className="text-sm leading-relaxed text-muted-foreground">
          {industry.description}
        </p>

        {/* Key Services */}
        <div>
          <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground">
            <span className="h-px flex-1 bg-border" />
            Key Services
            <span className="h-px flex-1 bg-border" />
          </h4>
          <ul className="space-y-2">
            {industry.keyServices.map((service) => (
              <li key={service} className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="text-foreground/90">{service}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technology Stack */}
        <div>
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Technology Stack
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {industry.techStack.map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="border-primary/40 bg-primary/5 text-primary text-xs font-medium hover:bg-primary/10 transition-colors"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        {/* Client Outcomes */}
        <div className="rounded-lg bg-muted/50 border border-border/60 px-4 py-3">
          <h4 className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <TrendingUp className="h-3.5 w-3.5 text-primary" />
            Client Outcomes
          </h4>
          <div className="grid grid-cols-3 gap-2 text-center">
            {industry.outcomes.map((outcome) => (
              <div key={outcome.label}>
                <div className="text-lg font-bold text-primary leading-tight">
                  {outcome.value}
                </div>
                <div className="text-xs text-muted-foreground leading-tight mt-0.5">
                  {outcome.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-auto pt-1">
          <Button
            type="button"
            data-ocid={`industry.explore_button.${index + 1}`}
            asChild
            className="btn-primary-gradient w-full hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all duration-200 group/btn"
          >
            <Link
              to={
                `/industries/${industry.slug}` as
                  | "/industries/technology"
                  | "/industries/retail"
                  | "/industries/automotive"
                  | "/industries/healthcare"
                  | "/industries/telecom"
              }
            >
              Explore Solutions
              <ExternalLink className="ml-2 h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function IndustriesPage() {
  const introSection = useScrollAnimation({ threshold: 0.1 });
  const industryStagger = useStaggerAnimation(industries.length, {
    staggerDelay: 110,
  });
  const statsSection = useScrollAnimation({ threshold: 0.2 });

  return (
    <div className="relative">
      <FlashOverlay />
      <PageHero
        imageSrc="/assets/generated/hero-industries.dim_1920x800.png"
        title="Industry Expertise That Drives Real Business Outcomes"
        subtitle="Technsquare partners with enterprise leaders across five verticals to deliver industry-specific technology solutions — built on deep domain knowledge, proven delivery models, and certified expertise."
        overlayColor="from-[#0a1628]/90 via-blue-900/70 to-blue-800/40"
        accentClass="hero-accent-industries"
        scene3DType="industries"
      />

      {/* ── Across Industries Stats Row — glassmorphism neon strip ── */}
      <section
        className="relative z-10 border-b py-10"
        style={{
          background: "rgba(10,22,40,0.75)",
          borderColor: "rgba(59,130,246,0.3)",
          backdropFilter: "blur(12px)",
        }}
        data-ocid="industries.stats_strip"
      >
        <div className="container">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { value: "5", label: "Industry Verticals" },
              { value: "200+", label: "Industry Clients" },
              { value: "50+", label: "Certified Industry Experts" },
              { value: "Global", label: "Compliance & Standards" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="text-center"
                data-ocid={
                  `industries.stat.${stat.label
                    .toLowerCase()
                    .replace(/\s+/g, "_")
                    .replace(/[^a-z0-9_]/g, "")}` as string
                }
              >
                <div
                  className="text-3xl font-bold md:text-4xl"
                  style={{
                    color: "#00d4ff",
                    textShadow: "0 0 16px rgba(0,212,255,0.6)",
                  }}
                >
                  {stat.value}
                </div>
                <div className="mt-1 text-sm font-medium text-white/80">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro */}
      <section
        ref={introSection.ref as React.RefObject<HTMLElement>}
        className="relative z-10 py-16 scroll-mt-20"
      >
        <div className="container">
          <div
            className={`mb-12 text-center animate-on-scroll ${
              introSection.isVisible ? "is-visible" : ""
            }`}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Industry Expertise
            </h2>
            <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
              Technsquare brings specialized knowledge, proven technology
              solutions, and dedicated delivery models to the industries that
              demand the highest standards of performance and compliance.
            </p>
          </div>

          {/* Industry Cards Grid — hero-first layout */}
          <div
            ref={industryStagger.ref as React.RefObject<HTMLDivElement>}
            className="flex flex-col gap-8"
          >
            {/* First card: full-width hero treatment */}
            <IndustryCard
              key={industries[0].name}
              industry={industries[0]}
              index={0}
              getItemClass={industryStagger.getItemClass}
              getItemStyle={industryStagger.getItemStyle}
            />
            {/* Remaining 4 cards: 2-column grid */}
            <div className="grid gap-8 md:grid-cols-2">
              {industries.slice(1).map((industry, i) => (
                <IndustryCard
                  key={industry.name}
                  industry={industry}
                  index={i + 1}
                  getItemClass={industryStagger.getItemClass}
                  getItemStyle={industryStagger.getItemStyle}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Technsquare Callout — glassmorphism */}
      <section
        className="relative z-10 py-14"
        style={{
          background: "rgba(10,22,40,0.6)",
          borderTop: "1px solid rgba(59,130,246,0.2)",
          borderBottom: "1px solid rgba(59,130,246,0.2)",
          backdropFilter: "blur(8px)",
        }}
      >
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl mb-3">
              Why Global Enterprises Choose Technsquare
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              From GCC setup to MSP staffing and full-stack product engineering,
              Technsquare is the technology partner that scales with your
              ambitions.
            </p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: "🏭",
                title: "Global Capability Centers",
                desc: "Establish cost-effective, IP-secure offshore engineering hubs aligned to your delivery model.",
              },
              {
                icon: "🤝",
                title: "Master Service Provider",
                desc: "Single-vendor staffing governance across all technology disciplines and geographies.",
              },
              {
                icon: "🧠",
                title: "AI & Cloud Expertise",
                desc: "Microsoft Azure, Oracle Cloud, and AI/ML specialists embedded in every industry vertical.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="rounded-xl p-6 text-center card-hover-lift"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(59,130,246,0.25)",
                  backdropFilter: "blur(12px)",
                  boxShadow: "0 0 20px rgba(59,130,246,0.1)",
                }}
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

      {/* Industry Stats */}
      <section
        ref={statsSection.ref as React.RefObject<HTMLElement>}
        className="relative z-10 py-16"
      >
        <div className="container">
          <div className="grid gap-8 md:grid-cols-3">
            <StatCounter target={500} suffix="+" label="Projects Delivered" />
            <StatCounter target={50} suffix="+" label="Enterprise Clients" />
            <StatCounter target={15} suffix="+" label="Years of Excellence" />
          </div>
        </div>
      </section>
    </div>
  );
}
