import Reveal from "./Reveal";
import { SectionHeader } from "./ui";
import { brand, pressures } from "@/lib/data";

export default function WhyItMatters() {
  return (
    <section className="bg-canopy py-20 text-paper sm:py-24">
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Why It Matters"
            title="The pressures are real. So is the path forward."
            lede="Environmental degradation is not an abstract problem — it shows up in daily life as heat, flooding, waste, and lost green cover. But every one of these pressures has a practical answer, and every answer begins with people who act."
            tone="dark"
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pressures.map((item, i) => (
            <Reveal key={item.title} delay={(i % 4) * 80}>
              <div className="h-full rounded-2xl border border-fern/15 bg-pine/50 p-5 transition-colors hover:border-fern/40 hover:bg-pine/70">
                <h3 className="font-display text-base font-semibold text-paper">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fern/85">
                  {item.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-12 text-center font-display text-xl font-medium text-fern sm:text-2xl">
            {brand.phrases.safer}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
