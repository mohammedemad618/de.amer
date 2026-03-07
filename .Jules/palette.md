
## 2025-03-07 - Progress Bar Accessibility
**Learning:** Custom UI components without semantic tags (like using `div` for progress bars) are invisible or read as plain layout containers to screen readers.
**Action:** When creating custom feedback components (e.g., Progress bars, Loaders), ensure to assign proper `role` attributes like `progressbar` along with `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` to keep them accessible to assistive technologies. Added `aria-label` or `aria-labelledby` as well for clarity.
