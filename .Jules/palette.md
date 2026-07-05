## 2024-05-24 - Accessible Div-Based Progress Bars
**Learning:** Custom `div`-based progress bars lack semantic meaning for screen readers, leaving users with visual impairments unaware of their values or purpose.
**Action:** Always add `role="progressbar"`, `aria-label`, `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` attributes to custom progress indicators, and ensure visually redundant labels within them use `aria-hidden="true"`.
