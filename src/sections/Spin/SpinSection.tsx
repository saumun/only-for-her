// src/sections/Spin/SpinSection.tsx
import { useCallback, useMemo, useRef, useState } from "react";
import { journeyConfig } from "../../config/journey.config";
import { hasAlreadySpun, markSpinUsed } from "../../config/spin.config";
import type { GiftOption } from "../../types";
import { downloadScreenshot } from "../../utils/downloadScreenshot";
import { CatCompanion } from "../../components/Cat/CatCompanion";

interface SpinSectionProps {
  onBack: () => void;
}

const RADIUS = 138; // wheel radius in px
const CENTER = 150;
const SLICE_ANGLE = 360 / 6;

/**
 * Pick a prize using weighted probability.
 */
function pickPrize(prizes: readonly GiftOption[]): GiftOption {
  const total = prizes.reduce((s, p) => s + p.chance, 0);
  const r = Math.random() * total;
  let acc = 0;
  for (const p of prizes) {
    acc += p.chance;
    if (r < acc) return p;
  }
  return prizes[0];
}

export function SpinSection({ onBack }: SpinSectionProps) {
  const cfg = journeyConfig.spin;
  const prizes = cfg.prizes;

  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState<GiftOption | null>(null);
  const [alreadyUsed, setAlreadyUsed] = useState(() => hasAlreadySpun());
  const [showCat, setShowCat] = useState(false);
  const [catSpeaks, setCatSpeaks] = useState(false);

  const wheelRef = useRef<HTMLDivElement | null>(null);
  const screenshotAreaRef = useRef<HTMLDivElement | null>(null);

  // Build SVG slices
  const slices = useMemo(() => {
    return prizes.map((p, i) => {
      const startA = i * SLICE_ANGLE - 90;
      const endA = (i + 1) * SLICE_ANGLE - 90;
      const midA = startA + SLICE_ANGLE / 2;

      const sx = CENTER + RADIUS * Math.cos((startA * Math.PI) / 180);
      const sy = CENTER + RADIUS * Math.sin((startA * Math.PI) / 180);
      const ex = CENTER + RADIUS * Math.cos((endA * Math.PI) / 180);
      const ey = CENTER + RADIUS * Math.sin((endA * Math.PI) / 180);

      const large = SLICE_ANGLE > 180 ? 1 : 0;
      const d = `M ${CENTER} ${CENTER} L ${sx} ${sy} A ${RADIUS} ${RADIUS} 0 ${large} 1 ${ex} ${ey} Z`;

      const labelX = CENTER + RADIUS * 0.62 * Math.cos((midA * Math.PI) / 180);
      const labelY = CENTER + RADIUS * 0.62 * Math.sin((midA * Math.PI) / 180);

      return { prize: p, d, labelX, labelY, midA, index: i };
    });
  }, [prizes]);

  const handleSpin = useCallback(() => {
    if (spinning || result || alreadyUsed) return;

    const won = pickPrize(prizes);
    const idx = prizes.findIndex((p) => p.id === won.id);

    // Pointer is at top (12 o'clock = -90deg). Each slice center is (idx*60 + 30) - 90 deg
    // from the start (which was also -90). We need that slice center to land at -90.
    const targetCenter = idx * SLICE_ANGLE + SLICE_ANGLE / 2;
    const fullSpins = 5 + Math.floor(Math.random() * 2);
    const extraJitter = (Math.random() - 0.5) * (SLICE_ANGLE * 0.5);

    // Current rotation mod 360 = base
    const currentMod = ((rotation % 360) + 360) % 360;
    const desiredMod = (360 - targetCenter - extraJitter) % 360;
    const deltaMod = (desiredMod - currentMod + 360) % 360;

    const finalRotation = rotation + fullSpins * 360 + deltaMod;

    setSpinning(true);
    setRotation(finalRotation);

    // Spin duration ~5s
    window.setTimeout(() => {
      setSpinning(false);
      setResult(won);
      markSpinUsed();
      setAlreadyUsed(true);
      // Bring the cat down
      window.setTimeout(() => setShowCat(true), 400);
      window.setTimeout(() => setCatSpeaks(true), 1400);
    }, 5100);
  }, [spinning, result, alreadyUsed, prizes, rotation]);

  const handleDownload = useCallback(async () => {
    if (!screenshotAreaRef.current) return;
    await downloadScreenshot(screenshotAreaRef.current, "tanbin-spin-2027.png");
  }, []);

  const handleBack = useCallback(() => {
    if (spinning) return;
    onBack();
  }, [spinning, onBack]);

  return (
    <section className="spin-section" aria-label="Spin the wheel">
      {/* Stars bg */}
      <div className="spin-stars" aria-hidden="true" />

      <div className="spin-topbar">
        <button type="button" className="spin-back-btn" onClick={handleBack} disabled={spinning}>
          ← Back to the doors
        </button>
      </div>

      <div className="spin-content">
        <p className="spin-eyebrow">✦ ONE SPIN ✦</p>
        <h1 className="spin-title handwritten">{cfg.heading}</h1>
        <p className="spin-subtitle">{cfg.subheading}</p>

        {/* The screenshot area (wheel + result) */}
        <div ref={screenshotAreaRef} className="spin-screenshot-area">
          <div className="wheel-wrap">
            {/* Pointer at top */}
            <div className="wheel-pointer" aria-hidden="true">
              <span className="wheel-pointer-arrow" />
            </div>

            {/* Wheel */}
            <div
              ref={wheelRef}
              className="wheel-rotor"
              style={{
                transform: `rotate(${rotation}deg)`,
                transition: spinning
                  ? "transform 5s cubic-bezier(0.16, 1, 0.3, 1)"
                  : "none",
              }}
            >
              <svg viewBox="0 0 300 300" className="wheel-svg">
                <defs>
                  <radialGradient id="wheelBg" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#2a1c3a" />
                    <stop offset="100%" stopColor="#120a1c" />
                  </radialGradient>
                </defs>

                <circle cx="150" cy="150" r="146" fill="url(#wheelBg)" />
                <circle cx="150" cy="150" r="146" fill="none" stroke="#f0d7a0" strokeWidth="2" opacity="0.5" />

                {slices.map(({ prize, d, labelX, labelY, midA, index }) => (
                  <g key={prize.id}>
                    <path
                      d={d}
                      fill={prize.color}
                      stroke="rgba(0,0,0,0.25)"
                      strokeWidth="1"
                    />
                    <text
                      x={labelX}
                      y={labelY}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="#fff"
                      fontSize="11"
                      fontWeight="700"
                      transform={`rotate(${midA + 90} ${labelX} ${labelY})`}
                      style={{ textShadow: "0 1px 2px rgba(0,0,0,0.4)" }}
                    >
                      {prize.icon}
                    </text>
                    <text
                      x={labelX}
                      y={labelY + 14}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="#fff"
                      fontSize="8"
                      fontWeight="600"
                      transform={`rotate(${midA + 90} ${labelX} ${labelY + 14})`}
                    >
                      {prize.label.length > 12 ? prize.label.split(" ")[0] : prize.label}
                    </text>
                  </g>
                ))}

                {/* Decorative rim dots */}
                {Array.from({ length: 24 }).map((_, i) => {
                  const a = (i * 15 - 90) * (Math.PI / 180);
                  return (
                    <circle
                      key={i}
                      cx={CENTER + 148 * Math.cos(a)}
                      cy={CENTER + 148 * Math.sin(a)}
                      r="2"
                      fill="#f7e2b4"
                      opacity="0.65"
                    />
                  );
                })}
              </svg>
            </div>

            {/* Center hub */}
            <div className="wheel-hub" aria-hidden="true">
              <span className="wheel-hub-star">✦</span>
            </div>
          </div>

          {/* Result */}
          {result && (
            <div className="spin-result">
              <p className="spin-result-eyebrow">{cfg.resultHeading}</p>
              <p className="spin-result-prize">
                <span className="spin-result-icon">{result.icon}</span>
                {result.label}
              </p>
              <p className="spin-result-desc">{result.description}</p>
              <p className="spin-result-sub">{cfg.resultSub}</p>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="spin-controls">
          {!result && (
            <button
              type="button"
              className="spin-button"
              onClick={handleSpin}
              disabled={spinning || alreadyUsed}
            >
              {spinning ? cfg.spinningLabel : cfg.spinButton}
            </button>
          )}

          {alreadyUsed && !result && (
            <p className="spin-once-note">{cfg.alreadySpunLabel}</p>
          )}

          // src/sections/Spin/SpinSection.tsx — replace the spin-result block:
{result && (
  <div className="spin-result spin-result-celebratory">
    <div className="spin-result-badge">🎉 YOU WON 🎉</div>
    <div className="spin-result-icon-big">{result.icon}</div>
    <p className="spin-result-eyebrow">{cfg.resultHeading}</p>
    <p className="spin-result-prize">{result.label}</p>
    <p className="spin-result-desc">{result.description}</p>
    <p className="spin-result-sub">{cfg.resultSub}</p>
    <div className="spin-result-watermark">
      <span>Tanbin's Little Secret World</span>
      <span>·</span>
      <span>{new Date().toLocaleDateString()}</span>
    </div>
  </div>
)}

          <p className="spin-note">{cfg.onlyOnceNote}</p>
        </div>
      </div>

      {/* Cat companion */}
      <CatCompanion
        show={showCat}
        speaking={catSpeaks}
        message={journeyConfig.cat.message}
        tapHint={journeyConfig.cat.tapHint}
      />
    </section>
  );
}