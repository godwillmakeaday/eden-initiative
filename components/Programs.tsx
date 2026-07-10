import Reveal from "./Reveal";
import { LeafFrame, SectionHeader } from "./ui";
import { programs } from "@/lib/data";

const variants = ["a", "b", "c"] as const;

export default function Programs() {
  return (
    <section id="programs" className="scroll-mt-20 bg-moss/60 py-20 sm:py-24">
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Programs"
            title="Programs taking root"
            lede="Our founding programs are being prepared for launch. Each one is designed to be practical, local, and repeatable — greening that people can see, join, and sustain."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, i) => (
            <Reveal key={program.title} delay={(i % 3) * 90}>
              <article className="group flex h-full flex-col rounded-2xl border border-canopy/10 bg-paper p-6 transition-all hover:-translate-y-1 hover:shadow-lift">
                <div className="flex items-start justify-between gap-4">
                  <LeafFrame
                    variant={variants[i % 3]}
                    className="h-14 w-14 shrink-0 transition-transform group-hover:scale-105"
                  />
                  <span className="rounded-full bg-moss px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-pine">
                    Coming Soon
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-canopy">
                  {program.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-bark">
                  {program.description}
                </p>
                <button
                  type="button"
                  className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-leaf transition-colors hover:text-canopy"
                >
                  Explore Program
                  <svg
                    viewBox="0 0 20 20"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 10h12m0 0-4.5-4.5M16 10l-4.5 4.5" />
                  </svg>
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
