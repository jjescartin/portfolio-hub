# contact Specification

## Purpose
The final panel, and the only dark one: invites the visitor to get in touch, repeats the main calls to action, and carries the site footer. Documented on 2026-11-27 from the existing implementation.

## Requirements

### Requirement: Contact actions
The Contact panel SHALL show the heading "Let's Connect", a short invitation, a "Contact me" button that opens an email draft with the subject "Hello Allen", a "Download CV" button for the resume PDF, and GitHub and LinkedIn links that open in a new tab.

#### Scenario: Social links on a phone
- **WHEN** the panel is viewed on a phone
- **THEN** GitHub and LinkedIn appear as round icon buttons at least 48px wide

#### Scenario: Social links on desktop
- **WHEN** the viewport is 768px or wider
- **THEN** the social links show their labels next to the icons

### Requirement: Dark panel
The Contact panel SHALL use a near-black background with a soft teal glow at the top, and SHALL be the only dark panel on the site.

#### Scenario: Nav matches
- **WHEN** the Contact panel is current
- **THEN** the top bar uses its dark style

### Requirement: Footer
The panel SHALL end with a footer reading "Designed and built by yours truly", the stack line ("React · TypeScript · Vite · Tailwind CSS · Crafted in VS Code with Claude Code"), and a copyright line with the current year. On phones the footer SHALL also show the "AllenESC" wordmark.

#### Scenario: New year
- **WHEN** the site is viewed in a new calendar year
- **THEN** the copyright year updates automatically

#### Scenario: Tool credit
- **WHEN** a visitor reads the footer
- **THEN** the stack line ends with "Crafted in VS Code with Claude Code"

#### Scenario: Footer on a short phone
- **WHEN** the Contact panel is viewed at iPhone SE height (667px) or iPhone XR Safari size (~414×719)
- **THEN** the full footer, including the stack line, is visible without scrolling
