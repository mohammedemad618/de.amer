
## 2024-04-23 - Accessible Filtering Feedback
**Learning:** Dynamic list counts and empty states must use `aria-live` to provide auditory feedback to screen reader users when filtering data, as visual changes are not automatically announced.
**Action:** Always add `aria-live="polite"` to result counts and empty state containers when building filterable lists.
