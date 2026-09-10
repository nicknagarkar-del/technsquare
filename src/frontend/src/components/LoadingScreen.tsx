import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

// --- Particle constellation data (deterministic pseudo-random) ---
const PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  x: 4 + ((i * 137.508 + i * i * 3.7) % 92),
  y: 4 + ((i * 97.311 + i * 17.3) % 92),
  size: 1.5 + (i % 3) * 0.8,
  delay: (i * 0.13) % 2.5,
  driftX: ((i % 7) - 3) * 5,
  driftY: ((i % 5) - 2) * 5,
}));

const CONNECTIONS: [number, number][] = [
  [0, 3],
  [1, 4],
  [2, 7],
  [3, 8],
  [4, 9],
  [5, 10],
  [6, 11],
  [7, 12],
  [8, 13],
  [9, 14],
  [10, 15],
  [11, 16],
  [12, 17],
  [0, 5],
  [1, 6],
  [2, 20],
  [3, 21],
];

// Circuit grid
const GRID_COLS = 10;
const GRID_ROWS = 7;
const GRID_NODES = Array.from({ length: GRID_COLS * GRID_ROWS }, (_, i) => {
  const col = i % GRID_COLS;
  const row = Math.floor(i / GRID_COLS);
  const cx = 5 + col * (90 / (GRID_COLS - 1));
  const cy = 5 + row * (90 / (GRID_ROWS - 1));
  const dist = Math.sqrt((cx - 50) ** 2 + (cy - 50) ** 2);
  return { id: i, cx, cy, dist, col, row, delay: dist * 0.042 };
});

// Energy burst rings (id field used as React key)
const BURST_RINGS = [
  { id: "br0", delay: 0, color: "#38bdf8" },
  { id: "br1", delay: 0.13, color: "#2563eb" },
  { id: "br2", delay: 0.26, color: "#7dd3fc" },
  { id: "br3", delay: 0.39, color: "#38bdf8" },
  { id: "br4", delay: 0.52, color: "#60a5fa" },
];

// Typewriter effect hook
function useTypewriter(text: string, startDelay: number, charDelay = 60) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    let charTimer: ReturnType<typeof setTimeout>;
    let charIdx = 0;
    const startTimer = setTimeout(() => {
      const tick = () => {
        charIdx++;
        setDisplayed(text.slice(0, charIdx));
        if (charIdx < text.length) {
          charTimer = setTimeout(tick, charDelay);
        }
      };
      tick();
    }, startDelay);
    return () => {
      clearTimeout(startTimer);
      clearTimeout(charTimer);
    };
  }, [text, startDelay, charDelay]);
  return displayed;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [visible, setVisible] = useState(true);
  const [showBurst, setShowBurst] = useState(false);
  const [showFlash, setShowFlash] = useState(false);

  // Typewriter reveals
  const technText = useTypewriter("TECHN", 1700, 85);
  const squareText = useTypewriter("SQUARE", 2150, 85);
  const taglineText = useTypewriter(
    "Empowering Enterprises Globally with Intelligent Technology & Skilled Talent",
    2800,
    26,
  );

  useEffect(() => {
    const burstTimer = setTimeout(() => setShowBurst(true), 1500);
    const flashTimer = setTimeout(() => setShowFlash(true), 2500);
    const exitTimer = setTimeout(() => setVisible(false), 3500);
    return () => {
      clearTimeout(burstTimer);
      clearTimeout(flashTimer);
      clearTimeout(exitTimer);
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
          style={{
            background:
              "radial-gradient(ellipse 72% 65% at 50% 50%, #0e2044 0%, #091830 42%, #050d1a 100%)",
          }}
          data-ocid="loading_screen"
        >
          {/* ===== CIRCUIT GRID BACKGROUND ===== */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <defs>
              <filter id="node-glow">
                <feGaussianBlur stdDeviation="0.55" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            {Array.from({ length: GRID_ROWS }, (_, row) => {
              const y = 5 + row * (90 / (GRID_ROWS - 1));
              const hKey = `hline-row${row}-y${y.toFixed(1)}`;
              return (
                <motion.line
                  key={hKey}
                  x1="5"
                  y1={y}
                  x2="95"
                  y2={y}
                  stroke="#1e3a8a"
                  strokeWidth="0.14"
                  initial={{ opacity: 0, pathLength: 0 }}
                  animate={{ opacity: 0.4, pathLength: 1 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.08 + row * 0.09,
                    ease: "easeOut",
                  }}
                />
              );
            })}
            {Array.from({ length: GRID_COLS }, (_, col) => {
              const x = 5 + col * (90 / (GRID_COLS - 1));
              const vKey = `vline-col${col}-x${x.toFixed(1)}`;
              return (
                <motion.line
                  key={vKey}
                  x1={x}
                  y1="5"
                  x2={x}
                  y2="95"
                  stroke="#1e3a8a"
                  strokeWidth="0.14"
                  initial={{ opacity: 0, pathLength: 0 }}
                  animate={{ opacity: 0.4, pathLength: 1 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.08 + col * 0.07,
                    ease: "easeOut",
                  }}
                />
              );
            })}
            {GRID_NODES.map((node) => (
              <motion.circle
                key={`gn-${node.id}`}
                cx={node.cx}
                cy={node.cy}
                r="0.65"
                fill="#38bdf8"
                filter="url(#node-glow)"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: [0, 0.75, 0.28], scale: [0, 1.8, 1] }}
                transition={{
                  duration: 0.55,
                  delay: 0.28 + node.delay,
                  ease: "easeOut",
                }}
              />
            ))}
          </svg>

          {/* ===== PARTICLE CONSTELLATION ===== */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            {CONNECTIONS.map(([a, b]) => {
              const pa = PARTICLES[a];
              const pb = PARTICLES[b];
              return (
                <motion.line
                  key={`conn-${a}-${b}`}
                  x1={pa.x}
                  y1={pa.y}
                  x2={pb.x}
                  y2={pb.y}
                  stroke="#3b82f6"
                  strokeWidth="0.11"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.24, 0.11, 0.24] }}
                  transition={{
                    duration: 3.2,
                    delay: 0.55 + (pa.delay + pb.delay) / 2,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                />
              );
            })}
            {PARTICLES.map((p) => (
              <motion.circle
                key={`pt-${p.id}`}
                cx={p.x}
                cy={p.y}
                r={p.size * 0.28}
                fill="#7dd3fc"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.85, 0.38, 0.85] }}
                transition={{
                  duration: 4.5,
                  delay: 0.35 + p.delay,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
            ))}
          </svg>

          {/* ===== ENERGY BURST RINGS ===== */}
          {showBurst && (
            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              aria-hidden="true"
            >
              {BURST_RINGS.map((ring) => (
                <motion.div
                  key={ring.id}
                  className="absolute rounded-full"
                  style={{
                    width: 215,
                    height: 215,
                    border: `2px solid ${ring.color}`,
                    boxShadow: `0 0 20px 3px ${ring.color}44, inset 0 0 8px 1px ${ring.color}22`,
                  }}
                  initial={{ scale: 0.18, opacity: 0.95 }}
                  animate={{ scale: 3.8, opacity: 0 }}
                  transition={{
                    duration: 1.2,
                    delay: ring.delay,
                    ease: [0.15, 0.55, 0.35, 1],
                  }}
                />
              ))}
            </div>
          )}

          {/* ===== ENERGY FLASH ===== */}
          {showFlash && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              aria-hidden="true"
              initial={{ opacity: 0.85 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              style={{
                background:
                  "radial-gradient(ellipse 42% 38% at 50% 47%, rgba(255,255,255,0.88) 0%, rgba(56,189,248,0.42) 40%, transparent 72%)",
              }}
            />
          )}

          {/* ===== T-LOGO (enlarged 210px, spring bounce) ===== */}
          <motion.svg
            width={210}
            height={210}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Technsquare logo"
            className="relative z-10"
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 175,
              damping: 11,
              mass: 0.85,
              delay: 0.1,
            }}
          >
            <defs>
              <filter id="ls-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <radialGradient id="ls-bg-grad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#0e2a5c" />
                <stop offset="100%" stopColor="#06122b" />
              </radialGradient>
              <linearGradient id="ls-fill-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#2563eb" />
              </linearGradient>
            </defs>

            {/* Dual pulsing outer rings */}
            <motion.circle
              cx="50"
              cy="50"
              r="48"
              stroke="#38bdf8"
              strokeWidth="0.4"
              fill="none"
              animate={{ opacity: [0.2, 0.7, 0.2], scale: [1, 1.05, 1] }}
              transition={{
                duration: 2.1,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
            <motion.circle
              cx="50"
              cy="50"
              r="44"
              stroke="#2563eb"
              strokeWidth="0.25"
              fill="none"
              animate={{ opacity: [0.12, 0.48, 0.12], scale: [1, 1.07, 1] }}
              transition={{
                duration: 2.1,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 0.45,
              }}
            />

            {/* Background square */}
            <motion.rect
              x="4"
              y="4"
              width="92"
              height="92"
              rx="20"
              fill="url(#ls-bg-grad)"
              stroke="#2563eb"
              strokeWidth="1.8"
              animate={{ opacity: [0.88, 1, 0.88] }}
              transition={{
                duration: 2.4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />

            {/* T horizontal bar */}
            <motion.rect
              x="18"
              y="22"
              width="64"
              height="14"
              rx="4"
              fill="url(#ls-fill-grad)"
              filter="url(#ls-glow)"
              animate={{ opacity: [0.85, 1, 0.85] }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 0.2,
              }}
            />
            {/* T vertical stem */}
            <motion.rect
              x="43"
              y="36"
              width="14"
              height="42"
              rx="4"
              fill="url(#ls-fill-grad)"
              filter="url(#ls-glow)"
              animate={{ opacity: [0.85, 1, 0.85] }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 0.4,
              }}
            />

            {/* 5 circuit nodes */}
            {[
              { id: "cn0", cx: 20, cy: 29, delay: 0 },
              { id: "cn1", cx: 80, cy: 29, delay: 0.5 },
              { id: "cn2", cx: 50, cy: 78, delay: 1.0 },
              { id: "cn3", cx: 20, cy: 75, delay: 0.7 },
              { id: "cn4", cx: 80, cy: 75, delay: 0.3 },
            ].map((node) => (
              <motion.circle
                key={node.id}
                cx={node.cx}
                cy={node.cy}
                r="4.5"
                fill="#3b82f6"
                filter="url(#ls-glow)"
                animate={{ scale: [1, 1.55, 1], opacity: [0.55, 1, 0.55] }}
                transition={{
                  duration: 1.8,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: node.delay,
                }}
              />
            ))}

            {/* Circuit traces (animated draw-in) */}
            {[
              { id: "tr0", x1: 6, y1: 29, x2: 15, y2: 29, delay: 0.75 },
              { id: "tr1", x1: 85, y1: 29, x2: 94, y2: 29, delay: 0.85 },
              { id: "tr2", x1: 50, y1: 83, x2: 50, y2: 94, delay: 0.95 },
              { id: "tr3", x1: 6, y1: 75, x2: 15, y2: 75, delay: 1.05 },
              { id: "tr4", x1: 85, y1: 75, x2: 94, y2: 75, delay: 1.15 },
            ].map((line) => (
              <motion.line
                key={line.id}
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
                stroke="#38bdf8"
                strokeWidth="1.4"
                strokeLinecap="round"
                initial={{ opacity: 0, pathLength: 0 }}
                animate={{ opacity: 0.75, pathLength: 1 }}
                transition={{ duration: 0.5, delay: line.delay }}
              />
            ))}

            {/* Shimmer sweep */}
            <motion.rect
              x="4"
              y="4"
              width="22"
              height="92"
              rx="20"
              fill="white"
              opacity={0}
              animate={{ x: [4, 78, 4], opacity: [0, 0.1, 0] }}
              transition={{
                duration: 3.5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 1.0,
              }}
            />
          </motion.svg>

          {/* ===== BRAND NAME (typewriter reveal) ===== */}
          <div className="relative z-10 mt-7 flex flex-col items-center gap-1">
            <div
              className="text-3xl font-bold uppercase"
              style={{ letterSpacing: "0.22em", minHeight: "2.4rem" }}
            >
              <span style={{ color: "#ffffff" }}>{technText}</span>
              <span
                style={{
                  color: "#38bdf8",
                  textShadow: "0 0 20px rgba(56,189,248,0.75)",
                }}
              >
                {squareText}
              </span>
            </div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 1.5, duration: 0.6 }}
              className="text-xs tracking-[0.35em] uppercase"
              style={{ color: "#60a5fa" }}
            >
              Technology &amp; Innovation
            </motion.span>
          </div>

          {/* ===== TAGLINE (typewriter reveal) ===== */}
          <div
            className="relative z-10 mt-4 text-center px-6 text-xs font-medium tracking-[0.16em] uppercase"
            style={{
              color: "#38bdf8",
              textShadow: "0 0 14px rgba(56,189,248,0.5)",
              minHeight: "1.5rem",
              maxWidth: 580,
            }}
          >
            {taglineText}
          </div>

          {/* ===== LOADING DOTS ===== */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="absolute bottom-12 flex items-center gap-3"
          >
            {(["dot0", "dot1", "dot2"] as const).map((dotId, i) => (
              <motion.span
                key={dotId}
                className="w-2 h-2 rounded-full block"
                style={{ backgroundColor: "#3b82f6" }}
                animate={{
                  opacity: [0.25, 1, 0.25],
                  scale: [0.7, 1.4, 0.7],
                  boxShadow: [
                    "0 0 0px #3b82f6",
                    "0 0 10px #3b82f6",
                    "0 0 0px #3b82f6",
                  ],
                }}
                transition={{
                  duration: 1.1,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: i * 0.22,
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
