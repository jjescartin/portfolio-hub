# projects Specification

## Purpose
The "What I Build" panel: showcases projects the owner personally built, one at a time, each with a device mockup image, a short description, its tech stack, and links to the case study, live demo and source code. Documented on 2026-11-27 from the existing implementation.

## Requirements

### Requirement: Project content
Each project SHALL show a title, subtitle, short description, tech stack pills, and three links that open in a new tab: "View Case Study", "Live Demo" and "GitHub".

#### Scenario: ESCend
- **WHEN** the Projects panel is shown
- **THEN** the ESCend Kanban Application is displayed with its stack (Laravel, React, TypeScript, SQLite, Tailwind CSS) and its three links

### Requirement: Device mockup image
Each project SHALL use one composite mockup image showing the project on the devices it supports (for example two phones and a desktop monitor). If a project has no image, a placeholder box SHALL be shown instead.

#### Scenario: Image on a phone
- **WHEN** the panel is viewed on a phone
- **THEN** the image appears first, above the text, in a frame that is cropped to fill

### Requirement: Project carousel
The panel SHALL show one project at a time. When there is more than one project, it SHALL show a counter ("01 / 02") with previous and next buttons that wrap around from last to first. When there is only one project, the counter and buttons SHALL be hidden.

#### Scenario: One project
- **WHEN** only one project exists
- **THEN** no counter or previous/next buttons are shown

#### Scenario: Pager position
- **WHEN** there are several projects
- **THEN** the pager is next to the heading on phones and at the bottom left on desktop

### Requirement: Mobile-first layout
On phones the panel SHALL stack the image, then the title and text, then the buttons ("View Case Study" full width, "Live Demo" and "GitHub" side by side). On desktop (`md` and wider) it SHALL use a Z-pattern: heading top left, text and buttons on the left, image on the right.

#### Scenario: iPhone XR
- **WHEN** the panel is viewed at about 414×719
- **THEN** the heading, image, text and all three buttons fit without scrolling

#### Scenario: Desktop
- **WHEN** the viewport is 768px or wider
- **THEN** the text column is on the left and the image on the right
