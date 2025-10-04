"use server";

import prisma from "@/utils/prisma";
import { deleteImage, uploadImage } from "@/utils/supabase";
import { currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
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

export type FormState = {
  success?: boolean;
  message?: string;
  errors?: {
    name?: string[];
    description?: string[];
    company?: string[];
    price?: string[];
    featured?: string[];
    image?: string[];
  };
};

export async function createProduct(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const user = await currentUser();
  if (!user) redirect("/");
  // Simulate delay
  // await new Promise((resolve) => setTimeout(resolve, 2000));

  // Get form data
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const company = formData.get("company") as string;
  const price = parseFloat(formData.get("price") as string);
  const featured = formData.get("featured") === "on";
  const image = formData.get("image") as File;

  // Validation
  const errors: FormState["errors"] = {};

  if (!name || name.trim().length === 0) {
    errors.name = ["Product name is required"];
  }

  if (!description || description.trim().length === 0) {
    errors.description = ["Description is required"];
  }

  if (!company || company.trim().length === 0) {
    errors.company = ["Company is required"];
  }

  if (!price || price <= 0) {
    errors.price = ["Price must be greater than 0"];
  }

  if (!image || image.size === 0) {
    errors.image = ["Image is required"];
  }

  // If there are errors, return them
  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: "Please fix the errors below",
      errors,
    };
  }
  const img = await uploadImage(image);
  const product = await prisma.product.create({
    data: {
      name,
      description,
      company,
      price,
      featured,
      image: img, // In a real app, you would upload the image and save the URL
      clerkId: user.id,
    },
  });
  if (!product) {
    return {
      success: false,
      message: "Failed to create product",
    };
  }
  redirect("/admin/products");
}
export const getAdminProducts = async () => {
  const user = await currentUser();
  if (user?.id !== process.env.NEXT_PUBLIC_ADMIN_USER_ID!) redirect("/");
  try {
    const products = await prisma.product.findMany({
      where: { clerkId: user.id },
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
export const deleteProduct = async (id: number) => {
  const user = await currentUser();
  if (user?.id !== process.env.NEXT_PUBLIC_ADMIN_USER_ID!) redirect("/");
  try {
    const product = await prisma.product.delete({
      where: {
        id,
      },
    });
    await deleteImage(product.image);
    revalidatePath("/admin/products");
    return {
      success: true,
      message: "Product deleted successfully",
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: "Failed to delete product",
    };
  }
};
