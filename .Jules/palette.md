## 2024-04-13 - Add aria-sort to table headers for accessibility
**Learning:** For sortable data tables, the `aria-sort` attribute ('ascending' or 'descending') must be placed on the `<th>` element rather than the interactive `<button>` inside it. Do not use 'none' for unsorted columns as it is an accessibility anti-pattern; instead, omit the attribute or evaluate to `undefined`.
**Action:** When implementing sortable table headers, ensure `aria-sort` is applied dynamically to the `<th>` wrapper based on the sorting state.
