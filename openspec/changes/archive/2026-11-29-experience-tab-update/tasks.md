# Tasks

## 1. Animations

- [x] 1.1 Add a `fade-in` keyframe and `--animate-fade-in` (200ms ease-out) to `src/index.css`, next to the slide keyframes. Verify `npm run build` emits it.
- [x] 1.2 Track tab-switch direction (+1 / −1 from the tab index change, wrap-around counts as +1; 0 on company switch). Key the visible pill `<ul>` by company and tab, and apply `motion-safe:animate-slide-from-right/left`. Leave the measuring copy unkeyed and unanimated. Add `overflow-x-clip` to the pills box. Verify the slide direction both ways and that "+N more" doesn't replay it.
- [x] 1.3 On company switch, key the pills and "How I work" by `company.id` with `motion-safe:animate-fade-in`. Verify they fade together and don't slide.

## 2. Desktop order

- [x] 2.1 Re-place the desktop grid cells: Company in row 1 (left), tabs in row 2 (left), pills in row 3 (left), "How I work" spanning rows 2–3 (right). Leave the phone order untouched. Verify at 1920×1080 that the panel reads Company → Tech Stack → How I work.
- [x] 2.2 Remove the pills box's border, background and padding at every width. Verify on phone and desktop that pills sit directly under the tabs.
- [x] 2.3 `shorter-desktop` tightening: hide the subtitle, shrink the heading-to-company and company-to-tabs gaps, and make the pills and tabs slightly smaller.
- [x] 2.4 Run the pill fit measurement on `shorter-desktop` screens too, so "+N more" appears there only when the pills don't fit. Verify that taller desktops still show every pill.
- [x] 2.5 Check every company and tab at 1366×768, 1440×626 and 1024×626, and verify nothing is cut off at any size.

- [x] 2.6 Desktop grid: `md:grid-rows-[auto_auto_1fr]` and top-align the tab row. Verify the tab row's position doesn't change across every tab of a company, at 1920×1080 and 1366×768.
- [x] 2.7 Change the skill tabs to `rounded-sm` rectangles (pills stay rounded). Verify on phone and desktop.

## 3. Verification

- [x] 3.1 Run `npm run build` and `npm run lint` and verify both pass.
- [x] 3.2 Check on iPhone XR (414×719) and iPhone SE (375×667): the phone layout is unchanged, the slide and fade play, the "+N more" count is the same as before, and nothing is cut off. With reduced motion emulated in DevTools, verify there's no slide or fade.
