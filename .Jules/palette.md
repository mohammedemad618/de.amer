## 2024-05-22 - Accessible Sortable Tables and Inputs
**Learning:** Relying only on visual indicators (like ↑ or ↓) for sortable columns leaves screen reader users without context of the sort state. Also, using placeholders alone without `aria-label` makes search inputs inaccessible.
**Action:** Always apply the `aria-sort` attribute ('ascending' or 'descending') directly on the `<th>` element (not the `<button>` inside it) when a column is sorted, and leave it undefined for unsorted columns. Ensure all inputs have an accessible name via `aria-label` if a visible `<label>` is not present.
