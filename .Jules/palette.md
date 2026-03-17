## 2024-05-19 - Sortable data tables
**Learning:** For sortable data tables, the `aria-sort` attribute ('ascending', 'descending', or 'none') must be placed on the `<th>` element rather than the interactive `<button>` inside it to ensure screen readers correctly announce the column's sorting state.
**Action:** Add `aria-sort` to the `<th>` elements of sortable columns in `src/components/dashboard/course-table.tsx`.
