"use server";

import prisma from "@/utils/prisma";
import { currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
export const getFavouriteId = async (productId: number) => {
  const user = await currentUser();
  if (!user) {
    throw new Error("You must be logged in to get favourite id");
  }
  try {
    const favourite = await prisma.favourite.findFirst({
      where: {
        productId,
        clerkId: user.id,
      },
      select: {
        id: true,
      },
    });
    console.log(favourite, "favourite id from getFavId action");
    if (favourite) {
      return favourite.id;
    }
  } catch (error) {
    console.log(error);
  }
};
export const addToFavourites = async (productId: number) => {
  const user = await currentUser();

  const favouriteId = await getFavouriteId(productId);
  console.log(favouriteId, "favouriteId from action");

  try {
    if (favouriteId) {
      // Already in favourites, do nothing or handle accordingly
      await prisma.favourite.delete({
        where: {
          id: favouriteId,
        },
      });
    } else {
      await prisma.favourite.create({
        data: {
          productId,
          clerkId: user?.id!,
        },
      });
    }

    return {
      success: true,
      message: favouriteId ? "Removed from favourites" : "Added to favourites",
    };
  } catch (error) {
    console.log(error);
  }
};
export const getUserFavourites = async () => {
  const user = await currentUser();
  if (!user) {
    return {
      success: false,
      message: "You must be logged in to view favourites",
    };
  }
  try {
    const favourites = await prisma.favourite.findMany({
      where: { clerkId: user.id },
      include: { product: true },
    });
    return {
      success: true,
      data: favourites,
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: "Failed to fetch favourites",
    };
  }
};
