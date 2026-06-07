## 2024-06-07 - Accessible Data Table Sorting and Filtering

**Learning:** Sortable data tables must communicate their sort state to assistive technologies using the `aria-sort` attribute, but this attribute must be placed directly on the `<th>` element, not on the interactive `<button>` within it. Additionally, toggle filter buttons need `aria-pressed` and a wrapping `role="group"` container with an `aria-label` to provide proper semantic context.
**Action:** Applied `aria-sort` to `<th>` elements, `aria-pressed` to status filter buttons, and `role="group"` to the filter container in `course-table.tsx`.
