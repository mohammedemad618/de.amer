## 2024-06-06 - Accessible Sortable Table Headers
**Learning:** Screen readers expect `aria-sort` to be on the `<th>` element of a sortable table, not on the interactive `<button>` inside it, because the header cell communicates the column's overall sort state.
**Action:** When creating sortable tables, ensure `aria-sort` (e.g., "ascending", "descending", or undefined) is applied directly to the `<th>` element containing the sort control.
