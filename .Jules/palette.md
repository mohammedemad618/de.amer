## 2024-05-26 - View Mode Toggle Accessibility
**Learning:** Toggle button groups (like view mode switches) lacking `role="group"`, `aria-label`, and `aria-pressed` states are inaccessible to screen reader users, who will just hear unlabelled buttons. Additionally, icon-only buttons shouldn't rely solely on `title`.
**Action:** When implementing grouped toggle buttons, always wrap them in a container with `role="group"` and `aria-label`, add `aria-pressed={isActive}` to indicate state, and ensure icon-only buttons have an `aria-label` while hiding the SVG with `aria-hidden="true"`.
