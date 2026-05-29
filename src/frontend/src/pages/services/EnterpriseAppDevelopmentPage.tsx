import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  CheckCircle2,
  ChevronRight,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Globe,
  Shield,
  TrendingUp,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import EnterpriseBanner from "../../components/3d/EnterpriseBanner";
import ServiceScene3D from "../../components/3d/ServiceScene3D";
import PageHero from "../../components/PageHero";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { useStaggerAnimation } from "../../hooks/useStaggerAnimation";

const capabilities = [
  {
    icon: Code2,
    title: "Modern Architecture",
    description:
      "We design enterprise systems using microservices, event-driven patterns, and cloud-native principles. Our architects ensure your applications are loosely coupled, independently deployable, and inherently scalable — supporting millions of transactions without architectural constraints.",
    keyPoints: [
      "Microservices & Domain-Driven Design",
      "Event Streaming with Azure Service Bus / Kafka",
      "API-First Design & GraphQL / REST",
    ],
  },
  {
    icon: Database,
    title: "Data Management",
    description:
      "Robust data architectures spanning OLTP, OLAP, and NoSQL workloads. We design data models, build integration pipelines, and implement master data management strategies that give your enterprise a single, trusted source of truth across all applications and reporting layers.",
    keyPoints: [
      "SQL Server, CosmosDB & Azure Synapse",
      "ETL / ELT Pipeline Engineering",
      "Master Data Management & Data Governance",
    ],
  },
  {
    icon: Cloud,
    title: "Cloud Integration",
    description:
      "Seamless connectivity between enterprise applications, third-party SaaS platforms, and cloud services on Azure, AWS, and Oracle Cloud. We implement integration patterns including API gateways, ESBs, iPaaS connectors, and event mesh architectures to eliminate data silos.",
    keyPoints: [
      "Azure Integration Services & Logic Apps",
      "Dynamics 365 & SAP / Oracle Connectors",
      "iPaaS Implementation (MuleSoft, Boomi)",
    ],
  },
  {
    icon: Shield,
    title: "Security & Compliance",
    description:
      "Enterprise-grade security baked in from architecture design to deployment. We implement Zero Trust network models, role-based access control, encryption at rest and in transit, and compliance frameworks including ISO 27001, SOC 2 Type II, GDPR, and HIPAA.",
    keyPoints: [
      "Zero Trust Architecture & Azure AD / Entra ID",
      "Penetration Testing & Vulnerability Management",
      "ISO 27001, SOC 2, GDPR & HIPAA Compliance",
    ],
  },
  {
    icon: GitBranch,
    title: "DevOps & CI/CD",
    description:
      "Automated build, test, and deployment pipelines that compress release cycles from weeks to hours. We implement DevOps toolchains using Azure DevOps, GitHub Actions, and ArgoCD, with quality gates, automated testing, and blue-green / canary deployment strategies.",
    keyPoints: [
      "Azure DevOps & GitHub Actions Pipelines",
      "Infrastructure as Code (Bicep, Terraform)",
      "Automated Testing, SAST & DAST Integration",
    ],
  },
  {
    icon: Zap,
    title: "Legacy Modernisation",
    description:
      "Strategic migration of legacy monoliths and on-premises systems to modern, cloud-native equivalents. We use the Strangler Fig pattern, incremental refactoring, and database migration tooling to minimise operational risk while progressively delivering new capability.",
    keyPoints: [
      "Monolith-to-Microservices Migration",
      "Database Modernisation & Cloud Migration",
      "Mainframe Decommission & Workload Re-platforming",
    ],
  },
];

const techStack = [
  ".NET 8 / C#",
  "Azure",
  "SharePoint",
  "Dynamics 365",
  "Power Platform",
  "SQL Server",
  "React",
  "Node.js",
  "Kubernetes",
  "Docker",
  "Terraform",
  "Azure DevOps",
];

const stats = [
  { value: "500+", label: "Enterprise Projects Delivered" },
  { value: "98%", label: "On-Time Delivery Rate" },
  { value: "35+", label: "Countries Served" },
  { value: "15 yrs", label: "Average Delivery Time" },
];

export default function EnterpriseAppDevelopmentPage() {
  const introSection = useScrollAnimation({ threshold: 0.1 });
  const capabilitiesSection = useScrollAnimation({ threshold: 0.1 });
  const featureStagger = useStaggerAnimation(capabilities.length, {
    staggerDelay: 110,
  });
  const techSection = useScrollAnimation({ threshold: 0.1 });
  const statsSection = useScrollAnimation({ threshold: 0.1 });

  return (
    <div>
      <PageHero
        imageSrc="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&q=95"
        title="Enterprise Application Development"
        subtitle="Build scalable, secure, and innovative enterprise applications powered by Microsoft, Azure, and modern cloud technologies"
        overlayColor="from-[#0a1628]/90 via-blue-900/70 to-blue-700/40"
        scene3DType="enterprise"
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
                Transform Your Business with Custom Enterprise Solutions
              </h2>
              <p className="mb-4 text-muted-foreground">
                Technsquare delivers enterprise application development services
                that combine cutting-edge technology with deep business
                understanding. Our solutions are designed to scale with your
                organisation and adapt to changing market demands — whether you
                are modernising a decades-old ERP or architecting a cloud-native
                platform from the ground up.
              </p>
              <p className="mb-4 text-muted-foreground">
                We specialise in mission-critical applications using Microsoft
                .NET, Azure, Dynamics 365, and SharePoint. Our agile delivery
                model — structured around two-week sprints, continuous
                integration, and iterative stakeholder reviews — ensures rapid
                value delivery without compromising quality or governance.
              </p>
              <p className="text-muted-foreground">
                From legacy modernisation and greenfield development to ongoing
                managed services and platform operations, Technsquare provides a
                single accountable partner across the full application lifecycle
                — architecture design, development, automated testing, CI/CD
                deployment, and hypercare support.
              </p>
            </div>
            <div
              className={`overflow-hidden rounded-xl shadow-lg animate-on-scroll ${introSection.isVisible ? "is-visible" : ""}`}
              style={{ transitionDelay: "0.2s" }}
            >
              <ServiceScene3D service="enterprise-app" />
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
            {stats.map((stat) => (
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

      {/* ── Key Capabilities ── */}
      <section
        ref={capabilitiesSection.ref as React.RefObject<HTMLElement>}
        className="bg-muted/30 py-16"
      >
        <div className="container">
          <h2
            className={`mb-4 text-center text-3xl font-bold tracking-tight animate-on-scroll ${capabilitiesSection.isVisible ? "is-visible" : ""}`}
          >
            Key Capabilities
          </h2>
          <p
            className={`mb-12 text-center text-muted-foreground max-w-2xl mx-auto animate-on-scroll ${capabilitiesSection.isVisible ? "is-visible" : ""}`}
            style={{ transitionDelay: "0.1s" }}
          >
            Six engineering disciplines that form the foundation of every
            enterprise application we deliver.
          </p>
          <div
            ref={featureStagger.ref as React.RefObject<HTMLDivElement>}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {capabilities.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className={`${featureStagger.getItemClass(i)} rounded-xl border border-border bg-card p-6 card-hover-lift flex flex-col gap-4`}
                  style={featureStagger.getItemStyle(i)}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-colors hover:bg-primary/20">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold">{cap.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {cap.description}
                  </p>
                  <ul className="mt-auto space-y-1.5">
                    {cap.keyPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-xs">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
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

      {/* ── Technology Stack ── */}
      <section
        ref={techSection.ref as React.RefObject<HTMLElement>}
        className="py-16"
      >
        <div className="container">
          <div
            className={`text-center mb-10 animate-on-scroll ${techSection.isVisible ? "is-visible" : ""}`}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight">
              Technology Stack
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Certified expertise across the platforms your enterprise depends
              on.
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

      {/* ── Cityscape Banner ── */}
      <section className="py-8">
        <div className="container">
          <div
            className="overflow-hidden rounded-xl h-64 md:h-80"
            style={{ background: "#050d1a" }}
          >
            <EnterpriseBanner />
          </div>
        </div>
      </section>

      {/* ── Request a Demo CTA ── */}
      <section className="py-20 relative overflow-hidden cta-animated-bg">
        <div className="tech-pattern-overlay absolute inset-0 opacity-20" />
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative mx-auto mb-6">
              <Globe className="h-14 w-14 text-sky-400 relative z-10" />
              <span className="cta-globe-pulse" />
            </div>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
              Ready to Modernise Your Enterprise Applications?
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-white/80">
              Let our architects review your current stack, define a
              cloud-native roadmap, and demonstrate how Technsquare delivers
              enterprise applications that reduce costs by up to 40% and
              accelerate deployment velocity.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                type="button"
                data-ocid="enterprise.cta.demo_button"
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
                data-ocid="enterprise.cta.services_button"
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
