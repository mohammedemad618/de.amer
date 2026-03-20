
## 2026-03-20 - Add aria-sort to table headers instead of internal buttons
**Learning:** For sortable data tables, screen readers announce the sort state more reliably when the `aria-sort` attribute ('ascending', 'descending', or 'none') is placed directly on the `<th>` element rather than on the interactive `<button>` inside it.
**Action:** When implementing sortable columns in data tables, ensure `aria-sort` is applied to the `<th>` container wrapper of the sort trigger button.
