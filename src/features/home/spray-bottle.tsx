"use client";

import { useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { Bottle, type PublicProduct } from "@/features/products";

// Where each droplet flies to, in pixels from the nozzle. Fixed numbers instead of
// random ones, so the server and the browser always draw the same thing.
const droplets = Array.from({ length: 18 }, (_, i) => {
  const angle = ((-32 + ((i * 37) % 64)) * Math.PI) / 180;
  const distance = 70 + ((i * 53) % 110);
  return {
    x: -Math.cos(angle) * distance,
    y: Math.sin(angle) * distance - 12,
    size: 3 + (i % 4),
  };
});

/** The hero bottle. Every press sprays it and moves on to the next perfume. */
export function SprayBottle({ products }: { products: PublicProduct[] }) {
  const [sprays, setSprays] = useState(0);
  const product = products[sprays % products.length];
  const { light } = product.placeholder;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate mx-auto flex w-full max-w-md flex-col items-center">
        {/* Slow drifting mist in the perfume's colour */}
        <div aria-hidden="true" className="absolute -inset-x-10 -top-10 bottom-0 -z-10">
          {products.map(({ id, placeholder }) => (
            <div
              key={id}
              className="absolute inset-0 transition-opacity duration-1000"
              style={{ opacity: id === product.id ? 1 : 0 }}
            >
              <div
                className="absolute inset-0 motion-safe:animate-mist"
                style={{
                  background: `radial-gradient(closest-side, ${placeholder.deep}, transparent)`,
                }}
              />
              <div
                className="absolute inset-x-0 top-1/4 h-2/3 opacity-45 [animation-delay:-9s] [animation-direction:alternate-reverse] motion-safe:animate-mist"
                style={{
                  background: `radial-gradient(closest-side, ${placeholder.light}, transparent)`,
                }}
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setSprays(sprays + 1)}
          aria-label="Spray the next perfume"
          className="relative w-52 cursor-pointer rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/60 md:w-72"
        >
          {/* A new key on each spray replays the little push-down */}
          <motion.div
            key={`bottle-${sprays}`}
            initial={sprays === 0 ? false : { y: 0, scaleY: 1 }}
            animate={sprays === 0 ? undefined : { y: [0, 7, 0], scaleY: [1, 0.985, 1] }}
            transition={{ duration: 0.35 }}
          >
            <Bottle product={product} open className="w-full" />
          </motion.div>

          {sprays > 0 && (
            <span
              key={`mist-${sprays}`}
              aria-hidden="true"
              className="absolute top-[20%] left-[44%]"
            >
              <motion.span
                className="absolute -top-20 -left-52 size-52"
                style={{
                  background: `radial-gradient(closest-side, ${light}, transparent)`,
                }}
                initial={{ opacity: 0.7, scale: 0.2, x: 90 }}
                animate={{ opacity: 0, scale: 1.5, x: -10 }}
                transition={{ duration: 1.6, ease: "easeOut" }}
              />
              {droplets.map(({ x, y, size }, i) => (
                <motion.span
                  key={i}
                  className="absolute rounded-full"
                  style={{ width: size, height: size, background: light }}
                  initial={{ x: 0, y: 0, opacity: 1 }}
                  animate={{ x, y: y + 22, opacity: 0 }}
                  transition={{ duration: 0.8 + (i % 5) * 0.12, ease: "easeOut" }}
                />
              ))}
            </span>
          )}
        </button>

        <div aria-live="polite" className="mt-5 min-h-16 text-center">
          <p className="font-heading text-2xl">{product.name}</p>
          <p className="mt-1 text-sm text-foreground/85">
            {sprays === 0
              ? "Tap the bottle to spray"
              : [product.topNotes[0], product.heartNotes[0], product.baseNotes[0]].join(
                  ", ",
                )}
          </p>
        </div>
      </div>
    </MotionConfig>
  );
}
