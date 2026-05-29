import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  BarChart3,
  ChevronRight,
  Globe,
  Layers,
  Network,
  Radio,
  Search,
  Settings,
  Shield,
  Smartphone,
  Users,
  Wifi,
  Zap,
} from "lucide-react";
import IndustryDetailPage, {
  type IndustryDetailData,
} from "./IndustryDetailPage";

const data: IndustryDetailData = {
  slug: "telecom",
  name: "Telecommunications",
  industryType: "telecom",
  heroTitle: "Telecommunications Solutions",
  heroSubtitle:
    "Modernizing BSS/OSS systems, accelerating 5G rollout, and building cloud-native network functions for telecom carriers and communication equipment vendors worldwide.",
  overview: [
    "Technsquare partners with telecom carriers, tower companies, and communication equipment vendors to navigate the industry's most transformative decade — the shift to cloud-native 5G, open RAN, and software-defined networking. We provide software engineering for OSS/BSS modernization, cloud-native network function development, and Oracle Communications Cloud implementations that reduce operational costs while dramatically improving service agility.",
    "Our network automation capabilities leverage AI/ML to transform reactive network operations into proactive intelligence: anomaly detection models that identify degradation before customers notice, predictive capacity planning that eliminates manual network dimensioning, and automated root cause analysis that cuts mean-time-to-repair (MTTR) by 70%. We integrate these capabilities into existing NOC toolchains with minimal disruption to live network operations.",
    "For telecom hardware vendors, our semiconductor team delivers PHY layer IP design, FPGA-based protocol acceleration, and ASIC verification for 5G NR, Wi-Fi 7, and next-generation optical transport equipment. Through our Master Service Provider model, telecoms can rapidly scale engineering teams for major network transformation programs without the overhead of traditional contractor management.",
  ],
  services: [
    {
      icon: Wifi,
      title: "5G Network Software",
      description:
        "Cloud-native 5G core (5GC) and RAN software development using O-RAN interfaces, containerized NFs on Kubernetes, and CI/CD pipelines aligned to ETSI NFV and 3GPP Release 17/18 specifications.",
    },
    {
      icon: Layers,
      title: "BSS/OSS Modernization",
      description:
        "End-to-end BSS/OSS transformation: legacy billing system migration, CRM modernization, order management, and service fulfillment on Oracle Communications Cloud, Amdocs, and Netcracker platforms.",
    },
    {
      icon: Network,
      title: "Network Function Virtualization",
      description:
        "VNF/CNF design and deployment on ETSI MANO/ONAP orchestration platforms. Cloud-native network functions for IMS, EPC, and 5GC including vSMF, vUPF, vAMF, and vAUSF implementations.",
    },
    {
      icon: Radio,
      title: "IoT Platform Development",
      description:
        "Scalable IoT connectivity management platforms for massive IoT (mIoT) and URLLC use cases — device lifecycle management, multi-RAT connectivity (NB-IoT, LTE-M, 5G NR), and edge computing integration.",
    },
    {
      icon: Smartphone,
      title: "Customer Experience Management",
      description:
        "AI-driven CEM platforms with omnichannel service delivery, predictive churn management, and real-time customer satisfaction scoring — reducing churn by 25–40% for consumer and enterprise telecom segments.",
    },
    {
      icon: BarChart3,
      title: "Billing Systems",
      description:
        "Convergent billing platform development and migration supporting real-time charging, policy management, and multi-play bundles. Online Charging System (OCS) implementations aligned to 3GPP Ro/Gy/Sy interfaces.",
    },
    {
      icon: Globe,
      title: "Network Analytics",
      description:
        "Real-time network performance analytics using Kafka, InfluxDB, and Grafana — with ML models for anomaly detection, capacity forecasting, and automated root cause analysis integrated into existing NOC workflows.",
    },
    {
      icon: Shield,
      title: "Spectrum Management",
      description:
        "Dynamic spectrum management platforms for 5G NR, O-RAN, and shared spectrum (CBRS) deployments — AI-driven interference mitigation, spectrum utilization optimization, and regulatory compliance reporting.",
    },
  ],
  techStack: [
    {
      category: "Network & Protocol",
      items: ["OpenStack", "Kubernetes", "ONAP", "O-RAN", "ETSI NFV"],
    },
    {
      category: "BSS/OSS Platforms",
      items: ["Oracle Communications", "Amdocs", "Netcracker", "Ericsson OSS"],
    },
    {
      category: "Software & Automation",
      items: ["Java", "Python", "Ansible", "Terraform", "Go"],
    },
    {
      category: "Data & Observability",
      items: ["Kafka", "InfluxDB", "Grafana", "Elasticsearch", "Prometheus"],
    },
    {
      category: "Semiconductor & Hardware",
      items: [
        "VHDL",
        "SystemVerilog",
        "FPGA (Xilinx/Intel)",
        "PHY Layer IP",
        "UVM",
      ],
    },
  ],
  stats: [
    { value: 35, suffix: "+", label: "Telecom Clients", icon: Users },
    { value: 99, suffix: ".99%", label: "Network Uptime Achieved", icon: Wifi },
    { value: 5, suffix: "+", label: "5G Rollout Projects", icon: Radio },
    {
      value: 100,
      suffix: "M+",
      label: "Subscribers on Managed Platforms",
      icon: Globe,
    },
  ],
  caseStudy: {
    client: "Regional Telecom Operator (22M Subscribers)",
    challenge:
      "A mid-size telecom operator was running a 15-year-old monolithic BSS stack that took 6 months to launch a new tariff plan, had 4.2% billing error rate causing $18M in annual revenue leakage, and required 40 FTE just to keep the lights on.",
    solution:
      "Technsquare executed a phased BSS modernization to Oracle Communications Billing and Revenue Management (BRM), implementing a microservices-based mediation layer, real-time charging integration, and automated reconciliation pipelines. We ran parallel billing for 6 months to ensure zero revenue impact during cutover.",
    result:
      "Cut operational costs by 30%, improved billing accuracy to 99.99% (eliminating $17.8M in annual revenue leakage), and reduced new product launch time from 6 months to 3 weeks.",
    tags: [
      "BSS Modernization",
      "Oracle BRM",
      "Billing",
      "Microservices",
      "Cost Optimization",
      "Revenue Assurance",
    ],
  },
  process: [
    {
      step: 1,
      icon: Search,
      title: "Network & OSS Assessment",
      description:
        "Technical audit of existing network architecture, OSS/BSS stack, integration landscape, and operational KPIs — establishing a clear transformation baseline and business case.",
    },
    {
      step: 2,
      icon: Layers,
      title: "Architecture & Roadmap",
      description:
        "Cloud-native target architecture design, vendor evaluation, and phased migration roadmap — with risk mitigation strategies that keep live network services unaffected throughout transformation.",
    },
    {
      step: 3,
      icon: Settings,
      title: "Build & Migrate",
      description:
        "Parallel-run migration approach with automated regression testing, network simulation, and performance benchmarking to validate each wave before production cutover.",
    },
    {
      step: 4,
      icon: Zap,
      title: "Operate & Optimize",
      description:
        "Managed operations, NOC integration, continuous performance monitoring, and AI-driven optimization — delivering compounding gains in network quality and operational efficiency.",
    },
  ],
};

export default function TelecomIndustryPage() {
  return (
    <div>
      <IndustryDetailPage data={data} />
      {/* ── Talk to an Expert CTA ── */}
      <section className="bg-[#0a1628] py-20 border-t border-blue-900/40">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
              Ready to Accelerate Your 5G & Network Transformation?
            </h2>
            <p className="mb-8 text-lg text-blue-200/80 leading-relaxed">
              Technsquare delivers cloud-native 5G software, BSS/OSS
              modernization, and AI-driven network operations for carriers and
              vendors worldwide — with the scale and expertise to execute your
              most complex network transformation programs.
            </p>
            <Button
              type="button"
              data-ocid="telecom.expert_cta_button"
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
