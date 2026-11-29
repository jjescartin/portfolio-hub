# Design

## Context

There are two pill implementations today:
- **`WorkExperience.tsx`:** `PILL`, `PILL_HI` (dark role highlight) and `PILL_LO` (light outlined) classes, used by the visible list and a hidden measuring copy for the phone and short-desktop "+N more".
- **`Projects.tsx`:** `StackPills` with dark pills (`bg-neutral-900`), wrapping on desktop or one sideways-scrolling row with `scroll`.

Category colors live in `WorkExperience.tsx` (`DOT`, `TAB_ACTIVE`). The site has 102 distinct tech names. Matching them against Simple Icons gives 59 automatic hits, about 65 after curation. Java, Playwright and AWS S3 aren't available because of trademark removals, and concepts such as CQRS, RLS and Service Layer have no logo.

## Goals / Non-Goals

**Goals:**
- One `TechPill` with a light base and a glow highlight.
- A logo or category dot in a fixed leading slot.
- A data-driven registry with aliases.
- No layout regressions: phone "+N more", the Projects scrolling footer and the short-desktop fit.

**Non-Goals:**
- Hover or click.
- Changes to skill or stack data.
- Experience layout.

## Decisions

### 1. Option C: logo or category dot in a fixed slot
Every pill starts with a 14–16px mark, so rows keep the same rhythm whether a tech has a logo or not.
- *Rejected, A (logo or nothing):* logo pills would look more important than concept pills (CQRS, RLS), and the concepts are the ones that signal seniority.
- *Rejected, B (generic icons for concepts):* abstract icons are hard to recognize and mostly decorative.
- *Rejected, D (no logos):* loses instant brand recognition.

| Principle | Source | Application |
|---|---|---|
| Similarity | Gestalt (NN/g, "Similarity Principle") | Same slot, same shape: pills read as one kind of thing |
| Recognition rather than recall | Nielsen heuristic #6 | Logos are recognized before the label is read |
| Visual hierarchy | NN/g, "Visual Hierarchy in UX" | Concept pills aren't demoted by a missing logo |

### 2. Light base everywhere; the role highlight is a glow
Base: a light pill with a gray border and neutral text. Projects pills change from dark to light (owner's choice).

*Revised after review:* the dark highlight was the one heavy element left and dimmed the logos. Highlighted pills now keep the light base and add a static glow (`box-shadow`, about 12px blur, in the pill's own color at about 40% opacity), a border in that color (the contrast-adjusted logo color, or the category dot color) and semibold text. The glow is the effect the owner first wanted on hover, used here where it carries meaning. The Experience pill area gets a few pixels of padding so its clipping (needed for "+N more") doesn't cut the glow.

| Principle | Source | Application |
|---|---|---|
| Isolation (Von Restorff) effect | *Laws of UX* | The glowing pills stand out among plain ones |
| Use of Color | WCAG 2.2 SC 1.4.1 (A) | Semibold text and sort order back up the color cue |

| Principle | Source | Application |
|---|---|---|
| Consistency and standards | Nielsen heuristic #4 | One pill look across panels |
| Brand-color fidelity | Most brand colors are designed for light backgrounds | Fewer logos need adjusting on a light base |

### 3. Logo color adjusted for contrast, keeping the hue
`markColor(hex, background)` computes the WCAG relative-luminance contrast. Below 3:1, it steps the color toward black (on the light pill) or white (on the dark pill) until it reaches 3:1. This runs once per name at module load, not on every render. The logo is `aria-hidden`, because the pill text names the technology.
- **Strictly,** a decorative logo next to its text label isn't required content under WCAG 2.2 SC 1.4.11 (Non-text Contrast). The 3:1 target is used here for legibility, not compliance.
- *Rejected:* graying out logos that fail. That would lose the brand color for React, Supabase, Tailwind and Deno, among the most recognized logos.

### 4. Registry: `src/data/tech.ts`
`TECH: Record<string, { icon?: SimpleIcon; category: Category }>`, keyed by a normalized name, plus an `ALIASES` map ("react.js" → "react", "room database" → "room"). Hand-curated, so wrong automatic matches are fixed: "React Hook Form + Zod" doesn't get the React logo, and "Apple App Store / Google Play APIs" doesn't get the Apple logo. `lookup(name)` falls back to `{ category: undefined }`, which renders a neutral gray dot.
- `Category` and its colors move from `WorkExperience.tsx` to a shared module, so Projects can use the same category colors.
- Icons are imported by name (`import { siLaravel } from "simple-icons"`), so Vite tree-shakes the rest.

### 5. Measuring copy and sizing
`TechPill` is used in both the visible list and Experience's hidden measuring copy, so the "+N more" measurement sees the real widths. The mark size and gap are fixed per breakpoint, including `shorter-desktop`, so the measurement stays exact.

### 6. Experience pills one step larger
*Revised after review.* "What I Bring" is the tech stack showcase, so its pills (`md` size) go up one step: 15px text on phones and 16px on desktop, slightly more padding, and a 16–18px logo. Projects pills (`sm`) are unchanged, and `shorter-desktop` keeps the previous size so short laptops still fit. Size was chosen over a heavier font weight because semibold is already the role highlight's non-color cue; making every pill bolder would weaken it.

## Risks / Trade-offs

- **[Risk] Wider pills mean fewer visible on phones.** → Mitigation: the existing fit measurement adapts; check the XR and SE counts and that nothing is clipped.
- **[Risk] Short-desktop fit.** → Mitigation: re-run the every-company-and-tab check at 1024×626, 1440×626 and 1366×768.
- **[Trade-off] About 40% of pills show a dot rather than a logo.** That's accepted by design (option C), and the category color still adds meaning.
- **[Trade-off] Registry upkeep.** A new tech without an entry shows a neutral dot, and adding an entry is a one-line data edit.
- **[Risk] Bundle size.** About 50 icon paths add roughly 30–50 KB uncompressed. → Mitigation: only referenced icons are imported; check the size difference in `npm run build`.
