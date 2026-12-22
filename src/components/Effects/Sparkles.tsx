// src/components/Effects/Sparkles.tsx
import { memo, useMemo } from "react";

interface SparklesProps {
  count?: number;
}

export const Sparkles = memo(function Sparkles({ count = 12 }: SparklesProps) {
  const sparkles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: 5 + Math.random() * 90,
        top: 10 + Math.random() * 80,
        size: 3 + Math.random() * 4,
        delay: Math.random() * 4,
        duration: 3 + Math.random() * 3,
      })),
    [count]
  );

  return (
    <div className="sparkles" aria-hidden="true">
      {sparkles.map((s) => (
        <span
          key={s.id}
          className="sparkle"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
    </div>
  );
});