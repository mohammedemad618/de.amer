## 2024-05-18 - ProgressBar Role
**Learning:** ProgressBars in this specific app often lack ARIA roles and labels, which makes them inaccessible for screen readers.
**Action:** Always add role='progressbar', aria-valuenow, aria-valuemin, and aria-valuemax to custom progress bar implementations.
