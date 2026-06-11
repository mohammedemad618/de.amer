## 2024-06-11 - Accessible Div-Based Progress Bars
**Learning:** Custom UI components acting as progress indicators built with divs need explicit semantic roles, values, and accessible names, while any redundant visual text labels should be hidden from screen readers.
**Action:** When implementing a custom `ProgressBar`, apply `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` to the track element, provide an optional `aria-label` prop, and apply `aria-hidden="true"` to any separate visual percentage labels to prevent redundant announcements.
