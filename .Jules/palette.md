## 2024-06-08 - Make custom image upload components keyboard accessible
**Learning:** Custom file upload components built with `div` and `onClick` that visually hide the actual `<input type="file">` are inaccessible to keyboard users unless explicitly configured.
**Action:** Always include `role="button"`, `tabIndex={0}`, proper `onKeyDown` handlers (for Enter/Space), and explicit focus states (e.g., `focus-visible:ring-2`) to ensure full keyboard accessibility.
