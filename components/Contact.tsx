import Reveal from "./Reveal";
import { SectionHeader } from "./ui";
import { contact } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Contact"
            title="Reach the Initiative"
            lede="Questions, ideas, partnerships, media — we read everything. Reach out and let’s green something together."
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          <Reveal>
            <a
              href={`mailto:${contact.email}`}
              className="block h-full rounded-2xl border border-canopy/10 bg-moss/60 p-6 text-center transition-all hover:-translate-y-1 hover:shadow-card"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-leaf">
                Email
              </p>
              <p className="mt-2 break-all font-display text-base font-semibold text-canopy">
                {contact.email}
              </p>
            </a>
          </Reveal>
          <Reveal delay={80}>
            <div className="h-full rounded-2xl border border-canopy/10 bg-moss/60 p-6 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-leaf">
                Phone
              </p>
              <p className="mt-2 font-display text-base font-semibold text-canopy">
                {contact.phone}
              </p>
            </div>
          </Reveal>
          <Reveal delay={160}>
            <div className="h-full rounded-2xl border border-canopy/10 bg-moss/60 p-6 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-leaf">
                Location
              </p>
              <p className="mt-2 font-display text-base font-semibold text-canopy">
                {contact.location}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {contact.socials.map((social) => (
              <span
                key={social.label}
                className="rounded-full border border-canopy/15 px-4 py-2 text-xs font-medium text-bark"
              >
                <span className="font-semibold text-canopy">
                  {social.label}
                </span>{" "}
                · {social.handle}
              </span>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-bark/70">
            Social channels launching alongside our founding programs.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
