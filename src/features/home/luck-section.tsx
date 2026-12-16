import { PlinkoTeaser } from "@/features/try-your-luck";

export function LuckSection() {
  return (
    <section className="bg-card">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:gap-16 md:py-28">
        <div>
          <h2 className="text-4xl md:text-5xl">Try your luck</h2>
          <p className="mt-5 max-w-md text-lg text-pretty text-muted-foreground">
            Our perfumes hide a discount of up to 25%. Soon you&apos;ll drop a ball on a
            perfume&apos;s page to find out what it&apos;s hiding.
          </p>
          <p className="mt-4 max-w-md text-muted-foreground">
            This board is just for practice, so it won&apos;t change any prices.
          </p>
        </div>
        <PlinkoTeaser />
      </div>
    </section>
  );
}
