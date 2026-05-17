## 2026-05-17 - Dynamic filtering ARIA live regions
**Learning:** Dynamic client-side filtering requires `aria-live="polite"` and `aria-atomic="true"` on result count indicators and empty state containers so screen readers automatically announce visual changes when filters are applied or reset.
**Action:** Always include ARIA live regions for dynamically changing content counts and empty states in filterable lists.
