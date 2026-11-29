
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

function DoubleRule() {
  return (
    <div className="flex flex-col gap-[5px]">
      <div className="h-[2px] bg-[var(--color-ink)]" />
      <div className="h-px bg-[var(--color-ink)]" />
    </div>
  );
}

function Rule({ className = "" }: { className?: string }) {
  return (
    <div className={`h-px w-full bg-black/20 ${className}`} />
  );
}

export default function HeroSection() {
  return (
    <section id="hero" className="px-4 py-10 md:px-10">
      <div className="mx-auto max-w-7xl">
        <DoubleRule />

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">

          {/* Left column: headline and introduction */}
          <motion.div
            className="md:col-span-7 md:border-r md:border-black/20 md:pr-10"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="mb-3 flex items-center gap-3">
              <div className="h-px w-6 bg-[var(--color-burgundy)]" />

              <span className="font-ui text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--color-burgundy)]">
                ✦ The Developer's Edition
              </span>
            </div>

            <h2
              className="mb-6 text-[64px] font-black uppercase leading-[0.88] tracking-[-1px] text-[var(--color-ink)] sm:text-[76px] md:text-[82px] xl:text-[105px]"
              style={{ fontFamily: "var(--font-condensed)" }}
            >
              Computer
              <br />
              Science.
              <br />
              Software
              <br />
              Engineering.
              <br />
              Endless
              <br />
              Curiosity.
            </h2>

            <Rule className="mb-5" />

            <p className="max-w-lg text-lg leading-relaxed text-black/65 md:text-xl">
              I'm a computer science student interested in building software,
              understanding how technology works, and turning ideas into
              practical projects. This is where I document what I'm learning
              and what I'm building.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#works"
                className="inline-flex items-center gap-2 bg-[var(--color-ink)] px-6 py-3 font-ui text-[11px] uppercase tracking-widest text-[var(--color-paper-light)] transition-colors duration-300 hover:bg-[var(--color-burgundy)]"
              >
                Explore My Work
                <ArrowRight size={13} />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-[var(--color-ink)] px-6 py-3 font-ui text-[11px] uppercase tracking-widest text-[var(--color-ink)] transition-colors duration-300 hover:bg-[var(--color-ink)] hover:text-[var(--color-paper-light)]"
              >
                Get in Touch
              </a>
            </div>

            {/* Editorial byline */}
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-black/15 pt-4">
              {["Computer Science", "Software Development", "Technology", "Research & Learning"].map((label) => (
                <span
                  key={label}
                  className="font-ui text-[10px] uppercase tracking-[0.16em] text-black/40"
                >
                  {label}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right column: portrait */}
          <motion.div
            className="md:col-span-5 md:pl-2 lg:pl-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="mb-3 text-right font-ui text-[10px] uppercase tracking-widest text-black/35">
              Cover Story — Kathmandu, Nepal
            </div>

            <div className="relative flex aspect-[3/4] max-h-[580px] items-center justify-center overflow-hidden border border-black/15 bg-[#D8CDBB]">
              <div className="text-center">
                <div
                  className="text-8xl text-black/25"
                  style={{ fontFamily: "var(--font-blackletter)" }}
                >
                  Y
                </div>

                <p className="mt-3 font-ui text-[10px] uppercase tracking-[0.25em] text-black/40">
                  Your Portrait
                </p>

                <p className="mt-1 font-ui text-[9px] uppercase tracking-widest text-black/30">
                  Photograph to be added
                </p>
              </div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />

              <div className="absolute bottom-4 left-4 font-ui text-[10px] uppercase tracking-widest text-black/55">
                Kathmandu, Nepal
              </div>
            </div>

            <div
              className="mt-4 border-l-2 border-[var(--color-burgundy)] pl-4 text-base italic leading-relaxed text-black/60"
              style={{ fontFamily: "var(--font-display)" }}
            >
              "The best way to understand technology is to build with it,
              question it, and keep learning."
            </div>
          </motion.div>
        </div>

        <Rule className="mt-12" />
      </div>
    </section>
  );
}
