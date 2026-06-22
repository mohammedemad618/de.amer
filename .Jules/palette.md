## 2024-06-22 - [Dashboard Course Table - ARIA Sort Attributes]
**Learning:** Found an accessibility issue where sortable table columns lack the `aria-sort` attribute. This means screen readers wouldn't know the current sort state of the columns. The `aria-sort` attribute must be placed directly on the `<th>` element.
**Action:** Added `aria-sort` to the table headers in `CourseTable` component to communicate sort state to assistive technologies.
## 2024-06-22 - [Admin Settings - View Mode Toggle Accessibility]
**Learning:** Found a group of toggle buttons (for switching between grid and list view) in `src/components/admin/settings-client.tsx` that lack accessible names (`aria-label`) and state indication (`aria-pressed`). Also, grouped toggle buttons should be wrapped in a container with `role="group"` to provide semantic context for assistive technologies.
**Action:** Added `role="group"` to the container, and `aria-label` along with `aria-pressed` to the grid and list view toggle buttons to communicate their state and purpose accurately.
