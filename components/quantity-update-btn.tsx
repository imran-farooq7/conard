// components/cart/quantity-update-form.tsx
"use client";
import { updateCartItem } from "@/actions/cart.actions";
import { Button } from "@/components/ui/button";
import { Loader2, Minus, Plus } from "lucide-react";
import { useTransition } from "react";
import { toast } from "sonner";

export function QuantityUpdateForm({
  cartItemId,
  currentQuantity,
}: {
  cartItemId: number;
  currentQuantity: number;
}) {
  const [isPending, startTransition] = useTransition();
  console.log(currentQuantity, "current");
  console.log(cartItemId, "from cart page to quantity update");
  const handleUpdateCartItem = async (formData: FormData) => {
    startTransition(async () => {
      const newQuantity = parseInt(formData.get("newQuantity") as string);
      const itemId = parseInt(formData.get("itemId") as string);
      const res = await updateCartItem(newQuantity, itemId);
      toast.message(res?.message);
    });
  };
  return (
    <form action={handleUpdateCartItem} className="flex items-center gap-2">
      <input type="hidden" name="itemId" value={cartItemId} />

      {/* Decrease Button */}
      <Button
        variant="outline"
        size="icon"
        type="submit"
        name="newQuantity"
        value={currentQuantity - 1}
        disabled={isPending}
        // disabled={currentQuantity <= 1}
      >
        {isPending ? (
          <Loader2 className="animate-spin" />
        ) : (
          <Minus className="h-4 w-4" />
        )}
      </Button>

      {/* Quantity Display */}
      <span className="w-12 text-center py-2 border rounded-md font-medium">
        {currentQuantity}
      </span>

      {/* Increase Button */}
      <Button
        variant="outline"
        size="icon"
        type="submit"
        name="newQuantity"
        disabled={isPending}
        value={currentQuantity + 1}
        // disabled={currentQuantity >= maxStock}
      >
        {isPending ? (
          <Loader2 className="animate-spin" />
        ) : (
          <Plus className="h-4 w-4" />
        )}
      </Button>
    </form>
  );
}
