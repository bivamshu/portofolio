
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAVIGATION } from "../../data/navigation";

export default function Masthead() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setStuck(window.scrollY > 4);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 bg-[var(--color-paper)] transition-shadow duration-300 ${
        stuck ? "shadow-[0_2px_12px_rgba(21,21,21,0.08)]" : ""
      }`}
    >
      {/* Publication metadata */}
      <div className="flex items-center justify-between gap-2 border-b border-black/20 px-3 py-2 sm:px-6 md:px-10">
        <span className="font-ui text-[8px] uppercase tracking-[0.12em] text-black/45 sm:text-[10px] sm:tracking-[0.22em]">
          Vol. I · Est. 2026
        </span>

        <span className="hidden font-ui text-[10px] uppercase tracking-[0.22em] text-black/45 sm:block">
          Kathmandu, Nepal
        </span>

        <span className="font-ui text-[8px] uppercase tracking-[0.12em] text-black/45 sm:text-[10px] sm:tracking-[0.22em]">
          Latest Edition · 2026
        </span>
      </div>

      {/* Newspaper masthead */}
      <div className="border-b-[3px] border-black px-2 py-4 text-center sm:px-4 md:py-5">
        <a href="#hero" aria-label="The Computational Chronicle home">
          <h1
            className="whitespace-nowrap text-[clamp(1.45rem,5.8vw,4.5rem)] leading-none text-black"
            style={{ fontFamily: "var(--font-blackletter)" }}
          >
            Bivamshu Khadka
          </h1>
        </a>
      </div>

      {/* Desktop navigation */}
      <nav
        aria-label="Main navigation"
        className="hidden items-center justify-center gap-1 border-b border-black/30 px-4 py-3 md:flex"
      >
        {NAVIGATION.map((item, index) => (
          <span key={item.label} className="flex items-center">
            {index > 0 && (
              <span className="mx-3 text-xs text-black/25">·</span>
            )}

            <a
              href={item.href}
              className="font-ui text-[10px] uppercase tracking-[0.15em] text-black/60 transition-colors hover:text-[var(--color-burgundy)] hover:underline hover:underline-offset-4"
            >
              {item.label}
            </a>
          </span>
        ))}
      </nav>

      {/* Mobile navigation */}
      <div className="flex items-center justify-between border-b border-black/20 px-4 py-2 md:hidden">
        <span className="font-ui text-[9px] uppercase tracking-[0.2em] text-black/45">
          Navigation
        </span>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="p-1 text-black"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="flex flex-col gap-4 border-b-2 border-black bg-[var(--color-paper)] px-5 py-5 md:hidden"
        >
          {NAVIGATION.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="font-ui text-xs uppercase tracking-[0.18em] text-black/70 transition-colors hover:text-[var(--color-burgundy)]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
