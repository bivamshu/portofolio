
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FileText, Eye, Pencil, Plus, LogOut, Newspaper } from "lucide-react";

import { useAuth } from "../../context/useAuth";
import { signOut } from "../../lib/auth";
import { getAdminArticles, type Article } from "../../lib/articles";

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadArticles() {
      try {
        const data = await getAdminArticles();
        setArticles(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load your articles.");
      } finally {
        setLoading(false);
      }
    }

    loadArticles();
  }, []);

  async function handleLogout() {
    try {
      await signOut();
      navigate("/admin/login", { replace: true });
    } catch (err) {
      console.error("Logout failed:", err);
      setError("Unable to sign out. Please try again.");
    }
  }

  const publishedCount = articles.filter(
    (article) => article.status === "published"
  ).length;

  const draftCount = articles.filter(
    (article) => article.status === "draft"
  ).length;

  const stats = [
    {
      label: "Total Articles",
      value: articles.length,
      icon: FileText,
    },
    {
      label: "Published",
      value: publishedCount,
      icon: Eye,
    },
    {
      label: "Drafts",
      value: draftCount,
      icon: Pencil,
    },
  ];

  return (
    <main className="min-h-screen bg-[var(--color-paper)] px-6 py-10 md:px-12">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <header className="flex flex-col justify-between gap-6 border-b-2 border-[var(--color-ink)] pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-ui text-[10px] uppercase tracking-[0.2em] text-[var(--color-burgundy)]">
              Editorial Administration
            </p>

            <h1
              className="mt-3 text-5xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              The Newsroom.
            </h1>

            <p className="mt-3 text-sm text-black/50">
              Welcome back, {user?.email}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/admin/articles"
              className="flex items-center gap-2 border border-[var(--color-ink)] px-5 py-3 font-ui text-[10px] uppercase tracking-widest transition-colors hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)]"
            >
              <Newspaper size={14} />
              Manage Articles
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 border border-black/20 px-5 py-3 font-ui text-[10px] uppercase tracking-widest transition-colors hover:border-[var(--color-burgundy)] hover:text-[var(--color-burgundy)]"
            >
              <LogOut size={14} />
              Sign Out
            </button>
          </div>
        </header>

        {/* Dashboard navigation */}
        <nav className="flex gap-8 border-b border-black/15 py-5 font-ui text-[10px] uppercase tracking-widest">
          <span className="border-b-2 border-[var(--color-burgundy)] pb-2 text-[var(--color-burgundy)]">
            Overview
          </span>

          <Link
            to="/admin/articles"
            className="text-black/50 transition-colors hover:text-[var(--color-ink)]"
          >
            Articles
          </Link>

          <Link
            to="/"
            target="_blank"
            className="text-black/50 transition-colors hover:text-[var(--color-ink)]"
          >
            View Website ↗
          </Link>
        </nav>

        {/* Page heading */}
        <section className="flex flex-col justify-between gap-4 py-10 sm:flex-row sm:items-end">
          <div>
            <p className="font-ui text-[10px] uppercase tracking-widest text-[var(--color-burgundy)]">
              Dashboard / Overview
            </p>

            <h2 className="mt-3 font-serif text-3xl">
              Editorial Overview
            </h2>

            <p className="mt-2 text-sm text-black/50">
              An overview of your publication.
            </p>
          </div>

          <Link
            to="/admin/articles/new"
            className="flex w-fit items-center gap-2 bg-[var(--color-burgundy)] px-6 py-4 font-ui text-[10px] uppercase tracking-widest text-white transition-colors hover:bg-[var(--color-ink)]"
          >
            <Plus size={15} />
            Write New Article
          </Link>
        </section>

        {/* Error */}
        {error && (
          <div className="mb-6 border border-red-300 bg-red-50 p-4 text-sm text-red-800">
            {error}
          </div>
        )}

        {/* Statistics */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="border border-black/15 bg-[var(--color-paper-light)] p-7"
              >
                <div className="flex items-center justify-between">
                  <p className="font-ui text-[10px] uppercase tracking-widest text-black/50">
                    {stat.label}
                  </p>

                  <Icon size={19} className="text-[var(--color-burgundy)]" />
                </div>

                <p className="mt-5 font-serif text-5xl">
                  {loading ? "—" : stat.value}
                </p>
              </div>
            );
          })}
        </section>

        {/* Recent articles */}
        <section className="mt-14">
          <div className="flex items-end justify-between border-b-2 border-[var(--color-ink)] pb-4">
            <div>
              <p className="font-ui text-[10px] uppercase tracking-widest text-[var(--color-burgundy)]">
                Your publication
              </p>

              <h2 className="mt-2 font-serif text-2xl">
                Recent Articles
              </h2>
            </div>

            <Link
              to="/admin/articles"
              className="font-ui text-[10px] uppercase tracking-widest underline underline-offset-4"
            >
              View All
            </Link>
          </div>

          {loading ? (
            <p className="py-12 text-sm text-black/50">
              Loading articles...
            </p>
          ) : articles.length === 0 ? (
            <div className="border-b border-black/15 py-12 text-center">
              <FileText
                size={30}
                className="mx-auto text-black/30"
              />

              <h3 className="mt-4 font-serif text-xl">
                Your newsroom is empty.
              </h3>

              <p className="mt-2 text-sm text-black/50">
                Create your first article to get started.
              </p>
            </div>
          ) : (
            <div>
              {articles.slice(0, 5).map((article) => (
                <div
                  key={article.id}
                  className="flex flex-col justify-between gap-4 border-b border-black/15 py-6 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-ui text-[9px] uppercase tracking-widest text-[var(--color-burgundy)]">
                      {article.category}
                    </p>

                    <h3 className="mt-2 font-serif text-xl">
                      {article.title}
                    </h3>

                    <p className="mt-2 text-xs text-black/45">
                      Updated{" "}
                      {new Date(article.updated_at).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-5">
                    <span
                      className={`font-ui text-[9px] uppercase tracking-widest ${
                        article.status === "published"
                          ? "text-green-700"
                          : "text-amber-700"
                      }`}
                    >
                      {article.status}
                    </span>

                    <Link
                      to={`/admin/articles/${article.id}/edit`}
                      className="font-ui text-[10px] uppercase tracking-widest underline underline-offset-4"
                    >
                      Edit
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="mt-16 border-t border-black/20 py-6">
          <p className="font-ui text-[9px] uppercase tracking-widest text-black/40">
            The Computational Chronicle — Editorial Workspace
          </p>
        </footer>

      </div>
    </main>
  );
}
