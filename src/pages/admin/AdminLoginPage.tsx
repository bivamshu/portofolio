
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import { signIn } from "../../lib/auth";

export default function AdminLoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      await signIn(email.trim(), password);

      navigate("/admin", { replace: true });
    } catch (err) {
      console.error("Login failed:", err);

      setError(
        "Unable to sign in. Check your email and password."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--color-paper)] px-6 py-16">
      <div className="w-full max-w-md">

        {/* Branding */}
        <header className="mb-10 text-center">
          <Link
            to="/"
            className="font-ui text-[10px] uppercase tracking-[0.2em] text-black/45 transition-colors hover:text-[var(--color-burgundy)]"
          >
            ← The Computational Chronicle
          </Link>

          <p className="mt-12 font-ui text-[10px] uppercase tracking-[0.25em] text-[var(--color-burgundy)]">
            Editorial Administration
          </p>

          <h1
            className="mt-4 text-5xl leading-none"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Welcome Back.
          </h1>

          <p className="mt-4 text-sm text-black/55">
            Sign in to manage your journal.
          </p>
        </header>

        {/* Login form */}
        <form
          onSubmit={handleSubmit}
          className="border-y-2 border-[var(--color-ink)] py-8"
        >
          <div className="mb-6">
            <label
              htmlFor="email"
              className="mb-2 block font-ui text-[10px] uppercase tracking-[0.18em] text-black/60"
            >
              Email address
            </label>

            <input
              id="email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="author@example.com"
              className="w-full border border-black/25 bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--color-burgundy)]"
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="password"
              className="mb-2 block font-ui text-[10px] uppercase tracking-[0.18em] text-black/60"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              className="w-full border border-black/25 bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--color-burgundy)]"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="mb-5 border-l-2 border-[var(--color-burgundy)] bg-[var(--color-burgundy)]/5 px-4 py-3 text-sm text-[var(--color-burgundy)]"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[var(--color-ink)] px-6 py-4 font-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-paper)] transition-colors hover:bg-[var(--color-burgundy)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Enter the newsroom"}
          </button>
        </form>

        <p className="mt-6 text-center font-ui text-[9px] uppercase tracking-[0.15em] text-black/35">
          Authorized authors only
        </p>
      </div>
    </main>
  );
}
