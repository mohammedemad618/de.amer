## 2024-06-28 - Sortable Table Headers Accessibility
**Learning:** Found sortable data tables using interactive buttons inside `<th>` elements without exposing the sort state programmatically to screen readers.
**Action:** Always add the `aria-sort` attribute (e.g., 'ascending', 'descending', or 'none') directly on the `<th>` element rather than the inner button, so screen readers can correctly announce the column's overall sort state.
