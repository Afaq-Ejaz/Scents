import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProductCard, type PublicProduct } from "@/features/products";

export function FeaturedPerfumes({ products }: { products: PublicProduct[] }) {
  return (
    <section id="featured" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <h2 className="text-4xl md:text-5xl">Start with these</h2>
      <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
      <Button asChild variant="outline" className="mt-12">
        <Link href="/shop">See all perfumes</Link>
      </Button>
    </section>
  );
}
