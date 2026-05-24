## 2024-05-24 - [Accessible Sortable Tables]
**Learning:** Sortable data tables must have the `aria-sort` attribute placed on the `<th>` element rather than the interactive `<button>` inside it to ensure screen readers announce the sort state correctly. Using 'none' for unsorted columns is an anti-pattern.
**Action:** Added `aria-sort="ascending" | "descending"` to `<th>` elements conditionally in `course-table.tsx`, leaving it `undefined` when not sorting by that column.
