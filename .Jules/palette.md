
## 2024-03-30 - [Progress Bar Accessibility]
**Learning:** Custom UI components acting as progress bars often rely solely on visual cues (width) and accompanying text for progress indication, which screen readers do not correctly parse as progress bars.
**Action:** When implementing custom `div`-based progress bars, always include `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` attributes. Also ensure that text elements acting as labels which contain redundant information are hidden from screen readers using `aria-hidden="true"` to prevent double announcements.
