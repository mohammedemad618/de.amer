## 2024-06-19 - Adding External Link Icons and Labels in RTL Contexts
**Learning:** In Arabic (RTL) contexts, links opening in a new tab (`target="_blank"`) must include a visual external link SVG icon with appropriate RTL margin spacing (e.g., `mr-2` or `ml-2` depending on layout) and an `aria-label` appending a clear textual explanation like `(يفتح في نافذة جديدة)` to ensure accessibility for screen readers and visual users.
**Action:** Identify all `target="_blank"` links and append `aria-label` with `(يفتح في نافذة جديدة)` and an external link icon.
