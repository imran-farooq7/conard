"use client";

import { useTransition } from "react";
import { Button } from "./ui/button";
import { Loader } from "lucide-react";
import { createOrder } from "@/actions/order.actions";
import { toast } from "sonner";

const PlaceOrderBtn = () => {
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      onClick={() => {
        startTransition(async () => {
          await createOrder();
        });
      }}
      className="w-full"
      size="lg"
      disabled={isPending}
    >
      {isPending ? <Loader className="animate-spin" /> : "Place order"}
    </Button>
  );
};

export default PlaceOrderBtn;
