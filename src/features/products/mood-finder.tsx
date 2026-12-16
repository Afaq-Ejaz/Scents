"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { moods } from "./moods";
import { ProductCard } from "./product-card";
import type { Mood, PublicProduct } from "./types";

export function MoodFinder({ products }: { products: PublicProduct[] }) {
  const [selected, setSelected] = useState<Mood>("confident");
  const mood = moods.find((item) => item.id === selected) ?? moods[0];
  const matches = products.filter((product) => product.moods.includes(selected));

  return (
    // reducedMotion="user" turns movement off for people who ask their phone for that
    <MotionConfig reducedMotion="user">
      <section
        id="mood"
        aria-labelledby="mood-title"
        className="relative isolate overflow-hidden"
      >
        {/* One glow per mood, stacked. Fading opacity is much cheaper for phones
            than repainting a changing gradient. */}
        {moods.map(({ id, glow }) => (
          <div
            key={id}
            aria-hidden="true"
            className={cn(
              "absolute inset-0 -z-10 transition-opacity duration-1000",
              id === selected ? "opacity-100" : "opacity-0",
            )}
            style={{
              background: `linear-gradient(to bottom, var(--background), ${glow} 35%, ${glow} 60%, var(--background))`,
            }}
          />
        ))}

        <div className="mx-auto max-w-6xl px-5 py-24 md:py-36">
          <h2 id="mood-title" className="text-4xl md:text-5xl">
            How do you want to feel?
          </h2>

          <div
            role="group"
            aria-labelledby="mood-title"
            className="mt-8 flex flex-wrap gap-2.5"
          >
            {moods.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={id === selected}
                onClick={() => setSelected(id)}
                className={cn(
                  "h-11 cursor-pointer rounded-full border px-5 transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/60",
                  id === selected
                    ? "border-foreground bg-foreground text-background"
                    : "border-foreground/40 hover:border-foreground",
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <div
            aria-live="polite"
            className="mt-12 grid items-start gap-8 md:mt-16 md:grid-cols-[2fr_3fr] md:gap-16"
          >
            <p className="font-heading text-3xl leading-snug text-balance md:min-h-40 md:text-4xl md:leading-snug">
              {mood.line}
            </p>
            {/* The minimum height fits 3 perfumes, so the page doesn't jump between moods */}
            <ul className="flex min-h-[31rem] flex-col gap-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {matches.map((product, index) => (
                  <motion.li
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: index * 0.07 } }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  >
                    <ProductCard product={product} layout="row" />
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
