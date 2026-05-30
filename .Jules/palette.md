## 2024-05-18 - [Add ARIA roles to custom div-based progress bars]
**Learning:** Custom `div`-based progress bars lack semantic meaning for assistive technologies, making it impossible for screen readers to convey progress. Visually redundant text labels can cause repetitive or confusing announcements.
**Action:** Always include `role="progressbar"`, an optional exposed `aria-label` prop, `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` attributes on the wrapper `div`. Ensure visual text labels are explicitly hidden using `aria-hidden="true"`.
