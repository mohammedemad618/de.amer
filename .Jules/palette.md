## 2024-05-24 - Accessible Grouped Toggle Buttons
**Learning:** View mode toggle switches built with adjacent buttons must be wrapped in a container with `role="group"` and an explicit `aria-label` to provide context. Individual buttons require `aria-pressed={isActive}` to communicate their active state to assistive technologies.
**Action:** Always apply `role="group"` and `aria-label` to containers grouping related toggle buttons, and use `aria-pressed` to indicate the active state of each button.
