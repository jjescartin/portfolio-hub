# Design

## Context

`src/components/Projects.tsx` currently holds both the project data (one project, ESCend) and a single carousel with a Z-pattern layout. The panel must fit within `100dvh` with no page scroll (see `panel-navigation`). The Experience panel already uses an accessible tab list (`role="tablist"`, arrow-key support), which this change mirrors in behaviour but not in look. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Two tabs with independent carousels, sharing one layout frame so switching tabs doesn't move anything.
- Make adding a project a data-only edit.
- Keep the live site visually unchanged until real company projects exist.

**Non-Goals:**
- Final active-tab styling. This change ships a WCAG-compliant baseline to refine later.
- Swipe gestures, a next-card peek, or a project index.

## Decisions

### 1. Project data in `src/data/projects.ts`
Personal and company projects become two typed arrays in one file, matching how `experience.ts` and `roles.ts` already separate content from components. Placeholders live in their own list, which is empty unless `import.meta.env.DEV` is true. Vite replaces that flag at build time and drops the dead list, so placeholder text isn't even in the production JavaScript, not just hidden from view. *(The placeholder list has since been deleted, replaced by real projects.)*
- *Alternative tried:* a `placeholder: true` flag filtered at runtime. Rejected during implementation because the placeholder text still shipped in the production bundle and was readable in the page source.
- *Alternative:* a separate `projects.dev.ts`. Rejected because it spreads one list across two files.

### 2. Tabs: full-width text headings, colour plus weight
The two tabs are equal-width columns (`grid-cols-2`), each label centered in its column, with no divider line under the row:
- **Active:** teal, bold, a teal underline (`border-b-2`, same colour as the text), `aria-selected="true"`.
- **Inactive:** gray, regular weight, transparent underline.

Fixed equal-width columns stop the label from shifting when its weight changes, and the transparent underline keeps the height identical. Keyboard behaviour copies Experience: Left/Right arrows switch tabs, while Up/Down still change panels. The count is shown in parentheses after the label, for example "Company Projects (4)".

| Principle | Source | Application |
|---|---|---|
| Fixed tabs span the full width | Material Design 3, Tabs | Two equal columns across the panel |
| Segmented control for 2–5 exclusive views | Apple Human Interface Guidelines, Segmented controls | Personal and Company are mutually exclusive views |
| Use of Color | WCAG 2.2 SC 1.4.1 (Level A) | Weight is the non-colour cue, and `aria-selected` covers screen readers |
| Visual hierarchy | NN/g, "Visual Hierarchy in UX" | The text-heading style is distinct from the nav bar (site level) and the Experience pills (filter level) |
| Information scent | NN/g, "Information Scent" | Counts show what's behind a tab before it's opened |

*Judgment, not a published rule:* Personal Projects comes first because they're visual and verifiable. That rests on primacy, from the serial position effect (*Laws of UX*).

### 3. Company projects: responsibilities first, no frame
*Revised after review.* The first version put a dark responsibilities card with an NDA badge in the image slot and a "Client work under NDA" note under the text. The owner dropped both: the projects now show their real names and companies, and responsibilities are the main content, so they shouldn't be boxed off like a screenshot.

- **Phone order:** title (wraps, smaller than personal titles) → type (teal) and company on one row, `justify-between`, wrapping → description → responsibilities preview → stack as a footer (top border, wrapping pills).
- **Desktop:** Z-pattern kept. Title, type/company, description and stack on the left; responsibilities preview on the right, unframed.
- **Personal projects** are unchanged: mockup image frame and three buttons.
- **Bullets** are drawn chevron icons (`aria-hidden`), not a typed ">", so screen readers don't read "greater than".

| Principle | Source | Application |
|---|---|---|
| Visual hierarchy | NN/g, "Visual Hierarchy in UX" | Title → teal type → description → responsibilities; the stack is demoted to a footer |
| Contrast (Minimum) | WCAG 2.2 SC 1.4.3 (AA) | Type, active tab and "View more" use teal-700, not teal-500, on white |
| Consistency and standards | Nielsen heuristic #4 | Same pager, tab row and Z-pattern columns in both tabs |
| Non-text content | WCAG 2.2 SC 1.1.1 (A) | Decorative chevrons are hidden from assistive technology |

### 3a. Responsibilities: faded preview + modal, not an accordion
The panel previews the first 4 responsibilities (3 on phones ≤ 680px tall), fading the last one out with a CSS mask, followed by "View more" with a downward chevron. The whole preview area is clickable; the button is the keyboard and screen-reader entry point (a `<button>` can't contain a list). The modal is Headless UI's `Dialog` (already a dependency): a bottom sheet on phones, centered on desktop, sized to fit the full list without scrolling.

`useSnapScroll` ignores wheel, touch and key events whose target is inside `[role="dialog"]`, so input in the modal never changes panels.

| Principle | Source | Application |
|---|---|---|
| Progressive disclosure | NN/g, "Progressive Disclosure" | Key items in the panel, the full list one tap away |
| Signifiers | NN/g, "Beyond Blue Links: Making Clickable Elements Recognizable" | The fade plus "View more ⌄" shows there is more and that it's tappable |
| Modal dialogs | NN/g, "Modal & Nonmodal Dialogs"; WAI-ARIA APG, Dialog (Modal) pattern | User-triggered, focus trapped, Esc closes, focus returns to the trigger |
| Bottom sheets | Material Design 3, Bottom sheets | Phone modal rises from the bottom, within thumb reach |
| No accordion | Panel contract (`100dvh`, no page scroll) | Expanding in place would push the panel past the screen |

### 4. Carousel position per tab
The current index is stored per tab (`{ personal: 0, company: 0 }`), so switching tabs never loses the visitor's place. The pager component and its placement (mobile header, desktop bottom-left) are reused unchanged.
- *Basis:* user control and freedom (Nielsen heuristic #3). Visitors aren't sent back to the start.

### 5. Title accent kept as is for personal projects
The existing split colouring (first 3 letters dark, rest teal) stays exactly as it is for personal projects. The code is the source of truth for ESCend's look. Company titles are plain text, so the split never lands somewhere meaningless on a placeholder.

### 6. Empty tabs hidden
A tab is rendered only when it has projects after filtering. With one tab left, the tab row isn't rendered at all and the panel looks exactly as it does today. This also makes decision 1's "live site unchanged" happen automatically.

## Risks / Trade-offs

- **[Risk] On iPhone SE (667px), the tab row (~40px) may push the buttons off screen.** → Mitigation: on short phones (`max-height: 680px`), shrink the image/card frame's lower clamp, using the same height breakpoint Experience already uses, and verify on SE.
- **[Resolved] Placeholder content reaching production.** The placeholders were deleted once the four real company projects were added, so there's nothing left to guard.
- **[Risk] Long titles and stacks on iPhone SE.** Titles wrap to two lines and the 15-item stack wraps to three rows. → Mitigation: smaller company titles, one fewer preview item at `max-height: 680px`, and a check at 375×667.
- **[Trade-off] Colour plus weight is a deliberately minimal indicator.** The owner plans to refine it. The WCAG requirement is in the spec, so any future style must still meet it.
- **[Trade-off] Five company slides in a carousel meets the known carousel drop-off** (NN/g, "Carousels"). A peek or index is deferred until real content arrives.
