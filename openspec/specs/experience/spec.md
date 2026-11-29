# experience Specification

## Purpose
The "What I Bring" panel: shows the owner's work history one company at a time, with that company's tech stack grouped into category tabs and a short "How I work" list of practices. Documented on 2026-11-27 from the existing implementation.

## Requirements

### Requirement: Company selector
The panel SHALL let the visitor pick a company from a dropdown listing every company (title, company name, period), newest first. The first company shown SHALL be the one set by the current role. When the company changes, its pills and "How I work" list SHALL fade in together, with no fade when reduced motion is preferred.

#### Scenario: Switching company
- **WHEN** the visitor picks a different company
- **THEN** its tabs, skills and "How I work" list are shown, and the tab selection resets to that company's first tab

#### Scenario: Fade on a phone
- **WHEN** the visitor picks a different company at 414×719
- **THEN** the new pills and "How I work" fade in together, without sliding

#### Scenario: Reduced motion
- **WHEN** reduced motion is preferred and the visitor picks a different company
- **THEN** the new content appears without a fade

### Requirement: Skill category tabs
The panel SHALL group the selected company's skills into category tabs (Backend, Frontend, Mobile, AI-Native, Security, Testing, Tools), each with its own color. Categories with no skills for that company SHALL be hidden. Tab order SHALL follow the role's order on the role's own company, and the company's own order elsewhere. When the visitor switches tabs, the new pills SHALL slide in from the direction of the new tab, with no slide when reduced motion is preferred.

#### Scenario: Keyboard
- **WHEN** a tab has focus and the visitor presses ArrowRight or ArrowLeft
- **THEN** the next or previous tab is selected and focused, and ArrowUp/ArrowDown still change panels

#### Scenario: Slide direction on a phone
- **WHEN** at 414×719 the visitor moves from a tab to one further right
- **THEN** the new pills slide in from the right, and moving to a tab further left slides them in from the left

#### Scenario: Pill count unaffected on a phone
- **WHEN** at 375×667 the visitor switches tabs
- **THEN** the number of pills shown before "+N more" is the same as without the animation

### Requirement: Skill pills
The active tab SHALL show its skills as pills, with the role's highlighted skills listed first and marked by a soft glow and border in the pill's own color plus semibold text. The pills SHALL sit directly under the tabs, without a bordered box or background.

#### Scenario: Pills that don't fit on a phone
- **WHEN** on a phone the active tab has more pills than fit in the available height
- **THEN** only the pills that fit are shown, followed by a "+N more" button, which expands the list and then reads "Show less"

#### Scenario: Desktop
- **WHEN** the viewport is 768px or wider and taller than 700px
- **THEN** all pills are shown

#### Scenario: Short desktop
- **WHEN** the viewport is 768px or wider, 700px tall or shorter, and the active tab's pills don't fit
- **THEN** only the pills that fit are shown, followed by "+N more", the same as on a phone

#### Scenario: No box on a phone
- **WHEN** the panel is viewed at 414×719
- **THEN** the pills have no surrounding border or background

#### Scenario: Role highlight on a phone
- **WHEN** the page is opened with `?role=backend` at 414×719
- **THEN** the highlighted skills come first, on the same light base as the others, each with a glow and border in its own color and semibold text, and the glow is not cut off at the edges of the pill area

### Requirement: How I work
When the selected company has practices, the panel SHALL list them with an icon, title and one-line detail. AI-native practices SHALL use the teal accent; others use sky blue.

#### Scenario: AI-native consultant role
- **WHEN** the Independent Software Consultant company is selected
- **THEN** "Spec-driven development" and "Test-driven development" are shown with the teal accent

### Requirement: Fits on short phones
The whole panel SHALL fit within the viewport height without page scrolling. On every phone (narrower than 768px) the skill tabs SHALL be a single row that scrolls sideways, without changing panels. On phones shorter than 680px (for example iPhone SE), the "Company" and "Tech Stack" labels SHALL also be hidden visually (still available to screen readers). On taller phones the bottom padding SHALL increase at 700, 780 and 860px heights so "How I work" sits higher.

#### Scenario: iPhone SE
- **WHEN** the panel is viewed at 375×667 or shorter
- **THEN** the labels are hidden, the tabs scroll sideways without changing panels, and nothing is cut off

#### Scenario: iPhone XR with many tabs
- **WHEN** the consultant company (7 tabs) is viewed at 414×719
- **THEN** the tabs take a single row that scrolls sideways, and more pills are shown than when the tabs wrapped

#### Scenario: Desktop layout
- **WHEN** the viewport is 768px or wider
- **THEN** the company selector is first, at the top left; below it, the tabs and pills are on the left and "How I work" is on the right

#### Scenario: Short desktop fit
- **WHEN** the panel is viewed at 1366×768, 1440×626 or 1024×626, for any company and tab
- **THEN** the company selector, tabs, pills (or pills plus "+N more") and "How I work" all fit without scrolling
