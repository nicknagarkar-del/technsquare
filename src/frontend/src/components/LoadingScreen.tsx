import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          style={{ backgroundColor: "#0a1628" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          data-ocid="loading_screen"
        >
          {/* Animated T icon */}
          <motion.svg
            width={120}
            height={120}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Technsquare logo"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <defs>
              <filter id="ls-glow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <radialGradient id="ls-bg-grad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#0c2450" />
                <stop offset="100%" stopColor="#050f1e" />
              </radialGradient>
              <linearGradient id="ls-fill-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#2563eb" />
              </linearGradient>
            </defs>

            {/* Outer ring pulse */}
            <motion.circle
              cx="50"
              cy="50"
              r="47"
              stroke="#3b82f6"
              strokeWidth="0.6"
              fill="none"
              opacity={0.3}
              animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.7, 0.3] }}
              transition={{
                duration: 2.4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />

            {/* Background rounded square */}
            <motion.rect
              x="4"
              y="4"
              width="92"
              height="92"
              rx="20"
              fill="url(#ls-bg-grad)"
              stroke="#2563eb"
              strokeWidth="1.5"
              animate={{ opacity: [0.85, 1, 0.85] }}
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

            {/* Circuit nodes */}
            <motion.circle
              cx="20"
              cy="29"
              r="5"
              fill="#3b82f6"
              animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
              transition={{
                duration: 1.8,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 0,
              }}
            />
            <motion.circle
              cx="80"
              cy="29"
              r="5"
              fill="#3b82f6"
              animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
              transition={{
                duration: 1.8,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 0.5,
              }}
            />
            <motion.circle
              cx="50"
              cy="78"
              r="5"
              fill="#3b82f6"
              animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
              transition={{
                duration: 1.8,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 1,
              }}
            />

            {/* Circuit traces */}
            <line
              x1="6"
              y1="29"
              x2="15"
              y2="29"
              stroke="#3b82f6"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.6"
            />
            <line
              x1="85"
              y1="29"
              x2="94"
              y2="29"
              stroke="#3b82f6"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.6"
            />
            <line
              x1="50"
              y1="83"
              x2="50"
              y2="94"
              stroke="#3b82f6"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.6"
            />

            {/* Shimmer sweep */}
            <motion.rect
              x="4"
              y="4"
              width="20"
              height="92"
              rx="20"
              fill="white"
              opacity={0}
              animate={{ x: [4, 80, 4], opacity: [0, 0.08, 0] }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 0.8,
              }}
            />
          </motion.svg>

          {/* Brand name */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
            className="mt-6 flex flex-col items-center gap-1"
          >
            <span
              className="text-2xl font-bold tracking-widest uppercase"
              style={{ color: "#ffffff", letterSpacing: "0.18em" }}
            >
              TECHN
              <span style={{ color: "#38bdf8" }}>SQUARE</span>
            </span>
            <span
              className="text-xs tracking-[0.3em] uppercase"
              style={{ color: "#60a5fa", opacity: 0.75 }}
            >
              Technology &amp; Innovation
            </span>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.0, ease: "easeOut" }}
            className="mt-4 text-sm font-medium tracking-[0.25em] uppercase"
            style={{
              color: "#38bdf8",
              textShadow: "0 0 12px rgba(56,189,248,0.55)",
            }}
          >
            Empowering Enterprises Globally with Intelligent Technology &amp;
            Skilled Talent
          </motion.p>

          {/* Loading dots */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.4 }}
            className="absolute bottom-12 flex items-center gap-2"
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                style={{ backgroundColor: "#3b82f6" }}
                className="w-2 h-2 rounded-full"
                animate={{ opacity: [0.25, 1, 0.25], scale: [0.8, 1.2, 0.8] }}
                transition={{
                  duration: 1,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: i * 0.2,
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
