## 2024-05-27 - Keyboard Accessibility for Custom File Upload Dropzones
**Learning:** Custom file upload components built with `div` and `onClick` that visually hide the actual `<input type="file">` lack implicit keyboard support and semantic meaning for screen readers.
**Action:** Explicitly include `role="button"`, `tabIndex={0}`, an `onKeyDown` handler (for Enter/Space), and appropriate focus states (e.g., `focus-visible`) to ensure full keyboard accessibility.
