## 2024-05-24 - Progress Bar ARIA Attributes
**Learning:** Adding proper ARIA attributes to `div`-based progress bars (`role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`) is critical for accessibility. When doing so, also use `aria-hidden="true"` on any visually redundant labels so screen readers don't announce duplicate information.
**Action:** Always verify that custom UI elements have proper roles and attributes, and that visual labels are hidden from screen readers if the element's role inherently provides that context.
