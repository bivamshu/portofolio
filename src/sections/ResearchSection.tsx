
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { RESEARCH_AREAS } from "../data/research";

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

export default function ResearchSection() {
  return (
    <section
      id="research"
      className="bg-[var(--color-ink)] px-4 py-16 text-[var(--color-paper-light)] md:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <SectionLabel>
          § Research Desk — Areas of Exploration
        </SectionLabel>

        <div className="mb-8">
          <p className="mb-2 font-ui text-[10px] uppercase tracking-[0.2em] text-[#C98B78]">
            Beyond the Code
          </p>

          <h2
            className="text-[58px] font-black uppercase leading-[0.9] tracking-tight sm:text-[72px] md:text-[90px]"
            style={{ fontFamily: "var(--font-condensed)" }}
          >
            QUESTIONS
            <br />
            WORTH PURSUING
          </h2>
        </div>

        <DoubleRule />

        <div className="grid grid-cols-1 gap-0 md:grid-cols-2">
          {RESEARCH_AREAS.map((area, index) => (
            <motion.article
              key={area.number}
              className={`border-b border-white/20 py-7 ${
                index === 0
                  ? "md:col-span-2"
                  : index % 2 === 1
                    ? "md:border-r md:pr-8"
                    : "md:pl-8"
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="font-ui text-[10px] tracking-[0.2em] text-[#C98B78]">
                  {area.category}
                </span>
                <span className="font-ui text-[10px] text-white/35">
                  {area.number}
                </span>
              </div>

              <div className="flex items-start justify-between gap-3">
                <h3
                  className="max-w-md text-3xl uppercase leading-[1.05] text-[var(--color-paper-light)] md:text-4xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {area.url ? (
                    <a href={area.url} target="_blank" rel="noreferrer" className="hover:underline">
                      {area.title}
                    </a>
                  ) : (
                    area.title
                  )}
                </h3>

                {area.url && (
                  <ArrowUpRight
                    size={20}
                    className="mt-1 shrink-0 text-white/40"
                  />
                )}
              </div>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/60 md:text-lg">
                {area.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {area.topics.map((topic) => (
                  <span
                    key={topic}
                    className="border border-white/20 px-2 py-1 font-ui text-[9px] uppercase tracking-wider text-white/55"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              <p className="mt-5 font-ui text-[9px] uppercase tracking-[0.18em] text-[#C98B78]">
                {area.status}
              </p>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 border-l-2 border-[#C98B78] pl-5">
          <p
            className="max-w-3xl text-xl italic leading-relaxed text-white/75 md:text-2xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            "Curiosity is not limited to a discipline. Understanding one
            field often begins with asking questions about another."
          </p>
        </div>
      </div>
    </section>
  );
}
