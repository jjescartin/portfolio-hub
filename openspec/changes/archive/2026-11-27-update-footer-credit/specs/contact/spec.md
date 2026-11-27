# Spec Delta

## MODIFIED Requirements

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
