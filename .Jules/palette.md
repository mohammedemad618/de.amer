## 2024-05-24 - Accessible Custom Progress Bars
**Learning:** Custom `div`-based progress bars lack semantic meaning for screen readers and simply appear as empty elements, while their visible labels create redundant readouts if not handled properly.
**Action:** Always add `role="progressbar"`, `aria-label`, `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` to the root container of custom progress bars, and explicitly hide any visually redundant labels within them using `aria-hidden="true"`.
