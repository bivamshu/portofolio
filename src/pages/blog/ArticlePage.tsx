
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  getPublishedArticles,
  type Article,
} from "../../lib/articles";

// Extract paragraph text from the Tiptap JSON document.
function getParagraphs(document: Record<string, unknown>): string[] {
  const nodes = Array.isArray(document.content)
    ? document.content
    : [];

  return nodes
    .filter(
      (node): node is Record<string, unknown> =>
        typeof node === "object" && node !== null
    )
    .filter((node) => node.type === "paragraph")
    .map((node) => {
      const children = Array.isArray(node.content)
        ? node.content
        : [];

      return children
        .filter(
          (child): child is Record<string, unknown> =>
            typeof child === "object" && child !== null
        )
        .map((child) =>
          typeof child.text === "string" ? child.text : ""
        )
        .join("");
    })
    .filter((paragraph) => paragraph.trim().length > 0);
}

function ArticlePage() {
  const { slug } = useParams();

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
        console.error("Failed to load article:", err);

        if (isActive) {
          setError("We couldn't load this story. Please try again later.");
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

  if (loading) {
    return (
      <main className="mx-auto min-h-[60vh] max-w-4xl px-6 py-24">
        <p className="font-ui text-xs uppercase tracking-widest text-[var(--color-burgundy)]">
          Loading story...
        </p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="mx-auto min-h-[60vh] max-w-4xl px-6 py-24">
        <p className="font-ui text-xs uppercase tracking-widest text-[var(--color-burgundy)]">
          Something went wrong
        </p>

        <h1 className="mt-5 font-serif text-4xl">
          {error}
        </h1>

        <Link to="/blog" className="mt-8 inline-block text-sm underline">
          ← Return to the journal
        </Link>
      </main>
    );
  }

  const articleIndex = articles.findIndex(
    (article) => article.slug === slug
  );

  const article =
    articleIndex !== -1 ? articles[articleIndex] : undefined;

  if (!article) {
    return (
      <main className="mx-auto min-h-[60vh] max-w-4xl px-6 py-24">
        <p className="font-ui text-xs uppercase tracking-widest text-[var(--color-burgundy)]">
          404 — Not Found
        </p>

        <h1 className="mt-5 font-serif text-5xl">
          This story doesn't exist.
        </h1>

        <Link
          to="/blog"
          className="mt-8 inline-block text-sm underline"
        >
          ← Return to the journal
        </Link>
      </main>
    );
  }

  const previousArticle =
    articleIndex > 0 ? articles[articleIndex - 1] : undefined;

  const nextArticle =
    articleIndex < articles.length - 1
      ? articles[articleIndex + 1]
      : undefined;

  const paragraphs = getParagraphs(article.content);

  return (
    <main className="px-6 py-12 md:px-10 md:py-20">
      <article className="mx-auto max-w-5xl">

        {/* Article header */}
        <header className="border-b-2 border-[var(--color-ink)] pb-10">
          <Link
            to="/blog"
            className="font-ui text-[10px] uppercase tracking-[0.18em] text-black/50 hover:text-[var(--color-burgundy)]"
          >
            ← The Journal
          </Link>

          <div className="mt-12 flex flex-wrap items-center gap-3 font-ui text-[10px] uppercase tracking-[0.18em] text-[var(--color-burgundy)]">
            <span>{article.category}</span>
            <span className="text-black/30">✦</span>
            <span>{article.reading_time} min read</span>
          </div>

          <h1
            className="mt-6 max-w-4xl text-5xl leading-[1.05] md:text-7xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {article.title}
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-black/65 md:text-xl">
            {article.excerpt}
          </p>

          <div className="mt-10 flex items-center justify-between border-t border-black/20 pt-5">
            <span className="font-ui text-[9px] uppercase tracking-[0.17em] text-black/45">
              The Computational Chronicle
            </span>

            <span className="font-ui text-[9px] uppercase tracking-[0.17em] text-black/45">
              No. {String(articleIndex + 1).padStart(2, "0")}
            </span>
          </div>
        </header>

        {/* Article body */}
        <div className="mx-auto max-w-2xl py-12 md:py-16">
          {paragraphs.length > 0 ? (
            paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`mb-8 font-serif text-lg leading-[1.9] text-black/85 md:text-xl ${
                  index === 0
                    ? "first-letter:text-5xl first-letter:font-bold first-letter:text-[var(--color-burgundy)] first-letter:float-left first-letter:mr-2 first-letter:mt-1"
                    : ""
                }`}
              >
                {paragraph}
              </p>
            ))
          ) : (
            <p className="font-serif text-lg leading-8 text-black/60">
              This article doesn't have any written content yet.
            </p>
          )}
        </div>

        {/* Article navigation */}
        <footer className="border-t-2 border-[var(--color-ink)] pt-8">
          <p className="mb-7 font-ui text-[10px] uppercase tracking-[0.2em] text-[var(--color-burgundy)]">
            Continue Reading
          </p>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              {previousArticle && (
                <Link
                  to={`/blog/${previousArticle.slug}`}
                  className="group block"
                >
                  <span className="font-ui text-[9px] uppercase tracking-widest text-black/45">
                    ← Previous Article
                  </span>

                  <h2
                    className="mt-3 text-2xl leading-tight transition-colors group-hover:text-[var(--color-burgundy)]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {previousArticle.title}
                  </h2>
                </Link>
              )}
            </div>

            <div className="sm:text-right">
              {nextArticle && (
                <Link
                  to={`/blog/${nextArticle.slug}`}
                  className="group block"
                >
                  <span className="font-ui text-[9px] uppercase tracking-widest text-black/45">
                    Next Article →
                  </span>

                  <h2
                    className="mt-3 text-2xl leading-tight transition-colors group-hover:text-[var(--color-burgundy)]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {nextArticle.title}
                  </h2>
                </Link>
              )}
            </div>
          </div>

          <div className="mt-12 border-t border-black/20 pt-8 text-center">
            <Link
              to="/blog"
              className="inline-flex items-center border border-[var(--color-ink)] px-7 py-4 font-ui text-[10px] uppercase tracking-[0.17em] transition-colors hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)]"
            >
              Explore the Journal
            </Link>
          </div>
        </footer>
      </article>
    </main>
  );
}

export default ArticlePage;
