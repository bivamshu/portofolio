
import { Link } from "react-router-dom";
import type { BlogArticle } from "../../data/blogArticles";

type ArticleCardProps = {
  article: BlogArticle;
};

function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="group border-t border-[var(--color-ink)]/30 py-6">
      <div className="mb-3 flex items-center justify-between gap-4 text-xs uppercase tracking-[0.15em]">
        <span className="font-semibold text-[var(--color-burgundy)]">
          {article.category}
        </span>

        <span className="text-[var(--color-ink)]/60">
          {article.readingTime} min read
        </span>
      </div>

      <Link to={`/blog/${article.slug}`} className="block">
        <h2 className="font-serif text-2xl leading-tight transition-colors group-hover:text-[var(--color-burgundy)] md:text-3xl">
          {article.title}
        </h2>

        <p className="mt-3 text-sm leading-7 text-[var(--color-ink)]/75">
          {article.excerpt}
        </p>

        <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em]">
          Read article
          <span aria-hidden="true">↗</span>
        </span>
      </Link>
    </article>
  );
}

export default ArticleCard;
