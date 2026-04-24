## 2026-04-24 - Dynamic Filtering Notifications

**Learning:** When client-side filtering changes content without a full page reload, screen reader users miss these updates entirely unless explicitly notified.

**Action:** For dynamic client-side filtering changes (like the course count and empty states in `CoursesClient`), always add `aria-live="polite"` and `aria-atomic="true"` to ensure screen readers announce updates automatically as users adjust filters.
