// src/components/Garden/JourneyPath.tsx
import { memo } from "react";

interface JourneyPathProps {
  progress: number;
  totalLength: number;
  stops: { progress: number; offset: number }[];
}

export const JourneyPath = memo(function JourneyPath({
  stops,
}: JourneyPathProps) {
  const W = 100;
  const H = 1000; // virtual units; SVG stretches to fill container via CSS

  const pts = [
    { x: 50, y: 0 },
    ...stops.map((s) => ({ x: 50 + s.offset, y: (s.progress / 100) * H })),
    { x: 50, y: H },
  ];

  // Smooth curve path through points (Catmull-Rom → cubic bezier)
  const buildPath = () => {
    if (pts.length < 2) return "";
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];
      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;
      d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
    }
    return d;
  };

  const d = buildPath();

  return (
    <svg
      className="journey-path-svg"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="pathGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F2E4D4" stopOpacity="0.98" />
          <stop offset="100%" stopColor="#E3C9B0" stopOpacity="1" />
        </linearGradient>
      </defs>

      {/* Wide soft shadow */}
      <path
        d={d}
        stroke="rgba(160, 120, 90, 0.25)"
        strokeWidth="14"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Path border */}
      <path
        d={d}
        stroke="#D0B594"
        strokeWidth="10"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Path fill */}
      <path
        d={d}
        stroke="url(#pathGrad)"
        strokeWidth="7.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Center dashed line */}
      <path
        d={d}
        stroke="rgba(255,255,255,0.65)"
        strokeWidth="0.9"
        fill="none"
        strokeDasharray="2 5"
        strokeLinecap="round"
      />
    </svg>
  );
});