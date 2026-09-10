import { useEffect, useState } from "react";

// Deterministic circuit node data
const CIRCUIT_NODES = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  cx: 20 + (i % 4) * 20,
  cy: 20 + Math.floor(i / 4) * 20,
  delay: i * 0.06,
}));

const RADIATE_LINES = [
  { id: 0, angle: 0, len: 38 },
  { id: 1, angle: 45, len: 32 },
  { id: 2, angle: 90, len: 38 },
  { id: 3, angle: 135, len: 32 },
  { id: 4, angle: 180, len: 38 },
  { id: 5, angle: 225, len: 32 },
  { id: 6, angle: 270, len: 38 },
  { id: 7, angle: 315, len: 32 },
  { id: 8, angle: 22, len: 28 },
  { id: 9, angle: 67, len: 24 },
  { id: 10, angle: 112, len: 28 },
  { id: 11, angle: 157, len: 24 },
  { id: 12, angle: 202, len: 28 },
  { id: 13, angle: 247, len: 24 },
  { id: 14, angle: 292, len: 28 },
  { id: 15, angle: 337, len: 24 },
];

const BURST_RINGS = [
  { id: 0, r: 8, delay: 0, color: "#38bdf8" },
  { id: 1, r: 16, delay: 0.1, color: "#2563eb" },
  { id: 2, r: 24, delay: 0.2, color: "#7dd3fc" },
  { id: 3, r: 33, delay: 0.3, color: "#38bdf8" },
  { id: 4, r: 42, delay: 0.4, color: "#60a5fa" },
];

interface FlashOverlayProps {
  /** Optional callback once the flash sequence fully completes */
  onDone?: () => void;
}

/**
 * Renders a full-screen flash/energy-burst overlay that fires once on mount,
 * matches the LoadingScreen dramatic aesthetic, then removes itself.
 * Total duration: ~1.8 seconds.
 */
export default function FlashOverlay({ onDone }: FlashOverlayProps) {
  // phase: 0=circuit radiate, 1=burst+flash, 2=exit, 3=done(unmounted)
  const [phase, setPhase] = useState<0 | 1 | 2 | 3>(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 500); // circuit radiates for 500ms, then burst
    const t2 = setTimeout(() => setPhase(2), 1100); // white flash peaks at 1.1s, then exit fade
    const t3 = setTimeout(() => {
      setPhase(3);
      onDone?.();
    }, 1800); // overlay fully gone at 1.8s
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onDone]);

  if (phase === 3) return null;

  const overlayStyle: React.CSSProperties = {
    position: "fixed",
    inset: 0,
    zIndex: 9999,
    pointerEvents: phase >= 2 ? "none" : "all",
    background:
      phase === 1
        ? "rgba(0,8,32,0.97)"
        : phase === 2
          ? "rgba(0,8,32,0)"
          : "rgba(0,8,32,0.97)",
    transition: phase === 2 ? "background 0.7s ease-out" : "none",
    overflow: "hidden",
  };

  const flashStyle: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    background: "white",
    opacity: phase === 1 ? 0 : 0,
    animation: phase === 1 ? "flash-burst 0.55s ease-out forwards" : "none",
    pointerEvents: "none",
  };

  const circuitOpacity = phase === 0 ? 1 : phase === 1 ? 0.6 : 0;
  const circuitTransition = phase >= 1 ? "opacity 0.4s ease-out" : "none";

  return (
    <div aria-hidden="true" style={overlayStyle}>
      {/* Circuit grid radiating from center */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: circuitOpacity,
          transition: circuitTransition,
          pointerEvents: "none",
        }}
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          style={{
            width: "100%",
            height: "100%",
            position: "absolute",
            inset: 0,
          }}
          aria-hidden="true"
        >
          {/* Background circuit grid nodes */}
          {CIRCUIT_NODES.map((n) => (
            <circle
              key={n.id}
              cx={n.cx}
              cy={n.cy}
              r="0.6"
              fill="#3b82f6"
              style={{
                animation: `circuit-radiate-node 0.8s ${n.delay}s ease-out both`,
              }}
            />
          ))}
          {/* Horizontal grid lines */}
          {[20, 40, 60, 80].map((y) => (
            <line
              key={`h${y}`}
              x1="0"
              y1={y}
              x2="100"
              y2={y}
              stroke="#1d4ed8"
              strokeWidth="0.18"
              opacity="0.35"
              style={{ animation: "circuit-grid-line 0.6s ease-out both" }}
            />
          ))}
          {/* Vertical grid lines */}
          {[20, 40, 60, 80].map((x) => (
            <line
              key={`v${x}`}
              x1={x}
              y1="0"
              x2={x}
              y2="100"
              stroke="#1d4ed8"
              strokeWidth="0.18"
              opacity="0.35"
              style={{ animation: "circuit-grid-line 0.6s ease-out both" }}
            />
          ))}
          {/* Radiate lines from center */}
          {RADIATE_LINES.map((ln) => {
            const rad = (ln.angle * Math.PI) / 180;
            const x2 = 50 + Math.cos(rad) * ln.len;
            const y2 = 50 + Math.sin(rad) * ln.len;
            return (
              <line
                key={ln.id}
                x1="50"
                y1="50"
                x2={x2}
                y2={y2}
                stroke="#38bdf8"
                strokeWidth="0.3"
                strokeDasharray="1 1.5"
                style={{
                  animation: `circuit-radiate 0.5s ${ln.id * 0.02}s ease-out both`,
                }}
              />
            );
          })}
          {/* Center node */}
          <circle
            cx="50"
            cy="50"
            r="1.2"
            fill="#7dd3fc"
            style={{ animation: "circuit-center-pulse 0.4s ease-out both" }}
          />
        </svg>
      </div>

      {/* Energy burst rings — visible in phase 1 */}
      {phase >= 1 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg
            viewBox="0 0 100 100"
            style={{
              width: "min(80vw, 80vh)",
              height: "min(80vw, 80vh)",
              overflow: "visible",
            }}
            aria-hidden="true"
          >
            {BURST_RINGS.map((ring) => (
              <circle
                key={ring.id}
                cx="50"
                cy="50"
                r={ring.r}
                fill="none"
                stroke={ring.color}
                strokeWidth="0.8"
                style={{
                  animation: `burst-ring-expand 0.6s ${ring.delay}s ease-out both`,
                }}
              />
            ))}
            {/* Center energy core */}
            <circle
              cx="50"
              cy="50"
              r="3"
              fill="#38bdf8"
              style={{ animation: "burst-core-flash 0.5s ease-out both" }}
            />
          </svg>
        </div>
      )}

      {/* White flash overlay */}
      <div style={flashStyle} />

      {/* Inline keyframes scoped to this component */}
      <style>{`
        @keyframes circuit-radiate-node {
          0%   { opacity: 0; r: 0.1; }
          60%  { opacity: 1; r: 0.8; }
          100% { opacity: 0.55; r: 0.6; }
        }
        @keyframes circuit-grid-line {
          0%   { opacity: 0; }
          100% { opacity: 0.35; }
        }
        @keyframes circuit-radiate {
          0%   { stroke-dashoffset: 60; opacity: 0; }
          30%  { opacity: 0.9; }
          100% { stroke-dashoffset: 0; opacity: 0.6; }
        }
        @keyframes circuit-center-pulse {
          0%   { r: 0.1; opacity: 0; }
          60%  { r: 2.2; opacity: 1; }
          100% { r: 1.2; opacity: 0.8; }
        }
        @keyframes burst-ring-expand {
          0%   { r: 2; opacity: 0; stroke-width: 1.5; }
          40%  { opacity: 1; stroke-width: 0.9; }
          100% { r: 55; opacity: 0; stroke-width: 0.2; }
        }
        @keyframes burst-core-flash {
          0%   { r: 0.5; opacity: 0; }
          30%  { r: 6; opacity: 1; fill: #fff; }
          100% { r: 2; opacity: 0; }
        }
        @keyframes flash-burst {
          0%   { opacity: 0; }
          25%  { opacity: 0.85; }
          55%  { opacity: 1; }
          100% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
