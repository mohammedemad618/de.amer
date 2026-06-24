## 2024-03-24 - Improve Course Table Accessibility
**Learning:** Grouped toggle buttons require `role="group"` and an `aria-label` to provide semantic context. Sortable tables must place the `aria-sort` attribute directly on the `<th>` rather than on the button inside it to communicate the state to assistive technologies. Search inputs also require `aria-label` when only placeholder text is present.
**Action:** Added proper ARIA attributes to the `CourseTable` component's filter buttons, search input, and sortable table headers.
