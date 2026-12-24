// src/components/Navigation/GlobalMenu.tsx
import { memo, useState } from "react";
import { journeyConfig } from "../../config/journey.config";
import type { Stage } from "../../types";
import { NotificationBell } from "./NotificationBell";

interface GlobalMenuProps {
  currentStage: Stage;
  onNavigate: (stage: Stage) => void;
  showBack?: boolean;
  onBack?: () => void;
}

const MENU_ITEMS: { label: string; stage: Stage; emoji: string }[] = [
  { label: "Welcome", stage: "welcome", emoji: "♡" },
  { label: "Forest", stage: "forest", emoji: "🦋" },
  { label: "Two Doors", stage: "doors", emoji: "🚪" },
  { label: "Storybook", stage: "book", emoji: "📖" },
  { label: "Spin Wheel", stage: "spin", emoji: "🎡" },
  { label: "Secret Room", stage: "secret", emoji: "🐱" },
];

export const GlobalMenu = memo(function GlobalMenu({
  currentStage,
  onNavigate,
  showBack,
  onBack,
}: GlobalMenuProps) {
  const [open, setOpen] = useState(false);
  const v = journeyConfig.version;

  // Hide everything on welcome page
  if (currentStage === "welcome") return null;

  return (
    <>
      {showBack && onBack && (
        <button
          type="button"
          className="global-back-btn"
          onClick={onBack}
          aria-label="Back"
        >
          ← Back
        </button>
      )}

      <NotificationBell enabled />

      <button
        type="button"
        className="global-menu-btn"
        onClick={() => setOpen((o) => !o)}
        aria-label="Open menu"
      >
        {open ? "✕" : "☰"}
      </button>

      {open && (
        <div className="global-menu-overlay" onClick={() => setOpen(false)}>
          <nav
            className="global-menu-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="global-menu-header">
              <p className="global-menu-title">Tanbin's Little World</p>
              <p className="global-menu-version">
                {v.badge} · {v.note}
              </p>
            </div>

            <ul className="global-menu-list">
              {MENU_ITEMS.map((item) => (
                <li key={item.stage}>
                  <button
                    type="button"
                    className={`global-menu-item ${
                      currentStage === item.stage ? "is-active" : ""
                    }`}
                    onClick={() => {
                      onNavigate(item.stage);
                      setOpen(false);
                    }}
                  >
                    <span className="global-menu-emoji">{item.emoji}</span>
                    <span>{item.label}</span>
                    {currentStage === item.stage && (
                      <span className="global-menu-current">●</span>
                    )}
                  </button>
                </li>
              ))}
            </ul>

            <div className="global-menu-footer">
              <p>made with a little bit of magic ♡</p>
            </div>
          </nav>
        </div>
      )}
    </>
  );
});