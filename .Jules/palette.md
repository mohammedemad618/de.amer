## 2024-05-24 - Accessible Table Sort Headers
**Learning:** For sortable data tables, the `aria-sort` attribute ('ascending' or 'descending') must be placed on the `<th>` element rather than the interactive `<button>` inside it to ensure screen readers correctly interpret the column sorting state. Omit the attribute or evaluate to `undefined` for unsorted columns to avoid accessibility anti-patterns.
**Action:** When creating sortable tables, ensure the parent `<th>` gets the dynamic `aria-sort` attribute while the inner button handles the interactivity.
