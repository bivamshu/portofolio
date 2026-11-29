
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../data/projects";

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

export default function FeaturedWorksSection() {
  return (
    <section
      id="works"
      className="px-4 py-14 md:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <SectionLabel>
          § Selected Works — Projects & Experiments
        </SectionLabel>

        <div className="mb-5 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-ui text-[10px] uppercase tracking-[0.2em] text-[var(--color-burgundy)]">
              The Portfolio
            </p>
            <h2
              className="text-[58px] font-black uppercase leading-[0.9] tracking-tight sm:text-[72px] md:text-[88px]"
              style={{ fontFamily: "var(--font-condensed)" }}
            >
              SELECTED WORKS
            </h2>
          </div>

          <p className="max-w-xs text-base leading-relaxed text-black/55 md:text-right">
            A collection of software projects, experiments, and things built
            along the way.
          </p>
        </div>

        <DoubleRule />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.number}
              className={`group border border-black/15 bg-[var(--color-paper-light)] ${
                index === 0 ? "md:col-span-2" : ""
              }`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div
                className={`relative flex min-h-[190px] items-center justify-center overflow-hidden p-8 md:min-h-[230px] ${
                  project.theme === "burgundy"
                    ? "bg-[var(--color-burgundy)]"
                    : project.theme === "ink"
                      ? "bg-[var(--color-ink)]"
                      : "bg-[#B8AA96]"
                }`}
              >
                <span className="absolute left-5 top-4 font-ui text-[10px] uppercase tracking-[0.2em] text-white/55">
                  Project No. {project.number}
                </span>

                <span
                  className="select-none text-center text-6xl uppercase leading-none text-white/90 transition-transform duration-500 group-hover:scale-105 sm:text-8xl md:text-9xl"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  {project.title}
                </span>

                <span className="absolute bottom-4 right-5 font-ui text-[9px] uppercase tracking-[0.2em] text-white/55">
                  {project.status}
                </span>
              </div>

              <div className="p-5 md:p-7">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-ui text-[9px] uppercase tracking-[0.17em] text-[var(--color-burgundy)]">
                    {project.category}
                  </span>
                  <span className="font-ui text-[9px] uppercase tracking-widest text-black/40">
                    {project.status}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3
                      className="text-3xl font-black uppercase leading-none tracking-tight md:text-4xl"
                      style={{ fontFamily: "var(--font-condensed)" }}
                    >
                      {project.title}
                    </h3>
                    <p
                      className="mt-2 text-lg italic text-black/60"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {project.subtitle}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={22}
                    className="mt-1 shrink-0 text-black/35 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--color-burgundy)]"
                  />
                </div>

                <div className="my-5 h-px bg-black/15" />

                <p className="max-w-3xl text-base leading-relaxed text-black/65 md:text-lg">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="border border-black/20 px-2.5 py-1 font-ui text-[9px] uppercase tracking-wider text-black/55"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-5 text-right font-ui text-[9px] uppercase tracking-widest text-black/35">
          A record of building, learning, and experimentation
        </p>
      </div>
    </section>
  );
}
