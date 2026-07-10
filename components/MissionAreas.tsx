import Reveal from "./Reveal";
import { LeafMark, SectionHeader } from "./ui";
import { brand, missionAreas } from "@/lib/data";

export default function MissionAreas() {
  return (
    <section id="mission" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Mission Areas"
            title="Where the greening happens"
            lede={`Eight fields of work, one purpose: ${brand.phrases.possibilities.toLowerCase()}`}
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {missionAreas.map((area, i) => (
            <Reveal key={area.title} delay={(i % 4) * 80}>
              <div className="group h-full rounded-2xl border border-canopy/10 bg-paper p-6 transition-all hover:-translate-y-1 hover:border-leaf/40 hover:shadow-card">
                <span className="flex h-10 w-10 items-center justify-center rounded-leaf-b bg-moss text-leaf transition-colors group-hover:bg-leaf group-hover:text-paper">
                  <LeafMark className="h-4 w-4" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold leading-snug text-canopy">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-bark">
                  {area.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
