# Proposal

## Why

Today the Projects panel can only show personal projects, which have screenshots, demos and code. Most of the owner's professional work is client work under NDA, and it has no way onto the site. The portfolio is meant to show what the CV can't, so it needs a place for that work that reveals nothing confidential. Personal and company projects also prove different things: personal projects show the owner can build, and company projects show real work shipped with a team.

## What Changes

- **Two text tabs** sit under the "What I Build" heading: **Personal Projects** (first) and **Company Projects**.
  - The tabs span the full width and are styled as plain text headings, not pills.
  - The active tab is marked by colour plus at least one cue that isn't colour.
  - Each label shows how many projects it holds.
- **One carousel per tab.** Both carousels share the same layout and pager, and each keeps its own position.
- **Company projects** use a simple Z-pattern layout:
  - Left column: title, project type, short description and stack.
  - Each shows its real title, type, company, description, responsibilities and stack, with no frame and no links. *(Revised after review: the earlier NDA card, NDA badge and "Client work under NDA" note were dropped.)*
  - Responsibilities are the main content. The panel shows a faded preview with "View more", which opens a modal with the full list.
- **Empty tabs are hidden.** If only one tab has projects, no tabs are shown and the panel looks like today.
- **Five placeholder company projects** ("Project A" to "Project E", with generic types, descriptions, responsibilities and stacks) are added to build and review the layout. They appear **only in the dev server**, never in the production build. The live site keeps its current look until real company projects are added. *(Done: four real company projects replaced the placeholders, which were deleted.)*
- Project data moves out of the component into a data file, so adding a project is a data-only edit.

**Out of scope:**
- Final styling of the active tab (colour and weight is the starting point; to be refined later).
- A peek of the next card or a project index for long carousels.
- Real company project content.
- Any change to personal project content or to the other panels.

**Phone layout:** the tab row adds about one line of height to a panel that must fit within `100dvh`. On iPhone SE (667px) the image frame may need to shrink, and the company responsibilities preview shows one item fewer.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `projects`:
  - Adds the tab, company project and placeholder requirements.
  - The carousel becomes one per tab.
  - The layout requirement now covers the tab row.

## Impact

- `src/components/Projects.tsx`: tab row, a company project layout, and a per-tab carousel.
- New `src/data/projects.ts`: personal and company project data, including the placeholders flagged as dev-only.
- `CLAUDE.md`: the Architecture note that says projects are hardcoded in the component.
- `openspec/specs/projects/spec.md`: Purpose updated to include company work.
- `src/hooks/useSnapScroll.ts`: ignores input inside an open modal.
- No new dependencies. Nothing in the other panels or in role targeting changes.
