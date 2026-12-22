// src/components/Garden/Butterfly.tsx
import { memo, useState } from "react";
import type { GardenButterfly } from "../../types";

interface ButterflyProps {
  butterfly: GardenButterfly;
  onFound?: (message: string) => void;
}

const WING_COLORS: Record<string, string> = {
  pink: "#F6C9D5",
  lavender: "#DCD3F5",
  gold: "#E8C77D",
};

export const Butterfly = memo(function Butterfly({
  butterfly,
  onFound,
}: ButterflyProps) {
  const [excited, setExcited] = useState(false);
  const wing = WING_COLORS[butterfly.hue] ?? WING_COLORS.pink;

  const handleClick = () => {
    setExcited(true);
    if (butterfly.message && onFound) onFound(butterfly.message);
    setTimeout(() => setExcited(false), 1200);
  };

  return (
    <button
      type="button"
      className={`garden-butterfly hue-${butterfly.hue} ${
        excited ? "is-excited" : ""
      }`}
      style={{
        left: `${butterfly.startX}%`,
        top: `${butterfly.startY}%`,
        animationDuration: `${butterfly.duration}s`,
        animationDelay: `${butterfly.delay}s`,
      }}
      onClick={handleClick}
      aria-label="A butterfly in the garden"
    >
      <svg viewBox="0 0 48 40" width="40" height="34" overflow="visible">
        <g style={{ filter: excited ? "drop-shadow(0 0 8px #F6C9D5)" : "none" }}>
          {/* Top wings */}
          <ellipse
            cx="14"
            cy="15"
            rx="12"
            ry="11"
            fill={wing}
            stroke="rgba(255,255,255,0.7)"
            strokeWidth="1"
            className="wing wing-left-top"
            style={{ transformOrigin: "24px 20px" }}
          />
          <ellipse
            cx="34"
            cy="15"
            rx="12"
            ry="11"
            fill={wing}
            stroke="rgba(255,255,255,0.7)"
            strokeWidth="1"
            className="wing wing-right-top"
            style={{ transformOrigin: "24px 20px" }}
          />
          {/* Bottom wings */}
          <ellipse
            cx="16"
            cy="28"
            rx="8"
            ry="7"
            fill={wing}
            opacity="0.85"
            className="wing wing-left-bottom"
            style={{ transformOrigin: "24px 20px" }}
          />
          <ellipse
            cx="32"
            cy="28"
            rx="8"
            ry="7"
            fill={wing}
            opacity="0.85"
            className="wing wing-right-bottom"
            style={{ transformOrigin: "24px 20px" }}
          />
          {/* Wing spots */}
          <circle cx="12" cy="13" r="2.5" fill="rgba(255,255,255,0.8)" />
          <circle cx="36" cy="13" r="2.5" fill="rgba(255,255,255,0.8)" />
          {/* Body */}
          <ellipse cx="24" cy="21" rx="2.2" ry="9" fill="#6B5561" />
          {/* Antennae */}
          <path
            d="M23,13 Q21,7 18,5 M25,13 Q27,7 30,5"
            stroke="#6B5561"
            strokeWidth="1.2"
            fill="none"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </button>
  );
});