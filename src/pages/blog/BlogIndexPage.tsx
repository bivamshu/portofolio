
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import ArticleCard from "../../components/blog/ArticleCard";
import type { BlogArticle } from "../../data/blogArticles";
import {
  getPublishedArticles,
  type Article,
} from "../../lib/articles";

function BlogIndexPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    async function loadArticles() {
      try {
        setLoading(true);
        setError(null);

        const data = await getPublishedArticles();

        if (isActive) {
          setArticles(data);
        }
      } catch (err) {
        console.error("Failed to load articles:", err);

        if (isActive) {
          setError("We couldn't load the journal. Please try again later.");
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    loadArticles();

    return () => {
      isActive = false;
    };
  }, []);

  // Convert the database article into the format
  // expected by our existing ArticleCard component.
  function toCardArticle(article: Article): BlogArticle {
    return {
      id: article.id,
      slug: article.slug,
      title: article.title,
      excerpt: article.excerpt,
      category: article.category,
      readingTime: article.reading_time,
      featured: article.featured,
      content: [],
    };
  }

  const featuredArticle = articles.find(
    (article) => article.featured
  );

  const otherArticles = articles.filter(
    (article) => !article.featured
  );

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-12 md:px-10 md:py-20">
      {/* Blog header */}
      <header className="border-b-2 border-[var(--color-ink)] pb-8">
        <Link
          to="/"
          className="text-xs uppercase tracking-[0.2em] text-[var(--color-ink)]/60 hover:text-[var(--color-burgundy)]"
        >
          ← Back to portfolio
        </Link>

        <p className="mt-12 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--color-burgundy)]">
          The Computational Chronicle
        </p>

        <h1 className="mt-3 font-serif text-6xl leading-none md:text-8xl">
          The Journal<span className="text-[var(--color-burgundy)]">.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--color-ink)]/70">
          Essays, research, technical explorations and ideas
          from the intersection of technology, science and society.
        </p>
      </header>

      {/* Loading state */}
      {loading && (
        <div className="py-20 text-center">
          <p className="font-ui text-xs uppercase tracking-[0.2em] text-[var(--color-ink)]/50">
            Loading the journal...
          </p>
        </div>
      )}

      {/* Error state */}
      {!loading && error && (
        <div className="py-20 text-center">
          <p className="font-serif text-2xl">{error}</p>
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && articles.length === 0 && (
        <div className="py-24 text-center">
          <p className="font-ui text-xs uppercase tracking-[0.2em] text-[var(--color-burgundy)]">
            The newsroom is quiet
          </p>

          <h2 className="mt-5 font-serif text-3xl md:text-4xl">
            No stories published yet.
          </h2>

          <p className="mt-4 text-sm text-[var(--color-ink)]/60">
            New essays and explorations will appear here.
          </p>
        </div>
      )}

      {/* Published articles */}
      {!loading && !error && articles.length > 0 && (
        <>
          {/* Featured article */}
          {featuredArticle && (
            <section className="py-12">
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-burgundy)]">
                Featured article
              </p>

              <ArticleCard
                article={toCardArticle(featuredArticle)}
              />
            </section>
          )}

          {/* All other articles */}
          <section className="border-t-2 border-[var(--color-ink)] py-10">
            <div className="mb-4 flex items-end justify-between">
              <h2 className="font-serif text-3xl md:text-4xl">
                All articles
              </h2>

              <span className="text-xs uppercase tracking-widest text-[var(--color-ink)]/60">
                {articles.length} articles
              </span>
            </div>

            {otherArticles.length > 0 ? (
              <div className="grid gap-x-10 md:grid-cols-2">
                {otherArticles.map((article) => (
                  <ArticleCard
                    key={article.id}
                    article={toCardArticle(article)}
                  />
                ))}
              </div>
            ) : (
              <p className="py-8 text-sm text-[var(--color-ink)]/60">
                No other articles have been published yet.
              </p>
            )}
          </section>
        </>
      )}
    </main>
  );
}

export default BlogIndexPage;
