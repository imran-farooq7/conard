"use server";

import prisma from "@/utils/prisma";
import { auth } from "@clerk/nextjs/server";

export const fetchCartItems = async () => {
  const { userId } = await auth();
  try {
    const itemsInCart = await prisma.cart.findFirst({
      where: {
        clerkId: userId!,
      },
      select: {
        numItemsInCart: true,
      },
    });
    return itemsInCart?.numItemsInCart ?? 0;
  } catch (error) {
    console.log(error);
  }
};
