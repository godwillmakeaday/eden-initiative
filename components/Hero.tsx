import { brand } from "@/lib/data";
import { LeafMark } from "./ui";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Soft organic backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-48 h-[34rem] w-[34rem] rounded-leaf-b bg-moss"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-56 -left-40 h-[28rem] w-[28rem] rounded-leaf-c bg-fern/30"
      />

      <div className="relative mx-auto grid max-w-shell items-center gap-12 px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:pb-28">
        <div>
          <p className="hero-rise hero-rise-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
            <LeafMark className="h-4 w-4" />
            Environmental &amp; Ecological Organization
          </p>

          <h1 className="hero-rise hero-rise-2 mt-5 font-display text-5xl font-bold leading-[0.98] tracking-tight text-canopy sm:text-6xl lg:text-7xl">
            EDEN
            <br />
            INITIATIVE
          </h1>

          <p className="hero-rise hero-rise-3 mt-4 font-display text-xl font-medium text-leaf sm:text-2xl">
            {brand.tagline}
          </p>

          <p className="hero-rise hero-rise-3 mt-5 max-w-xl text-base leading-relaxed text-bark sm:text-lg">
            EDEN INITIATIVE exists solely to address environmental and
            ecological problems — through ecological restoration,
            environmental awareness, climate-conscious action, and
            community-based sustainability. {brand.phrases.restore}
          </p>

          <div className="hero-rise hero-rise-4 mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#join"
              className="rounded-full bg-leaf px-7 py-3.5 text-sm font-semibold text-paper shadow-card transition-all hover:-translate-y-0.5 hover:bg-sprout hover:shadow-lift"
            >
              Join the Mission
            </a>
            <a
              href="#about"
              className="rounded-full border border-canopy/25 px-7 py-3.5 text-sm font-semibold text-canopy transition-colors hover:border-leaf hover:text-leaf"
            >
              Learn More
            </a>
          </div>

          <p className="hero-rise hero-rise-4 mt-8 text-sm font-medium text-bark">
            {brand.phrases.action} {brand.phrases.safer}
          </p>
        </div>

        {/* Signature leaf-cut visual */}
        <div className="hero-rise hero-rise-3 relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="leaf-drift relative aspect-[4/5] w-full overflow-hidden rounded-leaf-a bg-gradient-to-br from-sprout via-leaf to-canopy shadow-lift">
            {/* Growth rings */}
            <div
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="h-[85%] w-[85%] rounded-leaf-b border border-paper/15" />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="h-[60%] w-[60%] rounded-leaf-c border border-paper/20" />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center text-paper/25"
            >
              <LeafMark className="h-24 w-24" />
            </div>
          </div>

          <figure className="absolute -bottom-5 left-1/2 w-[85%] -translate-x-1/2 rounded-2xl border border-canopy/10 bg-paper/95 px-5 py-4 shadow-card backdrop-blur">
            <blockquote className="text-sm font-medium leading-snug text-canopy">
              “{brand.phrases.preserve}”
            </blockquote>
            <figcaption className="mt-1 text-xs text-bark">
              The Eden commitment
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
