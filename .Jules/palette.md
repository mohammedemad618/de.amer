## 2024-04-08 - [Accessibility] Table Header Sorting
**Learning:** For sortable data tables, the `aria-sort` attribute (`ascending` or `descending`) must be placed directly on the `<th>` element rather than the interactive `<button>` inside it to be correctly read by screen readers. The `none` value is an anti-pattern for unsorted columns; the attribute should instead be omitted or evaluate to `undefined`.
**Action:** Always apply `aria-sort` conditionally to the `<th>` and ensure the internal `<button>` has visible focus states (e.g., via `focus-ring`) for keyboard users.
