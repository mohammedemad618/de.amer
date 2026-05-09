## 2024-05-24 - Course Table Data Filters Accessibility
**Learning:** In the application's data tables, filter toggles are implemented as independent `Button` components without semantic grouping, and sortable columns use internal buttons without `aria-sort` on the parent `<th>`. This pattern breaks screen reader context for dataset navigation.
**Action:** When implementing tables in this dashboard, wrap filter buttons in `role="group"` with an `aria-label`, add `aria-pressed` to active state toggles, and place `aria-sort` directly on the `<th>` (not the nested sort button).
