## 2024-07-01 - Add accessible indicators for external links
**Learning:** In Arabic (RTL) contexts, links opening in a new tab (`target="_blank"`) must include a visual external link SVG icon with appropriate RTL margin spacing (e.g., `mr-2` or `mr-1`) on the logical end, and an `aria-label` appending a clear textual explanation like `(يفتح في نافذة جديدة)` to ensure full accessibility for screen readers and visual users alike.
**Action:** Always append an external link SVG icon and append ` (يفتح في نافذة جديدة)` to the `aria-label` attribute on anchor tags with `target="_blank"`.
