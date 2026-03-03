
## 2025-02-13 - Password Toggle and Label Association
**Learning:** When creating form inputs that contain interactive elements (like a password visibility toggle button), nesting the `<input>` and `<button>` inside a `<label>` causes an HTML content model violation, which impairs accessibility and screen reader support.
**Action:** Always separate the `<label>` from the input container and associate them using `htmlFor` matching the input's `id`. Additionally, ensure auxiliary buttons like toggles have localized `aria-label`s and do not use `tabIndex={-1}` so they remain accessible to keyboard users.
