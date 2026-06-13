## 2024-06-13 - Enhance Accessibility of External Links
**Learning:** In an RTL (Arabic) site, links opening in a new tab (`target="_blank"`) without visual and screen reader indicators cause confusion. Screen readers need explicit textual cues, and visual users need an icon correctly spaced on the physical left/RTL-margin.
**Action:** Always include an external link icon with appropriate margin (`mr-2` or `ml-2` depending on layout) and an `aria-label` appending `(يفتح في نافذة جديدة)` to external links.
