import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { useStaggerAnimation } from "../hooks/useStaggerAnimation";

const stages = [
  {
    number: 1,
    title: "Discovery",
    description:
      "We map your talent gaps and technology needs in a 2-week sprint",
    metric: "2-week discovery sprint",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle
          cx="21"
          cy="21"
          r="13"
          stroke="oklch(0.68 0.28 200)"
          strokeWidth="2.5"
          fill="none"
        />
        <circle
          cx="21"
          cy="21"
          r="6"
          fill="oklch(0.68 0.28 200 / 0.15)"
          stroke="oklch(0.68 0.28 200)"
          strokeWidth="1.5"
        />
        <line
          x1="30"
          y1="30"
          x2="41"
          y2="41"
          stroke="oklch(0.68 0.28 200)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="21" cy="21" r="2.5" fill="oklch(0.68 0.28 200)" />
      </svg>
    ),
  },
  {
    number: 2,
    title: "Blueprint",
    description:
      "We design the team structure, delivery model, and technology roadmap",
    metric: "40% faster time-to-hire",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="4"
          y="4"
          width="40"
          height="40"
          rx="3"
          stroke="oklch(0.68 0.28 200)"
          strokeWidth="2"
          fill="oklch(0.68 0.28 200 / 0.08)"
        />
        <line
          x1="4"
          y1="16"
          x2="44"
          y2="16"
          stroke="oklch(0.68 0.28 200)"
          strokeWidth="1.5"
          strokeOpacity="0.5"
        />
        <line
          x1="4"
          y1="28"
          x2="44"
          y2="28"
          stroke="oklch(0.68 0.28 200)"
          strokeWidth="1.5"
          strokeOpacity="0.5"
        />
        <line
          x1="16"
          y1="4"
          x2="16"
          y2="44"
          stroke="oklch(0.68 0.28 200)"
          strokeWidth="1.5"
          strokeOpacity="0.5"
        />
        <line
          x1="28"
          y1="4"
          x2="28"
          y2="44"
          stroke="oklch(0.68 0.28 200)"
          strokeWidth="1.5"
          strokeOpacity="0.5"
        />
        <rect
          x="18"
          y="18"
          width="12"
          height="12"
          fill="oklch(0.68 0.28 200 / 0.35)"
          stroke="oklch(0.68 0.28 200)"
          strokeWidth="2"
        />
        <circle cx="16" cy="16" r="2.5" fill="oklch(0.8 0.2 80)" />
        <circle cx="28" cy="16" r="2.5" fill="oklch(0.8 0.2 80)" />
        <circle cx="16" cy="28" r="2.5" fill="oklch(0.8 0.2 80)" />
        <circle cx="28" cy="28" r="2.5" fill="oklch(0.8 0.2 80)" />
      </svg>
    ),
  },
  {
    number: 3,
    title: "Deployment",
    description:
      "Pre-vetted engineers onboard and integrate with your teams within 48 hours",
    metric: "48-hour onboarding",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M24 4 C24 4 10 18 10 28 C10 35.7 16.3 42 24 42 C31.7 42 38 35.7 38 28 C38 18 24 4 24 4Z"
          stroke="oklch(0.68 0.28 200)"
          strokeWidth="2"
          fill="oklch(0.68 0.28 200 / 0.12)"
        />
        <path
          d="M18 32 L24 20 L30 32"
          stroke="oklch(0.68 0.28 200)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M20 28 L28 28"
          stroke="oklch(0.68 0.28 200)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M14 38 L10 44 M34 38 L38 44"
          stroke="oklch(0.68 0.28 200)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />
        <circle cx="24" cy="10" r="3" fill="oklch(0.8 0.2 80)" />
        <circle cx="24" cy="20" r="2" fill="oklch(0.68 0.28 200)" />
      </svg>
    ),
  },
  {
    number: 4,
    title: "Scale",
    description:
      "Continuous optimization and team scaling as your business grows",
    metric: "98% client retention rate",
    icon: (
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <polyline
          points="6,38 16,26 24,30 36,14 42,18"
          stroke="oklch(0.68 0.28 200)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <polyline
          points="6,44 42,44"
          stroke="oklch(0.68 0.28 200 / 0.4)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <polyline
          points="6,8 6,44"
          stroke="oklch(0.68 0.28 200 / 0.4)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <polygon
          points="36,8 42,8 42,18 36,18"
          fill="oklch(0.68 0.28 200 / 0.25)"
          stroke="oklch(0.68 0.28 200)"
          strokeWidth="2"
        />
        <circle cx="36" cy="14" r="3" fill="oklch(0.8 0.2 80)" />
        <circle cx="24" cy="30" r="3" fill="oklch(0.8 0.2 80 / 0.7)" />
        <circle cx="16" cy="26" r="2.5" fill="oklch(0.68 0.28 200)" />
      </svg>
    ),
  },
];

function useActiveStage() {
  const [activeStage, setActiveStage] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) {
      setActiveStage(3);
      return;
    }

    const observers: IntersectionObserver[] = [];

    cardRefs.current.forEach((el, i) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveStage(i);
        },
        { threshold: 0.5, rootMargin: "-10% 0px -40% 0px" },
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      for (const o of observers) {
        o.disconnect();
      }
    };
  }, []);

  return { activeStage, cardRefs };
}

export default function ScrollytellingFlow() {
  const sectionAnim = useScrollAnimation({ threshold: 0.05 });
  const stagger = useStaggerAnimation(4, { staggerDelay: 200, threshold: 0.1 });
  const { activeStage, cardRefs } = useActiveStage();

  return (
    <section
      ref={sectionAnim.ref as React.RefObject<HTMLElement>}
      className="relative py-24 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.06 0.015 240) 0%, oklch(0.03 0.005 240) 50%, oklch(0.06 0.015 240) 100%)",
      }}
      data-ocid="scrollytelling.section"
      aria-label="Our Process"
    >
      {/* Background ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-[0.04]"
          style={{
            background:
              "radial-gradient(circle, oklch(0.68 0.28 200) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full opacity-[0.03]"
          style={{
            background:
              "radial-gradient(circle, oklch(0.8 0.2 80) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="container relative">
        {/* Section header */}
        <div
          className={`mb-16 text-center animate-on-scroll ${
            sectionAnim.isVisible ? "is-visible" : ""
          }`}
        >
          <span
            className="mb-3 inline-block rounded-full px-4 py-1 text-sm font-semibold"
            style={{
              background: "oklch(0.68 0.28 200 / 0.12)",
              border: "1px solid oklch(0.68 0.28 200 / 0.3)",
              color: "oklch(0.68 0.28 200)",
            }}
          >
            How We Work
          </span>
          <h2
            className="text-h2 mb-4 font-bold tracking-tight"
            style={{ color: "oklch(0.95 0.01 240)" }}
          >
            Our Proven Process
          </h2>
          <p
            className="mx-auto max-w-2xl text-lg"
            style={{ color: "oklch(0.65 0.01 240)" }}
          >
            From initial assessment to sustained growth — a structured,
            outcome-driven engagement model trusted by 200+ enterprise clients.
          </p>
        </div>

        {/* Sticky stage counter */}
        <div
          className="sticky top-20 z-20 mb-8 flex justify-center"
          aria-live="polite"
          aria-atomic="true"
        >
          <div
            className="rounded-full px-5 py-2 text-sm font-semibold backdrop-blur-md"
            style={{
              background: "oklch(0.12 0.02 240 / 0.85)",
              border: "1px solid oklch(0.68 0.28 200 / 0.35)",
              color: "oklch(0.68 0.28 200)",
              boxShadow: "0 0 20px oklch(0.68 0.28 200 / 0.15)",
            }}
            data-ocid="scrollytelling.stage_counter"
          >
            Our Process — Stage {activeStage + 1} of 4
          </div>
        </div>

        {/* Timeline layout */}
        <div className="relative">
          {/* Vertical timeline line */}
          <div
            className="scrollytelling-timeline-line absolute left-1/2 top-0 bottom-0 hidden md:block"
            style={{
              transform: "translateX(-50%)",
              width: "2px",
            }}
            aria-hidden="true"
          />
          {/* Mobile timeline line */}
          <div
            className="scrollytelling-timeline-line absolute left-6 top-0 bottom-0 md:hidden"
            style={{ width: "2px" }}
            aria-hidden="true"
          />

          <div
            ref={stagger.ref as React.RefObject<HTMLDivElement>}
            className="flex flex-col gap-16 md:gap-20"
          >
            {stages.map((stage, i) => {
              const isActive = activeStage === i;
              const isLeft = i % 2 === 0;

              return (
                <div
                  key={stage.number}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  className={`${stagger.getItemClass(
                    i,
                  )} relative flex items-center pl-16 md:pl-0 ${
                    isLeft ? "md:justify-start" : "md:justify-end"
                  }`}
                  style={stagger.getItemStyle(i)}
                  data-ocid={`scrollytelling.stage.${i + 1}`}
                >
                  {/* Timeline dot — desktop */}
                  <div
                    className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                    aria-hidden="true"
                  >
                    <div
                      className="w-4 h-4 rounded-full transition-all duration-500"
                      style={{
                        background: isActive
                          ? "oklch(0.68 0.28 200)"
                          : "oklch(0.22 0.02 240)",
                        border: "2px solid oklch(0.68 0.28 200)",
                        boxShadow: isActive
                          ? "0 0 16px oklch(0.68 0.28 200 / 0.7)"
                          : "none",
                      }}
                    />
                  </div>

                  {/* Timeline dot — mobile */}
                  <div
                    className="md:hidden absolute left-[18px] top-1/2 -translate-y-1/2 z-10"
                    aria-hidden="true"
                  >
                    <div
                      className="w-4 h-4 rounded-full transition-all duration-500"
                      style={{
                        background: isActive
                          ? "oklch(0.68 0.28 200)"
                          : "oklch(0.22 0.02 240)",
                        border: "2px solid oklch(0.68 0.28 200)",
                        boxShadow: isActive
                          ? "0 0 16px oklch(0.68 0.28 200 / 0.7)"
                          : "none",
                      }}
                    />
                  </div>

                  {/* Stage card */}
                  <div
                    className={`glass-morphism-stage scrollytelling-card w-full max-w-[480px] ${
                      isActive ? "scrollytelling-card-active" : ""
                    } ${
                      isLeft
                        ? "md:mr-[calc(50%+32px)]"
                        : "md:ml-[calc(50%+32px)]"
                    }`}
                    style={{
                      transition:
                        "opacity 0.5s ease, transform 0.5s ease, box-shadow 0.5s ease, border-color 0.5s ease",
                    }}
                  >
                    {/* Stage number badge */}
                    <div className="flex items-start gap-4 mb-4">
                      <div
                        className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold"
                        style={{
                          background: isActive
                            ? "oklch(0.68 0.28 200)"
                            : "oklch(0.68 0.28 200 / 0.2)",
                          color: isActive
                            ? "oklch(0.05 0.01 240)"
                            : "oklch(0.68 0.28 200)",
                          border: "1.5px solid oklch(0.68 0.28 200 / 0.6)",
                          transition: "background 0.5s ease, color 0.5s ease",
                        }}
                        aria-label={`Stage ${stage.number}`}
                      >
                        {stage.number}
                      </div>
                      {/* Metric badge */}
                      <div className="ml-auto">
                        <span
                          className="rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap"
                          style={{
                            background: "oklch(0.68 0.28 200 / 0.15)",
                            color: "oklch(0.75 0.25 190)",
                            border: "1px solid oklch(0.68 0.28 200 / 0.3)",
                          }}
                        >
                          {stage.metric}
                        </span>
                      </div>
                    </div>

                    {/* Icon + Title */}
                    <div className="flex items-center gap-4 mb-3">
                      <div
                        className="flex-shrink-0"
                        style={{
                          filter: isActive
                            ? "drop-shadow(0 0 8px oklch(0.68 0.28 200 / 0.7))"
                            : "none",
                          transition: "filter 0.5s ease",
                        }}
                      >
                        {stage.icon}
                      </div>
                      <h3
                        className="text-xl font-bold"
                        style={{
                          fontFamily:
                            '"Space Grotesk", "Plus Jakarta Sans", sans-serif',
                          color: isActive
                            ? "oklch(0.95 0.01 240)"
                            : "oklch(0.78 0.01 240)",
                          transition: "color 0.5s ease",
                        }}
                      >
                        {stage.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p
                      className="text-sm leading-relaxed"
                      style={{
                        color: isActive
                          ? "oklch(0.68 0.01 240)"
                          : "oklch(0.5 0.01 240)",
                        transition: "color 0.5s ease",
                      }}
                    >
                      {stage.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div
          className={`mt-20 text-center animate-on-scroll ${
            sectionAnim.isVisible ? "is-visible" : ""
          }`}
          style={{ transitionDelay: "0.4s" }}
          data-ocid="scrollytelling.cta"
        >
          <p
            className="mb-6 text-lg font-medium"
            style={{ color: "oklch(0.65 0.01 240)" }}
          >
            Ready to begin your transformation journey?
          </p>
          <Link
            to="/consultation"
            className="inline-flex items-center gap-2 rounded-lg px-8 py-3.5 text-base font-semibold transition-all duration-300 arc-glow"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.68 0.28 200) 0%, oklch(0.62 0.28 215) 100%)",
              color: "oklch(0.05 0.01 240)",
              boxShadow:
                "0 4px 24px oklch(0.68 0.28 200 / 0.35), 0 0 0 1px oklch(0.68 0.28 200 / 0.2)",
            }}
            data-ocid="scrollytelling.discovery_cta_button"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8 2v4" />
              <path d="M16 2v4" />
              <rect width="18" height="18" x="3" y="4" rx="2" />
              <path d="M3 10h18" />
              <path d="m9 16 2 2 4-4" />
            </svg>
            Ready to Start? Schedule a Discovery Call
          </Link>
        </div>
      </div>
    </section>
  );
}
