## 2024-05-15 - Accessible Table Sorting
**Learning:** When implementing sortable data tables, the `aria-sort` attribute ('ascending' or 'descending') must be placed on the `<th>` element rather than the interactive `<button>` inside it. Do not use 'none' for unsorted columns; instead, omit the attribute or evaluate to `undefined`.
**Action:** Always apply `aria-sort` directly to the table header cell containing the sort control, and use `undefined` for unsorted states to cleanly remove the attribute in React.
