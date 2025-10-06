"use server";

import prisma from "@/utils/prisma";
import { auth, currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

export const createReview = async (
  prevState: any,
  formData: {
    rating: number;
    comment: string;
    productId: number;
    authorName: string;
    authorImageUrl: string;
  }
) => {
  const user = await currentUser();
  try {
    await prisma.review.create({
      data: {
        ...formData,
        clerkId: user?.id!,
      },
    });
    revalidatePath(`/products/${formData.productId}`);
    return {
      message: "review submitted successfully",
    };
  } catch (error) {
    console.log(error);
    return {
      message: "failed to submit review",
    };
  }
};
export const getProductReviews = async (id: number) => {
  try {
    const reviews = await prisma.review.findMany({
      where: {
        productId: id,
      },
    });
    return {
      data: reviews,
    };
  } catch (error) {
    console.log(error);
    return {
      message: "failed to fetch reviews",
    };
  }
};
export const getProductRating = async (productId: number) => {
  try {
    const res = await prisma.review.groupBy({
      by: ["productId"],
      _avg: {
        rating: true,
      },
      _count: {
        rating: true,
      },
      where: { productId },
    });
    return {
      rating: res[0]?._avg.rating?.toFixed(1) ?? 0,
      count: res[0]?._count.rating ?? 0,
    };
  } catch (error) {
    console.log(error);
    return {
      message: "failed to fetch product rating",
    };
  }
};
export const findExistingReview = async (userId: string, productId: number) => {
  try {
    const res = await prisma.review.findFirst({
      where: {
        clerkId: userId,
        productId,
      },
    });
    if (res) {
      return {
        reviewSubmmited: true,
      };
    }
    return null;
  } catch (error) {
    console.log(error);
    return {
      message: "failed to find existing review",
    };
  }
};
