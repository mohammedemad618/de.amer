## 2024-05-27 - Keyboard Accessibility for Custom File Upload Dropzones
**Learning:** Custom file upload wrappers (like dropzones or dashed cards) using `div` + `onClick` to trigger a hidden `<input type="file">` are completely inaccessible to keyboard users by default.
**Action:** Always explicitly provide `role="button"`, `tabIndex={0}`, keyboard event handlers (`onKeyDown` for Enter/Space), and visible focus states (e.g., `focus-ring`) to these container elements to restore full parity with native interactive elements.
