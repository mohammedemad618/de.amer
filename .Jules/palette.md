## 2024-04-12 - Improved View Mode Toggles Accessibility
**Learning:** Grouped icon-only toggles (like grid/list view buttons) require specific ARIA attributes for full accessibility. Relying only on `title` for visual tooltips leaves screen readers without proper context or state information.
**Action:** Always wrap toggle groups in a container with `role="group"` and `aria-label`. Apply `aria-pressed` to indicate active state, `aria-label` to individual buttons for screen reader announcement, and `aria-hidden="true"` to the decorative SVGs to prevent redundant noise.
