
import { ArrowUpRight } from "lucide-react";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-[var(--color-ink)] px-4 py-8 text-[var(--color-paper-light)] md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 border-b border-white/20 pb-8 md:flex-row md:items-center">
          <div>
            <h2
              className="text-4xl md:text-5xl"
              style={{ fontFamily: "var(--font-blackletter)" }}
            >
              The Computational Chronicle
            </h2>
            <p className="mt-2 font-ui text-[9px] uppercase tracking-[0.2em] text-white/40">
              A record of curiosity, code, and creation.
            </p>
          </div>

          <a
            href="#hero"
            className="inline-flex w-fit items-center gap-2 border border-white/30 px-5 py-3 font-ui text-[10px] uppercase tracking-widest transition-colors hover:bg-white hover:text-black"
          >
            Back to Top
            <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-6 font-ui text-[9px] uppercase tracking-widest text-white/40 md:flex-row">
          <span>© {CURRENT_YEAR} The Computational Chronicle</span>
          <span>Designed & Developed with Curiosity</span>
          <span>Kathmandu, Nepal</span>
        </div>
      </div>
    </footer>
  );
}
