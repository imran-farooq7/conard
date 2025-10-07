"use client";
import { Loader2, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { useTransition } from "react";
import { removeCartItem } from "@/actions/cart.actions";
import { toast } from "sonner";

const RemoveItemBtn = ({ id }: { id: number }) => {
  const [isPending, startTransistion] = useTransition();
  const handleRemoveItem = () => {
    startTransistion(async () => {
      const res = await removeCartItem(id);
      toast.message(res.message);
    });
  };
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => handleRemoveItem()}
      disabled={isPending}
    >
      {isPending ? (
        <Loader2 className="animate-spin" />
      ) : (
        <Trash2 className="h-4 w-4 text-red-500" />
      )}
    </Button>
  );
};

export default RemoveItemBtn;
