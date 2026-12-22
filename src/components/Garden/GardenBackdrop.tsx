// src/components/Garden/GardenBackdrop.tsx
import { memo } from "react";

export const GardenBackdrop = memo(function GardenBackdrop() {
  return (
    <div className="garden-backdrop" aria-hidden="true">
      {/* Sky gradient overlay */}
      <div className="sky-layer" />

      {/* Soft moon / sun glow */}
      <div className="moon-glow" />

      {/* Distant hills */}
      <svg
        className="hills"
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="hillFar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D9E4D2" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#C9D8C2" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="hillNear" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B8CDB0" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#A8C09F" stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* Far hills */}
        <path
          d="M0,260 C180,200 360,240 540,210 C720,180 900,230 1080,205 C1260,180 1380,220 1440,210 L1440,400 L0,400 Z"
          fill="url(#hillFar)"
        />
        {/* Near hills */}
        <path
          d="M0,320 C200,270 420,300 640,285 C860,270 1080,305 1280,290 C1360,284 1410,295 1440,300 L1440,400 L0,400 Z"
          fill="url(#hillNear)"
        />
      </svg>

      {/* Drifting clouds */}
      <div className="cloud cloud-1" />
      <div className="cloud cloud-2" />
      <div className="cloud cloud-3" />
      <div className="cloud cloud-4" />

      {/* Soft mist at bottom */}
      <div className="mist mist-1" />
      <div className="mist mist-2" />

      {/* Ground grass shimmer */}
      <div className="ground-shimmer" />
    </div>
  );
});