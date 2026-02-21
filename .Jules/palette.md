## 2025-05-24 - RTL Spinner Alignment
**Learning:** In RTL layouts with `flex-row`, elements are visually ordered from right to left. A spinner placed before text in the DOM renders to the right of the text. Using `me-2` (margin-end) correctly applies spacing between the spinner (on the right) and the text (on the left).
**Action:** When adding icons to buttons in RTL, place them first in the DOM if they should appear "before" the text (visually to the right). Use logical properties like `me-2` for spacing.
