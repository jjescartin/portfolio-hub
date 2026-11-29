# Proposal

## Why

The Experience panel changes its content without showing that anything moved: switching skill tabs or companies swaps the pills instantly, unlike the Projects carousel, which slides. On desktop the panel also reads in the wrong order. The tech stack sits top-left and the Company dropdown top-right, so visitors read the pills before the control that decides them, and desktop contradicts the phone order.

## What Changes

- **Skill tab switch slides.** The pills slide in from the side of the newly chosen tab: from the right when moving right through the tabs, from the left when moving left. It reuses the Projects carousel's slide and timing.
- **Company switch fades.** Picking another company fades in its pills and "How I work" together. A dropdown has no left or right, so it fades rather than slides.
- **No motion when reduced motion is preferred**, for both.
- **Desktop order: company first.** The Company dropdown moves to the top left. Below it, the tech stack (tabs and pills) is on the left and "How I work" on the right, matching the phone order: Company, Tech Stack, How I work.
- **Phones keep their current layout.** Only the two animations apply.
- **The tech stack box loses its border and background** at every width. The pills sit directly under the tabs. *(Added during implementation: it also recovers height.)*
- **Short desktops fit every company and tab.** On desktop screens ≤ 700px tall, the heading area is tighter (subtitle hidden, smaller gaps, slightly smaller pills and tabs). If the pills still don't fit, the phone "+N more" behavior applies. *(Added during implementation: the consultant's Backend tab overflowed by 195px at 1024×626, 73px of which predated this change.)*

- **Skill tabs become small-radius rectangles** instead of pills, so they read as controls, distinct from the skill pills, now that the box no longer separates them. *(Added after review.)*
- **The tab row stays put on desktop.** It's pinned to the top of its row instead of centered, so switching tabs or companies no longer moves it up and down. *(Added after review.)*

**Out of scope:**
- The pill redesign with logos and category dots (separate `tech-pills` change).
- Swipe gestures between skill tabs.
- Any change to skill data, tab order rules or role highlighting.

**Phone layout (100dvh):** the phone order and sizes don't change, so the panel still fits within the viewport. Phones measure how many pills fit, and the animation must not disturb that measurement. On desktop the company row no longer shares a row with the tabs, which adds height. The panel must still fit at the short-desktop (≤ 800px tall) and shorter-desktop (≤ 700px tall) sizes.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `experience`:
  - Switching company and switching skill tabs gain their animations.
  - The desktop layout scenario changes to company first, then stack and "How I work".

## Impact

- `src/components/WorkExperience.tsx`: desktop grid placement, a slide direction for tab switches, and a fade on company switch.
- `src/index.css`: one fade-in keyframe next to the existing slide keyframes.
- No new dependencies, and no data changes.
