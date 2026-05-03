## 2024-05-03 - Settings Expand Buttons Accessibility
**Learning:** Collapsible/expandable content sections (like the settings cards in the admin panel) often lack `aria-expanded` attributes, making their state invisible to screen readers.
**Action:** Always add `aria-expanded={isExpanded}` and an `aria-controls` attribute pointing to the ID of the collapsible content when implementing expand/collapse toggles.
