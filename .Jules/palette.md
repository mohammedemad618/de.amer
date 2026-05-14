## 2024-05-14 - Accessible Grouped Toggles
**Learning:** Grouped toggle buttons (like view mode switches) need semantic grouping (`role="group"`), clear accessible names (`aria-label`), active state indication (`aria-pressed`), and decorative icons hidden (`aria-hidden="true"`) to be properly announced by screen readers.
**Action:** Always wrap grouped toggles in a container with `role="group"` and `aria-label`, apply `aria-pressed` to the buttons, and use `aria-hidden="true"` on the icons.
