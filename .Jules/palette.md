## 2024-05-24 - Stateful Grouped Toggles Accessibility
**Learning:** In the settings client component, icon-only grouped toggle buttons (like view mode switches) relied only on the `title` attribute for accessibility and lacked semantic grouping or active state indication.
**Action:** Always wrap grouped toggle buttons in a container with `role="group"` and `aria-label`, and use `aria-pressed` and `aria-label` on the individual buttons to accurately convey their state to assistive technologies.
