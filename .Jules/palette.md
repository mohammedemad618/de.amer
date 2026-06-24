## 2024-06-24 - Accessible Sortable Tables and Toggle Buttons
**Learning:** It is critical to place `aria-sort` on `<th>` elements rather than buttons for assistive technologies to correctly interpret table sorting. Furthermore, view toggle buttons grouped together must have `aria-pressed` explicitly communicating their state, and their container needs a `role="group"` and `aria-label`.
**Action:** Always apply `aria-sort` to column headers in data tables, and use `aria-pressed` with `role="group"` for custom view toggle UI patterns.
