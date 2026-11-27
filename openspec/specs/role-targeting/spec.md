# role-targeting Specification

## Purpose
Lets the owner send a link tailored to the job being applied for (`?role=...`), so the hero title and the Experience panel lead with the most relevant role, company and skills. Documented on 2026-11-27 from the existing implementation.

## Requirements

### Requirement: Role from the query string
The site SHALL read the `role` query parameter, normalize it (lowercase; remove spaces, `-` and `_`; drop a trailing "developer", "engineer", "programmer" or "dev"), resolve known aliases, and fall back to `fullstack` when the value is missing or unknown.

#### Scenario: Different spellings, same role
- **WHEN** a visitor opens `?role=React-Developer`, `?role=react_dev` or `?role=reactjs`
- **THEN** all three resolve to the `react` role

#### Scenario: Unknown role
- **WHEN** a visitor opens `?role=astronaut` or no role at all
- **THEN** the site behaves as the `fullstack` role

### Requirement: Role-specific hero title
The Home panel SHALL display the resolved role's title (for example "Backend Developer" or "AI-Native Product Engineer").

#### Scenario: AI role link
- **WHEN** a visitor opens `?role=ai`
- **THEN** the hero shows "AI-Native Product Engineer"

### Requirement: Role-specific experience
Each role SHALL define which company is selected first, the order of skill category tabs, and which skills are highlighted in the Experience panel.

#### Scenario: Backend role
- **WHEN** a visitor opens `?role=backend`
- **THEN** the Experience panel opens on that role's company, the Backend tab is first, and the role's highlighted skills are shown first and emphasized

### Requirement: Projects are not role-specific
The Projects panel SHALL show the same projects in the same order for every role.

#### Scenario: Comparing two role links
- **WHEN** the Projects panel is viewed with `?role=backend` and with `?role=frontend`
- **THEN** the projects shown are identical
