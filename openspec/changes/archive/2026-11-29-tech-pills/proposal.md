# Proposal

## Why

Tech stack pills are the most-scanned element on the site, but they're plain text and look different in each panel (light outlined in Experience, dark in Projects). Recruiters recognize a familiar logo faster than they read a name, and one shared pill makes the site read as one system. Now that the Experience pills box is gone, the pills also have to carry their own visual weight.

## What Changes

- **One shared `TechPill`** replaces the pill markup in Experience (skill pills) and in both Projects tabs (personal stack, company stack on desktop and the phone footer row).
- **One light base everywhere:** a light pill with a gray border and neutral text. Projects pills change from dark to light.
- **Leading mark (option C):** the brand logo in its brand color where one exists, otherwise a dot in the skill's category color (the Experience tab colors). Every pill has the same leading slot.
  - Pale brand colors are darkened just enough to stay visible on the light pill, keeping the hue.
  - Logos are decorative. The pill text already names the tech, so the logo is hidden from screen readers.
- **A tech registry** (`src/data/tech.ts`) maps each name, with aliases ("React.js" → React), to an optional logo and a default category. Unknown names get a neutral dot instead of breaking.
- **Logos from Simple Icons** (CC0), imported one icon at a time so only the icons actually used are bundled.
- **The pills are static:** no hover effect, no click, normal cursor.
- **Role highlight becomes a glow** *(revised after review; replaces the dark variant)*. Highlighted skills keep the light base, get a soft glow and border in their own color (brand color, or category color for dots), and use semibold text. It's a static marker of relevance, not a hover effect.

**Out of scope:**
- Hover or click behavior on pills, including a "where I used it" popover (rejected as repeating what Projects already shows).
- Adding or renaming skills in `experience.ts` or `projects.ts`.
- Experience panel layout (done in `experience-tab-update`).
- Phone skill tabs scrolling sideways on all phones (separate backlog item).

**Phone layout (100dvh):** the leading mark adds about 18px of width per pill, which can mean more wrapping. Phones already measure how many pills fit before "+N more" (Experience) or scroll the row sideways (Projects company footer), so nothing gets cut off. Visible counts may drop by a pill or two on small phones. The panels must still fit at iPhone XR and SE heights and at the short-desktop tiers.

## Capabilities

### New Capabilities

- `tech-pills`: how a tech stack pill looks and behaves wherever it appears: the shared base style, leading mark rules (logo or category dot), logo color legibility, the role-highlight variant, static behavior, and the name registry with aliases and fallback.

### Modified Capabilities

- `experience`: the Skill pills highlight changes from "a dark, emphasized style" to a glow and border in the pill's own color plus semibold text. The `projects` spec doesn't define pill looks, so it doesn't change.

## Impact

- New `src/components/TechPill.tsx` and `src/data/tech.ts`.
- `src/components/WorkExperience.tsx`: pills and the hidden measuring copy use `TechPill`.
- `src/components/Projects.tsx`: `StackPills` renders `TechPill` (light base, logos).
- New dependency: `simple-icons` (CC0). Only imported icons are bundled.
- `CLAUDE.md`: Architecture note on the tech registry.
