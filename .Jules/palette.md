## 2024-05-06 - Accessible Icon Toggles
**Learning:** View mode toggle buttons (icon-only) require explicit `aria-label`, `aria-pressed` for their state, and should be wrapped in a `role="group"` container.
**Action:** I will apply `role="group"`, `aria-label`, and `aria-pressed` to grouped icon-only toggle buttons across the app.