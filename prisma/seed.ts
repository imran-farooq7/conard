import prisma from "@/utils/prisma";
import { products } from "./products";

export async function main() {
  for (const product of products) {
    await prisma.product.create({ data: product });
  }
}

main();
