## 2024-05-20 - RTL Button Spinner Positioning
**Learning:** In RTL layouts, `flex-row` flows right-to-left. Prepending an element (like a Spinner) to a flex container correctly places it to the right of the text (visually 'start'). `gap-2` works naturally regardless of direction.
**Action:** Use `flex-row` and `gap` utilities for icon placement in buttons, rather than manual margins (`mr-2` or `ml-2`), to support RTL automatically.
