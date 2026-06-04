## 2026-06-04 - Sortable Table Accessibility
**Learning:** For sortable data tables, screen readers need to know the sort state to communicate it properly. The `aria-sort` attribute (e.g., 'ascending' or 'descending' or 'none') must be placed directly on the `<th>` element rather than on the interactive `<button>` within it. This makes it clear that the whole column is sorted.
**Action:** When implementing sortable columns in tables, use the `aria-sort` attribute on the `<th>` tag and update it dynamically based on the current sort field and direction.
