import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  BarChart3,
  Bot,
  Brain,
  ChevronRight,
  Globe,
  Heart,
  Lock,
  Search,
  Settings,
  Shield,
  Smartphone,
  Users,
  Video,
  Zap,
} from "lucide-react";
import IndustryDetailPage, {
  type IndustryDetailData,
} from "./IndustryDetailPage";

const data: IndustryDetailData = {
  slug: "healthcare",
  name: "Healthcare",
  industryType: "healthcare",
  heroTitle: "Healthcare Technology Solutions",
  heroSubtitle:
    "Delivering secure, HIPAA-compliant digital health platforms — from AI-powered diagnostics and EHR integration to telemedicine and revenue cycle management.",
  overview: [
    "Technsquare delivers secure, HIPAA/HITECH-compliant technology solutions for hospitals, integrated health systems, medtech companies, and digital health startups. We build EHR/EMR integration platforms, telemedicine applications, and AI-powered clinical decision support tools using Microsoft Azure Health Data Services, Azure API for FHIR, and Oracle Health Cloud — ensuring that every solution meets the highest standards of clinical data security and regulatory compliance.",
    "Our AI capabilities are reshaping clinical workflows: diagnostic support models that analyze imaging data to flag anomalies with specialist-level accuracy, NLP pipelines that extract structured insights from clinical notes, and risk stratification algorithms that identify high-risk patients weeks before deterioration events. We work alongside clinical informatics teams to validate, train, and deploy these models in compliance with FDA SaMD guidelines and IRB protocols.",
    "Through our Healthcare IT Staff Augmentation and GCC services, we provide hospitals and health systems with certified cloud architects, data engineers, HL7/FHIR integration specialists, and software developers — enabling faster technology initiatives without the long lead times of traditional hiring. Our teams have deep expertise in Epic, Cerner, and Allscripts integration, making us the partner of choice for health systems navigating complex EHR implementations.",
  ],
  services: [
    {
      icon: Activity,
      title: "Electronic Health Records (EHR)",
      description:
        "HL7 FHIR R4 and HL7 v2 integration platforms connecting EHR systems (Epic, Cerner, Allscripts) to downstream applications. Custom EHR modules, clinical workflow optimization, and interoperability frameworks.",
    },
    {
      icon: Video,
      title: "Telemedicine Platforms",
      description:
        "End-to-end telehealth platforms with HD video consultation, secure messaging, e-prescribing, and remote patient monitoring. HIPAA-compliant infrastructure on Azure with 99.99% uptime SLA.",
    },
    {
      icon: Brain,
      title: "AI-Powered Diagnostics",
      description:
        "Medical imaging AI models for radiology, pathology, and dermatology — detecting anomalies with >90% sensitivity. NLP-driven clinical note analysis, ICD-10 coding automation, and clinical trial patient matching.",
    },
    {
      icon: Heart,
      title: "Medical Device Integration",
      description:
        "IoMT device connectivity platforms integrating wearables, bedside monitors, infusion pumps, and imaging equipment into EHR and clinical analytics platforms using DICOM, IEEE 11073, and HL7 FHIR.",
    },
    {
      icon: Shield,
      title: "HIPAA Compliance Systems",
      description:
        "End-to-end HIPAA/HITECH compliance implementation: BAA management, PHI encryption, audit logging, access controls, and automated compliance monitoring using Microsoft Purview and Azure Policy.",
    },
    {
      icon: BarChart3,
      title: "Healthcare Analytics",
      description:
        "Population health management platforms, clinical quality reporting (HEDIS, STAR ratings), and operational dashboards using Azure Synapse, Tableau, and Power BI — turning clinical data into actionable outcomes.",
    },
    {
      icon: Smartphone,
      title: "Patient Engagement Apps",
      description:
        "Consumer-grade patient portals and mobile apps for appointment scheduling, care plan adherence, medication reminders, and secure provider messaging — improving patient activation and reducing no-show rates.",
    },
    {
      icon: Bot,
      title: "Revenue Cycle Management",
      description:
        "AI-powered RCM automation: prior authorization prediction, claims scrubbing, denial management, and payment posting. Reduces days in A/R by 30–45% and clean claim rate to >98%.",
    },
  ],
  techStack: [
    {
      category: "Interoperability Standards",
      items: ["HL7 FHIR R4", "HL7 v2", "DICOM", "CDA / CCDA", "IHE Profiles"],
    },
    {
      category: "EHR & Health Cloud",
      items: [
        "Epic FHIR APIs",
        "Cerner Millennium",
        "Azure Health Data Services",
        "Oracle Health",
      ],
    },
    {
      category: "AI / ML & Clinical",
      items: ["TensorFlow", "PyTorch", "Azure ML", "MONAI", "Hugging Face"],
    },
    {
      category: "Infrastructure & Security",
      items: [
        "Azure GovCloud",
        "AWS GovCloud",
        "Microsoft Purview",
        "Azure AD",
        "HashiCorp Vault",
      ],
    },
    {
      category: "Analytics & Reporting",
      items: ["Azure Synapse", "Tableau", "Power BI", "Databricks"],
    },
  ],
  stats: [
    { value: 60, suffix: "+", label: "Healthcare Clients", icon: Users },
    { value: 100, suffix: "%", label: "HIPAA Compliance Rate", icon: Lock },
    {
      value: 2,
      suffix: "M+",
      label: "Patients Served via Platforms",
      icon: Globe,
    },
    {
      value: 45,
      suffix: "%",
      label: "Diagnostic Accuracy Improvement",
      icon: Brain,
    },
  ],
  caseStudy: {
    client: "Regional Hospital Network (12 Facilities)",
    challenge:
      "A 12-hospital health system was drowning in diagnostic backlogs — radiologists reviewing 800+ studies per day with 72-hour average turnaround times, leading to delayed treatment decisions and physician burnout. The system needed AI assistance without disrupting existing Epic workflows.",
    solution:
      "Technsquare deployed an AI diagnostic support tool integrated directly into the Epic Radiology workflow via FHIR APIs. The model pre-screens CT and MRI studies, prioritizes urgent findings, and surfaces structured recommendations in the radiologist's worklist — reducing the cognitive load on physicians while keeping them in clinical control.",
    result:
      "Reduced diagnostic turnaround time by 45% — from 72 hours to 39 hours average — and flagged 23% more critical findings that had previously been missed in high-volume review queues.",
    tags: [
      "AI Diagnostics",
      "Epic Integration",
      "FHIR",
      "Radiology AI",
      "HIPAA",
      "Clinical Workflow",
    ],
  },
  process: [
    {
      step: 1,
      icon: Search,
      title: "Clinical Discovery",
      description:
        "Stakeholder interviews with clinical, IT, and compliance teams to map workflows, identify integration requirements, and define success metrics aligned to clinical and operational outcomes.",
    },
    {
      step: 2,
      icon: Shield,
      title: "Compliance Architecture",
      description:
        "HIPAA/HITECH compliance architecture design, threat modeling, PHI data flow mapping, and BAA establishment — ensuring security and compliance are foundational, not afterthoughts.",
    },
    {
      step: 3,
      icon: Settings,
      title: "Build & Validate",
      description:
        "Clinical software development with EHR integration, rigorous QA including clinical validation studies, and IRB/FDA compliance review before any patient-facing deployment.",
    },
    {
      step: 4,
      icon: Zap,
      title: "Deploy & Monitor",
      description:
        "Phased clinical rollout, staff training, ongoing model performance monitoring, and continuous improvement loops to ensure sustained clinical impact and regulatory compliance.",
    },
  ],
};

export default function HealthcareIndustryPage() {
  return (
    <div>
      <IndustryDetailPage data={data} />
      {/* ── Talk to an Expert CTA ── */}
      <section className="bg-[#0a1628] py-20 border-t border-blue-900/40">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
              Ready to Modernize Your Healthcare Technology?
            </h2>
            <p className="mb-8 text-lg text-blue-200/80 leading-relaxed">
              Technsquare helps healthcare organizations achieve HIPAA
              compliance, deploy AI-powered clinical tools, and build
              interoperable EHR platforms — with certified specialists who
              understand both clinical workflows and regulatory requirements.
            </p>
            <Button
              type="button"
              data-ocid="healthcare.expert_cta_button"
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
