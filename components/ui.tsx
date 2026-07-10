// Small shared building blocks used across sections.

export function LeafMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M20 4C12 4 5.5 8.5 5.5 16.5c0 1.2.15 2.3.45 3.5C14.5 20 20 13.5 20 4Z"
        fill="currentColor"
      />
      <path
        d="M5.95 20C8.5 13.5 12.5 9.5 17 7"
        stroke="#FBFCF7"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.8"
      />
    </svg>
  );
}

/**
 * Section eyebrow + heading + optional lede, with the “growth rule”:
 * a short stem-and-leaf divider that marks every section of the page.
 */
export function SectionHeader({
  eyebrow,
  title,
  lede,
  tone = "light",
  align = "left",
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
}) {
  const dark = tone === "dark";
  return (
    <div
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <div
        className={`flex items-center gap-2 ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span
          className={`inline-block h-px w-8 ${
            dark ? "bg-fern/60" : "bg-leaf/50"
          }`}
        />
        <LeafMark
          className={`h-3.5 w-3.5 ${dark ? "text-fern" : "text-leaf"}`}
        />
        <p
          className={`text-xs font-semibold uppercase tracking-[0.2em] ${
            dark ? "text-fern" : "text-leaf"
          }`}
        >
          {eyebrow}
        </p>
      </div>
      <h2
        className={`mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl ${
          dark ? "text-paper" : "text-canopy"
        }`}
      >
        {title}
      </h2>
      {lede && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            dark ? "text-fern/90" : "text-bark"
          }`}
        >
          {lede}
        </p>
      )}
    </div>
  );
}

/**
 * Signature imagery device: an organic “leaf-cut” gradient frame.
 * Every place a real photograph will eventually live uses one of
 * these, so the placeholder state reads as identity, not absence.
 */
export function LeafFrame({
  variant = "a",
  className = "",
  children,
}: {
  variant?: "a" | "b" | "c";
  className?: string;
  children?: React.ReactNode;
}) {
  const radius =
    variant === "a"
      ? "rounded-leaf-a"
      : variant === "b"
        ? "rounded-leaf-b"
        : "rounded-leaf-c";
  return (
    <div
      className={`${radius} bg-gradient-to-br from-leaf via-pine to-canopy ${className}`}
      role="img"
      aria-label="Placeholder for a photograph of greening work"
    >
      {children}
    </div>
  );
}
