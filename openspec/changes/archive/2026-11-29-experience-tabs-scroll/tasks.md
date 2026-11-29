# Tasks

## 1. Tab row

- [x] 1.1 In `WorkExperience.tsx`, use the scrolling tab row (`data-scrollable`, right-edge fade, no wrap) on every phone (`!isDesktop`) instead of only short phones. Verify that swiping the row on a phone scrolls it without changing panels.

## 2. Verification

- [x] 2.1 Run `npm run build` and `npm run lint` and verify both pass.
- [x] 2.2 Check on iPhone XR (414×719) and iPhone SE (375×667): one tab row on both, more consultant Backend pills on the XR than before, nothing cut off. Check desktop at 1366×768: tabs still wrap.
