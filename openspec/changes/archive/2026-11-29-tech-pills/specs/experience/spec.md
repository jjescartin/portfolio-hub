# Spec Delta

## MODIFIED Requirements

### Requirement: Skill pills
The active tab SHALL show its skills as pills, with the role's highlighted skills listed first and marked by a soft glow and border in the pill's own color plus semibold text. The pills SHALL sit directly under the tabs, without a bordered box or background.

#### Scenario: Pills that don't fit on a phone
- **WHEN** on a phone the active tab has more pills than fit in the available height
- **THEN** only the pills that fit are shown, followed by a "+N more" button, which expands the list and then reads "Show less"

#### Scenario: Desktop
- **WHEN** the viewport is 768px or wider and taller than 700px
- **THEN** all pills are shown

#### Scenario: Short desktop
- **WHEN** the viewport is 768px or wider, 700px tall or shorter, and the active tab's pills don't fit
- **THEN** only the pills that fit are shown, followed by "+N more", the same as on a phone

#### Scenario: No box on a phone
- **WHEN** the panel is viewed at 414×719
- **THEN** the pills have no surrounding border or background

#### Scenario: Role highlight on a phone
- **WHEN** the page is opened with `?role=backend` at 414×719
- **THEN** the highlighted skills come first, on the same light base as the others, each with a glow and border in its own color and semibold text, and the glow is not cut off at the edges of the pill area
