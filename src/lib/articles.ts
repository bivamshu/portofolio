
import { isSupabaseConfigured, supabase } from "./supabase";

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
  if (!isSupabaseConfigured) return [];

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
  if (!isSupabaseConfigured) return null;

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


export async function getAdminArticles(): Promise<Article[]> {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .order("updated_at", { ascending: false });

  if (error) throw error;

  return (data ?? []) as Article[];
}


export async function deleteArticle(articleId: string): Promise<void> {
  const { error } = await supabase
    .from("articles")
    .delete()
    .eq("id", articleId);

  if (error) throw error;
}


export type ArticleInput = {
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
  published_at: string | null;
};

// Fetch one article by ID for the admin editor.
export async function getAdminArticleById(
  articleId: string
): Promise<Article | null> {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("id", articleId)
    .maybeSingle();

  if (error) throw error;

  return data as Article | null;
}

// Create a new article.
export async function createArticle(
  article: Omit<ArticleInput, "published_at">
): Promise<Article> {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) throw userError;
  if (!user) throw new Error("You must be logged in to create an article.");

  const publishedAt =
    article.status === "published" ? new Date().toISOString() : null;

  const { data, error } = await supabase
    .from("articles")
    .insert({
      ...article,
      author_id: user.id,
      published_at: publishedAt,
    })
    .select()
    .single();

  if (error) throw error;

  return data as Article;
}

// Update an existing article.
export async function updateArticle(
  articleId: string,
  article: Omit<ArticleInput, "published_at">
): Promise<Article> {
  const { data: existingArticle, error: fetchError } = await supabase
    .from("articles")
    .select("published_at")
    .eq("id", articleId)
    .single();

  if (fetchError) throw fetchError;

  const publishedAt =
    article.status === "published"
      ? existingArticle.published_at ?? new Date().toISOString()
      : null;

  const { data, error } = await supabase
    .from("articles")
    .update({
      ...article,
      published_at: publishedAt,
    })
    .eq("id", articleId)
    .select()
    .single();

  if (error) throw error;

  return data as Article;
}

