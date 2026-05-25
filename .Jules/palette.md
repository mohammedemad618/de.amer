## 2024-05-25 - Custom File Upload Keyboard Accessibility
**Learning:** Custom file upload dropzones built using `div` or generic containers with `onClick` to trigger a hidden `<input type="file">` are completely inaccessible to keyboard users by default, preventing them from uploading images.
**Action:** Always include `role="button"`, `tabIndex={0}`, an `onKeyDown` handler (for Enter/Space), and visible focus states (e.g., `focus-visible:ring-2`) on custom dropzone elements to ensure full keyboard accessibility.
