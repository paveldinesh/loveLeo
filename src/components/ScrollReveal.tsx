"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface ScrollRevealProps {
  hero: ReactNode;
  nextSection: ReactNode;
}

export function ScrollReveal({ hero, nextSection }: ScrollRevealProps) {
  const heroWrapRef = useRef<HTMLDivElement | null>(null);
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

    const fallbackTimer = setTimeout(startEffect, 3000);

    const updateProgress = () => {
      rafRef.current = null;
      const heroHeight =
        heroWrapRef.current?.offsetHeight || window.innerHeight || 1;
      const next = Math.min(1, Math.max(0, window.scrollY / heroHeight));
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

  // On mobile, #pantry sits above the fading sticky hero so hero text never ghosts over #pantry
  const heroStyle = active
    ? isMobile
      ? {
          opacity: Math.max(0, 1 - progress * 1.4),
          visibility: progress >= 0.72 ? ("hidden" as const) : undefined,
          pointerEvents: progress >= 0.72 ? ("none" as const) : undefined,
        }
      : {
          clipPath: `inset(0 0 ${progress * 100}% 0)`,
          visibility: progress >= 0.999 ? ("hidden" as const) : undefined,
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
        ref={heroWrapRef}
        className={
          active
            ? `sticky top-0 h-[90vh] min-h-[560px] ${
                isMobile ? "z-0" : "z-[1]"
              }`
            : "relative z-[1]"
        }
        style={heroStyle}
      >
        {hero}
      </div>

      <div
        className={`relative min-h-[100svh] bg-canvas ${
          active && isMobile ? "z-[1]" : "z-0"
        }`}
        style={nextStyle}
      >
        {nextSection}
      </div>
    </div>
  );
}
