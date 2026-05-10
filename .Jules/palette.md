## 2024-05-24 - [Accessible Sortable Data Tables]
**Learning:** Placing `aria-sort` on an interactive `<button>` inside a table header causes issues for screen readers. The `aria-sort` attribute should instead be placed on the parent `<th>` element. Omitting the attribute entirely or letting it evaluate to `undefined` is better than using 'none' for unsorted states.
**Action:** When implementing sortable table headers, ensure the `aria-sort` attribute ('ascending' or 'descending') is applied directly to the `<th>` container and bound appropriately to the active sort state.
