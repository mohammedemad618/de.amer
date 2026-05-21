## 2024-05-21 - Accessible Custom File Uploads
**Learning:** Custom file upload components built with `div` or `Card` and `onClick` that visually hide the actual `<input type="file">` lack keyboard accessibility. Users cannot tab to them or trigger them with Enter/Space.
**Action:** When creating custom file dropzones/uploaders, add `role="button"`, `tabIndex={0}`, `onKeyDown` handlers (for Enter/Space), and `focus-visible` styles to ensure full keyboard navigation.
