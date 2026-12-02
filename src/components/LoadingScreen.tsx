"use client";

import { useEffect, useState } from "react";
import { Logo } from "./Logo";

let hasLoadedOnce = false;
const MIN_DISPLAY_MS = 900;
const MAX_DISPLAY_MS = 2500;

export function LoadingScreen() {
  const [mounted, setMounted] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    if (!window.location.hash) {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      window.scrollTo(0, 0);
    }

    if (hasLoadedOnce) {
      setRemoved(true);
      window.dispatchEvent(new CustomEvent("loading-screen-removed"));
      return;
    }

    setMounted(true);
    const mountedAt = Date.now();
    let delayTimer: ReturnType<typeof setTimeout> | undefined;
    let maxTimer: ReturnType<typeof setTimeout> | undefined;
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

    const onHeroLoaded = () => {
      const elapsed = Date.now() - mountedAt;
      const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);
      delayTimer = setTimeout(triggerDismiss, remaining);
    };

    window.addEventListener("hero-image-loaded", onHeroLoaded, { once: true });

    // Dismiss after at most 2.5 seconds
    maxTimer = setTimeout(triggerDismiss, MAX_DISPLAY_MS);

    return () => {
      window.removeEventListener("hero-image-loaded", onHeroLoaded);
      if (delayTimer) clearTimeout(delayTimer);
      if (maxTimer) clearTimeout(maxTimer);
      if (removeTimer) clearTimeout(removeTimer);
    };
  }, []);

  if (!mounted || removed) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex h-[100dvh] w-screen items-center justify-center bg-canvas transition-opacity duration-[400ms] ${
        fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="animate-fade-in flex items-center justify-center">
        <div className="motion-safe:animate-logo-pulse flex items-center justify-center">
          <Logo size="lg" />
        </div>
      </div>
    </div>
  );
}
