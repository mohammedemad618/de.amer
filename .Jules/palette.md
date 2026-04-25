## 2026-04-25 - [Progress Bar Accessibility]
**Learning:** Custom div-based progress bars require specific ARIA attributes for screen reader accessibility, and visually redundant labels should be hidden.
**Action:** Always add `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` to custom progress bars, and use `aria-hidden="true"` on text labels that duplicate this information.
