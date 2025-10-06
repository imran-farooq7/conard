// components/product-details.tsx

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Star,
  Truck,
  Shield,
  ArrowLeft,
  Check,
  ShoppingCart,
} from "lucide-react";
import { getSingleProduct } from "@/actions/products.actions";
import Image from "next/image";
import Link from "next/link";
import WishListButton from "@/components/wishlist-button";
import { ReviewSection } from "@/components/reviews/review-container";
import { getProductRating } from "@/actions/review.actions";
import { auth } from "@clerk/nextjs/server";
import { SignInButton } from "@clerk/nextjs";

export default async function ProductDetails({
  params,
}: {
  params: Promise<{ id: number }>;
}) {
  const { id } = await params;
  const { data: product } = await getSingleProduct(Number(id));
  const { count, rating } = await getProductRating(Number(id));
  const { isAuthenticated } = await auth();

  if (product) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
          <Link href={"/"}>Home</Link>
          <span>{">"}</span>
          <Link href={"/products"}>products</Link>
          <span>{">"}</span>
          <span className="text-gray-900 font-medium">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-6">
            <Image
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              width={400}
              height={400}
            />

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
              <div className="text-center">
                <Truck className="h-6 w-6 mx-auto text-green-600 mb-2" />
                <span className="text-sm font-medium text-gray-900">
                  Free Shipping
                </span>
                <p className="text-xs text-gray-600">On orders over $50</p>
              </div>
              <div className="text-center">
                <Shield className="h-6 w-6 mx-auto text-blue-600 mb-2" />
                <span className="text-sm font-medium text-gray-900">
                  2-Year Warranty
                </span>
                <p className="text-xs text-gray-600">Full protection</p>
              </div>
              <div className="text-center">
                <Check className="h-6 w-6 mx-auto text-green-600 mb-2" />
                <span className="text-sm font-medium text-gray-900">
                  Easy Returns
                </span>
                <p className="text-xs text-gray-600">30-day policy</p>
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              {/* Brand and Category */}
              <div className="flex items-center relative space-x-3 mb-3">
                <Badge variant="outline" className="text-sm">
                  {product.company}
                </Badge>
              </div>

              {/* Product Name */}
              <h1 className="text-3xl font-bold flex gap-4 text-gray-900 mb-3">
                {product.name}
                <WishListButton product={product} isProductDetails />
              </h1>

              {/* Rating */}
              <div className="flex items-center space-x-3 mb-4">
                <div className="flex items-center justify-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Number(rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  {rating} {count} reviews
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center space-x-4 mb-4">
                <span className="text-3xl font-bold text-gray-900">
                  ${product.price}
                </span>
              </div>
            </div>
            {isAuthenticated ? (
              <Button size="lg" className="flex-1 text-lg py-3 relative">
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </Button>
            ) : (
              <SignInButton>
                <Button size="lg" className="flex-1 text-lg py-3 relative">
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Add to Cart
                </Button>
              </SignInButton>
            )}
          </div>

          {/* Product Details Tabs */}
          <div className="mt-20">
            <ReviewSection productId={Number(id)} productName={product.name} />
          </div>
        </div>
      </div>
    );
  }
}
