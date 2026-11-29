# Design

## Context

`SkillsContent` in `src/components/WorkExperience.tsx` renders the panel. On desktop it uses a two-column grid:
- **Row 1:** Tech Stack tabs (left), Company dropdown (right).
- **Row 2:** pills box (left), "How I work" (right).

Phones use one column: Company, Tech Stack, then "How I work" pinned to the bottom. On phones a hidden copy of the full pill list (`measureRef`) is measured to decide how many pills fit before "+N more". Both slide keyframes and the `short-desktop` / `shorter-desktop` variants already exist in `src/index.css` from the Projects work.

## Goals / Non-Goals

**Goals:**
- Skill-tab switches slide in the direction of travel, matching the Projects carousel.
- Company switches fade the pills and "How I work" together.
- Desktop reads Company → Tech Stack → How I work, like phones.

**Non-Goals:**
- Pill visuals (`tech-pills` change).
- Animating the "+N more" / "Show less" expansion.
- Swipe between skill tabs.

## Decisions

### 1. Slide only the visible pill list, re-keyed per tab
The visible `<ul>` gets `key={company.id + active}` and a `motion-safe:animate-slide-from-right/left` class chosen by direction. Direction is the sign of (new tab index − old tab index); arrow-key wrap-around (last → first) counts as moving right. The pills box itself (border, background) stays still, and only its contents move. The box gets `overflow-x-clip` so pills sliding in don't spill past its border on desktop.
- **The measuring copy is not keyed or animated.** It's invisible and positioned absolutely, and a CSS transform on the visible list doesn't change layout. So the pill count it produces stays correct.
- **Expanding "+N more" doesn't re-key**, so it never replays the slide.

| Principle | Source | Application |
|---|---|---|
| Consistency and standards | Nielsen heuristic #4 | Same keyframes and 350ms as the Projects carousel |
| Tab content follows tab position | Material Design 3, Tabs (transitions) | Slide side matches where the new tab sits |
| Reduced motion | WCAG 2.2 SC 2.3.3 (AAA); `prefers-reduced-motion` | `motion-safe:` only |

### 2. Fade on company switch, for pills and "How I work" together
Both blocks are re-keyed by `company.id` and get a new `motion-safe:animate-fade-in` (opacity 0 → 1, 200ms ease-out). A company switch also resets the tab direction to "none", so the pills fade rather than slide. They sit in different grid cells, so each gets its own key and class. They start in the same render, so they fade in together.
- *Alternative:* slide. Rejected because the dropdown has no left or right, so a direction would mean nothing.

| Principle | Source | Application |
|---|---|---|
| Visibility of system status | Nielsen heuristic #1 | The fade confirms that everything below the dropdown changed |
| Common fate | Gestalt (NN/g, "Gestalt Principles") | Pills and "How I work" animate together, so they read as one company's content |

### 3. Desktop grid: company first
New desktop placement, two columns (`minmax(0,1fr)` | `min(45%,35rem)`):
- **Row 1:** Company (left column).
- **Row 2:** Tech Stack label and tabs (left); "How I work" (right) spans rows 2–3.
- **Row 3:** pills (left).

Phones are untouched, since their DOM order is already Company → Tech Stack → How I work.

| Principle | Source | Application |
|---|---|---|
| Controls before the content they affect | NN/g, filter and facet placement guidance | The selector is read before the pills and practices it decides |
| Z-pattern scanning | NN/g, "Text Scanning Patterns" | The top-left spot goes to the control |
| Consistency across breakpoints | Nielsen heuristic #4 | Desktop matches the phone order |

### 4. Short desktops: no box, tighter tier, "+N more" as a safety net
*Added during implementation.* Checking every company and tab found the consultant's Backend tab (13 pills, 7 tabs that wrap onto two rows) 195px over at 1024×626. 73px of that predated this change. Three layers, in order:
1. **Remove the pills box's border, background and padding**, at every width. That's about 50px back, and the owner had already planned it.
2. **`shorter-desktop` tightening** (≤ 700px tall): subtitle hidden, smaller gaps (heading to company, company to tabs) and slightly smaller pills and tabs. About 100px back.
3. **Reuse the phone fit measurement** on `shorter-desktop` screens. The measuring copy already exists; it just has to run there too. It only collapses when the pills really don't fit, so taller desktops still show every pill.

| Principle | Source | Application |
|---|---|---|
| Aesthetic and minimalist design | Nielsen heuristic #8 | Spacing groups the pills; the box added clutter |
| Proximity | Gestalt (NN/g, "Proximity Principle in Visual Design") | Pills grouped by sitting directly under their tabs |
| Consistency | Nielsen heuristic #4 | Short desktops reuse the phone "+N more" instead of a new pattern |

### 5. Stable tab row, rectangular tabs
*Added after review.*
- **Stable row.** "How I work" spans the tab and pill rows. When it's taller than both, the grid spread the extra height across both rows, and the vertically centered tab row (`md:content-center`) drifted. Fix: `md:grid-rows-[auto_auto_1fr]` so only the pills row absorbs extra height, and the tab row is top-aligned (`md:content-start`).
- **Rectangular tabs.** Tabs change from `rounded-full` to `rounded-sm` (4px). Pills stay fully rounded.

| Principle | Source | Application |
|---|---|---|
| Similarity | Gestalt (NN/g, "Similarity Principle") | Different shapes separate controls (tabs) from content (pills) |
| Layout stability | Google Core Web Vitals, CLS | Switching content doesn't move the controls |
| Consistency and standards | Nielsen heuristic #4 | Controls stay where the visitor last saw them |

## Risks / Trade-offs

- **[Risk] Taller desktop layout.** The company row no longer shares a row with the tabs, which adds roughly 60–80px. → Mitigation: check at 1366×768 and 1024×626. If it doesn't fit, hide the "How I build, and what I build with." subtitle at `shorter-desktop` and tighten the row gaps with the existing tiers.
- **[Risk] Animation disturbing the phone pill count.** → Mitigation: never key or animate the measuring copy (decision 1); verify the "+N more" count on the SE.
- **[Trade-off] Re-keying remounts the pill list.** That's cheap (fewer than 20 `<li>` elements) and it replays the animation, which is the point.
