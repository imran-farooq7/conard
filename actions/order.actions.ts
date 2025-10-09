"use server";

import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { fetchOrCreateCart } from "./cart.actions";
import prisma from "@/utils/prisma";

export const createOrder = async () => {
  const user = await currentUser();
  if (!user) {
    redirect("/");
  }

  const cart = await fetchOrCreateCart(user.id, true);
  await prisma.order.create({
    data: {
      clerkId: user.id,
      products: cart.numItemsInCart,
      orderTotal: cart.cartTotal,
      tax: cart.tax,
      shipping: cart.shipping,
      email: user.emailAddresses[0].emailAddress,
    },
  });
  await prisma.cart.delete({
    where: {
      id: cart.id,
    },
  });

  redirect("/orders");
};

export const fetchUserOrders = async () => {
  const { userId } = await auth();
  if (!userId) {
    redirect("/");
  }
  try {
    const orders = await prisma.order.findMany({
      where: {
        clerkId: userId,
        isPaid: true,
      },
    });
    return orders;
  } catch (error) {
    console.log(error);
  }
};
export const fetchAdminOrders = async () => {
  const { userId } = await auth();
  if (userId !== process.env.NEXT_PUBLIC_ADMIN_USER_ID) {
    redirect("/");
  }
  const orders = await prisma.order.findMany({
    where: {
      isPaid: true,
    },
  });
  return orders;
};
