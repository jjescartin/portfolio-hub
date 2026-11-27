# panel-navigation Specification

## Purpose
Presents the portfolio as four full-screen panels (Home, Experience, Projects, Contact) that the visitor moves between one at a time, instead of a scrolling page. Documented on 2026-11-27 from the existing implementation.

## Requirements

### Requirement: One panel at a time
The site SHALL show exactly one full-screen panel at a time, in the order Home, Experience, Projects, Contact, and SHALL NOT use native page scrolling.

#### Scenario: Panels stack instead of scroll
- **WHEN** the page loads
- **THEN** each panel fills the viewport height (`100dvh`) and only the current panel is interactive (the others are `inert`)

### Requirement: Moving between panels
The site SHALL move one panel forward or back in response to mouse wheel, touch swipe and keyboard input, and SHALL ignore further input until the 900ms transition (plus a 200ms buffer) has finished.

#### Scenario: Swipe on a phone
- **WHEN** a visitor on a phone swipes up more than 50px
- **THEN** the next panel slides in, and a second swipe during the transition is ignored

#### Scenario: Keyboard
- **WHEN** the visitor presses ArrowDown, PageDown or Space (or ArrowUp, PageUp)
- **THEN** the site moves to the next (or previous) panel, and Home/End jump to the first/last panel

#### Scenario: Typing is not hijacked
- **WHEN** focus is inside an input, textarea, select or contenteditable element
- **THEN** keyboard input does not change panels

#### Scenario: Reduced motion
- **WHEN** the visitor prefers reduced motion
- **THEN** panel changes happen effectively instantly

### Requirement: Scrollable areas inside a panel
Any element marked with `data-scrollable` SHALL receive wheel and touch scrolling natively, without changing panels.

#### Scenario: Scrolling a dropdown list
- **WHEN** the visitor scrolls inside an element marked `data-scrollable`
- **THEN** that element scrolls and the current panel stays the same

### Requirement: Deep links by hash
The URL hash SHALL reflect the current panel (`#hero`, `#work`, `#projects`, `#contact`) and SHALL preserve any `?role=` query string.

#### Scenario: Opening a shared link
- **WHEN** a visitor opens `/?role=backend#projects`
- **THEN** the Projects panel is shown first and the role stays applied

#### Scenario: Back button or edited hash
- **WHEN** the hash changes without a panel transition
- **THEN** the matching panel becomes current

### Requirement: Top navigation bar
The site SHALL show a fixed top bar with the "AllenESC" wordmark, which returns to Home. On desktop (`md` and wider) it SHALL also show links to Experience, Projects and Contact, with the current one highlighted. The bar SHALL switch to a dark style while the Contact panel is current.

#### Scenario: Phone width
- **WHEN** the viewport is narrower than 768px
- **THEN** only the wordmark is shown in the top bar

#### Scenario: Reaching Contact
- **WHEN** the Contact panel becomes current
- **THEN** the top bar fades to its dark style

### Requirement: Dot navigation
The site SHALL show a vertical column of dots on the right edge, one per panel, each with a hit area of at least 44px. When the panel changes, the current panel's label SHALL appear next to its dot for 1.5 seconds.

#### Scenario: Tapping a dot on a phone
- **WHEN** the visitor taps a dot
- **THEN** the site moves to that panel and briefly shows its label
