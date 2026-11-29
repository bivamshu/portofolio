
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { CONTACT } from "../data/contact";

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

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="px-4 py-16 md:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <SectionLabel>
          § Correspondence — Get in Touch
        </SectionLabel>

        <p className="mb-3 font-ui text-[10px] uppercase tracking-[0.2em] text-[var(--color-burgundy)]">
          The Next Chapter Begins Here
        </p>

        <h2
          className="max-w-5xl text-[72px] font-black uppercase leading-[0.85] sm:text-[90px] md:text-[120px]"
          style={{ fontFamily: "var(--font-condensed)" }}
        >
          LET'S
          <br />
          CONNECT.
        </h2>

        <DoubleRule />

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p
              className="max-w-2xl text-2xl leading-relaxed text-black/70 md:text-3xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Have an interesting project, an opportunity, or simply want to
              talk about technology? I'd be glad to hear from you.
            </p>

            <a
              href={`mailto:${CONTACT.email}`}
              className="mt-8 inline-flex items-center gap-3 bg-[var(--color-burgundy)] px-7 py-4 font-ui text-[11px] uppercase tracking-widest text-white transition-colors hover:bg-[var(--color-ink)]"
            >
              <Mail size={16} />
              Send Me an Email
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="md:col-span-5 md:border-l md:border-black/20 md:pl-10">
            <div className="mb-8 border-b border-black/20 pb-6">
              <p className="mb-3 font-ui text-[10px] uppercase tracking-widest text-black/40">
                Current Status
              </p>
              <p
                className="text-2xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {CONTACT.availability}
              </p>
            </div>

            <div className="mb-8 border-b border-black/20 pb-6">
              <div className="mb-3 flex items-center gap-2 text-black/40">
                <MapPin size={14} />
                <span className="font-ui text-[10px] uppercase tracking-widest">
                  Based In
                </span>
              </div>
              <p className="text-lg">{CONTACT.location}</p>
            </div>

            <div>
              <p className="mb-4 font-ui text-[10px] uppercase tracking-widest text-black/40">
                Find Me Elsewhere
              </p>

              <div className="flex flex-col">
                {CONTACT.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between border-b border-black/15 py-4"
                  >
                    <div>
                      <p className="font-ui text-xs font-semibold uppercase tracking-widest transition-colors group-hover:text-[var(--color-burgundy)]">
                        {link.label}
                      </p>
                      <p className="mt-1 text-sm text-black/50">
                        {link.value}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="text-black/35 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--color-burgundy)]"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t-2 border-black pt-5">
          <p className="text-center text-lg italic text-black/50 md:text-xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Every meaningful collaboration starts with a conversation.
          </p>
        </div>
      </div>
    </section>
  );
}
