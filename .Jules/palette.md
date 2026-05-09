## 2024-05-09 - Client-side Filtering Accessibility
**Learning:** Dynamic client-side filtering changes (like course search results) are invisible to screen readers unless explicitly announced.
**Action:** Use `aria-live="polite"` and `aria-atomic="true"` on result count indicators and empty state containers to ensure screen readers automatically announce visual changes when filters are applied or reset.
