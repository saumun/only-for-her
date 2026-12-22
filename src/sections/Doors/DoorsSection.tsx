// src/sections/Doors/DoorsSection.tsx
import { journeyConfig } from "../../config/journey.config";

interface DoorsSectionProps {
  onOpenBook: () => void;
  onOpenSpin: () => void;
}

export function DoorsSection({ onOpenBook, onOpenSpin }: DoorsSectionProps) {
  const d = journeyConfig.doors;

  return (
    <section className="doors-section" aria-label="Two doors">
      {/* Mist background */}
      <div className="doors-mist" aria-hidden="true" />

      <div className="doors-heading-wrap">
        <p className="doors-eyebrow">✦ THE FOREST OPENS ✦</p>
        <h1 className="doors-heading handwritten">{d.heading}</h1>
        <p className="doors-subheading">{d.subheading}</p>
      </div>

      <div className="doors-grid">
        {/* LEFT DOOR — Book */}
        <button
          type="button"
          className="fantasy-door door-book"
          onClick={onOpenBook}
          aria-label="Open the Book of Whispers"
        >
          <div className="door-frame">
            <div className="door-leaf">
              <div className="door-glow" />
              <div className="door-panel door-panel-top" />
              <div className="door-panel door-panel-bottom" />
              <div className="door-emblem">
                <span className="door-emblem-symbol">✎</span>
              </div>
              <div className="door-handle door-handle-right" />
            </div>
            <div className="door-crack" />
          </div>
          <div className="door-label">
            <p className="door-label-title">{d.left.title}</p>
            <p className="door-label-sub">{d.left.subtitle}</p>
            <p className="door-label-hint">{d.left.hint}</p>
            <span className="door-cta">{d.left.cta} →</span>
          </div>
        </button>

        {/* RIGHT DOOR — Spin */}
        <button
          type="button"
          className="fantasy-door door-spin"
          onClick={onOpenSpin}
          aria-label="Enter the Wheel of Fortune"
        >
          <div className="door-frame">
            <div className="door-leaf">
              <div className="door-glow" />
              <div className="door-panel door-panel-top" />
              <div className="door-panel door-panel-bottom" />
              <div className="door-emblem">
                <span className="door-emblem-symbol">✦</span>
              </div>
              <div className="door-handle door-handle-left" />
            </div>
            <div className="door-crack" />
          </div>
          <div className="door-label">
            <p className="door-label-title">{d.right.title}</p>
            <p className="door-label-sub">{d.right.subtitle}</p>
            <p className="door-label-hint">{d.right.hint}</p>
            <span className="door-cta">{d.right.cta} →</span>
          </div>
        </button>
      </div>
    </section>
  );
}