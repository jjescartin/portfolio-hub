# tech-pills Specification

## Purpose
Defines how a tech stack pill looks and behaves wherever the site lists technologies (Experience skills and Projects stacks), so every pill reads the same and familiar tools are recognizable at a glance.

## Requirements

### Requirement: One pill style across the site
Every tech stack pill in Experience and in both Projects tabs SHALL use the same component and base look: a light pill with a gray border and neutral text. In Experience, skills highlighted for the visitor's role SHALL keep the light base and add a soft glow and border in the pill's own color (its logo color, or its dot color) and semibold text. Highlighted pills SHALL stay static.

#### Scenario: Same pill in both panels on a phone
- **WHEN** "Laravel" is shown in Experience and in a Projects stack at 414×719
- **THEN** both pills have the same shape, base colors, text style and leading mark

#### Scenario: Role highlight
- **WHEN** the page is opened with `?role=` and a highlighted skill is shown in Experience
- **THEN** that pill glows in its own color with a matching border and semibold text, and the others have no glow

### Requirement: Leading mark
Every pill SHALL start with a leading mark in the same slot: the technology's brand logo when the registry has one, otherwise a dot. In Experience the dot SHALL use the active tab's category color; in Projects, the technology's default category color from the registry. Unknown names SHALL get a neutral gray dot.

#### Scenario: Brand with a logo on a phone
- **WHEN** a "Supabase" pill is shown at 375×667
- **THEN** it starts with the Supabase logo, followed by the text "Supabase"

#### Scenario: Concept without a logo
- **WHEN** a "CQRS" pill is shown in Experience's Backend tab
- **THEN** it starts with a dot in the Backend category color

#### Scenario: Name not in the registry
- **WHEN** a stack lists a name the registry doesn't know
- **THEN** the pill shows that name with a neutral gray dot, and nothing breaks

### Requirement: Legible logo colors
A logo SHALL be drawn in its brand color, adjusted when needed to reach at least 3:1 contrast against its pill background: pale colors darkened on the light pill. The hue SHALL be kept. Logos SHALL be hidden from assistive technology, since the pill text names the technology.

#### Scenario: Pale brand color on a phone
- **WHEN** a "React" pill (brand color #61DAFB) is shown on the light pill at 414×719
- **THEN** the logo is a darker blue with at least 3:1 contrast against the pill

#### Scenario: Screen reader
- **WHEN** a screen reader reaches a pill
- **THEN** it reads only the technology's name, not the logo

### Requirement: Static pills
Pills SHALL NOT react to hover or clicks and SHALL keep the normal cursor, because they lead nowhere.

#### Scenario: Hover on desktop
- **WHEN** the visitor moves the mouse over a pill at 1366×768
- **THEN** the pill doesn't change and the cursor stays the default arrow

### Requirement: Name registry
A single registry SHALL map each technology name, including aliases (for example "React.js" to React and "Room Database" to Room), to an optional logo and a default category. Pills SHALL look names up in the registry instead of each panel defining logos or colors.

#### Scenario: Alias on a phone
- **WHEN** a Projects stack lists "React.js" at 375×667
- **THEN** the pill shows the React logo and keeps the text "React.js"

#### Scenario: Only used logos are bundled
- **WHEN** the site is built for production
- **THEN** only the logos the registry references are in the JavaScript bundle
