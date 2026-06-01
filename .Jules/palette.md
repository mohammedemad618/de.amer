## 2024-06-01 - Sortable Table Headers Accessibility
**Learning:** Table column headers that are sortable using `<button>` elements within `<th>` are not accessible unless the `aria-sort` attribute is applied to the `<th>` itself.
**Action:** When creating sortable tables, apply the `aria-sort="ascending"` or `aria-sort="descending"` attribute directly to the `<th>` element when a column is sorted, to ensure screen readers announce the sort state correctly.
