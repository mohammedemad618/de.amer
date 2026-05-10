## 2024-05-10 - View Mode Toggle & Search Accessibility
**Learning:** Grouped toggle buttons (like grid/list view) and search inputs lacked semantic grouping and accessible names, relying only on visual `title` and `placeholder` attributes.
**Action:** Always wrap grouped buttons in `role="group"` with an `aria-label`. Use `aria-pressed` to indicate active states, add explicit `aria-label`s to icon-only buttons and inputs without visible labels, and mark decorative SVGs with `aria-hidden="true"`.
