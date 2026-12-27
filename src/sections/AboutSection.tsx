
import { PROFILE, JOURNEY } from "../data/profile";

function Rule({ className = "" }: { className?: string }) {
  return (
    <div className={`h-px w-full bg-black/20 ${className}`} />
  );
}

function DoubleRule({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-[4px] ${className}`}>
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

export default function AboutSection() {
  return (
    <section id="about" className="px-4 py-14 md:px-10">
      <div className="mx-auto max-w-7xl">

        <SectionLabel>
          § Feature Interview — Who Is This Developer?
        </SectionLabel>

        <h2
          className="mb-8 text-center text-[48px] font-black uppercase tracking-tight sm:text-[64px] md:text-[80px]"
          style={{ fontFamily: "var(--font-condensed)" }}
        >
          WHO IS THIS DEVELOPER?
        </h2>

        <DoubleRule className="mb-10" />

        {/* Three editorial columns */}
        <div className="grid grid-cols-1 divide-y divide-black/20 md:grid-cols-3 md:divide-x md:divide-y-0">

          {/* Biography */}
          <div className="pb-8 md:pr-8 md:pb-0">
            <h3 className="mb-4 font-ui text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-burgundy)]">
              Biography
            </h3>

            <p className="mb-4 text-[17px] leading-[1.7] text-black/75">
              <span
                className="float-left mr-2 text-6xl font-bold leading-[0.85]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {PROFILE.biography[0][0]}
              </span>
              {PROFILE.biography[0].slice(1)}
            </p>

            <p className="text-[17px] leading-[1.7] text-black/75">
              {PROFILE.biography[1]}
            </p>
          </div>

          {/* Mission */}
          <div className="py-8 md:px-8 md:py-0">
            <h3 className="mb-4 font-ui text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-burgundy)]">
              Mission
            </h3>

            <p className="text-[17px] leading-[1.7] text-black/75">
              {PROFILE.mission}
            </p>

            <div
              className="my-6 border-l-2 border-[var(--color-burgundy)] pl-4 text-xl italic leading-relaxed text-black/65"
              style={{ fontFamily: "var(--font-display)" }}
            >
              "Learn deeply. Build thoughtfully. Keep questioning."
            </div>

            <p className="text-[17px] leading-[1.7] text-black/75">
              My interests continue to evolve as I learn, experiment,
              and discover new problems worth solving.
            </p>
          </div>

          {/* Philosophy and facts */}
          <div className="pt-8 md:pl-8 md:pt-0">
            <h3 className="mb-4 font-ui text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-burgundy)]">
              Philosophy
            </h3>

            <p className="text-[17px] leading-[1.7] text-black/75">
              {PROFILE.approach}
            </p>

            <Rule className="my-5" />

            <div className="space-y-3">
              {[
                ["Location", "Kathmandu, Nepal"],
                ["Field", "Computer Science"],
                ["Focus", "Software Engineering · Game Development"],
                ["Interests", "Games · Technology · Research"],
              ].map(([label, value]) => (
                <div key={label} className="flex gap-3">
                  <span className="w-20 shrink-0 pt-0.5 font-ui text-[10px] uppercase tracking-widest text-black/40">
                    {label}
                  </span>

                  <span className="text-[15px] text-black/75">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Journey timeline */}
        <Rule className="mb-12 mt-12" />

        <SectionLabel>
          § Archive — The Journey So Far
        </SectionLabel>

        <div className="mx-auto max-w-xl">
          {JOURNEY.map((item, index) => (
            <div key={item.label} className="flex gap-5">

              <div className="flex flex-col items-center">
                <div className="flex h-11 w-12 shrink-0 items-center justify-center border border-black font-ui text-[10px] font-bold uppercase">
                  {String(index + 1).padStart(2, "0")}
                </div>

                {index < JOURNEY.length - 1 && (
                  <div className="my-1 min-h-[36px] w-px flex-1 bg-black/25" />
                )}
              </div>

              <div className="pb-7">
                <span className="font-ui text-[9px] uppercase tracking-[0.2em] text-[var(--color-burgundy)]">
                  {item.label}
                </span>

                <h3
                  className="mt-1 text-2xl font-black uppercase leading-tight"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  {item.title}
                </h3>

                <p className="mt-1 text-[15px] leading-relaxed text-black/55">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
