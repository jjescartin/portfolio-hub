## ADDED Requirements

### Requirement: React role leads with AI-native work
The `react` role SHALL open the Experience panel on the AI-native consultant company with the Frontend tab first, highlighting React, TypeScript, Vite, Tailwind CSS, React Native and Claude Code. It SHALL NOT reuse the `frontend` role's company.

#### Scenario: React role link
- **WHEN** a visitor opens `?role=react` at 414×719
- **THEN** the hero shows "React Developer", the Experience panel opens on "Product Engineer (AI-Native)" with the Frontend tab active, and React, TypeScript, Vite and Tailwind CSS are shown first and emphasized

#### Scenario: Frontend role unchanged
- **WHEN** a visitor opens `?role=frontend`
- **THEN** the Experience panel still opens on 8bacus with the Frontend tab first
