"use client";
import { Product } from "@prisma/client";
import { Heart } from "lucide-react";
import React, { useState } from "react";

const WishListButton = ({
  product,
  isProductDetails,
}: {
  product: Product;
  isProductDetails?: boolean;
}) => {
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const toggleWishlist = (product: Product) => {
    if (wishlist.includes(product)) {
      setWishlist(wishlist.filter((p) => p.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  return (
    <div className={isProductDetails ? "" : "absolute top-3 right-3"}>
      <button
        onClick={() => toggleWishlist(product)}
        className={`p-2 rounded-full shadow-sm ${
          wishlist.includes(product)
            ? "bg-red-50 text-red-600"
            : "bg-white text-gray-600"
        } hover:bg-red-50 hover:text-red-600 transition-colors`}
      >
        <Heart
          size={18}
          fill={wishlist.includes(product) ? "currentColor" : "none"}
        />
      </button>
    </div>
  );
};

export default WishListButton;
