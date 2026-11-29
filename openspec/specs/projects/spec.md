# projects Specification

## Purpose
The "What I Build" panel: showcases the owner's work one project at a time, in two tabs. Personal projects show a device mockup image, a short description, the tech stack, and links to the case study, live demo and source code. Company projects show the type, company, description, responsibilities and stack, with no images or links. Documented on 2026-11-27 from the existing implementation; company projects added 2026-11-29 (project-tabs).

## Requirements

### Requirement: Project content
Each personal project SHALL show a title, subtitle, short description, tech stack pills, and three links that open in a new tab: "View Case Study", "Live Demo" and "GitHub".

#### Scenario: ESCend
- **WHEN** the Projects panel is shown
- **THEN** the ESCend Kanban Application is displayed with its stack (Laravel, React, TypeScript, SQLite, Tailwind CSS) and its three links

### Requirement: Device mockup image
Each personal project SHALL use one composite mockup image showing the project on the devices it supports (for example two phones and a desktop monitor). If a personal project has no image, a placeholder box SHALL be shown instead. Company projects SHALL NOT show an image or image frame.

#### Scenario: Image on a phone
- **WHEN** the panel is viewed on a phone
- **THEN** the image appears first, above the text, in a frame that is cropped to fill

### Requirement: Project carousel
Each tab SHALL show one project at a time in its own carousel. When a tab has more than one project, it SHALL show a counter ("01 / 05") with previous and next buttons that wrap around from last to first. When a tab has only one project, the counter and buttons SHALL be hidden. Each tab SHALL keep its own position.

#### Scenario: One project
- **WHEN** only one project exists
- **THEN** no counter or previous/next buttons are shown

#### Scenario: Pager position
- **WHEN** there are several projects
- **THEN** the pager is next to the heading on phones and at the bottom left on desktop

#### Scenario: Position kept per tab
- **WHEN** the visitor moves to company project 03, switches to Personal Projects, then back to Company Projects
- **THEN** company project 03 is still shown

### Requirement: Mobile-first layout
On phones a personal project SHALL stack the image, then the title and text, then the buttons ("View Case Study" full width, "Live Demo" and "GitHub" side by side). On desktop (`md` and wider) it SHALL use a Z-pattern: heading top left, text and buttons on the left, image on the right. When shown, the tab row SHALL sit between the heading and the project content at every width.

#### Scenario: iPhone XR
- **WHEN** the panel is viewed at about 414×719
- **THEN** the heading, image, text and all three buttons fit without scrolling

#### Scenario: Desktop
- **WHEN** the viewport is 768px or wider
- **THEN** the text column is on the left and the image on the right

#### Scenario: iPhone SE with tabs
- **WHEN** the panel is viewed at 375×667 with the tab row shown
- **THEN** the heading, tabs and the whole active project (personal or company) fit without scrolling

### Requirement: Project tabs
The panel SHALL show two tabs under the "What I Build" heading, in this order: "Personal Projects" and "Company Projects". The tabs SHALL span the full panel width in two equal columns, with each label centered in its column, be styled as text headings (not pills), and show the number of projects each holds in parentheses, for example "Company Projects (4)". The tab row SHALL have no full-width divider line. Selecting a tab SHALL show that tab's projects.

#### Scenario: Tabs on a phone
- **WHEN** both tabs have projects and the panel is viewed at 375px wide
- **THEN** both labels with their counts are visible on one row across the full width

#### Scenario: Switching tabs
- **WHEN** the visitor selects "Company Projects"
- **THEN** the company projects carousel is shown in place of the personal one, using the same layout

#### Scenario: Default tab
- **WHEN** the Projects panel is first shown
- **THEN** "Personal Projects" is the active tab

### Requirement: Active tab indicator
The active tab SHALL be shown by a color change plus at least one cue that does not rely on color, and SHALL be announced as selected to assistive technology. The active tab SHALL have an underline in the same teal as its text. Inactive tabs SHALL have no visible underline, and switching tabs SHALL NOT shift the labels.

#### Scenario: Without color
- **WHEN** the panel is viewed in grayscale at 375px wide
- **THEN** the active tab is still distinguishable from the inactive one

#### Scenario: Screen reader
- **WHEN** a screen reader reaches the tabs
- **THEN** it announces which tab is selected

### Requirement: Empty tabs are hidden
A tab with no projects SHALL NOT be shown. When only one tab has projects, the tab row SHALL be hidden and the panel SHALL show that tab's projects directly.

#### Scenario: Only personal projects
- **WHEN** there are personal projects and no company projects, viewed at phone width (375px) or wider
- **THEN** no tab row is shown and the panel looks as it did before tabs existed

### Requirement: Company project content
Each company project SHALL show its title, project type, company, a short description, a preview of its responsibilities, and its tech stack. It SHALL NOT show screenshots, links, an NDA badge or an NDA note, and SHALL NOT sit inside a dark frame.

#### Scenario: No links or NDA marks
- **WHEN** a company project is shown at phone width (375px)
- **THEN** it shows no screenshot, no links, no NDA badge and no NDA note

### Requirement: Company project layout
The title and the type/company row SHALL wrap rather than truncate. The type SHALL be teal. The company SHALL sit on the same row at the opposite end, and SHALL wrap below the type when there isn't room. Responsibility bullets SHALL be chevron (›) icons hidden from assistive technology.

#### Scenario: Long type and company on a phone
- **WHEN** a company project whose type and company don't fit on one row is shown at 375px wide
- **THEN** the company wraps below the type and nothing is cut off

#### Scenario: Company project on a phone
- **WHEN** a company project is shown at iPhone XR size (~414×719)
- **THEN** it is stacked in this order: title, type and company, description, responsibilities preview, then the stack as a footer, and everything fits without scrolling. The stack is a single row of pills that scrolls sideways, with a fade on the right edge when it overflows

#### Scenario: Company project on desktop
- **WHEN** a company project is shown at 768px or wider
- **THEN** the title, type and company, description and stack are on the left, and the responsibilities preview is on the right with no frame around it

### Requirement: Responsibilities preview
The panel SHALL preview the first 4 responsibilities (3 on phones 680px tall or shorter). When there are more, the preview SHALL fade out towards the bottom and show a "View more" button with a downward chevron. Selecting the preview area or the button SHALL open the responsibilities modal. An accordion SHALL NOT be used, because expanding in place would push the panel past the screen height.

#### Scenario: Preview on iPhone SE
- **WHEN** a company project with more than 4 responsibilities is shown at 375×667
- **THEN** 3 responsibilities are shown, fading out, followed by "View more"

### Requirement: Responsibilities modal
The modal SHALL show the full list and fit within the screen without scrolling. It SHALL open as a bottom sheet on phones and a centered dialog on desktop, and animate in and out, with no animation when reduced motion is preferred. It SHALL trap focus, close with Esc, the close button or a click outside, and return focus to "View more". While it is open, wheel, swipe and keyboard input SHALL NOT change panels.

#### Scenario: Opening the full list
- **WHEN** the visitor taps the responsibilities preview or "View more" at 375×667
- **THEN** a bottom sheet shows every responsibility for that project without scrolling

#### Scenario: Input inside the modal
- **WHEN** the modal is open and the visitor scrolls, swipes or presses an arrow key
- **THEN** the panel does not change

#### Scenario: Keyboard
- **WHEN** the visitor opens the modal with the keyboard and then presses Esc
- **THEN** the modal closes and focus returns to "View more"

### Requirement: Carousel swipe and slide
On touch screens, a horizontal swipe SHALL move to the next (swipe left) or previous (swipe right) project, in addition to the visible buttons. A mostly-horizontal swipe SHALL NOT change panels, and a sideways swipe on a scrolling stack row SHALL only scroll it. The incoming project SHALL slide in from the direction of travel, with no slide when reduced motion is preferred or when switching tabs.

#### Scenario: Swipe
- **WHEN** the visitor swipes left on a company project at 414×719
- **THEN** the next project slides in from the right and the panel does not change

#### Scenario: Swipe on the stack row
- **WHEN** the visitor swipes sideways on a company project's stack row at 414×719
- **THEN** the row scrolls and the project does not change
