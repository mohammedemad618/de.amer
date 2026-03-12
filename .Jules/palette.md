## 2024-05-18 - Course Table Sorting Accessibility
**Learning:** Adding interactive sort buttons inside table header `<th>` elements does not read out the sort state properly to screen readers. For sortable data tables, the `aria-sort` attribute ('ascending', 'descending', or 'none') must be placed directly on the `<th>` element rather than the interactive `<button>` inside it to ensure screen readers correctly announce the column's sorting state.
**Action:** Always place `aria-sort` on the `<th>` elements directly for sortable tables.
