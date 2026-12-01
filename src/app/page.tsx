import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductRow } from "@/components/ProductRow";
import { ScrollReveal } from "@/components/ScrollReveal";
import { HeroSection7 } from "@/components/ui/hero-section-7";

export const metadata: Metadata = {
  title: "Love, Leo — Small-Batch Homemade Pantry",
  description:
    "A little dream, made with love. Small-batch nut butters and wholesome snacks crafted by hand in our kitchen.",
};

const PANTRY_ITEMS = [
  {
    name: "Peanut Butter",
    description:
      "Roasted peanuts, stone-ground in small batches with a pinch of sea salt.",
  },
  {
    name: "Granola",
    description:
      "Toasted oats, seeds, and nuts lightly sweetened for slow mornings.",
  },
  {
    name: "Date Bites",
    description:
      "Soft Medjool dates rolled with toasted nuts and warm kitchen spices.",
  },
  {
    name: "Prune Bites",
    description:
      "Rich, chewy prunes blended with whole seeds and dark cocoa.",
  },
  {
    name: "Chocolate Quinoa Crunch",
    description:
      "Crisp puffed quinoa folded into smooth dark chocolate.",
  },
  {
    name: "Ellunda",
    description:
      "Traditional sesame and jaggery bites, toasted and pressed by hand.",
  },
  {
    name: "Dark Chocolate Peanut Butter",
    description:
      "Creamy roasted peanut butter swirled with deep dark chocolate.",
  },
];

export default function HomePage() {
  const pantrySection = (
    <section
      id="pantry"
      className="min-h-[100svh] border-b border-berry/12 bg-canvas"
    >
      <div className="mx-auto grid min-h-[100svh] max-w-content md:grid-cols-12">
        <div className="relative min-h-[260px] md:col-span-5 md:min-h-full">
          <Image
            src="/images/placeholder-pantry.jpg"
            alt="Jar of homemade peanut butter with granola, sesame bites, and dates on a wooden table"
            fill
            sizes="(max-width: 768px) 100vw, 42vw"
            className="object-cover object-center"
          />
        </div>

        <div className="flex flex-col justify-center px-6 py-10 md:col-span-7 md:px-12 md:py-12">
          <div className="mb-6 space-y-1.5">
            <h2 className="font-serif text-28 font-medium text-berry md:text-40">
              From the pantry
            </h2>
            <p className="max-w-lg text-16 text-ink/85">
              Everything we make in small batches—honest food meant to be
              shared at the table.
            </p>
          </div>

          <div>
            {PANTRY_ITEMS.map((product) => (
              <ProductRow
                key={product.name}
                name={product.name}
                description={product.description}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <>
      <ScrollReveal hero={<HeroSection7 />} nextSection={pantrySection} />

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
            <div>
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center gap-2 font-serif text-17 font-medium text-berry underline decoration-berry/40 underline-offset-4 transition-colors hover:text-cherry hover:decoration-cherry"
              >
                <span>Read the full story</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="relative min-h-[320px] md:col-span-6 md:min-h-[420px]">
            <Image
              src="/images/placeholder-story.jpg"
              alt="Ceramic bowl of homemade date bites rolled with chopped nuts alongside dates, almonds, and cashews"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
