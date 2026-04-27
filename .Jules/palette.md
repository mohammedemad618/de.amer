## 2026-04-27 - [View Mode Toggles Accessibility]
**Learning:** Grouped icon-only toggle buttons require explicit structural context (`role="group"` with an `aria-label` on the container) alongside state indicators (`aria-pressed`) on the buttons themselves to ensure screen readers can accurately convey both the relationship between the options and the currently active view mode.
**Action:** Always wrap related toggle buttons in a semantic group and use `aria-pressed` for state, while ensuring decorative SVGs are hidden from assistive technologies with `aria-hidden="true"`.
