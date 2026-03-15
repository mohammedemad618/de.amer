## 2024-05-18 - Div-based Progress Bars ARIA Attributes
**Learning:** Custom `div`-based progress indicators require explicit ARIA attributes (`role="progressbar"`, `aria-valuenow`, `aria-valuemin`, and `aria-valuemax`) for screen reader support. Visually redundant labels inside the progress container should be hidden with `aria-hidden="true"` to prevent double announcement.
**Action:** Always add proper ARIA attributes to custom progress indicators and ensure redundant labels are hidden from screen readers.
