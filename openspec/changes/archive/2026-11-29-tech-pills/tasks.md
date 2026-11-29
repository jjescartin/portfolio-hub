# Tasks

## 1. Registry

- [x] 1.1 Add `simple-icons` as a dependency. Move `Category` colors (dot and tab classes) into a shared module that both panels can import. Verify `npm run build` passes and Experience looks unchanged.
- [x] 1.2 Create `src/data/tech.ts` with `TECH` entries (icon + default category) for every name in `experience.ts` and `projects.ts`, an `ALIASES` map, and `lookup(name)` with a neutral fallback. Hand-check the wrong automatic matches ("React Hook Form + Zod", "Apple App Store / Google Play APIs"). Verify that every current name resolves to an entry (a quick script or a dev-only console check).
- [x] 1.3 Add `markColor(hex, bg)` (WCAG contrast; step toward black or white until 3:1). Verify that React, Supabase, Deno and JavaScript reach at least 3:1 on the light pill, and Expo on the dark pill.

## 2. Component

- [x] 2.1 Create `src/components/TechPill.tsx`: light base, dark `highlight` variant, a leading logo (`aria-hidden`) or dot, optional `category` override, no hover or pointer styles, sizes per breakpoint including `shorter-desktop`. Verify that a screen reader reads only the name.

- [x] 2.2 Replace the dark highlight with a glow: light base, semibold text, border and soft glow in the pill's own color (logo or category). Drop the dark-pill logo adjustment. Pad the Experience pill area so its clipping doesn't cut the glow, keeping alignment and the "+N more" measurement. Verify with `?role=backend`.

- [x] 2.3 Make the `md` (Experience) size one step larger on phones and desktop, keeping `shorter-desktop` as is. Re-check the Experience fit at every size and the "+N more" counts on the XR and SE.

## 3. Adoption

- [x] 3.1 Experience: render the visible pills and the hidden measuring copy with `TechPill`, with the dot color from the active tab and highlight from the role. Verify the role highlight and "+N more" on the XR and SE.
- [x] 3.2 Projects: `StackPills` renders `TechPill` (light base, registry category) for the personal stack, the company desktop row and the phone footer row (still scrolling sideways). Verify on phone and desktop.
- [x] 3.3 Update the Architecture note in `CLAUDE.md` (tech registry and shared pill). Verify the note matches the code.

## 4. Verification

- [x] 4.1 Run `npm run build` and `npm run lint`, verify both pass, and note the bundle size change.
- [x] 4.2 Check every company and tab at 1024×626, 1440×626 and 1366×768, and the Projects panel at the same sizes. Verify nothing is cut off.
- [x] 4.3 Check on iPhone XR (414×719) and iPhone SE (375×667): Experience "+N more" counts, the Projects footer row, nothing clipped, and logos legible, and the role glow isn't cut off at the edges.
