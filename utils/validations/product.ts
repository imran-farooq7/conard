import { z } from "zod";

export const productFormSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  description: z.string().min(1, "Description is required"),
  company: z.string().min(1, "Company is required"),
  price: z.number().min(0.01, "Price must be greater than 0"),
  featured: z.boolean(),
  image: z.any().refine((file) => {
    return file instanceof File && file.size > 0;
  }, "Image is required"),
});

export type ProductFormValues = z.infer<typeof productFormSchema>;
