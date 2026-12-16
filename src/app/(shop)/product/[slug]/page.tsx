import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ComingSoon } from "@/components/layout/coming-soon";
import { getProductBySlug, getProducts } from "@/features/products";

type ProductPageProps = PageProps<"/product/[slug]">;

// Builds one page per perfume ahead of time, so they open instantly.
export async function generateStaticParams() {
  const products = await getProducts();
  return products.map(({ slug }) => ({ slug }));
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<div className="min-h-[60svh]" />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: Pick<ProductPageProps, "params">) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  return <ComingSoon title={product.name} />;
}
