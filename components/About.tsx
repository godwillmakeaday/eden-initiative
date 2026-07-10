import Reveal from "./Reveal";
import { LeafFrame, SectionHeader } from "./ui";
import { brand } from "@/lib/data";

const pillars = [
  {
    title: "Environmental protection",
    text: "Defending the air, water, soil, and green cover that every community depends on.",
  },
  {
    title: "Ecological restoration",
    text: "Helping damaged land and ecosystems recover — practically, patiently, measurably.",
  },
  {
    title: "Public awareness",
    text: "Turning environmental knowledge into everyday culture, from classrooms to marketplaces.",
  },
  {
    title: "Practical greening projects",
    text: "Trees planted, streets cleaned, spaces restored — visible work people can join and trust.",
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-moss/60 py-20 sm:py-24">
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="order-2 lg:order-1">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <LeafFrame variant="b" className="aspect-square w-full shadow-lift" />
              <LeafFrame
                variant="c"
                className="absolute -bottom-8 -right-4 hidden h-36 w-36 border-4 border-moss shadow-card sm:block"
              />
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <SectionHeader
                eyebrow="Who We Are"
                title="Renewal is the work"
                lede="EDEN INITIATIVE is focused on environmental protection, ecological restoration, public awareness, and practical greening projects — the everyday work of making the environment whole again."
              />
            </Reveal>

            <Reveal delay={100}>
              <blockquote className="mt-8 border-l-2 border-leaf pl-5 font-display text-xl font-medium leading-relaxed text-canopy sm:text-2xl">
                The world does not only need development; it needs renewal.
                EDEN INITIATIVE exists to restore the relationship between
                people, land, trees, water, air, and the future.
              </blockquote>
            </Reveal>

            <Reveal delay={150}>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.15em] text-leaf">
                {brand.phrases.responsibility}
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <div className="h-full rounded-2xl border border-canopy/10 bg-paper p-6 transition-all hover:-translate-y-1 hover:shadow-card">
                <h3 className="font-display text-lg font-semibold text-canopy">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-bark">
                  {p.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
