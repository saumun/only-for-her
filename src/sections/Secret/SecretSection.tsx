// src/sections/Secret/SecretSection.tsx
import { useState, useEffect } from "react";
import { journeyConfig } from "../../config/journey.config";
import { SecretChat } from "./SecretChat";
import { SecretSearch } from "./SecretSearch";
import { SecretAdmin } from "./SecretAdmin";
import { PersonalityTest } from "./PersonalityTest";
import { SecretQna } from "./SecretQna";
import {
  fetchComments,
  addComment,
  type TanbinComment,
} from "../../services/secretService";

interface SecretSectionProps {
  onBack: () => void;
}

type Tab = "chat" | "search" | "comments" | "qna" | "test" | "admin";

const TABS: { id: Tab; label: string; emoji: string }[] = [
  { id: "chat", label: "Mochi", emoji: "🐱" },
  { id: "search", label: "Search", emoji: "🔍" },
  { id: "comments", label: "Write", emoji: "💌" },
  { id: "qna", label: "QnA", emoji: "💬" },
  { id: "test", label: "Quiz", emoji: "🧠" },
  { id: "admin", label: "Admin", emoji: "⚙️" },
];

export function SecretSection({ onBack }: SecretSectionProps) {
  const cfg = journeyConfig.secret;
  const [tab, setTab] = useState<Tab>("chat");

  return (
    <section className="secret-section" aria-label="Tasin's secret room">
      <div className="secret-bg" aria-hidden="true">
        <div className="secret-bg-glow" />
        <div className="secret-bg-stars" />
      </div>

      <div className="secret-topbar">
        <button type="button" className="secret-back-btn" onClick={onBack}>
          ← Back
        </button>
        <p className="secret-version-tag">{journeyConfig.version.badge}</p>
      </div>

      <div className="secret-content">
        <p className="secret-eyebrow">✦ A LITTLE SECRET ROOM ✦</p>
        <h1 className="secret-title handwritten">{cfg.heading}</h1>
        <p className="secret-subtitle">{cfg.subheading}</p>

        <div className="secret-switch" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              className={`secret-switch-btn ${tab === t.id ? "is-active" : ""}`}
              onClick={() => setTab(t.id)}
            >
              <span className="secret-switch-emoji">{t.emoji}</span>
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        {tab === "chat" && <SecretChat />}
        {tab === "search" && <SecretSearch />}
        {tab === "comments" && <SecretComments />}
        {tab === "qna" && <SecretQna />}
        {tab === "test" && <PersonalityTest />}
        {tab === "admin" && <SecretAdmin />}
      </div>
    </section>
  );
}

// Comments writer (same as before)
function SecretComments() {
  const cfg = journeyConfig.secret;
  const [comments, setComments] = useState<TanbinComment[]>([]);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    fetchComments().then(setComments);
  }, []);

  const handleSend = async () => {
    if (!text.trim() || sending) return;
    setSending(true);
    try {
      const item = await addComment(text.trim());
      setComments((c) => [...c, item]);
      setText("");
      setSent(true);
      window.setTimeout(() => setSent(false), 2400);
    } catch (err) {
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="secret-panel">
      <h2 className="secret-panel-title">{cfg.commentHeading}</h2>
      <div className="secret-comments-list">
        {comments.length === 0 && (
          <p className="secret-empty">No messages yet. Be the first ♡</p>
        )}
        {comments.map((c) => (
          <div key={c.id} className="secret-comment">
            <p className="secret-comment-text handwritten">{c.comment}</p>
            <p className="secret-comment-time">
              {new Date(c.created_at).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
      <div className="secret-comment-form">
        <textarea
          className="secret-comment-input"
          placeholder={cfg.commentPlaceholder}
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          maxLength={400}
        />
        <button
          type="button"
          className="secret-send-btn"
          onClick={handleSend}
          disabled={sending || !text.trim()}
        >
          {sending ? "Sending..." : cfg.commentButton}
        </button>
      </div>
      {sent && <p className="secret-sent-toast">{cfg.commentSent}</p>}
    </div>
  );
}