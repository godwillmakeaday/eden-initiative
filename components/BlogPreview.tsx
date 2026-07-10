import Reveal from "./Reveal";
import { LeafFrame, SectionHeader } from "./ui";
import { articles } from "@/lib/data";

const variants = ["a", "b", "c"] as const;

export default function BlogPreview() {
  return (
    <section id="awareness" className="scroll-mt-20 bg-moss/60 py-20 sm:py-24">
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Awareness"
            title="Ideas that grow into action"
            lede="The Eden awareness library — essays and explainers on the environmental questions that shape our shared future. First articles publishing soon."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, i) => (
            <Reveal key={article.title} delay={(i % 3) * 90}>
              <article className="group flex h-full flex-col rounded-2xl border border-canopy/10 bg-paper p-5 transition-all hover:-translate-y-1 hover:shadow-lift">
                <LeafFrame
                  variant={variants[i % 3]}
                  className="h-40 w-full transition-transform group-hover:scale-[1.02]"
                />
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.15em] text-leaf">
                  {article.category}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-canopy">
                  {article.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-bark">
                  {article.excerpt}
                </p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-bark/70">
                  Publishing soon
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
