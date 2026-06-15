## 2024-06-15 - Accessible Custom Progress Bars
**Learning:** Custom div-based progress bars lack semantic meaning and must be explicitly given `role="progressbar"`, alongside `aria-valuenow`, `aria-valuemin`, and `aria-valuemax`. Visually redundant labels (like text percentages) need `aria-hidden="true"` to prevent double-announcing for screen reader users. Exposing `aria-label` as a prop allows localization/overriding.
**Action:** Always include complete ARIA properties and `aria-hidden="true"` for inner text labels when building generic, non-native progress or loading indicators.
