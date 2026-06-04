## 2024-06-04 - Accessible Result Counts
**Learning:** When building dynamic client-side filtering, adding `aria-live="polite"` and `aria-atomic="true"` directly to the result count indicator element ensures screen readers dynamically announce updates when users modify filters.
**Action:** Always apply `aria-live` to persistent text nodes showing dynamic result counts, especially in Right-to-Left Arabic layouts.
