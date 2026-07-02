## 2024-05-24 - Custom div-based file upload components lack keyboard accessibility
**Learning:** Custom file upload dropzones built using `div` and `onClick` handlers completely bypass standard keyboard navigation, ignoring tab focus and standard activation keys (Enter/Space), which severely breaks accessibility for keyboard-only users.
**Action:** Always add `role="button"`, `tabIndex={0}`, `onKeyDown` handlers (specifically capturing Enter and Space while preventing default page scroll), and clear `focus-visible` ring styling to ensure these interactive elements are fully accessible.
