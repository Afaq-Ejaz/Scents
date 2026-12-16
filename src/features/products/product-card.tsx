import Link from "next/link";
import { formatPrice } from "@/lib/format-price";
import { cn } from "@/lib/utils";
import { Bottle } from "./bottle";
import type { PublicProduct } from "./types";

interface ProductCardProps {
  product: PublicProduct;
  /** "row" puts the bottle beside the text, which suits short lists on phones */
  layout?: "stacked" | "row";
}

export function ProductCard({ product, layout = "stacked" }: ProductCardProps) {
  const { name, slug, pricePkr, sizeMl, topNotes, heartNotes, placeholder } = product;
  const isRow = layout === "row";

  return (
    <Link
      href={`/product/${slug}`}
      className={cn(
        "group h-full rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/60",
        isRow ? "flex items-center gap-5 bg-background/45 p-4" : "flex flex-col",
      )}
    >
      <div
        className={cn(
          "shrink-0 overflow-hidden rounded-lg",
          isRow ? "w-24 px-3 py-2" : "px-[18%] pt-8 pb-6",
        )}
        // The perfume's own colour glows behind its bottle
        style={{
          background: `radial-gradient(circle at 50% 65%, ${placeholder.deep}b0, ${placeholder.deep}30 75%)`,
        }}
      >
        <Bottle
          product={product}
          className="w-full transition-transform duration-500 ease-out motion-safe:group-hover:-translate-y-1.5 motion-safe:group-hover:-rotate-2"
        />
      </div>
      <div className={cn("min-w-0", !isRow && "pt-4")}>
        <h3 className="text-xl leading-tight">{name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {topNotes[0]}, {heartNotes[0].toLowerCase()}
        </p>
        <p className="mt-2">
          {formatPrice(pricePkr)}{" "}
          <span className="text-sm whitespace-nowrap text-muted-foreground">
            {sizeMl} ml
          </span>
        </p>
      </div>
    </Link>
  );
}
