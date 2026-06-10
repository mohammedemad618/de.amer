## 2024-10-24 - Accessible View Mode Toggles
**Learning:** Using `role="group"` and `aria-label` on toggle containers, combined with `aria-pressed` on the buttons, significantly improves context and state communication for screen readers compared to just using `title` attributes on buttons.
**Action:** Always wrap grouped stateful toggles (like list/grid view switches) in a semantic group container and manage their active state explicitly with `aria-pressed`.
