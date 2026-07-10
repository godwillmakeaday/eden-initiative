import { brand, missionAreas, navLinks } from "@/lib/data";
import { LeafMark } from "./ui";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-canopy text-paper">
      <div className="mx-auto max-w-shell px-5 py-16 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.9fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-leaf-a bg-leaf text-paper">
                <LeafMark className="h-5 w-5" />
              </span>
              <span className="font-display text-lg font-bold tracking-wide">
                EDEN INITIATIVE
              </span>
            </div>
            <p className="mt-3 font-display text-sm font-medium text-fern">
              {brand.tagline}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-fern/75">
              {brand.phrases.restore} {brand.phrases.preserve}
            </p>
          </div>

          <nav aria-label="Quick links">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-fern">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-paper/80 transition-colors hover:text-fern"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#join"
                  className="text-sm font-semibold text-fern transition-colors hover:text-paper"
                >
                  Join the Mission
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-fern">
              Mission Areas
            </h3>
            <ul className="mt-4 grid gap-2.5 text-sm text-paper/80 sm:grid-cols-1">
              {missionAreas.map((area) => (
                <li key={area.title}>{area.title}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-2 border-t border-fern/15 pt-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-xs text-fern/70">
            © {year} EDEN INITIATIVE. All rights reserved.
          </p>
          <p className="text-xs font-medium text-fern/70">
            {brand.phrases.safer}
          </p>
        </div>
      </div>
    </footer>
  );
}
