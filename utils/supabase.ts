import { createClient } from "@supabase/supabase-js";

// Create a single supabase client for interacting with your database
const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_KEY!
);
const bucket = "conard-bucket";
export const uploadImage = async (file: File) => {
  const imgName = `${Date.now()}_${file.name}`;
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(`images/${imgName}`, file);

  if (error) {
    throw error;
  }
  return supabase.storage.from(bucket).getPublicUrl(`images/${imgName}`).data
    .publicUrl;
};
export default supabase;
