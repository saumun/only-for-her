// src/sections/LittleBook/LittleBookSection.tsx
import { useState, useCallback, useEffect } from "react";
import { journeyConfig } from "../../config/journey.config";

interface LittleBookSectionProps {
  onBack: () => void;
}

/** Typewriter-style reveal for a single line */
function PenLine({
  text,
  delay,
  onDone,
}: {
  text: string;
  delay: number;
  onDone?: () => void;
}) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!text) {
      setShown(0);
      onDone?.();
      return;
    }
    setShown(0);
    let i = 0;
    let timeoutId: number | undefined;

    const tick = () => {
      i++;
      setShown(i);
      if (i < text.length) {
        const ch = text[i - 1];
        // natural typing variation
        const base = 26;
        const extra = ch === " " ? 14 : /[.,!?—]/.test(ch) ? 140 : Math.random() * 20;
        timeoutId = window.setTimeout(tick, base + extra);
      } else {
        onDone?.();
      }
    };

    const start = window.setTimeout(tick, delay);
    return () => {
      window.clearTimeout(start);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [text, delay, onDone]);

  const isTyping = shown > 0 && shown < text.length;
  const visible = text.slice(0, shown);

  return (
    <p className={`pen-line handwritten ${isTyping ? "is-typing" : ""}`}>
      <span className="pen-text">{visible}</span>
      {isTyping && <span className="pen-nib" aria-hidden="true" />}
    </p>
  );
}

export function LittleBookSection({ onBack }: LittleBookSectionProps) {
  const chapters = journeyConfig.chapters;
  const pages = chapters.flatMap((ch) =>
    ch.pages.map((p) => ({
      ...p,
      chapterNumber: ch.number,
      chapterTitle: ch.title,
    }))
  );
  const total = pages.length;

  const [current, setCurrent] = useState(0);
  const [pageKey, setPageKey] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [flipDir, setFlipDir] = useState<"next" | "prev" | null>(null);

  const goNext = useCallback(() => {
    if (current >= total - 1) return;
    setFlipDir("next");
    setCurrent((c) => Math.min(total - 1, c + 1));
    setPageKey((k) => k + 1);
    window.setTimeout(() => setFlipDir(null), 650);
  }, [current, total]);

  const goPrev = useCallback(() => {
    if (current <= 0) return;
    setFlipDir("prev");
    setCurrent((c) => Math.max(0, c - 1));
    setPageKey((k) => k + 1);
    window.setTimeout(() => setFlipDir(null), 650);
  }, [current]);

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const dx = e.changedTouches[0].clientX - touchStart;
    if (Math.abs(dx) > 50) {
      if (dx < 0) goNext();
      else goPrev();
    }
    setTouchStart(null);
  };

  const page = pages[current];
  const isFirst = current === 0;
  const isLast = current === total - 1;

  // Compute line reveal delays sequentially
  let accDelay = 350;

  return (
    <section
      className="book-section"
      aria-label="Tanbin's little book"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="book-topbar">
        <button type="button" className="book-back-btn" onClick={onBack}>
          ← Back to the forest
        </button>
        <p className="book-page-indicator handwritten">
          {current + 1} / {total}
        </p>
      </div>

      <div className="book-wrap">
        <div className="book-shadow" aria-hidden="true" />

        <div className={`book ${flipDir ? `flip-${flipDir}` : ""}`}>
          {/* Cover / spine / edges */}
          <div className="book-cover" aria-hidden="true">
            <div className="book-cover-title">for Tanbin ♡</div>
          </div>

          <div className="book-spine" aria-hidden="true" />
          <div className="book-inner-shadow" aria-hidden="true" />

          <div className="book-pages" key={pageKey}>
            <div className="book-page">
              <div className="page-grain" aria-hidden="true" />
              <div className="page-margin-line" aria-hidden="true" />

              <div className="page-chapter">
                <span className="page-chapter-num">{page.chapterNumber}</span>
                <span className="page-chapter-title">{page.chapterTitle}</span>
              </div>

              {page.ornament && (
                <div className="page-ornament" aria-hidden="true">
                  {page.ornament}
                </div>
              )}

              <h3 className="page-title">{page.title}</h3>

              <div className="page-lines">
                {page.lines.map((line, i) => {
                  const delay = accDelay;
                  accDelay += line ? line.length * 32 + 160 : 120;
                  return (
                    <PenLine key={i} text={line} delay={delay} />
                  );
                })}
              </div>

              {page.signature && (
                <div className="page-signature">
                  <PenLine
                    text={page.signature}
                    delay={accDelay + 200}
                  />
                </div>
              )}

              {/* Page number */}
              <div className="page-folio">{current + 1}</div>
            </div>
          </div>

          <div className="book-edges" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          {/* Curl shadow during flip */}
          {flipDir && <div className="page-curl-shadow" aria-hidden="true" />}
        </div>
      </div>

      <div className="book-nav">
        <button
          type="button"
          className="book-nav-btn"
          onClick={goPrev}
          disabled={isFirst}
        >
          ← Prev
        </button>

        <div className="book-dots" aria-hidden="true">
          {pages.map((p, i) => (
            <span
              key={p.id}
              className={`book-dot ${i === current ? "is-active" : ""}`}
            />
          ))}
        </div>

        <button
          type="button"
          className="book-nav-btn"
          onClick={goNext}
          disabled={isLast}
        >
          Next →
        </button>
      </div>
    </section>
  );
}