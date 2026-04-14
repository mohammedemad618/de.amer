## 2026-04-14 - [aria-sort on th rather than buttons]
**Learning:** When creating sortable tables with button toggles inside the headers, `aria-sort` must be placed on the `<th>` element, not on the interactive `<button>` element inside it, and evaluated to `ascending`, `descending` or omitted completely (not `none`).
**Action:** Apply `aria-sort` to the closest parent `<th>` for sortable table headers, conditionally providing 'ascending' or 'descending' based on component state.
