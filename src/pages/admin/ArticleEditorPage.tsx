
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save, Send } from "lucide-react";
import RichTextEditor from "../../components/admin/RichTextEditor";
import { IMAGE_ACCEPT, uploadImage } from "../../lib/uploads";

import {
    createArticle,
    getAdminArticleById,
    updateArticle,
  } from "../../lib/articles";

type ArticleFormData = {
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  tags: string;
  cover_image_url: string;
  featured: boolean;
  reading_time: number;
};

const initialFormData: ArticleFormData = {
  title: "",
  slug: "",
  excerpt: "",
  category: "",
  tags: "",
  cover_image_url: "",
  featured: false,
  reading_time: 5,
};

const emptyContent: Record<string, unknown> = {
  type: "doc",
  content: [
    {
      type: "paragraph",
      content: [],
    },
  ],
};

function createSlug(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function ArticleEditorPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const isEditing = Boolean(id);

  const [formData, setFormData] =
    useState<ArticleFormData>(initialFormData);

  const [content, setContent] =
    useState<Record<string, unknown>>(emptyContent);

  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [coverUploading, setCoverUploading] = useState(false);
  const [bodyUploading, setBodyUploading] = useState(false);

  // The slug follows the title until it is edited by hand.
  // Existing articles keep their slug so published links don't break.
  const [slugEdited, setSlugEdited] = useState(isEditing);

  const busy = saving || coverUploading || bodyUploading;

  useEffect(() => {
    if (!id) return;

    async function loadArticle() {
      try {
        setLoading(true);

        const article = await getAdminArticleById(id!);

        if (!article) {
          setError("Article not found.");
          return;
        }

        setFormData({
          title: article.title,
          slug: article.slug,
          excerpt: article.excerpt,
          category: article.category,
          tags: article.tags.join(", "),
          cover_image_url: article.cover_image_url ?? "",
          featured: article.featured,
          reading_time: article.reading_time,
        });

        setContent(article.content ?? emptyContent);
      } catch (err) {
        console.error(err);
        setError("Unable to load this article.");
      } finally {
        setLoading(false);
      }
    }

    loadArticle();
  }, [id]);

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleCoverUpload(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setCoverUploading(true);
    setError("");

    try {
      const url = await uploadImage(file);
      setFormData((previous) => ({ ...previous, cover_image_url: url }));
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error ? err.message : "Unable to upload this image."
      );
    } finally {
      setCoverUploading(false);
    }
  }

  async function handleSave(
    status: "draft" | "published"
  ) {
    setError("");

    if (!formData.title.trim()) {
      setError("Please enter an article title.");
      return;
    }

    if (!formData.slug.trim()) {
      setError("Please enter an article slug.");
      return;
    }

    if (!formData.category.trim()) {
      setError("Please enter an article category.");
      return;
    }

    try {
      setSaving(true);

      const articleData = {
        title: formData.title.trim(),
        slug: formData.slug.trim(),
        excerpt: formData.excerpt.trim(),
        content,
        cover_image_url:
          formData.cover_image_url.trim() || null,
        category: formData.category.trim(),
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
        status,
        featured: formData.featured,
        reading_time: Math.max(
          1,
          Number(formData.reading_time) || 1
        ),
      };

      if (isEditing && id) {
        await updateArticle(id, articleData);
      } else {
        await createArticle(articleData);
      }
      
      navigate("/admin/articles");
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while saving."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen p-8">
        Loading article...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[var(--color-paper)] px-5 py-10 md:px-10">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/admin/articles"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[var(--color-ink)] hover:text-[var(--color-burgundy)]"
        >
          <ArrowLeft size={16} />
          Back to articles
        </Link>

        <header className="mb-10 border-b-2 border-[var(--color-ink)] pb-6">
          <p className="mb-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-burgundy)]">
            Editorial Dashboard
          </p>

          <h1 className="font-serif text-4xl font-bold">
            {isEditing ? "Edit Article" : "Create Article"}
          </h1>

          <p className="mt-2 text-sm opacity-70">
            Manage your article details and publication settings.
          </p>
        </header>

        {error && (
          <div className="mb-6 border border-red-700 bg-red-50 p-4 text-sm text-red-800">
            {error}
          </div>
        )}

        <div className="space-y-7">
          <section className="space-y-5">
            <h2 className="border-b border-black/20 pb-2 font-serif text-xl font-bold">
              Article Details
            </h2>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Article Title *
              </label>
              <input
                name="title"
                value={formData.title}
                onChange={(event) => {
                  const title = event.target.value;

                  setFormData((previous) => ({
                    ...previous,
                    title,
                    slug: slugEdited ? previous.slug : createSlug(title),
                  }));
                }}
                placeholder="Enter your article title"
                className="w-full border border-black/20 bg-white/60 px-4 py-3 outline-none focus:border-[var(--color-burgundy)]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                URL Slug *
              </label>
              <input
                name="slug"
                value={formData.slug}
                onChange={(event) => {
                  setSlugEdited(event.target.value !== "");
                  handleChange(event);
                }}
                onBlur={() =>
                  slugEdited &&
                  setFormData((previous) => ({
                    ...previous,
                    slug: createSlug(previous.slug),
                  }))
                }
                placeholder="your-article-url"
                className="w-full border border-black/20 bg-white/60 px-4 py-3 outline-none focus:border-[var(--color-burgundy)]"
              />
              <p className="mt-1 text-xs opacity-60">
                Your article URL will be /blog/{formData.slug || "your-slug"}
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Excerpt
              </label>
              <textarea
                name="excerpt"
                value={formData.excerpt}
                onChange={handleChange}
                rows={3}
                placeholder="A short introduction to your article..."
                className="w-full border border-black/20 bg-white/60 px-4 py-3 outline-none focus:border-[var(--color-burgundy)]"
              />
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Category *
                </label>
                <input
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="History, Technology, Science..."
                  className="w-full border border-black/20 bg-white/60 px-4 py-3 outline-none focus:border-[var(--color-burgundy)]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Tags
                </label>
                <input
                  name="tags"
                  value={formData.tags}
                  onChange={handleChange}
                  placeholder="history, space, research"
                  className="w-full border border-black/20 bg-white/60 px-4 py-3 outline-none focus:border-[var(--color-burgundy)]"
                />
                <p className="mt-1 text-xs opacity-60">
                  Separate tags with commas.
                </p>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Cover Image
              </label>
              <input
                type="file"
                accept={IMAGE_ACCEPT}
                aria-label="Upload cover image"
                disabled={busy}
                onChange={handleCoverUpload}
                className="mb-3 block text-sm"
              />
              {coverUploading && (
                <p className="mb-3 text-sm">Uploading image...</p>
              )}
              <p className="mb-2 text-xs opacity-60">
                Upload a file (up to 5 MB) or paste an image URL.
              </p>
              <input
                name="cover_image_url"
                value={formData.cover_image_url}
                onChange={handleChange}
                placeholder="https://..."
                className="w-full border border-black/20 bg-white/60 px-4 py-3 outline-none focus:border-[var(--color-burgundy)]"
              />
              {formData.cover_image_url && (
                <img
                  src={formData.cover_image_url}
                  alt="Cover preview"
                  className="mt-3 max-h-60"
                />
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Estimated Reading Time (minutes)
              </label>
              <input
                name="reading_time"
                type="number"
                min="1"
                value={formData.reading_time}
                onChange={handleChange}
                className="w-full border border-black/20 bg-white/60 px-4 py-3 outline-none focus:border-[var(--color-burgundy)] md:max-w-xs"
              />
            </div>

            <label className="flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(event) =>
                  setFormData((previous) => ({
                    ...previous,
                    featured: event.target.checked,
                  }))
                }
                className="h-4 w-4 accent-[var(--color-burgundy)]"
              />
              Feature this article on the homepage
            </label>
          </section>

          <section className="space-y-3 border-t border-black/20 pt-7">
            <h2 className="font-serif text-xl font-bold">
              Article Content
            </h2>

            <RichTextEditor
              content={content}
              onChange={setContent}
              onUploadingChange={setBodyUploading}
            />
          </section>

          <div className="flex flex-wrap justify-end gap-3 border-t border-black/20 pt-6">
            <button
              type="button"
              disabled={busy}
              onClick={() => handleSave("draft")}
              className="inline-flex items-center gap-2 border border-[var(--color-ink)] px-5 py-3 text-sm font-semibold hover:bg-black/5 disabled:opacity-50"
            >
              <Save size={16} />
              {saving ? "Saving..." : "Save Draft"}
            </button>

            <button
              type="button"
              disabled={busy}
              onClick={() => handleSave("published")}
              className="inline-flex items-center gap-2 bg-[var(--color-burgundy)] px-5 py-3 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-50"
            >
              <Send size={16} />
              {saving ? "Saving..." : "Publish Article"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ArticleEditorPage;
