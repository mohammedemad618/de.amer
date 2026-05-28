## 2024-05-28 - Progress Bar Accessibility
**Learning:** Custom `div`-based progress bars lack semantic meaning for screen readers and must explicitly include `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and an appropriate `aria-label` to be fully accessible.
**Action:** Added proper ARIA attributes to the `ProgressBar` component in `src/components/dashboard/progress-bar.tsx`.
