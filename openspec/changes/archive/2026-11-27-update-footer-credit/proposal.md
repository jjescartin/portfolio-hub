# Proposal

## Why

The Contact footer credits "Claude", but the site is built with Claude Code, the agentic coding tool. Naming the actual tool supports the portfolio's purpose as proof of AI-native practice.

## What Changes

- The footer stack line changes from "React · TypeScript · Vite · Tailwind CSS · Crafted in VS Code with Claude" to "React · TypeScript · Vite · Tailwind CSS · Crafted in VS Code with Claude Code".

Out of scope: any other footer text, layout, styling, or the hero/nav credits.

Phone layout: the line becomes 5 characters longer. It may wrap one extra line on narrow phones, which must not push the Contact panel past `100dvh`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `contact`: the Footer requirement's stack line text changes.

## Impact

- `src/components/Contact.tsx`: one text string in the footer.
- No dependencies, data or other panels affected.
