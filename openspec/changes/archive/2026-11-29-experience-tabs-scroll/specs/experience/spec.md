# Spec Delta

## MODIFIED Requirements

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
