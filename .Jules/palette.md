## 2024-05-23 - Keyboard Accessible Custom File Uploads
**Learning:** Custom file upload components that use a `div` with `onClick` to proxy clicks to a hidden `<input type="file">` are inaccessible to keyboard users and screen readers by default.
**Action:** Always include `role="button"`, `tabIndex={0}`, an `onKeyDown` handler (for Enter/Space), and explicit `focus-visible` states to ensure full accessibility for interactive non-button elements.
