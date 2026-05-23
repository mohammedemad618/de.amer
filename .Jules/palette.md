## 2024-05-23 - Custom Progress Bar Accessibility
**Learning:** Custom div-based progress bars require explicit `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` attributes, along with an accessible name via `aria-label`, to be properly announced by screen readers. Furthermore, visually rendered labels must be hidden with `aria-hidden="true"` to prevent redundant dual announcements.
**Action:** Always apply these ARIA attributes when building state indicators without native `<progress>` tags to ensure equitable experiences for visually impaired users.
