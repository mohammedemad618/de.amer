## 2026-07-08 - Keyboard Accessible Custom File Uploads
**Learning:** Custom file upload dropzones built with 'div' and 'onClick' break keyboard navigation as they lack focusability and key events, trapping non-mouse users.
**Action:** Always add role='button', tabIndex={0}, focus-visible styles, and an onKeyDown handler for Enter/Space to ensure custom interactive areas are fully keyboard accessible.
