"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export interface DoodlePlacement {
  src: string;
  className: string;
  sizeClass: string;
}

interface ScatteredDoodle {
  src: string;
  top: string;
  left: string;
  sizePx: number;
  rotateDeg: number;
  opacity: number;
}

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

// Organic scatter bands that avoid straight margin lines while staying clear of dense center copy
const SCATTER_POCKETS = [
  { top: [4, 14], left: [3, 16] },
  { top: [3, 13], left: [24, 42] },
  { top: [4, 15], left: [56, 72] },
  { top: [5, 16], left: [78, 93] },
  { top: [24, 42], left: [2, 10] },
  { top: [26, 46], left: [86, 95] },
  { top: [50, 66], left: [3, 12] },
  { top: [52, 68], left: [85, 94] },
  { top: [72, 86], left: [6, 22] },
  { top: [74, 88], left: [36, 52] },
  { top: [76, 90], left: [62, 78] },
  { top: [78, 92], left: [84, 94] },
];

export function SectionDoodles({ items }: { items: DoodlePlacement[] }) {
  const [scattered, setScattered] = useState<ScatteredDoodle[] | null>(null);

  useEffect(() => {
    const shuffledPockets = [...SCATTER_POCKETS].sort(
      () => Math.random() - 0.5
    );

    const next = items.map((item, idx) => {
      const pocket = shuffledPockets[idx % shuffledPockets.length];
      return {
        src: item.src,
        top: `${rand(pocket.top[0], pocket.top[1]).toFixed(1)}%`,
        left: `${rand(pocket.left[0], pocket.left[1]).toFixed(1)}%`,
        sizePx: Math.round(rand(26, 52)),
        rotateDeg: Math.round(rand(-24, 24)),
        opacity: Number(rand(0.1, 0.16).toFixed(2)),
      };
    });

    setScattered(next);
  }, [items]);

  if (!scattered) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {scattered.map((doodle, idx) => (
        <div
          key={`${doodle.src}-${idx}`}
          className="absolute mix-blend-multiply"
          style={{
            top: doodle.top,
            left: doodle.left,
            width: `${doodle.sizePx}px`,
            height: `${doodle.sizePx}px`,
            opacity: doodle.opacity,
            transform: `rotate(${doodle.rotateDeg}deg)`,
          }}
        >
          <Image
            src={doodle.src}
            alt=""
            fill
            sizes="52px"
            className="object-contain"
          />
        </div>
      ))}
    </div>
  );
}
