# Design

## Context

`WorkExperience.tsx` switches the tab row between one sideways-scrolling row (`data-scrollable`, right-edge fade) and wrapping, based on `isShortPhone` (`max-width: 767px` and `max-height: 680px`).

## Goals / Non-Goals

**Goals:** one scrolling tab row on every phone; desktop unchanged.

**Non-Goals:** auto-scrolling the selected tab into view, or scroll arrows.

## Decisions

### 1. Use the existing scrolling row on all phones
The condition changes from `isShortPhone` to `!isDesktop`. Nothing new is built: the same row, fade and `data-scrollable` that the SE already uses. Keyboard Left/Right on the tabs moves focus, and the browser scrolls a focused tab into view.

| Principle | Source | Application |
|---|---|---|
| Consistency across phone sizes | Nielsen heuristic #4 | Every phone gets the SE pattern |
| Signifier for hidden content | NN/g, "Horizontal Scrolling" | The right-edge fade shows that the row continues |
| Content priority | NN/g, "Visual Hierarchy in UX" | Height goes to the pills, not to wrapped controls |

## Risks / Trade-offs

- **[Trade-off] Tabs past the edge are hidden until scrolled.** The fade signals that the row continues, and the active tab is usually the first one.
