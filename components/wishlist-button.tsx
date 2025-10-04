"use client";
import {
  addToFavourites,
  getUserFavourites,
} from "@/actions/favourite.actions";
import { SignInButton, useUser } from "@clerk/nextjs";
import { Favourite, Product } from "@prisma/client";
import { Heart, Loader2 } from "lucide-react";
import { usePathname } from "next/navigation";
import React, { useEffect, useState, useTransition } from "react";
import { toast } from "sonner";

const WishListButton = ({
  product,
  isProductDetails,
}: {
  product: Product;
  isProductDetails?: boolean;
}) => {
  const getFav = async () => {
    const favourites = await getUserFavourites();
    if (favourites?.data) {
      setWishlist(favourites.data);
    }
  };

  const [wishlist, setWishlist] = useState<Favourite[]>([]);
  const pathName = usePathname();

  useEffect(() => {
    getFav();
  }, []);
  const [isPending, startTransition] = useTransition();
  const { isSignedIn } = useUser();
  // const toggleWishlist = (product: Product) => {
  //   if (wishlist.includes(product)) {
  //     setWishlist(wishlist.filter((p) => p.id !== product.id));
  //   } else {
  //     setWishlist([...wishlist, product]);
  //   }
  // };
  const handleToggleFavourite = (product: Product) => {
    startTransition(async () => {
      const res = await addToFavourites(product.id, pathName);
      if (res?.success) {
        toast.success(res.message);
        // Refresh wishlist state after toggling favourite
        const favourites = await getUserFavourites();
        if (favourites?.data) {
          setWishlist(favourites.data);
        }
      }
    });
  };
  if (isSignedIn) {
    return (
      <div className={isProductDetails ? "" : "absolute top-3 right-3"}>
        <button
          onClick={() => handleToggleFavourite(product)}
          className={`p-2 rounded-full shadow-sm ${
            wishlist.some((fav) => fav.productId === product.id)
              ? "bg-red-50 text-red-600"
              : "bg-white text-gray-600"
          } hover:bg-red-50 hover:text-red-600 transition-colors`}
        >
          {isPending ? (
            <Loader2 className="animate-spin" />
          ) : (
            <Heart
              size={18}
              fill={
                wishlist.some((fav) => fav.productId === product.id)
                  ? "currentColor"
                  : "none"
              }
            />
          )}
        </button>
      </div>
    );
  }

  return (
    <div className={isProductDetails ? "" : "absolute top-3 right-3"}>
      <SignInButton>
        <button
          className={`p-2 rounded-full shadow-sm  hover:bg-red-50 hover:text-red-600 transition-colors`}
        >
          <Heart
            size={18}
            // fill={wishlist.includes(product) ? "currentColor" : "none"}
          />
        </button>
      </SignInButton>
    </div>
  );
};

export default WishListButton;
