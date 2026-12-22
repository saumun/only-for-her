// src/sections/SecretGarden/SecretGardenSection.tsx
import { useState, useCallback, useEffect, useRef } from "react";
import { journeyConfig } from "../../config/journey.config";
import { ForestRoad } from "../../components/Garden/ForestRoad";
import { ButterflySpeciesSvg } from "../../components/Garden/ButterflySpecies";
import { Fireflies } from "../../components/Effects/Fireflies";
import type { ButterflySpecies } from "../../types";

interface SecretGardenSectionProps {
  onAllTouched: () => void;
}

export function SecretGardenSection({ onAllTouched }: SecretGardenSectionProps) {
  // ✅ Safe guard: fall back to empty config so component won't crash
  const cfg = journeyConfig?.forest ?? {
    hudTitle: "Touch the butterflies",
    hudProgressLabel: "Touched",
    needed: 3,
    hint: "Any 3 butterflies will open the way ✦",
    butterflies: [],
  };

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [toast, setToast] = useState<string | null>(null);
  const [toastKey, setToastKey] = useState(0);
  const [dissolving, setDissolving] = useState(false);
  const toastTimer = useRef<number | null>(null);
  const doneRef = useRef(false);

  const touchedCount = Object.values(touched).filter(Boolean).length;
  const needed = cfg.needed;

  // ✅ Debug log — will show in browser console
  useEffect(() => {
    console.log("ForestSection mounted:", {
      hasForestConfig: !!journeyConfig?.forest,
      butterflies: cfg.butterflies?.length ?? 0,
      needed,
    });
  }, [cfg, needed]);

  const handleTouch = useCallback(
    (id: string) => {
      setTouched((prev) => {
        if (prev[id]) return prev;
        const next = { ...prev, [id]: true };
        const c = Object.values(next).filter(Boolean).length;

        const lines = [
          "A little light blooms beneath your touch ✦",
          "Something shifts in the forest...",
          "The fog begins to move.",
          "You feel something magical approaching...",
        ];
        setToast(lines[Math.min(c - 1, lines.length - 1)]);
        setToastKey((k) => k + 1);
        if (toastTimer.current) window.clearTimeout(toastTimer.current);
        toastTimer.current = window.setTimeout(() => setToast(null), 2400);

        if (c >= needed && !doneRef.current) {
          doneRef.current = true;
          window.setTimeout(() => setDissolving(true), 700);
          window.setTimeout(() => onAllTouched(), 1600);
        }
        return next;
      });
    },
    [needed, onAllTouched]
  );

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  // If no butterflies at all, show a hint (never crash)
  if (!cfg.butterflies || cfg.butterflies.length === 0) {
    return (
      <section className="forest-section">
        <ForestRoad />
        <div className="forest-hud">
          <p className="forest-hud-title">Forest is loading...</p>
          <p className="forest-hud-hint">
            If this stays, check journey.config.ts
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`forest-section ${dissolving ? "is-dissolving" : ""}`}
      aria-label="Forest of butterflies"
    >
      <ForestRoad />
      <Fireflies count={14} />

      <div className="dissolve-smoke" aria-hidden="true">
        <span className="smoke-puff s1" />
        <span className="smoke-puff s2" />
        <span className="smoke-puff s3" />
        <span className="smoke-puff s4" />
        <span className="smoke-puff s5" />
      </div>

      <div className="butterflies-layer" role="presentation">
        {cfg.butterflies.map((b) => {
          const isTouched = !!touched[b.id];
          return (
            <button
              key={b.id}
              type="button"
              className={`bf-item ${isTouched ? "is-touched" : ""}`}
              style={{
                left: `${b.x}%`,
                top: `${b.y}%`,
                ["--flight-duration" as string]: `${b.duration}s`,
                ["--flight-delay" as string]: `${b.delay}s`,
                ["--tilt" as string]: `${b.tilt}deg`,
              }}
              onClick={() => handleTouch(b.id)}
              aria-label="Touch the butterfly"
            >
              <span
                className="bf-flutter"
                style={{ transform: `scale(${b.scale})` }}
              >
                <ButterflySpeciesSvg
                  species={b.species as ButterflySpecies}
                  size={62}
                />
              </span>
              {!isTouched && (
                <span className="bf-spark" aria-hidden="true">✦</span>
              )}
            </button>
          );
        })}
      </div>

      <div className="forest-hud">
        <p className="forest-hud-title">{cfg.hudTitle}</p>
        <p className="forest-hud-progress">
          {cfg.hudProgressLabel}:{" "}
          <strong>
            {touchedCount} / {needed}
          </strong>
        </p>
        <p className="forest-hud-hint">{cfg.hint}</p>
        <div className="forest-hud-dots" aria-hidden="true">
          {Array.from({ length: needed }).map((_, i) => (
            <span key={i} className={`hud-dot ${i < touchedCount ? "is-on" : ""}`} />
          ))}
        </div>
      </div>

      {toast && (
        <div key={toastKey} className="forest-toast" role="status">
          <span className="forest-toast-orn">✿</span>
          <p className="forest-toast-text handwritten">{toast}</p>
        </div>
      )}
    </section>
  );
}