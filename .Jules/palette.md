## 2024-06-17 - [Accessible View Mode Toggles]
**Learning:** Grouped stateful toggle buttons (like view mode switches) require structural relationships (`role="group"`, `aria-label`) and state indicators (`aria-pressed`) to be fully understood by screen readers.
**Action:** Always implement `role="group"` on the parent container and `aria-pressed` on the individual buttons when creating grouped view/filter switches.
