# Proposal

## Why

`?role=react` currently reuses the frontend profile: it opens on 8bacus with a shorter highlight list, so a React link looks almost the same as a frontend link. The most recent React work is the AI-native consultant role (React, TypeScript, Vite, React Native, built with Claude Code), and a React link should lead with it.

## What Changes

- `?role=react` opens the Experience panel on the **Product Engineer (AI-Native)** company (`consultant`) instead of 8bacus.
- Tab order for the react role: Frontend, Mobile, AI, Backend, Testing, Security, Tools. Frontend opens by default.
- Highlighted pills: React, TypeScript, Vite, Tailwind CSS, React Native, Claude Code.
- The hero title stays "React Developer".

**Out of scope:** the `frontend` role (unchanged), other roles, the highlight sorting rule, and Projects (still not role-aware).

**Phone layout (100dvh):** no layout change. The consultant company already renders for `?role=ai` and `?role=mobile` within 100dvh.

## Capabilities

### Modified Capabilities

- `role-targeting`: adds a scenario for the react role.

## Impact

- `src/data/roles.ts`: the `react` entry in `ROLE_PROFILES` gets its own profile. No component changes.
