# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal portfolio hub for Joallen Escartin, live at https://allenesc.onrender.com (Render **Static Site**, auto-deploys on push to `main`). It has two jobs: a hiring hub for recruiters/interviewers, and proof of AI-native practice. The site itself is built spec-driven with Claude Code. New projects get added to it over time.

Static hosting means everything runs in the browser: no server, no API keys, no backend calls.

## Workflow

- **Spec-driven with OpenSpec.** Every change starts as an OpenSpec change proposal in `openspec/` and gets reviewed before any code is written. Implement against the proposal's acceptance criteria, then archive it into the specs.
- **Mobile-first.** Design and check every UI change on a phone layout before desktop. The owner tests on an iPhone XR, so use its Safari viewport (~414×719). Also check iPhone SE (667px tall) and iPhone 16 heights.
- **Light theme only.** Don't use Tailwind `dark:` classes. Only the Contact panel is dark, and the nav switches color through `tone` in `src/data/navigation.ts`.

## Commands

```bash
npm run dev       # Vite dev server
npm run build     # tsc -b (type check) + vite build -> dist/
npm run lint      # ESLint
npm run preview   # serve the built dist/
```

There is no test runner. Use `npm run build` and `npm run lint` to verify changes.

## Architecture

React 19 + TypeScript + Vite + Tailwind CSS v4 (via `@tailwindcss/vite`, configured in CSS with no tailwind config file). Headless UI is a dependency.

**Full-screen panel "slideshow", not a scrolling page.** `html`/`body` have `overflow: hidden` (`src/index.css`). `App.tsx` renders four `Panel`s, each `position: fixed` and stacked by z-index. `useSnapScroll` (`src/hooks/useSnapScroll.ts`) takes over wheel, touch, and keyboard input and moves one panel at a time. Things to know:
- The 900ms transition duration in `useSnapScroll.ts` has to match the `duration-[900ms]` class in `Panel.tsx`.
- An inner area that should scroll natively must have the `data-scrollable` attribute. Without it, wheel and swipe events change the panel instead.
- Inactive panels are `inert`.
- The URL hash (`#work`, `#projects`, …) tracks the current panel. Hash updates keep the `?role=` query string.
- Each panel's content has to fit within `100dvh` on short phones. Handle that with height-based padding and hiding, not page scroll.

**Two parallel section lists.** `src/data/panels.ts` holds the hash ids, and `src/data/navigation.ts` holds the nav labels and light/dark `tone`. They line up by index, so a section change has to update both, plus the `Panel` list in `App.tsx`.

**Role-aware content (`?role=`).** `src/hooks/useRoles.ts` normalizes the query param: it lowercases, strips spaces, `-` and `_`, and drops a trailing developer/engineer/programmer/dev. It then resolves aliases and falls back to `fullstack`. `src/data/roles.ts` maps each role key to:
- a display title (shown in Hero)
- a `RoleProfile`, which sets which company appears first, the order of skill category tabs, and which pills are highlighted in Work Experience

Projects are not role-aware. They look the same for every role.

**Content lives in data files.** Experience is in `src/data/experience.ts`, where array order is display order: companies newest first, skills most important first. Companies list skills by `Category` and include "How I work" practices (`aiNative` gets the teal accent). Projects live in `src/data/projects.ts` as two lists. Personal projects each use one composite device-mockup image (phones plus monitor) from `public/`. Company projects have no images or links. They show title, type, company, description, a faded preview of the first responsibilities, and the stack; "View more" opens a Headless UI `Dialog` with the full list (sized to fit, never scrolls). `useSnapScroll` ignores input inside `[role="dialog"]`. When a list is empty its tab is hidden, and with only one non-empty list there is no tab row.

**Tech pills.** Every tech stack pill (Experience skills, both Projects tabs) is `src/components/TechPill.tsx`. It looks the name up in `src/data/tech.ts`: a registry of lowercase names, plus `ALIASES`, mapping to a Simple Icons logo (imported by name, so only used icons are bundled) and a default category. With no logo it shows a category-color dot, and unknown names get a gray dot. A new tech in `experience.ts` or `projects.ts` needs a one-line registry entry to get its logo. Logo colors are adjusted for legibility by `src/lib/color.ts`. Category labels and colors live in `src/data/categories.ts`. Pills are deliberately static: no hover, no click.

**Design pattern:** a vertical stack on mobile and a Z-pattern layout on desktop (`md:` breakpoint and up).
