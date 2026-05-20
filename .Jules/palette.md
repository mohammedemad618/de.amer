## 2024-05-20 - Add aria-sort to sortable data tables
**Learning:** Screen readers need to be informed of the sort state in sortable data tables. The `aria-sort` attribute is designed exactly for this purpose. It must be placed on the `<th>` element rather than the interactive `<button>` inside it.
**Action:** When creating sortable tables, calculate if the column is currently sorted and use `aria-sort="ascending"` or `aria-sort="descending"` on the `<th>`. If it's unsorted, omit the attribute.
