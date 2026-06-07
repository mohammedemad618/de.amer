## 2024-05-24 - Accessible Custom File Uploaders
**Learning:** Replacing native file inputs with styled `div` components using `onClick` completely removes keyboard accessibility for screen reader and keyboard-only users.
**Action:** Always add `role="button"`, `tabIndex={0}`, keyboard event handlers (`onKeyDown` for Space/Enter), and clear `focus-visible` states to custom `div`-based file triggers.
