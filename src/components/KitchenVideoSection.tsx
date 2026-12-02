"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export function KitchenVideoSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [inView, setInView] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [videoMissing, setVideoMissing] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Observe 50% visibility for playback and 15% for one-time fade-up
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio >= 0.15) {
            setHasEntered(true);
          }
          setInView(entry.isIntersecting && entry.intersectionRatio >= 0.5);
        }
      },
      { threshold: [0.15, 0.5] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Autoplay only when >= 50% in view and reduced motion is off
  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoMissing) return;

    if (inView && !reducedMotion && !userPaused) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    } else if (!inView) {
      video.pause();
      setIsPlaying(false);
    }
  }, [inView, reducedMotion, userPaused, videoMissing]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video || videoMissing) return;

    if (video.paused) {
      setUserPaused(false);
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      setUserPaused(true);
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (video) {
      video.muted = nextMuted;
    }
  };

  const showFadeUp = reducedMotion || hasEntered;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="kitchen-video-heading"
      className="border-b border-berry/14 bg-canvas py-[72px] md:py-[120px]"
    >
      <div
        className={`mx-auto max-w-[920px] px-4 md:px-6 ${
          reducedMotion
            ? ""
            : `transition-all duration-[600ms] ease-out ${
                showFadeUp
                  ? "translate-y-0 opacity-100"
                  : "translate-y-3 opacity-0"
              }`
        }`}
      >
        <div className="mb-8 space-y-2 md:mb-10">
          <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-berry/80">
            From the kitchen
          </p>
          <h2
            id="kitchen-video-heading"
            className="font-serif text-28 font-medium text-berry md:text-40"
          >
            Made slowly, by hand.
          </h2>
        </div>

        <div className="grid gap-6 min-[900px]:grid-cols-[480px_1fr] min-[900px]:items-start min-[900px]:gap-12">
          {/* 1:1 square video frame */}
          <div className="relative aspect-square w-full max-w-[480px] overflow-hidden rounded-[4px] border border-berry/14 bg-blush">
            {videoMissing ? (
              <Image
                src="/images/kitchen-square-poster.jpg"
                alt="Small-batch pantry preparation in the Love, Leo kitchen"
                fill
                sizes="(max-width: 768px) calc(100vw - 32px), 480px"
                className="object-cover"
              />
            ) : (
              <>
                <video
                  ref={videoRef}
                  title="Made slowly, by hand."
                  muted={isMuted}
                  playsInline
                  loop
                  preload="metadata"
                  poster="/images/kitchen-square-poster.jpg"
                  onError={() => setVideoMissing(true)}
                  className="h-full w-full object-cover"
                >
                  <source src="/videos/kitchen-square.mp4" type="video/mp4" />
                </video>

                {/* Tap-to-play/pause overlay button */}
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                  className="absolute inset-0 z-10 flex items-center justify-center bg-transparent focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cherry"
                >
                  {(reducedMotion || !isPlaying) && (
                    <span className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-berry text-canvas transition-colors hover:bg-cherry">
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="ml-0.5 h-5 w-5"
                        aria-hidden="true"
                      >
                        <path d="M8 5.5v13l10-6.5-10-6.5Z" />
                      </svg>
                    </span>
                  )}
                </button>

                {/* Sound toggle in bottom-right corner */}
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute" : "Mute"}
                  className="absolute bottom-3 right-3 z-20 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-berry text-canvas transition-colors hover:bg-cherry focus-visible:ring-2 focus-visible:ring-cherry focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                >
                  {isMuted ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <path
                        d="M11 5L6 9H3V15H6L11 19V5Z"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M16 9.5L21 14.5M21 9.5L16 14.5"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                      />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <path
                        d="M11 5L6 9H3V15H6L11 19V5Z"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M15.5 8.5C16.8 9.8 17.5 11.3 17.5 12C17.5 12.7 16.8 14.2 15.5 15.5"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </button>
              </>
            )}
          </div>

          {/* Caption block — top-aligned with video */}
          <div className="max-w-[36ch] space-y-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 min-[900px]:flex-nowrap">
              <a
                href="https://www.instagram.com/loveleo_byleonalishoy/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-md text-[15px] font-medium text-ink transition-colors hover:text-cherry focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry focus-visible:ring-offset-[3px] focus-visible:ring-offset-canvas"
              >
                @loveleo
              </a>
              <a
                href="https://www.instagram.com/loveleo_byleonalishoy/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-md text-[15px] font-medium text-berry underline decoration-cherry/50 underline-offset-4 transition-colors hover:text-cherry hover:decoration-cherry focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry focus-visible:ring-offset-[3px] focus-visible:ring-offset-canvas"
              >
                Follow along
              </a>
            </div>
            <p className="text-16 text-ink/85">
              Quiet mornings roasting nuts, folding warm granola, and packing
              every jar by hand.
            </p>
            <div>
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center gap-2 font-serif text-17 font-medium text-berry underline decoration-berry/40 underline-offset-4 transition-colors hover:text-cherry hover:decoration-cherry focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry focus-visible:ring-offset-[3px] focus-visible:ring-offset-canvas"
              >
                <span>Read the full story</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            {/* Static hand-drawn spoon doodle below caption */}
            <div className="pt-4">
              <svg
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                role="presentation"
                className="h-14 w-14 -rotate-[8deg] text-berry/35"
              >
                <path
                  d="M22 10C16 11 13 18 16 24C19 29 26 28 29 22C31 17 28 9 22 10Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M27 25C34 33 42 43 50 53"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
