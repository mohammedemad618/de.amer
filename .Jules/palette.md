## 2026-06-17 - Added aria-labels to buttons in settings and courses
**Learning:** Found multiple instances where buttons containing only SVG icons were missing `aria-label` attributes, or stateful buttons (view mode) were missing `aria-pressed` properties. The lack of screen reader announcements for these icon-only buttons makes them inaccessible.
**Action:** Always add descriptive `aria-label` attributes to buttons containing only icons, and use `aria-pressed` for toggle or view-mode buttons to indicate their active state.
