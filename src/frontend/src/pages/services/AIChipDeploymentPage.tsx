import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  Car,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Globe,
  HeartPulse,
  LayoutGrid,
  Lock,
  Radio,
  Rocket,
  Settings2,
  Smartphone,
  TrendingUp,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import FlashOverlay from "../../components/FlashOverlay";
import PageHero from "../../components/PageHero";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { useStaggerAnimation } from "../../hooks/useStaggerAnimation";

// ─── Data ──────────────────────────────────────────────────────────────────────

const serviceAreas = [
  {
    icon: Cpu,
    title: "AI Infrastructure Design",
    color: "bg-blue-500/10 border-blue-500/30",
    iconColor: "text-blue-400",
    description:
      "Architecture design for AI chip deployment environments — from edge inference hardware selection to data-centre AI cluster layout. We define the compute fabric, memory hierarchy, thermal envelope, and power delivery architecture to support your AI workload from day one.",
    points: [
      "Hardware platform selection — GPU, NPU, ASIC, FPGA",
      "Cluster topology and interconnect architecture (NVLink, InfiniBand)",
      "Thermal and power delivery design for AI accelerators",
      "Edge vs. cloud inference trade-off analysis",
    ],
  },
  {
    icon: Settings2,
    title: "Silicon Optimisation",
    color: "bg-cyan-500/10 border-cyan-500/30",
    iconColor: "text-cyan-400",
    description:
      "Model-to-silicon alignment services that maximise inference throughput and minimise latency on your target hardware. Our engineers work across quantisation, pruning, kernel fusion, and compiler-level tuning to extract peak performance from your AI silicon investment.",
    points: [
      "Model quantisation (INT8/INT4/FP8) for edge and cloud targets",
      "TensorRT, OpenVINO, and custom kernel optimisation",
      "Compiler tuning for NPU and custom ASIC targets",
      "Benchmarking and performance regression frameworks",
    ],
  },
  {
    icon: Rocket,
    title: "Deployment Pipeline Engineering",
    color: "bg-violet-500/10 border-violet-500/30",
    iconColor: "text-violet-400",
    description:
      "End-to-end MLOps pipelines that take trained AI models from lab to silicon at scale — with full CI/CD, model versioning, A/B rollout controls, and hardware-in-the-loop testing gates baked in from the start.",
    points: [
      "Model packaging, containerisation, and registry management",
      "Hardware-in-the-loop (HIL) validation gates in CI/CD",
      "Canary and blue-green deployment for inference services",
      "Automated performance and accuracy regression testing",
    ],
  },
  {
    icon: Activity,
    title: "Post-Launch Operations",
    color: "bg-emerald-500/10 border-emerald-500/30",
    iconColor: "text-emerald-400",
    description:
      "Managed operations for live AI chip deployments — monitoring model drift, hardware health, inference SLAs, and power efficiency across fleet-wide deployments. We provide 24/7 NOC support and continuous model refresh cadences aligned to your data pipeline.",
    points: [
      "Real-time inference latency and throughput monitoring",
      "Model drift detection and automated retraining triggers",
      "Hardware fleet health monitoring and predictive maintenance",
      "Capacity planning and silicon procurement advisory",
    ],
  },
];

const industryUseCases = [
  {
    icon: Car,
    industry: "Automotive",
    accent: "border-amber-500/40 bg-amber-500/5",
    accentText: "text-amber-400",
    headline: "ADAS & Autonomous Driving Silicon",
    description:
      "Deploy real-time inference for ADAS perception stacks on automotive-grade SoCs (NVIDIA Orin, TDA4, Mobileye EyeQ). We handle AUTOSAR-compliant firmware integration, ISO 26262 ASIL-D validation pipelines, and over-the-air (OTA) model update frameworks for production vehicle fleets.",
    useCases: [
      "Object detection and LiDAR fusion on embedded automotive SoCs",
      "ASIL-D safety validation for AI inference outputs",
      "OTA model update with rollback and fleet management",
      "Thermal-aware inference scheduling for in-vehicle compute",
    ],
    stats: { value: "<10ms", label: "Inference Latency Target" },
  },
  {
    icon: Radio,
    industry: "Telecom",
    accent: "border-blue-500/40 bg-blue-500/5",
    accentText: "text-blue-400",
    headline: "5G Network AI Acceleration",
    description:
      "Accelerate RAN intelligence and network operations with AI chips deployed at the network edge. We engineer AI inference pipelines for signal processing, anomaly detection, traffic prediction, and intelligent handover — directly on telco-grade DPUs and custom ASICs in base station hardware.",
    useCases: [
      "AI-powered radio resource management on edge hardware",
      "Anomaly detection and self-healing network automation",
      "Real-time traffic prediction for dynamic spectrum allocation",
      "Deployment on O-RAN compliant xApp and rApp platforms",
    ],
    stats: { value: "99.99%", label: "Network SLA Achieved" },
  },
  {
    icon: HeartPulse,
    industry: "Healthcare",
    accent: "border-rose-500/40 bg-rose-500/5",
    accentText: "text-rose-400",
    headline: "Medical AI Inference at the Point of Care",
    description:
      "Deploy diagnostic AI models on FDA-cleared medical imaging hardware and edge devices for real-time clinical decision support. Our teams handle HIPAA-compliant deployment pipelines, model validation under IEC 62304, and integration with DICOM and FHIR clinical data standards.",
    useCases: [
      "Radiology AI on PACS-integrated inference accelerators",
      "IEC 62304 compliant model deployment and change control",
      "Real-time surgical guidance on embedded vision hardware",
      "DICOM and FHIR integration for AI-augmented clinical workflows",
    ],
    stats: { value: "98.5%", label: "Diagnostic Accuracy Rate" },
  },
  {
    icon: Smartphone,
    industry: "Consumer Electronics",
    accent: "border-violet-500/40 bg-violet-500/5",
    accentText: "text-violet-400",
    headline: "On-Device AI for Consumer Products",
    description:
      "Bring AI capabilities directly onto consumer devices — smartphones, wearables, smart home hardware, and XR headsets — with efficient on-device inference that preserves battery life and user privacy. We optimise models for Qualcomm Hexagon, Apple Neural Engine, MediaTek APU, and Samsung NPU targets.",
    useCases: [
      "Model compression and quantisation for mobile NPU targets",
      "Power-efficient inference for always-on AI features",
      "Privacy-preserving on-device inference (no cloud dependency)",
      "Multi-modal AI (vision + audio + sensor fusion) on edge SoCs",
    ],
    stats: { value: "5× ", label: "Power Efficiency Gain" },
  },
];

const enterpriseBenefits = [
  {
    icon: Zap,
    metric: "3× Faster",
    label: "Time-to-Production",
    description:
      "Structured deployment frameworks compress model-to-silicon timelines from months to weeks, with reusable CI/CD templates and pre-validated hardware configurations.",
  },
  {
    icon: TrendingUp,
    metric: "60% Lower",
    label: "Inference Cost",
    description:
      "Silicon-level optimisation (quantisation, kernel fusion, batching) cuts compute cost per inference by 50–70% versus unoptimised baseline deployments.",
  },
  {
    icon: Lock,
    metric: "100%",
    label: "Compliance Coverage",
    description:
      "Every deployment pipeline includes industry-specific regulatory validation — AUTOSAR ISO 26262, IEC 62304 for medical, HIPAA for healthcare data, GDPR for EU deployments.",
  },
  {
    icon: Globe,
    metric: "15+ Countries",
    label: "Fleet Deployments Managed",
    description:
      "Managed operations spanning edge devices to data-centre clusters across global manufacturing, telecom, and healthcare networks with 24/7 NOC coverage.",
  },
  {
    icon: Activity,
    metric: "99.9% SLA",
    label: "Inference Uptime",
    description:
      "Production-grade reliability engineering with redundant inference paths, automated failover, and real-time health monitoring for critical AI workloads.",
  },
];

const technsquareCapabilities = [
  {
    category: "Silicon Expertise",
    icon: Cpu,
    items: [
      "NVIDIA Jetson, A100/H100, Drive Orin",
      "Intel Gaudi, Habana, Mobileye EyeQ",
      "Qualcomm Cloud AI, Snapdragon NPU",
      "Custom ASIC bring-up and BSP development",
      "FPGA inference acceleration (Xilinx Versal)",
    ],
  },
  {
    category: "Software & Toolchain",
    icon: LayoutGrid,
    items: [
      "TensorRT, TensorFlow Lite, ONNX Runtime",
      "OpenVINO, Qualcomm SNPE/QNN, CoreML",
      "MLflow, Kubeflow, Triton Inference Server",
      "Kubernetes, Helm, GitOps deployment",
      "Custom kernel development in CUDA / HIP / OpenCL",
    ],
  },
  {
    category: "Domain Certifications",
    icon: Lock,
    items: [
      "ISO 26262 ASIL-A to ASIL-D (Automotive)",
      "IEC 62304 Medical Device Software",
      "AUTOSAR Classic & Adaptive Platform",
      "O-RAN Alliance xApp / rApp Architecture",
      "HIPAA & GDPR Compliant AI Pipelines",
    ],
  },
];

const getStartedSteps = [
  {
    num: "01",
    title: "Requirements Discovery",
    desc: "A structured 2-hour workshop to capture your target hardware platform, AI workload profile, latency/throughput SLAs, regulatory constraints, and deployment topology.",
  },
  {
    num: "02",
    title: "Architecture Blueprint",
    desc: "Our silicon and MLOps architects deliver a deployment blueprint covering hardware selection, pipeline design, performance targets, and regulatory compliance approach — within 5 business days.",
  },
  {
    num: "03",
    title: "Proof of Concept",
    desc: "A 4–6 week PoC demonstrating your key AI model on target hardware, with benchmark results, identified optimisation levers, and a risk-assessed production deployment plan.",
  },
  {
    num: "04",
    title: "Production Deployment",
    desc: "Full deployment engineering, hardware-in-the-loop validation, CI/CD pipeline setup, and managed operations handover with 24/7 NOC support from day one.",
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function AIChipDeploymentPage() {
  const defSection = useScrollAnimation({ threshold: 0.08 });
  const defStagger = useStaggerAnimation(serviceAreas.length, {
    staggerDelay: 130,
  });
  const industrySection = useScrollAnimation({ threshold: 0.06 });
  const industryStagger = useStaggerAnimation(industryUseCases.length, {
    staggerDelay: 120,
  });
  const benefitsSection = useScrollAnimation({ threshold: 0.08 });
  const capSection = useScrollAnimation({ threshold: 0.08 });
  const capStagger = useStaggerAnimation(technsquareCapabilities.length, {
    staggerDelay: 120,
  });
  const stepsSection = useScrollAnimation({ threshold: 0.08 });
  const ctaSection = useScrollAnimation({ threshold: 0.15 });

  return (
    <div className="relative">
      <FlashOverlay />

      {/* ── Hero ── */}
      <PageHero
        imageSrc="/assets/generated/hero-ai-chip-deployment.dim_1920x800.jpg"
        title="AI Chip Deployment Practice"
        subtitle="End-to-end silicon deployment — from AI infrastructure design and silicon optimisation to production pipeline engineering and managed post-launch operations."
        overlayColor="from-[#0a1628]/92 via-blue-900/70 to-blue-700/35"
        scene3DType="ai"
      />

      {/* ── Service Definition ── */}
      <section
        ref={defSection.ref as React.RefObject<HTMLElement>}
        className="py-16"
      >
        <div className="container">
          <div
            className={`mb-4 animate-on-scroll ${
              defSection.isVisible ? "is-visible" : ""
            }`}
          >
            <Badge
              variant="outline"
              className="mb-4 border-primary/40 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider px-3 py-1"
            >
              Technology Service
            </Badge>
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              What Is AI Chip Deployment Practice?
            </h2>
            <p className="max-w-3xl text-lg text-muted-foreground">
              AI Chip Deployment Practice is Technsquare&apos;s dedicated
              service line that bridges the gap between trained AI models and
              live silicon — providing end-to-end expertise from infrastructure
              design through production operations across automotive, telecom,
              healthcare, and consumer electronics verticals.
            </p>
          </div>

          <div
            ref={defStagger.ref as React.RefObject<HTMLDivElement>}
            className="mt-12 grid gap-8 md:grid-cols-2"
          >
            {serviceAreas.map((area, i) => {
              const Icon = area.icon;
              return (
                <div
                  key={area.title}
                  data-ocid={`ai-chip.service-area.item.${i + 1}`}
                  className={`${defStagger.getItemClass(
                    i,
                  )} ai-chip-card-glass rounded-xl border ${
                    area.color
                  } p-6 flex flex-col gap-4`}
                  style={defStagger.getItemStyle(i)}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${
                        area.color
                      }`}
                    >
                      <Icon className={`h-6 w-6 ${area.iconColor}`} />
                    </div>
                    <h3 className="text-lg font-semibold">{area.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {area.description}
                  </p>
                  <ul className="mt-auto space-y-2">
                    {area.points.map((pt) => (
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

      {/* ── Industry Use Cases ── */}
      <section
        ref={industrySection.ref as React.RefObject<HTMLElement>}
        className="bg-muted/30 py-16"
      >
        <div className="container">
          <div
            className={`mb-4 animate-on-scroll ${
              industrySection.isVisible ? "is-visible" : ""
            }`}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Industry Use Cases
            </h2>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Purpose-built AI chip deployment expertise across four major
              verticals — each with domain-specific compliance, toolchain, and
              silicon requirements.
            </p>
          </div>

          <div
            ref={industryStagger.ref as React.RefObject<HTMLDivElement>}
            className="mt-12 grid gap-8 md:grid-cols-2"
          >
            {industryUseCases.map((uc, i) => {
              const Icon = uc.icon;
              return (
                <div
                  key={uc.industry}
                  data-ocid={`ai-chip.industry.item.${i + 1}`}
                  className={`${industryStagger.getItemClass(
                    i,
                  )} rounded-xl border ${
                    uc.accent
                  } bg-card p-6 flex flex-col gap-4 card-hover-lift`}
                  style={industryStagger.getItemStyle(i)}
                >
                  {/* Industry header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                          uc.accent
                        }`}
                      >
                        <Icon className={`h-5 w-5 ${uc.accentText}`} />
                      </div>
                      <div>
                        <span
                          className={`text-xs font-bold uppercase tracking-wider ${
                            uc.accentText
                          }`}
                        >
                          {uc.industry}
                        </span>
                        <h3 className="font-semibold text-foreground">
                          {uc.headline}
                        </h3>
                      </div>
                    </div>
                    <div
                      className={`rounded-lg border ${
                        uc.accent
                      } px-3 py-2 text-center shrink-0`}
                    >
                      <div
                        className={`text-base font-bold ${
                          uc.accentText
                        } leading-none`}
                      >
                        {uc.stats.value}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5 leading-none max-w-[80px]">
                        {uc.stats.label}
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {uc.description}
                  </p>

                  <ul className="mt-auto space-y-1.5">
                    {uc.useCases.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                        <span className="text-foreground/90">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Enterprise Benefits ── */}
      <section
        ref={benefitsSection.ref as React.RefObject<HTMLElement>}
        className="py-16"
      >
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Enterprise Business Benefits
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Measurable outcomes that Technsquare&apos;s AI Chip Deployment
              Practice delivers for enterprise clients.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-5">
            {enterpriseBenefits.map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.label}
                  data-ocid={`ai-chip.benefit.item.${i + 1}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="ai-chip-stat-card rounded-xl border border-primary/20 bg-card p-5 text-center flex flex-col items-center gap-3"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-extrabold text-primary leading-none">
                      {benefit.metric}
                    </div>
                    <div className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-foreground/70">
                      {benefit.label}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Technsquare Capabilities ── */}
      <section
        ref={capSection.ref as React.RefObject<HTMLElement>}
        className="bg-muted/30 py-16"
      >
        <div className="container">
          <div
            className={`mb-12 animate-on-scroll ${
              capSection.isVisible ? "is-visible" : ""
            }`}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Technsquare Capabilities
            </h2>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Deep technical bench across silicon platforms, software
              toolchains, and domain-specific certification frameworks.
            </p>
          </div>

          <div
            ref={capStagger.ref as React.RefObject<HTMLDivElement>}
            className="grid gap-8 md:grid-cols-3"
          >
            {technsquareCapabilities.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.category}
                  data-ocid={`ai-chip.capability.item.${i + 1}`}
                  className={`${capStagger.getItemClass(
                    i,
                  )} rounded-xl border border-primary/20 bg-card p-6 card-hover-lift flex flex-col gap-4`}
                  style={capStagger.getItemStyle(i)}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground">
                      {cap.category}
                    </h3>
                  </div>
                  <ul className="space-y-2">
                    {cap.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                        <span className="text-foreground/90">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Tech stack badges */}
          <div
            className={`mt-10 rounded-xl border border-primary/20 bg-card p-6 animate-on-scroll ${
              capSection.isVisible ? "is-visible" : ""
            }`}
            style={{ transitionDelay: "0.3s" }}
          >
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Supported Platforms & Toolchains
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                "NVIDIA TensorRT",
                "ONNX Runtime",
                "TensorFlow Lite",
                "OpenVINO",
                "Qualcomm SNPE",
                "Apple CoreML",
                "Triton Inference Server",
                "Kubeflow",
                "MLflow",
                "CUDA",
                "OpenCL",
                "HIP",
                "Kubernetes",
                "Helm",
                "GitOps",
                "SystemVerilog",
                "UVM",
                "AUTOSAR",
                "O-RAN",
                "FHIR",
              ].map((tech) => (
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
        </div>
      </section>

      {/* ── Get Started Workflow ── */}
      <section
        ref={stepsSection.ref as React.RefObject<HTMLElement>}
        className="py-16"
      >
        <div className="container">
          <div
            className={`mb-12 animate-on-scroll ${
              stepsSection.isVisible ? "is-visible" : ""
            }`}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              How We Get You to Production
            </h2>
            <p className="max-w-2xl text-lg text-muted-foreground">
              A structured four-phase engagement designed to deliver a
              production-ready AI chip deployment in as little as 8 weeks.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {getStartedSteps.map((step, i) => (
              <div
                key={step.num}
                data-ocid={`ai-chip.step.item.${i + 1}`}
                className={`stagger-item ${
                  stepsSection.isVisible ? "is-visible" : ""
                } rounded-xl border border-border bg-card p-6 card-hover-lift flex flex-col gap-3`}
                style={
                  {
                    "--stagger-delay": `${(i + 1) * 120}ms`,
                  } as React.CSSProperties
                }
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <span className="text-sm font-bold text-primary">
                      {step.num}
                    </span>
                  </div>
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

      {/* ── CTA Section ── */}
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
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/20 border border-primary/40">
              <Cpu className="h-8 w-8 text-sky-400" />
            </div>
            <Badge
              variant="outline"
              className="mb-4 border-sky-400/40 bg-sky-400/10 text-sky-300 text-xs font-semibold uppercase tracking-wider"
            >
              AI Chip Deployment Practice
            </Badge>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
              Ready to Deploy AI at the Silicon Level?
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-white/80">
              Talk to a Technsquare silicon and MLOps expert about your AI
              deployment requirements. We&apos;ll assess your hardware platform,
              workload profile, and compliance needs — and deliver an
              architecture blueprint within 5 business days.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                type="button"
                data-ocid="ai-chip.cta.consultation_button"
                asChild
                className="btn-primary-gradient px-10 py-3 text-base font-bold"
              >
                <Link to="/consultation">
                  Request a Consultation
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                type="button"
                data-ocid="ai-chip.cta.services_button"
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
