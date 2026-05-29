import { useEffect, useState } from "react";
import { useParallax } from "../hooks/useParallax";
import { useTypewriter } from "../hooks/useTypewriter";
import Hero3DScene from "./3d/Hero3DScene";

interface PageHeroProps {
  imageSrc: string;
  title: string;
  subtitle?: string;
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

  // reset on src change
  // biome-ignore lint/correctness/useExhaustiveDependencies: imageSrc is a prop used to reset image load state
  useEffect(() => {
    setImgLoaded(false);
  }, [imageSrc]);

  const displayedTitle = enableTypewriter ? displayed : title;
  const showCursor = enableTypewriter && !isDone;

  return (
    <div className="relative h-[460px] w-full overflow-hidden">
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

      {/* Strong dark base overlay for text readability (hero-overlay-dark) */}
      <div className="hero-overlay-dark" />
      {/* Per-page gradient overlay */}
      <div className={`absolute inset-0 bg-gradient-to-r ${overlayColor}`} />

      {/* Vignette overlay */}
      <div className="hero-vignette" />

      {/* Per-page accent color overlay */}
      {accentClass && (
        <div
          className={`absolute inset-0 ${accentClass}`}
          style={{ mixBlendMode: "multiply" }}
        />
      )}

      {/* SVG tech-pattern overlay */}
      <div className="tech-pattern-overlay" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-center">
        <div className="container">
          <h1 className="text-hero mb-4 font-bold tracking-tight text-white drop-shadow-lg">
            {displayedTitle}
            {showCursor && (
              <span className="typewriter-cursor" aria-hidden="true" />
            )}
          </h1>
          {subtitle && (!enableTypewriter || isDone) && (
            <p
              className="max-w-2xl text-[18px] leading-relaxed text-white/90 md:text-[20px] animate-on-scroll is-visible drop-shadow"
              style={{ animationDelay: "0.3s" }}
            >
              {subtitle}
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
