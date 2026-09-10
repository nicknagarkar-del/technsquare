import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  ClipboardList,
  FileSearch,
  Globe,
  Mail,
  Phone,
  Smartphone,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import type React from "react";
import { type FormEvent, useState } from "react";
import PageHero from "../components/PageHero";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

// ── Types ──────────────────────────────────────────────────────────────────────

interface FieldErrors {
  fullName?: string;
  companyName?: string;
  email?: string;
  message?: string;
}

interface FormData {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  serviceOfInterest: string;
  industry: string;
  projectTimeline: string;
  message: string;
}

// ── Static data ────────────────────────────────────────────────────────────────

const trustMetrics = [
  { icon: Users, value: "500+", label: "Technology Professionals" },
  { icon: Star, value: "200+", label: "Global Enterprise Clients" },
  { icon: Globe, value: "15+", label: "Countries Covered" },
  { icon: TrendingUp, value: "98%", label: "Client Retention Rate" },
];

const whatHappensNext = [
  {
    icon: FileSearch,
    step: "01",
    title: "Expert Review Within 24 Hours",
    description:
      "Our senior enterprise advisors personally review your requirements and match you to the right specialist team for your industry and technology stack.",
    badge: "24-Hour Guarantee",
  },
  {
    icon: Calendar,
    step: "02",
    title: "Discovery Call Scheduled",
    description:
      "We schedule a focused discovery call with a dedicated solutions architect to explore your goals, constraints, and success criteria in depth.",
    badge: "Senior Assigned",
  },
  {
    icon: ClipboardList,
    step: "03",
    title: "Tailored Proposal Delivered",
    description:
      "You receive a detailed, costed proposal scoped exactly to your requirements — covering team structure, technology recommendations, timeline, and investment model.",
    badge: "No Obligation",
  },
];

const serviceOptions = [
  "Enterprise Application Development",
  "Product Engineering Services",
  "Staff Augmentation",
  "Global Capability Center",
  "Master Service Provider",
  "Employer of Record",
  "AI/ML Solutions",
  "Microsoft Technologies",
  "Oracle Cloud",
  "Other",
];

const industryOptions = [
  "Technology",
  "Retail & E-commerce",
  "Automotive",
  "Healthcare",
  "Telecommunications",
  "Other",
];

const timelineOptions = [
  "Immediate",
  "1–3 months",
  "3–6 months",
  "6–12 months",
  "Flexible",
];

// ── Validation ─────────────────────────────────────────────────────────────────

function validate(data: FormData): FieldErrors {
  const errors: FieldErrors = {};
  if (!data.fullName.trim()) errors.fullName = "Full name is required.";
  if (!data.companyName.trim())
    errors.companyName = "Company name is required.";
  if (!data.email.trim()) errors.email = "Business email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Please enter a valid email address.";
  if (!data.message.trim()) errors.message = "Requirements field is required.";
  return errors;
}

// ── Component ──────────────────────────────────────────────────────────────────

export default function ConsultationPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    serviceOfInterest: "",
    industry: "",
    projectTimeline: "",
    message: "",
  });
  const [touched, setTouched] = useState<
    Partial<Record<keyof FormData, boolean>>
  >({});
  const [errors, setErrors] = useState<FieldErrors>({});

  const metricsSection = useScrollAnimation({ threshold: 0.1 });
  const formSection = useScrollAnimation({ threshold: 0.1 });
  const nextStepsSection = useScrollAnimation({ threshold: 0.1 });

  const update =
    (field: keyof FormData) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleBlur = (field: keyof FormData) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate({ ...formData }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const allTouched = Object.fromEntries(
      (Object.keys(formData) as (keyof FormData)[]).map((k) => [k, true]),
    ) as Partial<Record<keyof FormData, boolean>>;
    setTouched(allTouched);
    const fieldErrors = validate(formData);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({
        fullName: "",
        companyName: "",
        email: "",
        phone: "",
        serviceOfInterest: "",
        industry: "",
        projectTimeline: "",
        message: "",
      });
      setTouched({});
      setErrors({});
    }, 6000);
  };

  // ── Circuit overlay SVG (full-page, pointer-events:none) ──
  const CircuitOverlay = (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{
          width: "100%",
          height: "100%",
          position: "absolute",
          inset: 0,
          opacity: 0.07,
        }}
      >
        <line
          x1="0"
          y1="150"
          x2="1440"
          y2="150"
          stroke="#00d4ff"
          strokeWidth="1"
          style={{ animation: "circuit-pulse 4s ease-in-out infinite" }}
        />
        <line
          x1="0"
          y1="300"
          x2="1440"
          y2="300"
          stroke="#00d4ff"
          strokeWidth="1"
          style={{ animation: "circuit-pulse-offset 4s ease-in-out infinite" }}
        />
        <line
          x1="0"
          y1="450"
          x2="1440"
          y2="450"
          stroke="#00d4ff"
          strokeWidth="1"
          style={{ animation: "circuit-pulse 4s ease-in-out 1s infinite" }}
        />
        <line
          x1="0"
          y1="600"
          x2="1440"
          y2="600"
          stroke="#00d4ff"
          strokeWidth="1"
          style={{
            animation: "circuit-pulse-offset 4s ease-in-out 0.5s infinite",
          }}
        />
        <line
          x1="0"
          y1="750"
          x2="1440"
          y2="750"
          stroke="#00d4ff"
          strokeWidth="1"
          style={{ animation: "circuit-pulse 5s ease-in-out 1.5s infinite" }}
        />
        <line
          x1="180"
          y1="0"
          x2="180"
          y2="900"
          stroke="#00d4ff"
          strokeWidth="1"
          style={{
            animation: "circuit-pulse-offset 5s ease-in-out 0.8s infinite",
          }}
        />
        <line
          x1="360"
          y1="0"
          x2="360"
          y2="900"
          stroke="#00d4ff"
          strokeWidth="1"
          style={{ animation: "circuit-pulse 4.5s ease-in-out infinite" }}
        />
        <line
          x1="540"
          y1="0"
          x2="540"
          y2="900"
          stroke="#00d4ff"
          strokeWidth="1"
          style={{
            animation: "circuit-pulse-offset 4.5s ease-in-out 1.2s infinite",
          }}
        />
        <line
          x1="720"
          y1="0"
          x2="720"
          y2="900"
          stroke="#00d4ff"
          strokeWidth="1"
          style={{ animation: "circuit-pulse 4s ease-in-out 0.4s infinite" }}
        />
        <line
          x1="900"
          y1="0"
          x2="900"
          y2="900"
          stroke="#00d4ff"
          strokeWidth="1"
          style={{
            animation: "circuit-pulse-offset 5s ease-in-out 1.8s infinite",
          }}
        />
        <line
          x1="1080"
          y1="0"
          x2="1080"
          y2="900"
          stroke="#00d4ff"
          strokeWidth="1"
          style={{ animation: "circuit-pulse 4.5s ease-in-out 0.6s infinite" }}
        />
        <line
          x1="1260"
          y1="0"
          x2="1260"
          y2="900"
          stroke="#00d4ff"
          strokeWidth="1"
          style={{
            animation: "circuit-pulse-offset 4s ease-in-out 2s infinite",
          }}
        />
        <circle
          cx="180"
          cy="150"
          r="3"
          fill="#00d4ff"
          style={{ animation: "circuit-glow 3s ease-in-out infinite" }}
        />
        <circle
          cx="360"
          cy="300"
          r="3"
          fill="#00d4ff"
          style={{ animation: "circuit-glow-offset 3s ease-in-out infinite" }}
        />
        <circle
          cx="720"
          cy="450"
          r="3"
          fill="#00d4ff"
          style={{
            animation: "circuit-glow-offset 4s ease-in-out 0.3s infinite",
          }}
        />
        <circle
          cx="900"
          cy="300"
          r="3"
          fill="#00d4ff"
          style={{ animation: "circuit-glow 3s ease-in-out 1s infinite" }}
        />
        <circle
          cx="1080"
          cy="600"
          r="3"
          fill="#00d4ff"
          style={{
            animation: "circuit-glow-offset 3.5s ease-in-out 0.5s infinite",
          }}
        />
        <line
          x1="0"
          y1="300"
          x2="360"
          y2="300"
          stroke="#00d4ff"
          strokeWidth="2"
          strokeDasharray="60 200"
          style={{ animation: "circuit-travel 6s linear infinite" }}
        />
        <line
          x1="720"
          y1="600"
          x2="1440"
          y2="600"
          stroke="#00d4ff"
          strokeWidth="2"
          strokeDasharray="60 200"
          style={{ animation: "circuit-travel 7s linear 1.5s infinite" }}
        />
        <line
          x1="540"
          y1="0"
          x2="540"
          y2="450"
          stroke="#00d4ff"
          strokeWidth="2"
          strokeDasharray="60 200"
          style={{ animation: "circuit-travel 6.5s linear 2s infinite" }}
        />
      </svg>
    </div>
  );

  return (
    <div className="relative">
      {CircuitOverlay}
      {/* Hero */}
      <PageHero
        imageSrc="/assets/generated/hero-contact.dim_1920x800.png"
        title="Request a Consultation"
        subtitle="Tell us about your goals. A senior Technsquare advisor will review your requirements and deliver a tailored proposal within 48 hours."
        overlayColor="from-[#0a1628]/90 via-blue-900/70 to-blue-800/40"
        accentClass="hero-accent-contact"
        scene3DType="gcc"
      />

      {/* Trust Metrics — glassmorphism neon grid */}
      <section
        ref={metricsSection.ref as React.RefObject<HTMLElement>}
        className="relative z-10 border-b py-14"
        style={{
          background: "rgba(10,22,40,0.75)",
          borderColor: "rgba(59,130,246,0.3)",
          backdropFilter: "blur(12px)",
        }}
        data-ocid="consultation.metrics_section"
      >
        <div className="container">
          <div
            className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-4 animate-on-scroll ${
              metricsSection.isVisible ? "is-visible" : ""
            }`}
          >
            {trustMetrics.map((metric, i) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-xl p-6 text-center"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(59,130,246,0.3)",
                  backdropFilter: "blur(12px)",
                  boxShadow: "0 0 20px rgba(59,130,246,0.12)",
                }}
                data-ocid={`consultation.metric.${i + 1}`}
              >
                <div
                  className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full"
                  style={{
                    background: "rgba(59,130,246,0.15)",
                    boxShadow: "0 0 12px rgba(0,212,255,0.3)",
                  }}
                >
                  <metric.icon
                    className="h-6 w-6"
                    style={{ color: "#00d4ff" }}
                  />
                </div>
                <p
                  className="text-3xl font-extrabold tracking-tight"
                  style={{
                    color: "#00d4ff",
                    textShadow: "0 0 12px rgba(0,212,255,0.5)",
                  }}
                >
                  {metric.value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {metric.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Form + Sidebar */}
      <section
        ref={formSection.ref as React.RefObject<HTMLElement>}
        className="relative z-10 py-20"
        data-ocid="consultation.form_section"
      >
        <div className="container">
          <div
            className={`grid gap-12 lg:grid-cols-[1fr_2fr] animate-on-scroll ${
              formSection.isVisible ? "is-visible" : ""
            }`}
          >
            {/* Left sidebar: glassmorphism */}
            <div
              className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start rounded-2xl p-6"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(59,130,246,0.25)",
                backdropFilter: "blur(14px)",
                boxShadow: "0 0 28px rgba(59,130,246,0.1)",
              }}
            >
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-widest text-sky-400">
                  Why Technsquare
                </p>
                <h2 className="mb-4 text-2xl font-bold tracking-tight md:text-3xl">
                  Enterprise Expertise,
                  <br className="hidden lg:block" /> Global Reach
                </h2>
                <p className="text-muted-foreground">
                  From GCCs and staff augmentation to AI/ML and Oracle Cloud —
                  we have the breadth to serve as your single strategic
                  technology partner.
                </p>
              </div>
              <ul className="space-y-3">
                {[
                  "No-obligation initial consultation",
                  "Senior advisor assigned within 24 hours",
                  "Tailored proposal in 48 hours",
                  "Transparent pricing, no hidden costs",
                  "ISO-compliant delivery processes",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                    <span className="text-foreground/80">{point}</span>
                  </li>
                ))}
              </ul>
              <div
                className="rounded-lg p-5"
                style={{
                  background: "rgba(59,130,246,0.08)",
                  border: "1px solid rgba(59,130,246,0.25)",
                  boxShadow: "0 0 14px rgba(59,130,246,0.1)",
                }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <Award className="h-5 w-5 text-primary" />
                  <p className="text-sm font-semibold">Global Delivery</p>
                </div>
                <p className="text-xs text-muted-foreground">
                  Offices in Hyderabad, Nagpur, Pune, Dubai, Singapore,
                  Indonesia, and North America — always in your timezone.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["India", "APAC", "North America"].map((loc) => (
                    <Badge
                      key={loc}
                      variant="outline"
                      className="text-xs border-primary/30 text-primary"
                    >
                      {loc}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-4 w-4 text-sky-400" />
                  <a
                    href="tel:+914066300000"
                    className="hover:text-primary transition-colors"
                  >
                    +91 40 6630 0000
                  </a>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Smartphone className="h-4 w-4 text-sky-400" />
                  <span className="text-xs font-medium text-sky-400/70 mr-1">
                    Cell:
                  </span>
                  <a
                    href="tel:+919172961131"
                    className="hover:text-primary transition-colors"
                  >
                    +91 9172961131
                  </a>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4 text-sky-400" />
                  <a
                    href="mailto:consult@technsquare.com"
                    className="hover:text-primary transition-colors"
                  >
                    consult@technsquare.com
                  </a>
                </div>
              </div>
            </div>

            {/* Right: form — glassmorphism */}
            <div
              className="rounded-2xl p-8"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(59,130,246,0.3)",
                backdropFilter: "blur(16px)",
                boxShadow: "0 0 30px rgba(59,130,246,0.15)",
                transitionDelay: "0.15s",
              }}
            >
              {formSubmitted ? (
                <div
                  className="flex flex-col items-center justify-center py-16 text-center"
                  data-ocid="consultation.form_success_state"
                >
                  <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                    <CheckCircle2 className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="mb-2 text-2xl font-bold">
                    Consultation Requested!
                  </h3>
                  <p className="mb-4 text-muted-foreground max-w-sm">
                    Thank you. A senior Technsquare advisor will review your
                    requirements and reach out within 24 hours to schedule your
                    discovery call.
                  </p>
                  <Badge className="bg-primary/10 text-primary border-primary/30">
                    Reference #{Math.floor(Math.random() * 90000) + 10000}
                  </Badge>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  noValidate
                  data-ocid="consultation.form"
                >
                  <div>
                    <h3 className="mb-1 text-xl font-bold">
                      Your Consultation Details
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Fields marked <span className="text-destructive">*</span>{" "}
                      are required.
                    </p>
                  </div>

                  {/* Row 1: Full Name + Company */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="fullName">
                        Full Name{" "}
                        <span className="text-destructive" aria-hidden>
                          *
                        </span>
                      </Label>
                      <Input
                        id="fullName"
                        type="text"
                        placeholder="Jane Smith"
                        value={formData.fullName}
                        data-ocid="consultation.full_name_input"
                        onChange={update("fullName")}
                        onBlur={() => handleBlur("fullName")}
                        aria-invalid={!!touched.fullName && !!errors.fullName}
                        aria-describedby={
                          errors.fullName ? "fullName-error" : undefined
                        }
                        className={
                          touched.fullName && errors.fullName
                            ? "border-destructive"
                            : ""
                        }
                      />
                      {touched.fullName && errors.fullName && (
                        <p
                          id="fullName-error"
                          className="text-xs text-destructive"
                          data-ocid="consultation.full_name_field_error"
                        >
                          {errors.fullName}
                        </p>
                      )}
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="companyName">
                        Company Name{" "}
                        <span className="text-destructive" aria-hidden>
                          *
                        </span>
                      </Label>
                      <Input
                        id="companyName"
                        type="text"
                        placeholder="Acme Corporation"
                        value={formData.companyName}
                        data-ocid="consultation.company_name_input"
                        onChange={update("companyName")}
                        onBlur={() => handleBlur("companyName")}
                        aria-invalid={
                          !!touched.companyName && !!errors.companyName
                        }
                        aria-describedby={
                          errors.companyName ? "companyName-error" : undefined
                        }
                        className={
                          touched.companyName && errors.companyName
                            ? "border-destructive"
                            : ""
                        }
                      />
                      {touched.companyName && errors.companyName && (
                        <p
                          id="companyName-error"
                          className="text-xs text-destructive"
                          data-ocid="consultation.company_name_field_error"
                        >
                          {errors.companyName}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Email + Phone */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="email">
                        Business Email{" "}
                        <span className="text-destructive" aria-hidden>
                          *
                        </span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="jane@company.com"
                        value={formData.email}
                        data-ocid="consultation.email_input"
                        onChange={update("email")}
                        onBlur={() => handleBlur("email")}
                        aria-invalid={!!touched.email && !!errors.email}
                        aria-describedby={
                          errors.email ? "email-error" : undefined
                        }
                        className={
                          touched.email && errors.email
                            ? "border-destructive"
                            : ""
                        }
                      />
                      {touched.email && errors.email && (
                        <p
                          id="email-error"
                          className="text-xs text-destructive"
                          data-ocid="consultation.email_field_error"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        data-ocid="consultation.phone_input"
                        onChange={update("phone")}
                      />
                    </div>
                  </div>

                  {/* Row 3: Service + Industry */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="serviceOfInterest">
                        Service of Interest
                      </Label>
                      <select
                        id="serviceOfInterest"
                        value={formData.serviceOfInterest}
                        data-ocid="consultation.service_select"
                        onChange={update("serviceOfInterest")}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground"
                      >
                        <option value="">Select a service…</option>
                        {serviceOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="industry">Industry</Label>
                      <select
                        id="industry"
                        value={formData.industry}
                        data-ocid="consultation.industry_select"
                        onChange={update("industry")}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground"
                      >
                        <option value="">Select an industry…</option>
                        {industryOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 4: Timeline */}
                  <div className="space-y-1.5">
                    <Label htmlFor="projectTimeline">Project Timeline</Label>
                    <select
                      id="projectTimeline"
                      value={formData.projectTimeline}
                      data-ocid="consultation.timeline_select"
                      onChange={update("projectTimeline")}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground"
                    >
                      <option value="">Select timeline…</option>
                      {timelineOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <Label htmlFor="message">
                      Message / Requirements{" "}
                      <span className="text-destructive" aria-hidden>
                        *
                      </span>
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Describe your project, technology requirements, staffing needs, or any specific challenges you need help solving…"
                      rows={5}
                      value={formData.message}
                      data-ocid="consultation.message_textarea"
                      onChange={update("message")}
                      onBlur={() => handleBlur("message")}
                      aria-invalid={!!touched.message && !!errors.message}
                      aria-describedby={
                        errors.message ? "message-error" : undefined
                      }
                      className={
                        touched.message && errors.message
                          ? "border-destructive"
                          : ""
                      }
                    />
                    {touched.message && errors.message && (
                      <p
                        id="message-error"
                        className="text-xs text-destructive"
                        data-ocid="consultation.message_field_error"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="w-full btn-hover-lift"
                    size="lg"
                    data-ocid="consultation.submit_button"
                  >
                    Request Consultation
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>

                  <p className="text-center text-xs text-muted-foreground">
                    By submitting this form you agree to Technsquare's privacy
                    policy. We will never share your data with third parties.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* What Happens Next — glassmorphism */}
      <section
        ref={nextStepsSection.ref as React.RefObject<HTMLElement>}
        className="relative z-10 py-20"
        style={{
          background: "rgba(10,22,40,0.6)",
          borderTop: "1px solid rgba(59,130,246,0.2)",
          backdropFilter: "blur(8px)",
        }}
        data-ocid="consultation.next_steps_section"
      >
        <div className="container">
          <div
            className={`mb-12 text-center animate-on-scroll ${
              nextStepsSection.isVisible ? "is-visible" : ""
            }`}
          >
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-sky-400">
              Our Process
            </p>
            <h2 className="mb-3 text-2xl font-bold tracking-tight md:text-3xl">
              What Happens Next
            </h2>
            <p className="mx-auto max-w-xl text-muted-foreground">
              A transparent, structured process — from your first message to a
              fully scoped proposal ready for sign-off.
            </p>
          </div>

          <div
            className={`grid gap-8 md:grid-cols-3 animate-on-scroll ${
              nextStepsSection.isVisible ? "is-visible" : ""
            }`}
            style={{ transitionDelay: "0.1s" }}
          >
            {whatHappensNext.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative flex flex-col gap-4 rounded-2xl p-7"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(59,130,246,0.3)",
                  backdropFilter: "blur(14px)",
                  boxShadow: "0 0 24px rgba(59,130,246,0.12)",
                }}
                data-ocid={`consultation.next_step.${i + 1}`}
              >
                {i < whatHappensNext.length - 1 && (
                  <span
                    className="hidden md:block absolute top-10 -right-4 z-10"
                    style={{ color: "rgba(0,212,255,0.5)" }}
                  >
                    <ArrowRight className="h-5 w-5" />
                  </span>
                )}
                <div className="flex items-start justify-between">
                  {/* Neon numbered badge */}
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-full text-xl font-black"
                    style={{
                      background: "rgba(0,212,255,0.1)",
                      border: "2px solid rgba(0,212,255,0.5)",
                      color: "#00d4ff",
                      boxShadow:
                        "0 0 18px rgba(0,212,255,0.35), inset 0 0 10px rgba(0,212,255,0.1)",
                    }}
                  >
                    {step.step}
                  </div>
                  <Badge
                    variant="outline"
                    className="text-xs"
                    style={{
                      borderColor: "rgba(0,212,255,0.35)",
                      color: "#00d4ff",
                    }}
                  >
                    {step.badge}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <step.icon
                    className="h-5 w-5 shrink-0"
                    style={{ color: "#00d4ff" }}
                  />
                  <p
                    className="text-xs font-bold uppercase tracking-widest"
                    style={{ color: "#00d4ff" }}
                  >
                    Step {step.step}
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-bold">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
