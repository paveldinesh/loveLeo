import { Button } from "@/components/Button";
import { HeroBackground } from "@/components/HeroBackground";

export function HeroSection7() {
  return (
    <section className="relative flex h-[90vh] min-h-[560px] items-center justify-center overflow-hidden border-b border-berry/12 bg-blush pt-[68px] md:pt-[84px]">
      {/* Background photo + blush overlay (75% mobile, 55% desktop) */}
      <div aria-hidden="true" className="absolute inset-0 z-0">
        <HeroBackground />
        <div className="absolute inset-0 bg-blush/75 md:bg-blush/55" />
      </div>

      {/* Centered content — moved up 4vh on desktop (6vh top padding) */}
      <div className="relative z-10 mx-auto w-full max-w-[640px] px-6 py-28 text-center md:pb-20 md:pt-[6vh]">
        <div className="animate-fade-up flex flex-col items-center space-y-6">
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

          <div className="relative pt-2">
            <Button href="#pantry" variant="primary">
              Shop the pantry
            </Button>

            {/* Hand-drawn note + shortened arrow (8px right of label, ending below header) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-full top-1/2 ml-4 hidden -translate-y-[76%] items-end gap-2 sm:flex"
            >
              <span className="mb-1 -rotate-[4deg] whitespace-nowrap font-script text-20 text-berry">
                our story
              </span>
              <svg
                viewBox="0 0 84 72"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-14 w-16 text-berry md:h-16 md:w-20"
              >
                <path
                  d="M4 66C32 60 58 38 74 8M74 8L63 12M74 8L74 20"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-arrow-draw"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
