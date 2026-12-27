import { Link } from "react-router-dom";
import { usePageTitle } from "../lib/usePageTitle";

export default function NotFoundPage() {
  usePageTitle("Page not found");

  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col items-start justify-center px-6 py-24">
      <p className="font-ui text-xs uppercase tracking-widest text-[var(--color-burgundy)]">
        404 — Not Found
      </p>

      <h1
        className="mt-5 text-5xl md:text-7xl"
        style={{ fontFamily: "var(--font-display)" }}
      >
        This page isn't in print.
      </h1>

      <div className="mt-8 flex gap-6 text-sm underline">
        <Link to="/">Return to the homepage</Link>
        <Link to="/blog">Read the journal</Link>
      </div>
    </main>
  );
}
