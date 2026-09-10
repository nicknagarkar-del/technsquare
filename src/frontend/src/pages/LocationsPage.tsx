import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Globe, MapPin, Users } from "lucide-react";
import { motion } from "motion/react";
import type React from "react";
import PageHero from "../components/PageHero";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const locations = [
  {
    region: "India",
    cities: ["Hyderabad", "Nagpur", "Pune"],
    description:
      "Our primary development centers with state-of-the-art facilities and a deep talent pool of certified engineers.",
    capabilities: [
      "Enterprise App Dev",
      "AI/ML Centre of Excellence",
      "Microsoft Azure Centre of Excellence",
    ],
    scene3d: "location-india" as const,
  },
  {
    region: "Asia Pacific",
    cities: ["Dubai", "Singapore", "Indonesia"],
    description:
      "Strategic hubs serving enterprise clients across the Middle East and Southeast Asia with GCC expertise.",
    capabilities: [
      "GCC Setup & Operations",
      "Oracle Cloud Expertise",
      "Master Service Provider Hub",
    ],
    scene3d: "location-asia" as const,
  },
  {
    region: "North America",
    cities: ["United States", "Canada"],
    description:
      "Client-facing advisory and success teams driving strategic engagements across North American enterprise markets.",
    capabilities: [
      "Strategic Advisory",
      "Enterprise Sales",
      "Client Success Management",
    ],
    scene3d: "location-na" as const,
  },
];

const stats = [
  { label: "Global Regions", value: "3", icon: Globe },
  { label: "Office Locations", value: "7", icon: MapPin },
  { label: "Professionals", value: "500+", icon: Users },
  { label: "Support Coverage", value: "24/7", icon: Globe },
];

export default function LocationsPage() {
  const statsSection = useScrollAnimation({ threshold: 0.1 });
  const bannerSection = useScrollAnimation({ threshold: 0.2 });

  return (
    <div className="relative">
      <PageHero
        imageSrc="/assets/generated/hero-locations.dim_1920x800.png"
        scene3DType="locations"
        title="Global Delivery. Local Expertise."
        subtitle="With delivery centers across India, Asia Pacific, and North America, Technsquare provides 24/7 enterprise support, timezone-aligned teams, and regional compliance expertise wherever you operate."
        overlayColor="from-[#0a1628]/90 via-blue-900/70 to-blue-800/40"
        accentClass="hero-accent-locations"
        ctaButton={{ label: "Get a Quote", href: "/contact" }}
      />

      {/* Global Coverage Stats Strip */}
      <section
        ref={statsSection.ref as React.RefObject<HTMLElement>}
        className="bg-[#0a1628] py-10"
        data-ocid="locations.stats_strip"
      >
        <div className="container">
          <div
            className={`grid grid-cols-2 gap-6 md:grid-cols-4 animate-on-scroll ${statsSection.isVisible ? "is-visible" : ""}`}
          >
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center text-center"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <span className="mb-1 text-4xl font-extrabold tracking-tight text-sky-400">
                  {stat.value}
                </span>
                <span className="text-sm font-medium uppercase tracking-widest text-blue-200/80">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Cards */}
      <section className="py-20">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Our Global Presence
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Strategically positioned to serve enterprise clients worldwide
              with local expertise and global delivery standards.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {locations.map((location, i) => (
              <motion.div
                key={location.region}
                data-ocid={`locations.card.${i + 1}`}
                className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm flex flex-col"
                style={{ boxShadow: "0 0 20px rgba(59,130,246,0.15)" }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 0 32px rgba(59,130,246,0.4)",
                }}
              >
                {/* Region header */}
                <div className="relative px-6 pt-6 pb-4 border-b border-white/5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 border border-primary/30">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-white">
                      {location.region}
                    </h3>
                  </div>
                  {/* City chips */}
                  <div className="flex flex-wrap gap-2">
                    {location.cities.map((city) => (
                      <span
                        key={city}
                        className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300"
                      >
                        {city}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="mb-4 text-sm leading-relaxed text-blue-100/75">
                    {location.description}
                  </p>

                  {/* Capability highlights */}
                  <ul className="mb-6 space-y-2">
                    {location.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2 text-sm">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-sky-500/20 text-[10px] font-bold text-sky-400">
                          ✓
                        </span>
                        <span className="text-foreground/85">{cap}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto">
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="w-full border-primary/40 bg-primary/5 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                      data-ocid={`locations.contact_office_button.${i + 1}`}
                    >
                      <Link to="/contact">Contact This Office</Link>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner CTA Banner */}
      <section className="bg-[#0a1628] py-16" data-ocid="locations.cta_banner">
        <div className="container flex flex-col items-center justify-center gap-6 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            Ready to Partner with a Global Delivery Team?
          </h2>
          <p className="max-w-xl text-lg text-blue-200/80">
            Get in touch with our regional offices today.
          </p>
          <Link
            to="/contact"
            data-ocid="locations.get_quote_button"
            className="btn-primary-gradient inline-flex items-center gap-2 rounded-lg px-8 py-3 text-base font-semibold text-white shadow-trust transition-all hover:scale-105 hover:shadow-elevated"
          >
            Get a Quote
          </Link>
        </div>
      </section>

      {/* Connected Globally Banner */}
      <section
        ref={bannerSection.ref as React.RefObject<HTMLElement>}
        className="relative overflow-hidden py-0"
      >
        <div className="relative h-[280px]">
          <img
            src="/assets/generated/hero-locations.dim_1920x800.png"
            alt="Connected Globally"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/80">
            <div className="container flex h-full flex-col items-center justify-center text-center text-primary-foreground">
              <h2
                className={`mb-4 text-3xl font-bold tracking-tight animate-on-scroll ${bannerSection.isVisible ? "is-visible" : ""}`}
              >
                Connected Globally, Delivered Locally
              </h2>
              <p
                className={`mx-auto max-w-2xl text-lg opacity-90 animate-on-scroll ${bannerSection.isVisible ? "is-visible" : ""}`}
                style={{ transitionDelay: "0.15s" }}
              >
                Our global network ensures seamless delivery and round-the-clock
                support for your enterprise.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
