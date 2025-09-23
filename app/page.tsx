import FeaturedProducts from "@/components/featured-products";
import Hero from "@/components/hero";

export default async function Home() {
  return (
    <div>
      <Hero />
      <FeaturedProducts />
    </div>
  );
}
