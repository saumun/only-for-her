// src/sections/Secret/SecretChat.tsx
import { useEffect, useState, useCallback, useRef } from "react";
import { journeyConfig } from "../../config/journey.config";
import {
  fetchSecrets,
  fetchReactions,
  addReaction,
  type TasinSecret,
  type TanbinReaction,
} from "../../services/secretService";
import { pushNotification } from "../../services/notificationService";

const ORDER_KEY = "mochi_secret_order_v1";

export function SecretChat() {
  const cfg = journeyConfig.secret;
  const [secrets, setSecrets] = useState<TasinSecret[]>([]);
  const [current, setCurrent] = useState<TasinSecret | null>(null);
  const [reactions, setReactions] = useState<TanbinReaction[]>([]);
  const [thinking, setThinking] = useState(false);
  const [loading, setLoading] = useState(true);
  const indexRef = useRef(0);

  // Load secrets → sort by created_at ascending → start from saved index
  useEffect(() => {
    let cancelled = false;
    fetchSecrets()
      .then((list) => {
        if (cancelled) return;
        // Sort by created_at ascending (order they were added)
        const sorted = [...list].sort(
          (a, b) =>
            new Date(a.created_at).getTime() -
            new Date(b.created_at).getTime()
        );
        setSecrets(sorted);
        setLoading(false);

        // Restore last index from localStorage
        let startIdx = 0;
        try {
          const saved = localStorage.getItem(ORDER_KEY);
          if (saved) {
            const n = parseInt(saved, 10);
            if (!isNaN(n) && n >= 0 && n < sorted.length) startIdx = n;
          }
        } catch {
          /* ignore */
        }
        indexRef.current = startIdx;

        if (sorted.length > 0) {
          speakSecret(sorted[startIdx]);
        }
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const speakSecret = useCallback((secret: TasinSecret) => {
    setThinking(true);
    setCurrent(null);
    window.setTimeout(() => {
      setCurrent(secret);
      setThinking(false);
      fetchReactions(secret.id)
        .then(setReactions)
        .catch(() => setReactions([]));
    }, 750);
  }, []);

  const handleNext = useCallback(() => {
    if (secrets.length === 0) return;
    // Move to next index sequentially
    const nextIdx = (indexRef.current + 1) % secrets.length;
    indexRef.current = nextIdx;
    try {
      localStorage.setItem(ORDER_KEY, String(nextIdx));
    } catch {
      /* ignore */
    }
    speakSecret(secrets[nextIdx]);
  }, [secrets, speakSecret]);

  const handleReact = useCallback(
    async (reaction: string) => {
      if (!current) return;
      try {
        const item = await addReaction(current.id, reaction);
        setReactions((r) => [...r, item]);
        pushNotification(
          "mochi_post",
          "Tanbin reacted to a secret",
          `${reaction} — on: ${current.message.slice(0, 60)}${
            current.message.length > 60 ? "..." : ""
          }`
        );
      } catch (err) {
        console.error(err);
      }
    },
    [current]
  );

  if (loading) {
    return (
      <div className="secret-panel">
        <p className="secret-empty">Mochi is waking up...</p>
      </div>
    );
  }

  return (
    <div className="secret-panel">
      {/* Progress indicator */}
      {secrets.length > 0 && (
        <p className="secret-progress">
          Secret {indexRef.current + 1} / {secrets.length}
        </p>
      )}

      <div className="secret-cat-stage">
        <div className={`secret-cat ${thinking ? "is-speaking" : ""}`}>
          <svg viewBox="0 0 140 180" width="140" height="170" overflow="visible">
            <defs>
              <radialGradient id="catFur2" cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#F5D6A8" />
                <stop offset="100%" stopColor="#D9A86C" />
              </radialGradient>
              <radialGradient id="catBelly2" cx="50%" cy="50%" r="60%">
                <stop offset="0%" stopColor="#FFF4E0" />
                <stop offset="100%" stopColor="#F0DCB8" />
              </radialGradient>
            </defs>
            <path d="M40,52 L46,26 L66,44 Z" fill="url(#catFur2)" stroke="#9A6A3A" strokeWidth="1" />
            <path d="M100,52 L94,26 L74,44 Z" fill="url(#catFur2)" stroke="#9A6A3A" strokeWidth="1" />
            <path d="M46,50 L50,36 L60,46 Z" fill="#F7B8C8" />
            <path d="M94,50 L90,36 L80,46 Z" fill="#F7B8C8" />
            <circle cx="70" cy="70" r="32" fill="url(#catFur2)" stroke="#9A6A3A" strokeWidth="1" />
            <ellipse cx="57" cy="68" rx="7" ry="8" fill="#fff" />
            <ellipse cx="83" cy="68" rx="7" ry="8" fill="#fff" />
            <circle cx="57" cy="69" r="5" fill="#3A2A14" />
            <circle cx="83" cy="69" r="5" fill="#3A2A14" />
            <circle cx="55" cy="67" r="1.6" fill="#fff" />
            <circle cx="81" cy="67" r="1.6" fill="#fff" />
            <path d="M70,80 L66,84 L74,84 Z" fill="#F7A8C4" />
            <path
              d="M70,84 Q66,88 62,86 M70,84 Q74,88 78,86"
              stroke="#7A4A2A"
              strokeWidth="1.4"
              fill="none"
              strokeLinecap="round"
            />
            <path d="M40,76 Q32,74 28,72 M40,80 Q32,80 28,80" stroke="#9A6A3A" strokeWidth="1" fill="none" />
            <path d="M100,76 Q108,74 112,72 M100,80 Q108,80 112,80" stroke="#9A6A3A" strokeWidth="1" fill="none" />
            <ellipse cx="70" cy="126" rx="30" ry="34" fill="url(#catFur2)" stroke="#9A6A3A" strokeWidth="1" />
            <ellipse cx="70" cy="134" rx="18" ry="22" fill="url(#catBelly2)" />
            <ellipse cx="52" cy="158" rx="10" ry="6" fill="#F0DCB8" />
            <ellipse cx="88" cy="158" rx="10" ry="6" fill="#F0DCB8" />
          </svg>
        </div>

        <div className="secret-cat-bubble">
          {thinking ? (
            <span className="secret-typing">
              <span>.</span>
              <span>.</span>
              <span>.</span>
            </span>
          ) : current ? (
            <p className="secret-cat-message handwritten">
              &ldquo;{current.message}&rdquo;
            </p>
          ) : (
            <p className="secret-cat-message handwritten">{cfg.catGreeting}</p>
          )}
        </div>
      </div>

      {current && !thinking && (
        <>
          <div className="secret-reaction-section">
            <p className="secret-reaction-prompt">{cfg.reactionPrompt}</p>
            <div className="secret-reaction-buttons">
              {cfg.reactions.map((r) => (
                <button
                  key={r}
                  type="button"
                  className="secret-reaction-btn"
                  onClick={() => handleReact(r)}
                >
                  {r}
                </button>
              ))}
            </div>
            {reactions.length > 0 && (
              <p className="secret-reaction-count">
                {reactions.length} reaction{reactions.length > 1 ? "s" : ""} ♡
              </p>
            )}
          </div>

          <button
            type="button"
            className="secret-next-btn"
            onClick={handleNext}
          >
            🐾 {cfg.catNextButton}
          </button>
        </>
      )}
    </div>
  );
}