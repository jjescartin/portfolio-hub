# Proposal

## Why

On phones taller than 680px the Experience skill tabs wrap onto extra rows. A company with many categories eats the space meant for the pills: on the iPhone XR, the consultant's 7 tabs take three rows and leave room for only 2 Backend pills before "+11 more". The iPhone SE already uses a single sideways-scrolling row and shows more pills on a smaller screen.

## What Changes

- **On every phone (narrower than 768px), the skill tabs are one row that scrolls sideways**, with the existing right-edge fade, the same as the SE today. Swiping the row scrolls it without changing panels.
- **Desktop doesn't change:** the tabs still wrap there.
- The short-phone rules stay as they are (labels hidden below 680px tall).

**Out of scope:**
- Pill styling (`tech-pills` change).
- Scrolling the selected tab into view automatically, and arrow buttons on the row.

**Phone layout (100dvh):** the tab row becomes exactly one row high on every phone, which frees height for the pills. The panel still fits within 100dvh, and the "+N more" measurement adapts to the extra room.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `experience`: the "Fits on short phones" requirement changes from "tabs scroll sideways on phones shorter than 680px" to "on all phones".

## Impact

- `src/components/WorkExperience.tsx`: the tab row's scroll condition (short phone → any phone).
- No new dependencies, and no data changes.
