
## 2024-03-31 - [Table Sort Accessibility]
**Learning:** For sortable data tables, screen readers expect the `aria-sort` attribute (`ascending` or `descending`) on the `<th>` element itself, not on the interactive `<button>` inside it. Omit `aria-sort` entirely (evaluate to `undefined`) rather than using `none` for unsorted columns to avoid verbosity and anti-patterns. Additionally, sort buttons should have clear `aria-label`s announcing the *action* that will happen when clicked (e.g. "Sort by course (descending)" if it's currently ascending).
**Action:** When making custom table columns sortable, attach `aria-sort` conditionally to the `th` and give the internal sorting `button` descriptive labels indicating the future sort direction.
