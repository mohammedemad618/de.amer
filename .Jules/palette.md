## 2024-10-27 - Accessible Progress Bars
**Learning:** Custom div-based progress indicators fail to convey their purpose, current value, or boundaries to screen readers without explicit ARIA attributes, and visually redundant labels create double-reading.
**Action:** Always add role="progressbar", aria-valuenow, aria-valuemin, and aria-valuemax to custom progress elements, provide an overridable aria-label prop, and hide redundant visual text with aria-hidden="true".
