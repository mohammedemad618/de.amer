## 2024-05-15 - Accessible Grouped Icon Buttons
**Learning:** When implementing grouped toggle buttons for layout switches (like grid/list view), assistive technologies need semantic context for the group and explicit state indicators for the active button.
**Action:** Always wrap toggle button groups in a container with `role='group'` and an `aria-label`. For the individual buttons, use `aria-pressed` to indicate active state rather than just relying on visual styling, and provide an `aria-label` when using icon-only buttons.
