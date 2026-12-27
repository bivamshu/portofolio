
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import {
  getPublishedArticles,
  type Article,
} from "../lib/articles";

function DoubleRule() {
  return (
    <div className="mb-8 flex flex-col gap-[4px]">
      <div className="h-[2px] bg-[var(--color-ink)]" />
      <div className="h-px bg-[var(--color-ink)]" />
    </div>
  );
}

function SectionLabel({ children }: { children: string }) {
  return (
    <div className="mb-6 flex items-center gap-4">
      <div className="h-px flex-1 bg-black/20" />

      <span className="whitespace-nowrap font-ui text-[10px] uppercase tracking-[0.22em] text-black/45">
        {children}
      </span>

      <div className="h-px flex-1 bg-black/20" />
    </div>
  );
}

export default function BlogSection() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isActive = true;

    async function loadArticles() {
      try {
        setLoading(true);
        setError(false);

        const data = await getPublishedArticles();

        if (isActive) {
          setArticles(data);
        }
      } catch (err) {
        console.error("Failed to load homepage articles:", err);

        if (isActive) {
          setError(true);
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

  const featured = articles.find(
    (article) => article.featured
  );

  const remaining = articles.filter(
    (article) => article.id !== featured?.id
  );

  return (
    <section
      id="blog"
      className="px-4 py-16 md:px-10"
    >
      <div className="mx-auto max-w-7xl">

        <SectionLabel>
          § The Editorial Desk — Writing & Media
        </SectionLabel>

        {/* Section heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-ui text-[10px] uppercase tracking-[0.2em] text-[var(--color-burgundy)]">
              Ideas in Print
            </p>

            <h2
              className="text-[64px] font-black uppercase leading-[0.9] sm:text-[76px] md:text-[96px]"
              style={{ fontFamily: "var(--font-condensed)" }}
            >
              THE JOURNAL
            </h2>
          </div>

          <p className="max-w-xs text-base leading-relaxed text-black/55 md:text-right">
            Documentaries, technical explorations, research,
            and ideas worth exploring.
          </p>
        </div>

        <DoubleRule />

        {/* Loading state */}
        {loading && (
          <div className="py-16 text-center">
            <p className="font-ui text-xs uppercase tracking-[0.2em] text-black/45">
              Loading the editorial desk...
            </p>
          </div>
        )}

        {/* Error state */}
        {!loading && error && (
          <div className="py-16 text-center">
            <p className="font-serif text-2xl">
              The journal is temporarily unavailable.
            </p>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && articles.length === 0 && (
          <div className="py-16 text-center">
            <p className="font-ui text-[10px] uppercase tracking-[0.2em] text-[var(--color-burgundy)]">
              The Editorial Desk
            </p>

            <h3 className="mt-4 font-serif text-3xl">
              New stories are on their way.
            </h3>

            <p className="mt-3 text-sm text-black/50">
              Published essays and explorations will appear here.
            </p>
          </div>
        )}

        {/* Published articles */}
        {!loading && !error && articles.length > 0 && (
          <>
            {/* Featured article */}
            {featured && (
              <motion.article
                className="grid grid-cols-1 border-b border-black/25 pb-8 md:grid-cols-12 md:gap-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <Link
                  to={`/blog/${featured.slug}`}
                  className="group relative mb-6 flex min-h-[260px] items-center justify-center overflow-hidden bg-[var(--color-burgundy)] p-8 transition-opacity hover:opacity-90 md:col-span-5 md:mb-0"
                >
                  {featured.cover_image_url && (
                    <>
                      <img
                        src={featured.cover_image_url}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/60" />
                    </>
                  )}

                  <div className="relative text-center">
                    <p className="mb-4 font-ui text-[10px] uppercase tracking-[0.25em] text-white/60">
                      Featured Story
                    </p>

                    <h3
                      className="text-6xl uppercase leading-[0.9] text-white md:text-7xl"
                      style={{ fontFamily: "var(--font-condensed)" }}
                    >
                      {featured.title}
                    </h3>

                    <p className="mt-5 font-ui text-[9px] uppercase tracking-widest text-white/50">
                      {featured.category}
                    </p>

                    <span className="mt-6 inline-flex items-center gap-2 font-ui text-[10px] uppercase tracking-widest text-white">
                      Read the story
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </Link>

                <div className="flex flex-col justify-center md:col-span-7">
                  <div className="mb-4 flex flex-wrap items-center gap-3 font-ui text-[9px] uppercase tracking-[0.17em] text-[var(--color-burgundy)]">
                    <span>{featured.category}</span>
                    <span className="text-black/25">✦</span>
                    <span className="text-black/40">
                      {featured.reading_time} min read
                    </span>
                  </div>

                  <Link to={`/blog/${featured.slug}`}>
                    <h3
                      className="text-4xl leading-tight transition-colors hover:text-[var(--color-burgundy)] md:text-5xl"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {featured.title}
                    </h3>
                  </Link>

                  <p className="mt-5 max-w-2xl text-lg leading-relaxed text-black/65">
                    {featured.excerpt}
                  </p>

                  <Link
                    to={`/blog/${featured.slug}`}
                    className="mt-6 inline-flex w-fit items-center gap-2 font-ui text-[10px] uppercase tracking-widest text-[var(--color-burgundy)] hover:underline"
                  >
                    Read full article
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </motion.article>
            )}

            {/* Remaining articles */}
            <div className="grid grid-cols-1 md:grid-cols-2">
              {remaining.map((article, index) => (
                <motion.article
                  key={article.id}
                  className={`py-7 ${
                    index % 2 === 0
                      ? "border-b border-black/20 md:border-r md:pr-8"
                      : "border-b border-black/20 md:pl-8"
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-ui text-[9px] uppercase tracking-[0.18em] text-[var(--color-burgundy)]">
                      {article.category}
                    </span>

                    <span className="font-ui text-[9px] text-black/40">
                      No. {String(index + (featured ? 2 : 1)).padStart(2, "0")}
                    </span>
                  </div>

                  <Link to={`/blog/${article.slug}`}>
                    {article.cover_image_url && (
                      <img
                        src={article.cover_image_url}
                        alt=""
                        loading="lazy"
                        className="mb-5 aspect-[16/9] w-full object-cover"
                      />
                    )}

                    <h3
                      className="text-3xl leading-tight transition-colors hover:text-[var(--color-burgundy)] md:text-4xl"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {article.title}
                    </h3>
                  </Link>

                  <p className="mt-3 text-base leading-relaxed text-black/60 md:text-lg">
                    {article.excerpt}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-black/15 pt-4">
                    <span className="font-ui text-[9px] uppercase tracking-widest text-black/40">
                      {article.reading_time} min read
                    </span>

                    <Link
                      to={`/blog/${article.slug}`}
                      className="inline-flex items-center gap-1 font-ui text-[9px] uppercase tracking-widest text-[var(--color-burgundy)] hover:underline"
                    >
                      Read article
                      <ArrowUpRight size={12} />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          </>
        )}

        {/* All articles link */}
        <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t-2 border-[var(--color-ink)] pt-7 sm:flex-row">
          <p className="font-ui text-[9px] uppercase tracking-widest text-black/40">
            The record of ideas, research, and creative work
          </p>

          <Link
            to="/blog"
            className="group inline-flex items-center gap-3 border border-[var(--color-ink)] px-6 py-4 font-ui text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)]"
          >
            Explore all articles

            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

      </div>
    </section>
  );
}
