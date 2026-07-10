# EDEN INITIATIVE

**Dedicated to Greening Our World** — the founding website for the EDEN INITIATIVE environmental and ecological organization.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS 3
- Self-hosted fonts via `@fontsource-variable` (Bricolage Grotesque display, Figtree body)
- No other runtime dependencies; the site prerenders fully static

## Deploy (Termux → GitHub → Vercel)

```bash
git init
git add .
git commit -m "EDEN INITIATIVE — founding site v1"
git remote add origin <your-repo-url>
git push -u origin main
```

Import the repository in Vercel — no environment variables or configuration needed. The build runs on Vercel; nothing needs to compile locally.

## Editing content

All copy lives in one file: `lib/data.ts` — brand phrases, nav, mission areas,
programs, impact goals, partners, articles, and contact details. Components in
`components/` render whatever that file contains.

## Design system

- **Palette:** canopy `#0B3B2A` · pine `#12503A` · leaf `#2E8F5B` · sprout `#3FA96C` · fern `#BFE3CC` · moss `#EEF5EC` · paper `#FBFCF7` · ink `#16241C` · bark `#5C6B60` · sun `#E9BA4B` (sparing accent). Tokens are defined in `tailwind.config.ts`.
- **Type:** Bricolage Grotesque Variable for display, Figtree Variable for body/UI.
- **Signature device:** organic "leaf-cut" frames (`rounded-leaf-a/b/c` in the Tailwind config, `LeafFrame` in `components/ui.tsx`). Every future photograph slots into one of these frames — swap the gradient `div` for an `<Image>` when real photos arrive.
- **Motion:** one hero load sequence plus IntersectionObserver scroll reveals (`components/Reveal.tsx`); `prefers-reduced-motion` is fully respected.

## Planned upgrades

Real photography in the leaf frames, live program pages, donation flow, blog
articles, volunteer database (wire `VolunteerForm.tsx` to an API route), and
partner pages.
