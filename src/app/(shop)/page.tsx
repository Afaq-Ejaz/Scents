import { BrandStory, FeaturedPerfumes, Hero, LuckSection } from "@/features/home";
import { MoodFinder, getFeaturedProducts, getProducts } from "@/features/products";

export default async function HomePage() {
  const [products, featured] = await Promise.all([getProducts(), getFeaturedProducts()]);

  return (
    <>
      <Hero products={products} />
      <MoodFinder products={products} />
      <FeaturedPerfumes products={featured} />
      <LuckSection />
      <BrandStory />
    </>
  );
}
