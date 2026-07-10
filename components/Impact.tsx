import Reveal from "./Reveal";
import { SectionHeader } from "./ui";
import { brand, impactGoals } from "@/lib/data";

export default function Impact() {
  return (
    <section id="impact" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Impact"
            title="What we are setting out to do"
            lede="These are our founding-season goals — the measurable commitments we will grow into, and report on, as the initiative takes root."
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {impactGoals.map((goal, i) => (
            <Reveal key={goal.label} delay={i * 80}>
              <div className="flex h-full flex-col items-center rounded-2xl border border-canopy/10 bg-gradient-to-b from-paper to-moss/70 px-4 py-8 text-center transition-all hover:-translate-y-1 hover:shadow-card">
                <p className="font-display text-3xl font-bold tracking-tight text-canopy sm:text-4xl">
                  {goal.value}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-3 h-px w-8 bg-leaf/50"
                />
                <p className="mt-3 text-sm font-medium leading-snug text-bark">
                  {goal.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-10 text-center text-sm font-semibold uppercase tracking-[0.18em] text-leaf">
            {brand.phrases.restore}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
