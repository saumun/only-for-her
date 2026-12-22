// src/components/Garden/Flower.tsx
import { memo, useState } from "react";
import type { GardenFlower } from "../../types";

interface FlowerProps {
  flower: GardenFlower;
  onFound?: (message: string) => void;
}

const PETAL_COLORS: Record<string, { petal: string; center: string; glow: string }> = {
  pink: { petal: "#F6C9D5", center: "#E8B84B", glow: "rgba(246,201,213,0.8)" },
  lavender: { petal: "#DCD3F5", center: "#D8B879", glow: "rgba(220,211,245,0.8)" },
  rose: { petal: "#E8A5B8", center: "#E8B84B", glow: "rgba(232,165,184,0.8)" },
  cream: { petal: "#FFF4E9", center: "#E8B84B", glow: "rgba(255,244,233,0.8)" },
};

export const Flower = memo(function Flower({ flower, onFound }: FlowerProps) {
  const [bloomed, setBloomed] = useState(false);
  const palette = PETAL_COLORS[flower.hue] ?? PETAL_COLORS.pink;

  const handleClick = () => {
    setBloomed(true);
    if (flower.message && onFound) onFound(flower.message);
  };

  return (
    <button
      type="button"
      className={`garden-flower hue-${flower.hue} ${bloomed ? "is-bloomed" : ""}`}
      style={{
        left: `${flower.x}%`,
        top: `${flower.y}%`,
        width: flower.size * 1.4,
        height: flower.size * 2.2,
        animationDelay: `${flower.delay}s`,
      }}
      onClick={handleClick}
      aria-label="A flower in the garden"
    >
      <svg viewBox="0 0 60 96" width="100%" height="100%" overflow="visible">
        <defs>
          <radialGradient id={`glow-${flower.id}`}>
            <stop offset="0%" stopColor={palette.glow} stopOpacity="0.9" />
            <stop offset="100%" stopColor={palette.glow} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Glow */}
        <circle cx="30" cy="34" r="26" fill={`url(#glow-${flower.id})`} opacity={bloomed ? 1 : 0.5} />

        {/* Stem */}
        <path
          d="M30,92 Q32,68 30,48"
          stroke="#A8C09F"
          strokeWidth="2.6"
          fill="none"
          strokeLinecap="round"
        />
        {/* Leaves */}
        <ellipse cx="22" cy="70" rx="7" ry="3.5" fill="#B8CDB0" transform="rotate(-30 22 70)" />
        <ellipse cx="38" cy="76" rx="7" ry="3.5" fill="#B8CDB0" transform="rotate(30 38 76)" />

        {/* Petals group */}
        <g
          style={{
            transformOrigin: "30px 34px",
            transform: bloomed ? "scale(1.12)" : "scale(0.95)",
            transition: "transform 700ms cubic-bezier(0.34,1.56,0.64,1)",
          }}
        >
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx="30"
              cy="18"
              rx="8"
              ry="14"
              fill={palette.petal}
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="1"
              transform={`rotate(${deg} 30 34)`}
              style={{ transformOrigin: "30px 34px" }}
            />
          ))}
        </g>

        {/* Center */}
        <circle cx="30" cy="34" r="6" fill={palette.center} />
        <circle cx="28.5" cy="32.5" r="1.5" fill="#fff" opacity="0.6" />
      </svg>
    </button>
  );
});