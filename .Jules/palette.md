## 2024-06-24 - Accessible Progress Bars
**Learning:** Custom `div`-based progress bars lack semantic meaning for screen readers. Visually redundant labels can cause confusing double-announcements.
**Action:** Always add `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` to custom progress indicators. Expose an optional `aria-label` prop for consuming components to override text, and hide visual labels with `aria-hidden="true"`.
