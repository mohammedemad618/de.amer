## 2024-06-19 - Accessible Group Toggles
**Learning:** View mode toggle switches in this application's design system frequently rely on visual cues (background color changes) and `title` attributes, lacking semantic grouping (`role="group"`) and state indicators (`aria-pressed`) for screen readers.
**Action:** Implement `role="group"` with an `aria-label` on the container, and `aria-pressed={isActive}` along with `aria-label` on all icon-only toggle buttons to ensure state is programmatically determinable.
