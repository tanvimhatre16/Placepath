import React from "react";

interface CampusFallbackProps {
  isSkeleton?: boolean;
}

/**
 * Lightweight SVG + CSS fallback for the 3D campus when WebGL is disabled,
 * unsupported, or while the dynamic 3D chunk is loading.
 */
export function CampusFallback({ isSkeleton = false }: CampusFallbackProps) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-[#0A1230]/55"
      aria-hidden="true"
    >
      {/* Blue-to-violet ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_55%_42%,rgba(37,139,255,0.28),transparent_55%),radial-gradient(circle_at_75%_30%,rgba(168,85,247,0.24),transparent_50%)]" />

      <svg
        viewBox="0 0 520 420"
        className={`relative z-10 h-full w-full max-w-[460px] ${
          isSkeleton ? "opacity-70" : "opacity-100"
        }`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="hubGrad" x1="200" y1="150" x2="320" y2="290" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#24D8FF" />
            <stop offset="55%" stopColor="#258BFF" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>
          <linearGradient id="plateGrad" x1="80" y1="220" x2="440" y2="350" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0A1230" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#05091F" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Isometric campus base */}
        <polygon
          points="260,185 450,270 260,355 70,270"
          fill="url(#plateGrad)"
          stroke="#258BFF"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />

        {/* Illuminated pathways */}
        <path
          d="M260 270 L165 250 M260 270 L355 250 M260 270 L205 315 M260 270 L315 315"
          stroke="#24D8FF"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Academic buildings */}
        <g stroke="#258BFF" strokeOpacity="0.5">
          <rect x="135" y="218" width="42" height="36" rx="4" fill="#0F1B44" />
          <rect x="342" y="216" width="46" height="38" rx="4" fill="#0F1B44" />
          <rect x="176" y="286" width="38" height="28" rx="4" fill="#0F1B44" />
          <rect x="306" y="286" width="38" height="28" rx="4" fill="#0F1B44" />
        </g>

        {/* Central placement hub */}
        <ellipse
          cx="260"
          cy="268"
          rx="42"
          ry="20"
          fill="#258BFF"
          fillOpacity="0.22"
          stroke="#24D8FF"
          strokeWidth="1.5"
        />
        <rect
          x="238"
          y="206"
          width="44"
          height="62"
          rx="10"
          fill="#0F1E4D"
          stroke="url(#hubGrad)"
          strokeWidth="2"
        />

        {/* Holographic P symbol above hub */}
        <g transform="translate(232, 92)">
          <rect
            x="0"
            y="0"
            width="56"
            height="56"
            rx="14"
            fill="#0A1230"
            fillOpacity="0.85"
            stroke="url(#hubGrad)"
            strokeWidth="2"
          />
          <path
            d="M20 40V16H31C36 16 39.5 19 39.5 23.5C39.5 28 36 31 31 31H24.5"
            stroke="#24D8FF"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="24.5" cy="31" r="2.8" fill="#A855F7" />
        </g>

        {/* Subtle vertical holographic beam */}
        <line
          x1="260"
          y1="152"
          x2="260"
          y2="206"
          stroke="#24D8FF"
          strokeOpacity="0.45"
          strokeDasharray="4 4"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
