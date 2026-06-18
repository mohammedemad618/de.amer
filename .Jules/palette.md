## 2024-06-18 - Accessible Custom Progress Bars
**Learning:** Custom `div`-based progress bars lack semantic meaning for screen readers. They need `role="progressbar"` and related state attributes.
**Action:** Always add `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and an `aria-label` to custom progress bars, and use `aria-hidden="true"` on visually redundant text labels.
