interface TechnsquareLogoProps {
  /** Height in pixels. Width scales proportionally (approx 4:1 ratio). */
  height?: number;
  className?: string;
}

/**
 * Inline SVG Technsquare logo.
 * Deep-navy background circuit-board "T" icon + white wordmark + electric-blue accents.
 * Looks great on any dark background (header or footer).
 */
export default function TechnsquareLogo({
  height = 40,
  className = "",
}: TechnsquareLogoProps) {
  // Preserve the ~4:1 aspect ratio (icon + wordmark side-by-side)
  const width = Math.round(height * 4);
  const iconSize = height;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="technsquare-logo-title"
      className={className}
    >
      <title id="technsquare-logo-title">Technsquare</title>
      {/* ── Icon block ── */}
      {/* Background circle */}
      <rect
        x="1"
        y="1"
        width={iconSize - 2}
        height={iconSize - 2}
        rx={(iconSize - 2) * 0.22}
        fill="#0a1628"
        stroke="#0ea5e9"
        strokeWidth="1.5"
      />

      {/* Horizontal bar of T */}
      <rect
        x={iconSize * 0.18}
        y={iconSize * 0.22}
        width={iconSize * 0.64}
        height={iconSize * 0.14}
        rx={iconSize * 0.04}
        fill="#38bdf8"
      />

      {/* Vertical stem of T */}
      <rect
        x={iconSize * 0.43}
        y={iconSize * 0.36}
        width={iconSize * 0.14}
        height={iconSize * 0.44}
        rx={iconSize * 0.04}
        fill="#38bdf8"
      />

      {/* Circuit node – top-left of T bar */}
      <circle
        cx={iconSize * 0.2}
        cy={iconSize * 0.29}
        r={iconSize * 0.05}
        fill="#0ea5e9"
      />
      {/* Circuit node – top-right of T bar */}
      <circle
        cx={iconSize * 0.8}
        cy={iconSize * 0.29}
        r={iconSize * 0.05}
        fill="#0ea5e9"
      />
      {/* Circuit node – bottom of stem */}
      <circle
        cx={iconSize * 0.5}
        cy={iconSize * 0.78}
        r={iconSize * 0.05}
        fill="#0ea5e9"
      />

      {/* Small circuit trace from left node outward */}
      <line
        x1={iconSize * 0.13}
        y1={iconSize * 0.29}
        x2={iconSize * 0.15}
        y2={iconSize * 0.29}
        stroke="#0ea5e9"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Small circuit trace from right node outward */}
      <line
        x1={iconSize * 0.85}
        y1={iconSize * 0.29}
        x2={iconSize * 0.87}
        y2={iconSize * 0.29}
        stroke="#0ea5e9"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Small trace down-left from stem */}
      <line
        x1={iconSize * 0.5}
        y1={iconSize * 0.83}
        x2={iconSize * 0.5}
        y2={iconSize * 0.87}
        stroke="#0ea5e9"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* ── Wordmark ── */}
      <text
        x={iconSize + 10}
        y={height * 0.68}
        fontFamily="'Inter', 'Segoe UI', system-ui, sans-serif"
        fontWeight="700"
        fontSize={height * 0.46}
        letterSpacing="0.01em"
        fill="#ffffff"
      >
        Techn
        <tspan fill="#38bdf8">square</tspan>
      </text>
    </svg>
  );
}
