"use client";
import { deleteProduct } from "@/actions/products.actions";
import { Loader2, Trash2 } from "lucide-react";
import { useTransition } from "react";

const DeleteButton = ({ id }: { id: number }) => {
  const [isPending, startTransition] = useTransition();
  return (
    <button
      disabled={isPending}
      onClick={() =>
        startTransition(() => {
          deleteProduct(id);
        })
      }
    >
      {isPending ? (
        <Loader2 className="ml-2 animate-spin" />
      ) : (
        <Trash2 className="h-4 w-4 text-red-600 ml-5" />
      )}
    </button>
  );
};

export default DeleteButton;
