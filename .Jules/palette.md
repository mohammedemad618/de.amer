## 2024-05-25 - Course Table Accessibility
**Learning:** For sortable data tables, the `aria-sort` attribute ('ascending' or 'descending') must be placed on the `<th>` element rather than the interactive `<button>` inside it. Do not use 'none' for unsorted columns as it is an accessibility anti-pattern; instead, omit the attribute or evaluate to `undefined`.
**Action:** When implementing sortable columns in tables, ensure `aria-sort` is applied at the table header cell level and only applied when the column is actively sorted.
