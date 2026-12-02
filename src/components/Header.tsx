"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isAbout = pathname === "/about";
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    requestAnimationFrame(() => {
      menuButtonRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!menuOpen) return;
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const showSolidHeader = !isHome || scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 h-[68px] transition-colors duration-200 md:h-[84px] ${
        showSolidHeader
          ? "border-b border-berry/14 bg-canvas"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-full max-w-content items-center justify-between gap-6 px-4 md:px-6">
        <Link
          href="/"
          aria-current={isHome ? "page" : undefined}
          className="relative inline-flex h-[32px] shrink-0 items-center transition-transform duration-200 after:absolute after:-inset-y-1.5 after:inset-x-0 hover:-rotate-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry focus-visible:ring-offset-[3px] focus-visible:ring-offset-canvas motion-reduce:transition-none motion-reduce:hover:rotate-0 md:h-[40px]"
          aria-label="Love, Leo home"
        >
          <Logo size="sm" />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main"
          className="hidden items-center gap-[28px] md:flex"
        >
          <Link
            href="/#pantry"
            className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-berry decoration-cherry decoration-2 underline-offset-4 hover:underline focus-visible:underline"
          >
            Pantry
          </Link>
          <Link
            href="/about"
            aria-current={isAbout ? "page" : undefined}
            className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-berry decoration-cherry decoration-2 underline-offset-4 hover:underline focus-visible:underline"
          >
            Our story
          </Link>
          <Link
            href="/#pantry"
            className="relative inline-flex h-9 items-center justify-center rounded-full bg-berry px-4 text-[15px] font-medium text-canvas decoration-cherry decoration-2 underline-offset-4 transition-colors after:absolute after:-inset-y-1 after:inset-x-0 hover:bg-cherry hover:underline focus-visible:underline"
          >
            Shop
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-berry md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-sheet"
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-6 w-6"
            aria-hidden="true"
          >
            <path
              d="M4 8H20M4 16H20"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Full-height mobile sheet on canvas */}
      {menuOpen && (
        <div
          id="mobile-nav-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50 flex flex-col bg-canvas md:hidden"
        >
          <div className="flex h-[68px] items-center justify-between border-b border-berry/14 px-4">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="relative inline-flex h-[32px] items-center after:absolute after:-inset-y-1.5 after:inset-x-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry focus-visible:ring-offset-[3px] focus-visible:ring-offset-canvas"
              aria-label="Love, Leo home"
            >
              <Logo size="sm" />
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-berry"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6"
                aria-hidden="true"
              >
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <nav
            aria-label="Main"
            className="flex flex-1 flex-col justify-center gap-6 px-6"
          >
            <Link
              href="/#pantry"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[44px] items-center font-serif text-28 text-berry decoration-cherry decoration-2 underline-offset-4 hover:underline focus-visible:underline"
            >
              Pantry
            </Link>
            <Link
              href="/about"
              aria-current={isAbout ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[44px] items-center font-serif text-28 text-berry decoration-cherry decoration-2 underline-offset-4 hover:underline focus-visible:underline"
            >
              Our story
            </Link>
            <Link
              href="/#pantry"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[44px] items-center font-serif text-28 text-berry decoration-cherry decoration-2 underline-offset-4 hover:underline focus-visible:underline"
            >
              Shop
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
