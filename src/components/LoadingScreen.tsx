"use client";

import { useEffect, useState } from "react";
import { Logo } from "./Logo";

let hasLoadedOnce = false;

export function LoadingScreen() {
  const [mounted, setMounted] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    if (hasLoadedOnce) {
      setRemoved(true);
      window.dispatchEvent(new CustomEvent("loading-screen-removed"));
      return;
    }

    setMounted(true);
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    let removeTimer: ReturnType<typeof setTimeout> | undefined;

    const triggerDismiss = () => {
      if (hasLoadedOnce) return;
      hasLoadedOnce = true;
      setFadingOut(true);
      removeTimer = setTimeout(() => {
        setRemoved(true);
        window.dispatchEvent(new CustomEvent("loading-screen-removed"));
      }, 400);
    };

    const onHeroLoaded = () => triggerDismiss();
    window.addEventListener("hero-image-loaded", onHeroLoaded, { once: true });

    // Dismiss after at most 2.5 seconds
    fadeTimer = setTimeout(triggerDismiss, 2500);

    return () => {
      window.removeEventListener("hero-image-loaded", onHeroLoaded);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (removeTimer) clearTimeout(removeTimer);
    };
  }, []);

  if (!mounted || removed) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex items-center justify-center bg-canvas transition-opacity duration-[400ms] ${
        fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="animate-fade-in">
        <div className="motion-safe:animate-logo-pulse">
          <Logo size="lg" />
        </div>
      </div>
    </div>
  );
}
