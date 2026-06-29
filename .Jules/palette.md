## 2024-06-29 - [Data Table aria-sort Accessibility]
**Learning:** For sortable data tables, screen readers expect the `aria-sort` attribute (e.g., 'ascending' or 'descending') to be placed directly on the `<th>` element rather than on the interactive `<button>` within it. The header cell communicates the column's overall sort state to assistive technologies.
**Action:** When creating sortable tables, ensure the `aria-sort` attribute is applied to the `<th>` tag with states like 'ascending', 'descending', or 'none'.
