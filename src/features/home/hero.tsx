import { Button } from "@/components/ui/button";
import type { PublicProduct } from "@/features/products";
import { SprayBottle } from "./spray-bottle";

export function Hero({ products }: { products: PublicProduct[] }) {
  return (
    <section className="overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-10 pb-16 md:min-h-[calc(100svh-5rem)] md:grid-cols-2 md:py-12">
        <div>
          <h1 className="text-[2.75rem] leading-[1.08] md:text-6xl lg:text-7xl">
            Feel it before you smell it.
          </h1>
          <p className="mt-5 max-w-md text-lg text-pretty text-muted-foreground">
            You can&apos;t smell perfume through a screen. So spray the bottle, pick a
            mood, and let the scent come to you.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="#mood">Find your scent</a>
            </Button>
            <Button asChild size="lg" variant="ghost" className="px-4">
              <a href="#featured">See perfumes</a>
            </Button>
          </div>
        </div>
        <SprayBottle products={products} />
      </div>
    </section>
  );
}
