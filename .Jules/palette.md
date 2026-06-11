## 2024-06-11 - Add ARIA attributes to custom div-based progress bars
**Learning:** Custom div-based progress bars lack semantic meaning for screen readers. They need `role="progressbar"` and the `aria-value*` attributes. Redundant visual labels should be hidden with `aria-hidden="true"`. To make reusable components flexible, `aria-label` should be exposed as an optional prop.
**Action:** Always add `role="progressbar"` and `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and an optional `ariaLabel` prop to custom progress bars, and hide redundant visual text.
