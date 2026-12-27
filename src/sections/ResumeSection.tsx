
import { Download, ArrowUpRight } from "lucide-react";
import { RESUME } from "../data/resume";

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

export default function ResumeSection() {
  return (
    <section
      id="resume"
      className="bg-[var(--color-paper-light)] px-4 py-16 md:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <SectionLabel>
          § Professional Record — Curriculum Vitae
        </SectionLabel>

        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-ui text-[10px] uppercase tracking-[0.2em] text-[var(--color-burgundy)]">
              Background & Qualifications
            </p>

            <h2
              className="text-[64px] font-black uppercase leading-[0.9] sm:text-[76px] md:text-[96px]"
              style={{ fontFamily: "var(--font-condensed)" }}
            >
              THE RESUME
            </h2>
          </div>

          {RESUME.pdfUrl && (
            <a
              href={RESUME.pdfUrl}
              download
              className="inline-flex w-fit items-center gap-3 bg-[var(--color-ink)] px-6 py-3 font-ui text-[10px] uppercase tracking-widest text-white transition-colors hover:bg-[var(--color-burgundy)]"
            >
              Download CV
              <Download size={15} />
            </a>
          )}
        </div>

        <DoubleRule />

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="mb-4 font-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-burgundy)]">
              Professional Profile
            </p>

            <h3
              className="text-4xl leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {RESUME.headline}
            </h3>

            <p className="mt-5 text-lg leading-relaxed text-black/65">
              {RESUME.introduction}
            </p>

            <div className="mt-7 border-t border-black/20 pt-5">
              <p className="mb-3 font-ui text-[10px] uppercase tracking-widest text-black/40">
                Core Capabilities
              </p>

              <div className="flex flex-wrap gap-2">
                {RESUME.capabilities.map((capability) => (
                  <span
                    key={capability}
                    className="border border-black/20 px-2 py-1 font-ui text-[9px] uppercase tracking-wide text-black/60"
                  >
                    {capability}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-8 md:border-l md:border-black/20 md:pl-10">
            <div>
              <h3
                className="mb-6 text-3xl uppercase"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                Education
              </h3>

              {RESUME.education.map((item, index) => (
                <div
                  key={index}
                  className="mb-8 border-b border-black/15 pb-7"
                >
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="font-ui text-[10px] uppercase tracking-widest text-[var(--color-burgundy)]">
                      {item.period}
                    </span>
                    <span className="font-ui text-[10px] uppercase tracking-widest text-black/40">
                      Education
                    </span>
                  </div>

                  <h4
                    className="mt-3 text-2xl"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {item.qualification}
                  </h4>

                  <p className="mt-1 font-ui text-xs uppercase tracking-wider text-black/55">
                    {item.institution}
                  </p>

                  <p className="mt-3 text-base leading-relaxed text-black/60">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <h3
                className="mb-6 text-3xl uppercase"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                Experience
              </h3>

              {RESUME.experience.map((item, index) => (
                <div
                  key={index}
                  className="border-b border-black/15 pb-7"
                >
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="font-ui text-[10px] uppercase tracking-widest text-[var(--color-burgundy)]">
                      {item.period}
                    </span>
                    <span className="font-ui text-[10px] uppercase tracking-widest text-black/40">
                      Experience
                    </span>
                  </div>

                  <h4
                    className="mt-3 text-2xl"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {item.role}
                  </h4>

                  <p className="mt-1 font-ui text-xs uppercase tracking-wider text-black/55">
                    {item.organization}
                  </p>

                  <p className="mt-3 text-base leading-relaxed text-black/60">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t-2 border-black pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-ui text-[9px] uppercase tracking-widest text-black/40">
              Curriculum Vitae
            </span>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 font-ui text-[10px] uppercase tracking-widest text-[var(--color-burgundy)] hover:underline"
            >
              Discuss an Opportunity
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
