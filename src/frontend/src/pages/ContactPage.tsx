import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import type React from "react";
import { type FormEvent, useState } from "react";
import FlashOverlay from "../components/FlashOverlay";
import PageHero from "../components/PageHero";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

interface FieldErrors {
  name?: string;
  email?: string;
  company?: string;
  message?: string;
}

const officeRegions = [
  {
    region: "India HQ",
    city: "Hyderabad",
    flag: "🇮🇳",
    phone: "+91 40 6630 0000",
    email: "india@technsquare.com",
    address: "Level 4, Cyber Pearl, HITEC City, Hyderabad — 500 081",
  },
  {
    region: "APAC Operations",
    city: "Dubai",
    flag: "🇦🇪",
    phone: "+971 4 399 0000",
    email: "apac@technsquare.com",
    address: "Office 2401, Business Bay Tower, Dubai, UAE",
  },
  {
    region: "North America Sales",
    city: "US / Canada",
    flag: "🇺🇸",
    phone: "+1 (646) 880 0000",
    email: "northamerica@technsquare.com",
    address: "101 Park Avenue, Suite 1300, New York, NY 10178",
  },
];

const processSteps = [
  {
    icon: FileText,
    step: "01",
    title: "Submit Your Enquiry",
    description: "Fill in the form with your project details and requirements.",
  },
  {
    icon: Phone,
    step: "02",
    title: "Advisor Calls Within 4 Hours",
    description:
      "A senior enterprise advisor will contact you to discuss your needs.",
  },
  {
    icon: Clock,
    step: "03",
    title: "Tailored Proposal in 48 Hours",
    description:
      "Receive a detailed, costed proposal scoped to your exact requirements.",
  },
];

function validate(data: {
  name: string;
  email: string;
  company: string;
  message: string;
}): FieldErrors {
  const errors: FieldErrors = {};
  if (!data.name.trim()) errors.name = "Full name is required.";
  if (!data.email.trim()) errors.email = "Business email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Please enter a valid email address.";
  if (!data.company.trim()) errors.company = "Company name is required.";
  if (!data.message.trim()) errors.message = "Message is required.";
  return errors;
}

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<FieldErrors>({});

  const formSection = useScrollAnimation({ threshold: 0.1 });
  const processSection = useScrollAnimation({ threshold: 0.1 });
  const [_showFlash, _setShowFlash] = useState(true);

  const handleBlur = (field: keyof typeof formData) => {
    setTouched((t) => ({ ...t, [field]: true }));
    const fieldErrors = validate(formData);
    setErrors(fieldErrors);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const allTouched = {
      name: true,
      email: true,
      company: true,
      message: true,
    };
    setTouched(allTouched);
    const fieldErrors = validate(formData);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: "", email: "", company: "", message: "" });
      setTouched({});
      setErrors({});
    }, 5000);
  };

  return (
    <div className="relative">
      <FlashOverlay />
      <PageHero
        imageSrc="/assets/generated/hero-contact.dim_1920x800.png"
        title="Let's talk about your next project"
        subtitle="Our enterprise advisors are ready to discuss your technology challenges. Expect a response within 4 business hours."
        overlayColor="from-[#0a1628]/90 via-blue-900/70 to-blue-700/40"
        accentClass="hero-accent-contact"
        scene3DType="contact"
      />

      {/* Regional Office Cards */}
      <section className="py-16 bg-[#0a1628]">
        <div className="container">
          <div className="mb-10 text-center">
            <h2 className="mb-3 text-2xl font-bold tracking-tight md:text-3xl">
              Our Regional Offices
            </h2>
            <p className="text-slate-200">
              Reach the right team — wherever your business operates.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {officeRegions.map((office, i) => (
              <div
                key={office.region}
                data-ocid={`contact.office_card.${i + 1}`}
                className="rounded-2xl backdrop-blur-sm bg-white/5 border border-white/5 p-6 space-y-4 transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.35)] hover:border-white/10"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{office.flag}</span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
                      {office.region}
                    </p>
                    <h3 className="text-lg font-bold">{office.city}</h3>
                  </div>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <a
                      href={`tel:${office.phone.replace(/\s/g, "")}`}
                      className="text-slate-200 transition-colors hover:text-primary"
                    >
                      {office.phone}
                    </a>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <a
                      href={`mailto:${office.email}`}
                      className="text-slate-200 transition-colors hover:text-primary break-all"
                    >
                      {office.email}
                    </a>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <p className="text-slate-200">{office.address}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section
        ref={formSection.ref as React.RefObject<HTMLElement>}
        className="py-20 bg-[#0a1628]"
      >
        <div className="container">
          <div
            className={`grid gap-16 lg:grid-cols-2 animate-on-scroll ${
              formSection.isVisible ? "is-visible" : ""
            }`}
          >
            {/* Left: intro */}
            <div className="flex flex-col justify-center">
              <h2 className="mb-5 text-3xl font-bold tracking-tight md:text-4xl">
                Send Us a Message
              </h2>
              <p className="mb-6 text-lg text-slate-200">
                Tell us about your project and we'll put together a tailored
                team and technology stack to match your ambitions.
              </p>
              <ul className="space-y-3">
                {[
                  "No obligation initial consultation",
                  "Response guaranteed within 4 business hours",
                  "Senior advisor assigned to your account",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-sky-400" />
                    <span className="text-slate-200">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: form */}
            <div
              className="rounded-2xl backdrop-blur-sm bg-white/5 border border-white/5 p-8 shadow-[0_0_30px_rgba(59,130,246,0.15)]"
              style={{ transitionDelay: "0.15s" }}
            >
              {formSubmitted ? (
                <div
                  className="flex flex-col items-center justify-center py-12 text-center"
                  data-ocid="contact.form_success_state"
                >
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <CheckCircle2 className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-white">
                    Thank You!
                  </h3>
                  <p className="text-slate-200">
                    Your enquiry has been received. An advisor will contact you
                    within 4 business hours.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  noValidate
                  data-ocid="contact.enquiry_form"
                >
                  {/* Name */}
                  <div className="space-y-1.5">
                    <Label htmlFor="name">
                      Full Name{" "}
                      <span className="text-destructive" aria-hidden>
                        *
                      </span>
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Jane Smith"
                      value={formData.name}
                      data-ocid="contact.name_input"
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      onBlur={() => handleBlur("name")}
                      aria-invalid={!!touched.name && !!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={`bg-slate-800 border-blue-400/30 text-white placeholder-slate-400 focus:border-blue-400/70 focus:ring-blue-400/30 ${
                        touched.name && errors.name ? "border-destructive" : ""
                      }`}
                    />
                    {touched.name && errors.name && (
                      <p
                        id="name-error"
                        className="text-xs text-destructive"
                        data-ocid="contact.name_field_error"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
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
                      placeholder="jane.smith@company.com"
                      value={formData.email}
                      data-ocid="contact.email_input"
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      onBlur={() => handleBlur("email")}
                      aria-invalid={!!touched.email && !!errors.email}
                      aria-describedby={
                        errors.email ? "email-error" : undefined
                      }
                      className={`bg-slate-800 border-blue-400/30 text-white placeholder-slate-400 focus:border-blue-400/70 focus:ring-blue-400/30 ${
                        touched.email && errors.email
                          ? "border-destructive"
                          : ""
                      }`}
                    />
                    {touched.email && errors.email && (
                      <p
                        id="email-error"
                        className="text-xs text-destructive"
                        data-ocid="contact.email_field_error"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Company */}
                  <div className="space-y-1.5">
                    <Label htmlFor="company">
                      Company{" "}
                      <span className="text-destructive" aria-hidden>
                        *
                      </span>
                    </Label>
                    <Input
                      id="company"
                      type="text"
                      placeholder="Acme Corporation"
                      value={formData.company}
                      data-ocid="contact.company_input"
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      onBlur={() => handleBlur("company")}
                      aria-invalid={!!touched.company && !!errors.company}
                      aria-describedby={
                        errors.company ? "company-error" : undefined
                      }
                      className={`bg-slate-800 border-blue-400/30 text-white placeholder-slate-400 focus:border-blue-400/70 focus:ring-blue-400/30 ${
                        touched.company && errors.company
                          ? "border-destructive"
                          : ""
                      }`}
                    />
                    {touched.company && errors.company && (
                      <p
                        id="company-error"
                        className="text-xs text-destructive"
                        data-ocid="contact.company_field_error"
                      >
                        {errors.company}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <Label htmlFor="message">
                      How can we help?{" "}
                      <span className="text-destructive" aria-hidden>
                        *
                      </span>
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Describe your project, technology requirements, or staffing needs..."
                      rows={5}
                      value={formData.message}
                      data-ocid="contact.message_textarea"
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      onBlur={() => handleBlur("message")}
                      aria-invalid={!!touched.message && !!errors.message}
                      aria-describedby={
                        errors.message ? "message-error" : undefined
                      }
                      className={`bg-slate-800 border-blue-400/30 text-white placeholder-slate-400 focus:border-blue-400/70 focus:ring-blue-400/30 ${
                        touched.message && errors.message
                          ? "border-destructive"
                          : ""
                      }`}
                    />
                    {touched.message && errors.message && (
                      <p
                        id="message-error"
                        className="text-xs text-destructive"
                        data-ocid="contact.message_field_error"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="w-full btn-hover-lift"
                    size="lg"
                    data-ocid="contact.form_submit_button"
                  >
                    Send Enquiry
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section
        ref={processSection.ref as React.RefObject<HTMLElement>}
        className="bg-[#0a1628] py-20"
        data-ocid="contact.process_section"
      >
        <div className="container">
          <div
            className={`mb-12 text-center animate-on-scroll ${
              processSection.isVisible ? "is-visible" : ""
            }`}
          >
            <h2 className="mb-3 text-2xl font-bold tracking-tight md:text-3xl">
              What to Expect
            </h2>
            <p className="text-slate-200">
              A structured, transparent process from first contact to proposal.
            </p>
          </div>

          <div
            className={`grid gap-8 md:grid-cols-3 animate-on-scroll ${
              processSection.isVisible ? "is-visible" : ""
            }`}
            style={{ transitionDelay: "0.1s" }}
          >
            {processSteps.map((step, i) => (
              <div
                key={step.step}
                className="relative flex flex-col items-start gap-4 rounded-2xl backdrop-blur-sm bg-white/5 border border-white/5 p-7 transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:border-white/10"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* Step connector line */}
                {i < processSteps.length - 1 && (
                  <span className="hidden md:block absolute top-10 -right-4 z-10 text-sky-500/50">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                )}
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/20 ring-2 ring-blue-400/30 shadow-[0_0_14px_rgba(59,130,246,0.4)]">
                  <span className="text-base font-black text-[#3B82F6]">
                    {step.step}
                  </span>
                </div>
                <div>
                  <p className="mb-1 text-xs font-bold uppercase tracking-widest text-sky-400">
                    Step {step.step}
                  </p>
                  <h3 className="mb-2 text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-200">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
