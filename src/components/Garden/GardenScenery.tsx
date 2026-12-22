// src/components/Garden/GardenScenery.tsx
import { memo } from "react";

interface GardenSceneryProps {
  totalLength: number;
  stops: { progress: number; offset: number }[];
}

export const GardenScenery = memo(function GardenScenery({
  stops,
}: GardenSceneryProps) {
  const H = 1000;
  const items: JSX.Element[] = [];
  const count = 36;

  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const y = t * H;

    // Find nearest stop to determine path x at this y
    const nearest = stops.reduce(
      (best, s) =>
        Math.abs((s.progress / 100) * H - y) <
        Math.abs((best.progress / 100) * H - y)
          ? s
          : best,
      stops[0]
    );
    const pathX = 50 + nearest.offset * 0.8;

    const side = i % 2 === 0 ? -1 : 1;
    const spread = 22 + (i % 4) * 5;
    const x = pathX + side * spread;
    const kind = i % 5;

    if (kind === 0) {
      // grass tuft
      items.push(
        <g key={i} transform={`translate(${x} ${y})`}>
          <path
            d="M0,0 C-3,-6 -5,-10 -7,-14 M0,0 C0,-7 0,-11 0,-15 M0,0 C3,-6 5,-10 7,-14"
            stroke="#9AB58F"
            strokeWidth="1.4"
            fill="none"
            strokeLinecap="round"
            opacity="0.85"
          />
        </g>
      );
    } else if (kind === 1) {
      // bush
      items.push(
        <g key={i} transform={`translate(${x} ${y})`}>
          <ellipse cx="0" cy="-4" rx="9" ry="7" fill="#B8CDB0" opacity="0.9" />
          <ellipse cx="-5" cy="-7" rx="6" ry="5" fill="#C7D9BF" opacity="0.95" />
          <ellipse cx="5" cy="-6" rx="7" ry="6" fill="#A8C09F" opacity="0.9" />
        </g>
      );
    } else if (kind === 2) {
      // tiny flower
      const hue =
        i % 3 === 0 ? "#F6C9D5" : i % 3 === 1 ? "#DCD3F5" : "#E8A5B8";
      items.push(
        <g key={i} transform={`translate(${x} ${y})`}>
          <line x1="0" y1="0" x2="0" y2="-10" stroke="#9AB58F" strokeWidth="1.2" />
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-11"
              rx="2.2"
              ry="3.6"
              fill={hue}
              transform={`rotate(${deg} 0 -10)`}
              opacity="0.95"
            />
          ))}
          <circle cx="0" cy="-10" r="1.4" fill="#E8B84B" />
        </g>
      );
    } else if (kind === 3) {
      // stone
      items.push(
        <g key={i} transform={`translate(${x} ${y})`}>
          <ellipse cx="0" cy="0" rx="4.5" ry="2.4" fill="#C9B9A5" opacity="0.8" />
          <ellipse cx="-0.8" cy="-0.8" rx="3" ry="1.5" fill="#DDCFBC" opacity="0.95" />
        </g>
      );
    } else {
      // tall grass blade
      items.push(
        <g key={i} transform={`translate(${x} ${y})`}>
          <path
            d="M0,0 C-2,-8 -3,-15 -4,-20"
            stroke="#A8C09F"
            strokeWidth="1.2"
            fill="none"
            strokeLinecap="round"
            opacity="0.8"
          />
        </g>
      );
    }
  }

  return (
    <svg
      className="garden-scenery-svg"
      viewBox={`0 0 100 ${H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {items}
    </svg>
  );
});