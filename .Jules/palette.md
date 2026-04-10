## 2024-05-15 - [Data Table Accessibility]
**Learning:** For sortable data tables, the `aria-sort` attribute ('ascending' or 'descending') must be placed on the `<th>` element rather than the interactive `<button>` inside it. Using 'none' for unsorted columns is an accessibility anti-pattern; instead, omit the attribute or evaluate to `undefined`.
**Action:** Always apply `aria-sort` to the `<th>` container and ensure it is conditionally omitted when the column is not actively sorted.
