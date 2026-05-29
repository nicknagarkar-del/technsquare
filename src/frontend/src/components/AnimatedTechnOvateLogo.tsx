import { motion } from "motion/react";

interface AnimatedTechnsquareLogoProps {
  size?: number;
  className?: string;
}

/**
 * Animated version of the Technsquare T icon for hero sections.
 * Uses motion/react for entrance + continuous glow/pulse animations.
 * Electric blue palette: #38bdf8 / #0ea5e9 on deep navy.
 */
export default function AnimatedTechnsquareLogo({
  size = 120,
  className = "",
}: AnimatedTechnsquareLogoProps) {
  const s = size;

  return (
    <motion.svg
      width={s}
      height={s}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Technsquare animated logo"
      className={className}
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Glow filter */}
      <defs>
        <filter id="t-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="t-glow-outer" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="6" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="t-bg-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0c2450" />
          <stop offset="100%" stopColor="#050f1e" />
        </radialGradient>
        <linearGradient id="t-fill-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0ea5e9" />
        </linearGradient>
      </defs>

      {/* Outer ring pulse */}
      <motion.circle
        cx="50"
        cy="50"
        r="47"
        stroke="#0ea5e9"
        strokeWidth="0.6"
        fill="none"
        opacity={0.3}
        animate={{ scale: [1, 1.04, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{
          duration: 3,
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
        fill="url(#t-bg-grad)"
        stroke="#0ea5e9"
        strokeWidth="1.5"
        animate={{ opacity: [0.85, 1, 0.85] }}
        transition={{
          duration: 3,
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
        fill="url(#t-fill-grad)"
        filter="url(#t-glow)"
        animate={{ opacity: [0.9, 1, 0.9] }}
        transition={{
          duration: 2.5,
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
        fill="url(#t-fill-grad)"
        filter="url(#t-glow)"
        animate={{ opacity: [0.9, 1, 0.9] }}
        transition={{
          duration: 2.5,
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
        fill="#0ea5e9"
        animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 0,
        }}
      />
      <motion.circle
        cx="80"
        cy="29"
        r="5"
        fill="#0ea5e9"
        animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />
      <motion.circle
        cx="50"
        cy="78"
        r="5"
        fill="#0ea5e9"
        animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
        transition={{
          duration: 2,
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
        stroke="#0ea5e9"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.6"
      />
      <line
        x1="85"
        y1="29"
        x2="94"
        y2="29"
        stroke="#0ea5e9"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.6"
      />
      <line
        x1="50"
        y1="83"
        x2="50"
        y2="94"
        stroke="#0ea5e9"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.6"
      />

      {/* Shimmer sweep overlay */}
      <motion.rect
        x="4"
        y="4"
        width="20"
        height="92"
        rx="20"
        fill="white"
        opacity={0}
        animate={{
          x: [4, 80, 4],
          opacity: [0, 0.07, 0],
        }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 1.5,
        }}
      />
    </motion.svg>
  );
}
