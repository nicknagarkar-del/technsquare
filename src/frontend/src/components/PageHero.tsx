import { useEffect, useRef, useState } from "react";
import { useParallax } from "../hooks/useParallax";
import { useTypewriter } from "../hooks/useTypewriter";
import Hero3DScene from "./3d/Hero3DScene";

interface PageHeroProps {
  imageSrc: string;
  title: string;
  subtitle?: string;
  description?: string;
  enableTypewriter?: boolean;
  overlayColor?: string;
  accentClass?: string;
  scene3DType?: string;
  ctaButton?: { label: string; href: string };
}

export default function PageHero({
  imageSrc,
  title,
  subtitle,
  description,
  enableTypewriter = false,
  overlayColor = "from-black/85 via-black/65 to-black/35",
  accentClass = "",
  scene3DType,
  ctaButton,
}: PageHeroProps) {
  const parallaxOffset = useParallax(0.45);
  const { displayed, isDone } = useTypewriter(
    enableTypewriter ? title : "",
    70,
  );
  const [imgLoaded, setImgLoaded] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);
  const rafRef = useRef<number | null>(null);

  const isHome = scene3DType === "home";

  // Track scroll progress (0–1) for neural constellation
  useEffect(() => {
    if (!isHome) return;
    const handleScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const vh = window.innerHeight;
        const scrollY = window.scrollY;
        setScrollProgress(scrollY / vh);
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isHome]);

  // Track mouse for globe parallax tilt
  useEffect(() => {
    if (!isHome) return;
    const handleMouse = (e: MouseEvent) => {
      // normalize -1 to +1
      setMouseX((e.clientX / window.innerWidth) * 2 - 1);
      setMouseY(-((e.clientY / window.innerHeight) * 2 - 1));
    };
    window.addEventListener("mousemove", handleMouse, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouse);
  }, [isHome]);

  // reset on src change
  // biome-ignore lint/correctness/useExhaustiveDependencies: imageSrc is a prop used to reset image load state
  useEffect(() => {
    setImgLoaded(false);
  }, [imageSrc]);

  const displayedTitle = enableTypewriter ? displayed : title;
  const showCursor = enableTypewriter && !isDone;

  return (
    <div
      className={`relative w-full overflow-hidden ${isHome ? "min-h-screen" : "min-h-[580px] md:min-h-[680px]"}`}
    >
      {/* Background color placeholder matching accent until image loads */}
      <div className="absolute inset-0 bg-[#0a1628]" />

      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform: `translateY(${parallaxOffset}px)`,
          top: "-15%",
          height: "130%",
        }}
      >
        {scene3DType ? (
          <div className="absolute inset-0 w-full h-full">
            <Hero3DScene
              type={scene3DType as Parameters<typeof Hero3DScene>[0]["type"]}
              scrollProgress={isHome ? scrollProgress : undefined}
              mouseX={isHome ? mouseX : undefined}
              mouseY={isHome ? mouseY : undefined}
            />
          </div>
        ) : (
          <img
            src={imageSrc}
            alt={title}
            loading="eager"
            onLoad={() => setImgLoaded(true)}
            className={`h-full w-full object-cover img-blur-up ${imgLoaded ? "loaded" : "loading"}`}
          />
        )}
      </div>

      {/* Subtle base overlay — keep it light so background imagery shows through */}
      <div className="hero-overlay-dark" />
      {/* Per-page gradient overlay — text-side only */}
      <div className={`absolute inset-0 bg-gradient-to-r ${overlayColor}`} />
      {/* Radial gradient overlay for home hero: dark center → transparent edges */}
      {isHome && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 55% at 50% 50%, rgba(10,14,26,0.82) 0%, rgba(10,14,26,0.48) 45%, transparent 75%)",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Vignette overlay */}
      <div className="hero-vignette" />

      {/* Per-page accent color overlay */}
      {accentClass && (
        <div
          className={`absolute inset-0 ${accentClass}`}
          style={{ mixBlendMode: "multiply" }}
        />
      )}

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-center">
        <div className="container">
          <h1
            className={`text-hero mb-0 font-extrabold tracking-tight text-white ${isHome ? "hero-title-glow" : "hero-text-shadow"}`}
          >
            {displayedTitle}
            {showCursor && (
              <span className="typewriter-cursor" aria-hidden="true" />
            )}
          </h1>
          {/* MNC-style accent underline below heading */}
          <div className="mb-6 mt-4 h-[3px] w-24 rounded-full bg-gradient-to-r from-[#06B6D4] via-[#3B82F6] to-transparent" />
          {subtitle && (!enableTypewriter || isDone) && (
            <p
              className="max-w-2xl text-[18px] leading-relaxed text-white md:text-[20px] animate-on-scroll is-visible"
              style={{
                animationDelay: "0.3s",
                textShadow: "0 1px 8px rgba(0,0,0,0.5)",
              }}
            >
              {subtitle}
            </p>
          )}
          {description && (!enableTypewriter || isDone) && (
            <p
              className="max-w-3xl text-[16px] leading-relaxed text-[#94a3b8] md:text-[18px] animate-on-scroll is-visible mt-4"
              style={{
                animationDelay: "0.4s",
                textShadow: "0 1px 8px rgba(0,0,0,0.5)",
              }}
            >
              {description}
            </p>
          )}
          {ctaButton && (!enableTypewriter || isDone) && (
            <div className="mt-6" style={{ animationDelay: "0.5s" }}>
              <a
                href={ctaButton.href}
                data-ocid="hero.cta_button"
                className="btn-primary-gradient inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white shadow-trust transition-all hover:scale-105 hover:shadow-elevated"
              >
                {ctaButton.label}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
