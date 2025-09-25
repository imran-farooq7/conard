"use server";

import prisma from "@/utils/prisma";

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
