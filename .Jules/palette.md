## 2024-03-24 - Accessible Progress Bar
**Learning:** Custom div-based progress bars lack semantic meaning for assistive technologies, and any visual labels should be explicitly hidden from screen readers when the progress bar itself receives the aria-label to avoid redundant announcements.
**Action:** Always add role='progressbar', aria-valuenow, aria-valuemin, and aria-valuemax to custom progress elements, and use aria-hidden='true' on purely visual redundant labels.
