# Tasks

## 1. Project data

- [x] 1.1 Create `src/data/projects.ts` with typed `PERSONAL_PROJECTS` (ESCend, unchanged content) and `COMPANY_PROJECTS` (fields: title, type, description, stack, responsibilities ≤ 4, optional `placeholder`). Verify `npm run build` passes.
- [x] 1.2 Add five placeholder company projects ("Project A"–"Project E", generic types like "Social Media & Engagement Platform", a one-line description, 3–4 responsibilities, a stack), each with `placeholder: true`. Verify every one has the flag.
- [x] 1.3 Filter out placeholders when `import.meta.env.PROD` is true, and export the visible lists. Verify the dev server lists 5 company projects.
- [x] 1.4 Update the Architecture note in `CLAUDE.md` (projects now live in `src/data/projects.ts`, with dev-only placeholders). Verify the old "hardcoded in Projects.tsx" line is gone.

## 2. Tabs

- [x] 2.1 In `Projects.tsx`, read projects from the data file and render the tab row only when both lists are non-empty: two equal-width text tabs ("Personal Projects · N", "Company Projects · N"), Personal first, with active = teal + bold and inactive = gray + regular. Verify that with only personal projects the panel looks identical to before.
- [x] 2.2 Add tab semantics and keyboard support (`role="tablist"`/`tab`/`tabpanel`, `aria-selected`, Left/Right arrows switch tabs while Up/Down still change panels). Verify with the keyboard and by checking the accessibility tree in DevTools.
- [x] 2.3 Store the carousel index per tab and reuse the existing pager for whichever tab is active. Verify that moving to company 03, switching to Personal and back still shows company 03.

## 3. Company project layout

- [x] 3.1 Render company projects in the same Z-pattern frame: title (plain, no accent split), type, description and stack on the left; a responsibilities card with an "NDA" badge in the image slot (same size and border as the image frame). Verify that switching tabs on desktop causes no layout shift.
- [x] 3.2 Replace the three buttons with a muted "Client work under NDA" note for company projects. Verify no links render for company projects.
- [x] 3.3 Phone layout: card first, then text, then the note. Add a `max-height: 680px` rule shrinking the frame so the tab row fits on short phones. Verify at 375×667 that the heading, tabs and the whole active project fit for both tabs.

## 4. Verification

- [x] 4.1 Run `npm run build` and `npm run lint` and verify both pass.
- [x] 4.2 Run `npm run preview` (production build) and verify the Projects panel shows no tab row, only ESCend, and looks as it did before this change.
- [x] 4.3 In the dev server, check both tabs on iPhone XR (~414×719, the owner's device) and iPhone SE (375×667) and on desktop. Verify everything fits without scrolling, the active tab is identifiable in grayscale, and the pager works per tab.

## 5. Revision after review

- [x] 5.1 Replace placeholders with the four real company projects (title, type, company, description, full responsibilities, stack) and delete `PLACEHOLDER_COMPANY`. Verify `npm run build` passes.
- [x] 5.2 Tabs: center labels, show counts as "(N)", remove the row's divider, add a teal underline on the active tab only (transparent on inactive).
- [x] 5.3 Company layout: remove the dark frame, NDA badge and NDA note. Phone order: title, type (teal) and company (`justify-between`, wrapping), description, responsibilities, stack footer. Desktop: responsibilities in the right column.
- [x] 5.4 Responsibilities preview (4 items, 3 at `max-height: 680px`) with a fade and "View more ⌄"; Headless UI `Dialog` with the full list (bottom sheet on phones, centered on desktop, no scroll). `useSnapScroll` ignores input inside `[role="dialog"]`.
- [x] 5.6 Company stack footer: one sideways-scrolling row (`data-scrollable`, right-edge fade) instead of wrapping.
- [x] 5.7 Carousel: horizontal swipe for previous/next (ignored in the stack row and modal); `useSnapScroll` ignores mostly-horizontal swipes; slide-in animation from the direction of travel (`motion-safe`, none on tab switch).
- [x] 5.5 Check on iPhone XR (414×719), iPhone SE (375×667) and desktop: both tabs fit, the modal fits every project's full list without scrolling, Esc/close/backdrop close it and return focus, and scrolling or arrow keys in the modal don't change panels. Swiping left/right changes projects with the slide, swiping the stack row only scrolls it, and vertical swipes still change panels.

## Workflow follow-up

- On archive, update the `projects` spec Purpose in `openspec/specs/projects/spec.md` to include company work.
