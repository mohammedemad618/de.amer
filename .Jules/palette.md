## 2024-06-21 - Grouped Toggle Buttons Pattern
**Learning:** When implementing grouped toggle buttons (e.g., view mode switches), wrapping them in a container with `role='group'` and an appropriate `aria-label` provides essential semantic context. Additionally, using the `aria-pressed` attribute accurately indicates their active state to assistive technologies.
**Action:** Always wrap related toggle buttons in a `role='group'` container and use `aria-pressed` to indicate the active state, as well as providing `aria-label` for icon-only buttons.
