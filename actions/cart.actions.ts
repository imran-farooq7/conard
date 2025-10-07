"use server";

import prisma from "@/utils/prisma";
import { auth } from "@clerk/nextjs/server";
import { Cart } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { success } from "zod";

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
const fetchProduct = async (productId: number) => {
  try {
    const product = await prisma.product.findFirst({
      where: {
        id: productId,
      },
    });
    if (!product) {
      throw new Error("product does not exist");
    }
    return product;
  } catch (error) {
    console.log(error);
  }
};
export const fetchOrCreateCart = async (userId: string, error?: boolean) => {
  let cart = await prisma.cart.findFirst({
    where: {
      clerkId: userId,
    },
    include: {
      cartItems: {
        include: {
          product: true,
        },
      },
    },
  });
  if (!cart && error) {
    throw new Error("cart not found");
  }
  if (!cart) {
    cart = await prisma.cart.create({
      data: {
        clerkId: userId,
      },
      include: {
        cartItems: {
          include: {
            product: true,
          },
        },
      },
    });
  }
  return cart;
};
const fetchOrCreateCartItem = async (
  productId: number,
  cartId: number,
  amount: number
) => {
  const cartItem = await prisma.cartItem.findFirst({
    where: {
      productId,
      cartId,
    },
  });
  if (cartItem) {
    await prisma.cartItem.update({
      where: {
        id: cartItem.id,
      },
      data: {
        amount: cartItem.amount + amount,
      },
    });
  } else {
    await prisma.cartItem.create({
      data: {
        productId,
        amount,
        cartId,
      },
    });
  }
};
export const updateCart = async (cart: Cart) => {
  const cartItems = await prisma.cartItem.findMany({
    where: {
      cartId: cart.id,
    },
    include: { product: true },
    orderBy: {
      createdAt: "asc",
    },
  });
  let numItemsInCart = 0;
  let cartTotal = 0;
  for (const item of cartItems) {
    numItemsInCart += item.amount;
    cartTotal += item.amount * item.product.price;
  }
  const tax = cartTotal * 0.1;
  const shipping = cartTotal ? cart.shipping : 0;
  const orderTotal = cartTotal + tax + shipping;
  const currentCart = await prisma.cart.update({
    where: {
      id: cart.id,
    },
    data: {
      orderTotal,
      numItemsInCart,
      tax,
      shipping,
      cartTotal,
    },
    include: {
      cartItems: {
        include: {
          product: true,
        },
      },
    },
  });
  return { currentCart, cartItems };
};
export const addToCart = async (productId: number) => {
  const { userId } = await auth();
  if (!userId) {
    redirect("/");
  }
  try {
    await fetchProduct(productId);
    const amount = 1;
    const cart = await fetchOrCreateCart(userId);
    await fetchOrCreateCartItem(productId, cart.id, amount);
    await updateCart(cart);
    return {
      success: true,
      message: "added to the cart",
    };
  } catch (error) {
    console.log(error);
    return {
      message: "failed to add product to cart",
    };
  }
};
export const removeCartItem = async (id: number) => {
  const { userId } = await auth();
  try {
    const cart = await fetchOrCreateCart(userId!, true);
    await prisma.cartItem.delete({
      where: {
        id,
        cartId: cart.id,
      },
    });
    await updateCart(cart);
    revalidatePath("/cart");
    return {
      message: "item removed from the cart",
    };
  } catch (error) {
    console.log(error);
    return {
      message: "failed to remove item from the cart",
    };
  }
};
export const updateCartItem = async (amount: number, cartItemId: number) => {
  const { userId } = await auth();
  if (!userId) {
    redirect("/");
  }
  try {
    const cart = await fetchOrCreateCart(userId, true);
    await prisma.cartItem.update({
      where: {
        id: cartItemId,
        cartId: cart.id,
      },
      data: {
        amount,
      },
    });
    await updateCart(cart);
    revalidatePath("/cart");
    return { message: "cart updated" };
  } catch (error) {
    console.log(error);
  }
};
