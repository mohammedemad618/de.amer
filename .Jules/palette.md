## 2024-05-24 - Accessible dynamic filter result announcements
**Learning:** For dynamic client-side filtering (like course search results), screen readers do not automatically announce the updated result count unless `aria-live` is used. Furthermore, conditionally rendering the `aria-live` container itself breaks this functionality across many screen readers.
**Action:** Use `aria-live="polite"` and `aria-atomic="true"` on persistently rendered result count indicators to ensure assistive technologies announce the updated count reliably when filters change.
