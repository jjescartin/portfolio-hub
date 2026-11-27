# hero Specification

## Purpose
The first panel: introduces the owner by name, role and catchphrase, with a photo and the primary calls to action (download CV, contact, GitHub, LinkedIn). Documented on 2026-11-27 from the existing implementation.

## Requirements

### Requirement: Introduction content
The Home panel SHALL show the name "Allen Escartin", the role title from role-targeting, the words "Build • Solve • Deliver", and the catchphrase "Requirements in. Reliable software out."

#### Scenario: Default visit
- **WHEN** a visitor opens the site with no role
- **THEN** the hero reads "Allen Escartin", "Full Stack Developer", and the catchphrase

### Requirement: Calls to action
The Home panel SHALL offer a "Download CV" button that downloads the resume PDF and a "Contact me" button that opens an email draft with the subject "Hello Allen". It SHALL also link to the owner's GitHub and LinkedIn profiles in a new tab.

#### Scenario: Downloading the CV
- **WHEN** the visitor taps "Download CV"
- **THEN** `Joallen_Escartin_Resume.pdf` is downloaded

### Requirement: Mobile-first layout
On phones the hero SHALL be a centered single column: text and buttons at the top, then the photo filling the remaining height, with the GitHub/LinkedIn buttons floating over the bottom of the photo. On desktop (`md` and wider) it SHALL be two columns: left-aligned text with "Hi, I'm" before the name and the social links at the bottom, and the photo on the right.

#### Scenario: iPhone XR
- **WHEN** the hero is viewed at about 414×719
- **THEN** the text, buttons and photo all fit without scrolling, and the photo does not overlap the text

#### Scenario: Desktop
- **WHEN** the viewport is 768px or wider
- **THEN** the text is in the left column and the photo is in the right column

### Requirement: Photo frame
The photo SHALL be a cutout image over a decorative circle with an emerald-to-teal tint, positioned so the head extends above the top of the circle.

#### Scenario: Frame is decorative
- **WHEN** a screen reader reads the hero
- **THEN** the circle is skipped and the photo is announced as "Allen Escartin"
