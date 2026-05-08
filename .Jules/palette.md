## 2024-05-08 - Accessible View Mode Toggles
**Learning:** Stateful toggle groups (like grid/list view switches) need explicit semantic grouping for screen readers, as visual grouping via styling is insufficient.
**Action:** Always wrap related stateful toggles in a `role="group"` container with an `aria-label`, and use `aria-pressed` on the buttons to indicate their active state.
