
## 2024-05-18 - Added `aria-sort` to sortable tables
**Learning:** For sortable data tables, the `aria-sort` attribute ('ascending', 'descending', or 'none') must be placed directly on the `<th>` element rather than the interactive `<button>` inside it to ensure screen readers correctly announce the column's sorting state.
**Action:** When building or updating sortable column headers, ensure the parent `<th>` maps its `aria-sort` attribute dynamically based on the current sort field and direction.
