## 2024-05-26 - Keyboard Accessible File Uploads
**Learning:** Custom file upload components built with generic elements (like `div` or `Card`) that visually hide the actual `<input type="file">` break keyboard accessibility because they are not naturally focusable and don't respond to keyboard events.
**Action:** When building custom uploaders, explicitly add `role="button"`, `tabIndex={0}`, an `onKeyDown` handler for Enter/Space keys, and visible focus states (`focus-visible`) to the trigger element to ensure full keyboard navigation.
