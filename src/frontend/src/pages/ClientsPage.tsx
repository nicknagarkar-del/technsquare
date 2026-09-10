import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { CheckCircle2, Info } from "lucide-react";
import type React from "react";
import FlashOverlay from "../components/FlashOverlay";
import PageHero from "../components/PageHero";
import TestimonialsSection from "../components/TestimonialsSection";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const certifications = [
  {
    label: "Microsoft Gold Partner",
    tooltip:
      "Highest tier Microsoft partnership — certified expertise in Azure, Dynamics 365, and Microsoft 365 enterprise solutions.",
  },
  {
    label: "Oracle Cloud Expertise",
    tooltip:
      "Oracle Expertise designation confirming deep capability in Oracle Cloud Infrastructure, ERP, and HCM implementations.",
  },
  {
    label: "ISO 9001 Certified",
    tooltip:
      "ISO 9001:2015 certification confirming our quality management system meets international standards for consistent service delivery.",
  },
  {
    label: "SOC 2 Type II",
    tooltip:
      "Annual SOC 2 Type II audit verifying our controls for security, availability, and confidentiality of client data.",
  },
];

const clientLogos = [
  { name: "Microsoft", abbr: "MS", color: "#00a4ef", textColor: "#00a4ef" },
  { name: "Oracle", abbr: "OR", color: "#f80000", textColor: "#c0392b" },
  { name: "Infosys", abbr: "IN", color: "#007cc3", textColor: "#007cc3" },
  { name: "TCS", abbr: "TCS", color: "#1e3a5f", textColor: "#1e3a5f" },
  { name: "Wipro", abbr: "WI", color: "#341f97", textColor: "#341f97" },
  { name: "Accenture", abbr: "AC", color: "#a100ff", textColor: "#7b2fff" },
  { name: "IBM", abbr: "IBM", color: "#1f70c1", textColor: "#1f70c1" },
  { name: "SAP", abbr: "SAP", color: "#0070b8", textColor: "#0070b8" },
  { name: "Deloitte", abbr: "DL", color: "#86bc25", textColor: "#5a8a00" },
  { name: "Capgemini", abbr: "CAP", color: "#0070ad", textColor: "#0070ad" },
  {
    name: "HCL Technologies",
    abbr: "HCL",
    color: "#005991",
    textColor: "#005991",
  },
  { name: "Cognizant", abbr: "COG", color: "#1c4fa0", textColor: "#1c4fa0" },
];

function EnterpriseLogoCard({ logo }: { logo: (typeof clientLogos)[0] }) {
  return (
    <div
      className="flex shrink-0 flex-col items-center justify-center gap-2 rounded-xl backdrop-blur-sm bg-white/5 border border-white/5 px-6 py-4 transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:border-white/10 hover:-translate-y-0.5 cursor-default min-w-[160px]"
      style={{ minHeight: 80 }}
    >
      <div
        className="flex h-10 w-10 items-center justify-center rounded-lg font-black text-white text-xs tracking-tight shadow-sm"
        style={{ background: logo.color, letterSpacing: 0 }}
      >
        {logo.abbr}
      </div>
      <span className="text-[11px] font-bold tracking-wide uppercase text-white/80">
        {logo.name}
      </span>
    </div>
  );
}

export default function ClientsPage() {
  const certSection = useScrollAnimation({ threshold: 0.1 });
  const logosSection = useScrollAnimation({ threshold: 0.1 });
  const ctaSection = useScrollAnimation({ threshold: 0.2 });

  return (
    <div className="relative">
      <FlashOverlay />
      <PageHero
        imageSrc="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1920&q=80"
        title="Our Clients"
        subtitle="Trusted by leading organizations worldwide to deliver exceptional results"
        overlayColor="from-[#0a1628]/90 via-blue-900/70 to-blue-700/40"
        accentClass="hero-accent-clients"
        scene3DType="clients"
      />

      {/* Trusted By Banner */}
      <section className="bg-[#060f1e] border-y border-sky-900/40 py-7">
        <div className="container">
          <p className="mb-5 text-center text-xs font-semibold uppercase tracking-widest text-sky-400/70">
            Trusted by the world's leading enterprises
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {["Microsoft", "Oracle", "Accenture", "IBM", "Deloitte", "SAP"].map(
              (brand) => (
                <span
                  key={brand}
                  className="text-xl font-extrabold tracking-tight transition-opacity duration-200 hover:opacity-100"
                  style={{ color: "rgba(255,255,255,0.65)" }}
                >
                  {brand}
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      <TestimonialsSection />

      {/* Certifications Row */}
      <section
        ref={certSection.ref as React.RefObject<HTMLElement>}
        className="py-14"
        data-ocid="clients.certifications_section"
      >
        <div className="container">
          <div
            className={`mb-8 text-center animate-on-scroll ${
              certSection.isVisible ? "is-visible" : ""
            }`}
          >
            <h2 className="mb-3 text-2xl font-bold tracking-tight md:text-3xl">
              Certifications &amp; Accreditations
            </h2>
            <p className="text-muted-foreground">
              Independently verified standards you can rely on.
            </p>
          </div>
          <div
            className={`flex flex-wrap justify-center gap-4 animate-on-scroll ${
              certSection.isVisible ? "is-visible" : ""
            }`}
            style={{ transitionDelay: "0.1s" }}
          >
            {certifications.map((cert, i) => (
              <div
                key={cert.label}
                data-ocid={`clients.cert_badge.${i + 1}`}
                className="group relative flex items-center gap-2 rounded-full backdrop-blur-sm bg-white/5 border border-white/5 px-5 py-2.5 text-sm font-semibold text-sky-400 transition-all duration-200 hover:border-white/10 hover:shadow-[0_0_16px_rgba(59,130,246,0.4)] cursor-default"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                {cert.label}
                <Info className="h-3.5 w-3.5 shrink-0 text-sky-400/60" />
                {/* Tooltip */}
                <div className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 w-64 -translate-x-1/2 rounded-lg border border-border bg-card p-3 text-xs font-normal text-muted-foreground opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
                  {cert.tooltip}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Logos Marquee */}
      <section
        ref={logosSection.ref as React.RefObject<HTMLElement>}
        className="bg-muted/30 py-16"
        data-ocid="clients.logos_section"
      >
        <div className="container">
          <div
            className={`mb-12 text-center animate-on-scroll ${
              logosSection.isVisible ? "is-visible" : ""
            }`}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Trusted by Industry Leaders
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              We're proud to partner with leading organizations across every
              major industry vertical.
            </p>
          </div>
        </div>

        <div className="overflow-hidden w-full">
          <div className="logos-marquee-track flex gap-6 items-center">
            {[...clientLogos, ...clientLogos].map((logo, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: marquee duplicates are intentional
              <EnterpriseLogoCard key={`logo-${i}`} logo={logo} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        ref={ctaSection.ref as React.RefObject<HTMLElement>}
        className="relative overflow-hidden py-0"
      >
        <div className="relative h-[340px]">
          <div
            className="h-full w-full"
            style={{
              background:
                "linear-gradient(135deg, #0F172A 0%, #1E3A5F 50%, #0F172A 100%)",
            }}
          />
          <div className="absolute inset-0 bg-primary/85 cta-gradient-animated">
            <div className="container flex h-full flex-col items-center justify-center text-center text-primary-foreground">
              <h2
                className={`mb-4 text-3xl font-bold tracking-tight md:text-4xl animate-on-scroll ${ctaSection.isVisible ? "is-visible" : ""}`}
              >
                Join Our Growing Client Family
              </h2>
              <p
                className={`mx-auto mb-8 max-w-2xl text-lg opacity-90 animate-on-scroll ${ctaSection.isVisible ? "is-visible" : ""}`}
                style={{ transitionDelay: "0.15s" }}
              >
                Experience the Technsquare difference — certified expertise,
                global reach, and a relentless commitment to your outcomes.
              </p>
              <div
                className={`animate-on-scroll ${ctaSection.isVisible ? "is-visible" : ""}`}
                style={{ transitionDelay: "0.3s" }}
              >
                <Button
                  asChild
                  size="lg"
                  variant="secondary"
                  className="btn-hover-lift"
                  data-ocid="clients.contact_cta_button"
                >
                  <Link to="/contact">Schedule a Consultation</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
