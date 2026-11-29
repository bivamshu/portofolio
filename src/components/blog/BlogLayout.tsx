
import { Link, NavLink, Outlet } from "react-router-dom";

function BlogLayout() {
  return (
    <div className="min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)]">
      <header className="border-b-2 border-[var(--color-ink)] px-6 py-5 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 md:flex-row md:items-center">
          <Link to="/" className="group">
            <p className="font-ui text-[9px] uppercase tracking-[0.2em] text-[var(--color-burgundy)]">
              The Computational Chronicle
            </p>

            <span
              className="text-3xl uppercase leading-none"
              style={{ fontFamily: "var(--font-condensed)" }}
            >
              The Journal
            </span>
          </Link>

          <nav className="flex items-center gap-6 font-ui text-[10px] uppercase tracking-[0.15em]">
            <NavLink
              to="/blog"
              end
              className={({ isActive }) =>
                isActive
                  ? "text-[var(--color-burgundy)]"
                  : "text-black/60 hover:text-[var(--color-burgundy)]"
              }
            >
              All Articles
            </NavLink>

            <Link
              to="/#about"
              className="text-black/60 hover:text-[var(--color-burgundy)]"
            >
              About
            </Link>

            <Link
              to="/#contact"
              className="text-black/60 hover:text-[var(--color-burgundy)]"
            >
              Contact
            </Link>
          </nav>
        </div>
      </header>

      <Outlet />

      <footer className="border-t-2 border-[var(--color-ink)] px-6 py-8 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-[9px] uppercase tracking-[0.16em] text-black/45 sm:flex-row">
          <span>The Computational Chronicle</span>
          <span>Ideas. Research. Exploration.</span>
          <Link to="/" className="hover:text-[var(--color-burgundy)]">
            Return to portfolio ↗
          </Link>
        </div>
      </footer>
    </div>
  );
}

export default BlogLayout;
