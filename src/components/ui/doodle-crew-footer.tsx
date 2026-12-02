import Link from "next/link";
import { Button } from "@/components/Button";

const PANTRY_LINKS = [
  "Peanut Butter",
  "Granola",
  "Date Bites",
  "Prune Bites",
  "Chocolate Quinoa Crunch",
  "Ellunda",
  "Dark Chocolate Peanut Butter",
];

export function DoodleCrewFooter() {
  return (
    <footer className="border-t border-berry/12 bg-canvas text-ink">
      <div className="mx-auto max-w-content px-6 pb-8 pt-16 md:pt-20">
        {/* Top brand tagline + actions */}
        <div className="flex flex-col gap-6 border-b border-berry/12 pb-10 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md font-serif text-20 text-berry md:text-28">
            Join me on this journey towards slow and nourished living.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <Button href="/#pantry" variant="primary">
                Shop the pantry
              </Button>
              <Button href="/about" variant="secondary">
                Read our story
              </Button>
            </div>

            <svg
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              role="presentation"
              className="hidden h-10 w-10 shrink-0 text-berry/35 sm:block"
            >
              <path
                d="M20 6C14 13 10 20 10 26C10 31.5 14.5 34 20 34C25.5 34 30 31.5 30 26C30 20 26 13 20 6Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M20 19C19.5 23 20 26 20.5 29"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Navigation columns */}
        <div className="grid gap-10 py-10 sm:grid-cols-2 md:grid-cols-4">
          <div className="space-y-2">
            <p className="font-serif text-20 font-medium text-berry">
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
                  href="https://www.instagram.com/loveleo_byleonalishoy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Love, Leo on Instagram"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md text-14 text-ink decoration-cherry decoration-wavy underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry focus-visible:ring-offset-[3px] focus-visible:ring-offset-canvas"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-4 w-4 shrink-0 text-ink"
                    aria-hidden="true"
                  >
                    <rect
                      x="3"
                      y="3"
                      width="14"
                      height="14"
                      rx="4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="10"
                      cy="10"
                      r="3.25"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <circle cx="14.2" cy="5.8" r="0.9" fill="currentColor" />
                  </svg>
                  <span>Instagram</span>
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

        <div className="border-t border-berry/12 pt-6 text-14 text-ink/75">
          © {new Date().getFullYear()} Love, Leo. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
