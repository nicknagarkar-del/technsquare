import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  Car,
  ChevronRight,
  Cpu,
  Factory,
  Globe,
  Layers,
  Radio,
  Search,
  Settings,
  Shield,
  Smartphone,
  Truck,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import IndustryDetailPage, {
  type IndustryDetailData,
} from "./IndustryDetailPage";

const data: IndustryDetailData = {
  slug: "automotive",
  name: "Automotive",
  industryType: "automotive",
  heroTitle: "Automotive Industry Solutions",
  heroSubtitle:
    "Driving the future of mobility through connected vehicle software, ADAS validation, manufacturing digitization, and semiconductor IP for next-generation automotive systems.",
  overview: [
    "Technsquare is at the forefront of automotive software engineering, partnering with OEMs, Tier-1 suppliers, and mobility startups to accelerate the development of next-generation vehicle systems. From embedded ECU software and AUTOSAR-based architectures to ADAS simulation frameworks and connected vehicle telematics platforms, we deliver the full spectrum of automotive software expertise.",
    "Our semiconductor team supports automotive chip design companies with functional safety-compliant verification (ISO 26262), RTL design, and FPGA prototyping for SoCs targeting ADAS, infotainment, and powertrain control applications. We work alongside OEM silicon teams and Tier-1 suppliers to compress verification cycles and achieve ASIL-D certification milestones on schedule.",
    "Through our Global Capability Center model, we establish dedicated offshore R&D hubs for automotive companies — enabling cost-effective scaling of engineering capacity for major product programs. Our Azure IoT and Oracle Cloud Manufacturing implementations bring real-time plant floor visibility, predictive maintenance, and supply chain digitization to automotive manufacturers navigating the shift to EV production.",
  ],
  services: [
    {
      icon: Radio,
      title: "Connected Vehicle Platforms",
      description:
        "End-to-end connected vehicle solutions: OTA update management, telematics data ingestion, remote diagnostics, and V2X communication platforms built on Azure IoT Hub and AWS IoT Core.",
    },
    {
      icon: Layers,
      title: "Manufacturing MES Systems",
      description:
        "Manufacturing Execution System development and integration for automotive assembly plants — real-time production tracking, quality management, and OEE dashboards on Azure and Oracle Cloud Manufacturing.",
    },
    {
      icon: Car,
      title: "Dealer Management Software",
      description:
        "Modern DMS platforms integrating inventory, F&I, CRM, and service scheduling. Digital showroom experiences with 3D vehicle configurators and online deal-building connected to OEM back-office systems.",
    },
    {
      icon: Zap,
      title: "EV & Charging Infrastructure",
      description:
        "EV charging network management platforms, battery management system (BMS) software, and charge scheduling algorithms that optimize grid load and customer charging cost for fleet and retail operators.",
    },
    {
      icon: Shield,
      title: "ADAS Validation & Simulation",
      description:
        "Hardware-in-the-loop (HiL) and software-in-the-loop (SiL) testing frameworks for ADAS systems using MATLAB/Simulink, CarSim, and ROS2. ISO 26262 functional safety verification and SOTIF analysis.",
    },
    {
      icon: Truck,
      title: "Fleet Management",
      description:
        "IoT-connected fleet management platforms for commercial vehicle operators — real-time GPS tracking, driver behavior analytics, fuel optimization, and predictive maintenance scheduling.",
    },
    {
      icon: Wrench,
      title: "Predictive Maintenance",
      description:
        "ML-powered predictive maintenance systems ingesting CAN bus, OBD-II, and sensor data to predict component failures 30–90 days in advance, minimizing unplanned downtime for manufacturers and fleet operators.",
    },
    {
      icon: Smartphone,
      title: "Digital Showrooms",
      description:
        "Immersive digital retail experiences: AR/VR vehicle configurators, virtual test drives, and online reservation systems that extend the dealership experience to every device.",
    },
  ],
  techStack: [
    {
      category: "Embedded & Real-Time",
      items: ["C / C++", "AUTOSAR", "MISRA C", "FreeRTOS", "QNX"],
    },
    {
      category: "ADAS & Simulation",
      items: ["ROS2", "MATLAB/Simulink", "CarSim", "NVIDIA DRIVE", "OpenCV"],
    },
    {
      category: "Connected Vehicle & Cloud",
      items: [
        "Azure IoT Hub",
        "AWS IoT Core",
        "OTA Update Systems",
        "CAN Bus",
        "V2X",
      ],
    },
    {
      category: "Semiconductor & Verification",
      items: ["SystemVerilog", "UVM", "VHDL", "Cadence Xcelium", "Synopsys VC"],
    },
    {
      category: "Manufacturing & Analytics",
      items: [
        "Oracle Cloud Manufacturing",
        "Azure Synapse",
        "Python",
        "Grafana",
        "Tableau",
      ],
    },
  ],
  stats: [
    { value: 40, suffix: "+", label: "Automotive Clients", icon: Users },
    {
      value: 35,
      suffix: "%",
      label: "Manufacturing Efficiency Gains",
      icon: BarChart3,
    },
    { value: 100, suffix: "+", label: "Connected Vehicle Projects", icon: Car },
    {
      value: 50,
      suffix: "M+",
      label: "Data Points Processed Daily",
      icon: Cpu,
    },
  ],
  caseStudy: {
    client: "Global Tier-1 Automotive Supplier",
    challenge:
      "A major Tier-1 supplier producing powertrain control modules for 4 OEMs was experiencing 18% unplanned production downtime due to unexpected assembly line equipment failures — costing $12M per year in lost production and emergency maintenance.",
    solution:
      "Technsquare developed a predictive maintenance platform that ingests vibration, temperature, and operational data from 800+ production machines via Azure IoT Edge, feeding an ensemble ML model that predicts failure probability up to 60 days in advance with 89% accuracy.",
    result:
      "Reduced unplanned downtime by 60%, cutting annual maintenance costs by $7M and improving OEE from 74% to 91% within 12 months of deployment.",
    tags: [
      "Predictive Maintenance",
      "Azure IoT",
      "ML",
      "Manufacturing",
      "Tier-1",
      "OEE",
    ],
  },
  process: [
    {
      step: 1,
      icon: Search,
      title: "Technical Discovery",
      description:
        "In-depth review of vehicle architecture, ECU topology, software requirements, and safety goals (HARA/FMEA) to establish the technical baseline and program plan.",
    },
    {
      step: 2,
      icon: Shield,
      title: "Safety & Architecture Design",
      description:
        "Functional safety concept development (ISO 26262), AUTOSAR architecture design, and interface control document (ICD) definition aligned to OEM CSMS and SUMS requirements.",
    },
    {
      step: 3,
      icon: Settings,
      title: "Development & Verification",
      description:
        "Software development, HiL/SiL testing, fault injection, and model-based testing — with continuous integration into OEM DOORS and JIRA traceability frameworks.",
    },
    {
      step: 4,
      icon: Zap,
      title: "Production & Support",
      description:
        "Series production support, OTA update management, field issue analysis, and continuous improvement engineering aligned to your vehicle program lifecycle.",
    },
  ],
};

export default function AutomotiveIndustryPage() {
  return (
    <div>
      <IndustryDetailPage data={data} />
      {/* ── SAP Manufacturing Cross-Navigation ── */}
      <section className="bg-[#070f1d] py-16">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <div className="flex flex-col items-center gap-6 rounded-2xl border border-orange-500/20 bg-orange-500/[0.04] p-8 text-center backdrop-blur-sm transition-all duration-300 hover:border-orange-400/40 hover:bg-orange-500/[0.07] md:flex-row md:text-left">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-orange-500/15 ring-1 ring-orange-400/30">
                <Factory className="h-8 w-8 text-orange-400" />
              </div>
              <div className="flex-1">
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-orange-400">
                  SAP for Manufacturing
                </p>
                <h3 className="mb-2 text-xl font-bold text-white">
                  Explore SAP Manufacturing &amp; Industry 4.0 Solutions
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  Accelerate your smart factory journey with SAP S/4HANA
                  Manufacturing, real-time production monitoring, IoT-driven
                  predictive maintenance, and integrated supply chain
                  visibility.
                </p>
              </div>
              <Link
                to="/services/sap-enterprise-solutions"
                data-ocid="automotive.sap_crossnav_link"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:scale-105 hover:bg-orange-500 hover:shadow-[0_0_20px_rgba(249,115,22,0.5)]"
              >
                View SAP Solutions
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Talk to an Expert CTA ── */}
      <section className="bg-[#0a1628] py-20">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
              Ready to Drive the Future of Automotive Innovation?
            </h2>
            <p className="mb-8 text-lg text-blue-200/80 leading-relaxed">
              Technsquare partners with OEMs and Tier-1 suppliers to accelerate
              connected vehicle development, compress embedded software cycles,
              and establish offshore R&D GCCs that deliver cutting-edge
              automotive engineering at scale.
            </p>
            <Button
              type="button"
              data-ocid="automotive.expert_cta_button"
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
