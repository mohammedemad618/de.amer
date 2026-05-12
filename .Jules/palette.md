## 2024-05-24 - Accessible Sortable Data Tables and Inputs
**Learning:** For sortable data tables, `aria-sort` must be placed on the `<th>` element, evaluating to undefined when inactive. Additionally, placeholder-only inputs are not accessible; they require an `aria-label`.
**Action:** Always apply `aria-sort` to `<th>` for sortable columns and `aria-label` to inputs lacking explicit labels.
