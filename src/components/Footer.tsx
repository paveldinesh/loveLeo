import Link from "next/link";
import { CherryIllustration } from "./CherryIllustration";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-berry/12 bg-blush">
      <div className="mx-auto max-w-content px-6 py-12 md:py-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <Logo size="sm" />
            <div className="flex items-center gap-4 border-berry/12 sm:border-l sm:pl-6">
              <CherryIllustration variant="motif" className="shrink-0" />
              <p className="max-w-xs text-14 text-ink/85">
                Small-batch homemade pantry goods, crafted slowly in our
                kitchen.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              href="/#pantry"
              className="inline-flex min-h-[44px] items-center text-14 font-medium text-berry hover:text-cherry"
            >
              Pantry
            </Link>
            <Link
              href="/about"
              className="inline-flex min-h-[44px] items-center text-14 font-medium text-berry hover:text-cherry"
            >
              Our story
            </Link>
            <a
              href="mailto:hello@loveleo.example"
              className="inline-flex min-h-[44px] items-center text-14 font-medium text-berry hover:text-cherry"
            >
              hello@loveleo.example
            </a>
            <div className="flex items-center gap-1">
              <a
                href="https://instagram.com/loveleo.pantry"
                target="_blank"
                rel="noreferrer"
                aria-label="Love, Leo on Instagram"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-berry hover:text-cherry"
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-4 w-4"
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
              </a>
              <a
                href="https://facebook.com/loveleo.pantry"
                target="_blank"
                rel="noreferrer"
                aria-label="Love, Leo on Facebook"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-berry hover:text-cherry"
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <rect
                    x="3"
                    y="3"
                    width="14"
                    height="14"
                    rx="3"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M11.5 17V10.5H13.5L13.8 8.2H11.5V6.9C11.5 6.2 11.7 5.8 12.6 5.8H13.9V3.7C13.6 3.7 12.9 3.6 12.1 3.6C10.3 3.6 9.2 4.7 9.2 6.6V8.2H7.2V10.5H9.2V17"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-berry/12 pt-6 text-14 text-ink/75">
          © {new Date().getFullYear()} Love, Leo. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
