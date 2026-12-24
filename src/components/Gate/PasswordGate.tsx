// src/components/Gate/PasswordGate.tsx
import { useEffect, useState } from "react";
import { journeyConfig } from "../../config/journey.config";

const SITE_PASSWORD = "tanbin44";
const STORAGE_KEY = "tanbin_site_unlocked";
const CACHE_DAYS = 30; // auto-unlock for 30 days

interface PasswordGateProps {
  onUnlock: () => void;
}

function isUnlockedCached(): boolean {
  try {
    // Check localStorage first (long-term)
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw) as { ts: number };
      const ageMs = Date.now() - data.ts;
      const maxAgeMs = CACHE_DAYS * 24 * 60 * 60 * 1000;
      if (ageMs < maxAgeMs) return true;
      // expired
      localStorage.removeItem(STORAGE_KEY);
    }
    // Check sessionStorage (this session)
    if (sessionStorage.getItem(STORAGE_KEY) === "1") return true;
  } catch {
    /* ignore */
  }
  return false;
}

function cacheUnlock(): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, "1");
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ts: Date.now() }));
  } catch {
    /* ignore */
  }
}

export function PasswordGate({ onUnlock }: PasswordGateProps) {
  const [pw, setPw] = useState("");
  const [wrong, setWrong] = useState(false);
  const [checking, setChecking] = useState(false);

  // If cached → skip
  useEffect(() => {
    if (isUnlockedCached()) {
      onUnlock();
    }
  }, [onUnlock]);

  const handleUnlock = () => {
    setChecking(true);
    window.setTimeout(() => {
      if (pw === SITE_PASSWORD) {
        cacheUnlock();
        setWrong(false);
        onUnlock();
      } else {
        setWrong(true);
        setChecking(false);
      }
    }, 350);
  };

  return (
    <div className="gate-section" role="dialog" aria-label="Enter password">
      <div className="gate-bg" aria-hidden="true">
        <div className="gate-stars" />
      </div>

      <div className="gate-card">
        <div className="gate-lock" aria-hidden="true">🔒</div>
        <p className="gate-eyebrow">{journeyConfig.version.badge}</p>
        <h1 className="gate-title handwritten">
          A little secret is waiting
        </h1>
        <p className="gate-subtitle">
          Enter the password to open this world.
        </p>

        <input
          type="password"
          className="gate-input"
          value={pw}
          onChange={(e) => {
            setPw(e.target.value);
            setWrong(false);
          }}
          onKeyDown={(e) => e.key === "Enter" && handleUnlock()}
          placeholder="password"
          autoFocus
          disabled={checking}
        />

        <button
          type="button"
          className="gate-button"
          onClick={handleUnlock}
          disabled={checking || !pw.trim()}
        >
          {checking ? "Unlocking..." : "Unlock ♡"}
        </button>

        {wrong && (
          <p className="gate-error">Hmm, that's not quite right ♡</p>
        )}

        <p className="gate-footer">
          Made with a little bit of magic
        </p>
      </div>
    </div>
  );
}