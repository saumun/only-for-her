// src/sections/Welcome/WelcomeSection.tsx
import { useEffect, useState } from "react";
import { journeyConfig } from "../../config/journey.config";
import { ForestRoad } from "../../components/Garden/ForestRoad";
import { Fireflies } from "../../components/Effects/Fireflies";
import { requestNotificationPermission } from "../../services/notificationService";

interface WelcomeSectionProps {
  onEnter: () => void;
}

export function WelcomeSection({ onEnter }: WelcomeSectionProps) {
  const w = journeyConfig.welcome;
  const v = journeyConfig.version;

  const [permGranted, setPermGranted] = useState(false);

  useEffect(() => {
    if (typeof Notification !== "undefined" && Notification.permission === "granted") {
      setPermGranted(true);
    }
  }, []);

  const handleEnableNotif = async () => {
    const ok = await requestNotificationPermission();
    setPermGranted(ok);
    if (ok && typeof Notification !== "undefined") {
      try {
        new Notification("Tanbin's Little World", {
          body: "Notifications enabled ♡",
          icon: "/favicon.svg",
        });
      } catch {
        /* ignore */
      }
    }
  };

  return (
    <section className="welcome-section" aria-label="Welcome">
      <div className="welcome-bg-wrap">
        <ForestRoad />
        <Fireflies count={14} />
        <div className="welcome-vignette" aria-hidden="true" />
      </div>

      <div className="welcome-content">
        <span className="welcome-heart" aria-hidden="true">♡</span>
        <p className="welcome-eyebrow">{w.eyebrow}</p>
        <h1 className="welcome-title">{w.title}</h1>
        <p className="welcome-subtitle handwritten">{w.subtitle}</p>

        <button type="button" className="welcome-enter-btn" onClick={onEnter}>
          <span>{w.button}</span>
          <span className="btn-heart" aria-hidden="true">♡</span>
        </button>

        {!permGranted && (
          <button
            type="button"
            className="welcome-notif-btn"
            onClick={handleEnableNotif}
          >
            🔔 Enable notifications
          </button>
        )}

        <p className="welcome-footer">{w.footer}</p>
        <p className="welcome-version-badge">
          {v.badge} · {v.note}
        </p>
      </div>
    </section>
  );
}