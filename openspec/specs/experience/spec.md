# experience Specification

## Purpose
The "What I Bring" panel: shows the owner's work history one company at a time, with that company's tech stack grouped into category tabs and a short "How I work" list of practices. Documented on 2026-11-27 from the existing implementation.

## Requirements

### Requirement: Company selector
The panel SHALL let the visitor pick a company from a dropdown listing every company (title, company name, period), newest first. The first company shown SHALL be the one set by the current role.

#### Scenario: Switching company
- **WHEN** the visitor picks a different company
- **THEN** its tabs, skills and "How I work" list are shown, and the tab selection resets to that company's first tab

### Requirement: Skill category tabs
The panel SHALL group the selected company's skills into category tabs (Backend, Frontend, Mobile, AI-Native, Security, Testing, Tools), each with its own color. Categories with no skills for that company SHALL be hidden. Tab order SHALL follow the role's order on the role's own company, and the company's own order elsewhere.

#### Scenario: Keyboard
- **WHEN** a tab has focus and the visitor presses ArrowRight or ArrowLeft
- **THEN** the next or previous tab is selected and focused, and ArrowUp/ArrowDown still change panels

### Requirement: Skill pills
The active tab SHALL show its skills as pills, with the role's highlighted skills listed first in a dark, emphasized style.

#### Scenario: Pills that don't fit on a phone
- **WHEN** on a phone the active tab has more pills than fit in the available height
- **THEN** only the pills that fit are shown, followed by a "+N more" button, which expands the list and then reads "Show less"

#### Scenario: Desktop
- **WHEN** the viewport is 768px or wider
- **THEN** all pills are shown

### Requirement: How I work
When the selected company has practices, the panel SHALL list them with an icon, title and one-line detail. AI-native practices SHALL use the teal accent; others use sky blue.

#### Scenario: AI-native consultant role
- **WHEN** the Independent Software Consultant company is selected
- **THEN** "Spec-driven development" and "Test-driven development" are shown with the teal accent

### Requirement: Fits on short phones
The whole panel SHALL fit within the viewport height without page scrolling. On phones shorter than 680px (for example iPhone SE), the "Company" and "Tech Stack" labels SHALL be hidden visually (still available to screen readers) and the tabs SHALL become a single row that scrolls sideways. On taller phones the bottom padding SHALL increase at 700, 780 and 860px heights so "How I work" sits higher.

#### Scenario: iPhone SE
- **WHEN** the panel is viewed at 375×667 or shorter
- **THEN** the labels are hidden, the tabs scroll sideways without changing panels, and nothing is cut off

#### Scenario: Desktop layout
- **WHEN** the viewport is 768px or wider
- **THEN** the tabs and company selector share the first row, and the pills and "How I work" share the second row
