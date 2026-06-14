## 2024-05-18 - View Mode Toggle Accessibility
**Learning:** Grouped toggle buttons that switch UI views need semantic relationships and accessible states. Using `aria-pressed` indicates the active state to assistive technologies, and wrapping them in an element with `role="group"` and `aria-label` provides proper context.
**Action:** Always add `aria-pressed`, `role="group"`, and `aria-label` to custom toggle button groups for accessibility.
