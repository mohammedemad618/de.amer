## 2024-07-03 - Add aria-sort to table headers instead of sort buttons
**Learning:** For sortable data tables, the `aria-sort` attribute (e.g., 'ascending' or 'descending') must be placed directly on the `<th>` element rather than on the interactive `<button>` within it, as the header cell is responsible for communicating the column's overall sort state to assistive technologies.
**Action:** Always apply `aria-sort` to the parent `<th>` element in sortable tables, leaving the inner `<button>` to handle interaction only.
