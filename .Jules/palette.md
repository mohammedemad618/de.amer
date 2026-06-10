## 2024-06-10 - Accessible Sortable Table Headers
**Learning:** For sortable data tables, the `aria-sort` attribute (e.g., 'ascending' or 'descending') must be placed directly on the `<th>` element rather than on the interactive `<button>` within it, as the header cell is responsible for communicating the column's overall sort state to assistive technologies. The button itself should have clear focus states for keyboard users.
**Action:** Always add `aria-sort` to the `th` element of sortable columns and ensure inner buttons have clear text or `aria-label`.
