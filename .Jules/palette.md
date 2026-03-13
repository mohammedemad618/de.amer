
## 2024-05-15 - ARIA Sort Attributes on Table Headers
**Learning:** For sortable data tables, the `aria-sort` attribute ('ascending', 'descending', or 'none') must be placed on the `<th>` element rather than the interactive `<button>` inside it to ensure screen readers correctly announce the column's sorting state.
**Action:** When creating sortable tables, ensure the `aria-sort` attribute is applied directly to the table header cell (`<th>`), not to the sorting control (`<button>`) within it.
