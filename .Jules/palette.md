## 2024-05-15 - [Initial Journal]
**Learning:** Initial journal entry.
**Action:** None.
## 2024-05-15 - [Keyboard Accessibility for Custom File Uploads]
**Learning:** Using `hidden` or `display: none` on `<input type='file'>` elements removes them from the keyboard focus order. Custom dropzones or wrappers that trigger the file input must explicitly implement `role="button"`, `tabIndex={0}`, `onKeyDown` handlers (for Enter/Space), and use `sr-only` on the actual input to ensure full keyboard accessibility.
**Action:** Always use `sr-only` instead of `hidden` for visually hidden file inputs and ensure custom trigger elements are fully keyboard accessible.
