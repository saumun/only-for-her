// src/sections/LittleBook/LittleBookSection.tsx
import { useState, useCallback, useEffect } from "react";
import { fetchBookPages, type BookPage } from "../../services/bookService";

interface LittleBookSectionProps {
  onBack: () => void;
}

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
        const base = 26;
        const extra =
          ch === " " ? 14 : /[.,!?—]/.test(ch) ? 140 : Math.random() * 20;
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
  void onBack;

  const [pages, setPages] = useState<BookPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);
  const [pageKey, setPageKey] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [flipDir, setFlipDir] = useState<"next" | "prev" | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchBookPages()
      .then((list) => {
        if (!cancelled) {
          setPages(list);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("Book fetch error:", err);
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const total = pages.length;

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

  if (loading) {
    return (
      <section className="book-section">
        <div className="book-loading">Opening the book...</div>
      </section>
    );
  }

  if (pages.length === 0) {
    return (
      <section className="book-section">
        <div className="book-loading">No pages yet. Coming soon ♡</div>
      </section>
    );
  }

  const page = pages[current];
  const isFirst = current === 0;
  const isLast = current === total - 1;

  let accDelay = 350;

  return (
    <section
      className="book-section"
      aria-label="Tanbin's little book"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="book-topbar">
        <p className="book-page-indicator handwritten">
          {current + 1} / {total}
        </p>
      </div>

      <div className="book-wrap">
        <div className="book-shadow" aria-hidden="true" />

        <div className={`book ${flipDir ? `flip-${flipDir}` : ""}`}>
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
                <span className="page-chapter-num">{page.chapter_number}</span>
                <span className="page-chapter-title">
                  {page.chapter_title}
                </span>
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
                  return <PenLine key={i} text={line} delay={delay} />;
                })}
              </div>

              {page.signature && (
                <div className="page-signature">
                  <PenLine text={page.signature} delay={accDelay + 200} />
                </div>
              )}

              <div className="page-folio">{current + 1}</div>
            </div>
          </div>

          <div className="book-edges" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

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