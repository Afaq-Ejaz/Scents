import { seedProducts } from "./seed";
import type { Product, PublicProduct } from "./types";

// Pages only ever get perfumes through these functions. When a database arrives,
// we change what happens in here and the pages stay the same. They are async
// already because a database call will be.

function toPublic(product: Product): PublicProduct {
  const { discountPercent, ...publicProduct } = product;
  void discountPercent; // left out on purpose, see PublicProduct
  return publicProduct;
}

export async function getProducts(): Promise<PublicProduct[]> {
  return seedProducts.map(toPublic);
}

export async function getFeaturedProducts(): Promise<PublicProduct[]> {
  return seedProducts.filter((product) => product.isFeatured).map(toPublic);
}

export async function getProductBySlug(slug: string): Promise<PublicProduct | undefined> {
  const product = seedProducts.find((item) => item.slug === slug);
  return product && toPublic(product);
}
