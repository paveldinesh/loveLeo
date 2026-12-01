import Image from "next/image";
import { Button } from "@/components/Button";
import { HeroBackground } from "@/components/HeroBackground";
import { Logo } from "@/components/Logo";

const FLOATING_ITEMS = [
  {
    id: "almond-top-left",
    src: "/images/floating/item-1.svg",
    alt: "A roasted almond",
    position: "top-8 left-4 md:top-14 md:left-10",
    size: "w-14 h-8 md:w-24 md:h-12",
    rotate: "-rotate-12",
    duration: "7.2s",
    delay: "0s",
  },
  {
    id: "date-top-right",
    src: "/images/floating/date-1.svg",
    alt: "A Medjool date",
    position: "top-10 right-5 md:top-16 md:right-12",
    size: "w-11 h-11 md:w-20 md:h-20",
    rotate: "rotate-6",
    duration: "8.4s",
    delay: "-2.1s",
  },
  {
    id: "peanut-bottom-left",
    src: "/images/floating/item-2.svg",
    alt: "A roasted peanut",
    position: "bottom-6 left-4 md:bottom-12 md:left-12",
    size: "w-14 h-10 md:w-24 md:h-16",
    rotate: "rotate-12",
    duration: "7.8s",
    delay: "-3.6s",
  },
  {
    id: "almond-bottom-right",
    src: "/images/floating/item-4.svg",
    alt: "",
    position: "bottom-8 right-5 md:bottom-14 md:right-14",
    size: "w-14 h-8 md:w-24 md:h-14",
    rotate: "-rotate-6",
    duration: "8.9s",
    delay: "-1.4s",
  },
  {
    id: "date-mid-right",
    src: "/images/floating/date-1.svg",
    alt: "",
    position:
      "bottom-4 left-1/2 -translate-x-1/2 lg:bottom-auto lg:left-auto lg:translate-x-0 lg:top-1/2 lg:-translate-y-1/2 lg:right-10",
    size: "w-10 h-10 md:w-16 md:h-16",
    rotate: "rotate-3",
    duration: "7.5s",
    delay: "-4.5s",
  },
];

export function HeroSection7() {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden border-b border-berry/12 bg-blush">
      {/* Background photo + blush overlay at z-0 */}
      <div aria-hidden="true" className="absolute inset-0 z-0">
        <HeroBackground />
        <div className="absolute inset-0 bg-blush/75 md:bg-blush/60" />
      </div>

      {/* Top-right corner hairline arc on desktop only */}
      <svg
        viewBox="0 0 420 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 z-10 hidden h-[280px] w-[420px] text-berry opacity-12 md:block"
      >
        <path
          d="M120 0C180 140 290 220 420 250"
          stroke="currentColor"
          strokeWidth="1.25"
        />
      </svg>

      {/* Floating images layer — sibling of background photo at z-10 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 mx-auto max-w-content"
      >
        {FLOATING_ITEMS.map((item) => (
          <div
            key={item.id}
            className={`pointer-events-none absolute ${item.position} ${item.rotate}`}
          >
            <div
              className={`animate-drift relative ${item.size}`}
              style={{
                animationDuration: item.duration,
                animationDelay: item.delay,
              }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 64px, 96px"
                className="pointer-events-none object-contain"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Centered text layer at z-20 */}
      <div className="relative z-20 mx-auto w-full max-w-[640px] px-6 py-28 text-center md:py-32">
        <div className="flex flex-col items-center space-y-6">
          <Logo size="lg" />

          <h1 className="font-serif text-40 font-medium text-berry [text-wrap:balance] md:text-56">
            A little dream,
            <br />
            made with{" "}
            <em className="relative inline-block italic font-normal">
              love.
              <svg
                viewBox="0 0 120 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full text-cherry"
              >
                <path
                  d="M3 8.5C34 3.5 82 3 117 7.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </em>
          </h1>

          <p className="max-w-[40ch] text-16 text-ink md:text-17">
            Small-batch nut butters and wholesome snacks, made slowly by hand in
            our home kitchen.
          </p>

          <div className="pt-2">
            <Button href="#pantry" variant="primary">
              Shop the pantry
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
