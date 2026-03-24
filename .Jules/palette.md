
## 2024-03-24 - Accessible Sortable Data Tables
**Learning:** For sortable data tables to be properly understood by screen readers, they must utilize the `aria-sort` attribute on the table header (`<th>`) elements. It is an anti-pattern to use `aria-sort="none"` for unsorted columns; instead, the attribute should be omitted entirely or evaluate to `undefined` when the column is not the active sort column.
**Action:** When implementing sortable columns in custom table components (like `CourseTable`), bind `aria-sort` to evaluate to `'ascending'` or `'descending'` on the active column, and `undefined` on inactive columns. Apply this directly to the `<th>` rather than nested `<button>` elements.
