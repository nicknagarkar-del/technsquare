import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { type MouseEvent, useRef } from "react";
import ServiceScene3D from "./3d/ServiceScene3D";

interface ServiceImageCardProps {
  title: string;
  tagline?: string;
  description: string;
  imageSrc: string;
  link?: string;
  scene3DType?: string;
}

export default function ServiceImageCard({
  title,
  tagline,
  description,
  imageSrc,
  link,
  scene3DType,
}: ServiceImageCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -4;
    const rotY = ((x - cx) / cx) * 4;
    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px) scale(1.01)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform =
        "perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)";
    }
  };

  const CardContent = (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative overflow-hidden rounded-lg border border-border bg-card service-card-glass transition-all duration-300 hover:shadow-lg"
    >
      <div className="relative aspect-[3/2] overflow-hidden">
        {scene3DType ? (
          <ServiceScene3D
            service={
              scene3DType as Parameters<typeof ServiceScene3D>[0]["service"]
            }
          />
        ) : (
          <img
            src={imageSrc}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-115"
          />
        )}
        {/* Glass overlay on hover */}
        <div className="glass-img-overlay" />
      </div>
      <div className="p-6">
        <h3 className="mb-1 text-xl font-semibold">{title}</h3>
        {tagline && (
          <p className="mb-2 text-sm font-medium text-primary">{tagline}</p>
        )}
        <p className="text-sm text-muted-foreground">{description}</p>
        {link && (
          <div className="mt-5">
            <Link
              to={link}
              className="btn-primary-gradient btn-hover-lift inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold"
              data-ocid="service_card.primary_button"
            >
              Explore Service
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );

  if (link) {
    return <Link to={link}>{CardContent}</Link>;
  }

  return CardContent;
}
