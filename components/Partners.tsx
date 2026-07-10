import Reveal from "./Reveal";
import { SectionHeader } from "./ui";
import { partners } from "@/lib/data";

export default function Partners() {
  return (
    <section id="partners" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Partners"
            title="Greening is a shared project"
            lede="EDEN INITIATIVE is building a coalition of institutions and people who believe a greener world is worth working for. If your organization shares this mission, the door is open."
            align="center"
          />
        </Reveal>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {partners.map((partner, i) => (
            <Reveal key={partner.title} delay={(i % 4) * 70}>
              <div className="rounded-2xl border border-canopy/10 bg-moss/60 px-6 py-4 text-center transition-all hover:-translate-y-0.5 hover:border-leaf/40 hover:bg-moss">
                <p className="font-display text-sm font-semibold text-canopy">
                  {partner.title}
                </p>
                <p className="mt-1 text-xs text-bark">{partner.note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-10 text-center">
            <a
              href="#contact"
              className="inline-block rounded-full border border-leaf px-7 py-3 text-sm font-semibold text-leaf transition-colors hover:bg-leaf hover:text-paper"
            >
              Partner with Eden
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
