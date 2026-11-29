
import { SKILLS } from "../data/skills";

function DoubleRule() {
  return (
    <div className="mb-8 flex flex-col gap-[4px]">
      <div className="h-[2px] bg-[var(--color-ink)]" />
      <div className="h-px bg-[var(--color-ink)]" />
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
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

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="bg-[var(--color-paper)] px-4 py-14 md:px-10"
    >
      <div className="mx-auto max-w-7xl">

        <SectionLabel>
          § Classified Listings — Technical Expertise
        </SectionLabel>

        <h2
          className="mb-8 text-[52px] font-black uppercase tracking-tight sm:text-[64px] md:text-[72px]"
          style={{ fontFamily: "var(--font-condensed)" }}
        >
          TECHNICAL ARSENAL
        </h2>

        <DoubleRule />

        <div className="grid grid-cols-2 gap-px bg-black/15 md:grid-cols-4 xl:grid-cols-8">
          {SKILLS.map((skill) => (
            <div
              key={skill.name}
              className="group bg-[var(--color-paper)] p-4 transition-colors duration-200 hover:bg-[var(--color-paper-light)]"
            >
              <div className="mb-1 font-ui text-[9px] uppercase tracking-[0.15em] text-black/40">
                {skill.role}
              </div>

              <h3
                className="mb-3 text-xl font-black uppercase leading-none tracking-tight text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-burgundy)]"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                {skill.name}
              </h3>

              <div className="flex flex-wrap gap-1">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-black/20 px-1.5 py-0.5 font-ui text-[8px] uppercase tracking-wider text-black/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-4 text-right font-ui text-[9px] uppercase tracking-widest text-black/35">
          Technologies I work with and continue to explore
        </p>
      </div>
    </section>
  );
}
