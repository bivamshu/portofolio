import { supabase } from "./supabase";

// Keep the bucket name, types and size in step with supabase/migrations.
const BUCKET = "article-images";
const MAX_BYTES = 5 * 1024 * 1024;

const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

export const IMAGE_ACCEPT = Object.keys(EXTENSIONS).join(",");

// Upload an image and return its public URL.
export async function uploadImage(file: File): Promise<string> {
  const extension = EXTENSIONS[file.type];

  if (!extension) {
    throw new Error("Please choose a JPG, PNG, WebP or GIF image.");
  }

  if (file.size > MAX_BYTES) {
    throw new Error("Images must be 5 MB or smaller.");
  }

  const path = `${crypto.randomUUID()}.${extension}`;

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, file, { contentType: file.type });

  if (error) throw error;

  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}
