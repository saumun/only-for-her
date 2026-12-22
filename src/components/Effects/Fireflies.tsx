// src/components/Effects/Fireflies.tsx
import { memo, useMemo } from "react";

interface FirefliesProps {
  count?: number;
}

export const Fireflies = memo(function Fireflies({
  count = 18,
}: FirefliesProps) {
  const fireflies = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        x: 4 + Math.random() * 92,
        y: 20 + Math.random() * 70,
        duration: 6 + Math.random() * 6,
        delay: Math.random() * 4,
        size: 5 + Math.random() * 4,
      })),
    [count]
  );

  return (
    <div className="fireflies" aria-hidden="true">
      {fireflies.map((f) => (
        <span
          key={f.id}
          className="firefly"
          style={{
            left: `${f.x}%`,
            top: `${f.y}%`,
            width: f.size,
            height: f.size,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        />
      ))}
    </div>
  );
});