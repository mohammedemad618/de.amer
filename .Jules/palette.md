## 2026-04-27 - [Data Table Sort Accessibility]
**Learning:** The `aria-sort` attribute must be placed on the `<th>` element rather than the interactive `<button>` inside it to ensure screen readers announce the sort state correctly when navigating table headers.
**Action:** Apply `aria-sort` dynamically to `<th>` elements in data tables, evaluating to 'ascending', 'descending', or `undefined`. Ensure filter groups use `role="group"` with `aria-label` and `aria-pressed` on buttons.
