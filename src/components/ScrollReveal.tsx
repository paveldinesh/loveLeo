"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface ScrollRevealProps {
  hero: ReactNode;
  nextSection: ReactNode;
}

export function ScrollReveal({ hero, nextSection }: ScrollRevealProps) {
  const [active, setActive] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [progress, setProgress] = useState(0);
  const lastProgressRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      return;
    }

    let loadingDone = false;

    const startEffect = () => {
      if (loadingDone || motionQuery.matches) return;
      loadingDone = true;
      setIsMobile(window.innerWidth < 768);
      setActive(true);
    };

    const onLoadingRemoved = () => startEffect();
    window.addEventListener("loading-screen-removed", onLoadingRemoved, {
      once: true,
    });

    // Fallback in case LoadingScreen already cleared before mount
    const fallbackTimer = setTimeout(startEffect, 3000);

    const updateProgress = () => {
      rafRef.current = null;
      const vh = window.innerHeight || 1;
      const next = Math.min(1, Math.max(0, window.scrollY / vh));
      if (Math.abs(next - lastProgressRef.current) > 0.001) {
        lastProgressRef.current = next;
        setProgress(next);
      }
    };

    const onScroll = () => {
      if (!loadingDone) return;
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(updateProgress);
      }
    };

    const onResize = () => {
      setIsMobile(window.innerWidth < 768);
      onScroll();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.removeEventListener("loading-screen-removed", onLoadingRemoved);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      clearTimeout(fallbackTimer);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const heroStyle = active
    ? isMobile
      ? {
          opacity: 1 - progress,
          pointerEvents: progress >= 0.999 ? ("none" as const) : undefined,
        }
      : {
          clipPath: `inset(0 0 ${progress * 100}% 0)`,
          pointerEvents: progress >= 0.999 ? ("none" as const) : undefined,
        }
    : undefined;

  const nextStyle = active
    ? {
        transform: `translateY(${(1 - progress) * 40}px)`,
      }
    : undefined;

  return (
    <div className="relative bg-canvas">
      <div
        className={
          active
            ? "sticky top-0 z-[1] h-[90vh] min-h-[560px]"
            : "relative z-[1]"
        }
        style={heroStyle}
      >
        {hero}
      </div>

      <div
        className="relative z-0 min-h-[100svh] bg-canvas"
        style={nextStyle}
      >
        {nextSection}
      </div>
    </div>
  );
}
