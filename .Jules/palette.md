## 2024-06-25 - Sortable Data Table Accessibility
**Learning:** Screen readers expect `aria-sort` ('ascending', 'descending', or 'none') on the `<th>` element itself, not on the interactive `<button>` inside it used for triggering the sort. This ensures the column's sorting state is announced correctly.
**Action:** When building sortable tables, ensure the interactive button is a child of the `<th>` element, but the `aria-sort` state attribute belongs on the parent `<th>`.
