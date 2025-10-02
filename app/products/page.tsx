import { getAllProducts } from "@/actions/products.actions";
import WishListButton from "@/components/wishlist-button";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const ProductsPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const params = await searchParams;
  const { search } = params;
  const { data: products } = await getAllProducts(search as string);

  return (
    <section className="py-12 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Products</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our most popular and trending products. All carefully
            selected to bring you the best quality and style.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products?.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <div className="h-60 w-full relative">
                  <Link href={`/products/${product.id}`}>
                    <Image
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      fill
                      priority
                    />
                  </Link>

                  <WishListButton product={product} />
                  <div
                    className="absolute bottom-3 inset-x-3 flex justify-between
                  items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <p className="text-white bg-black p-2 rounded-2xl font-bold">
                      {product.price}$
                    </p>
                    <button className="flex items-center justify-center bg-blue-600 text-white rounded-md py-2 px-4 text-sm font-medium shadow-sm hover:bg-blue-700 transition-colors">
                      <ShoppingCart size={16} className="mr-1" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsPage;
