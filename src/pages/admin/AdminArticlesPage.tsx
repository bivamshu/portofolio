
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  FileText,
  Plus,
  Search,
  Trash2,
  Pencil,
} from "lucide-react";

import {
  getAdminArticles,
  deleteArticle,
  type Article,
} from "../../lib/articles";

type ArticleFilter = "all" | "published" | "draft";

export default function AdminArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<ArticleFilter>("all");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    getAdminArticles()
      .then(setArticles)
      .catch((err) => {
        console.error(err);
        setError("Unable to load articles. Please try again.");
      })
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(article: Article) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${article.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeletingId(article.id);
      setError("");

      await deleteArticle(article.id);

      setArticles((current) =>
        current.filter((item) => item.id !== article.id)
      );
    } catch (err) {
      console.error(err);
      setError("Unable to delete this article. Please try again.");
    } finally {
      setDeletingId(null);
    }
  }

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesSearch = article.title
        .toLowerCase()
        .includes(search.toLowerCase().trim());

      const matchesFilter =
        filter === "all" || article.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [articles, search, filter]);

  const counts = {
    all: articles.length,
    published: articles.filter(
      (article) => article.status === "published"
    ).length,
    draft: articles.filter(
      (article) => article.status === "draft"
    ).length,
  };

  const filters: { label: string; value: ArticleFilter }[] = [
    { label: "All Articles", value: "all" },
    { label: "Published", value: "published" },
    { label: "Drafts", value: "draft" },
  ];

  return (
    <main className="min-h-screen bg-[var(--color-paper)] px-6 py-10 md:px-12">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <header className="flex flex-col justify-between gap-6 border-b-2 border-[var(--color-ink)] pb-8 sm:flex-row sm:items-end">
          <div>
            <Link
              to="/admin"
              className="mb-6 flex w-fit items-center gap-2 font-ui text-[10px] uppercase tracking-widest text-black/50 hover:text-[var(--color-burgundy)]"
            >
              <ArrowLeft size={13} />
              Back to Dashboard
            </Link>

            <p className="font-ui text-[10px] uppercase tracking-[0.2em] text-[var(--color-burgundy)]">
              Editorial Administration
            </p>

            <h1
              className="mt-3 text-5xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Your Articles.
            </h1>
          </div>

          <Link
            to="/admin/articles/new"
            className="flex w-fit items-center gap-2 bg-[var(--color-burgundy)] px-6 py-4 font-ui text-[10px] uppercase tracking-widest text-white transition-colors hover:bg-[var(--color-ink)]"
          >
            <Plus size={15} />
            Write New Article
          </Link>
        </header>

        {/* Page heading */}
        <section className="py-10">
          <p className="font-ui text-[10px] uppercase tracking-widest text-[var(--color-burgundy)]">
            Content Management
          </p>

          <h2 className="mt-3 font-serif text-3xl">
            Article Library
          </h2>

          <p className="mt-2 text-sm text-black/50">
            Manage, edit, and organize your publication.
          </p>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {filters.map((item) => (
            <button
              key={item.value}
              onClick={() => setFilter(item.value)}
              className={`border p-5 text-left transition-colors ${
                filter === item.value
                  ? "border-[var(--color-burgundy)] bg-[var(--color-paper-light)]"
                  : "border-black/15 hover:border-black/40"
              }`}
            >
              <p className="font-ui text-[10px] uppercase tracking-widest text-black/50">
                {item.label}
              </p>

              <p className="mt-3 font-serif text-4xl">
                {counts[item.value]}
              </p>
            </button>
          ))}
        </section>

        {/* Search and filters */}
        <section className="mt-12 flex flex-col justify-between gap-5 border-b border-black/20 pb-6 md:flex-row md:items-center">
          <div className="relative w-full md:max-w-md">
            <Search
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-black/40"
            />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search articles by title..."
              className="w-full border border-black/20 bg-transparent py-3 pl-11 pr-4 text-sm outline-none transition-colors placeholder:text-black/35 focus:border-[var(--color-burgundy)]"
            />
          </div>

          <p className="font-ui text-[10px] uppercase tracking-widest text-black/45">
            {filteredArticles.length} articles found
          </p>
        </section>

        {/* Error */}
        {error && (
          <div className="mt-6 border border-red-300 bg-red-50 p-4 text-sm text-red-800">
            {error}
          </div>
        )}

        {/* Article list */}
        <section>
          {loading ? (
            <div className="py-16 text-center">
              <p className="font-ui text-xs uppercase tracking-widest text-black/45">
                Loading your articles...
              </p>
            </div>
          ) : filteredArticles.length === 0 ? (
            <div className="py-20 text-center">
              <FileText
                size={34}
                className="mx-auto text-black/30"
              />

              <h3 className="mt-5 font-serif text-2xl">
                {articles.length === 0
                  ? "Your article library is empty."
                  : "No matching articles found."}
              </h3>

              <p className="mt-3 text-sm text-black/50">
                {articles.length === 0
                  ? "Start writing your first article."
                  : "Try another search term or filter."}
              </p>

              {articles.length === 0 && (
                <Link
                  to="/admin/articles/new"
                  className="mt-7 inline-flex items-center gap-2 bg-[var(--color-burgundy)] px-6 py-4 font-ui text-[10px] uppercase tracking-widest text-white"
                >
                  <Plus size={15} />
                  Create Article
                </Link>
              )}
            </div>
          ) : (
            <div>
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  className="flex flex-col justify-between gap-5 border-b border-black/15 py-7 md:flex-row md:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-ui text-[9px] uppercase tracking-widest text-[var(--color-burgundy)]">
                        {article.category}
                      </span>

                      <span
                        className={`font-ui text-[9px] uppercase tracking-widest ${
                          article.status === "published"
                            ? "text-green-700"
                            : "text-amber-700"
                        }`}
                      >
                        {article.status}
                      </span>

                      {article.featured && (
                        <span className="font-ui text-[9px] uppercase tracking-widest text-black/45">
                          Featured
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 truncate font-serif text-2xl">
                      {article.title}
                    </h3>

                    <p className="mt-2 text-xs text-black/45">
                      Last updated{" "}
                      {new Date(article.updated_at).toLocaleDateString()}
                      {" · "}
                      {article.reading_time} min read
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-5">
                    <Link
                      to={`/admin/articles/${article.id}/edit`}
                      className="flex items-center gap-2 font-ui text-[10px] uppercase tracking-widest transition-colors hover:text-[var(--color-burgundy)]"
                    >
                      <Pencil size={14} />
                      Edit
                    </Link>

                    <button
                      onClick={() => handleDelete(article)}
                      disabled={deletingId === article.id}
                      className="flex items-center gap-2 font-ui text-[10px] uppercase tracking-widest text-red-700 transition-colors hover:text-red-900 disabled:opacity-40"
                    >
                      <Trash2 size={14} />
                      {deletingId === article.id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="mt-16 border-t border-black/20 py-6">
          <p className="font-ui text-[9px] uppercase tracking-widest text-black/40">
            The Computational Chronicle — Article Management
          </p>
        </footer>
      </div>
    </main>
  );
}
