## 2024-05-24 - Grouped Toggle Button Accessibility
**Learning:** Icon-only view mode toggle switches often lack semantic relationships and explicit active state indicators for screen readers. Using `title` alone is insufficient for state communication.
**Action:** Always wrap grouped toggle buttons in a container with `role="group"` and an `aria-label`, and use the `aria-pressed` attribute on each button to announce its active state.
