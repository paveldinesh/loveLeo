import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Letter } from "@/components/Letter";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "How Love, Leo grew out of a desire for wholesome, mindful eating and cooking for friends and family.",
};

const LETTER_BODY =
  "grew out of my own desire to get healthier and eat cleaner. The more time I spent in the kitchen, the more I fell in love with the idea of wholesome, mindful eating. I've always loved cooking for friends and family and sharing the joys of good food. And now I'd love to share a taste of that goodness with you. Join me on this journey towards slow and nourished living.";

const VALUES = [
  {
    title: "Made by hand",
    sentence:
      "Every jar and batch is mixed, roasted, and packed in our own kitchen without shortcuts.",
  },
  {
    title: "Simple, honest ingredients",
    sentence:
      "We reach for whole nuts, seeds, fruit, and real pantry staples you can recognize at a glance.",
  },
  {
    title: "Enough, not excess",
    sentence:
      "Small batches made to be savored slowly, with nothing added that doesn't belong.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* 1. Script heading "Our story" with founder photo */}
      <section className="border-b border-berry/12 bg-blush py-16 md:py-24">
        <div className="mx-auto grid max-w-content gap-12 px-6 md:grid-cols-12 md:items-center">
          <div className="space-y-4 md:col-span-6">
            <p className="text-14 font-medium uppercase tracking-[0.12em] text-berry/80">
              ABOUT LOVE, LEO
            </p>
            <h1 className="font-script text-56 font-bold text-berry">
              Our story
            </h1>
            <p className="max-w-md text-16 text-ink/90 md:text-20">
              A note from the kitchen on why we started, and what guides every
              batch we make.
            </p>
          </div>

          <div className="md:col-span-6">
            <div className="overflow-hidden rounded-card border border-berry/12 bg-canvas">
              <Image
                src="/images/placeholder-founder.jpg"
                alt="The founder of Love, Leo in the kitchen"
                width={880}
                height={1040}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Letter on ruled-notebook texture */}
      <section className="bg-canvas py-16 md:py-24">
        <div className="mx-auto max-w-content px-6">
          <div className="mx-auto max-w-2xl">
            <h2 className="mb-8 font-serif text-28 font-medium text-berry md:text-40">
              A little dream, made with love.
            </h2>
            <Letter
              openingBrand="Love, Leo"
              body={LETTER_BODY}
              signature="Love, Leo"
            />
          </div>
        </div>
      </section>

      {/* 3. Three values in serif */}
      <section className="border-t border-berry/12 bg-canvas py-16 md:py-24">
        <div className="mx-auto max-w-content px-6">
          <div className="grid gap-10 md:grid-cols-3">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="border-t border-berry/12 pt-6"
              >
                <h2 className="font-serif text-28 font-medium text-berry">
                  {value.title}
                </h2>
                <p className="mt-3 text-16 text-ink/90">{value.sentence}</p>
              </div>
            ))}
          </div>

          {/* 4. Closing link */}
          <div className="mt-16 border-t border-berry/12 pt-10">
            <Link
              href="/#pantry"
              className="inline-flex min-h-[44px] items-center font-serif text-20 text-berry underline decoration-berry/30 underline-offset-4 transition-colors hover:text-cherry hover:decoration-cherry"
            >
              Come find us in the pantry.
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
