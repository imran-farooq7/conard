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
