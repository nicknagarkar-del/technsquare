import { Link } from "@tanstack/react-router";
import {
  Award,
  Building2,
  CheckCircle2,
  Clock,
  Globe2,
  MapPin,
  Shield,
  Users,
  Zap,
} from "lucide-react";
import ServiceScene3D from "../components/3d/ServiceScene3D";
import AnimatedTechnsquareLogo from "../components/AnimatedTechnsquareLogo";
import PageHero from "../components/PageHero";
import ScrollytellingFlow from "../components/ScrollytellingFlow";
import ServiceImageCard from "../components/ServiceImageCard";
import { useCountUp } from "../hooks/useCountUp";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { useStaggerAnimation } from "../hooks/useStaggerAnimation";

function StatCounter({
  target,
  suffix,
  label,
}: { target: number; suffix: string; label: string }) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });
  const count = useCountUp(target, 1500, isVisible);
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="text-center">
      <div className="mb-2 text-4xl font-bold text-primary">
        {count}
        {suffix}
      </div>
      <p className="text-muted-foreground">{label}</p>
    </div>
  );
}

export default function HomePage() {
  const heroSection = useScrollAnimation({ threshold: 0.1 });
  const capabilityStagger = useStaggerAnimation(4, { staggerDelay: 120 });
  const whyStagger = useStaggerAnimation(5, { staggerDelay: 100 });
  const servicesSection = useScrollAnimation({ threshold: 0.1 });
  const servicesStagger = useStaggerAnimation(3, { staggerDelay: 130 });
  const ctaSection = useScrollAnimation({ threshold: 0.2 });
  const metricsSection = useScrollAnimation({ threshold: 0.2 });

  const whyCards = [
    {
      icon: Building2,
      title: "GCC & MSP Expertise",
      description:
        "We have established 15+ Global Capability Centers and hold Master Service Provider status across all major cloud platforms.",
    },
    {
      icon: Shield,
      title: "Deep Microsoft & Oracle Depth",
      description:
        "Our 500+ certified professionals deliver Azure, Dynamics 365, Oracle Cloud, and SAP solutions proven across Fortune 500 clients.",
    },
    {
      icon: Zap,
      title: "Rapid, Risk-Free Onboarding",
      description:
        "Our pre-vetted talent pools and structured onboarding mean your team is production-ready in 2 weeks, not 2 months.",
    },
    {
      icon: Globe2,
      title: "Global Delivery, Local Presence",
      description:
        "Delivery centers across India, APAC, and North America ensure 24/7 coverage, timezone alignment, and regional compliance.",
    },
    {
      icon: CheckCircle2,
      title: "End-to-End Accountability",
      description:
        "From requirement scoping to post-launch support, we own the outcome — not just the deliverable.",
    },
  ];

  const metrics = [
    { value: "500+", label: "Global Professionals" },
    { value: "200+", label: "Enterprise Clients" },
    { value: "15+", label: "Years in Business" },
    { value: "4", label: "Continents Covered" },
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="relative">
        <PageHero
          imageSrc="/assets/generated/hero-home.dim_1920x800.png"
          title="Accelerate Digital Transformation with Global IT Talent & Expertise"
          subtitle="From enterprise app development to GCC setup, Technsquare delivers vetted global talent and Microsoft/Oracle expertise — on demand, on budget, on time."
          enableTypewriter
          overlayColor="from-[#0a1628]/70 via-[#0a1628]/40 to-transparent"
          accentClass="hero-accent-home"
          scene3DType="home"
        />
        {/* Animated T icon — centered in the hero, above the text layer */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-3 opacity-20">
            <AnimatedTechnsquareLogo size={200} />
          </div>
        </div>
        {/* Hero CTA buttons overlay */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-end pb-16">
          <div className="pointer-events-auto flex flex-wrap gap-4 justify-center">
            <Link
              to="/contact"
              className="btn-primary-gradient btn-hover-lift inline-block rounded-lg px-8 py-3 font-semibold"
              data-ocid="hero.get_quote_button"
            >
              Get a Quote
            </Link>
            <Link
              to="/services"
              className="btn-secondary-outline btn-hover-lift inline-block rounded-lg px-8 py-3 font-semibold"
              data-ocid="hero.explore_services_button"
            >
              Explore Our Services
            </Link>
          </div>
          <Link
            to="/locations"
            className="pointer-events-auto mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary/90 underline-offset-4 hover:underline"
            data-ocid="hero.view_global_presence_link"
          >
            <Globe2 className="h-4 w-4" />
            View Global Presence
          </Link>
        </div>
      </div>

      {/* Scrollytelling Process Flow */}
      <ScrollytellingFlow />

      {/* Value Proposition */}
      <section
        ref={heroSection.ref as React.RefObject<HTMLElement>}
        className="section-padding"
      >
        <div className="container">
          <div
            className={`mb-12 text-center animate-on-scroll ${
              heroSection.isVisible ? "is-visible" : ""
            }`}
          >
            <h2 className="text-h2 mb-4 font-bold tracking-tight">
              Empowering Digital Transformation
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Technsquare delivers world-class IT staff augmentation, consulting
              services, and enterprise solutions across Microsoft Technologies,
              Oracle Cloud, AI/ML, and more.
            </p>
          </div>

          <div
            ref={capabilityStagger.ref as React.RefObject<HTMLDivElement>}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-4"
          >
            {[
              {
                img: "/assets/generated/gcc-global-capability-centers.dim_800x500.png",
                alt: "Global Capability Centers",
                icon: Building2,
                title: "Global Capability Centers",
                desc: "Comprehensive GCC services to accelerate your innovation",
                scene3D: "gcc" as const,
              },
              {
                img: "/assets/generated/msp-master-service-provider.dim_800x500.png",
                alt: "Master Service Provider",
                icon: Users,
                title: "Master Service Provider",
                desc: "End-to-end managed services for enterprise excellence",
                scene3D: "msp" as const,
              },
              {
                img: "/assets/generated/hero-locations.dim_1920x800.png",
                alt: "Global Presence",
                icon: Globe2,
                title: "Global Presence",
                desc: "Offices across India, Asia Pacific, and North America",
              },
              {
                img: "/assets/generated/industry-technology.dim_800x500.png",
                alt: "Industry Expertise",
                icon: Award,
                title: "Industry Expertise",
                desc: "Serving Technology, Healthcare, Retail, Automotive, and Telecom",
                scene3D: "digital" as const,
              },
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className={`${capabilityStagger.getItemClass(
                    i,
                  )} group flex flex-col overflow-hidden rounded-lg border border-border bg-card card-hover-lift`}
                  style={capabilityStagger.getItemStyle(i)}
                >
                  <div className="relative h-40 overflow-hidden capability-glow">
                    {card.scene3D ? (
                      <div style={{ height: "160px", overflow: "hidden" }}>
                        <ServiceScene3D
                          service={
                            card.scene3D as Parameters<
                              typeof ServiceScene3D
                            >[0]["service"]
                          }
                        />
                      </div>
                    ) : (
                      <img
                        src={card.img}
                        alt={card.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                    <div className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/90">
                      <Icon className="h-5 w-5 text-primary-foreground" />
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="mb-2 text-base font-semibold">
                      {card.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{card.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Technsquare */}
      <section className="section-padding bg-muted/20">
        <div className="container">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
              Why Technsquare
            </span>
            <h2 className="text-h2 mb-4 font-bold tracking-tight">
              The Strategic Advantage
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              CTOs, CIOs, and procurement leaders choose Technsquare for
              measurable outcomes, not promises.
            </p>
          </div>

          <div
            ref={whyStagger.ref as React.RefObject<HTMLDivElement>}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {whyCards.slice(0, 3).map((card, i) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className={`trust-card ${whyStagger.getItemClass(i)}`}
                  style={whyStagger.getItemStyle(i)}
                  data-ocid={`why.card.${i + 1}`}
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{card.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
          {/* Second row: 2 centered cards */}
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-2 lg:mx-auto lg:max-w-2xl">
            {whyCards.slice(3).map((card, i) => {
              const Icon = card.icon;
              const idx = i + 3;
              return (
                <div
                  key={card.title}
                  className={`trust-card ${whyStagger.getItemClass(idx)}`}
                  style={whyStagger.getItemStyle(idx)}
                  data-ocid={`why.card.${idx + 1}`}
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{card.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Metrics Banner */}
      <section
        ref={metricsSection.ref as React.RefObject<HTMLElement>}
        className="py-12"
        style={{
          background:
            "linear-gradient(135deg, #0a1628 0%, #0f2044 50%, #0a1628 100%)",
        }}
      >
        <div className="container">
          <div
            className={`grid grid-cols-2 gap-8 md:grid-cols-4 animate-on-scroll ${
              metricsSection.isVisible ? "is-visible" : ""
            }`}
          >
            {metrics.map((m, i) => (
              <div
                key={m.label}
                className="text-center"
                data-ocid={`metrics.item.${i + 1}`}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div
                  className="text-h2 mb-1 font-bold"
                  style={{ color: "oklch(0.72 0.22 210)" }}
                >
                  {m.value}
                </div>
                <p
                  className="text-sm font-medium"
                  style={{ color: "rgba(255,255,255,0.65)" }}
                >
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-muted/30 py-12">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-3">
            <StatCounter target={500} suffix="+" label="Projects Delivered" />
            <StatCounter target={50} suffix="+" label="Enterprise Clients" />
            <StatCounter target={15} suffix="+" label="Years of Excellence" />
          </div>
        </div>
      </section>

      {/* Global Talent Distribution */}
      <section className="section-padding bg-muted/20">
        <div className="container">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
              Global Reach
            </span>
            <h2 className="text-h2 mb-4 font-bold tracking-tight">
              Global Talent Distribution
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Technsquare delivers talent across four continents — with deep
              benches in India, Asia Pacific, and North America.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <StatCounter target={45} suffix="%" label="India" />
            <StatCounter target={30} suffix="%" label="Asia Pacific" />
            <StatCounter target={25} suffix="%" label="North America" />
            <StatCounter target={2000} suffix="+" label="Total Placements" />
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section
        ref={servicesSection.ref as React.RefObject<HTMLElement>}
        className="section-padding"
      >
        <div className="container">
          <div
            className={`mb-12 text-center animate-on-scroll ${
              servicesSection.isVisible ? "is-visible" : ""
            }`}
          >
            <h2 className="text-h2 mb-4 font-bold tracking-tight">
              Our Core Services
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Comprehensive solutions tailored to your business needs
            </p>
          </div>

          <div
            ref={servicesStagger.ref as React.RefObject<HTMLDivElement>}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {[
              {
                title: "Enterprise Application Development",
                tagline: "Reduce time-to-market by 40%",
                description:
                  "Build scalable, secure enterprise applications with cutting-edge technologies",
                imageSrc:
                  "/assets/generated/svc-enterprise-app-dev.dim_1200x800.png",
                link: "/services/enterprise-application-development",
                scene3DType: "enterprise-app",
              },
              {
                title: "Product Engineering Services",
                tagline: "From concept to market in record time",
                description:
                  "End-to-end product development from concept to deployment",
                imageSrc:
                  "/assets/generated/svc-product-engineering.dim_1200x800.png",
                link: "/services/product-engineering",
                scene3DType: "product-eng",
              },
              {
                title: "Staff Augmentation Services",
                tagline: "Scale your team in 2 weeks",
                description:
                  "Access top-tier IT talent to scale your team on demand",
                imageSrc:
                  "/assets/generated/svc-staff-augmentation.dim_1200x800.png",
                link: "/services/staff-augmentation",
                scene3DType: "staff-aug",
              },
            ].map((svc, i) => {
              const glowClass = [
                "neon-glow-blue",
                "neon-glow-purple",
                "neon-glow-teal",
              ][i];
              return (
                <div
                  key={svc.title}
                  className={`${servicesStagger.getItemClass(i)} ${glowClass}`}
                  style={servicesStagger.getItemStyle(i)}
                  data-ocid={`services.card.${i + 1}`}
                >
                  <ServiceImageCard
                    title={svc.title}
                    tagline={svc.tagline}
                    description={svc.description}
                    imageSrc={svc.imageSrc}
                    link={svc.link}
                    scene3DType={svc.scene3DType}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        ref={ctaSection.ref as React.RefObject<HTMLElement>}
        className="relative overflow-hidden py-0"
      >
        <div className="relative h-[380px]">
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
                className={`mb-4 text-3xl font-bold tracking-tight md:text-4xl animate-on-scroll ${
                  ctaSection.isVisible ? "is-visible" : ""
                }`}
              >
                Ready to Transform Your Business?
              </h2>
              <p
                className={`mx-auto mb-8 max-w-2xl text-lg opacity-90 animate-on-scroll ${
                  ctaSection.isVisible ? "is-visible" : ""
                }`}
                style={{ transitionDelay: "0.15s" }}
              >
                Partner with Technsquare to accelerate your digital
                transformation journey
              </p>
              <div
                className={`flex flex-wrap gap-4 justify-center animate-on-scroll ${
                  ctaSection.isVisible ? "is-visible" : ""
                }`}
                style={{ transitionDelay: "0.3s" }}
              >
                <Link
                  to="/contact"
                  className="btn-hover-lift inline-block rounded-lg bg-background px-8 py-3 font-semibold text-foreground transition-colors hover:bg-background/90"
                  data-ocid="cta.get_started_button"
                >
                  Get Started
                </Link>
                <Link
                  to="/contact"
                  className="btn-primary-gradient btn-hover-lift inline-block rounded-lg px-8 py-3 font-semibold"
                  data-ocid="cta.get_quote_button"
                >
                  Get a Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
