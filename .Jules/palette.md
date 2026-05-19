## 2024-05-30 - Semantic State & Table Sort Accessibility
**Learning:** Stateful toggles require `aria-pressed` on buttons inside a `role="group"` container with `aria-label`. For sortable tables, `aria-sort` must be on the `<th>` element, evaluating to `undefined` instead of "none" when unsorted to prevent screen reader confusion.
**Action:** Apply `aria-pressed` for toggle buttons, group them semantically, and place `aria-sort` dynamically on `<th>` elements rather than inner interactive buttons.
