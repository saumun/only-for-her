// src/components/Garden/ButterflySpecies.tsx
import { memo } from "react";
import type { ButterflySpecies } from "../../types";

interface Props {
  species: ButterflySpecies;
  size?: number;
}

const COLORS: Record<ButterflySpecies, { base: string; accent: string; glow: string }> = {
  monarch:     { base: "#E88B3A", accent: "#3A2412", glow: "rgba(232,139,58,0.8)" },
  blueMorpho:  { base: "#6EA8E8", accent: "#1D3C74", glow: "rgba(110,168,232,0.8)" },
  swallowtail: { base: "#F4D35E", accent: "#2F2A18", glow: "rgba(244,211,94,0.85)" },
  pinkRose:    { base: "#F7A8C4", accent: "#8A3A5A", glow: "rgba(247,168,196,0.85)" },
  goldenBird:  { base: "#F0C46A", accent: "#5A3A14", glow: "rgba(240,196,106,0.85)" },
  violet:      { base: "#B79CE8", accent: "#3A2768", glow: "rgba(183,156,232,0.85)" },
};

export const ButterflySpeciesSvg = memo(function ButterflySpeciesSvg({
  species,
  size = 62,
}: Props) {
  // Fallback in case of invalid species
  const c = COLORS[species] ?? COLORS.monarch;

  return (
    <svg
      viewBox="0 0 72 64"
      width={size}
      height={Math.round((size * 64) / 72)}
      overflow="visible"
    >
      <defs>
        <radialGradient id={`bgGlow-${species}`}>
          <stop offset="0%" stopColor={c.glow} stopOpacity="0.85" />
          <stop offset="100%" stopColor={c.glow} stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="36" cy="32" r="34" fill={`url(#bgGlow-${species})`} opacity="0.55" />

      <g className="wing-group upper">
        <path d="M36,32 C24,8 4,6 4,20 C4,32 22,36 36,32 Z" fill={c.base} stroke="rgba(255,255,255,0.75)" strokeWidth="1" />
        <path d="M36,32 C48,8 68,6 68,20 C68,32 50,36 36,32 Z" fill={c.base} stroke="rgba(255,255,255,0.75)" strokeWidth="1" />
        <path d="M10,20 Q20,14 30,20" stroke={c.accent} strokeWidth="1.2" fill="none" opacity="0.6" />
        <path d="M62,20 Q52,14 42,20" stroke={c.accent} strokeWidth="1.2" fill="none" opacity="0.6" />
        <circle cx="14" cy="18" r="2.4" fill="rgba(255,255,255,0.9)" />
        <circle cx="58" cy="18" r="2.4" fill="rgba(255,255,255,0.9)" />
      </g>

      <g className="wing-group lower">
        <path d="M36,32 C26,46 10,54 14,46 C18,38 28,36 36,32 Z" fill={c.base} opacity="0.88" />
        <path d="M36,32 C46,46 62,54 58,46 C54,38 44,36 36,32 Z" fill={c.base} opacity="0.88" />
        <circle cx="20" cy="42" r="1.8" fill="rgba(255,255,255,0.8)" />
        <circle cx="52" cy="42" r="1.8" fill="rgba(255,255,255,0.8)" />
      </g>

      <ellipse cx="36" cy="34" rx="2.4" ry="12" fill="#2a2a30" />
      <circle cx="36" cy="21" r="2.4" fill="#2a2a30" />
      <path d="M35,20 Q32,12 28,10 M37,20 Q40,12 44,10" stroke="#2a2a30" strokeWidth="1.3" fill="none" strokeLinecap="round" />
    </svg>
  );
});