"use client";
import { SignInButton } from "@clerk/nextjs";
import { Button } from "./ui/button";
import { Loader2, ShoppingCart } from "lucide-react";
import { useAuth } from "@clerk/clerk-react";
import { useTransition } from "react";
import { addToCart } from "@/actions/cart.actions";
import { toast } from "sonner";
import { redirect } from "next/navigation";

const AddToCartBtn = ({ productId }: { productId: number }) => {
  const { isSignedIn } = useAuth();
  const [isPending, startTransition] = useTransition();
  const handleAddtoCart = () => {
    startTransition(async () => {
      const res = await addToCart(productId);
      if (res.success) {
        toast.success(res.message);
        redirect("/cart");
      } else {
        toast.error(res.message);
      }
    });
  };
  if (isSignedIn) {
    return (
      <Button
        onClick={() => handleAddtoCart()}
        size="lg"
        className="flex-1 text-lg py-3 relative"
      >
        {isPending ? (
          <Loader2 className="animate-spin" />
        ) : (
          <>
            <ShoppingCart className="h-5 w-5 mr-2" />
            Add to Cart
          </>
        )}
      </Button>
    );
  }
  return (
    <SignInButton>
      <Button size="lg" className="flex-1 text-lg py-3 relative">
        <ShoppingCart className="h-5 w-5 mr-2" />
        Add to Cart
      </Button>
    </SignInButton>
  );
};

export default AddToCartBtn;
