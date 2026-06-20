## 2024-06-20 - Accessible Dynamic Filter Announcements
**Learning:** For dynamic client-side filtering, result count indicators need `aria-live="polite"` and `aria-atomic="true"` to announce updates to screen readers. The container must be persistently rendered in the DOM before its content changes for consistent screen reader behavior across browsers.
**Action:** Applied persistent `aria-live` attributes to the course result counter so filter changes are immediately announced without relying on conditional empty states.
