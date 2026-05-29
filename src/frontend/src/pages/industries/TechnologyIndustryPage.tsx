import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  BarChart3,
  Bot,
  ChevronRight,
  Cloud,
  Code2,
  Cpu,
  GitBranch,
  Globe,
  Search,
  Settings,
  Shield,
  Users,
  Zap,
} from "lucide-react";
import IndustryDetailPage, {
  type IndustryDetailData,
} from "./IndustryDetailPage";

const data: IndustryDetailData = {
  slug: "technology",
  name: "Technology",
  industryType: "technology",
  heroTitle: "Technology Industry Solutions",
  heroSubtitle:
    "Accelerating digital transformation for software companies, ISVs, and cloud-native enterprises through Azure, AI/ML, and semiconductor expertise.",
  overview: [
    "Technsquare empowers technology companies — from high-growth SaaS startups to global enterprise software vendors — with the engineering depth needed to stay competitive in a rapidly evolving market. Our teams specialize in Microsoft Azure, .NET, AI/ML platforms, and cloud-native architectures, delivering solutions that scale from prototype to planetary-scale production.",
    "We operate as a trusted Global Capability Center (GCC) partner for technology firms, establishing cost-effective, IP-secure offshore engineering hubs in India that function as seamless extensions of your product teams. Our Master Service Provider (MSP) model gives CIOs single-vendor governance across all technology disciplines — from cloud architects and data engineers to DevOps and QA automation specialists.",
    "Our semiconductor services support fabless chip design companies and semiconductor IP vendors with RTL design, functional verification, and EDA toolchain automation using Cadence, Synopsys, and Mentor tools. With 200+ successful AI projects under our belt, we help technology companies build, train, and operationalize ML models that create genuine competitive moats — from recommendation engines to intelligent DevOps anomaly detection.",
  ],
  services: [
    {
      icon: Cloud,
      title: "Cloud Architecture & Migration",
      description:
        "Design and execute cloud-first architectures on Microsoft Azure, migrating on-premises workloads with minimal downtime using Azure Migrate, Azure Site Recovery, and automated refactoring toolchains.",
    },
    {
      icon: Bot,
      title: "AI/ML Integration",
      description:
        "Build production-grade ML pipelines with Azure ML, TensorFlow, and PyTorch. From data engineering to model training, evaluation, and MLOps deployment — we turn raw data into business intelligence.",
    },
    {
      icon: GitBranch,
      title: "DevOps Automation",
      description:
        "Implement end-to-end CI/CD pipelines using Azure DevOps, GitHub Actions, and ArgoCD. Infrastructure-as-Code with Bicep and Terraform ensures repeatable, auditable, zero-downtime deployments.",
    },
    {
      icon: Code2,
      title: "API Development & Integration",
      description:
        "Design REST and GraphQL APIs with API-first principles. Implement API gateways, event-driven microservices, and iPaaS integrations connecting Azure, Dynamics 365, Salesforce, and third-party SaaS platforms.",
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description:
        "Zero Trust architecture, Azure AD/Entra ID, RBAC, and encryption frameworks aligned to ISO 27001, SOC 2 Type II, and GDPR. Automated vulnerability scanning and penetration testing baked into the CI/CD pipeline.",
    },
    {
      icon: Zap,
      title: "Digital Transformation",
      description:
        "Strategy-to-delivery digital transformation programs encompassing process re-engineering, legacy modernization, SaaS platform migration, and change management for global technology organizations.",
    },
    {
      icon: BarChart3,
      title: "Data Analytics & Power BI",
      description:
        "End-to-end data platform engineering with Azure Synapse, Databricks, and Power BI. Real-time dashboards, self-service analytics, and predictive reporting for technology leadership and operations teams.",
    },
    {
      icon: Cpu,
      title: "IoT & Semiconductor Services",
      description:
        "IoT solution design on Azure IoT Hub and Edge. RTL design, SystemVerilog verification, and EDA automation for fabless semiconductor companies and chip IP vendors using Cadence and Synopsys toolchains.",
    },
  ],
  techStack: [
    {
      category: "Cloud Platforms",
      items: [
        "Microsoft Azure",
        "AWS",
        "Azure Kubernetes Service",
        "Azure Functions",
      ],
    },
    {
      category: "Application Frameworks",
      items: [".NET 8 / C#", "React", "Node.js", "Python", "TypeScript"],
    },
    {
      category: "AI / ML Tools",
      items: ["Azure ML", "TensorFlow", "PyTorch", "MLflow", "Kubeflow"],
    },
    {
      category: "Data & Analytics",
      items: [
        "Azure Synapse",
        "Databricks",
        "Power BI",
        "Kafka",
        "Elasticsearch",
      ],
    },
    {
      category: "DevOps & Infrastructure",
      items: [
        "Azure DevOps",
        "GitHub Actions",
        "Kubernetes",
        "Terraform",
        "Docker",
      ],
    },
    {
      category: "Semiconductor & EDA",
      items: [
        "Cadence Xcelium",
        "Synopsys VCS",
        "SystemVerilog",
        "VHDL",
        "UVM",
      ],
    },
  ],
  stats: [
    {
      value: 150,
      suffix: "+",
      label: "Technology Clients Served",
      icon: Users,
    },
    { value: 98, suffix: "%", label: "Client Retention Rate", icon: Globe },
    {
      value: 500,
      suffix: "+",
      label: "Cloud Migrations Completed",
      icon: Cloud,
    },
    { value: 200, suffix: "+", label: "AI Projects Delivered", icon: Bot },
  ],
  caseStudy: {
    client: "Fortune 500 Technology Firm",
    challenge:
      "A leading enterprise software company was running 600+ on-premises workloads across 3 aging data centers, facing escalating infrastructure costs and a 9-month average release cycle that was losing ground to cloud-native competitors.",
    solution:
      "Technsquare deployed a dedicated Azure migration factory — a 40-person GCC team executing lift-and-shift, re-platform, and refactor workloads in parallel sprints. We automated infrastructure assessment, dependency mapping, and post-migration validation using Azure Migrate and custom Python tooling.",
    result:
      "40% reduction in infrastructure costs and release cycles compressed from 9 months to 3 weeks within 18 months of engagement.",
    tags: [
      "Azure Migration",
      "GCC",
      "DevOps",
      "Cost Optimization",
      "Fortune 500",
    ],
  },
  process: [
    {
      step: 1,
      icon: Search,
      title: "Discovery & Assessment",
      description:
        "Architecture review, tech debt analysis, and cloud readiness assessment to establish the baseline and define the transformation roadmap.",
    },
    {
      step: 2,
      icon: Settings,
      title: "Design & Architecture",
      description:
        "Cloud-native architecture design, data model definition, and DevOps pipeline blueprinting aligned to your target state and security requirements.",
    },
    {
      step: 3,
      icon: Code2,
      title: "Build & Migrate",
      description:
        "Agile delivery in 2-week sprints — application development, cloud migration, automated testing, and CI/CD deployment with zero-downtime release strategies.",
    },
    {
      step: 4,
      icon: Zap,
      title: "Scale & Optimize",
      description:
        "Hypercare support, performance tuning, cost optimization, and managed operations — ensuring your technology platform evolves with your business growth.",
    },
  ],
};

export default function TechnologyIndustryPage() {
  return (
    <div>
      <IndustryDetailPage data={data} />
      {/* ── Talk to an Expert CTA ── */}
      <section className="bg-[#0a1628] py-20 border-t border-blue-900/40">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
              Ready to Transform Your Technology Operations?
            </h2>
            <p className="mb-8 text-lg text-blue-200/80 leading-relaxed">
              Partner with Technsquare to accelerate cloud migration, build
              AI/ML capabilities, and establish a Global Capability Center that
              delivers enterprise-grade technology outcomes at scale.
            </p>
            <Button
              type="button"
              data-ocid="technology.expert_cta_button"
              asChild
              className="btn-primary-gradient px-10 py-4 text-base font-semibold shadow-xl hover:scale-[1.04] hover:shadow-[0_0_24px_rgba(59,130,246,0.55)] transition-all duration-200"
            >
              <Link to="/contact">
                Schedule a Consultation
                <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
