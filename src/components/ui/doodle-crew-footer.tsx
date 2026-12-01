"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/Button";
import { Logo } from "@/components/Logo";

const PALETTE = {
  canvas: "#FBF7F4",
  blush: "#F7E3E6",
  berry: "#6E2A3F",
  ink: "#2B1E22",
  cherry: "#A8323E",
  olive: "#6B7A3A",
  peanutFill: "#F2D4A7",
  almondFill: "#AD592F",
} as const;

type CrewKind = "date" | "peanut" | "almond";
type Seat = "front" | "top" | "behind";
type DoodleKind = "nut" | "almondDoodle" | "dateDoodle";

interface CharacterSpec {
  k: number;
  box: [number, number];
  eyes: [[number, number], [number, number]];
  seat: Seat;
  idle?: "dcf-sway" | "dcf-bob";
  body: (hatch: boolean) => ReactNode;
}

const ART: Record<CrewKind, CharacterSpec> = {
  date: {
    k: 1.4,
    box: [64, 88],
    eyes: [
      [25, 34],
      [39, 34],
    ],
    seat: "front",
    idle: "dcf-sway",
    body: (hatch) => (
      <>
        {/* Stem nub + tiny olive leaf */}
        <path
          d="M32 14C32 9 34 6 36 5"
          stroke={PALETTE.berry}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M34 10C39 6 46 7 49 11C44 14 38 14 34 10Z"
          fill={PALETTE.olive}
          stroke={PALETTE.berry}
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        {/* Plump Medjool date body */}
        <path
          d="M32 15C18 15 11 29 11 49C11 69 19 82 32 82C45 82 53 69 53 49C53 29 46 15 32 15Z"
          fill={PALETTE.cherry}
          stroke={PALETTE.berry}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Light crease line across the middle */}
        <path
          d="M19 52C26 55 38 55 45 52"
          stroke={PALETTE.berry}
          strokeWidth="2"
          strokeLinecap="round"
        />
        {hatch && (
          <path
            d="M21 24C18 30 17 37 17 44"
            stroke={PALETTE.canvas}
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.55"
          />
        )}
      </>
    ),
  },
  peanut: {
    k: 0.72,
    box: [68, 44],
    eyes: [
      [20, 20],
      [30, 20],
    ],
    seat: "top",
    idle: "dcf-bob",
    body: (hatch) => (
      <>
        {/* Two-lobed roasted peanut */}
        <path
          d="M22 6C11 6 5 13 5 22C5 31 12 38 22 38C28 38 31 34 35 34C39 34 42 38 49 38C58 38 63 31 63 22C63 13 57 6 49 6C42 6 39 10 35 10C31 10 28 6 22 6Z"
          fill={PALETTE.peanutFill}
          stroke={PALETTE.berry}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Darker line along the seam */}
        <path
          d="M12 29C22 31 44 31 56 28"
          stroke={PALETTE.berry}
          strokeWidth="2"
          strokeLinecap="round"
        />
        {hatch && (
          <path
            d="M16 12C20 10 25 10 28 11"
            stroke={PALETTE.canvas}
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.8"
          />
        )}
      </>
    ),
  },
  almond: {
    k: 0.75,
    box: [56, 68],
    eyes: [
      [22, 27],
      [34, 27],
    ],
    seat: "behind",
    idle: "dcf-bob",
    body: (hatch) => (
      <>
        {/* Pointed-tip almond */}
        <path
          d="M28 6C16 18 9 32 9 45C9 56 17 62 28 62C39 62 47 56 47 45C47 32 40 18 28 6Z"
          fill={PALETTE.almondFill}
          stroke={PALETTE.berry}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 44C24 49 26 53 28 56"
          stroke={PALETTE.berry}
          strokeWidth="2"
          strokeLinecap="round"
        />
        {hatch && (
          <path
            d="M26 14C21 20 17 28 16 36"
            stroke={PALETTE.canvas}
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.5"
          />
        )}
      </>
    ),
  },
};

interface CrewMember {
  kind: CrewKind;
  letter: number;
  seat: Seat;
  offset: number;
  flip?: boolean;
  name: string;
  says: string;
}

const DEFAULT_CREW: CrewMember[] = [
  {
    kind: "date",
    letter: 0,
    seat: "front",
    offset: -0.32,
    name: "Medjool",
    says: "Soft, sticky, a little sweet.",
  },
  {
    kind: "peanut",
    letter: 2,
    seat: "top",
    offset: 0.02,
    name: "Roast",
    says: "Crunch first, then talk.",
  },
  {
    kind: "almond",
    letter: 4,
    seat: "behind",
    offset: 0,
    name: "Almond",
    says: "Stay a while. Snacks are downstairs.",
  },
  {
    kind: "peanut",
    letter: 6,
    seat: "top",
    offset: -0.05,
    name: "Salt",
    says: "Just a pinch of sea salt.",
  },
  {
    kind: "date",
    letter: 7,
    seat: "front",
    offset: 0.42,
    flip: true,
    name: "Dates",
    says: "Pre-workout, sorted.",
  },
];

const DEFAULT_DOODLES: DoodleKind[] = [
  "nut",
  "dateDoodle",
  "almondDoodle",
  "nut",
  "dateDoodle",
  "nut",
];

function renderDoodleSvg(kind: DoodleKind) {
  if (kind === "nut") {
    return (
      <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
        <path
          d="M11 8C7 8 4 11 4 16C4 21 7 24 11 24C14 24 15 22 16 22C17 22 18 24 21 24C25 24 28 21 28 16C28 11 25 8 21 8C18 8 17 10 16 10C15 10 14 8 11 8Z"
          stroke={PALETTE.berry}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === "almondDoodle") {
    return (
      <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
        <path
          d="M16 4C11 10 8 16 8 21C8 25 11.5 28 16 28C20.5 28 24 25 24 21C24 16 21 10 16 4Z"
          stroke={PALETTE.berry}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7">
      <path
        d="M16 5V8"
        stroke={PALETTE.berry}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M17 7C20 5 23 5.5 24.5 7.5C22.5 9 19.5 9 17 7Z"
        fill={PALETTE.olive}
      />
      <path
        d="M16 8C11 8 8 13 8 19C8 24 11 28 16 28C21 28 24 24 24 19C24 13 21 8 16 8Z"
        stroke={PALETTE.cherry}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const DOODLE_POSITIONS = [
  "top-6 left-[6%]",
  "top-10 right-[8%]",
  "top-1/2 left-[3%]",
  "top-1/2 right-[4%]",
  "bottom-24 left-[14%]",
  "bottom-28 right-[14%]",
];

const WORDMARK_LETTERS = ["L", "O", "V", "E", " ", "L", "E", "O"];

const PANTRY_LINKS = [
  "Peanut butter",
  "Granola",
  "Date bites",
  "Prune bites",
  "Chocolate quinoa crunch",
  "Ellunda",
  "Dark chocolate peanut butter",
];

export function DoodleCrewFooter() {
  const containerRef = useRef<HTMLElement | null>(null);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [blinking, setBlinking] = useState(false);
  const [activeBubble, setActiveBubble] = useState<number | null>(null);
  const [hoppingIdx, setHoppingIdx] = useState<number | null>(null);
  const [poppedDoodles, setPoppedDoodles] = useState<Record<number, boolean>>(
    {}
  );
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Eye tracking across the footer
  useEffect(() => {
    if (reducedMotion) {
      setEyeOffset({ x: 0, y: 0 });
      return;
    }

    const onMouseMove = (event: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-1, Math.min(1, (event.clientX - cx) / 400));
      const dy = Math.max(-1, Math.min(1, (event.clientY - cy) / 300));
      setEyeOffset({ x: dx * 2.2, y: dy * 2.2 });
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, [reducedMotion]);

  // Periodic natural blink
  useEffect(() => {
    if (reducedMotion) return;
    const interval = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 140);
    }, 4200);
    return () => clearInterval(interval);
  }, [reducedMotion]);

  // Auto-hide speech bubble after 3.2s
  useEffect(() => {
    if (activeBubble === null) return;
    const timer = setTimeout(() => setActiveBubble(null), 3200);
    return () => clearTimeout(timer);
  }, [activeBubble]);

  const handleCharacterClick = (index: number) => {
    setActiveBubble((prev) => (prev === index ? null : index));
    if (!reducedMotion) {
      setHoppingIdx(index);
      setTimeout(() => setHoppingIdx(null), 450);
    }
  };

  const handleDoodlePop = (index: number) => {
    setPoppedDoodles((prev) => ({ ...prev, [index]: true }));
    setTimeout(() => {
      setPoppedDoodles((prev) => ({ ...prev, [index]: false }));
    }, 3500);
  };

  return (
    <footer
      ref={containerRef}
      className="relative overflow-hidden border-t border-berry/12 bg-canvas text-ink"
    >
      {/* Drifting nut & date doodles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-content"
      >
        {DEFAULT_DOODLES.map((kind, idx) => {
          const popped = Boolean(poppedDoodles[idx]);
          return (
            <button
              key={`${kind}-${idx}`}
              type="button"
              tabIndex={-1}
              onClick={() => handleDoodlePop(idx)}
              className={`pointer-events-auto absolute hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-full opacity-35 transition-opacity hover:opacity-75 md:flex ${
                DOODLE_POSITIONS[idx] ?? ""
              } ${popped ? "dcf-pop" : "dcf-drift"}`}
              style={{
                animationDelay: `${idx * -1.1}s`,
              }}
            >
              {renderDoodleSvg(kind)}
            </button>
          );
        })}
      </div>

      <div className="relative z-10 mx-auto max-w-content px-6 pb-8 pt-16 md:pt-20">
        {/* Top brand tagline + actions */}
        <div className="flex flex-col gap-6 border-b border-berry/12 pb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md space-y-4">
            <Logo size="sm" />
            <p className="font-serif text-20 text-berry md:text-28">
              Join me on this journey towards slow and nourished living.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button href="/#pantry" variant="primary">
              Shop the pantry
            </Button>
            <Button href="/about" variant="secondary">
              Read our story
            </Button>
          </div>
        </div>

        {/* Navigation columns */}
        <div className="grid gap-10 border-b border-berry/12 py-12 sm:grid-cols-2 md:grid-cols-4">
          <div className="space-y-3">
            <p className="font-script text-28 font-bold text-berry">
              love, leo
            </p>
            <p className="max-w-xs text-14 text-ink/85">
              Small-batch homemade pantry snacks and natural nut butters,
              crafted slowly by hand.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-14 font-medium uppercase tracking-[0.12em] text-berry/80">
              Pantry
            </h3>
            <ul className="space-y-1">
              {PANTRY_LINKS.map((item) => (
                <li key={item}>
                  <Link
                    href="/#pantry"
                    className="inline-flex min-h-[44px] items-center text-14 text-ink/90 hover:text-cherry"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-14 font-medium uppercase tracking-[0.12em] text-berry/80">
              Story
            </h3>
            <ul className="space-y-1">
              <li>
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center text-14 text-ink/90 hover:text-cherry"
                >
                  Our story
                </Link>
              </li>
              <li>
                <Link
                  href="/#pantry"
                  className="inline-flex min-h-[44px] items-center text-14 text-ink/90 hover:text-cherry"
                >
                  Care
                </Link>
              </li>
              <li>
                <a
                  href="mailto:hello@loveleo.example"
                  className="inline-flex min-h-[44px] items-center text-14 text-ink/90 hover:text-cherry"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-14 font-medium uppercase tracking-[0.12em] text-berry/80">
              Connect
            </h3>
            <ul className="space-y-1">
              <li>
                <a
                  href="https://instagram.com/loveleo.pantry"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center text-14 text-ink/90 hover:text-cherry"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@loveleo.example"
                  className="inline-flex min-h-[44px] items-center text-14 text-ink/90 hover:text-cherry"
                >
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Interactive Wordmark + Doodle Crew */}
        <div className="relative pb-6 pt-16 md:pt-24">
          <div className="flex items-end justify-center gap-1 sm:gap-2 md:gap-4">
            {WORDMARK_LETTERS.map((char, letterIdx) => {
              const crewMembers = DEFAULT_CREW.map((c, idx) => ({
                ...c,
                crewIdx: idx,
              })).filter((c) => c.letter === letterIdx);

              return (
                <div
                  key={`${char}-${letterIdx}`}
                  className="relative flex items-end justify-center"
                >
                  <span
                    aria-hidden={letterIdx > 0}
                    className={`select-none font-serif text-[clamp(2.5rem,11vw,7.5rem)] font-semibold leading-none tracking-tight text-berry ${
                      char === " " ? "w-3 sm:w-6 md:w-10" : ""
                    }`}
                  >
                    {char === " " ? "\u00A0" : char}
                  </span>

                  {crewMembers.map((member) => {
                    const spec = ART[member.kind];
                    const [bw, bh] = spec.box;
                    const widthPx = Math.round(bw * spec.k * 0.72);
                    const heightPx = Math.round(bh * spec.k * 0.72);
                    const isTalking = activeBubble === member.crewIdx;
                    const isHopping = hoppingIdx === member.crewIdx;

                    const seatClass =
                      member.seat === "front"
                        ? "bottom-0 z-20"
                        : member.seat === "top"
                        ? "-top-6 sm:-top-8 md:-top-11 z-20"
                        : "-top-4 sm:-top-6 md:-top-9 z-0";

                    return (
                      <div
                        key={member.name}
                        className={`absolute ${seatClass}`}
                        style={{
                          transform: `translateX(${member.offset * 100}%)`,
                        }}
                      >
                        {isTalking && (
                          <div
                            role="status"
                            className="absolute -top-12 left-1/2 z-30 w-max max-w-[180px] -translate-x-1/2 rounded-card border border-berry/12 bg-blush px-3 py-1.5 text-center text-14 text-berry"
                          >
                            <span className="font-medium">{member.name}:</span>{" "}
                            {member.says}
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => handleCharacterClick(member.crewIdx)}
                          aria-label={`${member.name}: ${member.says}`}
                          className={`group relative flex min-h-[44px] min-w-[44px] items-end justify-center rounded-full focus-visible:ring-2 focus-visible:ring-cherry ${
                            isHopping ? "dcf-hop" : spec.idle ?? ""
                          }`}
                        >
                          <svg
                            viewBox={`0 0 ${bw} ${bh}`}
                            width={widthPx}
                            height={heightPx}
                            fill="none"
                            className="h-auto w-9 sm:w-12 md:w-16"
                            style={{
                              transform: member.flip ? "scaleX(-1)" : undefined,
                            }}
                          >
                            {spec.body(true)}
                            {spec.eyes.map(([ex, ey], eyeIdx) => (
                              <g key={eyeIdx}>
                                {blinking ? (
                                  <line
                                    x1={ex - 3}
                                    y1={ey}
                                    x2={ex + 3}
                                    y2={ey}
                                    stroke={PALETTE.berry}
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                  />
                                ) : (
                                  <>
                                    <circle
                                      cx={ex}
                                      cy={ey}
                                      r="3.2"
                                      fill={PALETTE.canvas}
                                      stroke={PALETTE.berry}
                                      strokeWidth="1.4"
                                    />
                                    <circle
                                      cx={ex + eyeOffset.x}
                                      cy={ey + eyeOffset.y}
                                      r="1.5"
                                      fill={PALETTE.berry}
                                    />
                                  </>
                                )}
                              </g>
                            ))}
                          </svg>
                        </button>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
          <span className="sr-only">LOVE LEO</span>
        </div>

        <div className="border-t border-berry/12 pt-6 text-14 text-ink/75">
          © {new Date().getFullYear()} Love, Leo. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
