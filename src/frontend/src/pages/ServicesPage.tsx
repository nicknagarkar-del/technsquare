import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  Blocks,
  Boxes,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronRight,
  Cloud,
  Cpu,
  ExternalLink,
  GitBranch,
  Globe,
  Network,
  Shield,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import ServiceScene3D from "../components/3d/ServiceScene3D";
import FlashOverlay from "../components/FlashOverlay";
import PageHero from "../components/PageHero";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { useStaggerAnimation } from "../hooks/useStaggerAnimation";

// ─── Primary Services ──────────────────────────────────────────────────────────

const primaryServices = [
  {
    title: "Enterprise Application Development",
    icon: Blocks,
    image: "/assets/generated/svc-enterprise-app-dev.dim_1200x800.png",
    imageAlt:
      "Enterprise application development — scalable cloud architecture",
    tintClass: "bg-blue-600/20",
    link: "/services/enterprise-application-development",
    description:
      "Technsquare designs and delivers mission-critical enterprise applications that power global organisations. Our engineering teams combine deep expertise in Microsoft .NET, Azure, SharePoint, and Dynamics 365 with proven agile delivery models to create applications that are secure, scalable, and aligned to your business strategy. We architect solutions using microservices, event-driven patterns, and cloud-native principles, ensuring your systems can handle enterprise-grade workloads from day one. From complex ERP integrations and digital workplace platforms to data management portals and workflow automation engines, we build software that drives measurable operational gains. Our full-lifecycle approach — spanning architecture design, iterative development, automated testing, CI/CD deployment, and ongoing managed services — means you have a single trusted partner from inception to hypercare.",
    keyServices: [
      "Custom ERP & CRM Application Development on Microsoft Dynamics 365",
      "Cloud-Native Architecture on Azure — Microservices & Serverless",
      "SharePoint & Microsoft 365 Workplace Modernisation",
      "Legacy System Modernisation & Application Re-platforming",
      "DevOps & CI/CD Pipeline Automation for Enterprise Teams",
      "Security-First Development with Compliance Frameworks (ISO, SOC 2)",
    ],
    techStack: [
      ".NET 8",
      "Azure",
      "SharePoint",
      "Dynamics 365",
      "Power Platform",
      "SQL Server",
      "React",
      "Node.js",
    ],
    outcomes: [
      { value: "500+", label: "Enterprise Projects Delivered" },
      { value: "98%", label: "On-Time Delivery Rate" },
      { value: "40%", label: "Faster Deployment via CI/CD" },
      { value: "30%", label: "TCO Reduction via Cloud" },
    ],
  },
  {
    title: "Product Engineering Services",
    icon: GitBranch,
    image: "/assets/generated/svc-product-engineering.dim_1200x800.png",
    imageAlt:
      "Product engineering — agile development lifecycle and prototyping",
    tintClass: "bg-cyan-600/20",
    link: "/services/product-engineering",
    description:
      "Technsquare accelerates product creation for ISVs, technology startups, and enterprise innovation labs. Our product engineering teams cover the full value chain — from discovery workshops and UX design to embedded systems, SaaS platform development, and post-launch growth engineering. We apply Lean and Agile principles to compress time-to-market without sacrificing quality. Our expertise spans IoT device firmware, cloud-native SaaS, mobile applications, and API platform development, giving you a single partner regardless of the technology stack your product demands. We embed QA automation, performance testing, and security reviews throughout every sprint, so your product launches with confidence. Technsquare has helped over 120 products reach market across industries including automotive, healthcare, telecommunications, and fintech — many of which have since scaled to millions of users.",
    keyServices: [
      "Product Discovery, Road Mapping & MVP Scoping",
      "SaaS Platform Architecture & Cloud-Native Development",
      "Embedded Systems & IoT Firmware Engineering",
      "Mobile Application Development (iOS, Android, Cross-Platform)",
      "API Platform Design, Development & Documentation",
      "QA Automation, Performance Testing & Security Reviews",
    ],
    techStack: [
      "React",
      "Node.js",
      "Python",
      "Rust",
      "AWS",
      "Azure",
      "Kubernetes",
      "Docker",
    ],
    outcomes: [
      { value: "120+", label: "Products Shipped to Market" },
      { value: "35%", label: "Avg Time-to-Market Reduction" },
      { value: "50+", label: "Startups Scaled Successfully" },
      { value: "12", label: "Patents Filed by Clients" },
    ],
  },
  {
    title: "Staff Augmentation Services",
    icon: Users,
    image: "/assets/generated/svc-staff-augmentation.dim_1200x800.png",
    imageAlt: "Staff augmentation — global talent pool and flexible engagement",
    tintClass: "bg-emerald-600/20",
    link: "/services/staff-augmentation",
    description:
      "Technsquare connects enterprises with pre-vetted, highly skilled IT professionals from India, Asia-Pacific, and North America, enabling rapid team scaling without long-term hiring risk. Our talent pool covers the full technology spectrum — from Microsoft .NET and Azure architects to Oracle Cloud consultants, AI/ML engineers, semiconductor design engineers, and cloud DevOps specialists. Each professional undergoes rigorous multi-stage screening covering technical competency, domain knowledge, and communication skills before placement. We offer three flexible engagement models — Dedicated Team, Time & Material, and Project-Based — so you can align resourcing costs to project phase and business cycle. Typical onboarding takes under 10 business days, and our on-site / hybrid / remote deployment options ensure compliance with your data-security and team-integration requirements.",
    keyServices: [
      "Dedicated Offshore Engineering Teams for Long-Term Programmes",
      "Time & Material Staffing for Agile Sprint-Based Projects",
      "Project-Based Staffing for Fixed-Scope Deliverables",
      "Microsoft, Oracle & AI/ML Specialist Placement",
      "Semiconductor & Embedded Systems Talent Augmentation",
      "Rapid Onboarding in Under 10 Business Days",
    ],
    techStack: [
      "Microsoft Stack",
      "Oracle Cloud",
      "AWS",
      "Azure",
      "Python / AI-ML",
      "Java",
      "React",
      "DevOps",
    ],
    outcomes: [
      { value: "2,000+", label: "Engineers Placed Globally" },
      { value: "<10 days", label: "Avg Onboarding Time" },
      { value: "97%", label: "Client Satisfaction Score" },
      { value: "18+", label: "Countries Served" },
    ],
  },
];

// ─── Strategic Services ─────────────────────────────────────────────────────────

const strategicServices = [
  {
    title: "Global Capability Centers",
    icon: Globe,
    image: "/assets/generated/gcc-global-capability-centers.dim_800x500.png",
    imageAlt:
      "Global Capability Centers — offshore delivery and innovation hubs",
    tintClass: "bg-indigo-600/20",
    link: "/services/global-capability-center",
    description:
      "Technsquare specialises in end-to-end Global Capability Center (GCC) setup, governance, and continuous optimisation for Fortune 500 enterprises seeking to harness India's deep technology talent pool. We manage every aspect of GCC establishment — entity formation, talent acquisition, infrastructure setup, operational governance, and IP protection frameworks — transforming offshore presence from a cost-centre into a strategic innovation engine. Our GCC clients benefit from access to 1.4 million engineering graduates per year across Hyderabad, Pune, and Nagpur, supported by Technsquare's recruitment pipelines and employer-of-record services. We design performance frameworks aligned to parent-company KPIs, implement collaboration tooling for hybrid distributed teams, and provide COO-level operational support to ensure your GCC contributes to core product and delivery milestones from day one.",
    keyServices: [
      "GCC Feasibility Study, Location Analysis & Business Case",
      "Entity Setup, Legal Compliance & Employer-of-Record Services",
      "Talent Acquisition, L&D Programmes & Retention Strategy",
      "IT Infrastructure, Security Architecture & Collaboration Tools",
      "Operational Governance, KPI Frameworks & Performance Management",
      "GCC-to-Innovation Centre Transition & IP Strategy",
    ],
    techStack: [
      "Azure",
      "Microsoft 365",
      "Workday",
      "ServiceNow",
      "Jira",
      "Confluence",
      "Tableau",
    ],
    outcomes: [
      { value: "30+", label: "GCCs Established" },
      { value: "45%", label: "Cost Reduction vs On-Shore" },
      { value: "90 days", label: "Avg Setup-to-Operational" },
    ],
  },
  {
    title: "Employer of Record (EOR)",
    icon: Briefcase,
    image: "/assets/generated/eor-employer-of-record.dim_800x500.png",
    imageAlt: "Employer of Record — global hiring and compliance management",
    tintClass: "bg-sky-600/20",
    link: "/services/employer-of-record",
    description:
      "Hire top global talent in days — not months. Technsquare acts as the legal employer in-country, managing payroll, compliance, and benefits while you direct the work and own the outcomes. Our EOR model eliminates the need for local entity setup, absorbs all employment risk, and gets your team operational in as little as 48–72 hours across 15+ countries. Whether you are testing a new market or scaling rapidly, Technsquare's EOR services provide the speed, compliance, and flexibility modern enterprises demand.",
    keyServices: [
      "Rapid Global Hiring — Onboard in 48–72 Hours",
      "Payroll & Tax Compliance Across 15+ Countries",
      "IP Assignment & Contract Protection",
      "Multi-Country Coverage — India, APAC, North America",
      "Risk & Legal Compliance — Zero Misclassification Incidents",
      "GCC Transition Pathway When Scale Justifies",
    ],
    techStack: [
      "Workday",
      "ServiceNow",
      "ADP",
      "SAP SuccessFactors",
      "BambooHR",
      "Deel",
      "Remote",
    ],
    outcomes: [
      { value: "48hr", label: "Avg Onboarding Time" },
      { value: "15+", label: "Countries Covered" },
      { value: "Zero", label: "Compliance Incidents" },
    ],
  },
  {
    title: "Master Service Provider",
    icon: Network,
    image: "/assets/generated/msp-master-service-provider.dim_800x500.png",
    imageAlt: "Master Service Provider — vendor management and IT governance",
    tintClass: "bg-amber-600/20",
    link: "/services/master-service-provider",
    description:
      "As a Master Service Provider (MSP), Technsquare acts as the single accountable partner for all your IT staffing, managed services, and sub-vendor governance needs. We simplify complex vendor ecosystems, reduce procurement overhead, and enforce consistent quality and compliance standards across every engagement. Our MSP model integrates Vendor Management System (VMS) technology with dedicated programme managers who oversee SLAs, billing consolidation, risk tracking, and supplier diversity reporting. Clients benefit from standardised onboarding, unified invoicing, real-time talent pipeline visibility, and a single escalation path — eliminating the operational friction of managing dozens of staffing vendors independently. Whether you are running a transformation programme across multiple geographies or need a single point of accountability for 200+ contractors, Technsquare's MSP framework scales to match your complexity.",
    keyServices: [
      "Single-Vendor Governance Across All IT Staffing Categories",
      "VMS Integration, Contract Lifecycle & Billing Consolidation",
      "SLA Definition, Monitoring & Continuous Improvement Reporting",
      "Sub-Vendor Qualification, Audit & Performance Management",
      "Risk & Compliance Management Across Geographies",
      "Supplier Diversity Programmes & ESG Reporting",
    ],
    techStack: [
      "Fieldglass",
      "Beeline",
      "ServiceNow",
      "Power BI",
      "Ariba",
      "Workday",
      "Coupa",
    ],
    outcomes: [
      { value: "60%", label: "Reduction in Vendor Management Overhead" },
      { value: "25%", label: "Cost Savings via Consolidated Billing" },
      { value: "100+", label: "Vendor Relationships Managed" },
    ],
  },
];

// ─── Technology Services ────────────────────────────────────────────────────────

const techServiceGlows = [
  "neon-glow-blue",
  "neon-glow-purple",
  "neon-glow-teal",
  "neon-glow-amber",
  "neon-glow-green",
  "neon-glow-rose",
  "neon-glow-orange",
];

const techServices = [
  {
    title: "Microsoft Technologies",
    icon: Cpu,
    image: "/assets/generated/svc-microsoft-technologies.dim_1200x800.png",
    description:
      "Deep expertise across the Microsoft stack — Azure cloud, Dynamics 365, Power Platform, SharePoint, and Microsoft 365. We architect, implement, and optimise Microsoft ecosystems for enterprise digital transformation, enabling organisations to maximise ROI on their Microsoft licensing investments.",
    keyServices: [
      "Azure Infrastructure, PaaS & Serverless Architecture",
      "Dynamics 365 CRM & ERP Implementation and Customisation",
      "Power Platform — Power Apps, Power Automate & Power BI",
      "Microsoft 365 & SharePoint Workplace Modernisation",
    ],
    techStack: ["Azure", "Dynamics 365", "Power Platform", "SharePoint"],
    outcomes: [
      { value: "200+", label: "Microsoft Projects Delivered" },
      { value: "40%", label: "Faster Azure Time-to-Value" },
    ],
  },
  {
    title: "Oracle Cloud Technologies",
    icon: Cloud,
    image: "/assets/generated/svc-oracle-cloud.dim_1200x800.png",
    description:
      "End-to-end Oracle Cloud services spanning Oracle Cloud Infrastructure (OCI), Oracle Fusion ERP, Oracle HCM, and Oracle Database. We design and deliver Oracle Cloud transformations that modernise finance, HR, and supply-chain operations for global enterprises across all major industry verticals.",
    keyServices: [
      "Oracle Cloud Infrastructure (OCI) Setup & Optimisation",
      "Oracle Fusion ERP & HCM Implementation",
      "Oracle Database Migration, Tuning & High-Availability",
      "Oracle Integration Cloud & API Gateway Services",
    ],
    techStack: ["OCI", "Oracle Fusion", "Oracle DB", "Oracle Integration"],
    outcomes: [
      { value: "150+", label: "Oracle Cloud Implementations" },
      { value: "35%", label: "Reduction in ERP Operating Costs" },
    ],
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    icon: Zap,
    image: "/assets/generated/svc-ai-ml.dim_1200x800.png",
    description:
      "Production-grade AI/ML solutions spanning predictive analytics, natural language processing, computer vision, and intelligent process automation. We build MLOps pipelines, fine-tune large language models, and embed AI capabilities inside enterprise applications to unlock new revenue streams and operational efficiencies.",
    keyServices: [
      "Custom ML Model Development & MLOps Pipeline Automation",
      "LLM Fine-Tuning & Generative AI Application Development",
      "Computer Vision & Video Analytics Platforms",
      "NLP, Chatbot & Conversational AI Engineering",
    ],
    techStack: ["TensorFlow", "PyTorch", "Azure AI", "Python"],
    outcomes: [
      { value: "80+", label: "AI/ML Models in Production" },
      { value: "60%", label: "Reduction in Manual Processing" },
    ],
  },
  {
    title: "Semiconductor Services",
    icon: Cpu,
    image: "/assets/generated/svc-semiconductor-services.dim_1200x800.png",
    description:
      "Specialised semiconductor engineering covering RTL design, functional verification, physical design, and embedded firmware development for fabless chip companies, automotive OEMs, and telecommunications hardware vendors. We support the full ASIC/FPGA design cycle from microarchitecture through tape-out sign-off.",
    keyServices: [
      "RTL Design & Functional Verification (SystemVerilog, UVM)",
      "FPGA Prototyping & Hardware Emulation",
      "Physical Design, Timing Closure & Sign-Off",
      "Embedded Firmware & BSP Development",
    ],
    techStack: ["SystemVerilog", "UVM", "Cadence", "Synopsys"],
    outcomes: [
      { value: "50+", label: "Chip Tape-Outs Supported" },
      { value: "30%", label: "Faster Verification Closure" },
    ],
  },
  {
    title: "Software Projects",
    icon: Building2,
    image: "/assets/generated/svc-software-projects.dim_1200x800.png",
    description:
      "Fixed-price, fixed-scope software project delivery with rigorous governance and transparent reporting. From web applications and API platforms to data pipelines and integration middleware, we execute complex software projects on time and within budget using structured delivery frameworks validated across 500+ global engagements.",
    keyServices: [
      "Full-Stack Web & API Application Development",
      "System Integration & Middleware Development",
      "Data Engineering, ETL Pipelines & Analytics Platforms",
      "QA Automation, Performance Testing & Security Assessments",
    ],
    techStack: ["React", "Node.js", "Java", "Python"],
    outcomes: [
      { value: "95%", label: "Projects Delivered On Budget" },
      { value: "48h", label: "Avg Response to Critical Issues" },
    ],
  },
  {
    title: "Cloud & DevOps Services",
    icon: Shield,
    image: "/assets/generated/cloud-services.dim_800x500.png",
    description:
      "Cloud strategy, migration, and managed operations across AWS, Azure, and GCP. We design secure, cost-optimised cloud architectures and implement DevOps and platform engineering practices that accelerate software delivery cadence, improve system reliability, and reduce infrastructure costs through FinOps discipline.",
    keyServices: [
      "Cloud Migration Strategy, Assessment & Execution",
      "Multi-Cloud Architecture & Landing Zone Design",
      "DevOps Toolchain Implementation & Platform Engineering",
      "FinOps, Cloud Cost Optimisation & Governance",
    ],
    techStack: ["AWS", "Azure", "GCP", "Terraform"],
    outcomes: [
      { value: "40%", label: "Avg Cloud Cost Reduction" },
      { value: "3×", label: "Deployment Frequency Increase" },
    ],
  },
  {
    title: "AI Chip Deployment Practice",
    icon: Cpu,
    image: "/assets/generated/hero-ai-chip-deployment.dim_1920x800.jpg",
    link: "/services/ai-chip-deployment",
    description:
      "End-to-end silicon deployment services — from AI infrastructure design and silicon optimisation to production pipeline engineering and managed post-launch operations. We bridge the gap between trained AI models and live silicon across automotive, telecom, healthcare, and consumer electronics verticals.",
    keyServices: [
      "AI Infrastructure Design — GPU, NPU, ASIC & FPGA platform selection",
      "Silicon Optimisation — quantisation, kernel fusion & compiler tuning",
      "Deployment Pipeline Engineering — MLOps, CI/CD & HIL validation",
      "Post-Launch Managed Operations — 24/7 NOC, drift detection & fleet health",
    ],
    techStack: ["TensorRT", "NVIDIA Orin", "MLflow", "Kubernetes"],
    outcomes: [
      { value: "3× Faster", label: "Time-to-Production" },
      { value: "60% Lower", label: "Inference Cost" },
    ],
  },
  {
    title: "SAP Enterprise Solutions",
    icon: Boxes,
    image: "/assets/generated/sap-enterprise.dim_1200x800.png",
    link: "/services/sap-enterprise-solutions",
    description:
      "End-to-end SAP services spanning S/4HANA, BTP, SuccessFactors, and SAP AI. We design, implement, migrate, and manage SAP ecosystems for global enterprises — from finance and supply chain to HR and customer experience.",
    keyServices: [
      "SAP S/4HANA Implementation, Migration & Upgrade",
      "SAP BTP — Extension, Integration & Low-Code Development",
      "SAP SuccessFactors — Talent, Payroll & Workforce Analytics",
      "SAP AI & Analytics Cloud — Predictive Insights & Automation",
    ],
    techStack: ["S/4HANA", "BTP", "SuccessFactors", "SAP Analytics Cloud"],
    outcomes: [
      { value: "40–60%", label: "Faster Financial Close" },
      { value: "99.9%", label: "Cloud-Native Uptime" },
    ],
  },
];

// ─── Sub-components ─────────────────────────────────────────────────────────────

// ─── Hero-first primary service card layout ─────────────────────────────────────
// First card (index 0): full-width col-span-2 at h-[520px]
// Remaining cards: side-by-side at h-[460px]
// Layered: bg image + 3D scene (z-10) + gradient overlay (z-20) + text (z-30)

const primaryServiceGradients: Record<string, string> = {
  "Enterprise Application Development":
    "from-blue-950/70 via-blue-900/40 to-indigo-900/20",
  "Product Engineering Services":
    "from-amber-950/70 via-orange-900/40 to-yellow-900/20",
  "Staff Augmentation Services":
    "from-indigo-950/70 via-violet-900/40 to-purple-900/20",
};

const primaryScene3DMap: Record<
  string,
  "enterprise-app" | "product-eng" | "staff-aug"
> = {
  "Enterprise Application Development": "enterprise-app",
  "Product Engineering Services": "product-eng",
  "Staff Augmentation Services": "staff-aug",
};

function PrimaryServiceCard({
  service,
  index,
  isHero,
}: {
  service: (typeof primaryServices)[number];
  index: number;
  isHero: boolean;
}) {
  const Icon = service.icon;
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.08 });
  // Neon glow on viewport entry (remove after 3 s)
  const [showGlow, setShowGlow] = useState(false);
  useEffect(() => {
    if (isVisible) {
      setShowGlow(true);
      const t = setTimeout(() => setShowGlow(false), 3000);
      return () => clearTimeout(t);
    }
  }, [isVisible]);
  const sceneType = primaryScene3DMap[service.title];
  const gradientClass =
    primaryServiceGradients[service.title] ??
    "from-blue-950/70 via-blue-900/40 to-indigo-900/20";
  const cardHeight = isHero ? "h-[520px]" : "h-[460px]";
  const sceneHeight = isHero ? 520 : 460;

  const outcomeTags: Record<string, string> = {
    "Enterprise Application Development": "Cut development costs by up to 40%",
    "Product Engineering Services":
      "Ship products faster with global engineering teams",
    "Staff Augmentation Services":
      "Scale technical teams in as little as 2 weeks",
  };
  const keyBenefits: Record<string, string[]> = {
    "Enterprise Application Development": [
      "Reduce total cost of ownership with cloud-native architecture",
      "Accelerate delivery with proven CI/CD and DevSecOps pipelines",
      "Ensure zero-compromise security and regulatory compliance",
    ],
    "Product Engineering Services": [
      "Shorten time-to-market with a structured agile delivery framework",
      "Access cross-functional teams spanning embedded, SaaS, and mobile",
      "Post-launch growth engineering aligned to your product roadmap",
    ],
    "Staff Augmentation Services": [
      "Pre-vetted, multi-stage screened talent from a global bench",
      "Flexible Dedicated, T&M, or Project-Based engagement models",
      "Typical onboarding completed in under 10 business days",
    ],
  };
  const outcomeTag = outcomeTags[service.title];
  const benefits = keyBenefits[service.title] ?? [];

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      data-ocid={`services.primary.item.${index + 1}`}
      className={`animate-on-scroll ${isVisible ? "is-visible" : ""} group relative overflow-hidden rounded-2xl shadow-xl ${cardHeight} transition-[box-shadow] duration-300 ${showGlow ? "[box-shadow:0_0_0_2px_#00F0FF,0_0_24px_rgba(0,240,255,0.6)]" : ""}`}
    >
      {/* Background image */}
      <img
        src={service.image}
        alt={service.imageAlt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      {/* 3D scene overlay */}
      {sceneType && (
        <div className="absolute inset-0 z-10">
          <ServiceScene3D service={sceneType} height={sceneHeight} />
        </div>
      )}

      {/* Service-specific gradient overlay */}
      <div
        className={`absolute inset-0 z-20 bg-gradient-to-br ${gradientClass}`}
      />

      {/* Bottom darkening gradient for text legibility */}
      <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      {/* Text overlay */}
      <div className="absolute bottom-0 left-0 right-0 z-30 p-6 md:p-8">
        {/* Outcome tagline */}
        {outcomeTag && (
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-3 py-1">
            <TrendingUp className="h-3 w-3 text-white/90 shrink-0" />
            <span className="text-xs font-semibold text-white/90">
              {outcomeTag}
            </span>
          </div>
        )}

        <div className="flex items-center gap-3 mb-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary shadow-lg shrink-0">
            <Icon className="h-5 w-5 text-primary-foreground" />
          </div>
          <h3 className="text-xl font-bold text-white drop-shadow-lg md:text-2xl">
            {service.title}
          </h3>
        </div>

        <p className="mb-4 text-sm leading-relaxed text-white/80 line-clamp-3 max-w-2xl">
          {service.description}
        </p>

        {/* Key benefits inline */}
        {isHero && benefits.length > 0 && (
          <ul className="mb-4 flex flex-wrap gap-2">
            {benefits.map((b) => (
              <li
                key={b}
                className="flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-1 text-xs text-white/90 font-medium"
              >
                <CheckCircle2 className="h-3 w-3 shrink-0 text-primary" />
                {b}
              </li>
            ))}
          </ul>
        )}

        {/* Tech stack badges */}
        <div className="mb-4 flex flex-wrap gap-1.5">
          {service.techStack.slice(0, isHero ? 8 : 4).map((tech) => (
            <Badge
              key={tech}
              variant="outline"
              className="border-white/30 bg-white/10 backdrop-blur-sm text-white text-xs font-medium"
            >
              {tech}
            </Badge>
          ))}
        </div>

        {/* Outcome stats */}
        <div
          className="mb-5 grid gap-2 text-center"
          style={{
            gridTemplateColumns: `repeat(${Math.min(service.outcomes.length, isHero ? 4 : 2)}, minmax(0,1fr))`,
          }}
        >
          {service.outcomes.slice(0, isHero ? 4 : 2).map((o) => (
            <div
              key={o.label}
              className="rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 px-2 py-1.5"
            >
              <div className="text-base font-bold text-white leading-tight">
                {o.value}
              </div>
              <div className="text-xs text-white/70 leading-tight mt-0.5">
                {o.label}
              </div>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap gap-3">
          <Button
            type="button"
            data-ocid={`services.primary.demo.${index + 1}`}
            asChild
            className="btn-primary-gradient px-5 py-2 text-sm font-semibold"
          >
            <Link to="/contact">Request a Demo</Link>
          </Button>
          {service.link && (
            <Button
              type="button"
              data-ocid={`services.primary.explore.${index + 1}`}
              variant="outline"
              asChild
              className="border-white/40 text-white bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-200 group/btn px-5 py-2 text-sm"
            >
              <Link to={service.link}>
                Explore Service
                <ChevronRight className="ml-1 h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function TechServiceCard({
  service,
  index,
  getItemClass,
  getItemStyle,
  glowClass,
}: {
  service: (typeof techServices)[number];
  index: number;
  getItemClass: (i: number) => string;
  getItemStyle: (i: number) => React.CSSProperties;
  glowClass: string;
}) {
  const Icon = service.icon;
  const { ref: techRef, isVisible: techVisible } = useScrollAnimation({
    threshold: 0.08,
  });
  const [techGlow, setTechGlow] = useState(false);
  useEffect(() => {
    if (techVisible) {
      setTechGlow(true);
      const t = setTimeout(() => setTechGlow(false), 3000);
      return () => clearTimeout(t);
    }
  }, [techVisible]);
  const sceneMap: Record<
    string,
    | "microsoft"
    | "oracle"
    | "ai-ml"
    | "semiconductor"
    | "software"
    | "cloud"
    | "ai"
    | "sap"
  > = {
    "Microsoft Technologies": "microsoft",
    "Oracle Cloud Technologies": "oracle",
    "Artificial Intelligence & Machine Learning": "ai-ml",
    "Semiconductor Services": "semiconductor",
    "Software Projects": "software",
    "Cloud & DevOps Services": "cloud",
    "AI Chip Deployment Practice": "ai",
    "SAP Enterprise Solutions": "sap",
  };
  const sceneType = sceneMap[service.title];
  return (
    <div
      ref={techRef as React.RefObject<HTMLDivElement>}
      data-ocid={`services.tech.item.${index + 1}`}
      className={`${getItemClass(index)} group overflow-hidden rounded-xl border bg-card card-hover-lift flex flex-col transition-[box-shadow,border-color] duration-300 ${techGlow ? "border-[#00F0FF] [box-shadow:0_0_0_1px_#00F0FF,0_0_20px_rgba(0,240,255,0.5)]" : "border-border"} ${glowClass}`}
      style={getItemStyle(index)}
    >
      <div
        className="relative w-full overflow-hidden shrink-0"
        style={{ height: "220px" }}
      >
        {sceneType ? (
          <ServiceScene3D service={sceneType} height={220} />
        ) : (
          <img
            src={service.image}
            alt={service.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary shadow-lg">
            <Icon className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-semibold text-white text-sm drop-shadow-md">
            {service.title}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-4 p-5 flex-1">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {service.description}
        </p>

        <div>
          <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground">
            <span className="h-px flex-1 bg-border" />
            Key Services
            <span className="h-px flex-1 bg-border" />
          </h4>
          <ul className="space-y-1.5">
            {service.keyServices.map((s) => (
              <li key={s} className="flex items-start gap-2 text-xs">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                <span className="text-foreground/90">{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {service.techStack.map((t) => (
            <Badge
              key={t}
              variant="outline"
              className="border-primary/40 bg-primary/5 text-primary text-xs font-medium hover:bg-primary/10 transition-colors"
            >
              {t}
            </Badge>
          ))}
        </div>

        <div className="mt-auto rounded-md bg-muted/50 border border-border/60 px-3 py-2">
          <div
            className="grid gap-2 text-center"
            style={{
              gridTemplateColumns: `repeat(${service.outcomes.length}, 1fr)`,
            }}
          >
            {service.outcomes.map((o) => (
              <div key={o.label}>
                <div className="text-sm font-bold text-primary leading-tight">
                  {o.value}
                </div>
                <div className="text-xs text-muted-foreground leading-tight mt-0.5">
                  {o.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {"link" in service && service.link && (
          <Button
            type="button"
            data-ocid={`services.tech.explore.${index + 1}`}
            variant="outline"
            asChild
            className="btn-secondary-outline w-full mt-3"
          >
            <Link to={service.link as string}>
              Explore Service
              <ChevronRight className="ml-1 h-3.5 w-3.5" />
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}

const strategicServiceGradients: Record<string, string> = {
  "Global Capability Centers": "from-sky-950/70 via-blue-900/40 to-cyan-900/20",
  "Employer of Record (EOR)": "from-blue-950/60 via-cyan-900/30 to-transparent",
  "Master Service Provider": "from-teal-950/70 via-cyan-900/40 to-green-900/20",
};

const strategicScene3DMap: Record<string, "gcc" | "eor" | "msp"> = {
  "Global Capability Centers": "gcc",
  "Employer of Record (EOR)": "eor",
  "Master Service Provider": "msp",
};

function StrategicServiceCard({
  service,
  index,
  getItemClass,
  getItemStyle,
}: {
  service: (typeof strategicServices)[number];
  index: number;
  getItemClass: (i: number) => string;
  getItemStyle: (i: number) => React.CSSProperties;
}) {
  const Icon = service.icon;
  const { ref: stratRef, isVisible: stratVisible } = useScrollAnimation({
    threshold: 0.08,
  });
  const [stratGlow, setStratGlow] = useState(false);
  useEffect(() => {
    if (stratVisible) {
      setStratGlow(true);
      const t = setTimeout(() => setStratGlow(false), 3000);
      return () => clearTimeout(t);
    }
  }, [stratVisible]);
  const sceneType = strategicScene3DMap[service.title];
  const gradientClass =
    strategicServiceGradients[service.title] ??
    "from-sky-950/70 via-blue-900/40 to-cyan-900/20";

  return (
    <div
      ref={stratRef as React.RefObject<HTMLDivElement>}
      data-ocid={`services.strategic.item.${index + 1}`}
      className={`${getItemClass(index)} group relative overflow-hidden rounded-2xl shadow-xl h-[480px] transition-[box-shadow] duration-300 ${stratGlow ? "[box-shadow:0_0_0_2px_#00F0FF,0_0_28px_rgba(0,240,255,0.55)]" : ""}`}
      style={getItemStyle(index)}
    >
      {/* Background image */}
      <img
        src={service.image}
        alt={service.imageAlt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      {/* 3D scene overlay */}
      {sceneType && (
        <div className="absolute inset-0 z-10">
          <ServiceScene3D service={sceneType} height={480} />
        </div>
      )}

      {/* Service-specific gradient overlay */}
      <div
        className={`absolute inset-0 z-20 bg-gradient-to-br ${gradientClass}`}
      />

      {/* Bottom darkening gradient */}
      <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

      {/* Text overlay */}
      <div className="absolute bottom-0 left-0 right-0 z-30 p-5 md:p-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary shadow-lg shrink-0">
            <Icon className="h-5 w-5 text-primary-foreground" />
          </div>
          <h3 className="text-lg font-bold text-white drop-shadow-lg">
            {service.title}
          </h3>
          {/* EOR-specific badge row */}
          {service.title === "Employer of Record (EOR)" && (
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/50 bg-cyan-500/10 px-2.5 py-0.5 text-xs font-semibold text-cyan-300">
                15+ Countries
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-yellow-400/50 bg-yellow-500/10 px-2.5 py-0.5 text-xs font-semibold text-yellow-300">
                100% Compliance
              </span>
            </div>
          )}
        </div>

        <p className="mb-3 text-sm leading-relaxed text-white/80 line-clamp-2">
          {service.description}
        </p>

        {/* Key services mini list */}
        <ul className="mb-3 space-y-1">
          {service.keyServices.slice(0, 3).map((s) => (
            <li
              key={s}
              className="flex items-start gap-2 text-xs text-white/80"
            >
              <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
              <span>{s}</span>
            </li>
          ))}
        </ul>

        {/* Outcomes */}
        <div className="mb-4 grid grid-cols-3 gap-2 text-center">
          {service.outcomes.map((o) => (
            <div
              key={o.label}
              className="rounded-md bg-white/10 backdrop-blur-sm border border-white/20 px-1.5 py-1.5"
            >
              <div className="text-sm font-bold text-white leading-tight">
                {o.value}
              </div>
              <div className="text-xs text-white/70 leading-tight mt-0.5">
                {o.label}
              </div>
            </div>
          ))}
        </div>

        <Button
          type="button"
          data-ocid={`services.strategic.explore.${index + 1}`}
          variant="outline"
          asChild={!!service.link}
          className="w-full border-white/40 text-white bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-200 group/btn text-sm"
        >
          {service.link ? (
            <Link to={service.link}>
              Explore Solutions
              <ExternalLink className="ml-2 h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </Link>
          ) : (
            <span>
              Explore Solutions
              <ExternalLink className="ml-2 h-4 w-4" />
            </span>
          )}
        </Button>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  const introSection = useScrollAnimation({ threshold: 0.05 });
  const techSection = useScrollAnimation({ threshold: 0.05 });
  const techStagger = useStaggerAnimation(techServices.length, {
    staggerDelay: 100,
  });
  const strategicSection = useScrollAnimation({ threshold: 0.05 });
  const strategicStagger = useStaggerAnimation(strategicServices.length, {
    staggerDelay: 150,
  });
  const digitalSection = useScrollAnimation({ threshold: 0.05 });

  return (
    <div className="relative">
      <FlashOverlay />
      <PageHero
        imageSrc="/assets/generated/hero-services.dim_1920x800.png"
        title="Enterprise Technology Services That Deliver Results"
        subtitle="Technsquare powers enterprise transformation — from mission-critical application development to rapid talent deployment — with teams that understand your industry, technology stack, and business objectives."
        overlayColor="from-[#0a1628]/90 via-blue-900/70 to-blue-700/40"
        accentClass="hero-accent-services"
        scene3DType="services"
      />

      {/* ── Primary Services ── */}
      <section
        ref={introSection.ref as React.RefObject<HTMLElement>}
        className="py-16"
      >
        <div className="container">
          <div
            className={`mb-12 animate-on-scroll ${introSection.isVisible ? "is-visible" : ""}`}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Primary Service Categories
            </h2>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Our core offerings designed to meet your enterprise technology
              needs across the full delivery lifecycle.
            </p>
          </div>

          <div className="flex flex-col gap-8">
            {/* Hero card — full width */}
            <PrimaryServiceCard
              key={primaryServices[0].title}
              service={primaryServices[0]}
              index={0}
              isHero={true}
            />
            {/* Remaining 2 cards side-by-side */}
            <div className="grid gap-8 md:grid-cols-2">
              {primaryServices.slice(1).map((service, i) => (
                <PrimaryServiceCard
                  key={service.title}
                  service={service}
                  index={i + 1}
                  isHero={false}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Engagement Models ── */}
      <section className="bg-muted/30 py-16">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Our Engagement Models
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Choose the commercial model that best fits your project scope,
              budget, and risk profile. Every model includes Technsquare&apos;s
              quality framework and dedicated delivery management.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {(
              [
                {
                  icon: Shield,
                  title: "Fixed Price",
                  description:
                    "Clearly defined scope, deliverables, and contractual milestones \u2014 ideal for well-scoped projects where budget certainty is paramount. Includes structured change control so scope adjustments are transparent and managed.",
                  ocid: "services.engagement.fixed_price",
                },
                {
                  icon: TrendingUp,
                  title: "Time & Materials",
                  description:
                    "Maximum flexibility for evolving requirements. Resources billed on actual effort with transparent time-tracking and weekly reporting \u2014 optimised for agile programmes where scope is refined sprint-by-sprint.",
                  ocid: "services.engagement.time_materials",
                },
                {
                  icon: Users,
                  title: "Dedicated Team",
                  description:
                    "A fully dedicated engineering team embedded as a seamless extension of your organisation. Ideal for long-running programmes, GCC operations, and sustained R&D delivery requiring consistent allocation and deep context.",
                  ocid: "services.engagement.dedicated_team",
                },
              ] as Array<{
                icon: React.ComponentType<{ className?: string }>;
                title: string;
                description: string;
                ocid: string;
              }>
            ).map((model) => {
              const ModelIcon = model.icon;
              return (
                <div
                  key={model.title}
                  data-ocid={model.ocid}
                  className="trust-card flex flex-col gap-5 rounded-xl bg-card p-7 card-hover-lift"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                    <ModelIcon className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-bold">{model.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {model.description}
                    </p>
                  </div>
                  <div className="mt-auto pt-2">
                    <Button
                      type="button"
                      data-ocid={`${model.ocid}.quote_button`}
                      variant="outline"
                      asChild
                      className="btn-secondary-outline w-full"
                    >
                      <Link to="/contact">Get a Quote</Link>
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Technology & Consulting Services ── */}
      <section
        ref={techSection.ref as React.RefObject<HTMLElement>}
        className="bg-muted/30 py-16"
      >
        <div className="container">
          <div
            className={`mb-12 animate-on-scroll ${techSection.isVisible ? "is-visible" : ""}`}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Technology &amp; Consulting Services
            </h2>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Specialised expertise across leading technology platforms —
              delivering deep, certified knowledge in every engagement.
            </p>
          </div>

          <div
            ref={techStagger.ref as React.RefObject<HTMLDivElement>}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {techServices.map((svc, i) => (
              <TechServiceCard
                key={svc.title}
                service={svc}
                index={i}
                getItemClass={techStagger.getItemClass}
                getItemStyle={techStagger.getItemStyle}
                glowClass={techServiceGlows[i]}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Strategic Services ── */}
      <section
        ref={strategicSection.ref as React.RefObject<HTMLElement>}
        className="py-16"
      >
        <div className="container">
          <div
            className={`mb-12 animate-on-scroll ${strategicSection.isVisible ? "is-visible" : ""}`}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Strategic Services
            </h2>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Enterprise-grade programmes for organisational scale, efficiency,
              and long-term technology governance.
            </p>
          </div>

          <div
            ref={strategicStagger.ref as React.RefObject<HTMLDivElement>}
            className="grid gap-8 md:grid-cols-3"
          >
            {strategicServices.map((svc, i) => (
              <StrategicServiceCard
                key={svc.title}
                service={svc}
                index={i}
                getItemClass={strategicStagger.getItemClass}
                getItemStyle={strategicStagger.getItemStyle}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Digital Transformation ── */}
      <section
        ref={digitalSection.ref as React.RefObject<HTMLElement>}
        className="bg-muted/30 py-16"
      >
        <div className="container">
          <div
            className={`mb-12 animate-on-scroll ${digitalSection.isVisible ? "is-visible" : ""}`}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Digital Transformation
            </h2>
            <p className="max-w-2xl text-lg text-muted-foreground">
              End-to-end digital transformation journeys for modern enterprises
              ready to compete in a data-driven world.
            </p>
          </div>

          <div
            className={`grid gap-8 lg:grid-cols-2 animate-on-scroll ${digitalSection.isVisible ? "is-visible" : ""}`}
            style={{ transitionDelay: "0.15s" }}
          >
            <div className="overflow-hidden rounded-lg border border-border bg-card card-hover-lift">
              <div style={{ height: "440px", overflow: "hidden" }}>
                <ServiceScene3D service="digital" height={440} />
              </div>
              <div className="p-6">
                <h3 className="mb-3 text-xl font-semibold">
                  Digital Transformation Services
                </h3>
                <p className="text-sm text-muted-foreground">
                  Reimagine your business with comprehensive digital
                  transformation strategies — modernising legacy systems,
                  optimising end-to-end processes, and enabling a data-driven
                  decision-making culture across every layer of your
                  organisation.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center space-y-6 p-4">
              {[
                {
                  num: "01",
                  title: "Strategy & Assessment",
                  desc: "Evaluate your current technology estate, identify capability gaps, and define a prioritised transformation roadmap aligned to business outcomes and ROI targets.",
                },
                {
                  num: "02",
                  title: "Technology Modernisation",
                  desc: "Migrate and re-architect legacy systems onto cloud-native and modern platform architectures on Azure, OCI, or AWS — eliminating technical debt and improving system resilience.",
                },
                {
                  num: "03",
                  title: "Process Optimisation",
                  desc: "Streamline and automate core business processes using intelligent workflow tools, RPA, and AI-assisted decision engines that reduce manual effort and accelerate throughput.",
                },
                {
                  num: "04",
                  title: "Data-Driven Culture",
                  desc: "Build enterprise analytics platforms and self-service BI capabilities that surface real-time insights, enabling leaders to make faster, evidence-based decisions at every level.",
                },
              ].map((step, i) => (
                <div
                  key={step.num}
                  className={`flex items-start space-x-4 stagger-item ${
                    digitalSection.isVisible ? "is-visible" : ""
                  }`}
                  style={
                    {
                      "--stagger-delay": `${(i + 1) * 120}ms`,
                    } as React.CSSProperties
                  }
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <span className="text-sm font-bold text-primary">
                      {step.num}
                    </span>
                  </div>
                  <div>
                    <h4 className="mb-1 font-semibold">{step.title}</h4>
                    <p className="text-sm text-muted-foreground">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-16">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-primary/30 bg-primary/5 px-8 py-12 text-center"
          >
            <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">
              Ready to Transform Your Technology?
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
              Let's explore how Technsquare's full-service portfolio can
              accelerate your digital journey and deliver measurable business
              outcomes.
            </p>
            <Button
              type="button"
              data-ocid="services.cta.contact_button"
              asChild
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-base font-semibold"
            >
              <Link to="/consultation">
                Request a Consultation
                <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
