## 2024-05-04 - Accessible Grouped Toggle Buttons
**Learning:** When implementing grouped, icon-only toggle buttons (like view mode switches), combining `role="group"` on the container with `aria-pressed` and `aria-label` on the individual buttons ensures screen readers properly communicate both the button's purpose and its active state, without relying solely on visual cues or hover titles.
**Action:** Always wrap grouped toggles in a `role="group"` container with an `aria-label`, and use `aria-pressed` alongside `aria-label` for stateful icon-only buttons.
