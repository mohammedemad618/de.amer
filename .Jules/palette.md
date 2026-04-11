## 2024-04-11 - Grouped Toggle Button Accessibility
**Learning:** Found a recurring pattern where grouped icon-only toggle buttons (like Grid/List views) lacked proper grouping context (`role="group"`) and dynamic state indication (`aria-pressed`).
**Action:** When creating toggle switches or view mode controls, always wrap them in a container with `role="group"` and `aria-label`, and use `aria-pressed` to indicate active state for screen readers. Add `aria-hidden="true"` to decorative SVGs inside these buttons.
