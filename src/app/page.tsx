import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CherryIllustration } from "@/components/CherryIllustration";
import { KitchenVideoSection } from "@/components/KitchenVideoSection";
import { ProductRow } from "@/components/ProductRow";
import { ScrollReveal } from "@/components/ScrollReveal";
import { HeroSection7 } from "@/components/ui/hero-section-7";

export const metadata: Metadata = {
  title: "Love, Leo — Small-Batch Homemade Pantry",
  description:
    "A little dream, made with love. Small-batch nut butters and wholesome snacks crafted by hand in our kitchen.",
};

const PANTRY_ITEMS = [
  { name: "Peanut Butter", description: "[confirm]" },
  { name: "Granola", description: "[confirm]" },
  { name: "Date Bites", description: "[confirm]" },
  { name: "Prune Bites", description: "[confirm]" },
  { name: "Chocolate Quinoa Crunch", description: "[confirm]" },
  { name: "Ellunda", description: "[confirm]" },
  { name: "Dark Chocolate Peanut Butter", description: "[confirm]" },
];

export default function HomePage() {
  const pantrySection = (
    <section
      id="pantry"
      className="min-h-[100svh] border-b border-berry/14 bg-canvas pb-16 pt-[72px] md:pb-24 md:pt-[120px]"
    >
      <div className="mx-auto max-w-content px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-[45%_1fr] lg:items-stretch lg:gap-16">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[560px] overflow-hidden rounded-[4px] lg:mx-0 lg:h-full lg:min-w-[380px] lg:max-w-none">
            <Image
              src="/images/placeholder-pantry.jpg"
              alt="Jar of homemade peanut butter with granola, sesame bites, and dates on a wooden table"
              fill
              sizes="(max-width: 1024px) min(100vw - 32px, 560px), 45vw"
              className="object-cover object-[center_40%]"
            />
          </div>

          <div className="text-left">
            <h2 className="font-serif text-28 font-medium uppercase tracking-[0.2em] text-berry md:text-40">
              THE{" "}
              <span className="mx-2 inline-block -rotate-[6deg] font-script text-40 font-bold normal-case tracking-normal text-berry md:text-56">
                love, leo
              </span>{" "}
              PANTRY
            </h2>

            <p className="mt-3 mb-8 max-w-[44ch] text-16 text-ink/75">
              Small-batch nut butters and wholesome snacks, made slowly by hand
              for your everyday table.
            </p>

            <ul>
              {PANTRY_ITEMS.map((item) => (
                <ProductRow
                  key={item.name}
                  name={item.name}
                  description={item.description}
                />
              ))}
            </ul>

            <div className="mt-10 flex items-center justify-between gap-6">
              <svg
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                role="presentation"
                className="hidden h-14 w-14 shrink-0 rotate-[6deg] text-berry/35 md:block"
              >
                <path
                  d="M18 48C22 36 30 25 42 14"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M26 36C20 31 19 23 24 19C29 22 30 30 26 36Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M34 25C39 20 47 21 50 26C44 30 37 29 34 25Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <div className="flex flex-1 justify-center">
                <CherryIllustration variant="full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <>
      <ScrollReveal hero={<HeroSection7 />} nextSection={pantrySection} />

      <KitchenVideoSection />

      {/* Values bar */}
      <section className="border-b border-berry/12 bg-canvas py-10 md:py-12">
        <div className="mx-auto flex max-w-content flex-col gap-8 px-6 md:flex-row md:items-center md:justify-between">
          <h2 className="font-serif text-28 font-medium text-berry md:text-40">
            Homemade. Wholesome.
          </h2>

          <ul className="grid grid-cols-3 gap-4 border-t border-berry/12 pt-6 md:gap-10 md:border-l md:border-t-0 md:pl-12 md:pt-0">
            <li className="flex flex-col items-center gap-2 text-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6 text-berry"
                aria-hidden="true"
              >
                <path
                  d="M6 18C6 11 11 6 19 5C18 13 13 18 6 18Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M6 18L13 11"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <span className="text-14 font-medium text-ink">
                Small batches
              </span>
            </li>

            <li className="flex flex-col items-center gap-2 text-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6 text-berry"
                aria-hidden="true"
              >
                <path
                  d="M5 12H19C19 15.866 15.866 19 12 19C8.13401 19 5 15.866 5 12Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 8.5C9.8 7 11 6 12 6C13 6 14.2 7 15 8.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <span className="text-14 font-medium text-ink">
                Simple ingredients
              </span>
            </li>

            <li className="flex flex-col items-center gap-2 text-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6 text-berry"
                aria-hidden="true"
              >
                <path
                  d="M12 10.5C12 10.5 14.5 8.2 14.5 6.5C14.5 5.4 13.6 4.5 12.5 4.5C11.7 4.5 11.1 5 12 6C12.9 5 12.3 4.5 11.5 4.5C10.4 4.5 9.5 5.4 9.5 6.5C9.5 8.2 12 10.5 12 10.5Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                <path
                  d="M4 15.5H11.5L15 13.5C15.8 13.1 16.7 13.4 17.1 14.1C17.4 14.7 17.2 15.5 16.6 15.9L12.5 18.5H6L4 17.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-14 font-medium text-ink">Made by hand</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Story teaser */}
      <section className="bg-canvas">
        <div className="mx-auto grid max-w-content md:grid-cols-12 md:items-stretch">
          <div className="flex flex-col justify-center space-y-6 px-6 py-16 md:col-span-6 md:py-24 md:pr-12">
            <h2 className="font-serif text-28 font-medium text-berry md:text-40">
              From my kitchen to yours.
            </h2>
            <p className="max-w-lg text-16 text-ink/90 md:text-17">
              Love, Leo began as a quiet wish to eat cleaner and spend more
              unhurried hours in the kitchen. What started with cooking for
              friends and family grew into a pantry built on simple ingredients
              and slow, nourished living.
            </p>
            <div className="flex items-center gap-8">
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center gap-2 font-serif text-17 font-medium text-berry underline decoration-berry/40 underline-offset-4 transition-colors hover:text-cherry hover:decoration-cherry"
              >
                <span>Read the full story</span>
                <span aria-hidden="true">→</span>
              </Link>

              <svg
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                role="presentation"
                className="hidden h-14 w-14 shrink-0 text-berry/35 sm:block"
              >
                <path
                  d="M22 14H42"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M20 19H44V44C44 48 41 51 37 51H27C23 51 20 48 20 44V19Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M24 27C29 28 35 27 40 28"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          <div className="relative aspect-[4/5] w-full max-h-[640px] overflow-hidden rounded-[4px] md:col-span-6">
            <Image
              src="/images/placeholder-story.jpg"
              alt="Ceramic bowl of homemade date bites rolled with chopped nuts alongside dates, almonds, and cashews"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>
    </>
  );
}
