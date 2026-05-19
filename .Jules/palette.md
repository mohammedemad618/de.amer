## 2024-05-19 - Accessible Dynamic Filtering
**Learning:** Screen readers often miss dynamic content updates like search results changing unless explicitly told. However, conditionally rendered `aria-live` regions fail because the screen reader needs the element to exist before the mutation occurs.
**Action:** Always add `aria-live="polite"` and `aria-atomic="true"` to result count indicators that are persistently in the DOM, allowing assistive tech to announce filter changes gracefully.
