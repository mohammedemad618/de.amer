## 2024-05-24 - Sortable Table Headers Accessibility
**Learning:** For sortable data tables, the `aria-sort` attribute ('ascending', 'descending', or 'none') must be placed on the `<th>` element rather than the interactive `<button>` inside it. This ensures screen readers correctly announce the column's sorting state to users.
**Action:** When implementing sortable columns in data tables, always place `aria-sort` on the `<th>` cell and tie it to the component's sort state.
