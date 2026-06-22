## 2024-06-22 - [Add ARIA attributes to View Mode Toggle Buttons]
**Learning:** Grouped stateful toggle buttons (like grid/list view switchers) lack accessible context for screen readers when they only rely on visual active states (like background colors).
**Action:** Always wrap grouped toggle buttons in a container with `role="group"` and an appropriate `aria-label`, and add `aria-pressed={isActive}` to the individual `<button>` elements to accurately communicate their state.
