
import { supabase } from "./supabase";

export type Article = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: Record<string, unknown>;
  cover_image_url: string | null;
  category: string;
  tags: string[];
  status: "draft" | "published";
  featured: boolean;
  reading_time: number;
  author_id: string;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

// Fetch all published articles.
export async function getPublishedArticles(): Promise<Article[]> {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (error) {
    throw error;
  }

  return (data ?? []) as Article[];
}

// Fetch one published article using its slug.
export async function getPublishedArticleBySlug(
  slug: string
): Promise<Article | null> {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data as Article | null;
}
