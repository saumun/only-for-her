// src/hooks/useJourneyProgress.ts
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Tracks journey progress in a vertical scrollable container.
 * Returns progress 0..100 and a ref to attach to the scroll container.
 */
export function useJourneyProgress() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  const handleScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    if (max <= 0) return;
    const p = (el.scrollTop / max) * 100;
    setProgress(Math.max(0, Math.min(100, p)));
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => el.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const scrollToProgress = useCallback((p: number) => {
    const el = containerRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    el.scrollTo({ top: (p / 100) * max, behavior: "smooth" });
  }, []);

  return { containerRef, progress, scrollToProgress };
}