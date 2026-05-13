## 2024-03-24 - Accessible Custom Progress Bars
**Learning:** Custom div-based progress bars require explicit `role="progressbar"`, an `aria-label`, and the corresponding `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` attributes for screen reader accessibility. Visually redundant labels should be explicitly hidden with `aria-hidden="true"`.
**Action:** Always add ARIA attributes and roles to non-semantic UI elements like progress bars to ensure they are interpreted correctly by assistive technologies.
