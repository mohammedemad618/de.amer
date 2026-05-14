## 2024-05-14 - Accessible View Mode Toggles
**Learning:** Grouped icon-only toggle buttons need `role="group"` on the container and `aria-pressed` on the buttons to indicate state.
**Action:** Use `aria-pressed={isActive}` on stateful toggle buttons and `aria-label` instead of just `title` for icon-only elements.
