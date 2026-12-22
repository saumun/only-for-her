// src/components/Garden/ForestRoad.tsx
import { memo } from "react";

export const ForestRoad = memo(function ForestRoad() {
  return (
    <div className="forest-bg" aria-hidden="true">
      <div className="forest-sky" />
      <div className="forest-light" />
      <div className="forest-fog fog-1" />
      <div className="forest-fog fog-2" />
      <div className="forest-fog fog-3" />

      <svg className="forest-trees trees-left" viewBox="0 0 400 800" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="treeDarkL" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#16261c" />
            <stop offset="100%" stopColor="#0b1a11" />
          </linearGradient>
          <linearGradient id="leafL" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2c4a34" />
            <stop offset="100%" stopColor="#0e1f15" />
          </linearGradient>
        </defs>
        <rect x="20" y="40" width="26" height="760" fill="url(#treeDarkL)" />
        <rect x="90" y="100" width="20" height="700" fill="url(#treeDarkL)" />
        <rect x="160" y="160" width="16" height="640" fill="url(#treeDarkL)" />
        <rect x="220" y="220" width="12" height="580" fill="url(#treeDarkL)" />
        <ellipse cx="40" cy="160" rx="150" ry="110" fill="url(#leafL)" opacity="0.95" />
        <ellipse cx="160" cy="90" rx="160" ry="100" fill="url(#leafL)" opacity="0.9" />
        <ellipse cx="280" cy="180" rx="130" ry="90" fill="url(#leafL)" opacity="0.85" />
        <ellipse cx="60" cy="300" rx="120" ry="70" fill="url(#leafL)" opacity="0.75" />
        <ellipse cx="240" cy="320" rx="110" ry="60" fill="url(#leafL)" opacity="0.7" />
        <ellipse cx="30" cy="720" rx="90" ry="120" fill="#18301f" />
        <ellipse cx="180" cy="760" rx="80" ry="100" fill="#12261a" />
      </svg>

      <svg className="forest-trees trees-right" viewBox="0 0 400 800" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="treeDarkR" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#15241a" />
            <stop offset="100%" stopColor="#0a170f" />
          </linearGradient>
          <linearGradient id="leafR" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2a4632" />
            <stop offset="100%" stopColor="#0d1d14" />
          </linearGradient>
        </defs>
        <rect x="350" y="60" width="24" height="740" fill="url(#treeDarkR)" />
        <rect x="280" y="120" width="18" height="680" fill="url(#treeDarkR)" />
        <rect x="210" y="180" width="14" height="620" fill="url(#treeDarkR)" />
        <rect x="160" y="250" width="10" height="550" fill="url(#treeDarkR)" />
        <ellipse cx="360" cy="180" rx="150" ry="110" fill="url(#leafR)" opacity="0.95" />
        <ellipse cx="240" cy="110" rx="160" ry="100" fill="url(#leafR)" opacity="0.9" />
        <ellipse cx="120" cy="200" rx="130" ry="90" fill="url(#leafR)" opacity="0.85" />
        <ellipse cx="340" cy="320" rx="120" ry="70" fill="url(#leafR)" opacity="0.75" />
        <ellipse cx="180" cy="340" rx="110" ry="60" fill="url(#leafR)" opacity="0.7" />
        <ellipse cx="370" cy="730" rx="90" ry="120" fill="#172e1d" />
        <ellipse cx="220" cy="770" rx="80" ry="100" fill="#112419" />
      </svg>

      <svg className="forest-road" viewBox="0 0 400 800" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="roadGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3f4c50" />
            <stop offset="40%" stopColor="#283236" />
            <stop offset="100%" stopColor="#10161a" />
          </linearGradient>
          <linearGradient id="shoulderGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a4a3c" />
            <stop offset="100%" stopColor="#1a2a1f" />
          </linearGradient>
          <linearGradient id="edgeLine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c8cec9" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#e4e9e4" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <path d="M120,230 L90,800 L0,800 L60,240 Z" fill="url(#shoulderGrad)" />
        <path d="M280,230 L310,800 L400,800 L340,240 Z" fill="url(#shoulderGrad)" />
        <path d="M175,220 Q185,215 200,214 Q215,215 225,220 L360,800 L40,800 Z" fill="url(#roadGrad)" />
        <path d="M195,225 L205,225 L230,800 L170,800 Z" fill="rgba(190, 210, 220, 0.08)" />
        {Array.from({ length: 14 }).map((_, i) => {
          const t = i / 13;
          const y = 240 + t * 540;
          const width = 1 + t * 5;
          const height = 4 + t * 22;
          return (
            <rect
              key={i}
              x={200 - width / 2}
              y={y}
              width={width}
              height={height}
              rx={1}
              fill="#d8ded8"
              opacity={0.55 + t * 0.4}
            />
          );
        })}
        <path d="M172,225 Q150,500 110,800" stroke="url(#edgeLine)" strokeWidth="2" fill="none" />
        <path d="M228,225 Q250,500 290,800" stroke="url(#edgeLine)" strokeWidth="2" fill="none" />
      </svg>

      <svg className="forest-foreground" viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice">
        <path d="M0,200 L0,120 Q40,80 90,110 Q130,90 170,140 L180,200 Z" fill="#0e1e14" />
        <path d="M400,200 L400,110 Q360,75 310,100 Q270,85 230,135 L220,200 Z" fill="#0c1a11" />
      </svg>

      <div className="forest-bottom-mist" />
    </div>
  );
});