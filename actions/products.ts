"use server";

import prisma from "@/utils/prisma";
import { redirect } from "next/navigation";

export const getFeaturedProducts = async () => {
  try {
    const products = await prisma.product.findMany({
      where: { featured: true },
    });
    return {
      success: true,
      data: products,
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: "Failed to fetch featured products",
    };
  }
};
export const getAllProducts = async (search = "") => {
  try {
    const products = await prisma.product.findMany({
      where: {
        OR: [
          {
            name: {
              contains: search,
              mode: "insensitive",
            },
          },
          {
            company: {
              contains: search,
              mode: "insensitive",
            },
          },
        ],
      },
    });
    return {
      success: true,
      data: products,
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: "Failed to fetch products",
    };
  }
};
export const getSingleProduct = async (id: number) => {
  try {
    const product = await prisma.product.findUnique({
      where: { id },
    });
    if (!product) redirect("/products");
    return {
      success: true,
      data: product,
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: "Failed to fetch product",
    };
  }
};
